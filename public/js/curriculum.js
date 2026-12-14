/**
 * Kerala SCERT Grades 1–5 Sample Curriculum for Phase-0 Validation
 * Covers:
 * 1. Place Value & Regrouping (Addition & Subtraction)
 * 2. Multiplication & Equal Sharing
 * 3. Fractions: Representing & Comparing
 */

export const CHAPTERS = [
  {
    id: "place-value",
    gradeRange: { en: "Grades 2–3", ml: "ക്ലാസ് 2–3" },
    icon: "🧱",
    color: "#2563eb",
    title: {
      en: "Place Value & Regrouping",
      ml: "സ്ഥാനവിലയും കൈമാറ്റവും (കൂട്ടലും കുറയ്ക്കലും)",
    },
    summary: {
      en: "Bundle 10 ones into 1 ten using visual blocks—and catch NEEMO when it forgets to carry!",
      ml: "10 ഒറ്റകളെ 1 പത്തായി മാറ്റാൻ പഠിക്കാം—നീമോയ്ക്ക് തെറ്റ് പറ്റുമ്പോൾ തിരുത്തിക്കൊടുക്കാം!",
    },
    lessons: [
      {
        id: "pv-1",
        title: { en: "Why 10 Ones Become 1 Ten", ml: "എന്തുകൊണ്ട് 10 ഒറ്റകൾ 1 പത്താകുന്നു?" },
        body: {
          en: "In Kerala classrooms, think of bundling 10 loose sticks into 1 neat bundle of ten! When adding 27 + 15, the ones add up to 7 + 5 = 12. Since 12 is 1 ten + 2 ones, we keep 2 in the ones place and carry 1 bundle of ten!",
          ml: "10 ചെറിയ കമ്പുകൾ കൂട്ടിച്ചേർത്ത് 1 കെട്ട് പത്താക്കുന്നത് പോലെ! 27 + 15 കൂട്ടുമ്പോൾ, ഒറ്റയുടെ സ്ഥാനത്ത് 7 + 5 = 12 വരും. ഇതിൽ 1 പത്തും 2 ഒറ്റയുമുണ്ട്—അതുകൊണ്ട് 2 ഒറ്റയുടെ സ്ഥാനത്ത് വച്ച് 1 പത്ത് അടുത്ത സ്ഥാനത്തേക്ക് കൊണ്ടുപോകാം!",
        },
        visual: { type: "blocks", tens: 4, ones: 2, labelEn: "27 + 15 = 4 Tens and 2 Ones = 42", labelMl: "27 + 15 = 4 പത്തുകളും 2 ഒറ്റകളും = 42" },
      },
      {
        id: "pv-2",
        title: { en: "Borrowing When Subtracting", ml: "കുറയ്ക്കുമ്പോൾ കടം വാങ്ങൽ (Regrouping)" },
        body: {
          en: "Suppose you have 42 unniyappams and share 17. Can you take 7 ones from 2 ones? No! So we open 1 bundle of ten from 40 to get 10 + 2 = 12 ones, leaving 3 tens. Now 12 - 7 = 5 ones and 3 - 1 = 2 tens → 25!",
          ml: "നിങ്ങളുടെ കൈയിൽ 42 ഉണ്ണിയപ്പം ഉണ്ട്, അതിൽ 17 എണ്ണം കൊടുത്തു. 2 ഒറ്റയിൽ നിന്ന് 7 കുറയ്ക്കാൻ പറ്റുമോ? ഇല്ല! അപ്പോൾ 4 പത്തിൽ നിന്ന് 1 പത്ത് തുറന്ന് 12 ഒറ്റയാക്കാം. ഇപ്പോൾ 12 - 7 = 5 ഒറ്റയും, 3 - 1 = 2 പത്തും = 25!",
        },
        visual: { type: "blocks", tens: 2, ones: 5, labelEn: "42 - 17 = 2 Tens and 5 Ones = 25", labelMl: "42 - 17 = 2 പത്തുകളും 5 ഒറ്റകളും = 25" },
      },
    ],
    solveProblems: [
      {
        id: "pv-s1",
        topic: "Addition with Regrouping",
        question: {
          en: "Anu collected 28 shells at Kollam beach and Manu collected 16 shells. How many shells do they have together?",
          ml: "കൊല്ലം കടൽത്തീരത്ത് നിന്ന് അനു 28 കക്കകളും മനു 16 കക്കകളും ശേഖരിച്ചു. രണ്ടുപേർക്കും കൂടി ആകെ എത്ര കക്കകൾ ഉണ്ട്?",
        },
        visualPrompt: { type: "blocks", tens: 3, ones: 14, interactive: true },
        answer: "44",
        hints: {
          en: [
            "Start with the ones place: what is 8 + 6?",
            "8 + 6 = 14. That gives 1 ten and 4 ones! Don't write 14 directly—carry the 1 ten to 2 + 1.",
            "Tens place: 2 + 1 + 1 (carried) = 4 tens, and 4 ones left. What number is 4 tens and 4 ones?",
          ],
          ml: [
            "ആദ്യം ഒറ്റയുടെ സ്ഥാനം നോക്കൂ: 8 + 6 എത്രയാണ്?",
            "8 + 6 = 14. അതിൽ 1 പത്തും 4 ഒറ്റയുമുണ്ട്! 14 നേരിട്ട് എഴുതാതെ, 1 പത്ത് മുന്നോട്ട് കൊണ്ടുപോകൂ.",
            "പത്തിന്റെ സ്ഥാനത്ത് 2 + 1 + 1 (കൈമാറിയത്) = 4 പത്ത്, പിന്നെ 4 ഒറ്റയും. എത്രയാകും?",
          ],
        },
        misconceptions: [
          {
            match: "314",
            feedback: {
              en: "Ooh, super close! Look at 314—you wrote 14 right next to 3! Remember: 14 ones is 1 Ten + 4 Ones. Move that 1 Ten over to join the 3 Tens!",
              ml: "അടുത്തുവരെ എത്തി! 314 എന്ന് എഴുതിയപ്പോൾ 14 അതുപോലെ വച്ചു അല്ലേ? 14 എന്നാൽ 1 പത്തും 4 ഒറ്റയുമാണ്—ആ 1 പത്ത് 3-ന്റെ കൂടെ കൂട്ടൂ!",
            },
          },
          {
            match: "34",
            feedback: {
              en: "Check the carry! 8 + 6 = 14, so we have an extra 1 Ten to add to 2 + 1.",
              ml: "കൈമാറിയ 1 പത്ത് മറന്നുപോയോ? 8 + 6 = 14 ആയതുകൊണ്ട് 2 + 1-ന്റെ കൂടെ ആ 1 കൂടി കൂട്ടണം.",
            },
          },
        ],
      },
      {
        id: "pv-s2",
        topic: "Subtraction with Borrowing",
        question: {
          en: "A school library had 53 Malayalam storybooks and lent out 18 books. How many books are left?",
          ml: "സ്കൂൾ ലൈബ്രറിയിൽ 53 മലയാളം കഥാപുസ്തകങ്ങൾ ഉണ്ടായിരുന്നു. അതിൽ 18 എണ്ണം കുട്ടികൾക്ക് കൊടുത്തു. ബാക്കി എത്ര പുസ്തകങ്ങൾ ഉണ്ട്?",
        },
        visualPrompt: { type: "blocks", tens: 4, ones: 13, interactive: true },
        answer: "35",
        hints: {
          en: [
            "Look at the ones: 3 is smaller than 8. We need to borrow 1 ten from 5 tens!",
            "After borrowing 1 ten, 5 tens becomes 4 tens, and 3 ones becomes 13 ones. What is 13 - 8?",
            "13 - 8 = 5 ones, and 4 tens - 1 ten = 3 tens. Put them together!",
          ],
          ml: [
            "ഒറ്റയുടെ സ്ഥാനത്ത് 3-ൽ നിന്ന് 8 കുറയ്ക്കാൻ പറ്റുമോ? 5 പത്തിൽ നിന്ന് 1 പത്ത് കടം വാങ്ങൂ!",
            "1 പത്ത് കടം വാങ്ങിയാൽ 4 പത്താകും, 3 ഒറ്റ എന്നത് 13 ഒറ്റയാകും. ഇപ്പോൾ 13 - 8 എത്രയാണ്?",
            "13 - 8 = 5 ഒറ്റയും, 4 - 1 = 3 പത്തും. അപ്പോൾ ആകെ എത്ര?",
          ],
        },
        misconceptions: [
          {
            match: "45",
            feedback: {
              en: "Aha, classic trap! It's tempting to flip 3 - 8 into 8 - 3 = 5 without borrowing from 5. Try borrowing 1 ten from 5 first!",
              ml: "കണ്ടുപിടിച്ചു! 3-ൽ നിന്ന് 8 കുറയ്ക്കാൻ പറ്റാത്തപ്പോൾ 8 - 3 = 5 എന്ന് എഴുതിയാൽ 5-ൽ നിന്ന് കടം വാങ്ങിയത് കുറയ്ക്കാൻ മറന്നുപോകും. 5-ൽ നിന്ന് 1 പത്ത് കുറയ്ക്കൂ!",
            },
          },
        ],
      },
    ],
    mistakeHunts: [
      {
        id: "pv-m1",
        topic: "Spot NEEMO's Addition Error",
        question: {
          en: "NEEMO tried adding 38 + 24. Find the step where NEEMO slipped up!",
          ml: "നീമോ 38 + 24 കൂട്ടിനോക്കി. ഏത് സ്റ്റെപ്പിലാണ് നീമോയ്ക്ക് തെറ്റ് പറ്റിയത്?",
        },
        steps: [
          { id: 1, text: { en: "Step 1: Line up Tens and Ones: 38 + 24", ml: "സ്റ്റെപ്പ് 1: പത്തും ഒറ്റയും നേരെ എഴുതി: 38 + 24" }, isWrong: false },
          { id: 2, text: { en: "Step 2: Add ones: 8 + 4 = 12, so write 12 in the ones place", ml: "സ്റ്റെപ്പ് 2: ഒറ്റ കൂട്ടി: 8 + 4 = 12, ഒറ്റയുടെ സ്ഥാനത്ത് 12 എന്ന് എഴുതി" }, isWrong: true },
          { id: 3, text: { en: "Step 3: Add tens: 3 + 2 = 5, so answer is 512!", ml: "സ്റ്റെപ്പ് 3: പത്ത് കൂട്ടി: 3 + 2 = 5, ഉത്തരം 512!" }, isWrong: false },
        ],
        whyOptions: [
          {
            id: "a",
            text: {
              en: "12 has 1 Ten and 2 Ones—only 2 stays in Ones, and 1 Ten carries over to Tens!",
              ml: "12-ൽ 1 പത്തും 2 ഒറ്റയുമുണ്ട്—2 മാത്രം ഒറ്റയിൽ വച്ച് 1 പത്ത് കൈമാറണം!",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "8 + 4 is actually 10, not 12", ml: "8 + 4 എന്നാൽ 10 ആണ്, 12 അല്ല" },
            correct: false,
          },
          {
            id: "c",
            text: { en: "We should add 3 + 4 instead of 8 + 4", ml: "8 + 4-ന് പകരം 3 + 4 ആണ് കൂട്ടേണ്ടത്" },
            correct: false,
          },
        ],
        fixedAnswer: "62",
        neemoReaction: {
          en: "Oh! That's why 512 looked way too huge for 38 + 24! Keeping 2 and carrying 1 Ten gives 62. Thank you, detective!",
          ml: "അയ്യോ! അതുകൊണ്ടാണ് 38 + 24 കൂട്ടിയപ്പോൾ 512 എന്ന വലിയ സംഖ്യ കിട്ടിയത്! 1 പത്ത് കൈമാറിയാൽ 62 കിട്ടും. നന്ദി!",
        },
      },
      {
        id: "pv-m2",
        topic: "Spot NEEMO's Subtraction Error",
        question: {
          en: "NEEMO tried solving 61 - 29. Where did NEEMO go wrong?",
          ml: "നീമോ 61 - 29 ചെയ്തുനോക്കി. എവിടെയാണ് തെറ്റ് പറ്റിയത്?",
        },
        steps: [
          { id: 1, text: { en: "Step 1: Look at ones: 1 and 9", ml: "സ്റ്റെപ്പ് 1: ഒറ്റയുടെ സ്ഥാനത്ത് 1-ഉം 9-ഉം നോക്കി" }, isWrong: false },
          { id: 2, text: { en: "Step 2: 1 is too small, so I flipped it to 9 - 1 = 8!", ml: "സ്റ്റെപ്പ് 2: 1 ചെറുതായതുകൊണ്ട് തിരിച്ചിട്ട് 9 - 1 = 8 എന്ന് എഴുതി!" }, isWrong: true },
          { id: 3, text: { en: "Step 3: Then 6 - 2 = 4 tens, so answer is 48", ml: "സ്റ്റെപ്പ് 3: പിന്നെ 6 - 2 = 4 പത്ത്, ഉത്തരം 48" }, isWrong: false },
        ],
        whyOptions: [
          {
            id: "a",
            text: {
              en: "We cannot flip digits in subtraction! Borrow 1 Ten from 6 so 1 becomes 11, then 11 - 9 = 2.",
              ml: "സംഖ്യകൾ തിരിച്ചിട്ട് കുറയ്ക്കാൻ പാടില്ല! 6-ൽ നിന്ന് 1 പത്ത് കടം വാങ്ങി 11 - 9 = 2 എന്നാക്കണം.",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "6 - 2 should be 3", ml: "6 - 2 എന്നത് 3 ആകണം" },
            correct: false,
          },
          {
            id: "c",
            text: { en: "9 - 1 is 7, not 8", ml: "9 - 1 എന്നാൽ 7 ആണ്" },
            correct: false,
          },
        ],
        fixedAnswer: "32",
        neemoReaction: {
          en: "Aha! Flipping 1 - 9 to 9 - 1 tricked me! Borrowing 1 Ten gives 5 tens - 2 tens = 3 tens, and 11 - 9 = 2 → 32!",
          ml: "ഓഹോ! തിരിച്ചിട്ട് കുറച്ചതാണ് എന്റെ തെറ്റ്! 11 - 9 = 2-ഉം, 5 - 2 = 3-ഉം ചേർന്ന് 32 ആണ് ശരി!",
        },
      },
    ],
    quiz: [
      {
        id: "pv-q1",
        prompt: { en: "What is 19 + 25?", ml: "19 + 25 എത്രയാണ്?" },
        options: ["34", "44", "314", "45"],
        answer: "44",
      },
      {
        id: "pv-q2",
        prompt: { en: "In 54 - 28, after borrowing 1 ten from 5, how many ones do we have to subtract 8 from?", ml: "54 - 28 ചെയ്യുമ്പോൾ, 5-ൽ നിന്ന് 1 പത്ത് കടം വാങ്ങിയാൽ ഒറ്റയുടെ സ്ഥാനത്ത് എത്രയാകും?" },
        options: ["4", "14", "15", "40"],
        answer: "14",
      },
      {
        id: "pv-q3",
        prompt: { en: "Which value equals 3 Tens + 15 Ones?", ml: "3 പത്തും 15 ഒറ്റയും ചേർന്നാൽ എത്ര?" },
        options: ["315", "35", "45", "18"],
        answer: "45",
      },
    ],
  },
  {
    id: "multiplication",
    gradeRange: { en: "Grades 3–4", ml: "ക്ലാസ് 3–4" },
    icon: "🥥",
    color: "#059669",
    title: {
      en: "Multiplication & Equal Groups",
      ml: "ഗുണനവും തുല്യ പങ്കിടലും",
    },
    summary: {
      en: "See multiplication as equal groups (coconut bunches!) and help NEEMO avoid mixing up + and ×.",
      ml: "തേങ്ങാക്കുലകൾ പോലെ തുല്യ ഗ്രൂപ്പുകളായി ഗുണനം പഠിക്കാം—കൂട്ടലും ഗുണനവും മാറിപ്പോകുന്ന നീമോയെ സഹായിക്കാം!",
    },
    lessons: [
      {
        id: "mul-1",
        title: { en: "Multiplication Means Equal Groups", ml: "ഗുണനം എന്നാൽ തുല്യ ഗ്രൂപ്പുകൾ" },
        body: {
          en: "Imagine 4 coconut trees, and each tree has 5 coconuts. Instead of adding 5 + 5 + 5 + 5 slowly, we write 4 × 5 = 20! Rows and columns make an array.",
          ml: "4 തെങ്ങുകളിൽ ഓരോന്നിലും 5 തേങ്ങ വീതമുണ്ടെന്ന് കരുതുക. 5 + 5 + 5 + 5 എന്ന് കൂട്ടുന്നതിന് പകരം 4 × 5 = 20 എന്ന് എഴുതാം!",
        },
        visual: { type: "array", rows: 4, cols: 5, emoji: "🥥", labelEn: "4 groups of 5 coconuts = 20", labelMl: "5 തേങ്ങ വീതമുള്ള 4 കൂട്ടങ്ങൾ = 20" },
      },
      {
        id: "mul-2",
        title: { en: "Equal Sharing (Division Link)", ml: "തുല്യമായി പങ്കിടൽ (ഹരണം)" },
        body: {
          en: "If 18 laddoos are shared equally among 3 friends, how many does each friend get? Think: 3 × ? = 18. Since 3 × 6 = 18, each friend gets 6 laddoos!",
          ml: "18 ലഡു 3 കൂട്ടുകാർക്ക് തുല്യമായി നൽകിയാൽ ഒരാൾക്ക് എത്ര കിട്ടും? 3 × ? = 18 എന്ന് ചിന്തിക്കൂ. 3 × 6 = 18 ആയതിനാൽ ഒരാൾക്ക് 6 ലഡു!",
        },
        visual: { type: "array", rows: 3, cols: 6, emoji: "🟠", labelEn: "18 laddoos ÷ 3 friends = 6 each", labelMl: "18 ലഡു ÷ 3 കൂട്ടുകാർ = ഒരാൾക്ക് 6" },
      },
    ],
    solveProblems: [
      {
        id: "mul-s1",
        topic: "Equal Groups Multiplication",
        question: {
          en: "A KSRTC bus row has 6 seats, and there are 4 such rows. How many seats are there in total?",
          ml: "ഒരു KSRTC ബസ്സിൽ ഒരു വരിയിൽ 6 സീറ്റുകൾ വീതം 4 വരികൾ ഉണ്ട്. ആകെ എത്ര സീറ്റുകൾ ഉണ്ട്?",
        },
        visualPrompt: { type: "array", rows: 4, cols: 6, emoji: "💺", interactive: true },
        answer: "24",
        hints: {
          en: [
            "Think of 4 equal groups of 6 seats: 6 + 6 + 6 + 6.",
            "Two groups of 6 make 12. So four groups of 6 is 12 + 12!",
            "What is 4 × 6?",
          ],
          ml: [
            "6 സീറ്റുകൾ വീതമുള്ള 4 വരികൾ: 6 + 6 + 6 + 6.",
            "2 വരിയിൽ 12 സീറ്റുകൾ ഉണ്ട്. അപ്പോൾ 4 വരിയിൽ 12 + 12 എത്രയാകും?",
            "4 × 6 എത്രയാണ്?",
          ],
        },
        misconceptions: [
          {
            match: "10",
            feedback: {
              en: "Careful! 10 is 4 + 6 (adding). Here each of the 4 rows has 6 seats, so we need 4 groups of 6 (4 × 6).",
              ml: "ശ്രദ്ധിക്കൂ! 4 + 6 കൂട്ടിയാലാണ് 10 കിട്ടുക. ഇവിടെ 4 വരികളിലും 6 വീതം ഉള്ളതുകൊണ്ട് 4 × 6 ആണ് കാണേണ്ടത്.",
            },
          },
        ],
      },
      {
        id: "mul-s2",
        topic: "Equal Sharing",
        question: {
          en: "Amma made 20 appams and packed them equally into 5 boxes. How many appams are in each box?",
          ml: "അമ്മ 20 അപ്പം ഉണ്ടാക്കി 5 പെട്ടികളിലായി തുല്യമായി വച്ചു. ഒരു പെട്ടിയിൽ എത്ര അപ്പം ഉണ്ട്?",
        },
        visualPrompt: { type: "array", rows: 5, cols: 4, emoji: "🥞", interactive: true },
        answer: "4",
        hints: {
          en: [
            "We are splitting 20 appams equally into 5 boxes.",
            "Use your 5-times table: 5 × ? = 20.",
            "Count by 5s: 5, 10, 15, 20. How many 5s did we count?",
          ],
          ml: [
            "20 അപ്പം 5 പെട്ടികളിൽ തുല്യമായി ഭാഗിക്കണം.",
            "5-ന്റെ ഗുണനപ്പട്ടിക ഓർക്കൂ: 5 × ? = 20.",
            "5, 10, 15, 20 — എത്ര പ്രാവശ്യം എണ്ണി?",
          ],
        },
        misconceptions: [
          {
            match: "100",
            feedback: {
              en: "Whoa, 100 appams! 20 × 5 multiplies, but here we are sharing 20 appams INTO 5 boxes (20 ÷ 5).",
              ml: "20 × 5 ചെയ്താൽ 100 ആകും! പക്ഷെ ഇവിടെ ആകെയുള്ള 20 അപ്പം 5 പെട്ടികളിലേക്ക് പങ്കിടുകയാണ് (20 ÷ 5).",
            },
          },
        ],
      },
    ],
    mistakeHunts: [
      {
        id: "mul-m1",
        topic: "Spot NEEMO's Multiplication Mix-Up",
        question: {
          en: "NEEMO wanted to count 3 plates with 5 bananas each. Find NEEMO's mistake!",
          ml: "3 പാത്രങ്ങളിൽ 5 പഴം വീതമുണ്ട്. നീമോ ചെയ്തതിലെ തെറ്റ് കണ്ടുപിടിക്കൂ!",
        },
        steps: [
          { id: 1, text: { en: "Step 1: There are 3 plates and 5 bananas on each plate.", ml: "സ്റ്റെപ്പ് 1: 3 പാത്രങ്ങളിൽ 5 പഴം വീതം ഉണ്ട്." }, isWrong: false },
          { id: 2, text: { en: "Step 2: So total bananas = 3 + 5 = 8 bananas!", ml: "സ്റ്റെപ്പ് 2: അപ്പോൾ ആകെ പഴങ്ങൾ = 3 + 5 = 8!" }, isWrong: true },
        ],
        whyOptions: [
          {
            id: "a",
            text: {
              en: "3 plates of 5 is 3 × 5 (5 + 5 + 5 = 15), not 3 + 5!",
              ml: "3 പാത്രത്തിൽ 5 വീതം എന്നാൽ 3 × 5 (5 + 5 + 5 = 15) ആണ്, 3 + 5 അല്ല!",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "3 + 5 is 9, not 8", ml: "3 + 5 എന്നാൽ 9 ആണ്" },
            correct: false,
          },
        ],
        fixedAnswer: "15",
        neemoReaction: {
          en: "Oops! I added the number of plates and bananas instead of multiplying groups! 3 × 5 = 15 bananas!",
          ml: "അയ്യോ! ഞാൻ ഗുണിക്കുന്നതിന് പകരം കൂട്ടിപ്പോയി! 3 × 5 = 15 പഴങ്ങളാണ് ശരി!",
        },
      },
      {
        id: "mul-m2",
        topic: "Spot NEEMO's Sharing Error",
        question: {
          en: "NEEMO tried dividing 24 pencils equally among 4 students. Spot the slip!",
          ml: "24 പെൻസിലുകൾ 4 കുട്ടികൾക്ക് തുല്യമായി നൽകാൻ നീമോ ശ്രമിച്ചു. തെറ്റ് എവിടെയാണ്?",
        },
        steps: [
          { id: 1, text: { en: "Step 1: Total pencils = 24, students = 4", ml: "സ്റ്റെപ്പ് 1: ആകെ പെൻസിലുകൾ = 24, കുട്ടികൾ = 4" }, isWrong: false },
          { id: 2, text: { en: "Step 2: Each student gets 24 - 4 = 20 pencils!", ml: "സ്റ്റെപ്പ് 2: ഓരോ കുട്ടിക്കും 24 - 4 = 20 പെൻസിലുകൾ കിട്ടും!" }, isWrong: true },
        ],
        whyOptions: [
          {
            id: "a",
            text: {
              en: "Equal sharing means dividing 24 ÷ 4 = 6, not subtracting 4 once!",
              ml: "തുല്യമായി പങ്കിടാൻ 24 ÷ 4 = 6 എന്ന് ഹരിക്കണം, ഒരിക്കൽ 4 കുറയ്ക്കുകയല്ല!",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "24 - 4 is 21", ml: "24 - 4 എന്നാൽ 21 ആണ്" },
            correct: false,
          },
        ],
        fixedAnswer: "6",
        neemoReaction: {
          en: "Haha, if each of the 4 kids got 20 pencils we would need 80 pencils! 24 ÷ 4 = 6 pencils each!",
          ml: "ഹഹ, ഓരോരുത്തർക്കും 20 കിട്ടിയാൽ 80 പെൻസിൽ വേണ്ടിവരുമായിരുന്നു! 24 ÷ 4 = 6 ആണ് ശരി!",
        },
      },
    ],
    quiz: [
      {
        id: "mul-q1",
        prompt: { en: "5 bunches of bananas with 6 bananas in each bunch equals:", ml: "ഒരു കുലയിൽ 6 പഴം വീതം 5 കുലകളിൽ ആകെ എത്ര പഴം?" },
        options: ["11", "25", "30", "35"],
        answer: "30",
      },
      {
        id: "mul-q2",
        prompt: { en: "If 28 chairs are arranged in 4 equal rows, how many chairs are in each row?", ml: "28 കസേരകൾ 4 വരികളിൽ തുല്യമായി ഇട്ടാൽ ഒരു വരിയിൽ എത്ര കസേര?" },
        options: ["6", "7", "8", "24"],
        answer: "7",
      },
      {
        id: "mul-q3",
        prompt: { en: "Which expression matches 7 + 7 + 7?", ml: "7 + 7 + 7 എന്നതിന് തുല്യമായത് ഏത്?" },
        options: ["7 + 3", "3 × 7", "7 × 7", "3 + 7"],
        answer: "3 × 7",
      },
    ],
  },
  {
    id: "fractions",
    gradeRange: { en: "Grades 4–5", ml: "ക്ലാസ് 4–5" },
    icon: "🍕",
    color: "#7c3aed",
    title: {
      en: "Fractions: Representing & Comparing",
      ml: "ഭിന്നസംഖ്യകൾ: മനസ്സിലാക്കലും താരതമ്യവും",
    },
    summary: {
      en: "Tap interactive fraction bars to see why 1/3 is BIGGER than 1/4, and fix NEEMO's fraction myths!",
      ml: "ചിത്രങ്ങളിൽ തൊട്ട് എന്തുകൊണ്ട് 1/4-നേക്കാൾ വലുത് 1/3 ആണെന്ന് കാണാം—നീമോയുടെ തെറ്റുകളും തിരുത്താം!",
    },
    lessons: [
      {
        id: "fr-1",
        title: { en: "What Numerator & Denominator Mean", ml: "അംശവും ഛേദവും (Numerator & Denominator)" },
        body: {
          en: "A fraction shows equal parts of a whole. In 3/4, the bottom number (4 = denominator) tells how many EQUAL pieces the whole dosa/bar is cut into. The top number (3 = numerator) tells how many pieces we shade or take!",
          ml: "ഒരു മുഴുവൻ സാധനത്തെ തുല്യ ഭാഗങ്ങളാക്കുന്നതാണ് ഭിന്നസംഖ്യ. 3/4-ൽ താഴെയുള്ള 4 (ഛേദം) ആകെ എത്ര തുല്യ കഷണങ്ങൾ ആക്കി എന്ന് കാണിക്കുന്നു. മുകളിലുള്ള 3 (അംശം) നമ്മൾ എത്ര കഷണങ്ങൾ എടുത്തു എന്ന് കാണിക്കുന്നു!",
        },
        visual: { type: "fraction-compare", left: [3, 4], right: [1, 2], interactive: true, labelEn: "Explore 3/4 vs 1/2 below—tap slices!", labelMl: "3/4-ഉം 1/2-ഉം താഴെ തൊട്ട് നോക്കൂ!" },
      },
      {
        id: "fr-2",
        title: { en: "The Golden Rule of Comparing Unit Fractions", ml: "വലിയ ഛേദം എന്നാൽ ചെറിയ കഷണം!" },
        body: {
          en: "Which is bigger: 1/3 or 1/4? Think of sharing 1 chocolate bar equally. If you share with 3 friends (1/3), each piece is BIGGER than sharing the same bar with 4 friends (1/4)! More cuts = smaller pieces.",
          ml: "1/3 ആണോ 1/4 ആണോ വലുത്? 1 ചോക്ലേറ്റ് 3 പേർക്കായി പങ്കിട്ടാൽ കിട്ടുന്ന കഷണം (1/3), 4 പേർക്കായി പങ്കിട്ടാൽ കിട്ടുന്ന കഷണത്തേക്കാൾ (1/4) വലുതായിരിക്കും! കൂടുതൽ കഷണങ്ങൾ ആക്കുന്തോറും കഷണത്തിന്റെ വലിപ്പം കുറയും.",
        },
        visual: { type: "fraction-compare", left: [1, 3], right: [1, 4], interactive: true, labelEn: "Look! 1/3 is wider than 1/4", labelMl: "നോക്കൂ! 1/4-നേക്കാൾ വീതി 1/3-നുണ്ട്" },
      },
    ],
    solveProblems: [
      {
        id: "fr-s1",
        topic: "Representing Fractions",
        question: {
          en: "A Kerala halwa bar is cut into 5 equal pieces. Meera eats 2 pieces. What fraction of the halwa did Meera eat? (Write like 2/5)",
          ml: "ഒരു ഹൽവ 5 തുല്യ കഷണങ്ങളായി മുറിച്ചു. മീര 2 കഷണം കഴിച്ചു. മീര കഴിച്ചത് ആകെ ഹൽവയുടെ എത്ര ഭാഗമാണ്? (ഉദാ: 2/5 പോലെ എഴുതൂ)",
        },
        visualPrompt: { type: "fraction-builder", total: 5, target: 2 },
        answer: "2/5",
        hints: {
          en: [
            "Total equal pieces go on the bottom (denominator). How many total pieces was the halwa cut into?",
            "5 goes on the bottom! Now how many pieces did Meera eat? Put that on top.",
            "Write numerator/denominator with a slash like 1/4.",
          ],
          ml: [
            "ആകെ തുല്യ കഷണങ്ങളുടെ എണ്ണം താഴെ എഴുതണം. ഹൽവ എത്ര കഷണങ്ങളാക്കി?",
            "താഴെ 5 വരും! മീര എത്ര കഷണം കഴിച്ചു? അത് മുകളിൽ എഴുതൂ.",
            "മുകളിലത്തെ സംഖ്യ/താഴത്തെ സംഖ്യ എന്ന രൂപത്തിൽ എഴുതൂ.",
          ],
        },
        misconceptions: [
          {
            match: "5/2",
            feedback: {
              en: "Flip check! 5/2 means 5 pieces out of 2! Remember: pieces taken (2) go on TOP, total equal pieces (5) go on the BOTTOM.",
              ml: "ഒന്ന് തിരിച്ചിട്ടു നോക്കൂ! 5/2 അല്ല—എടുത്ത കഷണങ്ങൾ (2) മുകളിലും ആകെ കഷണങ്ങൾ (5) താഴെയുമാണ് വരേണ്ടത്.",
            },
          },
          {
            match: "2/3",
            feedback: {
              en: "Aha! 3 is the leftover pieces, not the TOTAL pieces! The denominator is always ALL equal pieces of the whole (2 + 3 = 5).",
              ml: "3 എന്നത് ബാക്കിയുള്ള കഷണങ്ങളാണ്! താഴെ എപ്പോഴും ആകെയുള്ള എല്ലാ കഷണങ്ങളുടെയും എണ്ണമാണ് (5) വരേണ്ടത്.",
            },
          },
        ],
      },
      {
        id: "fr-s2",
        topic: "Comparing Fractions",
        question: {
          en: "Which fraction is LARGER: 1/3 or 1/6? (Type 1/3 or 1/6)",
          ml: "ഇതിൽ ഏതാണ് വലുത്: 1/3 ആണോ 1/6 ആണോ? (1/3 അല്ലെങ്കിൽ 1/6 എന്ന് എഴുതൂ)",
        },
        visualPrompt: { type: "fraction-compare", left: [1, 3], right: [1, 6], interactive: true },
        answer: "1/3",
        hints: {
          en: [
            "Imagine cutting 1 pizza into 3 equal slices vs 6 equal slices.",
            "When you cut into MORE slices (6), each single slice becomes smaller!",
            "Look at the two fraction bars above—which shaded piece is longer?",
          ],
          ml: [
            "ഒരു ദോശ 3 കഷണമാക്കുന്നതും 6 കഷണമാക്കുന്നതും ആലോചിച്ചു നോക്കൂ.",
            "കൂടുതൽ കഷണങ്ങളായി മുറിക്കുമ്പോൾ ഓരോ കഷണവും ചെറുതാകും!",
            "മുകളിലെ ചിത്രത്തിൽ ഏത് ഭാഗത്തിനാണ് കൂടുതൽ നീളം?",
          ],
        },
        misconceptions: [
          {
            match: "1/6",
            feedback: {
              en: "Good guess—6 is bigger than 3 as a whole number! But in fractions, dividing into 6 pieces makes each piece HALF the size of dividing into 3 pieces. Look at the bars!",
              ml: "6 എന്ന സംഖ്യ 3-നേക്കാൾ വലുതാണല്ലേ? പക്ഷെ 6 ഭാഗങ്ങളാക്കുമ്പോൾ ഓരോ കഷണവും ചെറുതാകും! മുകളിലെ ചിത്രം ഒന്ന് നോക്കൂ.",
            },
          },
        ],
      },
    ],
    mistakeHunts: [
      {
        id: "fr-m1",
        topic: "Spot NEEMO's Fraction Comparison Myth",
        question: {
          en: "NEEMO compared 1/4 and 1/3 and got confused! Tap the wrong step.",
          ml: "നീമോ 1/4-ഉം 1/3-ഉം താരതമ്യം ചെയ്തപ്പോൾ തെറ്റിപ്പോയി! തെറ്റായ സ്റ്റെപ്പിൽ തൊടൂ.",
        },
        steps: [
          { id: 1, text: { en: "Step 1: I want to compare 1/4 and 1/3.", ml: "സ്റ്റെപ്പ് 1: 1/4-ഉം 1/3-ഉം ഏതാണ് വലുതെന്ന് നോക്കണം." }, isWrong: false },
          { id: 2, text: { en: "Step 2: Since 4 is bigger than 3, 1/4 must be bigger than 1/3!", ml: "സ്റ്റെപ്പ് 2: 3-നേക്കാൾ വലുത് 4 ആയതുകൊണ്ട് 1/4 ആണ് വലുത്!" }, isWrong: true },
        ],
        whyOptions: [
          {
            id: "a",
            text: {
              en: "Cutting a whole into 4 pieces makes SMALLER pieces than cutting it into 3 pieces, so 1/3 > 1/4!",
              ml: "4 കഷണങ്ങളാക്കുമ്പോൾ 3 കഷണങ്ങളേക്കാൾ ചെറുതാകും—അതുകൊണ്ട് 1/3 ആണ് വലുത്!",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "1/4 and 1/3 are always equal", ml: "1/4-ഉം 1/3-ഉം തുല്യമാണ്" },
            correct: false,
          },
        ],
        fixedAnswer: "1/3",
        neemoReaction: {
          en: "Ooh! More equal pieces = smaller each piece! So 1/3 is bigger than 1/4. I won't fall for that again!",
          ml: "ഓഹോ! കൂടുതൽ കഷണങ്ങളാക്കുമ്പോൾ ഓരോന്നും ചെറുതാകും! അപ്പോൾ 1/3 ആണ് വലുത്. ഇനി തെറ്റില്ല!",
        },
      },
      {
        id: "fr-m2",
        topic: "Spot NEEMO's Same-Denominator Error",
        question: {
          en: "NEEMO tried adding two same-size pieces: 1/4 + 2/4. Where did NEEMO slip?",
          ml: "ഒരേ വലിപ്പമുള്ള കഷണങ്ങൾ നീമോ കൂട്ടിനോക്കി: 1/4 + 2/4. എവിടെയാണ് തെറ്റ്?",
        },
        steps: [
          { id: 1, text: { en: "Step 1: Both fractions have quarters (4 equal parts).", ml: "സ്റ്റെപ്പ് 1: രണ്ടിനും താഴെ 4 ആണ് (ഒരേ വലിപ്പമുള്ള കഷണങ്ങൾ)." }, isWrong: false },
          { id: 2, text: { en: "Step 2: Add tops (1 + 2 = 3) AND add bottoms (4 + 4 = 8), so 3/8!", ml: "സ്റ്റെപ്പ് 2: മുകളിലുള്ളത് കൂട്ടി (1 + 2 = 3), താഴെയുള്ളതും കൂട്ടി (4 + 4 = 8), ഉത്തരം 3/8!" }, isWrong: true },
        ],
        whyOptions: [
          {
            id: "a",
            text: {
              en: "The piece size stays fourths! 1 quarter + 2 quarters = 3 quarters (3/4), don't add denominators.",
              ml: "കഷണങ്ങളുടെ വലിപ്പം മാറുന്നില്ല! 1 കാൽ + 2 കാൽ = 3 കാൽ (3/4), താഴെയുള്ള സംഖ്യ കൂട്ടരുത്.",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "1 + 2 is 4, not 3", ml: "1 + 2 എന്നാൽ 4 ആണ്" },
            correct: false,
          },
        ],
        fixedAnswer: "3/4",
        neemoReaction: {
          en: "Right! 1 slice of a 4-slice pizza + 2 slices of a 4-slice pizza = 3/4 of the pizza—the slice size didn't shrink to eighths!",
          ml: "ശരിയാണ്! 4 കഷണമാക്കിയതിൽ 1 + 2 കഷണങ്ങൾ കൂട്ടിയാൽ 3/4 ആകും—കഷണങ്ങൾ ചെറുതാകുന്നില്ലല്ലോ!",
        },
      },
    ],
    quiz: [
      {
        id: "fr-q1",
        prompt: { en: "If a chapati is cut into 4 equal pieces and you take 3 pieces, what fraction is shaded?", ml: "ഒരു ചപ്പാത്തി 4 തുല്യ കഷണങ്ങളാക്കി 3 കഷണം എടുത്താൽ ഭിന്നസംഖ്യ ഏത്?" },
        options: ["4/3", "3/4", "1/4", "3/1"],
        answer: "3/4",
      },
      {
        id: "fr-q2",
        prompt: { en: "Which fraction is GREATER than 1/4?", ml: "ഇതിൽ 1/4-നേക്കാൾ വലുത് ഏത്?" },
        options: ["1/5", "1/8", "1/3", "1/10"],
        answer: "1/3",
      },
      {
        id: "fr-q3",
        prompt: { en: "What is 2/5 + 1/5?", ml: "2/5 + 1/5 എത്രയാണ്?" },
        options: ["3/10", "3/5", "2/10", "1/5"],
        answer: "3/5",
      },
    ],
  },
];

export function getChapterById(id) {
  return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
}
