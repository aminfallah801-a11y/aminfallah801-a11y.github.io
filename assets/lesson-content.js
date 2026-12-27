/* =====================================================================
   Lesson Studio v6 — Rich Pedagogical Content for ALL 21 Lessons
   Goals, Grammar Spotlight, Common Iranian-Student Traps, Culture Tips,
   Interactive Role-Play, Sentence Builder & 3-Question Exit Ticket!
   Made by Mohammad Amin Fallah — EFL Teacher, Ardakan
   ===================================================================== */
window.LESSON_STUDIO = {
  p1_l1: {
    g: 1, n: 1, theme: 'Identity & Greetings', accent: '#2563EB',
    goals: [
      ['Greet teachers and friends politely', 'احوال‌پرسی مؤدبانه با معلم و دوستان'],
      ['Introduce yourself with my name is…', 'معرفی خود با جمله My name is…'],
      ['Ask and spell a person’s name', 'پرسیدن و هجی کردن نام افراد']
    ],
    grammar: {
      title: 'Verb to be (am / is) & Possessives',
      formula: "What's your name?  →  My name is Ali. / I'm Ali.",
      tipEn: 'Use "Mr." for men, "Mrs." for married women, and "Miss" for unmarried women + last name (e.g., Miss Moniri).',
      tipFa: 'برای آقایان از Mr.، خانم‌های متأهل Mrs. و خانم‌های مجرد Miss به همراه نام خانوادگی استفاده می‌کنیم.',
      pillar: 'tobe'
    },
    trap: {
      wrong: 'My name Ali. / What your name?',
      right: "My name is Ali. / What's your name?",
      whyEn: 'In Persian we often drop "ast", but English ALWAYS needs "is" / "\'s"!',
      whyFa: 'در فارسی گاهی فعل «است» حذف می‌شود، اما در انگلیسی وجود is یا \'s الزامی است!'
    },
    culture: {
      title: 'Titles vs First Names',
      en: 'In school, call teachers Mr./Mrs./Miss + Last Name ("Good morning, Mr. Ahmadi"), never Mr. + First Name alone.',
      fa: 'در محیط مدرسه، معلم را با Mr./Mrs./Miss + نام خانوادگی صدا می‌زنیم، نه نام کوچک!'
    },
    roleplay: {
      speaker: 'Teacher', prompt: 'Hello! Welcome to our class. What’s your name?', promptFa: 'سلام! به کلاس ما خوش آمدی. اسمت چیه؟',
      options: [
        { text: "Hi! I'm Mina. Nice to meet you.", ok: true, reply: 'Nice to meet you too, Mina!' },
        { text: 'I am fine, thank you.', ok: false, reply: 'Close, but the teacher asked for your name!' },
        { text: 'Good night, teacher.', ok: false, reply: 'We say Good night only when leaving to sleep.' }
      ]
    },
    scramble: { words: ['is', 'My', 'last', 'name', 'Karimi.'], answer: 'My last name is Karimi.', fa: 'نام خانوادگی من کریمی است.' },
    exit: [
      { q: '___ your name?', opts: ["What's", 'What', 'Who', 'How old'], ans: "What's", why: "English needs is / 's: What's your name?" },
      { q: 'How do you spell "Ali"?', opts: ['A-L-I', 'Yes, I am.', 'Fine, thanks.', 'Hello!'], ans: 'A-L-I', why: 'Spell = say the letters one by one.' },
      { q: 'Choose the polite greeting for a female teacher:', opts: ['Good morning, Mrs. Rad.', 'Hi, Rad!', 'Good morning, Mrs. Sara.', 'Hey, girl!'], ans: 'Good morning, Mrs. Rad.', why: 'Use Mrs./Miss + last name for teachers.' }
    ]
  },

  p1_l2: {
    g: 1, n: 2, theme: 'Classroom & People', accent: '#2563EB',
    goals: [
      ['Ask who someone is with Who is…?', 'پرسیدن هویت افراد با Who is…?'],
      ['Introduce classmates using This / That', 'معرفی همکلاسی با This / That'],
      ['Use he / she correctly for people', 'کاربرد درست ضمایر he و she']
    ],
    grammar: {
      title: 'Who is…? • This / That • He / She',
      formula: "Who is that boy?  →  That's Erfan. He's my classmate.",
      tipEn: 'Use "This is" for someone near you, and "That is" for someone further away.',
      tipFa: 'برای اشاره به فرد نزدیک از This is و برای فرد دورتر از That is استفاده می‌کنیم.',
      pillar: 'tobe'
    },
    trap: {
      wrong: 'She is my brother. / Who he is?',
      right: 'He is my brother. / Who is he?',
      whyEn: 'In English, "he" = male, "she" = female, and "is" comes BEFORE "he/she" in questions.',
      whyFa: 'در فارسی ضمیر «او» مشترک است، اما در انگلیسی he برای آقا و she برای خانم است. در سوال، is قبل از فاعل می‌آید.'
    },
    culture: {
      title: 'Introducing a Friend',
      en: 'When you introduce a classmate, add one friendly detail: "This is Reza. He’s our new classmate." Then say "Nice to meet you!"',
      fa: 'هنگام معرفی دوست، یک توضیح کوتاه هم بگویید: «این رضا است. همکلاسی جدید ماست.» و سپس بگویید خوشبختم!'
    },
    roleplay: {
      speaker: 'Ali', prompt: 'Who is that boy?', promptFa: 'آن پسر کیست؟',
      options: [
        { text: "That's Erfan. He's our new classmate.", ok: true, reply: "Let's go and talk to him!" },
        { text: "She's my brother.", ok: false, reply: 'Use "He" for a boy, not "She".' },
        { text: "I'm thirteen.", ok: false, reply: 'That answers "How old are you?", not "Who is that boy?".' }
      ]
    },
    scramble: { words: ['is', 'my', 'This', 'friend', 'Maryam.'], answer: 'This is my friend Maryam.', fa: 'این دوست من مریم است.' },
    exit: [
      { q: '___ is that girl? — That is Mina.', opts: ['Who', 'What', 'Where', 'When'], ans: 'Who', why: 'Use Who to ask about a person.' },
      { q: "That's my classmate. ___ name is Ali.", opts: ['His', 'Her', 'My', 'You'], ans: 'His', why: 'Ali is male → His.' },
      { q: 'Which question order is correct?', opts: ['Who is he?', 'Who he is?', 'He who is?', 'Is who he?'], ans: 'Who is he?', why: 'Wh- word + is + subject.' }
    ]
  },

  p1_l3: {
    g: 1, n: 3, theme: 'Numbers & Birthdays', accent: '#2563EB',
    goals: [
      ['Ask and say someone’s age', 'پرسیدن و گفتن سن افراد'],
      ['Hear the difference between -teen and -ty', 'تشخیص تلفظ اعداد ۱۳ تا ۱۹ از ۳۰ تا ۹۰'],
      ['Say birthday months in English', 'گفتن ماه تولد به انگلیسی']
    ],
    grammar: {
      title: 'How old…? • Numbers 1–100 • in + Month',
      formula: "How old is your brother?  →  He's thirteen. (in Mehr)",
      tipEn: 'Never say "I have 13 years"! Always use "to be": I am 13 (years old).',
      tipFa: 'هرگز نگویید I have 13 years! در انگلیسی برای سن همیشه از am/is/are استفاده می‌کنیم.',
      pillar: 'wh'
    },
    trap: {
      wrong: 'I have 13 years old. / thirTEEN vs THIRty',
      right: 'I am 13 years old.',
      whyEn: 'Persian uses «دارم» (have), but English uses «هستم» (am/is/are) for age!',
      whyFa: 'در فارسی از فعل «داشتن» برای سن استفاده می‌کنیم، اما در انگلیسی فعل «بودن» (am/is/are) به کار می‌رود.'
    },
    culture: {
      title: 'Iranian Months & Stress Tip',
      en: 'Stress the END for teens (thir-TEEN = 13) and the START for tens (THIR-ty = 30). Birthday months always take "in": in Farvardin, in Azar.',
      fa: 'تکیه صدا در اعداد ۱۳–۱۹ روی هجای دوم (thirTEEN) و در دهگان روی هجای اول (THIRty) است.'
    },
    roleplay: {
      speaker: 'Nader', prompt: 'How old is your brother, Iman?', promptFa: 'برادرت چند سال دارد ایمان؟',
      options: [
        { text: "He's thirteen.", ok: true, reply: 'Thirteen? Oh, nice! When is his birthday?' },
        { text: 'He has thirteen.', ok: false, reply: 'Use "is", not "has", for age!' },
        { text: 'Yes, he is.', ok: false, reply: 'How old needs a number answer.' }
      ]
    },
    scramble: { words: ['is', 'old', 'your', 'How', 'sister?'], answer: 'How old is your sister?', fa: 'خواهرت چند سال دارد؟' },
    exit: [
      { q: 'I ___ twelve years old.', opts: ['am', 'have', 'is', 'are'], ans: 'am', why: 'Always use am/is/are for age.' },
      { q: 'My birthday is ___ Mehr.', opts: ['in', 'on', 'at', 'to'], ans: 'in', why: 'Months always take "in".' },
      { q: 'Which number ends in "-ty"?', opts: ['forty (40)', 'fourteen (14)', 'thirteen (13)', 'fifteen (15)'], ans: 'forty (40)', why: 'Note the spelling: forty (no "u"!).' }
    ]
  },

  p1_l4: {
    g: 1, n: 4, theme: 'Family & Jobs', accent: '#2563EB',
    goals: [
      ['Name family members and common jobs', 'نام بردن اعضای خانواده و شغل‌ها'],
      ['Ask Yes/No questions with Is that your…?', 'سوال بله/خیر با Is that your…?'],
      ['Use a / an correctly before jobs', 'کاربرد درست a و an قبل از شغل']
    ],
    grammar: {
      title: 'a / an + Jobs & Short Answers',
      formula: "Is that your father?  →  Yes, he is. He is a doctor / an engineer.",
      tipEn: 'In English, singular jobs ALWAYS need "a" or "an" (a teacher, an engineer).',
      tipFa: 'در انگلیسی قبل از نام مفرد شغل همیشه a یا an می‌آید (قبل از صدای مصوت: an).',
      pillar: 'articles'
    },
    trap: {
      wrong: 'My father is doctor. / He is a engineer.',
      right: 'My father is a doctor. / He is an engineer.',
      whyEn: 'Never forget a/an before a job; "engineer" starts with a vowel sound so use "an"!',
      whyFa: 'حرف تعریف a/an قبل از شغل در انگلیسی الزامی است و قبل از engineer که با صدای مصوت شروع می‌شود an می‌آید.'
    },
    culture: {
      title: 'Respecting Family Elders',
      en: 'In Iran, families are close — learn "uncle" (عمو/دایی), "aunt" (عمه/خاله), and "cousin" (پسرعمو/دخترخاله…). English uses one word "cousin" for all!',
      fa: 'در انگلیسی برخلاف فارسی که عمو، دایی، خاله و عمه جدا هستند، همه‌ فرزندانشان فقط «cousin» نامیده می‌شوند.'
    },
    roleplay: {
      speaker: 'Student 1', prompt: 'Nice picture! Is that your father?', promptFa: 'عکس قشنگیه! آیا آن پدرت است؟',
      options: [
        { text: "Yes, he is. He's an engineer.", ok: true, reply: 'Oh great! How old is he?' },
        { text: 'Yes, she is doctor.', ok: false, reply: 'Use "he" for father and "a" before doctor.' },
        { text: 'He is my sister.', ok: false, reply: 'Sister is female!' }
      ]
    },
    scramble: { words: ['is', 'My', 'a', 'uncle', 'teacher.'], answer: 'My uncle is a teacher.', fa: 'عموی/دایی من معلم است.' },
    exit: [
      { q: 'My brother is ___ architect.', opts: ['an', 'a', 'are', 'in'], ans: 'an', why: '"architect" starts with a vowel sound → an.' },
      { q: 'Is that your mother? — Yes, ___.', opts: ['she is', 'he is', 'it is', 'she am'], ans: 'she is', why: 'Mother = she → Yes, she is.' },
      { q: 'Who is your father’s brother?', opts: ['uncle', 'aunt', 'cousin', 'sister'], ans: 'uncle', why: 'Both father’s and mother’s brother = uncle.' }
    ]
  },

  p1_l5: {
    g: 1, n: 5, theme: 'Clothes & Description', accent: '#2563EB',
    goals: [
      ['Describe clothes with is wearing', 'توصیف لباس‌ها با is wearing'],
      ['Put color & size adjectives before nouns', 'قرار دادن صفت رنگ و اندازه قبل از اسم'],
      ['Spot people in a crowd accurately', 'توصیف و پیدا کردن افراد در جمع']
    ],
    grammar: {
      title: 'is wearing + Adjective Order',
      formula: "He's wearing a gray suit.  (size/color + noun)",
      tipEn: 'In English, adjectives go BEFORE the noun ("a tall man", NOT "a man tall")!',
      tipFa: 'برخلاف فارسی («مرد قدبلند»)، در انگلیسی صفت قبل از اسم می‌آید: a tall man / a blue shirt.',
      pillar: 'cont'
    },
    trap: {
      wrong: 'He wearing a suit gray. / She has tall.',
      right: "He's wearing a gray suit. / She is tall.",
      whyEn: 'Always include "is/\'s" before wearing, put color before noun, and use "is" for tall/short!',
      whyFa: 'حتماً قبل از wearing فعل is بیاورید، صفت را قبل از اسم بگذارید و برای قد از is استفاده کنید.'
    },
    culture: {
      title: 'Iranian Clothing Words in English',
      en: 'Notice how textbook English keeps cultural words natural: "chador", "manteau", and "scarf" — no translation needed!',
      fa: 'کلمات فرهنگی مثل chador و manteau به همان صورت در مکالمات انگلیسی ایران به کار می‌روند.'
    },
    roleplay: {
      speaker: 'Father', prompt: 'Is that your English teacher?', promptFa: 'آیا آن معلم انگلیسی شماست؟',
      options: [
        { text: "No, my teacher is the tall man. He's wearing a gray suit.", ok: true, reply: 'Oh, I see him now! He looks very kind.' },
        { text: 'He wears a suit gray now.', ok: false, reply: 'Use "is wearing" for right now, and put "gray" before "suit".' },
        { text: 'No, he is wearing red.', ok: false, reply: 'Say what item of clothing he is wearing too!' }
      ]
    },
    scramble: { words: ['wearing', 'a', "She's", 'blue', 'scarf.'], answer: "She's wearing a blue scarf.", fa: 'او یک روسری آبی پوشیده است.' },
    exit: [
      { q: 'Which sentence has the right word order?', opts: ['He is wearing a black shirt.', 'He is wearing a shirt black.', 'He wearing black shirt.', 'He a black shirt is wearing.'], ans: 'He is wearing a black shirt.', why: 'be + wearing + a + color + noun.' },
      { q: 'My friend is ___ and friendly.', opts: ['tall', 'wearing', 'suit', 'has'], ans: 'tall', why: 'Use adjective "tall" after "is".' },
      { q: 'Use "a" before which clothes phrase?', opts: ['T-shirt', 'shoes', 'pants', 'glasses'], ans: 'T-shirt', why: 'Shoes, pants & glasses are plural!' }
    ]
  },

  p1_l6: {
    g: 1, n: 6, theme: 'Home & Daily Space', accent: '#2563EB',
    goals: [
      ['Name rooms in a house', 'نام بردن اتاق‌های خانه به انگلیسی'],
      ['Say where people are with in the…', 'گفتن مکان افراد در خانه با in the…'],
      ['Say what someone is doing right now', 'بیان کاری که الان در حال انجام است']
    ],
    grammar: {
      title: 'Where is…? & Present Continuous',
      formula: "Where are you?  →  I'm in the kitchen. I'm cooking.",
      tipEn: 'Rooms use "in the" (in the kitchen, in the bedroom). For actions happening now: am/is/are + verb-ing.',
      tipFa: 'برای اتاق‌های خانه از in the استفاده می‌کنیم و برای کار در حال انجام: am/is/are + ing.',
      pillar: 'prep'
    },
    trap: {
      wrong: 'I am on the kitchen. / She cooking dinner.',
      right: 'I am in the kitchen. / She is cooking dinner.',
      whyEn: 'Rooms are enclosed spaces → "in". And "-ing" verbs ALWAYS need am/is/are!',
      whyFa: 'فضاهای بسته (اتاق‌ها) همیشه in می‌گیرند و فعل ing دار حتماً به am/is/are نیاز دارد.'
    },
    culture: {
      title: 'Traditional & Modern Homes',
      en: 'Many Ardakan & Yazd homes have a lovely "yard" (حیاط) and a "guest room" — words you can proudly share with English speakers!',
      fa: 'خانه‌های سنتی اردکان و یزد حیاط و اتاق مهمان دارند که با yard و living room / guest room به خوبی توصیف می‌شوند.'
    },
    roleplay: {
      speaker: 'Ali', prompt: 'Mom, where are you?', promptFa: 'مامان، کجا هستی؟',
      options: [
        { text: "I'm in the kitchen. I'm making lunch.", ok: true, reply: 'Great! I am doing my homework in my bedroom.' },
        { text: "I'm at the kitchen.", ok: false, reply: 'Use "in the kitchen" for rooms.' },
        { text: 'I make lunch in Sunday.', ok: false, reply: 'Use "I am making" for right now.' }
      ]
    },
    scramble: { words: ['the', 'Dad', 'is', 'in', 'garage.'], answer: 'Dad is in the garage.', fa: 'بابا در پارکینگ/گاراژ است.' },
    exit: [
      { q: 'My sister is sleeping ___ her bedroom.', opts: ['in', 'on', 'at', 'to'], ans: 'in', why: 'Rooms always take "in".' },
      { q: 'What is Reza doing? — He ___ TV.', opts: ['is watching', 'watching', 'watch', 'watches'], ans: 'is watching', why: 'Present Continuous needs is + verb-ing.' },
      { q: 'Where do you cook food?', opts: ['kitchen', 'garage', 'bedroom', 'bathroom'], ans: 'kitchen', why: 'We cook in the kitchen.' }
    ]
  },

  p1_l7: {
    g: 1, n: 7, theme: 'Neighborhood & Plans', accent: '#2563EB',
    goals: [
      ['Say street addresses & phone numbers', 'گفتن آدرس خیابان و شماره تلفن'],
      ['Ask & tell the time cleanly', 'پرسیدن و گفتن ساعت'],
      ['Use on (street) and at (number/time)', 'تفکیک کاربرد on برای خیابان و at برای پلاک/ساعت']
    ],
    grammar: {
      title: 'on [street] • at [number / time]',
      formula: "I live on Azadi Street, at number 25. / At 5 o'clock.",
      tipEn: 'Say phone numbers digit by digit (zero = "oh" or "zero"). Use "going to" for near plans!',
      tipFa: 'شماره تلفن را رقم‌به‌رقم می‌خوانیم. برای خیابان on و برای ساعت یا پلاک دقیق at می‌آید.',
      pillar: 'prep'
    },
    trap: {
      wrong: 'I live in Azadi Street. / I come in 4 o’clock.',
      right: 'I live on Azadi Street. / I come at 4 o’clock.',
      whyEn: 'Streets take "on"; exact times take "at" — a top junior-high exam favorite!',
      whyFa: 'یکی از نکات همیشگی امتحانات: خیابان ← on، ساعت دقیق ← at، شهر ← in!'
    },
    culture: {
      title: 'Iranian Address Order in English',
      en: 'In English, addresses go from SMALLEST to BIGGEST: No. 12, Bahar Alley, Azadi Street, Ardakan, Iran.',
      fa: 'در انگلیسی آدرس از کوچک به بزرگ نوشته می‌شود: پلاک ← کوچه ← خیابان ← شهر ← کشور.'
    },
    roleplay: {
      speaker: 'Friend', prompt: "Ali's not well. I'm going to visit him today. What time can you come?", promptFa: 'حال علی خوب نیست. امروز می‌رم ملاقاتش. چه ساعتی می‌تونی بیای؟',
      options: [
        { text: "I can come at five o'clock.", ok: true, reply: "Perfect! Let's meet on Bahar Street." },
        { text: "I can come in five o'clock.", ok: false, reply: 'Exact clock times take "at", not "in".' },
        { text: 'My number is on Tehran.', ok: false, reply: 'That does not answer "What time?".' }
      ]
    },
    scramble: { words: ['live', 'I', 'on', 'Bahar', 'Street.'], answer: 'I live on Bahar Street.', fa: 'من در خیابان بهار زندگی می‌کنم.' },
    exit: [
      { q: 'Let’s meet ___ 6:30.', opts: ['at', 'on', 'in', 'to'], ans: 'at', why: 'Exact clock time → at.' },
      { q: 'She lives ___ Shariati Avenue.', opts: ['on', 'at', 'in', 'for'], ans: 'on', why: 'Streets & avenues → on.' },
      { q: '___ is your phone number?', opts: ['What', 'Who', 'Where', 'When'], ans: 'What', why: 'Ask for phone numbers with What.' }
    ]
  },

  p1_l8: {
    g: 1, n: 8, theme: 'Food & Preferences', accent: '#2563EB',
    goals: [
      ['Say you are hungry or thirsty', 'بیان گرسنگی و تشنگی با to be'],
      ['Talk about Iranian & world foods', 'نام بردن غذاها و نوشیدنی‌ها'],
      ['Ask & answer What’s your favorite…?', 'پرسش و پاسخ درباره غذای مورد علاقه']
    ],
    grammar: {
      title: "I'm hungry/thirsty • What's your favorite…?",
      formula: "What's your favorite food?  →  My favorite food is kebab.",
      tipEn: 'Just like age, English uses "am/is/are" for hunger/thirst: "I am hungry", NOT "I have hungry"!',
      tipFa: 'برای گرسنگی و تشنگی هم مثل سن از فعل بودن (am/is/are) استفاده می‌کنیم، نه have!',
      pillar: 'wh'
    },
    trap: {
      wrong: 'I have hungry. / My favorite food kebab.',
      right: "I'm hungry. / My favorite food is kebab.",
      whyEn: 'Always say "I\'m hungry / thirsty" and keep "is" before the food name.',
      whyFa: 'بگویید I\'m hungry / I\'m thirsty و فعل is را در جمله حذف نکنید.'
    },
    culture: {
      title: 'Sharing Food in Iran',
      en: 'Learn to describe beloved Iranian dishes in English: rice and kebab, ash, fesenjan, tahdig, and Ardakan’s famous halva ardeh & konjed!',
      fa: 'معرفی غذاهای محلی مثل کباب، آش و حلوا ارده اردکان به انگلیسی مهارت بسیار جذابی است!'
    },
    roleplay: {
      speaker: 'Student', prompt: "I'm hungry. What's for lunch?", promptFa: 'گرسنه‌ام. ناهار چی داریم؟',
      options: [
        { text: 'Rice and kebab! Would you like some water too?', ok: true, reply: "Yes, please! I'm thirsty too." },
        { text: 'I have hungry too.', ok: false, reply: 'Use "I am hungry", not "I have hungry".' },
        { text: 'At seven o’clock.', ok: false, reply: 'That answers "When?", not "What\'s for lunch?".' }
      ]
    },
    scramble: { words: ['favorite', 'food', 'My', 'is', 'soup.'], answer: 'My favorite food is soup.', fa: 'غذای مورد علاقه من سوپ است.' },
    exit: [
      { q: 'I want some water. I am ___.', opts: ['thirsty', 'hungry', 'tired', 'happy'], ans: 'thirsty', why: 'Water is for being thirsty.' },
      { q: '___ is for dinner? — Chicken and rice.', opts: ['What', 'Who', 'Where', 'How old'], ans: 'What', why: 'Ask about food items with What.' },
      { q: 'Choose the right sentence:', opts: ['My favorite drink is tea.', 'My favorite drink tea.', 'I have thirsty.', 'Favorite my drink is tea.'], ans: 'My favorite drink is tea.', why: 'Keep "is" and normal adjective order.' }
    ]
  },

  p2_l1: {
    g: 2, n: 1, theme: 'Countries & Languages', accent: '#059669',
    goals: [
      ['Ask & say where someone is from', 'پرسیدن و گفتن کشور و ملیت'],
      ['Talk about languages with speak/speaks', 'گفتن زبان‌ها با speak / speaks'],
      ['Contrast country vs nationality accurately', 'تفکیک اسم کشور و ملیت']
    ],
    grammar: {
      title: 'Where are you from? • speaks + language',
      formula: "I'm from Iran. I'm Iranian.  |  He speaks French.",
      tipEn: 'Countries, nationalities & languages ALWAYS start with a CAPITAL letter (Iran, French, English).',
      tipFa: 'نام کشورها، ملیت‌ها و زبان‌ها در انگلیسی همیشه با حرف بزرگ شروع می‌شوند!',
      pillar: 'tobe'
    },
    trap: {
      wrong: 'I am from Iranian. / He speak english.',
      right: 'I am from Iran. (I am Iranian.) / He speaks English.',
      whyEn: 'Use "from + country", NO "from" before nationality, and add "-s" for "he/she speaks"!',
      whyFa: 'بعد از from نام کشور می‌آید (نه ملیت) و برای he/she فعل speak باید -s بگیرد.'
    },
    culture: {
      title: 'Persian vs Farsi',
      en: 'In international English, both "Persian" and "Farsi" are understood — textbooks prefer "Persian" for the language and "Iranian" for nationality.',
      fa: 'در کتاب‌های رسمی انگلیسی زبان ایران را Persian و ملیت را Iranian می‌نویسند.'
    },
    roleplay: {
      speaker: 'Mr. Chaychi', prompt: 'Nice to meet you, Sam. Where are you from?', promptFa: 'خوشبختم سم. اهل کجا هستی؟',
      options: [
        { text: "I'm from France, and I speak French and English.", ok: true, reply: 'Wonderful! Welcome to Iran!' },
        { text: "I'm from French.", ok: false, reply: 'French is the nationality/language — use the country "France".' },
        { text: 'He speaks English.', ok: false, reply: 'Use "I" when talking about yourself!' }
      ]
    },
    scramble: { words: ['speaks', 'He', 'and', 'French', 'Persian.'], answer: 'He speaks French and Persian.', fa: 'او فرانسوی و فارسی صحبت می‌کند.' },
    exit: [
      { q: 'Where are you ___? — Brazil.', opts: ['from', 'in', 'on', 'at'], ans: 'from', why: 'Ask origin with Where…from?' },
      { q: 'Mina ___ English and a little Arabic.', opts: ['speaks', 'speak', 'speaking', 'is speak'], ans: 'speaks', why: 'She + Simple Present → speaks.' },
      { q: 'Which word is a nationality?', opts: ['Spanish', 'Spain', 'China', 'Germany'], ans: 'Spanish', why: 'Spain → Spanish.' }
    ]
  },

  p2_l2: {
    g: 2, n: 2, theme: 'Routines & Schedule', accent: '#059669',
    goals: [
      ['Name all 7 days of the week', 'نام بردن هر ۷ روز هفته با حرف بزرگ'],
      ['Talk about weekly routines (Simple Present)', 'بیان برنامه‌های هفتگی با زمان حال ساده'],
      ['Pair on + day and in + part of day', 'استفاده درست از on برای روز و in برای بخش روز']
    ],
    grammar: {
      title: 'Simple Present (do/does) • on / in / at',
      formula: "What do you do on Sundays?  →  I go to the gym in the afternoon.",
      tipEn: 'Days take "on" (on Saturdays); morning/afternoon/evening take "in the"; night takes "at"!',
      tipFa: 'روز هفته ← on | صبح/عصر/غروب ← in the | شب ← at night.',
      pillar: 'present'
    },
    trap: {
      wrong: 'I go to school in Sundays. / I watch TV in night.',
      right: 'I go to school on Sundays. / I watch TV at night.',
      whyEn: 'Days ALWAYS take "on", and "night" is a special "at" phrase!',
      whyFa: 'روزهای هفته همیشه on و کلمه night همیشه at می‌گیرند!'
    },
    culture: {
      title: 'Iranian Weekend vs Global Weekend',
      en: 'In Iran, the week starts on Saturday and the weekend is Friday (or Thursday–Friday). In many countries, the weekend is Saturday and Sunday.',
      fa: 'در ایران هفته از شنبه شروع می‌شود و آخر هفته جمعه است؛ اما در بسیاری کشورها شنبه و یکشنبه تعطیل است.'
    },
    roleplay: {
      speaker: 'Friend', prompt: 'What do you do in the afternoons, Reihaneh?', promptFa: 'عصرها چه کار می‌کنی ریحانه؟',
      options: [
        { text: 'I go to the gym on Sundays and Tuesdays.', ok: true, reply: 'Awesome! Stay healthy and strong.' },
        { text: 'I am go to the gym in Sundays.', ok: false, reply: 'Remove "am" and change "in" to "on".' },
        { text: 'Yes, I do.', ok: false, reply: 'Wh- questions need full information, not Yes/No.' }
      ]
    },
    scramble: { words: ['go', 'I', 'to', 'on', 'school', 'Mondays.'], answer: 'I go to school on Mondays.', fa: 'من دوشنبه‌ها به مدرسه می‌روم.' },
    exit: [
      { q: 'We play football ___ Fridays.', opts: ['on', 'in', 'at', 'to'], ans: 'on', why: 'Days of the week always take "on".' },
      { q: 'He studies ___ the morning.', opts: ['in', 'on', 'at', 'for'], ans: 'in', why: 'Use "in the morning / afternoon / evening".' },
      { q: '___ do you do on Wednesdays?', opts: ['What', 'Who', 'Where', 'When'], ans: 'What', why: 'Ask about activities with What.' }
    ]
  },

  p2_l3: {
    g: 2, n: 3, theme: 'Skills & Talents', accent: '#059669',
    goals: [
      ['Talk about abilities using can / can’t', 'بیان توانایی و ناتوانی با can / can\'t'],
      ['Ask Can you…? with short answers', 'سوال با Can you…? و پاسخ کوتاه'],
      ['Use the base verb directly after can', 'استفاده از فعل ساده بلافاصله بعد از can']
    ],
    grammar: {
      title: "can / can't + Base Verb",
      formula: "Can you swim?  →  Yes, I can. / No, I can't.",
      tipEn: '"can" NEVER changes — I can, he can, they can. Never add "-s" or "to" after can!',
      tipFa: 'فعل can برای همه ضمایر ثابت است و بعد از آن هیچ‌وقت -s یا to نمی‌آید.',
      pillar: 'modals'
    },
    trap: {
      wrong: 'He cans swim. / Can you to ride a bike?',
      right: 'He can swim. / Can you ride a bike?',
      whyEn: 'Never add "-s" to "can" and never put "to" between "can" and the verb.',
      whyFa: 'can هرگز -s نمی‌گیرد و بین can و فعل اصلی نباید to قرار گیرد.'
    },
    culture: {
      title: 'Encouraging Classmates',
      en: 'Notice how polite Elham is: "No, I’m not good at drawing. But I can take good photos!" — highlight your strengths!',
      fa: 'وقتی مهارتی ندارید، مودبانه روی توانایی دیگرتان تأکید کنید: "I\'m not good at..., but I can..."'
    },
    roleplay: {
      speaker: 'Sara', prompt: 'Wow! Your drawing is great. Can you swim too?', promptFa: 'وای! نقاشیت عالیه. شنا هم بلدی؟',
      options: [
        { text: "Yes, I can! But I can't ride a horse.", ok: true, reply: 'That is still really cool!' },
        { text: 'Yes, I can to swim.', ok: false, reply: 'Remove "to" after can!' },
        { text: 'Yes, he can.', ok: false, reply: 'Answer with "I" when asked "Can you…?"' }
      ]
    },
    scramble: { words: ['can', 'good', 'take', 'I', 'photos.'], answer: 'I can take good photos.', fa: 'من می‌توانم عکس‌های خوبی بگیرم.' },
    exit: [
      { q: 'Can Reza ___ football well?', opts: ['play', 'plays', 'to play', 'playing'], ans: 'play', why: 'Always base verb after can.' },
      { q: 'My sister ___ cook really well.', opts: ['can', 'cans', 'is can', 'does can'], ans: 'can', why: '"can" never takes -s.' },
      { q: 'Can you speak Chinese? — No, ___.', opts: ["I can't", "I don't", "I'm not", "I can"], ans: "I can't", why: 'Match the auxiliary: Can → can / can\'t.' }
    ]
  },

  p2_l4: {
    g: 2, n: 4, theme: 'Body & Ailments', accent: '#059669',
    goals: [
      ['Name aches & health symptoms', 'نام بردن دردها و علائم بیماری'],
      ['Use have / has + a + ache', 'استفاده درست از have و has برای بیماری'],
      ['Show empathy & give simple advice', 'ابراز همدردی و توصیه ساده سلامتی']
    ],
    grammar: {
      title: 'have / has + Symptom • Giving Advice',
      formula: "I have a headache.  |  She has a toothache.  |  You should rest.",
      tipEn: 'Singular aches take "a" (a headache, a fever, a cold). Plural/uncountable ones don’t (sore eyes, the flu).',
      tipFa: 'دردهای مفرد (headache, toothache) با a می‌آیند، اما جمع مثل sore eyes بدون a هستند.',
      pillar: 'modals'
    },
    trap: {
      wrong: 'She have headache. / I have a sore eyes.',
      right: 'She has a headache. / I have sore eyes.',
      whyEn: 'Use "has" with he/she/it, "a" with singular aches, and NO "a" with plural "eyes"!',
      whyFa: 'برای he/she/it از has استفاده کنید و قبل از plural (sore eyes) نباید a بیاید.'
    },
    culture: {
      title: 'Being a Caring Friend',
      en: 'When someone says "I have a cold", reply warmly: "I’m sorry to hear that!" or "Get well soon!"',
      fa: 'وقتی کسی بیمار است، جملات همدلانه بگویید: I\'m sorry to hear that! یا Get well soon! (زود خوب شوی!)'
    },
    roleplay: {
      speaker: 'Doctor', prompt: "Are you OK? What's the matter?", promptFa: 'خوبی؟ چه مشکلی پیش اومده؟',
      options: [
        { text: "No, I'm not. I have a headache and sore eyes.", ok: true, reply: "I'm sorry! Drink water and get some rest." },
        { text: 'She have a headache.', ok: false, reply: 'Use "I have" when speaking about yourself.' },
        { text: 'I am thirteen years old.', ok: false, reply: 'Describe your health symptom, not age.' }
      ]
    },
    scramble: { words: ['has', 'a', 'He', 'bad', 'toothache.'], answer: 'He has a bad toothache.', fa: 'او دندان‌درد شدیدی دارد.' },
    exit: [
      { q: 'My friend ___ a sore throat.', opts: ['has', 'have', 'is', 'can'], ans: 'has', why: 'My friend (he/she) → has.' },
      { q: "What's the ___? — I have a fever.", opts: ['matter', 'name', 'time', 'city'], ans: 'matter', why: "Natural phrase: What's the matter?" },
      { q: 'Which sentence is correct?', opts: ['I have a headache.', 'I have headache.', 'I am headache.', 'He have a headache.'], ans: 'I have a headache.', why: 'Need "a" before singular "headache".' }
    ]
  },

  p2_l5: {
    g: 2, n: 5, theme: 'Iranian Cities & Landmarks', accent: '#059669',
    goals: [
      ['Talk about places in a city (mosque, museum…)', 'نام بردن مکان‌های دیدنی شهر'],
      ['Ask & answer Is there / Are there…?', 'پرسش و پاسخ درباره وجود مکان‌ها'],
      ['Describe where a city is in Iran', 'بیان موقعیت جغرافیایی شهر در ایران']
    ],
    grammar: {
      title: 'There is / There are • Prepositions',
      formula: "Is there a shrine in Mashhad?  →  Yes, there is.  |  in the center of Iran",
      tipEn: 'Use "there is" for 1 item, "there are" for 2+ items. Compass points take "in the": in the north/center/south.',
      tipFa: 'برای یک مکان there is و برای چند مکان there are می‌آید. جهت‌های جغرافیایی با in the می‌آیند.',
      pillar: 'articles'
    },
    trap: {
      wrong: 'In Ardakan has many parks. / There is two bridges.',
      right: 'There are many parks in Ardakan. / There are two bridges.',
      whyEn: 'Persian uses «دارد», so avoid "in X has..."! Always use "There is / There are".',
      whyFa: 'از ترجمه تحت‌اللفظی «اردکان پارک دارد» پرهیز کنید؛ برای وجود مکان از There is/are استفاده کنید.'
    },
    culture: {
      title: 'Showcase Ardakan & Yazd!',
      en: 'Practice introducing your own city: "Ardakan is a historic city in Yazd province, in the center of Iran. It is famous for its windcatchers and warm people!"',
      fa: 'شهر خودتان را به انگلیسی معرفی کنید: Ardakan is a historic city in the center of Iran!'
    },
    roleplay: {
      speaker: 'Phanindra', prompt: 'Morteza, tell me about Isfahan. Where is it?', promptFa: 'مرتضی، از اصفهان برام بگو. کجاست؟',
      options: [
        { text: "It's an old city in the center of Iran. It has famous bridges!", ok: true, reply: "Wow, I'd love to visit it someday!" },
        { text: 'It is on the center of Iran.', ok: false, reply: 'Use "in the center of", not "on".' },
        { text: 'There is many mosques.', ok: false, reply: 'Use "There are" with plural "mosques".' }
      ]
    },
    scramble: { words: ['in', 'There', 'are', 'parks', 'my', 'city.'], answer: 'There are parks in my city.', fa: 'در شهر من پارک‌هایی وجود دارد.' },
    exit: [
      { q: '___ there a big museum in your city?', opts: ['Is', 'Are', 'Am', 'Do'], ans: 'Is', why: '"a big museum" is singular → Is.' },
      { q: 'Yazd is ___ the center of Iran.', opts: ['in', 'on', 'at', 'to'], ans: 'in', why: 'Always "in the center / north / south of".' },
      { q: 'There ___ many historic mosques.', opts: ['are', 'is', 'has', 'have'], ans: 'are', why: 'Plural "mosques" → are.' }
    ]
  },

  p2_l6: {
    g: 2, n: 6, theme: 'Nature & Seasons', accent: '#059669',
    goals: [
      ['Describe nature, farms & mountain villages', 'توصیف طبیعت، مزارع و روستا'],
      ['Talk about weather & the 4 seasons', 'بیان آب‌وهوا و ۴ فصل سال'],
      ['Use in + season and It is + weather', 'کاربرد in برای فصل و It is برای هوا']
    ],
    grammar: {
      title: 'Weather (It is…) • in + Season',
      formula: "What's the weather like in winter?  →  It's cold and snowy.",
      tipEn: 'Seasons ALWAYS take "in" (in spring, in summer, in autumn/fall, in winter). Start weather sentences with "It is".',
      tipFa: 'فصل‌ها همیشه حرف اضافه in می‌گیرند و جمله آب‌وهوا با It is شروع می‌شود.',
      pillar: 'prep'
    },
    trap: {
      wrong: 'The weather cold. / I go swimming on summer.',
      right: 'The weather is cold. / I go swimming in summer.',
      whyEn: 'Always keep "is" after weather/it, and use "in" (not "on") for seasons.',
      whyFa: 'بعد از weather یا it حتماً فعل is بیاورید و قبل از فصل‌ها از in استفاده کنید.'
    },
    culture: {
      title: 'Four-Season Iran',
      en: 'Iran is famous for having all four seasons at the same time — snowy mountains in the north and sunny deserts near Yazd & Ardakan!',
      fa: 'ایران کشور چهار فصل است؛ در یک زمان می‌توانید هم برف کوهستان و هم آفتاب کویر را ببینید!'
    },
    roleplay: {
      speaker: 'Hamid', prompt: "What's the weather like in your village in spring?", promptFa: 'آب‌وهوای روستایتان در بهار چطور است؟',
      options: [
        { text: "It's warm and sunny. There are flowers everywhere!", ok: true, reply: 'That sounds peaceful and lovely!' },
        { text: 'It sunny on spring.', ok: false, reply: 'Include "is" and use "in spring".' },
        { text: 'There is many trees.', ok: false, reply: 'Use "There are" for plural trees.' }
      ]
    },
    scramble: { words: ['in', 'cold', 'It', 'is', 'winter.'], answer: 'It is cold in winter.', fa: 'در زمستان هوا سرد است.' },
    exit: [
      { q: 'Trees are green ___ spring.', opts: ['in', 'on', 'at', 'by'], ans: 'in', why: 'Seasons always take "in".' },
      { q: '___ the weather like today?', opts: ["What's", "Who's", "Where's", "When's"], ans: "What's", why: "Phrase: What's the weather like?" },
      { q: 'It is very ___ in summer.', opts: ['hot', 'snowy', 'cold', 'icy'], ans: 'hot', why: 'Summer weather is hot.' }
    ]
  },

  p2_l7: {
    g: 2, n: 7, theme: 'Free Time & Interests', accent: '#059669',
    goals: [
      ['Ask & talk about hobbies with Do you have any…?', 'پرسش و پاسخ درباره سرگرمی‌ها'],
      ['Use love / like / enjoy + verb-ing', 'کاربرد love/like/enjoy به همراه فعل -ing'],
      ['Use any in questions & negatives', 'کاربرد درست any در سوالی و منفی']
    ],
    grammar: {
      title: 'enjoy / love + -ing • any',
      formula: "Do you have any hobbies?  →  Yes, I enjoy reading and watching movies.",
      tipEn: 'After love / like / enjoy / hate, use verb + "-ing"! Use "any" in questions & negative sentences.',
      tipFa: 'بعد از افعال love, like, enjoy شکل -ing فعل می‌آید. در سوالی و منفی از any استفاده می‌کنیم.',
      pillar: 'present'
    },
    trap: {
      wrong: 'I enjoy watch movies. / Do you have some hobbies?',
      right: 'I enjoy watching movies. / Do you have any hobbies?',
      whyEn: 'Use "-ing" after enjoy, and prefer "any" in Do/Does questions!',
      whyFa: 'بعد از enjoy حتماً -ing اضافه کنید و در سوالات معمولا به جای some از any استفاده می‌شود.'
    },
    culture: {
      title: 'Healthy Free Time',
      en: 'Talking about hobbies is the easiest way to make English-speaking friends online or abroad: "What do you do in your free time?"',
      fa: 'صحبت درباره سرگرمی‌ها ساده‌ترین راه شروع مکالمه دوستانه با افراد انگلیسی‌زبان است!'
    },
    roleplay: {
      speaker: 'Teacher', prompt: 'Do you have any hobbies, Zahra?', promptFa: 'آیا سرگرمی داری زهرا؟',
      options: [
        { text: 'Yes, I do. I love reading and playing tennis.', ok: true, reply: 'Great balance for your mind and body!' },
        { text: 'Yes, I enjoy play tennis.', ok: false, reply: 'Use "-ing": playing tennis.' },
        { text: 'Yes, I am.', ok: false, reply: 'Match the question: Do you…? → Yes, I do.' }
      ]
    },
    scramble: { words: ['enjoy', 'watching', 'I', 'movies.'], answer: 'I enjoy watching movies.', fa: 'من از فیلم دیدن لذت می‌برم.' },
    exit: [
      { q: 'I love ___ books in my free time.', opts: ['reading', 'read', 'reads', 'to reading'], ans: 'reading', why: 'love/enjoy + verb-ing.' },
      { q: 'Do you have ___ hobbies?', opts: ['any', 'a', 'an', 'is'], ans: 'any', why: 'Use "any" with plural nouns in questions.' },
      { q: 'Do you go shopping? — Yes, ___.', opts: ['I do', 'I am', 'I can', 'I have'], ans: 'I do', why: 'Match "Do you…?" with "Yes, I do."' }
    ]
  },

  p3_l1: {
    g: 3, n: 1, theme: 'Character & Traits', accent: '#7C3AED',
    goals: [
      ['Ask & describe personality (What is he/she like?)', 'پرسیدن و توصیف شخصیت با What is he/she like?'],
      ['Place always correctly (before verb, after be)', 'قرار دادن درست always در جمله'],
      ['Contrast looks vs personality questions', 'تفکیک سوال ظاهر از سوال شخصیت']
    ],
    grammar: {
      title: 'What is he like? • always Placement',
      formula: "He is always polite.  |  She always helps others.",
      tipEn: 'Frequency adverbs go AFTER "am/is/are", but BEFORE main verbs like help, smile, work!',
      tipFa: 'قید تکرار (always/usually/never) بعد از am/is/are و قبل از فعل اصلی قرار می‌گیرد.',
      pillar: 'present'
    },
    trap: {
      wrong: 'He always is kind. / She helps always me.',
      right: 'He is always kind. / She always helps me.',
      whyEn: 'Remember the golden rule: BE + ALWAYS, ALWAYS + MAIN VERB!',
      whyFa: 'فرمول طلایی: بعد از is/are/am ← always، اما قبل از فعل اصلی ← always.'
    },
    culture: {
      title: 'Three Similar "Like" Questions',
      en: 'Compare carefully: "What is he like?" (personality) ≠ "What does he look like?" (appearance) ≠ "What does he like?" (hobbies)!',
      fa: 'تفاوت مهم پایه نهم: What is he like (شخصیت) با What does he look like (ظاهر) فرق دارد!'
    },
    roleplay: {
      speaker: 'Friend', prompt: "What's your best friend at school like?", promptFa: 'بهترین دوستت در مدرسه چطور آدمیه؟',
      options: [
        { text: "He's very helpful and polite. He always helps me.", ok: true, reply: 'You are lucky to have such a good friend!' },
        { text: 'He likes football and pizza.', ok: false, reply: 'That answers "What does he like?", not personality!' },
        { text: 'He always is funny.', ok: false, reply: 'Put "always" AFTER "is": He is always funny.' }
      ]
    },
    scramble: { words: ['always', 'She', 'helps', 'classmates.', 'her'], answer: 'She always helps her classmates.', fa: 'او همیشه به همکلاسی‌هایش کمک می‌کند.' },
    exit: [
      { q: 'Which sentence places "always" correctly?', opts: ['He is always patient.', 'He always is patient.', 'He patient always is.', 'Always he is patient.'], ans: 'He is always patient.', why: 'After am/is/are!' },
      { q: '___ is your new teacher like? — Kind and clever.', opts: ['What', 'Who', 'Where', 'How'], ans: 'What', why: "Personality question: What is … like?" },
      { q: 'Someone who loves helping others is ___.', opts: ['helpful', 'shy', 'angry', 'lazy'], ans: 'helpful', why: 'Helpful = ready to help.' }
    ]
  },

  p3_l2: {
    g: 3, n: 2, theme: 'Tourism & Airports', accent: '#7C3AED',
    goals: [
      ['Check into a hotel politely', 'مکالمه پذیرش در هتل'],
      ['Use Present Continuous for travel plans', 'کاربرد حال استمراری برای برنامه‌های سفر'],
      ['Ask & answer passport / ticket questions', 'پرسش و پاسخ درباره بلیط و گذرنامه']
    ],
    grammar: {
      title: 'Present Continuous (Now & Travel Plans)',
      formula: "We are staying at a quiet hotel.  |  Are you flying tomorrow?",
      tipEn: 'In Grade 9, Present Continuous describes BOTH right now AND arranged future travel plans!',
      tipFa: 'در پایه نهم، حال استمراری هم برای کار الآن و هم برای برنامه قطعی سفر به کار می‌رود.',
      pillar: 'cont'
    },
    trap: {
      wrong: 'I am stay at a hotel. / What you are doing?',
      right: 'I am staying at a hotel. / What are you doing?',
      whyEn: 'Always keep "-ing" on the main verb, and put "are/is" before the subject in questions!',
      whyFa: 'فعل اصلی حتماً -ing بگیرد و در حالت سوالی are/is قبل از فاعل بیاید.'
    },
    culture: {
      title: 'Hotel Check-In Politeness',
      en: 'Receptionists love polite magic words: "Welcome! How can I help you?", "I have a reservation under…", and "Could I have my room key, please?"',
      fa: 'در سفرهای خارجی، عبارت‌های مؤدبانه I have a reservation و Could I… بسیار کاربردی هستند.'
    },
    roleplay: {
      speaker: 'Receptionist', prompt: 'Welcome to our hotel, sir! How can I help you?', promptFa: 'به هتل ما خوش آمدید! چطور می‌توانم کمکتان کنم؟',
      options: [
        { text: "Hello! I have a reservation here. I'm staying for two nights.", ok: true, reply: 'Great! May I see your passport, please?' },
        { text: 'I stay at hotel yesterday.', ok: false, reply: 'Use Present Continuous: I am staying…' },
        { text: 'My favorite food is kebab.', ok: false, reply: 'Check in first with your reservation details!' }
      ]
    },
    scramble: { words: ['at', 'are', 'a', 'staying', 'We', 'hotel.'], answer: 'We are staying at a hotel.', fa: 'ما در یک هتل اقامت داریم.' },
    exit: [
      { q: 'They ___ flying to Shiraz tomorrow morning.', opts: ['are', 'is', 'do', 'does'], ans: 'are', why: 'They + are + verb-ing.' },
      { q: 'Where do you show your passport?', opts: ['at the airport / hotel', 'in the kitchen', 'at a gym', 'in a park'], ans: 'at the airport / hotel', why: 'Travel ID check!' },
      { q: 'Choose the right Present Continuous question:', opts: ['What are you packing?', 'What you packing?', 'What do you packing?', 'What you are packing?'], ans: 'What are you packing?', why: 'Wh- + are + subject + V-ing.' }
    ]
  },

  p3_l3: {
    g: 3, n: 3, theme: 'Culture & Traditions', accent: '#7C3AED',
    goals: [
      ['Describe Nowruz & Yalda traditions in English', 'توصیف رسم‌های نوروز و یلدا به انگلیسی'],
      ['Master Simple Present Yes/No & Wh- questions', 'تسلط بر سوالی کردن زمان حال ساده'],
      ['Use frequency adverbs (0%–100%) naturally', 'کاربرد طبیعی قیدهای تکرار']
    ],
    grammar: {
      title: 'Simple Present + Adverbs of Frequency',
      formula: "Do you celebrate Nowruz?  →  Yes, we always visit our relatives.",
      tipEn: 'After "does", DROP the "-s" from the main verb: "Does she bake?" (NOT "Does she bakes?").',
      tipFa: 'بعد از does حتماً -s سوم شخص از فعل اصلی حذف می‌شود: Does she bake?',
      pillar: 'present'
    },
    trap: {
      wrong: 'Does she bakes a cake? / She don’t stay home.',
      right: 'Does she bake a cake? / She doesn’t stay home.',
      whyEn: 'Third person singular (he/she/it) uses "does / doesn\'t" + base verb!',
      whyFa: 'برای he/she/it از does / doesn\'t استفاده می‌کنیم و فعل اصلی بدون -s می‌ماند.'
    },
    culture: {
      title: 'Sharing Iranian Heritage Worldwide',
      en: 'Nowruz (Persian New Year) is celebrated by over 300 million people and recognized by the UN! Explain Hafiz poetry, Haft-Sin, and Nature Day proudly in English.',
      fa: 'نوروز را بیش از ۳۰۰ میلیون نفر جشن می‌گیرند؛ توضیح دادن هفت‌سین، فال حافظ و سیزده‌بدر به انگلیسی عالی است!'
    },
    roleplay: {
      speaker: 'Nasrin', prompt: 'What do you usually do at Nowruz?', promptFa: 'معمولاً در نوروز چه کار می‌کنید؟',
      options: [
        { text: 'We always visit our relatives and give gifts.', ok: true, reply: 'Oh yes, me too! Nowruz is always wonderful.' },
        { text: 'We visit always relatives.', ok: false, reply: 'Place "always" BEFORE the main verb "visit".' },
        { text: 'Yes, I does.', ok: false, reply: 'Answer Wh- questions with details!' }
      ]
    },
    scramble: { words: ['always', 'We', 'our', 'visit', 'relatives.'], answer: 'We always visit our relatives.', fa: 'ما همیشه به دیدن فامیل می‌رویم.' },
    exit: [
      { q: 'Does she ___ a cake for Yalda?', opts: ['bake', 'bakes', 'baking', 'baked'], ans: 'bake', why: 'After does, use base verb.' },
      { q: 'When ___ Nowruz start? — In spring.', opts: ['does', 'do', 'is', 'are'], ans: 'does', why: 'Nowruz = it → does.' },
      { q: 'He ___ watches fireworks at night.', opts: ['sometimes', 'is', 'does', 'never not'], ans: 'sometimes', why: 'Frequency adverb before main verb.' }
    ]
  },

  p3_l4: {
    g: 3, n: 4, theme: 'Public Life & Errands', accent: '#7C3AED',
    goals: [
      ['Ask politely for help in public places', 'درخواست مؤدبانه کمک در مکان‌های عمومی'],
      ['Use key verb + noun service collocations', 'استفاده از هم‌آیی‌های رایج خدمات شهری'],
      ['Know useful emergency & daily phrases', 'آشنایی با اصطلاحات اورژانس و کارهای روزمره']
    ],
    grammar: {
      title: 'Polite Requests (Can / Could you…?)',
      formula: "Excuse me, can you help me?  →  Of course! What can I do for you?",
      tipEn: 'Memorize verb+noun pairs together: take out money, send an e-mail, get on/off a bus, hire a taxi.',
      tipFa: 'افعال و اسم‌های خدمات را با هم یاد بگیرید: get on a bus، hire a taxi، take out money.',
      pillar: 'modals'
    },
    trap: {
      wrong: 'Can you to help me? / Take a bus on (get on).',
      right: 'Can you help me? / Get on a bus.',
      whyEn: 'No "to" after can/could, and use "get on / get off" specifically for buses & trains!',
      whyFa: 'بعد از can نباید to بیاید و برای سوار/پیاده شدن از اتوبوس از get on / get off استفاده می‌کنیم.'
    },
    culture: {
      title: 'Iran Emergency Numbers',
      en: 'Good to know in English & Persian: 115 = Medical Emergency (ambulance), 110 = Police, 125 = Fire Department.',
      fa: 'شماره‌های ضروری ایران: ۱۱۵ اورژانس، ۱۱۰ پلیس، ۱۲۵ آتش‌نشانی.'
    },
    roleplay: {
      speaker: 'Tourist', prompt: 'Excuse me! Where can I take out money?', promptFa: 'ببخشید! از کجا می‌توانم پول برداشت کنم؟',
      options: [
        { text: 'There is an ATM near the bank over there.', ok: true, reply: 'Thank you so much for your help!' },
        { text: 'I hire a taxi yesterday.', ok: false, reply: 'That does not tell the tourist where the ATM is.' },
        { text: 'You can to go bank.', ok: false, reply: 'Remove "to" after can!' }
      ]
    },
    scramble: { words: ['help', 'Can', 'me,', 'you', 'please?'], answer: 'Can you help me, please?', fa: 'می‌توانید لطفاً کمکم کنید؟' },
    exit: [
      { q: 'You can ___ out money from an ATM.', opts: ['take', 'hire', 'send', 'get'], ans: 'take', why: 'Collocation: take out money.' },
      { q: 'Hurry up! Let’s ___ on the bus.', opts: ['get', 'call', 'make', 'do'], ans: 'get', why: 'Collocation: get on / get off a bus.' },
      { q: 'Which emergency number calls an ambulance in Iran?', opts: ['115', '110', '125', '118'], ans: '115', why: '115 is Iran’s medical emergency line.' }
    ]
  },

  p3_l5: {
    g: 3, n: 5, theme: 'News, Film & Internet', accent: '#7C3AED',
    goals: [
      ['Talk about past weekend media activities', 'بیان فعالیت‌های رسانه‌ای در گذشته ساده'],
      ['Form regular Simple Past (-ed) & questions', 'ساخت فعل باقاعده گذشته (-ed) و سوال با Did'],
      ['Pronounce -ed endings (/t/, /d/, /ɪd/)', 'تلفظ صحیح پایان -ed']
    ],
    grammar: {
      title: 'Simple Past (Regular -ed • did / didn’t)',
      formula: "I attended a film festival.  |  Did you enjoy your weekend?",
      tipEn: 'After "did" or "didn\'t", the main verb returns to BASE form — never keep "-ed"!',
      tipFa: 'بعد از did و didn\'t، فعل اصلی همیشه به شکل ساده (بدون -ed) برمی‌گردد!',
      pillar: 'past'
    },
    trap: {
      wrong: 'Did you enjoyed the movie? / I didn’t watched TV.',
      right: 'Did you enjoy the movie? / I didn’t watch TV.',
      whyEn: 'Only put the past tense ONCE per clause — "did" already carries the past!',
      whyFa: 'نشانه گذشته فقط یک بار می‌آید؛ چون did گذشته است، فعل اصلی نباید -ed بگیرد.'
    },
    culture: {
      title: 'Smart Digital Citizenship',
      en: 'Modern media verbs from L5 (download, update, surf, text, receive) are great to talk about safely — always verify news before sharing!',
      fa: 'افعال مدرن مثل download, update و text پرکاربردند؛ همیشه قبل از بازنشر اخبار، منبع را بررسی کنید!'
    },
    roleplay: {
      speaker: 'Mina', prompt: 'Did you enjoy your weekend?', promptFa: 'آیا از آخر هفته‌ات لذت بردی؟',
      options: [
        { text: 'Yes, it was great! I attended the film festival.', ok: true, reply: 'Really? Tell me about the best movie!' },
        { text: 'Yes, I did enjoyed it.', ok: false, reply: 'Drop -ed after did (or just say Yes, I enjoyed it!).' },
        { text: 'I am watching yesterday.', ok: false, reply: 'Yesterday needs Simple Past: I watched…' }
      ]
    },
    scramble: { words: ['enjoy', 'you', 'Did', 'weekend?', 'your'], answer: 'Did you enjoy your weekend?', fa: 'آیا از آخر هفته‌ات لذت بردی؟' },
    exit: [
      { q: 'Did you ___ the documentary last night?', opts: ['watch', 'watched', 'watches', 'watching'], ans: 'watch', why: 'After Did → base verb!' },
      { q: 'I ___ text my friend yesterday.', opts: ["didn't", "don't", "wasn't", "not"], ans: "didn't", why: 'Past negative with action verb → didn’t.' },
      { q: 'Which word is a past time marker?', opts: ['yesterday', 'tomorrow', 'every day', 'now'], ans: 'yesterday', why: 'Yesterday signals Simple Past.' }
    ]
  },

  p3_l6: {
    g: 3, n: 6, theme: 'Accidents & First Aid', accent: '#7C3AED',
    goals: [
      ['Narrate past accidents using irregular verbs', 'بازگویی حوادث گذشته با افعال بی‌قاعده'],
      ['Ask Wh- questions about the past', 'پرسش Wh- درباره اتفاقات گذشته'],
      ['Talk about injuries & basic first aid', 'نام بردن آسیب‌ها و کمک‌های اولیه']
    ],
    grammar: {
      title: 'Simple Past (Irregular Verbs) & Wh- Past',
      formula: "What happened?  →  I fell and broke my leg last summer.",
      tipEn: 'Irregular verbs change instead of adding -ed: fall→fell, break→broke, cut→cut, go→went, see→saw!',
      tipFa: 'افعال بی‌قاعده -ed نمی‌گیرند و شکلشان عوض می‌شود (مثلاً fall→fell و break→broke).',
      pillar: 'past'
    },
    trap: {
      wrong: 'I falled and breaked my arm. / He didn’t went.',
      right: 'I fell and broke my arm. / He didn’t go.',
      whyEn: 'Never add -ed to irregular verbs, and always return to base form after didn’t!',
      whyFa: 'به افعال بی‌قاعده -ed اضافه نکنید و بعد از didn\'t شکل ساده فعل (go) را به کار ببرید.'
    },
    culture: {
      title: 'First Aid & Safety Abroad',
      en: 'Knowing how to say "I hurt my ankle", "I cut my finger", or "Call 115 / an ambulance!" is practical English you hope never to need — but always remember!',
      fa: 'بیان آسیب‌های بدنی مثل I hurt my ankle و کمک خواستن (Call an ambulance!) در سفر بسیار حیاتی است.'
    },
    roleplay: {
      speaker: 'Doctor', prompt: 'Oh no! What happened to your arm?', promptFa: 'اوه نه! چه اتفاقی برای دستت افتاد؟',
      options: [
        { text: 'I fell off my bicycle and broke it yesterday.', ok: true, reply: "Let's put a clean bandage and check an X-ray." },
        { text: 'I falled and breaked it.', ok: false, reply: 'Irregular forms: fall → fell, break → broke!' },
        { text: 'I am breaking it yesterday.', ok: false, reply: 'Yesterday needs Simple Past: broke.' }
      ]
    },
    scramble: { words: ['broke', 'leg', 'and', 'fell', 'I', 'my.'], answer: 'I fell and broke my leg.', fa: 'من افتادم و پایم شکست.' },
    exit: [
      { q: 'Yesterday Ali ___ off his bike.', opts: ['fell', 'falled', 'fall', 'falls'], ans: 'fell', why: 'Irregular past of fall is fell.' },
      { q: 'What is the past form of "break"?', opts: ['broke', 'breaked', 'breaking', 'broken'], ans: 'broke', why: 'break → broke (V2).' },
      { q: 'When ___ you hurt your knee?', opts: ['did', 'do', 'were', 'are'], ans: 'did', why: 'Past Wh- question with action verb uses did.' }
    ]
  }
};
