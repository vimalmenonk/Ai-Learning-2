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
      {
        id: "pv-s3",
        topic: "Adding Zero & Tens",
        question: {
          en: "For Onam pookalam, Meera picked 40 marigold flowers and Karthik picked 25 flowers. How many flowers in all?",
          ml: "ഓണപ്പൂക്കളത്തിന് മീര 40 ചെണ്ടുമല്ലിയും കാർത്തിക് 25 പൂക്കളും ശേഖരിച്ചു. ആകെ എത്ര പൂക്കൾ ഉണ്ട്?",
        },
        visualPrompt: { type: "blocks", tens: 6, ones: 5, interactive: true },
        answer: "65",
        hints: {
          en: [
            "40 has 4 Tens and 0 Ones. Add 25 (2 Tens and 5 Ones).",
            "0 + 5 = 5 ones, and 4 Tens + 2 Tens = 6 Tens.",
          ],
          ml: [
            "40 എന്നാൽ 4 പത്തും 0 ഒറ്റയും. ഇതിനോട് 25 (2 പത്തും 5 ഒറ്റയും) കൂട്ടൂ.",
            "0 + 5 = 5 ഒറ്റയും, 4 + 2 = 6 പത്തും.",
          ],
        },
        misconceptions: [
          {
            match: "425",
            feedback: {
              en: "Careful! Don't glue 4 and 25 together—add 4 Tens + 2 Tens = 6 Tens!",
              ml: "ശ്രദ്ധിക്കൂ! 4-ഉം 25-ഉം ചേർത്ത് 425 ആക്കരുത്—4 പത്തും 2 പത്തും കൂട്ടിയാൽ 6 പത്ത്!",
            },
          },
        ],
      },
      {
        id: "pv-s4",
        topic: "Borrowing Across Zero",
        question: {
          en: "There were 40 mangoes in a basket and 14 were shared with neighbours. How many mangoes are left?",
          ml: "ഒരു കുട്ടയിൽ 40 മാങ്ങകൾ ഉണ്ടായിരുന്നു. അതിൽ 14 എണ്ണം അയൽക്കാർക്ക് കൊടുത്തു. ബാക്കി എത്ര മാങ്ങകൾ ഉണ്ട്?",
        },
        visualPrompt: { type: "blocks", tens: 3, ones: 10, interactive: true },
        answer: "26",
        hints: {
          en: [
            "40 has 0 ones, so open 1 Ten bundle into 10 ones! Now you have 3 Tens and 10 Ones.",
            "Subtract 14: 10 - 4 = 6 ones, and 3 - 1 = 2 tens.",
          ],
          ml: [
            "40-ൽ 0 ഒറ്റയായതുകൊണ്ട് 1 പത്ത് തുറന്ന് 10 ഒറ്റയാക്കൂ! ഇപ്പോൾ 3 പത്തും 10 ഒറ്റയും ഉണ്ട്.",
            "10 - 4 = 6 ഒറ്റ, 3 - 1 = 2 പത്ത്.",
          ],
        },
        misconceptions: [
          {
            match: "34",
            feedback: {
              en: "Ooh, watch out for the zero trap! In 40 - 14, we can't keep 4 in the ones place (0 - 4 needs borrowing 1 ten).",
              ml: "പൂജ്യത്തിന്റെ കെണിയിൽ വീഴരുത്! 0-ൽ നിന്ന് 4 കുറയ്ക്കാൻ 4-ൽ നിന്ന് 1 പത്ത് കടം വാങ്ങണം.",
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
      {
        id: "pv-m3",
        topic: "Spot NEEMO's Zero Borrowing Error",
        question: {
          en: "NEEMO tried solving 50 - 17. Spot the step where NEEMO got tricked by zero!",
          ml: "നീമോ 50 - 17 ചെയ്തുനോക്കി. പൂജ്യം കാരണം നീമോയ്ക്ക് എവിടെയാണ് തെറ്റ് പറ്റിയത്?",
        },
        steps: [
          { id: 1, text: { en: "Step 1: Look at 50 - 17.", ml: "സ്റ്റെപ്പ് 1: 50 - 17 എഴുതി." }, isWrong: false },
          { id: 2, text: { en: "Step 2: 0 take away 7 is just 7, and 5 - 1 = 4, so 47!", ml: "സ്റ്റെപ്പ് 2: 0-ൽ നിന്ന് 7 പോയാൽ 7, 5 - 1 = 4, അപ്പോൾ ഉത്തരം 47!" }, isWrong: true },
        ],
        whyOptions: [
          {
            id: "a",
            text: {
              en: "0 - 7 is not 7! Borrow 1 Ten from 5 so 0 becomes 10 (10 - 7 = 3), and 4 - 1 = 3 → 33.",
              ml: "0 - 7 എന്നാൽ 7 അല്ല! 5-ൽ നിന്ന് 1 പത്ത് കടം വാങ്ങി 10 - 7 = 3 എന്നാക്കണം, 4 - 1 = 3 → 33.",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "5 - 1 should be 5", ml: "5 - 1 എന്നത് 5 ആകണം" },
            correct: false,
          },
        ],
        fixedAnswer: "33",
        neemoReaction: {
          en: "Whoa, 47 is almost as big as 50! Zero means 'nothing there yet', so borrowing 1 Ten makes 10 - 7 = 3 → 33!",
          ml: "അയ്യോ, 47 എന്നത് 50-നടുത്ത് തന്നെയാണല്ലോ! 1 പത്ത് കടം വാങ്ങിയാൽ 10 - 7 = 3, ഉത്തരം 33!",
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
      {
        id: "pv-q4",
        prompt: { en: "What is 50 - 16?", ml: "50 - 16 എത്രയാണ്?" },
        options: ["46", "34", "36", "44"],
        answer: "34",
      },
      {
        id: "pv-q5",
        prompt: { en: "How many Tens are in 78?", ml: "78-ൽ എത്ര പത്തുകൾ ഉണ്ട്?" },
        options: ["8", "7", "15", "70"],
        answer: "7",
      },
    ],
    prerequisite: {
      skillId: "counting-tens",
      title: { en: "Counting in Tens & Ones", ml: "പത്തുകളും ഒറ്റകളും എണ്ണൽ" },
      explanation: {
        en: "Let's warm up with tiny numbers! 10 ones always lock together into 1 Ten rod. So 14 is 1 Ten + 4 Ones, and 23 is 2 Tens + 3 Ones.",
        ml: "ചെറിയ സംഖ്യകളിൽ നിന്ന് തുടങ്ങാം! 10 ഒറ്റകൾ ചേർന്നാൽ 1 പത്താകും. അപ്പോൾ 14 എന്നാൽ 1 പത്തും 4 ഒറ്റയും, 23 എന്നാൽ 2 പത്തും 3 ഒറ്റയും!",
      },
      visual: { type: "blocks", tens: 2, ones: 3, labelEn: "2 Tens + 3 Ones = 23", labelMl: "2 പത്ത് + 3 ഒറ്റ = 23" },
      quickQuestion: {
        prompt: { en: "Warm-up: What is 8 + 5? (Split 5 into 2 + 3 to make 10 first!)", ml: "ലളിത ചോദ്യം: 8 + 5 എത്ര? (ആദ്യം 8-ഉം 2-ഉം ചേർത്ത് 10 ആക്കൂ!)" },
        options: ["12", "13", "14"],
        answer: "13",
      },
    },
    games: [
      {
        id: "pv-g1",
        type: "blocks-target",
        prompt: { en: "Build the number 34 using Tens rods & Ones cubes!", ml: "പത്തിന്റെ വടികളും ഒറ്റയുടെ കട്ടകളും ഉപയോഗിച്ച് 34 ഉണ്ടാക്കൂ!" },
        targetTens: 3,
        targetOnes: 4,
      },
      {
        id: "pv-g2",
        type: "blocks-target",
        prompt: { en: "Build 26! How many Tens and how many Ones?", ml: "26 ഉണ്ടാക്കൂ! എത്ര പത്തും എത്ര ഒറ്റയും വേണം?" },
        targetTens: 2,
        targetOnes: 6,
      },
      {
        id: "pv-g3",
        type: "blocks-target",
        prompt: { en: "Challenge Round: Build 57!", ml: "ചലഞ്ച്: 57 ഉണ്ടാക്കി കാണിക്കൂ!" },
        targetTens: 5,
        targetOnes: 7,
      },
      {
        id: "pv-g4",
        type: "blocks-target",
        prompt: { en: "Speed Build: Make 40 using Tens only!", ml: "വേഗം പത്തുകൾ മാത്രം വച്ച് 40 ഉണ്ടാക്കൂ!" },
        targetTens: 4,
        targetOnes: 0,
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
      {
        id: "mul-s3",
        topic: "Multiplying by Zero",
        question: {
          en: "There are 5 empty plates on the table, with 0 laddoos on each plate. How many laddoos are there in total?",
          ml: "മേശപ്പുറത്ത് 5 ഒഴിഞ്ഞ പാത്രങ്ങൾ ഉണ്ട്, ഓരോന്നിലും 0 ലഡു. ആകെ എത്ര ലഡു ഉണ്ട്?",
        },
        visualPrompt: { type: "array", rows: 5, cols: 0, emoji: "🍽️", interactive: false },
        answer: "0",
        hints: {
          en: [
            "If every single plate is empty (0), adding 0 + 0 + 0 + 0 + 0 gives what?",
            "Anything multiplied by 0 equals 0!",
          ],
          ml: [
            "ഓരോ പാത്രത്തിലും ഒന്നുമില്ല (0) എങ്കിൽ ആകെ എത്രയുണ്ടാകും?",
            "ഏത് സംഖ്യയെയും 0 കൊണ്ട് ഗുണിച്ചാൽ 0 തന്നെയാണ്!",
          ],
        },
        misconceptions: [
          {
            match: "5",
            feedback: {
              en: "Careful! 5 is the number of plates, not laddoos! Each plate is empty (0), so 5 × 0 = 0.",
              ml: "ശ്രദ്ധിക്കൂ! 5 എന്നത് പാത്രങ്ങളുടെ എണ്ണമാണ്. ഒരു പാത്രത്തിലും ലഡു ഇല്ല (0), അതുകൊണ്ട് 5 × 0 = 0.",
            },
          },
        ],
      },
      {
        id: "mul-s4",
        topic: "Two-Step Equal Groups",
        question: {
          en: "Anu bought 3 packets of pens with 6 pens in each packet, and gave 4 pens to Manu. How many pens does Anu have left?",
          ml: "അനു 6 പേനകൾ വീതമുള്ള 3 പാക്കറ്റ് വാങ്ങി, അതിൽ 4 എണ്ണം മനുവിന് കൊടുത്തു. അനുവിന്റെ കൈയിൽ ബാക്കി എത്ര പേനയുണ്ട്?",
        },
        visualPrompt: { type: "array", rows: 3, cols: 6, emoji: "🖊️", interactive: true },
        answer: "14",
        hints: {
          en: [
            "Step 1: Find total pens first: 3 × 6 = ?",
            "3 × 6 = 18 pens. Now subtract the 4 pens given to Manu: 18 - 4 = ?",
          ],
          ml: [
            "ആദ്യം ആകെ പേനകൾ കാണൂ: 3 × 6 = ?",
            "3 × 6 = 18. ഇനി മനുവിന് കൊടുത്ത 4 കുറയ്ക്കൂ: 18 - 4 = ?",
          ],
        },
        misconceptions: [
          {
            match: "18",
            feedback: {
              en: "Great first step—3 × 6 is indeed 18! Don't forget Step 2: Anu gave 4 pens to Manu.",
              ml: "ആദ്യ ഭാഗം ശരിയാണ് (3 × 6 = 18)! പക്ഷെ മനുവിന് കൊടുത്ത 4 പേന കൂടി കുറയ്ക്കാൻ മറന്നുപോയോ?",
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
      {
        id: "mul-m3",
        topic: "Spot NEEMO's Zero Rule Error",
        question: {
          en: "NEEMO tried solving 7 × 0. Find where NEEMO slipped!",
          ml: "നീമോ 7 × 0 ചെയ്തുനോക്കി. എവിടെയാണ് തെറ്റ് പറ്റിയത്?",
        },
        steps: [
          { id: 1, text: { en: "Step 1: We have 7 baskets, each holding 0 mangoes.", ml: "സ്റ്റെപ്പ് 1: 7 കുട്ടകളിൽ ഓരോന്നിലും 0 മാങ്ങയുണ്ട്." }, isWrong: false },
          { id: 2, text: { en: "Step 2: 0 means nothing changes, so 7 × 0 = 7!", ml: "സ്റ്റെപ്പ് 2: 0 ആയതുകൊണ്ട് ഒന്നും മാറില്ല, ഉത്തരം 7!" }, isWrong: true },
        ],
        whyOptions: [
          {
            id: "a",
            text: {
              en: "Adding 0 leaves 7 unchanged (7 + 0 = 7), but 7 empty baskets hold 0 mangoes total (7 × 0 = 0)!",
              ml: "7 + 0 കൂട്ടിയാലാണ് 7 കിട്ടുക; 7 ഒഴിഞ്ഞ കുട്ടകളിൽ ആകെ 0 മാങ്ങയേ ഉണ്ടാകൂ (7 × 0 = 0)!",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "7 × 0 is 1", ml: "7 × 0 എന്നാൽ 1 ആണ്" },
            correct: false,
          },
        ],
        fixedAnswer: "0",
        neemoReaction: {
          en: "Aha! I mixed up '+ 0' and '× 0'! 7 empty baskets have 0 mangoes total!",
          ml: "ഓഹോ! ഞാൻ '+ 0'-ഉം '× 0'-ഉം മാറിപ്പോയി! 7 ഒഴിഞ്ഞ കുട്ടകളിൽ 0 മാങ്ങയേ കാണൂ!",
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
      {
        id: "mul-q4",
        prompt: { en: "What is 9 × 0?", ml: "9 × 0 എത്രയാണ്?" },
        options: ["9", "1", "0", "90"],
        answer: "0",
      },
      {
        id: "mul-q5",
        prompt: { en: "3 boxes of 8 pencils each, minus 2 broken pencils equals:", ml: "8 പെൻസിൽ വീതമുള്ള 3 പെട്ടിയിൽ നിന്ന് 2 എണ്ണം പോയാൽ ബാക്കി എത്ര?" },
        options: ["22", "24", "11", "9"],
        answer: "22",
      },
    ],
    prerequisite: {
      skillId: "repeated-addition",
      title: { en: "Skip Counting & Repeated Addition", ml: "കൂട്ടിച്ചേർത്തുള്ള എണ്ണൽ (Skip Counting)" },
      explanation: {
        en: "Before multiplying, think of jumping in equal steps! 2 + 2 + 2 means 3 jumps of 2, which lands on 6. Each jump has the exact same size!",
        ml: "ഗുണനത്തിന് മുൻപ് തുല്യമായി ചാടി എണ്ണാൻ നോക്കൂ! 2 + 2 + 2 എന്നാൽ 2 വീതം 3 ചാട്ടങ്ങൾ = 6.",
      },
      visual: { type: "array", rows: 3, cols: 2, emoji: "🥥", labelEn: "3 jumps of 2 = 2 + 2 + 2 = 6", labelMl: "2 വീതം 3 കൂട്ടങ്ങൾ = 6" },
      quickQuestion: {
        prompt: { en: "Warm-up: What is 5 + 5 + 5?", ml: "ലളിത ചോദ്യം: 5 + 5 + 5 എത്രയാണ്?" },
        options: ["10", "15", "20"],
        answer: "15",
      },
    },
    games: [
      {
        id: "mul-g1",
        type: "array-target",
        emoji: "🥥",
        prompt: { en: "Build 3 rows with 4 coconuts in each row (3 × 4)!", ml: "ഓരോ വരിയിലും 4 തേങ്ങ വീതം 3 വരികൾ (3 × 4) ഉണ്ടാക്കൂ!" },
        targetRows: 3,
        targetCols: 4,
      },
      {
        id: "mul-g2",
        type: "array-target",
        emoji: "🟠",
        prompt: { en: "Pack 4 boxes with 3 laddoos each (4 × 3)!", ml: "ഓരോ പെട്ടിയിലും 3 ലഡു വീതം 4 പെട്ടികൾ (4 × 3) നിറയ്ക്കൂ!" },
        targetRows: 4,
        targetCols: 3,
      },
      {
        id: "mul-g3",
        type: "array-target",
        emoji: "🍌",
        prompt: { en: "Arrange 2 bunches of 7 bananas (2 × 7)!", ml: "7 പഴം വീതമുള്ള 2 കുലകൾ (2 × 7) ഉണ്ടാക്കൂ!" },
        targetRows: 2,
        targetCols: 7,
      },
      {
        id: "mul-g4",
        type: "choice-challenge",
        prompt: { en: "Quick Challenge: Which gives MORE sweets—4 packs of 5, or 3 packs of 6?", ml: "ചലഞ്ച്: ഏതിലാണ് കൂടുതൽ മിഠായി—5 വീതമുള്ള 4 പാക്കറ്റോ, 6 വീതമുള്ള 3 പാക്കറ്റോ?" },
        options: ["4 × 5 (20)", "3 × 6 (18)", "Both are equal"],
        answer: "4 × 5 (20)",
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
      {
        id: "fr-s3",
        topic: "Adding Same-Denominator Fractions",
        question: {
          en: "Raju ate 2/6 of a ribbon cake and Diya ate 3/6. How much of the cake did they eat together? (Write like 5/6)",
          ml: "രാജു കേക്കിന്റെ 2/6 ഭാഗവും ദിയ 3/6 ഭാഗവും കഴിച്ചു. രണ്ടുപേരും കൂടി ആകെ എത്ര ഭാഗം കഴിച്ചു? (ഉദാ: 5/6)",
        },
        visualPrompt: { type: "fraction-builder", total: 6, target: 5 },
        answer: "5/6",
        hints: {
          en: [
            "Both pieces are sixths (bottom stays 6).",
            "Add only the top numbers: 2 sixths + 3 sixths = ? sixths.",
          ],
          ml: [
            "രണ്ടിനും താഴെ 6 തന്നെയാണ്.",
            "മുകളിലുള്ളവ മാത്രം കൂട്ടൂ: 2 + 3 = ? / 6.",
          ],
        },
        misconceptions: [
          {
            match: "5/12",
            feedback: {
              en: "Careful! Don't add the bottom numbers (6 + 6 = 12). The cake is still cut into 6 equal pieces, so keep 6 on the bottom!",
              ml: "താഴെയുള്ള സംഖ്യകൾ (6 + 6) കൂട്ടരുത്! കേക്കിന്റെ കഷണങ്ങളുടെ വലിപ്പം മാറുന്നില്ല, അതുകൊണ്ട് താഴെ 6 തന്നെ!",
            },
          },
        ],
      },
      {
        id: "fr-s4",
        topic: "Equivalent Half",
        question: {
          en: "A dosa is cut into 4 equal quarters. How many quarters equal HALF (1/2) of the dosa? (Type a number like 2)",
          ml: "ഒരു ദോശ 4 തുല്യ കഷണങ്ങളാക്കി. അതിൽ എത്ര കഷണങ്ങൾ ചേർന്നാൽ പകുതി (1/2) ദോശയാകും?",
        },
        visualPrompt: { type: "fraction-compare", left: [1, 2], right: [2, 4], interactive: true },
        answer: "2",
        hints: {
          en: [
            "Look at the 1/2 bar and the quarters bar (out of 4). How many quarters line up with 1/2?",
            "Half of 4 equal pieces is 2 pieces (2/4 = 1/2)!",
          ],
          ml: [
            "മുകളിലെ 1/2 ബാറും 4 കഷണങ്ങളാക്കിയ ബാറും താരതമ്യം ചെയ്യൂ.",
            "4 കഷണങ്ങളുടെ പകുതി എത്ര കഷണങ്ങളാണ്?",
          ],
        },
        misconceptions: [
          {
            match: "1",
            feedback: {
              en: "1/4 is only one quarter—you need one more quarter to reach half (1/2)!",
              ml: "1/4 എന്നാൽ കാൽ ഭാഗമേ ആകുന്നുള്ളൂ—പകുതിയാകാൻ ഒരു കാൽ കൂടി വേണം!",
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
      {
        id: "fr-m3",
        topic: "Spot NEEMO's Equivalent Fraction Error",
        question: {
          en: "NEEMO compared 1/2 and 2/4 and got puzzled! Catch the faulty step.",
          ml: "1/2-ഉം 2/4-ഉം താരതമ്യം ചെയ്തപ്പോൾ നീമോയ്ക്ക് തെറ്റിപ്പോയി! തെറ്റായ സ്റ്റെപ്പ് കണ്ടെത്തൂ.",
        },
        steps: [
          { id: 1, text: { en: "Step 1: One bar has 1 shaded out of 2, the other has 2 shaded out of 4.", ml: "സ്റ്റെപ്പ് 1: ഒന്നിൽ 2-ൽ 1 ഭാഗവും, മറ്റൊന്നിൽ 4-ൽ 2 ഭാഗവും ഷേഡ് ചെയ്തു." }, isWrong: false },
          { id: 2, text: { en: "Step 2: 2 is bigger than 1, so 2/4 MUST be bigger than 1/2!", ml: "സ്റ്റെപ്പ് 2: 1-നേക്കാൾ വലുത് 2 ആയതുകൊണ്ട് 2/4 ആണ് വലുത്!" }, isWrong: true },
        ],
        whyOptions: [
          {
            id: "a",
            text: {
              en: "2/4 and 1/2 cover the EXACT same half of the whole—they are equivalent fractions!",
              ml: "2/4-ഉം 1/2-ഉം മുഴുവൻ സാധനത്തിന്റെ ഒരേ പകുതി ഭാഗമാണ് (തുല്യ ഭിന്നസംഖ്യകൾ)!",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "1/2 is smaller than 1/4", ml: "1/2 എന്നത് 1/4-നേക്കാൾ ചെറുതാണ്" },
            correct: false,
          },
        ],
        fixedAnswer: "equal",
        neemoReaction: {
          en: "Whoa, cutting each half in two makes 2/4—the shaded amount didn't change at all! 1/2 = 2/4!",
          ml: "ശരിയാണല്ലോ! പകുതിയെ വീണ്ടും മുറിച്ചപ്പോൾ 2/4 ആയി—അളവ് മാറിയിട്ടേയില്ല! 1/2 = 2/4!",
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
      {
        id: "fr-q4",
        prompt: { en: "Which fraction is EQUAL to 1/2?", ml: "1/2-ന് തുല്യമായ ഭിന്നസംഖ്യ ഏത്?" },
        options: ["1/4", "2/4", "3/4", "2/6"],
        answer: "2/4",
      },
      {
        id: "fr-q5",
        prompt: { en: "Anu ate 1/6 of a cake and Manu ate 2/6. How much cake is LEFT?", ml: "അനു 1/6 കേക്കും മനു 2/6 കേക്കും കഴിച്ചാൽ ബാക്കി എത്ര ഭാഗം കേക്കുണ്ട്?" },
        options: ["3/6", "3/12", "4/6", "2/6"],
        answer: "3/6",
      },
    ],
    prerequisite: {
      skillId: "equal-parts",
      title: { en: "Equal Sharing & Fair Halves", ml: "തുല്യ ഭാഗങ്ങൾ (പകുതിയും കാലും)" },
      explanation: {
        en: "Fractions ONLY work when all pieces are the EXACT SAME size! Cutting one appam down the middle gives 2 equal halves (1/2 each). Cutting it into 4 equal pieces gives quarters (1/4).",
        ml: "എല്ലാ കഷണങ്ങളും തുല്യ വലിപ്പത്തിലാകുമ്പോഴാണ് ഭിന്നസംഖ്യയാകുന്നത്! ഒരു അപ്പം നടുവേ മുറിച്ചാൽ 2 തുല്യ പകുതികൾ (1/2) കിട്ടും.",
      },
      visual: { type: "fraction-compare", left: [1, 2], right: [1, 4], interactive: true, labelEn: "Half (1/2) vs Quarter (1/4)", labelMl: "പകുതി (1/2) vs കാൽ (1/4)" },
      quickQuestion: {
        prompt: { en: "Warm-up: If 2 friends share 1 dosa equally, what fraction does each friend get?", ml: "ലളിത ചോദ്യം: 2 കൂട്ടുകാർ 1 ദോശ തുല്യമായി പങ്കിട്ടാൽ ഒരാൾക്ക് എത്ര ഭാഗം കിട്ടും?" },
        options: ["1/2", "1/3", "2/1"],
        answer: "1/2",
      },
    },
    games: [
      {
        id: "fr-g1",
        type: "fraction-target",
        prompt: { en: "Shade 3/4 of the halwa bar!", ml: "ഹൽവയുടെ 3/4 ഭാഗം ഷേഡ് ചെയ്യൂ!" },
        targetNum: 3,
        targetDen: 4,
      },
      {
        id: "fr-g2",
        type: "fraction-target",
        prompt: { en: "Shade 2/6 of the bar!", ml: "ബാർ-ന്റെ 2/6 ഭാഗം ഷേഡ് ചെയ്യൂ!" },
        targetNum: 2,
        targetDen: 6,
      },
      {
        id: "fr-g3",
        type: "fraction-target",
        prompt: { en: "Make HALF using an 8-piece bar (4/8)!", ml: "8 കഷണങ്ങളുള്ള ബാറിൽ പകുതി (4/8) ഷേഡ് ചെയ്യൂ!" },
        targetNum: 4,
        targetDen: 8,
      },
      {
        id: "fr-g4",
        type: "choice-challenge",
        prompt: { en: "Quick Challenge: You're very hungry! Would you pick 1/3 or 1/5 of a halwa bar?", ml: "ചലഞ്ച്: നല്ല വിശപ്പുണ്ടെങ്കിൽ ഹൽവയുടെ 1/3 ആണോ 1/5 ആണോ വലുതായി കിട്ടുക?" },
        options: ["1/3 (Bigger slice!)", "1/5 (Smaller slice)", "Same size"],
        answer: "1/3 (Bigger slice!)",
      },
    ],
  },
  {
    id: "everyday-maths",
    gradeRange: { en: "Grades 1–5", ml: "ക്ലാസ് 1–5" },
    icon: "🪙",
    color: "#d97706",
    title: {
      en: "Everyday Money, Patterns & Puzzles",
      ml: "ദൈനംദിന പണവും സംഖ്യാക്രമങ്ങളും",
    },
    summary: {
      en: "Count Indian rupees, spot number patterns, and solve real-life Kerala shop & bus puzzles with NEEMO!",
      ml: "രൂപയും നാണയങ്ങളും എണ്ണാനും, സംഖ്യാ പാറ്റേണുകൾ കണ്ടുപിടിക്കാനും, കടയിലെ കണക്കുകൾ ചെയ്യാനും പഠിക്കാം!",
    },
    lessons: [
      {
        id: "em-1",
        title: { en: "Counting Notes & Coins at the Shop", ml: "കടയിൽ നോട്ടുകളും നാണയങ്ങളും എണ്ണാം" },
        body: {
          en: "At a Kerala bakery, if an unniyappam packet costs ₹25 and you pay with ₹10 notes and ₹5 coins: two ₹10 notes make ₹20, plus one ₹5 coin makes ₹25! Breaking amounts into 10s, 5s, and 1s makes mental maths super fast.",
          ml: "ബേക്കറിയിൽ 25 രൂപയുടെ സാധനം വാങ്ങുമ്പോൾ രണ്ട് 10 രൂപ നോട്ടുകൾ (20) + ഒരു 5 രൂപ നാണയം (5) = 25 രൂപ! 10-ഉം 5-ഉം 1-ഉം ആയി എണ്ണിയാൽ ബാക്കി കണക്കാക്കാൻ എളുപ്പമാണ്.",
        },
        visual: { type: "blocks", tens: 2, ones: 5, labelEn: "₹20 (2 Tens) + ₹5 (5 Ones) = ₹25", labelMl: "20 രൂപ + 5 രൂപ = 25 രൂപ" },
      },
      {
        id: "em-2",
        title: { en: "Finding Number Patterns (Skip Rules)", ml: "സംഖ്യാ പാറ്റേണുകൾ കണ്ടുപിടിക്കാം" },
        body: {
          en: "Look at bus stop numbers or steps: 5, 10, 15, 20, __. Each jump adds +5! Always check the difference between two neighbours to crack the secret rule.",
          ml: "5, 10, 15, 20, __ എന്ന ക്രമം നോക്കൂ. ഓരോ തവണയും +5 കൂടുകയാണ്! അടുത്തടുത്ത സംഖ്യകൾ തമ്മിലുള്ള വ്യത്യാസം നോക്കിയാൽ നിയമം പിടികിട്ടും.",
        },
        visual: { type: "array", rows: 4, cols: 5, emoji: "🪙", labelEn: "4 jumps of ₹5 = ₹5, ₹10, ₹15, ₹20", labelMl: "5 രൂപ വീതം 4 തവണ = 20 രൂപ" },
      },
    ],
    solveProblems: [
      {
        id: "em-s1",
        topic: "Making Change",
        question: {
          en: "Arjun bought a notebook for ₹32 and gave the shopkeeper a ₹50 note. How many rupees should Arjun get back?",
          ml: "അർജുൻ 32 രൂപയ്ക്ക് ഒരു നോട്ട്ബുക്ക് വാങ്ങി കടക്കാരന് 50 രൂപ കൊടുത്തു. ബാക്കി എത്ര രൂപ തിരികെ കിട്ടും?",
        },
        visualPrompt: { type: "blocks", tens: 1, ones: 8, interactive: true },
        answer: "18",
        hints: {
          en: [
            "Count up from 32 to 50! First add 8 to reach 40.",
            "From 40 to 50 is 10 more. So 8 + 10 = ?",
          ],
          ml: [
            "32-ൽ നിന്ന് 50 വരെ എണ്ണി നോക്കൂ! ആദ്യം 8 കൂട്ടിയാൽ 40 ആകും.",
            "40-ൽ നിന്ന് 50 ആകാൻ 10 കൂടി വേണം. അപ്പോൾ 8 + 10 = ?",
          ],
        },
        misconceptions: [
          {
            match: "22",
            feedback: {
              en: "Careful! 50 - 32 is not 22 (watch the 0 - 2 borrow!). Count up from 32: 32 + 8 = 40, 40 + 10 = 50.",
              ml: "50 - 32 എന്നാൽ 22 അല്ല! 32 + 22 കൂട്ടിയാൽ 54 ആകുമല്ലോ. 32-ൽ നിന്ന് 50 വരെ എണ്ണൂ: 8 + 10!",
            },
          },
        ],
      },
      {
        id: "em-s2",
        topic: "Number Pattern",
        question: {
          en: "Find the missing number in NEEMO's pattern: 4, 8, 12, 16, ___",
          ml: "നീമോയുടെ പാറ്റേണിലെ വിട്ടുപോയ സംഖ്യ കണ്ടെത്തൂ: 4, 8, 12, 16, ___",
        },
        visualPrompt: { type: "array", rows: 4, cols: 4, emoji: "⭐", interactive: false },
        answer: "20",
        hints: {
          en: [
            "How much do we add each step? 4 + ? = 8, 8 + ? = 12.",
            "Each jump adds +4! So add 4 to 16.",
          ],
          ml: [
            "ഓരോ തവണയും എത്ര വീതമാണ് കൂടുന്നത്? 4 + ? = 8.",
            "ഓരോ ചാട്ടത്തിലും +4 കൂടുന്നു! 16-നോട് 4 കൂട്ടൂ.",
          ],
        },
        misconceptions: [
          {
            match: "18",
            feedback: {
              en: "18 adds +2, but this pattern jumps by +4 each time (4, 8, 12, 16...)",
              ml: "2 കൂട്ടിയാൽ 18 ആകും, പക്ഷെ ഇവിടെ +4 വീതമാണ് കൂടുന്നത്!",
            },
          },
        ],
      },
      {
        id: "em-s3",
        topic: "Counting Coins & Notes",
        question: {
          en: "Lakshmi has two ₹10 notes, one ₹5 coin, and three ₹1 coins in her piggy bank. How much money does she have in total?",
          ml: "ലക്ഷ്മിയുടെ കൈയിൽ രണ്ട് 10 രൂപ നോട്ടും, ഒരു 5 രൂപ നാണയവും, മൂന്ന് 1 രൂപ നാണയങ്ങളും ഉണ്ട്. ആകെ എത്ര രൂപയുണ്ട്?",
        },
        visualPrompt: { type: "blocks", tens: 2, ones: 8, interactive: true },
        answer: "28",
        hints: {
          en: [
            "Two ₹10 notes = ₹20.",
            "Add the coins: ₹5 + ₹1 + ₹1 + ₹1 = ₹8. Now combine ₹20 + ₹8!",
          ],
          ml: [
            "രണ്ട് 10 രൂപ നോട്ടുകൾ = 20 രൂപ.",
            "നാണയങ്ങൾ കൂട്ടൂ: 5 + 1 + 1 + 1 = 8 രൂപ. ആകെ 20 + 8 = ?",
          ],
        },
        misconceptions: [
          {
            match: "16",
            feedback: {
              en: "Looks like you counted one ₹10 note instead of TWO ₹10 notes! 10 + 10 = 20, then + 8!",
              ml: "ഒരു 10 രൂപ മാത്രമാണോ കൂട്ടിയത്? രണ്ട് 10 രൂപ നോട്ടുകൾ (20) ഉണ്ട്!",
            },
          },
        ],
      },
    ],
    mistakeHunts: [
      {
        id: "em-m1",
        topic: "Spot NEEMO's Change Error",
        question: {
          en: "NEEMO paid ₹20 for a ₹13 mango juice. Find where NEEMO miscalculated the change!",
          ml: "13 രൂപയുടെ മാങ്ങാ ജ്യൂസിന് നീമോ 20 രൂപ കൊടുത്തു. ബാക്കി കണക്കാക്കിയതിൽ നീമോയ്ക്ക് എവിടെയാണ് തെറ്റിയത്?",
        },
        steps: [
          { id: 1, text: { en: "Step 1: Paid ₹20, cost is ₹13.", ml: "സ്റ്റെപ്പ് 1: കൊടുത്തത് 20 രൂപ, വില 13 രൂപ." }, isWrong: false },
          { id: 2, text: { en: "Step 2: 20 - 10 = 10, then ADD 3 → ₹13 change!", ml: "സ്റ്റെപ്പ് 2: 20 - 10 = 10, പിന്നെ 3 കൂട്ടിയാൽ 13 രൂപ ബാക്കി!" }, isWrong: true },
        ],
        whyOptions: [
          {
            id: "a",
            text: {
              en: "After subtracting ₹10, we must SUBTRACT the remaining ₹3 too: 10 - 3 = ₹7 change!",
              ml: "10 കുറച്ചതിന് ശേഷം ബാക്കി 3 രൂപയും കുറയ്ക്കണം: 10 - 3 = 7 രൂപയാണ് ബാക്കി!",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "20 - 10 is 5", ml: "20 - 10 എന്നാൽ 5 ആണ്" },
            correct: false,
          },
        ],
        fixedAnswer: "7",
        neemoReaction: {
          en: "Haha, if I paid ₹20 for ₹13 juice and got ₹13 back, the shopkeeper would lose money! ₹7 change is right!",
          ml: "ഹഹ, 13 രൂപയുടെ ജ്യൂസിന് 13 രൂപ തന്നെ ബാക്കി കിട്ടില്ലല്ലോ! 7 രൂപയാണ് ശരിയായ ബാക്കി!",
        },
      },
      {
        id: "em-m2",
        topic: "Spot NEEMO's Pattern Guess",
        question: {
          en: "NEEMO tried continuing 10, 20, 30, __. Spot the slip!",
          ml: "10, 20, 30, __ എന്ന ക്രമം നീമോ പൂരിപ്പിച്ചു നോക്കി. തെറ്റ് എവിടെ?",
        },
        steps: [
          { id: 1, text: { en: "Step 1: Numbers are 10, 20, 30.", ml: "സ്റ്റെപ്പ് 1: സംഖ്യകൾ 10, 20, 30." }, isWrong: false },
          { id: 2, text: { en: "Step 2: Just add +1 to 30, so next is 31!", ml: "സ്റ്റെപ്പ് 2: 30-നോട് +1 കൂട്ടിയാൽ മതി, അടുത്തത് 31!" }, isWrong: true },
        ],
        whyOptions: [
          {
            id: "a",
            text: {
              en: "Each jump adds +10 (not +1), so after 30 comes 30 + 10 = 40!",
              ml: "ഓരോ തവണയും +10 ആണ് കൂടുന്നത് (+1 അല്ല), അതുകൊണ്ട് 30 + 10 = 40!",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "30 + 1 is 32", ml: "30 + 1 എന്നാൽ 32 ആണ്" },
            correct: false,
          },
        ],
        fixedAnswer: "40",
        neemoReaction: {
          en: "Whoops! The rule was +10 every jump, not +1! 10, 20, 30, 40!",
          ml: "അയ്യോ! +10 വീതം കൂട്ടാനായിരുന്നു നിയമം! 10, 20, 30, 40!",
        },
      },
    ],
    quiz: [
      {
        id: "em-q1",
        prompt: { en: "Three ₹10 notes + one ₹5 coin equals:", ml: "മൂന്ന് 10 രൂപ നോട്ടുകളും ഒരു 5 രൂപ നാണയവും ചേർന്നാൽ എത്ര?" },
        options: ["₹15", "₹30", "₹35", "₹45"],
        answer: "₹35",
      },
      {
        id: "em-q2",
        prompt: { en: "What comes next: 3, 6, 9, 12, ___?", ml: "അടുത്ത സംഖ്യ ഏത്: 3, 6, 9, 12, ___?" },
        options: ["13", "14", "15", "16"],
        answer: "15",
      },
      {
        id: "em-q3",
        prompt: { en: "You buy a ₹18 ice cream and pay ₹20. How much change do you get?", ml: "18 രൂപയുടെ ഐസ്ക്രീം വാങ്ങി 20 രൂപ കൊടുത്താൽ ബാക്കി എത്ര?" },
        options: ["₹2", "₹3", "₹8", "₹12"],
        answer: "₹2",
      },
      {
        id: "em-q4",
        prompt: { en: "Which clock hand is shorter and shows the hour?", ml: "ക്ലോക്കിൽ മണിക്കൂർ കാണിക്കുന്ന ചെറിയ സൂചി ഏതാണ്?" },
        options: ["Hour hand", "Minute hand", "Second hand"],
        answer: "Hour hand",
      },
      {
        id: "em-q5",
        prompt: { en: "If a bus leaves at 9:00 and takes 30 minutes, when does it arrive?", ml: "9:00-ന് പുറപ്പെടുന്ന ബസ് 30 മിനിറ്റ് കൊണ്ട് എത്തുമെങ്കിൽ സമയം എത്ര?" },
        options: ["9:15", "9:30", "10:00", "9:45"],
        answer: "9:30",
      },
    ],
    prerequisite: {
      skillId: "skip-by-5-10",
      title: { en: "Skip Counting by 5s & 10s", ml: "5-ഉം 10-ഉം വീതം എണ്ണൽ" },
      explanation: {
        en: "Counting coins and patterns becomes super easy when you practice jumping by 5s (5, 10, 15, 20) and 10s (10, 20, 30, 40)!",
        ml: "5, 10, 15, 20 എന്നും 10, 20, 30, 40 എന്നും ചാടി എണ്ണാൻ പഠിച്ചാൽ പണം എണ്ണുന്നത് വളരെ എളുപ്പമാകും!",
      },
      visual: { type: "array", rows: 2, cols: 5, emoji: "🪙", labelEn: "2 rows of 5 coins = 10", labelMl: "5 നാണയം വീതം 2 വരി = 10" },
      quickQuestion: {
        prompt: { en: "Warm-up: What is 10 + 10 + 5?", ml: "ലളിത ചോദ്യം: 10 + 10 + 5 എത്രയാണ്?" },
        options: ["20", "25", "30"],
        answer: "25",
      },
    },
    games: [
      {
        id: "em-g1",
        type: "blocks-target",
        prompt: { en: "Make ₹45 using ₹10 notes (Tens) and ₹1 coins (Ones)!", ml: "10 രൂപ നോട്ടുകളും 1 രൂപ നാണയങ്ങളും വച്ച് 45 രൂപ ഉണ്ടാക്കൂ!" },
        targetTens: 4,
        targetOnes: 5,
      },
      {
        id: "em-g2",
        type: "choice-challenge",
        prompt: { en: "Quick Challenge: Which is MORE money—two ₹10 notes or five ₹5 coins?", ml: "ചലഞ്ച്: ഏതിലാണ് കൂടുതൽ പണം—രണ്ട് 10 രൂപ നോട്ടോ, അഞ്ച് 5 രൂപ നാണയമോ?" },
        options: ["Five ₹5 coins (₹25)", "Two ₹10 notes (₹20)", "Both equal"],
        answer: "Five ₹5 coins (₹25)",
      },
      {
        id: "em-g3",
        type: "choice-challenge",
        prompt: { en: "Pattern Boss: 100, 90, 80, ___ — what comes next?", ml: "പാറ്റേൺ ചലഞ്ച്: 100, 90, 80, ___ — അടുത്തത് ഏത്?" },
        options: ["70", "75", "85"],
        answer: "70",
      },
    ],
  },
];

export function getChapterById(id) {
  return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
}
