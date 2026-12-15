import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

import healthHandler from "../api/health.js";
import neemoHandler from "../api/neemo.js";
import telemetryHandler from "../api/telemetry.js";
import ttsHandler from "../api/tts.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const PORT = Number(process.env.PORT) || 3000;

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let val = line.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.join(ROOT_DIR, ".env.local"));
loadEnvFile(path.join(ROOT_DIR, ".env"));

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

function enhanceResponse(res) {
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (payload) => {
    if (!res.getHeader("Content-Type")) {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
    }
    res.end(JSON.stringify(payload));
    return res;
  };
  return res;
}

function readJsonBody(req) {
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) req.destroy();
    });
    req.on("end", () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve({});
      }
    });
    req.on("error", () => resolve({}));
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (urlPath === "/api/health") {
    return healthHandler(req, enhanceResponse(res));
  }

  if (urlPath === "/api/neemo") {
    req.body = await readJsonBody(req);
    return neemoHandler(req, enhanceResponse(res));
  }

  if (urlPath === "/api/tts") {
    req.body = await readJsonBody(req);
    return ttsHandler(req, enhanceResponse(res));
  }

  if (urlPath === "/api/telemetry") {
    req.body = await readJsonBody(req);
    return telemetryHandler(req, enhanceResponse(res));
  }

  const relPath = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const candidate = path.resolve(PUBLIC_DIR, relPath);
  if (!candidate.startsWith(PUBLIC_DIR) || !fs.existsSync(candidate) || fs.statSync(candidate).isDirectory()) {
    res.statusCode = 404;
    res.end("Not Found");
    return;
  }

  const ext = path.extname(candidate).toLowerCase();
  res.statusCode = 200;
  res.setHeader("Content-Type", MIME_TYPES[ext] || "application/octet-stream");
  fs.createReadStream(candidate).pipe(res);
});

server.listen(PORT, () => {
  const hasGemini = Boolean(process.env.GEMINI_API_KEY);
  console.log(`\nMaths Manteraz local dev server running at http://localhost:${PORT}`);
  console.log(`GEMINI_API_KEY: ${hasGemini ? "Loaded ✓" : "Missing (add to .env.local or pull from production)"}\n`);
});
