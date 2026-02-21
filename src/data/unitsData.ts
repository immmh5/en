export interface GrammarRule {
  title: string;
  titleAr: string;
  explanation: string;
  formula?: string;
  examples: { en: string; ar: string }[];
  table?: { headers: string[]; rows: string[][] };
  notes?: string[];
}

export interface VocabWord {
  word: string;
  translation: string;
  type: "noun" | "verb" | "adjective" | "adverb" | "phrase" | "preposition";
  example: string;
  exampleAr: string;
}

export interface FunctionItem {
  situation: string;
  expressions: string[];
  dialogue?: { speaker: string; text: string }[];
}

export interface ReadingSection {
  title: string;
  summary: string;
  mainIdeas: string[];
  keyVocab: { word: string; meaning: string }[];
}

export interface WritingSection {
  type: string;
  steps: string[];
  model: string;
  tips: string[];
}

export interface UnitData {
  id: string;
  number: number | string;
  title: string;
  titleAr: string;
  color: string;
  icon: string;
  grammar: GrammarRule[];
  vocabulary: VocabWord[];
  functions: FunctionItem[];
  reading: ReadingSection;
  writing: WritingSection;
}

export const unitsData: UnitData[] = [
  {
    id: "unit7",
    number: 7,
    title: "Connected by Technology",
    titleAr: "متصلون بالتكنولوجيا",
    color: "unit7",
    icon: "💻",
    grammar: [
      {
        title: "Preposition + Gerund",
        titleAr: "حرف الجر + الفعل المضاف إليه (ing)",
        explanation: "عندما يأتي فعل بعد حرف جر (in, on, at, about, of, for, by, without...) لازم نضيف له ing. هذي قاعدة ثابتة في اللغة الإنجليزية ما لها استثناء.",
        formula: "Preposition + Verb-ing",
        examples: [
          { en: "I'm interested in learning about new technology.", ar: "أنا مهتم بتعلم التكنولوجيا الجديدة." },
          { en: "She is good at solving problems.", ar: "هي شاطرة في حل المشاكل." },
          { en: "He left without saying goodbye.", ar: "راح بدون ما يقول وداعاً." },
          { en: "We talked about going on a trip.", ar: "تكلمنا عن إننا نروح رحلة." },
          { en: "Thank you for helping me.", ar: "شكراً لمساعدتك لي." },
          { en: "She's afraid of flying.", ar: "هي تخاف من الطيران." },
        ],
        notes: [
          "حروف الجر الشائعة: in, on, at, about, of, for, by, without, before, after",
          "لا نستخدم المصدر (to + verb) بعد حرف الجر أبداً",
          "بعض الصفات تأتي مع حروف جر ثابتة: interested in, good at, afraid of",
        ],
      },
      {
        title: "Although / Even though / In spite of",
        titleAr: "على الرغم من / بالرغم من",
        explanation: "كلها تعبر عن التناقض (contrast) يعني شيئين متناقضين. الفرق في التركيب اللي يجي بعدها.",
        formula: "Although / Even though + Subject + Verb\nIn spite of / Despite + Noun / Gerund",
        examples: [
          { en: "Although it was raining, we went out.", ar: "بالرغم إنها كانت تمطر، طلعنا." },
          { en: "Even though he studied hard, he didn't pass.", ar: "مع إنه ذاكر بجد، ما نجح." },
          { en: "In spite of the rain, we went out.", ar: "بالرغم من المطر، طلعنا." },
          { en: "Despite being tired, she kept working.", ar: "بالرغم من تعبها، كملت شغل." },
        ],
        table: {
          headers: ["الأداة", "يأتي بعدها", "مثال"],
          rows: [
            ["Although", "جملة كاملة (فاعل + فعل)", "Although he is young, he is wise."],
            ["Even though", "جملة كاملة (فاعل + فعل)", "Even though it's cold, I walk."],
            ["In spite of", "اسم أو gerund", "In spite of the cold, I walk."],
            ["Despite", "اسم أو gerund", "Despite being cold, I walk."],
          ],
        },
      },
      {
        title: "As soon as / When",
        titleAr: "بمجرد أن / عندما",
        explanation: "نستخدمها للتعبير عن حدثين متتابعين. As soon as تدل على إن الحدث الثاني صار مباشرة بعد الأول. When أعم وأشمل.",
        formula: "As soon as / When + Present Simple, will + base verb (للمستقبل)\nAs soon as / When + Past Simple, Past Simple (للماضي)",
        examples: [
          { en: "As soon as I arrive, I will call you.", ar: "بمجرد ما أوصل، بتصل عليك." },
          { en: "When the movie starts, turn off your phone.", ar: "لما يبدأ الفلم، طفي جوالك." },
          { en: "As soon as he saw me, he smiled.", ar: "بمجرد ما شافني، ابتسم." },
          { en: "When I finished my homework, I went to bed.", ar: "لما خلصت واجبي، رحت أنام." },
        ],
        notes: [
          "مع المستقبل: نستخدم Present Simple بعد as soon as/when (مو will)",
          "مع الماضي: نستخدم Past Simple في الجملتين",
        ],
      },
      {
        title: "So...that",
        titleAr: "لدرجة أن...",
        explanation: "نستخدمها للتعبير عن نتيجة مبالغ فيها. يعني الشيء كان بدرجة كبيرة لدرجة إنه سبب نتيجة معينة.",
        formula: "so + adjective/adverb + that + result clause",
        examples: [
          { en: "The movie was so boring that I fell asleep.", ar: "الفلم كان ممل لدرجة إني نمت." },
          { en: "He ran so fast that nobody could catch him.", ar: "ركض بسرعة لدرجة إن ما أحد قدر يلحقه." },
          { en: "She was so happy that she cried.", ar: "كانت سعيدة لدرجة إنها بكت." },
          { en: "It was so cold that the lake froze.", ar: "كان البرد شديد لدرجة إن البحيرة تجمدت." },
        ],
      },
      {
        title: "Used to and Would",
        titleAr: "كان يفعل (عادات الماضي)",
        explanation: "نستخدمهم للتحدث عن عادات أو أشياء كنا نسويها في الماضي وتوقفنا عنها. Used to للعادات والحالات. Would للعادات فقط (مو الحالات).",
        formula: "Subject + used to + base verb\nSubject + would + base verb",
        examples: [
          { en: "I used to play football every day.", ar: "كنت ألعب كرة قدم كل يوم." },
          { en: "She used to live in Riyadh.", ar: "كانت تسكن في الرياض." },
          { en: "We would go to the beach every summer.", ar: "كنا نروح البحر كل صيف." },
          { en: "He would always tell funny stories.", ar: "كان دايم يقول قصص مضحكة." },
        ],
        table: {
          headers: ["", "Used to", "Would"],
          rows: [
            ["العادات المتكررة", "✅ نعم", "✅ نعم"],
            ["الحالات (states)", "✅ نعم", "❌ لا"],
            ["مثال حالة", "I used to be shy.", "❌ I would be shy."],
            ["مثال عادة", "I used to swim.", "I would swim."],
          ],
        },
        notes: [
          "used to تستخدم مع العادات والحالات (be, have, like, know...)",
          "would تستخدم مع العادات فقط (أفعال الحركة والعمل)",
          "النفي: didn't use to / wouldn't",
        ],
      },
    ],
    vocabulary: [
      { word: "access", translation: "وصول / يصل إلى", type: "noun", example: "Do you have access to the internet?", exampleAr: "عندك وصول للإنترنت؟" },
      { word: "application (app)", translation: "تطبيق", type: "noun", example: "Download the app on your phone.", exampleAr: "نزّل التطبيق على جوالك." },
      { word: "browse", translation: "يتصفح", type: "verb", example: "I like to browse the internet.", exampleAr: "أحب أتصفح الإنترنت." },
      { word: "connect", translation: "يتصل / يربط", type: "verb", example: "Can you connect to the Wi-Fi?", exampleAr: "تقدر تتصل بالواي فاي؟" },
      { word: "device", translation: "جهاز", type: "noun", example: "What device are you using?", exampleAr: "أي جهاز تستخدم؟" },
      { word: "digital", translation: "رقمي", type: "adjective", example: "We live in a digital age.", exampleAr: "نعيش في عصر رقمي." },
      { word: "download", translation: "يحمّل / تنزيل", type: "verb", example: "Download the file from the website.", exampleAr: "حمّل الملف من الموقع." },
      { word: "gadget", translation: "أداة إلكترونية", type: "noun", example: "He loves buying new gadgets.", exampleAr: "يحب يشتري أجهزة إلكترونية جديدة." },
      { word: "network", translation: "شبكة", type: "noun", example: "The social network is very popular.", exampleAr: "الشبكة الاجتماعية مشهورة جداً." },
      { word: "online", translation: "متصل بالإنترنت", type: "adjective", example: "The course is available online.", exampleAr: "الدورة متاحة أونلاين." },
      { word: "password", translation: "كلمة مرور", type: "noun", example: "Don't share your password.", exampleAr: "لا تشارك كلمة مرورك." },
      { word: "software", translation: "برنامج / برمجيات", type: "noun", example: "We need to update the software.", exampleAr: "نحتاج نحدث البرنامج." },
      { word: "upload", translation: "يرفع (ملف)", type: "verb", example: "Upload your photo to the website.", exampleAr: "ارفع صورتك على الموقع." },
      { word: "wireless", translation: "لاسلكي", type: "adjective", example: "I have a wireless keyboard.", exampleAr: "عندي كيبورد لاسلكي." },
    ],
    functions: [
      {
        situation: "طلب المساعدة التقنية",
        expressions: [
          "Could you help me with...?",
          "I'm having trouble with...",
          "Can you show me how to...?",
          "I don't know how to...",
          "What should I do to...?",
        ],
        dialogue: [
          { speaker: "A", text: "Could you help me connect to the Wi-Fi?" },
          { speaker: "B", text: "Sure! Go to Settings, then select the network." },
          { speaker: "A", text: "I found it, but it's asking for a password." },
          { speaker: "B", text: "The password is on the back of the router." },
        ],
      },
      {
        situation: "إعطاء تعليمات",
        expressions: [
          "First, you need to...",
          "Then, click on...",
          "After that, select...",
          "Finally, press...",
          "Make sure you...",
        ],
      },
    ],
    reading: {
      title: "Technology in Our Lives",
      summary: "يتحدث النص عن كيف غيرت التكنولوجيا حياتنا اليومية من التواصل مع الآخرين إلى التعليم والعمل. يناقش الإيجابيات والسلبيات ويتكلم عن أهمية استخدام التكنولوجيا بشكل مسؤول.",
      mainIdeas: [
        "التكنولوجيا غيرت طريقة تواصلنا مع الآخرين",
        "الإنترنت سهّل الوصول للمعلومات",
        "لازم نستخدم التكنولوجيا بحكمة ومسؤولية",
        "التكنولوجيا لها إيجابيات وسلبيات",
      ],
      keyVocab: [
        { word: "revolutionize", meaning: "يُحدث ثورة / يغير جذرياً" },
        { word: "social media", meaning: "وسائل التواصل الاجتماعي" },
        { word: "cyberbullying", meaning: "التنمر الإلكتروني" },
        { word: "privacy", meaning: "الخصوصية" },
      ],
    },
    writing: {
      type: "إيميل / بريد إلكتروني",
      steps: [
        "اكتب التحية (Dear...)",
        "اذكر سبب الإيميل في الفقرة الأولى",
        "اشرح التفاصيل في الفقرة الثانية",
        "اختم بطلب أو شكر",
        "أضف الخاتمة (Best regards, ...)",
      ],
      model: "Dear Mr. Ali,\n\nI am writing to ask about the new computer program for our class. I would like to know how to download and install it.\n\nCould you please send me the instructions? I also need to know the system requirements.\n\nThank you for your help.\n\nBest regards,\nAhmed",
      tips: [
        "استخدم لغة رسمية في الإيميل الرسمي",
        "كن واضح ومختصر",
        "لا تنسى التحية والخاتمة",
        "راجع الإملاء والقواعد قبل الإرسال",
      ],
    },
  },
  {
    id: "unit8",
    number: 8,
    title: "It's a Small World",
    titleAr: "عالم صغير",
    color: "unit8",
    icon: "🌍",
    grammar: [
      {
        title: "Conditional Sentences (Imaginary / Unreal)",
        titleAr: "الجمل الشرطية (غير الحقيقية / التخيلية)",
        explanation: "نستخدمها للتحدث عن مواقف خيالية أو غير حقيقية في الحاضر. يعني نتخيل لو الوضع مختلف عن الواقع. هذي تسمى Second Conditional.",
        formula: "If + Past Simple, would + base verb",
        examples: [
          { en: "If I had a million dollars, I would travel the world.", ar: "لو عندي مليون دولار، كان سافرت حول العالم." },
          { en: "If she spoke English well, she would get the job.", ar: "لو تتكلم إنجليزي زين، كان حصلت الوظيفة." },
          { en: "If I were you, I would study harder.", ar: "لو كنت مكانك، كان ذاكرت أكثر." },
          { en: "If we lived near the sea, we would swim every day.", ar: "لو نسكن قرب البحر، كان نسبح كل يوم." },
        ],
        notes: [
          "نستخدم were مع كل الضمائر (I were, he were, she were) في الشرط",
          "الموقف غير حقيقي = مو موجود في الواقع",
          "would يمكن تتغير إلى could أو might حسب المعنى",
        ],
        table: {
          headers: ["الجزء", "الزمن", "مثال"],
          rows: [
            ["if clause (الشرط)", "Past Simple", "If I had money..."],
            ["main clause (النتيجة)", "would + base verb", "...I would buy a car."],
          ],
        },
      },
      {
        title: "Verb: Wish",
        titleAr: "الفعل: أتمنى",
        explanation: "نستخدم wish للتعبير عن أمنية أو شيء نتمنى لو كان مختلف عن الواقع الحالي. بعد wish نستخدم Past Simple عشان نتكلم عن الحاضر.",
        formula: "Subject + wish/wishes + (that) + Past Simple",
        examples: [
          { en: "I wish I had more free time.", ar: "أتمنى لو عندي وقت فراغ أكثر." },
          { en: "She wishes she could speak French.", ar: "تتمنى لو تقدر تتكلم فرنسي." },
          { en: "I wish I were taller.", ar: "أتمنى لو أنا أطول." },
          { en: "He wishes he didn't have to work tomorrow.", ar: "يتمنى لو ما يحتاج يشتغل بكرة." },
          { en: "We wish we lived in a bigger house.", ar: "نتمنى لو نسكن في بيت أكبر." },
        ],
        notes: [
          "wish + Past Simple = أمنية عن الحاضر",
          "نستخدم were (مو was) مع I/he/she: I wish I were...",
          "wish مختلف عن hope: wish = شيء غير حقيقي، hope = شيء ممكن يصير",
        ],
      },
      {
        title: "Count and Noncount Nouns",
        titleAr: "الأسماء المعدودة وغير المعدودة",
        explanation: "الأسماء المعدودة هي اللي نقدر نعدها (كتاب، قلم، طالب). الأسماء غير المعدودة ما نقدر نعدها ونستخدم معها كميات (ماء، سكر، معلومات).",
        examples: [
          { en: "I have three books. (countable)", ar: "عندي ثلاث كتب. (معدود)" },
          { en: "I need some water. (uncountable)", ar: "أحتاج شوية ماء. (غير معدود)" },
          { en: "There are many students in the class.", ar: "في طلاب كثير في الفصل." },
          { en: "There is a lot of information online.", ar: "في معلومات كثيرة على الإنترنت." },
        ],
        table: {
          headers: ["", "معدودة (Countable)", "غير معدودة (Uncountable)"],
          rows: [
            ["أمثلة", "book, car, student, apple", "water, rice, money, information"],
            ["كثير", "many", "much"],
            ["شوية", "a few", "a little"],
            ["بعض", "some / any", "some / any"],
            ["كم", "How many?", "How much?"],
          ],
        },
      },
      {
        title: "Expressions of Quantity",
        titleAr: "تعبيرات الكمية",
        explanation: "تعبيرات تستخدم مع الأسماء المعدودة وغير المعدودة للتعبير عن الكمية.",
        formula: "a lot of / lots of + countable/uncountable\nmany + countable\nmuch + uncountable\na few + countable\na little + uncountable",
        examples: [
          { en: "There are a lot of people here.", ar: "في ناس كثير هنا." },
          { en: "I don't have much time.", ar: "ما عندي وقت كثير." },
          { en: "She has a few friends at school.", ar: "عندها كم صديقة في المدرسة." },
          { en: "Add a little sugar to the tea.", ar: "حط شوية سكر في الشاي." },
          { en: "How many brothers do you have?", ar: "كم أخ عندك؟" },
          { en: "How much does this cost?", ar: "بكم هذا؟" },
        ],
      },
    ],
    vocabulary: [
      { word: "culture", translation: "ثقافة", type: "noun", example: "Every country has its own culture.", exampleAr: "كل بلد له ثقافته الخاصة." },
      { word: "customs", translation: "عادات وتقاليد", type: "noun", example: "We should respect other customs.", exampleAr: "لازم نحترم عادات الآخرين." },
      { word: "diverse", translation: "متنوع", type: "adjective", example: "Saudi Arabia is a diverse country.", exampleAr: "السعودية بلد متنوع." },
      { word: "exchange", translation: "يتبادل / تبادل", type: "verb", example: "We can exchange ideas.", exampleAr: "نقدر نتبادل أفكار." },
      { word: "foreign", translation: "أجنبي", type: "adjective", example: "He speaks a foreign language.", exampleAr: "يتكلم لغة أجنبية." },
      { word: "global", translation: "عالمي", type: "adjective", example: "English is a global language.", exampleAr: "الإنجليزي لغة عالمية." },
      { word: "heritage", translation: "تراث", type: "noun", example: "We are proud of our heritage.", exampleAr: "نحن فخورين بتراثنا." },
      { word: "immigrant", translation: "مهاجر", type: "noun", example: "Many immigrants live in big cities.", exampleAr: "كثير مهاجرين يعيشون في المدن الكبيرة." },
      { word: "international", translation: "دولي", type: "adjective", example: "It's an international event.", exampleAr: "هذا حدث دولي." },
      { word: "population", translation: "سكان / تعداد", type: "noun", example: "The population is growing fast.", exampleAr: "عدد السكان يزيد بسرعة." },
      { word: "tradition", translation: "تقليد", type: "noun", example: "This is an old tradition.", exampleAr: "هذا تقليد قديم." },
      { word: "unique", translation: "فريد / مميز", type: "adjective", example: "Each culture is unique.", exampleAr: "كل ثقافة مميزة." },
    ],
    functions: [
      {
        situation: "التعبير عن الأمنيات",
        expressions: [
          "I wish I could...",
          "If only I had...",
          "I wish I were...",
          "If I could, I would...",
        ],
        dialogue: [
          { speaker: "A", text: "I wish I could travel to Japan." },
          { speaker: "B", text: "Me too! If I had enough money, I would go there." },
          { speaker: "A", text: "If only we could speak Japanese." },
          { speaker: "B", text: "We could take a course online!" },
        ],
      },
    ],
    reading: {
      title: "A Diverse World",
      summary: "يتحدث النص عن تنوع الثقافات حول العالم وكيف إن العولمة خلت العالم يصير قرية صغيرة. يناقش أهمية احترام الاختلافات الثقافية والتعلم من الثقافات الأخرى.",
      mainIdeas: [
        "العالم فيه ثقافات متنوعة وغنية",
        "العولمة قربت المسافات بين الشعوب",
        "احترام الاختلافات الثقافية مهم جداً",
        "نقدر نتعلم كثير من الثقافات الأخرى",
      ],
      keyVocab: [
        { word: "globalization", meaning: "العولمة" },
        { word: "diversity", meaning: "التنوع" },
        { word: "multicultural", meaning: "متعدد الثقافات" },
        { word: "tolerance", meaning: "التسامح" },
      ],
    },
    writing: {
      type: "فقرة وصفية عن بلد أو ثقافة",
      steps: [
        "ابدأ بجملة رئيسية تعرّف بالموضوع",
        "اذكر التفاصيل: الموقع، السكان، اللغة",
        "تكلم عن العادات والتقاليد المميزة",
        "اختم برأيك الشخصي",
      ],
      model: "Saudi Arabia is a unique country located in the Middle East. It has a population of over 35 million people. Saudi Arabia is known for its rich culture and traditions. People are very generous and hospitable. The country has many historical sites and beautiful landscapes. I am proud to be from Saudi Arabia.",
      tips: [
        "استخدم صفات وصفية متنوعة",
        "رتب الأفكار بشكل منطقي",
        "استخدم كلمات ربط (also, moreover, in addition)",
      ],
    },
  },
  {
    id: "unit9",
    number: 9,
    title: "Getting Things Done",
    titleAr: "إنجاز الأمور",
    color: "unit9",
    icon: "✅",
    grammar: [
      {
        title: "Needs to be done (Passive Necessity)",
        titleAr: "يحتاج أن يُفعل (المبني للمجهول للضرورة)",
        explanation: "نستخدم هالتركيب لما نبي نقول إن شيء يحتاج يتسوى له شيء بدون ما نحدد مين بيسويه.",
        formula: "Something + needs to be + past participle\nSomething + needs + verb-ing",
        examples: [
          { en: "The car needs to be washed.", ar: "السيارة تحتاج تتغسل." },
          { en: "The room needs cleaning.", ar: "الغرفة تحتاج تنظيف." },
          { en: "This report needs to be finished by Friday.", ar: "هالتقرير يحتاج يخلص قبل الجمعة." },
          { en: "The wall needs painting.", ar: "الجدار يحتاج صبغ." },
        ],
        notes: [
          "needs to be + V3 = needs + V-ing (نفس المعنى)",
          "التركيبين صح ومقبولين",
        ],
      },
      {
        title: "Have/Get Something Done",
        titleAr: "خلّيت أحد يسوي لي شيء",
        explanation: "نستخدمها لما نطلب من شخص ثاني يسوي لنا شيء (خدمة). يعني ما سويته بنفسي، خليت أحد يسويه لي.",
        formula: "Subject + have/get + object + past participle (V3)",
        examples: [
          { en: "I had my car repaired.", ar: "صلّحت سيارتي (خليت أحد يصلحها)." },
          { en: "She got her hair cut.", ar: "قصت شعرها (عند الكوافيرة)." },
          { en: "We had the house painted.", ar: "صبغنا البيت (خلينا أحد يصبغه)." },
          { en: "He gets his suits dry-cleaned.", ar: "ينظف بدلاته تنظيف جاف (عند المغسلة)." },
        ],
        table: {
          headers: ["التركيب", "المعنى", "مثال"],
          rows: [
            ["have + object + V3", "خلّيت أحد يسوي", "I had my phone fixed."],
            ["get + object + V3", "خلّيت أحد يسوي (أقل رسمية)", "I got my phone fixed."],
          ],
        },
      },
      {
        title: "Past Participles as Adjectives",
        titleAr: "اسم المفعول كصفة",
        explanation: "نقدر نستخدم التصريف الثالث للفعل (past participle) كصفة تصف الاسم. تدل على حالة الشيء.",
        examples: [
          { en: "The broken window needs to be fixed.", ar: "الشباك المكسور يحتاج يتصلح." },
          { en: "I found a lost wallet.", ar: "لقيت محفظة ضايعة." },
          { en: "The stolen car was found by police.", ar: "السيارة المسروقة لقتها الشرطة." },
          { en: "She was wearing a torn dress.", ar: "كانت لابسة فستان ممزق." },
        ],
        notes: [
          "الفرق بين -ed و -ing كصفات: -ed = الشعور (bored = ملان)، -ing = السبب (boring = ممل)",
          "مثال: I'm bored (أنا ملان). The movie is boring (الفلم ممل).",
        ],
      },
      {
        title: "Present Perfect (already/yet/just)",
        titleAr: "المضارع التام (بالفعل / لسه / للتو)",
        explanation: "المضارع التام يربط الماضي بالحاضر. نستخدم already (بالفعل) و yet (لسه) و just (للتو) معه.",
        formula: "Subject + have/has + past participle\nalready = بالفعل (جمل مثبتة)\nyet = لسه (نفي وسؤال)\njust = للتو / توه",
        examples: [
          { en: "I have already finished my homework.", ar: "خلصت واجبي بالفعل." },
          { en: "She hasn't arrived yet.", ar: "لسه ما وصلت." },
          { en: "Have you eaten yet?", ar: "أكلت ولا لسه؟" },
          { en: "He has just left.", ar: "توه طالع." },
          { en: "We have already seen this movie.", ar: "شفنا هالفلم بالفعل." },
        ],
        table: {
          headers: ["الكلمة", "الموقع", "الاستخدام"],
          rows: [
            ["already", "بين have و V3", "جمل مثبتة: I have already done it."],
            ["yet", "آخر الجملة", "نفي وسؤال: I haven't done it yet."],
            ["just", "بين have و V3", "مثبتة: I have just done it."],
          ],
        },
      },
      {
        title: "Verb + Gerund vs. Infinitive",
        titleAr: "فعل + gerund أو infinitive",
        explanation: "بعض الأفعال يجي بعدها gerund (verb-ing) وبعضها يجي بعدها infinitive (to + verb) وبعضها يقبل الاثنين.",
        examples: [
          { en: "I enjoy reading books. (gerund)", ar: "أستمتع بقراءة الكتب." },
          { en: "I want to learn English. (infinitive)", ar: "أبي أتعلم إنجليزي." },
          { en: "I like swimming / I like to swim. (both)", ar: "أحب السباحة." },
        ],
        table: {
          headers: ["+ Gerund (V-ing)", "+ Infinitive (to V)", "كلاهما"],
          rows: [
            ["enjoy", "want", "like"],
            ["avoid", "need", "love"],
            ["finish", "decide", "hate"],
            ["mind", "plan", "prefer"],
            ["suggest", "hope", "start"],
            ["keep", "agree", "begin"],
            ["practice", "learn", "continue"],
          ],
        },
      },
    ],
    vocabulary: [
      { word: "accomplish", translation: "يُنجز", type: "verb", example: "He accomplished his goals.", exampleAr: "حقق أهدافه." },
      { word: "assign", translation: "يُكلّف / يعيّن", type: "verb", example: "The teacher assigned homework.", exampleAr: "المعلم كلّف واجب." },
      { word: "complete", translation: "يُكمل", type: "verb", example: "Please complete the form.", exampleAr: "الرجاء أكمل النموذج." },
      { word: "deadline", translation: "موعد نهائي", type: "noun", example: "The deadline is next Monday.", exampleAr: "الموعد النهائي يوم الاثنين الجاي." },
      { word: "efficient", translation: "كفء / فعّال", type: "adjective", example: "She is very efficient at her job.", exampleAr: "هي فعّالة جداً في شغلها." },
      { word: "manage", translation: "يُدير", type: "verb", example: "He manages a big team.", exampleAr: "يدير فريق كبير." },
      { word: "organize", translation: "يُنظّم", type: "verb", example: "Let's organize the event.", exampleAr: "خلنا ننظم الحفلة." },
      { word: "priority", translation: "أولوية", type: "noun", example: "Education is a top priority.", exampleAr: "التعليم أولوية قصوى." },
      { word: "repair", translation: "يُصلح / إصلاح", type: "verb", example: "Can you repair this machine?", exampleAr: "تقدر تصلح هالجهاز؟" },
      { word: "responsibility", translation: "مسؤولية", type: "noun", example: "It's your responsibility.", exampleAr: "هذي مسؤوليتك." },
      { word: "schedule", translation: "جدول", type: "noun", example: "Check the class schedule.", exampleAr: "شيك على جدول الحصص." },
      { word: "task", translation: "مهمة", type: "noun", example: "I have many tasks today.", exampleAr: "عندي مهام كثيرة اليوم." },
    ],
    functions: [
      {
        situation: "طلب خدمة / ترتيب شيء",
        expressions: [
          "Could I have this fixed, please?",
          "I'd like to get my... done.",
          "Where can I have my... repaired?",
          "How much does it cost to have... done?",
        ],
        dialogue: [
          { speaker: "A", text: "I need to have my phone screen repaired." },
          { speaker: "B", text: "There's a good shop near the mall." },
          { speaker: "A", text: "How much does it cost?" },
          { speaker: "B", text: "It depends on the model, usually around 200 riyals." },
        ],
      },
    ],
    reading: {
      title: "Getting Things Done Efficiently",
      summary: "يتحدث النص عن طرق فعالة لإنجاز المهام وتنظيم الوقت، ويعطي نصائح عملية لزيادة الإنتاجية وإدارة الأولويات.",
      mainIdeas: [
        "تنظيم الوقت مفتاح النجاح",
        "ضع أولويات واضحة لمهامك",
        "تجنب التسويف والتأجيل",
        "استخدم أدوات التنظيم والتخطيط",
      ],
      keyVocab: [
        { word: "procrastinate", meaning: "يؤجل / يسوّف" },
        { word: "productive", meaning: "منتج / فعّال" },
        { word: "multitask", meaning: "يعمل أكثر من مهمة" },
        { word: "delegate", meaning: "يُفوّض" },
      ],
    },
    writing: {
      type: "وصف عملية / خطوات (How-to)",
      steps: [
        "حدد الموضوع أو العملية",
        "رتب الخطوات بشكل تسلسلي",
        "استخدم كلمات ترتيب (First, Then, Next, Finally)",
        "اشرح كل خطوة بوضوح",
      ],
      model: "How to Organize Your Study Time\n\nFirst, make a list of all your subjects and assignments. Then, decide which tasks are most important. Next, create a schedule with specific times for each subject. After that, find a quiet place to study. Finally, take short breaks to stay focused. Following these steps will help you study more effectively.",
      tips: [
        "استخدم أفعال الأمر (Make, Write, Find...)",
        "كن واضح ومحدد في كل خطوة",
        "استخدم كلمات الترتيب بشكل صحيح",
      ],
    },
  },
  {
    id: "unit10",
    number: 10,
    title: "The Future of Food",
    titleAr: "مستقبل الطعام",
    color: "unit10",
    icon: "🍽️",
    grammar: [
      {
        title: "Past Perfect Tense",
        titleAr: "الماضي التام",
        explanation: "نستخدمه لما نبي نتكلم عن حدث صار قبل حدث ثاني في الماضي. يعني عندنا حدثين في الماضي، والماضي التام هو اللي صار أول.",
        formula: "Subject + had + past participle (V3)",
        examples: [
          { en: "When I arrived, the movie had already started.", ar: "لما وصلت، الفلم كان بدأ بالفعل." },
          { en: "She had eaten before she went to school.", ar: "كانت أكلت قبل ما تروح المدرسة." },
          { en: "They had left by the time I got there.", ar: "كانوا طلعوا قبل ما أوصل." },
          { en: "He had never seen snow before he visited Canada.", ar: "ما كان شاف ثلج قبل ما يزور كندا." },
        ],
        table: {
          headers: ["الحدث الأول (أبعد)", "الحدث الثاني (أقرب)"],
          rows: [
            ["Past Perfect (had + V3)", "Past Simple (V2)"],
            ["The train had left", "when I arrived."],
            ["She had finished her work", "before she went home."],
          ],
        },
        notes: [
          "الماضي التام = الحدث الأبعد في الزمن",
          "الماضي البسيط = الحدث الأقرب في الزمن",
          "كلمات مفتاحية: before, after, when, by the time, already, never...before",
        ],
      },
      {
        title: "Modal Verbs for Speculation",
        titleAr: "أفعال الاحتمال (التخمين)",
        explanation: "نستخدم الأفعال المساعدة للتخمين عن أشياء مو متأكدين منها. كل فعل يعبر عن درجة مختلفة من التأكد.",
        formula: "must + base verb = أكيد (90%+)\nmay/might + base verb = ممكن (50%)\ncan't + base verb = مستحيل",
        examples: [
          { en: "He must be at home. His car is outside.", ar: "أكيد هو في البيت. سيارته برا." },
          { en: "She might be sleeping. She's not answering.", ar: "ممكن تكون نايمة. ما ترد." },
          { en: "They can't be lost. They have a GPS.", ar: "مستحيل يكونون ضايعين. عندهم GPS." },
          { en: "It could be raining in Jeddah now.", ar: "ممكن تكون تمطر في جدة الحين." },
          { en: "You may be right about that.", ar: "ممكن تكون صح في هالنقطة." },
        ],
        table: {
          headers: ["الفعل", "الدرجة", "المعنى"],
          rows: [
            ["must", "تأكد عالي", "أكيد / لازم يكون"],
            ["could / may / might", "احتمال", "ممكن / يمكن"],
            ["can't", "نفي مؤكد", "مستحيل / ما يمكن"],
          ],
        },
      },
      {
        title: "Independent Clauses with and, but, so, or",
        titleAr: "الجمل المستقلة مع أدوات الربط",
        explanation: "نربط جملتين مستقلتين باستخدام and (و)، but (لكن)، so (عشان كذا)، or (أو). نحط فاصلة قبل أداة الربط.",
        examples: [
          { en: "I was hungry, so I made a sandwich.", ar: "كنت جوعان، عشان كذا سويت ساندوتش." },
          { en: "She studied hard, but she didn't pass.", ar: "ذاكرت بجد، بس ما نجحت." },
          { en: "You can eat here, or you can take it away.", ar: "تقدر تأكل هنا، أو تاخذه معك." },
          { en: "The food was delicious, and the service was great.", ar: "الأكل كان لذيذ، والخدمة كانت ممتازة." },
        ],
      },
      {
        title: "Time Clauses",
        titleAr: "جمل الوقت",
        explanation: "جمل تحدد وقت حدوث الفعل الرئيسي. تبدأ بكلمات مثل when, before, after, while, until, as soon as.",
        examples: [
          { en: "Before I eat, I wash my hands.", ar: "قبل ما آكل، أغسل يدي." },
          { en: "After the rain stopped, we went outside.", ar: "بعد ما وقف المطر، طلعنا برا." },
          { en: "While I was cooking, the phone rang.", ar: "وأنا أطبخ، رن التلفون." },
          { en: "I'll wait until you finish.", ar: "بنتظر لين تخلص." },
        ],
        notes: [
          "مع المستقبل: نستخدم Present Simple في جملة الوقت (مو will)",
          "مثال: When I arrive (مو will arrive), I will call you.",
        ],
      },
    ],
    vocabulary: [
      { word: "agriculture", translation: "زراعة", type: "noun", example: "Agriculture is important for our economy.", exampleAr: "الزراعة مهمة لاقتصادنا." },
      { word: "artificial", translation: "صناعي / اصطناعي", type: "adjective", example: "Artificial flavors are not healthy.", exampleAr: "النكهات الصناعية مو صحية." },
      { word: "crop", translation: "محصول", type: "noun", example: "Wheat is an important crop.", exampleAr: "القمح محصول مهم." },
      { word: "harvest", translation: "حصاد / يحصد", type: "noun", example: "The harvest was very good this year.", exampleAr: "الحصاد كان ممتاز هالسنة." },
      { word: "ingredient", translation: "مكوّن", type: "noun", example: "What are the ingredients?", exampleAr: "وش المكونات؟" },
      { word: "nutritious", translation: "مغذّي", type: "adjective", example: "Eat nutritious food.", exampleAr: "كل أكل مغذي." },
      { word: "organic", translation: "عضوي", type: "adjective", example: "I prefer organic vegetables.", exampleAr: "أفضل الخضار العضوية." },
      { word: "preserve", translation: "يحفظ", type: "verb", example: "Salt is used to preserve food.", exampleAr: "الملح يُستخدم لحفظ الأكل." },
      { word: "recipe", translation: "وصفة طبخ", type: "noun", example: "Can you share the recipe?", exampleAr: "تقدر تشاركني الوصفة؟" },
      { word: "sustainable", translation: "مستدام", type: "adjective", example: "We need sustainable farming.", exampleAr: "نحتاج زراعة مستدامة." },
    ],
    functions: [
      {
        situation: "التخمين والاحتمال",
        expressions: [
          "It must be...",
          "It might/could be...",
          "It can't be...",
          "Maybe it's...",
          "I'm not sure, but it could be...",
        ],
      },
    ],
    reading: {
      title: "The Future of Food",
      summary: "يتحدث النص عن مستقبل الغذاء والتحديات اللي تواجه إنتاج الطعام مع زيادة السكان. يناقش الحلول المبتكرة مثل الزراعة العمودية والأكل المصنع في المختبرات.",
      mainIdeas: [
        "تزايد السكان يضغط على إنتاج الغذاء",
        "الزراعة العمودية حل مبتكر لمشكلة المساحة",
        "اللحوم المصنعة في المختبرات بديل مستقبلي",
        "الاستدامة مفتاح مستقبل الغذاء",
      ],
      keyVocab: [
        { word: "vertical farming", meaning: "الزراعة العمودية" },
        { word: "lab-grown meat", meaning: "لحم مصنع في المختبر" },
        { word: "food security", meaning: "الأمن الغذائي" },
        { word: "genetically modified", meaning: "معدل وراثياً" },
      ],
    },
    writing: {
      type: "مقال رأي (Opinion Essay)",
      steps: [
        "مقدمة: اطرح الموضوع ورأيك",
        "فقرة 1: السبب الأول مع أمثلة",
        "فقرة 2: السبب الثاني مع أمثلة",
        "خاتمة: لخص رأيك",
      ],
      model: "I believe that organic food is better for our health. First, it doesn't contain harmful chemicals. Studies show that organic food has more nutrients. Second, organic farming is better for the environment. It uses less water and produces less pollution. In conclusion, I think we should all try to eat more organic food.",
      tips: [
        "ابدأ بعبارة رأي: I believe, In my opinion, I think",
        "ادعم رأيك بأسباب وأمثلة",
        "استخدم كلمات ربط: First, Second, In conclusion",
      ],
    },
  },
  {
    id: "unit11",
    number: 11,
    title: "Look into the Past",
    titleAr: "نظرة إلى الماضي",
    color: "unit11",
    icon: "🏛️",
    grammar: [
      {
        title: "Should have + Past Participle",
        titleAr: "كان لازم + فعل ماضي (ندم على الماضي)",
        explanation: "نستخدمها للتعبير عن الندم أو اللوم على شيء ما سويناه (أو سويناه) في الماضي. يعني كان المفروض نسوي شيء بس ما سويناه.",
        formula: "Subject + should have + past participle (V3)\nSubject + shouldn't have + past participle (V3)",
        examples: [
          { en: "I should have studied harder.", ar: "كان لازم أذاكر أكثر." },
          { en: "You shouldn't have eaten that much.", ar: "ما كان لازم تأكل هالكمية." },
          { en: "She should have told the truth.", ar: "كان لازم تقول الصدق." },
          { en: "We should have arrived earlier.", ar: "كان لازم نوصل بدري." },
          { en: "He shouldn't have driven so fast.", ar: "ما كان لازم يسوق بسرعة." },
        ],
        notes: [
          "should have + V3 = كان لازم (بس ما سوى)",
          "shouldn't have + V3 = ما كان لازم (بس سوى)",
          "تعبر عن الندم أو اللوم",
        ],
      },
      {
        title: "Third Conditional (If + Past Perfect)",
        titleAr: "الشرط الثالث (لو كان حصل في الماضي)",
        explanation: "نستخدمها للتحدث عن مواقف خيالية في الماضي. يعني شيء ما صار بس نتخيل لو كان صار وش كانت النتيجة.",
        formula: "If + had + past participle, would have + past participle",
        examples: [
          { en: "If I had studied, I would have passed the exam.", ar: "لو كنت ذاكرت، كان نجحت في الاختبار." },
          { en: "If she had left earlier, she wouldn't have missed the bus.", ar: "لو كانت طلعت بدري، ما كانت فاتها الباص." },
          { en: "If it hadn't rained, we would have gone to the park.", ar: "لو ما كانت مطرت، كنا رحنا الحديقة." },
          { en: "If he had known, he would have helped.", ar: "لو كان يدري، كان ساعد." },
        ],
        table: {
          headers: ["الجزء", "الزمن", "مثال"],
          rows: [
            ["if clause (الشرط)", "Past Perfect (had + V3)", "If I had known..."],
            ["main clause (النتيجة)", "would have + V3", "...I would have come."],
          ],
        },
      },
      {
        title: "Present Perfect vs. Simple Past",
        titleAr: "المضارع التام مقابل الماضي البسيط",
        explanation: "الماضي البسيط للأحداث المنتهية في وقت محدد. المضارع التام للأحداث المرتبطة بالحاضر أو بدون وقت محدد.",
        examples: [
          { en: "I visited Paris last year. (Past Simple - وقت محدد)", ar: "زرت باريس السنة الماضية." },
          { en: "I have visited Paris twice. (Present Perfect - بدون وقت محدد)", ar: "زرت باريس مرتين (في حياتي)." },
          { en: "She ate lunch an hour ago. (Past Simple)", ar: "تغدت قبل ساعة." },
          { en: "She has already eaten lunch. (Present Perfect)", ar: "تغدت بالفعل." },
        ],
        table: {
          headers: ["", "Past Simple", "Present Perfect"],
          rows: [
            ["متى نستخدمه", "حدث انتهى في وقت محدد", "حدث مرتبط بالحاضر"],
            ["كلمات مفتاحية", "yesterday, ago, last, in 2020", "already, yet, just, ever, never"],
            ["مثال", "I went to Makkah last month.", "I have been to Makkah."],
          ],
        },
      },
    ],
    vocabulary: [
      { word: "ancient", translation: "قديم جداً", type: "adjective", example: "Ancient civilizations were fascinating.", exampleAr: "الحضارات القديمة كانت مذهلة." },
      { word: "archaeology", translation: "علم الآثار", type: "noun", example: "He studies archaeology.", exampleAr: "يدرس علم الآثار." },
      { word: "civilization", translation: "حضارة", type: "noun", example: "The Egyptian civilization is very old.", exampleAr: "الحضارة المصرية قديمة جداً." },
      { word: "discover", translation: "يكتشف", type: "verb", example: "They discovered a new species.", exampleAr: "اكتشفوا نوع جديد." },
      { word: "excavate", translation: "يحفر / ينقّب", type: "verb", example: "They excavated an ancient city.", exampleAr: "نقّبوا عن مدينة قديمة." },
      { word: "historical", translation: "تاريخي", type: "adjective", example: "This is a historical building.", exampleAr: "هذا مبنى تاريخي." },
      { word: "monument", translation: "نصب تذكاري / معلم", type: "noun", example: "The pyramids are famous monuments.", exampleAr: "الأهرامات معالم مشهورة." },
      { word: "preserve", translation: "يحافظ على", type: "verb", example: "We must preserve our heritage.", exampleAr: "لازم نحافظ على تراثنا." },
      { word: "remains", translation: "بقايا / آثار", type: "noun", example: "They found ancient remains.", exampleAr: "لقوا بقايا قديمة." },
      { word: "ruins", translation: "أطلال", type: "noun", example: "We visited the Roman ruins.", exampleAr: "زرنا الأطلال الرومانية." },
    ],
    functions: [
      {
        situation: "التعبير عن الندم",
        expressions: [
          "I should have...",
          "I wish I had...",
          "If only I had...",
          "I regret not...",
          "I shouldn't have...",
        ],
        dialogue: [
          { speaker: "A", text: "I failed the exam. I should have studied more." },
          { speaker: "B", text: "Don't worry. You can try again next time." },
          { speaker: "A", text: "I wish I had started studying earlier." },
          { speaker: "B", text: "Learn from your mistakes and move on." },
        ],
      },
    ],
    reading: {
      title: "Ancient Civilizations",
      summary: "يتحدث النص عن الحضارات القديمة وإنجازاتها المذهلة. يناقش كيف تمكن الإنسان القديم من بناء هياكل ضخمة وتطوير أنظمة الكتابة والزراعة.",
      mainIdeas: [
        "الحضارات القديمة تركت إرثاً عظيماً",
        "الآثار تساعدنا في فهم تاريخنا",
        "المحافظة على التراث مسؤولية الجميع",
        "التكنولوجيا الحديثة تساعد في الاكتشافات الأثرية",
      ],
      keyVocab: [
        { word: "artifact", meaning: "قطعة أثرية" },
        { word: "dynasty", meaning: "سلالة حاكمة" },
        { word: "hieroglyphics", meaning: "الكتابة الهيروغليفية" },
        { word: "inscription", meaning: "نقش / كتابة منقوشة" },
      ],
    },
    writing: {
      type: "سرد قصة (Narrative)",
      steps: [
        "حدد الشخصيات والمكان والزمان",
        "ابدأ بالمقدمة (setting the scene)",
        "اذكر الأحداث بالترتيب",
        "اكتب النهاية أو العبرة",
      ],
      model: "Last summer, my family and I visited AlUla in Saudi Arabia. When we arrived, we were amazed by the ancient Nabataean tombs. We had never seen anything so beautiful. We spent two days exploring the area. Our guide told us about the history of the place. It was an unforgettable experience that taught me the importance of preserving our heritage.",
      tips: [
        "استخدم Past Simple للأحداث الرئيسية",
        "استخدم Past Perfect للأحداث اللي صارت قبل",
        "أضف وصف للمشاعر والمكان",
        "اختم بعبرة أو درس",
      ],
    },
  },
  {
    id: "unit12",
    number: 12,
    title: "What Would You Do?",
    titleAr: "وش بتسوي؟",
    color: "unit12",
    icon: "🤔",
    grammar: [
      {
        title: "Reported Speech (Statements)",
        titleAr: "الكلام المنقول (الجمل الخبرية)",
        explanation: "لما ننقل كلام شخص ثاني بدون ما نستخدم علامات التنصيص. لازم نغير الزمن والضمائر.",
        formula: "He/She said (that) + past tense",
        examples: [
          { en: "\"I am tired.\" → He said (that) he was tired.", ar: "\"أنا تعبان\" ← قال إنه تعبان." },
          { en: "\"I will come.\" → She said she would come.", ar: "\"بجي\" ← قالت إنها بتجي." },
          { en: "\"I have finished.\" → He said he had finished.", ar: "\"خلصت\" ← قال إنه خلص." },
          { en: "\"I can help.\" → She said she could help.", ar: "\"أقدر أساعد\" ← قالت إنها تقدر تساعد." },
        ],
        table: {
          headers: ["Direct (مباشر)", "Reported (منقول)"],
          rows: [
            ["Present Simple (am/is/are)", "Past Simple (was/were)"],
            ["Present Continuous (am doing)", "Past Continuous (was doing)"],
            ["Past Simple (did)", "Past Perfect (had done)"],
            ["Present Perfect (have done)", "Past Perfect (had done)"],
            ["will", "would"],
            ["can", "could"],
            ["may", "might"],
            ["must", "had to"],
          ],
        },
        notes: [
          "نغير الضمائر: I → he/she, my → his/her, we → they",
          "نغير الزمن خطوة للخلف (backshift)",
          "نغير الإشارات الزمنية: today → that day, tomorrow → the next day",
        ],
      },
      {
        title: "Reported Questions",
        titleAr: "الأسئلة المنقولة",
        explanation: "لما ننقل سؤال شخص ثاني. نستخدم asked وتصير الجملة خبرية (مو سؤال).",
        formula: "Yes/No questions: asked + if/whether + statement order\nWh- questions: asked + wh-word + statement order",
        examples: [
          { en: "\"Are you coming?\" → He asked if I was coming.", ar: "\"بتجي؟\" ← سأل إذا كنت بجي." },
          { en: "\"Where do you live?\" → She asked where I lived.", ar: "\"وين تسكن؟\" ← سألت وين أسكن." },
          { en: "\"Did you eat?\" → He asked if I had eaten.", ar: "\"أكلت؟\" ← سأل إذا كنت أكلت." },
          { en: "\"What time is it?\" → She asked what time it was.", ar: "\"كم الساعة؟\" ← سألت كم الساعة." },
        ],
        notes: [
          "الأسئلة المنقولة ما فيها علامة استفهام",
          "ترتيب الكلام يصير عادي (فاعل + فعل) مو سؤال",
          "نستخدم if أو whether مع أسئلة Yes/No",
        ],
      },
      {
        title: "Reporting Verbs",
        titleAr: "أفعال النقل",
        explanation: "بدل ما نستخدم said بس، في أفعال ثانية تعطي معلومة أكثر عن طريقة الكلام.",
        examples: [
          { en: "He promised to help me.", ar: "وعد إنه يساعدني." },
          { en: "She advised me to study harder.", ar: "نصحتني أذاكر أكثر." },
          { en: "He warned us not to go there.", ar: "حذرنا ما نروح هناك." },
          { en: "She suggested going to the park.", ar: "اقترحت نروح الحديقة." },
          { en: "He refused to answer.", ar: "رفض يجاوب." },
          { en: "She apologized for being late.", ar: "اعتذرت عن التأخير." },
        ],
        table: {
          headers: ["الفعل", "التركيب", "المعنى"],
          rows: [
            ["promise", "promised + to V", "وعد"],
            ["advise", "advised + someone + to V", "نصح"],
            ["warn", "warned + someone + not to V", "حذر"],
            ["suggest", "suggested + V-ing", "اقترح"],
            ["refuse", "refused + to V", "رفض"],
            ["apologize", "apologized + for + V-ing", "اعتذر"],
            ["offer", "offered + to V", "عرض"],
            ["agree", "agreed + to V", "وافق"],
          ],
        },
      },
      {
        title: "Negative Questions",
        titleAr: "الأسئلة المنفية",
        explanation: "نستخدمها لما نتوقع الجواب يكون نعم أو لما نستغرب من شيء.",
        formula: "Don't/Doesn't/Didn't/Isn't/Aren't/Wasn't/Weren't + Subject + Verb?",
        examples: [
          { en: "Don't you like pizza?", ar: "ما تحب البيتزا؟ (أستغرب)" },
          { en: "Isn't she coming with us?", ar: "مو بتجي معنا؟ (أتوقع نعم)" },
          { en: "Didn't you hear the news?", ar: "ما سمعت الخبر؟" },
          { en: "Hasn't he finished yet?", ar: "لسه ما خلص؟" },
        ],
        notes: [
          "نستخدمها لما نستغرب أو نتوقع جواب معين",
          "الجواب: Yes = نعم (عكس اللي تتوقع)، No = صح ما سويت",
        ],
      },
    ],
    vocabulary: [
      { word: "apologize", translation: "يعتذر", type: "verb", example: "He apologized for his mistake.", exampleAr: "اعتذر عن خطأه." },
      { word: "argue", translation: "يتجادل", type: "verb", example: "Don't argue with your parents.", exampleAr: "لا تتجادل مع أهلك." },
      { word: "complain", translation: "يشتكي", type: "verb", example: "She complained about the service.", exampleAr: "اشتكت من الخدمة." },
      { word: "convince", translation: "يقنع", type: "verb", example: "I convinced him to come.", exampleAr: "أقنعته يجي." },
      { word: "decision", translation: "قرار", type: "noun", example: "It was a difficult decision.", exampleAr: "كان قرار صعب." },
      { word: "dilemma", translation: "معضلة / مأزق", type: "noun", example: "I'm facing a dilemma.", exampleAr: "أواجه معضلة." },
      { word: "honest", translation: "صادق", type: "adjective", example: "Always be honest.", exampleAr: "دايم كن صادق." },
      { word: "refuse", translation: "يرفض", type: "verb", example: "He refused to help.", exampleAr: "رفض يساعد." },
      { word: "regret", translation: "يندم / ندم", type: "verb", example: "I regret not going.", exampleAr: "ندمت إني ما رحت." },
      { word: "suggest", translation: "يقترح", type: "verb", example: "I suggest we leave now.", exampleAr: "أقترح نطلع الحين." },
    ],
    functions: [
      {
        situation: "نقل كلام شخص آخر",
        expressions: [
          "He said that...",
          "She told me that...",
          "They asked if/whether...",
          "He wanted to know...",
          "She mentioned that...",
        ],
        dialogue: [
          { speaker: "A", text: "What did Ahmed say?" },
          { speaker: "B", text: "He said that he couldn't come to the party." },
          { speaker: "A", text: "Did he say why?" },
          { speaker: "B", text: "He told me that he had to study for an exam." },
        ],
      },
    ],
    reading: {
      title: "Making Difficult Decisions",
      summary: "يتحدث النص عن كيفية اتخاذ القرارات الصعبة في الحياة. يناقش استراتيجيات مختلفة للتفكير في الخيارات والعواقب قبل اتخاذ القرار.",
      mainIdeas: [
        "كل قرار له عواقب إيجابية وسلبية",
        "التفكير قبل القرار مهم جداً",
        "استشارة الآخرين تساعد في اتخاذ قرارات أفضل",
        "التعلم من الأخطاء السابقة يحسن قراراتنا",
      ],
      keyVocab: [
        { word: "consequence", meaning: "عاقبة / نتيجة" },
        { word: "ethical", meaning: "أخلاقي" },
        { word: "moral", meaning: "أخلاقي / معنوي" },
        { word: "perspective", meaning: "وجهة نظر" },
      ],
    },
    writing: {
      type: "رسالة نصيحة",
      steps: [
        "ابدأ بتحية وتعاطف مع المشكلة",
        "اذكر النصيحة بوضوح",
        "اشرح لماذا هالنصيحة مناسبة",
        "اختم بتشجيع",
      ],
      model: "Dear Khalid,\n\nI understand that you are having a difficult time deciding whether to study abroad or stay here. I think you should consider all the advantages and disadvantages.\n\nIf I were you, I would go abroad. It would be a great opportunity to learn new things and meet people from different cultures. You should have applied earlier, but it's not too late.\n\nI hope this helps. Whatever you decide, I'm sure it will be the right choice.\n\nYour friend,\nSalem",
      tips: [
        "استخدم If I were you, I would...",
        "استخدم should/shouldn't للنصيحة",
        "كن لطيف ومتعاطف",
      ],
    },
  },
  {
    id: "reconnect",
    number: "R",
    title: "Reconnect",
    titleAr: "إعادة الربط",
    color: "reconnect",
    icon: "🔄",
    grammar: [
      {
        title: "Review: All Tenses",
        titleAr: "مراجعة: جميع الأزمنة",
        explanation: "مراجعة شاملة لجميع الأزمنة اللي درسناها خلال الفصل.",
        table: {
          headers: ["الزمن", "التركيب", "الاستخدام", "مثال"],
          rows: [
            ["Present Simple", "V1 / V1+s", "عادات وحقائق", "I study every day."],
            ["Present Continuous", "am/is/are + V-ing", "الآن", "I am studying now."],
            ["Past Simple", "V2", "حدث انتهى", "I studied yesterday."],
            ["Past Continuous", "was/were + V-ing", "حدث مستمر في الماضي", "I was studying at 8."],
            ["Present Perfect", "have/has + V3", "ربط الماضي بالحاضر", "I have studied this."],
            ["Past Perfect", "had + V3", "حدث قبل حدث ماضي", "I had studied before."],
            ["Future (will)", "will + V1", "مستقبل", "I will study tomorrow."],
            ["Future (going to)", "am/is/are going to + V1", "خطط", "I'm going to study."],
          ],
        },
        examples: [
          { en: "She always drinks coffee in the morning.", ar: "دايم تشرب قهوة الصبح." },
          { en: "They are playing football right now.", ar: "يلعبون كرة الحين." },
          { en: "We visited Riyadh last week.", ar: "زرنا الرياض الأسبوع الماضي." },
        ],
      },
      {
        title: "Review: Conditionals",
        titleAr: "مراجعة: الجمل الشرطية",
        explanation: "مراجعة لأنواع الجمل الشرطية الثلاثة.",
        table: {
          headers: ["النوع", "الشرط", "النتيجة", "الاستخدام"],
          rows: [
            ["First (حقيقي)", "If + Present", "will + V1", "ممكن يصير"],
            ["Second (خيالي)", "If + Past", "would + V1", "غير حقيقي الآن"],
            ["Third (ماضي)", "If + Past Perfect", "would have + V3", "غير حقيقي في الماضي"],
          ],
        },
        examples: [
          { en: "If it rains, I will stay home.", ar: "إذا مطرت، بقعد في البيت." },
          { en: "If I were rich, I would travel.", ar: "لو كنت غني، كنت سافرت." },
          { en: "If I had known, I would have helped.", ar: "لو كنت أدري، كنت ساعدت." },
        ],
      },
    ],
    vocabulary: [
      { word: "review", translation: "مراجعة", type: "noun", example: "Let's do a quick review.", exampleAr: "خلنا نسوي مراجعة سريعة." },
      { word: "summary", translation: "ملخص", type: "noun", example: "Write a summary of the lesson.", exampleAr: "اكتب ملخص للدرس." },
      { word: "practice", translation: "تمرين / يتمرن", type: "noun", example: "Practice makes perfect.", exampleAr: "التمرين يصنع الكمال." },
    ],
    functions: [
      {
        situation: "مراجعة وطلب توضيح",
        expressions: [
          "Could you explain that again?",
          "I'm not sure I understand...",
          "Can you give me an example?",
          "What does... mean?",
        ],
      },
    ],
    reading: {
      title: "Review of Key Concepts",
      summary: "مراجعة شاملة لأهم المفاهيم والمواضيع اللي تم دراستها خلال الفصل الثاني.",
      mainIdeas: [
        "مراجعة القواعد الأساسية",
        "تطبيق المفردات في سياقات مختلفة",
        "تحسين مهارات القراءة والكتابة",
      ],
      keyVocab: [],
    },
    writing: {
      type: "ملخص (Summary)",
      steps: [
        "اقرأ النص بعناية",
        "حدد الأفكار الرئيسية",
        "اكتب بأسلوبك الخاص",
        "تأكد من اختصار المعلومات",
      ],
      model: "A summary should include only the main ideas from the original text. Write it in your own words and keep it short and clear.",
      tips: ["لا تنقل الكلام حرفياً", "ركز على الأفكار الرئيسية فقط"],
    },
  },
  {
    id: "expansion1",
    number: "E1",
    title: "Expansion Units 7-9",
    titleAr: "توسعة الوحدات 7-9",
    color: "expansion",
    icon: "📑",
    grammar: [
      {
        title: "Integrated Grammar Review (Units 7-9)",
        titleAr: "مراجعة قواعد متكاملة (الوحدات 7-9)",
        explanation: "تمارين ومراجعة تجمع قواعد الوحدات 7 و 8 و 9 مع بعض. تطبيقات عملية على كل القواعد.",
        examples: [
          { en: "In spite of being tired, she used to exercise every day.", ar: "بالرغم من تعبها، كانت تتمرن كل يوم." },
          { en: "If I had a car, I would get it washed every week.", ar: "لو عندي سيارة، كنت أغسلها كل أسبوع." },
          { en: "I have already had my phone repaired.", ar: "بالفعل صلحت تلفوني (عند المحل)." },
        ],
      },
    ],
    vocabulary: [],
    functions: [],
    reading: {
      title: "Extended Reading",
      summary: "نصوص قراءة إضافية تربط مواضيع الوحدات 7-9 ببعض وتعطي تمارين فهم متقدمة.",
      mainIdeas: ["ربط المفاهيم من الوحدات الثلاث", "تطبيق القواعد في سياقات جديدة"],
      keyVocab: [],
    },
    writing: {
      type: "كتابة متكاملة",
      steps: ["اختر موضوع يجمع مفاهيم الوحدات 7-9", "استخدم القواعد المتنوعة", "راجع وحرر"],
      model: "",
      tips: ["نوع في استخدام القواعد", "استخدم مفردات من كل الوحدات"],
    },
  },
  {
    id: "expansion2",
    number: "E2",
    title: "Expansion Units 10-12",
    titleAr: "توسعة الوحدات 10-12",
    color: "expansion",
    icon: "📋",
    grammar: [
      {
        title: "Integrated Grammar Review (Units 10-12)",
        titleAr: "مراجعة قواعد متكاملة (الوحدات 10-12)",
        explanation: "تمارين ومراجعة تجمع قواعد الوحدات 10 و 11 و 12 مع بعض.",
        examples: [
          { en: "He said he should have studied the past perfect better.", ar: "قال إنه كان لازم يذاكر الماضي التام أكثر." },
          { en: "If she had listened to the reported speech lesson, she would have understood.", ar: "لو كانت سمعت درس الكلام المنقول، كانت فهمت." },
          { en: "The teacher asked if we had finished the exercise.", ar: "المعلم سأل إذا كنا خلصنا التمرين." },
        ],
      },
    ],
    vocabulary: [],
    functions: [],
    reading: {
      title: "Extended Reading",
      summary: "نصوص قراءة إضافية تربط مواضيع الوحدات 10-12 ببعض وتعطي تمارين فهم متقدمة.",
      mainIdeas: ["ربط المفاهيم من الوحدات الثلاث", "تطبيق القواعد في سياقات جديدة"],
      keyVocab: [],
    },
    writing: {
      type: "كتابة متكاملة",
      steps: ["اختر موضوع يجمع مفاهيم الوحدات 10-12", "استخدم القواعد المتنوعة", "راجع وحرر"],
      model: "",
      tips: ["نوع في استخدام القواعد", "استخدم مفردات من كل الوحدات"],
    },
  },
];
