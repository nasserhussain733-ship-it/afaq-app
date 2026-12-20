window.registerGrammar([
  {
    id: "a1-pronouns-possessives",
    level: "A1",
    order: 1,
    titleAr: "الضمائر الشخصية وصفات الملكية",
    titleEn: "Personal Pronouns & Possessive Adjectives",
    summary: "تُستخدم ضمائر الفاعل الشخصية (I, you, he, she, it, we, they) لتحلّ محل الاسم في بداية الجملة الإنجليزية وتُحدد من يقوم بالفعل.\nأمّا صفات الملكية (my, your, his, her, its, our, their) فتأتي دائماً قبل الاسم لتُبيّن لمن يعود ذلك الشيء أو الشخص، ولا تتغير صفة الملكية سواء كان المملوك مفرداً أو جمعاً.",
    formula: {
      affirmative: "Subject Pronoun (I/He/She/It/We/You/They) + Verb ... + Possessive Adj (my/his/her/its/our/your/their) + Noun",
      negative: "Subject Pronoun + Aux/Be + not + ... + Possessive Adj + Noun",
      question: "Aux/Be + Subject Pronoun + ... + Possessive Adj + Noun?"
    },
    tip: "فرّق بدقة بين صفات الملكية والاختصارات المتشابهة في النطق:\n• «its» للملكية لغير العاقل (The cat drinks its milk)، أما «it's» فهي اختصار لـ (it is).\n• «your» للملكية (your book)، أما «you're» فهي اختصار لـ (you are).\n• «their» للملكية (their house)، أما «there» فتعني (هناك) و«they're» تعني (هم يكونون).",
    examples: [
      {
        type: "+",
        en: "I read my book every morning.",
        ar: "أنا أقرأ كتابي كل صباح."
      },
      {
        type: "+",
        en: "She helps her younger brother with his homework.",
        ar: "هي تساعد أخاها الأصغر في واجبه المنزلي."
      },
      {
        type: "-",
        en: "They do not leave their bags on the floor.",
        ar: "هم لا يتركون حقائبهم على الأرض."
      },
      {
        type: "-",
        en: "He does not forget his keys at home.",
        ar: "هو لا ينسى مفاتيحه في المنزل."
      },
      {
        type: "?",
        en: "Do you like your new English notebook?",
        ar: "هل يعجبك دفتر ملاحظاتك الإنجليزي الجديد؟"
      },
      {
        type: "?",
        en: "Is our train leaving from platform two?",
        ar: "هل يغادر قطارنا من الرصيف رقم اثنين؟"
      }
    ]
  },
  {
    id: "a1-verb-to-be",
    level: "A1",
    order: 2,
    titleAr: "فعل الكينونة في المضارع",
    titleEn: "Verb to be (am / is / are)",
    summary: "يُعد فعل الكينونة (to be) أساس الجملة الإنجليزية؛ إذ لا تخلو جملة إنجليزية صحيحة من فعل. نستخدمه للتعريف بالنفس والأسماء، ووصف الصفات والمشاعر، وتحديد المهن والأعمار والأماكن والجنسيات في الحاضر.\nيتصرف الفعل بحسب الفاعل: «am» مع (I)، و«is» مع المفرد (he, she, it)، و«are» مع الجمع والمخاطب (you, we, they).",
    formula: {
      affirmative: "I am ('m) · He / She / It is ('s) · You / We / They are ('re) + Complement",
      negative: "I am not ('m not) · He / She / It is not (isn't) · You / We / They are not (aren't)",
      question: "Am I ...? · Is he / she / it ...? · Are you / we / they ...?"
    },
    tip: "انتبه لأكثر خطأ شائع عند الترجمة من العربية:\nفي العربية نقول «أنا طالب» أو «الجو بارد» دون فعل، لكن في الإنجليزية لا يجوز حذف (am / is / are) أبداً؛ فنقول «I am a student» و«The weather is cold»، وليس «I student».\nكما أننا لا نستخدم «do / does» أبداً لنفي أو سؤال فعل الكينونة.",
    examples: [
      {
        type: "+",
        en: "I am ready to start the first lesson today.",
        ar: "أنا مستعد لبدء الدرس الأول اليوم."
      },
      {
        type: "+",
        en: "The library is quiet and clean every morning.",
        ar: "المكتبة هادئة ونظيفة كل صباح."
      },
      {
        type: "-",
        en: "He is not late for work this week.",
        ar: "هو ليس متأخراً عن العمل هذا الأسبوع."
      },
      {
        type: "-",
        en: "We are not tired after the short walk.",
        ar: "نحن لسنا متعبين بعد المشي القصير."
      },
      {
        type: "?",
        en: "Are you from this neighborhood?",
        ar: "هل أنت من هذا الحي؟"
      },
      {
        type: "?",
        en: "Is your sister a doctor at the city hospital?",
        ar: "هل أختك طبيبة في مستشفى المدينة؟"
      }
    ]
  },
  {
    id: "a1-demonstratives-plurals",
    level: "A1",
    order: 3,
    titleAr: "أسماء الإشارة والمفرد والجمع",
    titleEn: "Demonstratives & Singular/Plural Nouns",
    summary: "نستخدم أسماء الإشارة لتحديد الأشخاص أو الأشياء بحسب العدد والمسافة:\n• «this» للمفرد القريب، و«that» للمفرد البعيد.\n• «these» للجمع القريب، و«those» للجمع البعيد.\nولتحويل الاسم المفرد إلى جمع نضيف عادةً (-s)، أو (-es) إذا انتهى بـ (s, ss, sh, ch, x, o)، ونحوّل (-y) المسبوقة بساكن إلى (-ies) مثل (city → cities)، مع حفظ الجموع الشاذة الشائعة مثل (man → men, child → children, person → people).",
    formula: {
      affirmative: "This / That + is + Singular Noun · These / Those + are + Plural Noun",
      negative: "This / That + is not (isn't) + Singular Noun · These / Those + are not (aren't) + Plural Noun",
      question: "Is + this / that + Singular Noun? · Are + these / those + Plural Noun?"
    },
    tip: "انتبه لثلاث نقاط دقيقة:\n1) مع «these / those» يأتي الفعل جمعاً (are) والاسم جمعاً أيضاً (These books are).\n2) الأسماء المنتهية بحرف (y) بعد حرف متحرك نضيف لها (s) فقط مثل: boy → boys و key → keys.\n3) في الإجابة المختصرة عن أسماء الإشارة نستخدم «it» للمفرد و«they» للجمع (What is this? It's a pen. / What are those? They are boxes.).",
    examples: [
      {
        type: "+",
        en: "This small key opens the front door.",
        ar: "هذا المفتاح الصغير يفتح الباب الأمامي."
      },
      {
        type: "+",
        en: "These fresh oranges are very sweet.",
        ar: "هذه البرتقالات الطازجة حلوة جداً."
      },
      {
        type: "-",
        en: "That blue jacket is not mine.",
        ar: "تلك السترة الزرقاء ليست لي."
      },
      {
        type: "-",
        en: "Those old chairs are not comfortable anymore.",
        ar: "تلك الكراسي القديمة لم تعد مريحة بعد الآن."
      },
      {
        type: "?",
        en: "Is that your bicycle near the gate?",
        ar: "هل تلك دراجتك بالقرب من البوابة؟"
      },
      {
        type: "?",
        en: "Are these children in the same class?",
        ar: "هل هؤلاء الأطفال في نفس الصف؟"
      }
    ]
  },
  {
    id: "a1-articles-nouns",
    level: "A1",
    order: 4,
    titleAr: "أدوات النكرة والمعرفة والمعدود وغير المعدود",
    titleEn: "Articles & Countable/Uncountable Nouns",
    summary: "تُستخدم أدوات النكرة (a / an) قبل الاسم المفرد المعدود غير المحدد عند ذكره لأول مرة؛ فتأتي «a» قبل الصوت الساكن، و«an» قبل الصوت المتحرك.\nأما أداة المعرفة «the» فتُستخدم مع المفرد والجمع وغير المعدود عندما يكون الاسم معروفاً أو محدداً لدى المتكلم والمستمع.\nأما الأسماء غير المعدودة (مثل water, rice, sugar, information) فلا تُجمع ولا تأخذ (a / an)، ونستخدم معها ومع الجمع المعدود «some» في الإثبات والطلب، و«any» في النفي والسؤال.",
    formula: {
      affirmative: "a / an + Singular Countable · the + Specific Noun · some + Plural / Uncountable",
      negative: "not + a / an + Singular Countable · not + any + Plural / Uncountable",
      question: "Do / Is / Are ... + a / an / the + Noun? · any + Plural / Uncountable?"
    },
    tip: "القواعد الذهبية هنا تعتمد على الصوت والمعنى:\n• الاختيار بين (a) و(an) يكون حسب الصوت المنطوق لا الحرف المكتوب؛ فنقول «an hour» لأن الـ h صامتة، ونقول «a university» لأنها تبدأ بصوت /j/.\n• الأسماء غير المعدودة تعامل معاملة المفرد دائماً (The milk is cold)، ولا نضيف لها (-s) الجمع.",
    examples: [
      {
        type: "+",
        en: "I bought an umbrella and a notebook from the shop.",
        ar: "اشتريت مظلة ودفتر ملاحظات من المتجر."
      },
      {
        type: "+",
        en: "There is some warm bread on the kitchen table.",
        ar: "يوجد بعض الخبز الدافئ على طاولة المطبخ."
      },
      {
        type: "-",
        en: "She does not have a car yet.",
        ar: "هي لا تملك سيارة بعد."
      },
      {
        type: "-",
        en: "We do not need any extra sugar in our tea.",
        ar: "نحن لا نحتاج إلى أي سكر إضافي في شاينا."
      },
      {
        type: "?",
        en: "Is the blue pen on the desk?",
        ar: "هل القلم الأزرق على المكتب؟"
      },
      {
        type: "?",
        en: "Are there any clean cups in the cupboard?",
        ar: "هل توجد أي أكواب نظيفة في الخزانة؟"
      }
    ]
  },
  {
    id: "a1-there-is-are",
    level: "A1",
    order: 5,
    titleAr: "يوجد للمفرد والجمع",
    titleEn: "There is / There are",
    summary: "نستخدم «There is» و«There are» للإخبار عن وجود شيء أو شخص في مكان معين أو لوصف ما يحتويه مكان ما (غرفة، مدينة، شارع، حقيبة).\nتأتي «There is» مع الاسم المفرد المعدود والاسم غير المعدود، بينما تأتي «There are» مع الاسم الجمع المعدود فقط.",
    formula: {
      affirmative: "There is ('s) + Singular / Uncountable Noun · There are + Plural Noun",
      negative: "There is not (isn't) + Singular / Uncountable · There are not (aren't) + any + Plural",
      question: "Is there + a / any + Singular / Uncountable? · Are there + any + Plural?"
    },
    tip: "لا تخلط بين «There is» و«It is»:\nنستخدم «There is» لنقول إن الشيء موجود في المكان (There is a bank near here = يوجد مصرف بالقرب من هنا)، بينما نستخدم «It is» لوصف ذلك الشيء نفسه بعد ذكره (It is open until five = هو مفتوح حتى الخامسة).\nوتذكّر أن السؤال بـ (Are there...?) يُجاب عنه بـ (Yes, there are / No, there aren't).",
    examples: [
      {
        type: "+",
        en: "There is a quiet park behind our building.",
        ar: "يوجد متنزه هادئ خلف مبنانا."
      },
      {
        type: "+",
        en: "There are twelve lessons in this beginner level.",
        ar: "يوجد اثنا عشر درساً في هذا المستوى المبتدئ."
      },
      {
        type: "-",
        en: "There is not enough time to finish before noon.",
        ar: "لا يوجد وقت كافٍ للانتهاء قبل الظهر."
      },
      {
        type: "-",
        en: "There are not any empty seats in the front row.",
        ar: "لا توجد أي مقاعد فارغة في الصف الأمامي."
      },
      {
        type: "?",
        en: "Is there a pharmacy open near the station?",
        ar: "هل توجد صيدلية مفتوحة بالقرب من المحطة؟"
      },
      {
        type: "?",
        en: "Are there many students in the morning class?",
        ar: "هل يوجد الكثير من الطلاب في الدرس الصباحي؟"
      }
    ]
  },
  {
    id: "a1-have-has-possessive-s",
    level: "A1",
    order: 6,
    titleAr: "الملكية وامتلاك الأشياء",
    titleEn: "Have / Has & Possessive 's",
    summary: "للتعبير عن الامتلاك أو العلاقات العائلية أو الصفات الجسدية نستخدم الفعلين «have» (مع I, you, we, they) و«has» (مع he, she, it).\nكما نستخدم الفاصلة العليا مع حرف (s) أي «'s» بعد اسم المالك لننسب شيئاً إلى شخص أو اسم علم (مثل: Ahmed's phone = هاتف أحمد)، ونضع الفاصلة بعد الـ s فقط في الجمع المنتهي بـ s (مثل: the students' books = كتب الطلاب).",
    formula: {
      affirmative: "I/You/We/They + have + Noun · He/She/It + has + Noun · Owner's + Noun",
      negative: "I/You/We/They + do not (don't) have + Noun · He/She/It + does not (doesn't) have + Noun",
      question: "Do + I/you/we/they + have + Noun? · Does + he/she/it + have + Noun? · Whose + Noun ...?"
    },
    tip: "انتبه لخطأين متكررين:\n1) في النفي والسؤال مع المفرد الغائب نعود إلى المصدر «have» ولا نستخدم «has» أبداً: نقول «She doesn't have a sister» و«Does he have a pen?» وليس «doesn't has».\n2) لا تخلط بين «'s» الملكية و«'s» التي هي اختصار لـ (is)؛ فالمعنى يوضح الفرق: «Sara's bag» (حقيبة سارة) مقابل «Sara's happy» (سارة سعيدة).",
    examples: [
      {
        type: "+",
        en: "I have two notebooks and a black pen in my bag.",
        ar: "لدي دفتران وقلم أسود في حقيبتي."
      },
      {
        type: "+",
        en: "Nadia's brother has a small bookstore downtown.",
        ar: "أخو نادية يملك مكتبة صغيرة في وسط المدينة."
      },
      {
        type: "-",
        en: "We do not have class on Saturday morning.",
        ar: "ليس لدينا درس صباح يوم السبت."
      },
      {
        type: "-",
        en: "Omar does not have his glasses with him today.",
        ar: "عمر لا يحمل نظارته معه اليوم."
      },
      {
        type: "?",
        en: "Do they have enough chairs for all the guests?",
        ar: "هل لديهم كراسٍ كافية لجميع الضيوف؟"
      },
      {
        type: "?",
        en: "Whose jacket is on the teacher's desk?",
        ar: "سترة من هذه التي على مكتب المعلم؟"
      }
    ]
  },
  {
    id: "a1-present-simple",
    level: "A1",
    order: 7,
    titleAr: "المضارع البسيط",
    titleEn: "Present Simple: Routines & Facts",
    summary: "يُستخدم زمن المضارع البسيط للتعبير عن العادات اليومية، والروتين المتكرر، والحقائق العلمية والعامة، والجداول الزمنية الثابتة.\nيبقى الفعل في صورته الأصلية (V1) مع (I, you, we, they)، ونضيف له (-s) أو (-es) مع المفرد الغائب (he, she, it) في حالة الإثبات فقط.",
    formula: {
      affirmative: "I/You/We/They + V1 · He/She/It + V1(+s/es/ies)",
      negative: "I/You/We/They + do not (don't) + V1 · He/She/It + does not (doesn't) + V1",
      question: "Do + I/you/we/they + V1? · Does + he/she/it + V1?"
    },
    tip: "احرص على هذه التفاصيل الثلاث:\n1) نضيف (-es) مع (he/she/it) إذا انتهى الفعل بـ (o, ch, sh, ss, x) مثل: go → goes، watch → watches.\n2) إذا انتهى الفعل بـ (y) بعد ساكن تصبح (-ies): study → studies، لكن play → plays.\n3) بعد «does» أو «doesn't» نحذف الـ (s) من الفعل فوراً: نقول «Does she work?» وليس «Does she works?».",
    examples: [
      {
        type: "+",
        en: "I wake up at six and drink a cup of coffee.",
        ar: "أستيقظ في السادسة وأشرب كوباً من القهوة."
      },
      {
        type: "+",
        en: "Tariq teaches mathematics at a high school.",
        ar: "يدرّس طارق الرياضيات في مدرسة ثانوية."
      },
      {
        type: "-",
        en: "We do not watch television during meals.",
        ar: "نحن لا نشاهد التلفاز أثناء الوجبات."
      },
      {
        type: "-",
        en: "This shop does not open before nine o'clock.",
        ar: "هذا المتجر لا يفتح قبل الساعة التاسعة."
      },
      {
        type: "?",
        en: "Do you walk to work every day?",
        ar: "هل تمشي إلى العمل كل يوم؟"
      },
      {
        type: "?",
        en: "Does she speak both Arabic and English?",
        ar: "هل تتحدث هي العربية والإنجليزية معاً؟"
      }
    ]
  },
  {
    id: "a1-adverbs-frequency",
    level: "A1",
    order: 8,
    titleAr: "ظروف التكرار وترتيب الجملة",
    titleEn: "Adverbs of Frequency",
    summary: "تُبيّن ظروف التكرار عدد مرات حدوث الفعل أو نسبته في العادات اليومية، وأشهرها بالتدرج من الأعلى إلى الأقل:\nalways (دائماً 100%)، usually (عادةً 80%)، often (غالباً 60%)، sometimes (أحياناً 40%)، rarely (نادراً 10%)، never (أبداً 0%).\nتُرتّب في الجملة بموضع ثابت: تأتي **قبل** الفعل الرئيسي، ولكنها تأتي **بعد** فعل الكينونة (am / is / are).",
    formula: {
      affirmative: "Subject + Adverb (always/usually/often/sometimes/never) + V1 · Subject + am/is/are + Adverb",
      negative: "Subject + don't/doesn't + always/usually/often + V1 (never already makes the sentence negative)",
      question: "Do/Does + Subject + Adverb + V1? · How often + do/does + Subject + V1?"
    },
    tip: "قاعدتان مهمتان جداً:\n1) تذكّر قاعدة الموقع: «I always read» (قبل الفعل العادي)، مقابل «I am always happy» (بعد am/is/are).\n2) كلمة «never» تفيد النفي بحد ذاتها؛ لذا لا نجمعها مع «don't / doesn't» أبداً! نقول «He never drinks soda» وليس «He doesn't never drink».",
    examples: [
      {
        type: "+",
        en: "She usually arrives at the office ten minutes early.",
        ar: "هي تصل عادةً إلى المكتب قبل الموعد بعشر دقائق."
      },
      {
        type: "+",
        en: "The bus is always on time in the morning.",
        ar: "الحافلة دائماً في موعدها في الصباح."
      },
      {
        type: "-",
        en: "I never skip breakfast before a busy day.",
        ar: "أنا لا أتجاهل وجبة الإفطار أبداً قبل يوم مزدحم."
      },
      {
        type: "-",
        en: "They do not often eat dinner outside.",
        ar: "هم لا يتناولون العشاء في الخارج كثيراً."
      },
      {
        type: "?",
        en: "Do you sometimes practice English with a friend?",
        ar: "هل تتدرب أحياناً على الإنجليزية مع صديق؟"
      },
      {
        type: "?",
        en: "How often does Layla visit her grandparents?",
        ar: "كم مرة تزور ليلى أجدادها؟"
      }
    ]
  },
  {
    id: "a1-prepositions-time-place",
    level: "A1",
    order: 9,
    titleAr: "حروف الجر الأساسية للوقت والمكان",
    titleEn: "Prepositions of Time & Place (in / on / at)",
    summary: "تُستخدم حروف الجر الثلاثة (in, on, at) لتحديد الزمن والمكان وفق تدرج من الأوسع إلى الأدق:\n• في الوقت: «in» للشهور والسنوات والفصول وأجزاء اليوم (in May, in 2026, in the morning)؛ «on» للأيام والتواريخ (on Monday, on July 5th)؛ «at» للساعات الدقيقة و(at night, at noon).\n• في المكان: «in» داخل حيز مغلق أو مدينة/بلد (in Cairo, in the box)؛ «on» على سطح أو شارع أو وسيلة نقل كبيرة (on the table, on the bus)؛ «at» لنقطة محددة أو عنوان أو مكان نشاط (at home, at school, at the door).",
    formula: {
      affirmative: "Subject + Verb + ... + in (months/years/enclosed) / on (days/surfaces) / at (exact times/points)",
      negative: "Subject + Aux/Be + not + ... + in / on / at + Time / Place",
      question: "When / Where + Aux/Be + Subject + ...? · Aux/Be + Subject + in / on / at + Time / Place?"
    },
    tip: "احفظ هذه الاستثناءات الذهبية من البداية:\n• نقول «in the morning / in the afternoon / in the evening» مع (in)، لكن مع الليل نقول «at night»!\n• لا نضع (in / on / at) قبل كلمات مثل: today, tomorrow, yesterday, every day, this week, next Monday (نقول «See you on Monday» لكن «See you next Monday»).",
    examples: [
      {
        type: "+",
        en: "Our meeting starts at nine o'clock on Tuesday.",
        ar: "يبدأ اجتماعنا في الساعة التاسعة يوم الثلاثاء."
      },
      {
        type: "+",
        en: "My family lives in a quiet city near the sea.",
        ar: "تعيش عائلتي في مدينة هادئة قرب البحر."
      },
      {
        type: "-",
        en: "He does not study at night because he sleeps early.",
        ar: "هو لا يدرس في الليل لأنه ينام مبكراً."
      },
      {
        type: "-",
        en: "Your phone is not on the desk; check inside your bag.",
        ar: "هاتفك ليس على المكتب؛ تفقد داخل حقيبتك."
      },
      {
        type: "?",
        en: "Is the train arriving at the main station now?",
        ar: "هل يصل القطار إلى المحطة الرئيسية الآن؟"
      },
      {
        type: "?",
        en: "Does the new term start in September?",
        ar: "هل يبدأ الفصل الدراسي الجديد في سبتمبر؟"
      }
    ]
  },
  {
    id: "a1-can-ability-requests",
    level: "A1",
    order: 10,
    titleAr: "القدرة والطلب والإذن",
    titleEn: "Can / Can't for Ability & Requests",
    summary: "يُستخدم الفعل الناقص «can» للتعبير عن القدرة والمهارة في الحاضر (يستطيع)، كما يُستخدم لطلب المساعدة أو الاستئذان بأسلوب لطيف وشائع في الحياة اليومية.\nميزة «can» أنه ثابت الشكل لا يتغير مع أي فاعل (I, he, she, they كلها تأخذ can)، ويأتي بعده الفعل في صورته الأصلية المجردة (V1) دائماً.",
    formula: {
      affirmative: "Subject + can + V1 (base verb)",
      negative: "Subject + cannot / can't + V1 (base verb)",
      question: "Can + Subject + V1 (base verb)?"
    },
    tip: "تجنب هذين الخطأين الشائعين مع «can»:\n1) لا تضع «to» بعد «can» أبداً: نقول «I can swim» وليس «I can to swim».\n2) لا تضف (-s) للفعل ولا لـ «can» مع المفرد الغائب: نقول «He can drive» وليس «He cans drive» أو «He can drives».\n3) لاحظ أن النفي الكامل يُكتب كلمة واحدة متصلة «cannot» أو مختصراً «can't».",
    examples: [
      {
        type: "+",
        en: "I can read simple English stories without help.",
        ar: "أستطيع قراءة القصص الإنجليزية البسيطة دون مساعدة."
      },
      {
        type: "+",
        en: "Salma can cook traditional dishes very well.",
        ar: "تستطيع سلمى طهي الأطباق التقليدية ببراعة."
      },
      {
        type: "-",
        en: "We cannot hear the speaker from the back row.",
        ar: "لا نستطيع سماع المتحدث من الصف الخلفي."
      },
      {
        type: "-",
        en: "You can't park your car in front of this exit.",
        ar: "لا يمكنك ركن سيارتك أمام هذا المخرج."
      },
      {
        type: "?",
        en: "Can you spell your last name slowly, please?",
        ar: "هل يمكنك تهجئة اسم عائلتك ببطء، من فضلك؟"
      },
      {
        type: "?",
        en: "Can I borrow your dictionary for five minutes?",
        ar: "هل يمكنني استعارة قاموسك لمدة خمس دقائق؟"
      }
    ]
  },
  {
    id: "a1-imperatives",
    level: "A1",
    order: 11,
    titleAr: "صيغة الأمر والتعليمات",
    titleEn: "Imperatives: Instructions & Warnings",
    summary: "نستخدم صيغة الأمر لإعطاء التعليمات، والاتجاهات، والنصائح المباشرة، والتحذيرات، والطلبات.\nتتكون جملة الأمر ببساطة من الفعل في صورته الأصلية (V1) في بداية الجملة دون كتابة الفاعل (you)، وللتحذير أو النهي نضع «Do not / Don't» قبل الفعل. ولجعل الأمر أكثر تهذيباً نضيف كلمة «please» في البداية أو النهاية.",
    formula: {
      affirmative: "Base Verb (V1) + Object / Rest [+ , please]",
      negative: "Do not (Don't) + Base Verb (V1) + Object / Rest",
      question: "Polite Alternative: Can / Could you + V1 ..., please?"
    },
    tip: "تذكّر ثلاثة أمور مهمة في صيغة الأمر:\n1) نستخدم «Don't» للنهي وليس «No»؛ فنقول «Don't touch the wire!» وليس «No touch!».\n2) مع فعل الكينونة في الأمر نستخدم المصدر «Be / Don't be» (Be careful! / Don't be late!).\n3) عند اقتراح فعل مشترك يتضمن المتكلم، نستخدم «Let's + V1» (Let's start the lesson!).",
    examples: [
      {
        type: "+",
        en: "Open your book to page twelve and read the first line.",
        ar: "افتح كتابك على الصفحة الثانية عشرة واقرأ السطر الأول."
      },
      {
        type: "+",
        en: "Turn left at the traffic light and walk straight ahead.",
        ar: "اتجه يساراً عند إشارة المرور وامشِ للأمام مباشرة."
      },
      {
        type: "-",
        en: "Don't touch the hot pan on the stove.",
        ar: "لا تلمس المقلاة الساخنة على الموقد."
      },
      {
        type: "-",
        en: "Do not forget your keys on the table.",
        ar: "لا تنسَ مفاتيحك على الطاولة."
      },
      {
        type: "+",
        en: "Please write your name on this paper.",
        ar: "من فضلك اكتب اسمك على هذه الورقة."
      },
      {
        type: "?",
        en: "Could you close the window, please? It is cold.",
        ar: "هل يمكنك إغلاق النافذة، من فضلك؟ الجو بارد."
      }
    ]
  },
  {
    id: "a1-present-continuous",
    level: "A1",
    order: 12,
    titleAr: "المضارع المستمر الأساسي",
    titleEn: "Present Continuous: Actions Happening Now",
    summary: "يُستخدم المضارع المستمر للتعبير عن فعل يحدث الآن في لحظة الكلام (مع دلالات مثل now, right now, at the moment, Look!, Listen!)، أو لوصف موقف مؤقت يحدث هذه الأيام.\nيتكون من فعل الكينونة المناسب للفاعل (am / is / are) متبوعاً بالفعل الرئيسي مضافاً إليه (-ing).",
    formula: {
      affirmative: "Subject + am / is / are + Verb-ing",
      negative: "Subject + am / is / are + not + Verb-ing",
      question: "Am / Is / Are + Subject + Verb-ing?"
    },
    tip: "انتبه لإملاء (-ing) وقيود الاستخدام:\n1) إذا انتهى الفعل بـ (e) صامتة نحذفها قبل (-ing): write → writing، make → making.\n2) إذا انتهى الفعل القصير بساكن مسبوق بمتحرك واحد نضاعف الساكن الأخير: sit → sitting، run → running.\n3) أفعال الحالة والشعور والإدراك (مثل: know, like, want, need, understand) لا تُستخدم عادةً في المضارع المستمر؛ فنقول «I understand now» وليس «I am understanding».",
    examples: [
      {
        type: "+",
        en: "I am writing a short message to my teacher right now.",
        ar: "أنا أكتب رسالة قصيرة إلى معلمي الآن."
      },
      {
        type: "+",
        en: "Look! It is raining heavily outside.",
        ar: "انظر! إنها تمطر بغزارة في الخارج."
      },
      {
        type: "-",
        en: "He is not watching the match; he is studying.",
        ar: "هو لا يشاهد المباراة؛ بل هو يدرس."
      },
      {
        type: "-",
        en: "We are not working in the office today.",
        ar: "نحن لا نعمل في المكتب اليوم."
      },
      {
        type: "?",
        en: "Are you listening to the audio lesson at the moment?",
        ar: "هل تستمع إلى الدرس الصوتي في هذه اللحظة؟"
      },
      {
        type: "?",
        en: "What is Sami cooking in the kitchen?",
        ar: "ماذا يطبخ سامي في المطبخ؟"
      }
    ]
  },
  {
    id: "a2-past-simple",
    level: "A2",
    order: 1,
    titleAr: "الماضي البسيط (الأفعال المنتظمة والشاذة)",
    titleEn: "Past Simple: Regular & Irregular Verbs",
    summary: "يُستخدم الماضي البسيط للحديث عن أحداث بدأت وانتهت في وقت محدد في الماضي (مثل yesterday, last week, two days ago, in 2022). نضيف (-ed) إلى نهاية الأفعال المنتظمة مثل (work → worked)، أمّا الأفعال الشاذة فتتغير صيغتها في الإثبات مثل (go → went, see → saw, buy → bought).\nأمّا في النفي والسؤال فنستخدم الفعل المساعد (did) مع إعادة الفعل الرئيسي إلى مصدره الأول دون أي إضافة، ومع فعل الكينونة في الماضي نستخدم (was / were) دون (did).",
    formula: {
      affirmative: "Subject + V2 (Verb-ed / Irregular) · Subject + was / were ...",
      negative: "Subject + did not (didn't) + Base Verb (V1) · Subject + wasn't / weren't ...",
      question: "Did + Subject + Base Verb (V1)? · Was / Were + Subject ...?"
    },
    tip: "انتبه لثلاثة أخطاء شائعة في الماضي البسيط:\n1) بعد «did / didn't» يعود الفعل دائماً إلى صورته الأساسية؛ فنقول «Did you go?» و«I didn't see him»، وليس «Did you went?».\n2) إذا انتهى الفعل المنتظم بحرف (y) بعد ساكن يتحول إلى (-ied) مثل (study → studied)، وإذا انتهى بمقطع قصير (ساكن-متحرك-ساكن) نضاعف الساكن الأخير مثل (stop → stopped).\n3) تذكّر أن «was» مع المفرد و(I)، و«were» مع الجمع و(you)، ولا تُستخدم معهما «did» أبداً.",
    examples: [
      {
        type: "+",
        en: "We visited our grandparents in the village last weekend.",
        ar: "زرنا أجدادنا في القرية في عطلة نهاية الأسبوع الماضية."
      },
      {
        type: "+",
        en: "Tariq bought a new laptop two days ago.",
        ar: "اشترى طارق حاسوباً محمولاً جديداً قبل يومين."
      },
      {
        type: "-",
        en: "I did not watch the film yesterday because I was tired.",
        ar: "لم أشاهد الفيلم أمس لأنني كنت متعباً."
      },
      {
        type: "-",
        en: "They were not at the office this morning.",
        ar: "لم يكونوا في المكتب هذا الصباح."
      },
      {
        type: "?",
        en: "Did you finish the reading homework before dinner?",
        ar: "هل أنهيت واجب القراءة قبل العشاء؟"
      },
      {
        type: "?",
        en: "Where did Sara find her lost wallet?",
        ar: "أين وجدت سارة محفظتها المفقودة؟"
      }
    ]
  },
  {
    id: "a2-present-cont-vs-simple",
    level: "A2",
    order: 2,
    titleAr: "المضارع المستمر مقابل المضارع البسيط",
    titleEn: "Present Continuous vs. Present Simple",
    summary: "يفرق الإنجليزيون بدقة بين الحدث المتكرر والحدث الجاري الآن: نستخدم المضارع البسيط للعادات اليومية والحقائق الدائمة والمواعيد الثابتة (مع دلالات مثل every day, usually, always). بينما نستخدم المضارع المستمر للأفعال التي تقع في لحظة الكلام أو المواقف المؤقتة هذه الأيام (مع دلالات مثل now, today, this week, at the moment).\nأما أفعال الحالة والشعور والتفكير والملكية (مثل know, like, want, need, believe, belong) فتأتي غالباً في المضارع البسيط ولا تقبل الاستمرار.",
    formula: {
      affirmative: "Routine/Fact: S + V1(-s) · Now/Temporary: S + am/is/are + V-ing",
      negative: "Routine/Fact: S + don't/doesn't + V1 · Now/Temporary: S + am/is/are + not + V-ing",
      question: "Routine/Fact: Do/Does + S + V1? · Now/Temporary: Am/Is/Are + S + V-ing?"
    },
    tip: "لا تعتمد على معنى الكلمة العربية «الآن» مع أفعال الحالة، بل انتبه لنوع الفعل:\n• نقول «I need help right now» وليس «I am needing».\n• وبعض الأفعال يتغير معناها حسب الزمن؛ فـ «have» للملكية تأتي بسيطة (I have a car)، لكنها تأتي مستمرة إذا عنت نشاطاً مؤقتاً مثل تناول الطعام (We are having lunch now).",
    examples: [
      {
        type: "+",
        en: "Omar usually drives to work, but today he is taking the bus.",
        ar: "يقود عمر عادةً إلى العمل، لكنه اليوم يستقل الحافلة."
      },
      {
        type: "+",
        en: "Water boils at one hundred degrees Celsius.",
        ar: "يغلي الماء عند مئة درجة مئوية."
      },
      {
        type: "-",
        en: "She does not drink coffee in the evening.",
        ar: "هي لا تشرب القهوة في المساء."
      },
      {
        type: "-",
        en: "Please be quiet; the baby is sleeping and needs rest.",
        ar: "من فضلك التزم الهدوء؛ الرضيع نائم ويحتاج إلى الراحة."
      },
      {
        type: "?",
        en: "What time do you normally start your classes?",
        ar: "في أي وقت تبدأ دروسك عادةً؟"
      },
      {
        type: "?",
        en: "Are you staying with your uncle this month?",
        ar: "هل تقيم مع عمك هذا الشهر؟"
      }
    ]
  },
  {
    id: "a2-past-continuous",
    level: "A2",
    order: 3,
    titleAr: "الماضي المستمر",
    titleEn: "Past Continuous: Actions in Progress in the Past",
    summary: "يُستخدم الماضي المستمر لوصف فعل كان قيد الاستمرار والحدوث في لحظة محددة في الماضي (مثلاً: الساعة السابعة مساءً أمس)، أو لوصف الخلفية والأجواء في بداية قصة.\nيتكون من فعل الكينونة في الماضي (was مع المفرد وI، وwere مع الجمع وyou) متبوعاً بالفعل مضافاً إليه (-ing).",
    formula: {
      affirmative: "I / He / She / It + was + V-ing · You / We / They + were + V-ing",
      negative: "Subject + was not (wasn't) / were not (weren't) + V-ing",
      question: "Was / Were + Subject + V-ing?"
    },
    tip: "فرّق بين ذكر الحدث كله في الماضي وبين التركيز على استمراره في نقطة زمنية معينة:\n• «I watched a match yesterday» تذكر أن الحدث انتهى أمس.\n• «At 8 p.m. yesterday, I was watching a match» تصف أنك كنت في منتصف المشاهدة عند الساعة الثامنة تحديداً.\nوتذكّر أن أفعال الحالة مثل (know, want, love) لا تأتي في الماضي المستمر.",
    examples: [
      {
        type: "+",
        en: "At eight o'clock last night, we were having dinner together.",
        ar: "في الساعة الثامنة مساء أمس، كنا نتناول العشاء معاً."
      },
      {
        type: "+",
        en: "The sun was shining and birds were singing in the park.",
        ar: "كانت الشمس مشرقة والطيور تغرد في الحديقة."
      },
      {
        type: "-",
        en: "He was not listening during the morning meeting.",
        ar: "لم يكن يستمع أثناء الاجتماع الصباحي."
      },
      {
        type: "-",
        en: "They were not driving fast because of the heavy fog.",
        ar: "لم يكونوا يقودون بسرعة بسبب الضباب الكثيف."
      },
      {
        type: "?",
        en: "What were you doing at ten o'clock yesterday morning?",
        ar: "ماذا كنت تفعل في الساعة العاشرة صباح أمس؟"
      },
      {
        type: "?",
        en: "Was Layla studying in the library all afternoon?",
        ar: "هل كانت ليلى تدرس في المكتبة طوال فترة ما بعد الظهر؟"
      }
    ]
  },
  {
    id: "a2-past-simple-vs-cont",
    level: "A2",
    order: 4,
    titleAr: "الماضي البسيط مقابل الماضي المستمر",
    titleEn: "Past Simple vs. Past Continuous",
    summary: "نجمع كثيراً بين الزمنين في جملة واحدة عندما يكون هناك فعل طويل مستمر في الماضي (ماضٍ مستمر)، ثم يقع حدث قصير مفاجئ يقطعه أو يتداخل معه (ماضٍ بسيط).\nكما نستخدم الماضي المستمر مع الماضي المستمر إذا كان هناك حدثان طويلان يسيران معاً في الوقت نفسه دون أن يقطع أحدهما الآخر.",
    formula: {
      affirmative: "While / As + S + was/were + V-ing, S + V2 · S + was/were + V-ing + when + S + V2",
      negative: "S + wasn't/weren't + V-ing + when + S + V2 · While + S + was/were + V-ing, S + didn't + V1",
      question: "What were you doing when + S + V2? · Did + S + V1 + while + S + was/were + V-ing?"
    },
    tip: "انتبه لأداتي الربط الأساسيتين:\n• تأتي «while» أو «as» غالباً قبل الحدث الطويل المستمر (While I was walking...).\n• وتأتي «when» غالباً قبل الحدث القصير المفاجئ الذي قطع الحدث الأول (...when it started to rain).\nأما إذا وقعت سلسلة أحداث متتابعة الواحد تلو الآخر، فنستخدم الماضي البسيط للجميع (I opened the door, turned on the light, and sat down).",
    examples: [
      {
        type: "+",
        en: "I was cooking dinner when my friend called me.",
        ar: "كنت أطبخ العشاء عندما اتصل بي صديقي."
      },
      {
        type: "+",
        en: "While she was walking to the station, she met her neighbor.",
        ar: "بينما كانت تمشي إلى المحطة، التقت بجارها."
      },
      {
        type: "-",
        en: "He did not hear the doorbell because he was taking a shower.",
        ar: "لم يسمع جرس الباب لأنه كان يستحم."
      },
      {
        type: "-",
        en: "We were not looking at the road when the cat crossed.",
        ar: "لم نكن ننظر إلى الطريق عندما عبرت القطة."
      },
      {
        type: "?",
        en: "Where were you sitting when the lights went out?",
        ar: "أين كنت تجلس عندما انطفأت الأنوار؟"
      },
      {
        type: "?",
        en: "Did it start snowing while they were driving up the mountain?",
        ar: "هل بدأ الثلج بالتساقط بينما كانوا يقودون صعوداً إلى الجبل؟"
      }
    ]
  },
  {
    id: "a2-future-forms",
    level: "A2",
    order: 5,
    titleAr: "التعبير عن المستقبل",
    titleEn: "Future Forms: going to, will & Present Continuous for Future",
    summary: "تُستخدم ثلاث صيغ رئيسية للتعبير عن المستقبل في الإنجليزية بحسب الموقف:\n1) نستخدم «be going to + V1» للخطط والنوايا المقررة مسبقاً، وللتوقع المبني على دليل واضح نراه الآن (مثل غيوم سوداء في السماء).\n2) نستخدم «will + V1» للقرارات السريعة التي تُتخذ لحظة الكلام، والوعود والعروض، والتوقعات العامة المبنية على الرأي.\n3) نستخدم المضارع المستمر (am/is/are + V-ing) للمواعيد الشخصية المرتبة مسبقاً مع تحديد الوقت أو المكان أو حجز التذاكر.",
    formula: {
      affirmative: "S + am/is/are + going to + V1 · S + will ('ll) + V1 · S + am/is/are + V-ing (arranged)",
      negative: "S + am/is/are + not going to + V1 · S + will not (won't) + V1 · S + am/is/are + not + V-ing",
      question: "Am/Is/Are + S + going to + V1? · Will + S + V1? · Am/Is/Are + S + V-ing?"
    },
    tip: "انتبه للفرق بين القرار اللحظي والخطة المسبقة:\n• إذا رنّ الهاتف الآن وقلت «I'll answer it» فهذا قرار لحظي نستخدم له «will».\n• إذا قررت منذ أمس أن تسافر الشهر القادم فتقول «I am going to travel» (نية وخطة).\n• وإذا اشتريت التذكرة وحددت الموعد فتقول «I am flying on Friday morning» (ترتيب مؤكد). وتذكّر أن «will» يُختصر في النفي إلى «won't» وليس «willn't».",
    examples: [
      {
        type: "+",
        en: "Look at those dark clouds; it is going to rain soon.",
        ar: "انظر إلى تلك الغيوم الداكنة؛ ستمطر قريباً."
      },
      {
        type: "+",
        en: "Wait a moment, I will help you carry those heavy bags.",
        ar: "انتظر لحظة، سأساعدك في حمل تلك الحقائب الثقيلة."
      },
      {
        type: "-",
        en: "We are not going to buy a new sofa this year.",
        ar: "لن نشتري أريكة جديدة هذا العام."
      },
      {
        type: "-",
        en: "Don't worry, I won't tell anyone your secret.",
        ar: "لا تقلق، لن أخبر أحداً بسرك."
      },
      {
        type: "?",
        en: "Are you meeting your dentist tomorrow at four o'clock?",
        ar: "هل ستقابل طبيب أسنانك غداً في الساعة الرابعة؟"
      },
      {
        type: "?",
        en: "Will the train arrive on time despite the wind?",
        ar: "هل سيصل القطار في موعده رغم الرياح؟"
      }
    ]
  },
  {
    id: "a2-comparatives-superlatives",
    level: "A2",
    order: 6,
    titleAr: "المقارنة والتفضيل",
    titleEn: "Comparatives & Superlatives",
    summary: "نستخدم صيغة المقارنة للمقارنة بين طرفين: نضيف (-er) للصفات القصيرة (مقطع واحد) مثل (tall → taller than)، ونستخدم (more / less + الصفة + than) للصفات الطويلة ذات المقطعين أو أكثر مثل (more expensive than).\nأما صيغة التفضيل فتُستخدم لتفضيل فرد أو شيء واحد على مجموعة كاملة: نضع (the) قبل الصفة القصيرة مع (-est) مثل (the tallest)، أو (the most / the least) قبل الصفة الطويلة مثل (the most interesting).",
    formula: {
      affirmative: "Comp: A + is + Adj-er / more Adj + than + B · Sup: A + is + the + Adj-est / most Adj",
      negative: "A + is not + Adj-er / more Adj + than + B · A + is not + the + Adj-est / most Adj",
      question: "Is + A + Adj-er / more Adj + than + B? · Which is + the + Adj-est / most Adj?"
    },
    tip: "تنبّه للصفات الشاذة وقواعد الإملاء المهمة:\n1) صفات شاذة لا تقبل (-er/-est) ولا (more/most): good → better → the best، وbad → worse → the worst، وfar → farther/further → the farthest/furthest.\n2) الصفات المنتهية بـ (-y) مثل (happy, easy) تتحول فيها (y) إلى (i) فتصبح (happier / the happiest).\n3) لا تجمع أبداً بين (more) و(-er) في صفة واحدة؛ فلا تقل «more bigger» بل «bigger» فقط.",
    examples: [
      {
        type: "+",
        en: "Today is warmer than yesterday, so we can walk outside.",
        ar: "اليوم أدفأ من الأمس، لذا يمكننا المشي في الخارج."
      },
      {
        type: "+",
        en: "This museum is the most interesting place in the old city.",
        ar: "هذا المتحف هو أكثر مكان مثير للاهتمام في المدينة القديمة."
      },
      {
        type: "-",
        en: "The blue shirt is not more expensive than the white one.",
        ar: "القميص الأزرق ليس أغلى من القميص الأبيض."
      },
      {
        type: "-",
        en: "That math test was not the hardest exam of the term.",
        ar: "لم يكن اختبار الرياضيات ذاك أصعب امتحان في الفصل الدراسي."
      },
      {
        type: "?",
        en: "Is your new apartment quieter than your old house?",
        ar: "هل شقتك الجديدة أهدأ من منزلك القديم؟"
      },
      {
        type: "?",
        en: "Which month has the coldest weather in your country?",
        ar: "أي شهر يكون فيه الطقس الأبرد في بلدك؟"
      }
    ]
  },
  {
    id: "a2-adverbs-as-as",
    level: "A2",
    order: 7,
    titleAr: "الظروف وأساليب المقارنة",
    titleEn: "Adverbs of Manner & as...as Comparisons",
    summary: "الظروف تصف كيفية حدوث الفعل (كيف تم الشيء؟) وتُصاغ غالباً بإضافة (-ly) إلى الصفة، مثل (slow → slowly, careful → carefully). بينما تأتي الصفة لوصف الاسم أو بعد أفعال الربط مثل (be, look, feel).\nوللمقارنة بالتساوي بين طرفين نستخدم (as + صفة أو ظرف مجرّدة + as)، وفي النفي نستخدم (not as ... as) لنقول إن الطرف الأول أقل من الثاني في هذه الصفة.",
    formula: {
      affirmative: "Subject + Verb + Adverb (-ly) · A + Verb + as + Adj / Adv + as + B",
      negative: "Subject + Aux + not + Verb + Adverb · A + is/does not ... + as + Adj / Adv + as + B",
      question: "How + Aux + Subject + Verb? · Is/Does + A + ... + as + Adj / Adv + as + B?"
    },
    tip: "انتبه للظروف الشاذة التي لا تأخذ (-ly):\n• الصفة «good» ظرفها «well» (She is a good singer → She sings well).\n• الكلمات «fast, hard, late, early» تبقى كما هي صفةً وظرفاً؛ فنقول «He runs fast» وليس «fastly».\n• «hardly» لا تعني «بجد»، بل تعني «بالكاد / نادراً جداً»؛ فانتبه للفرق بين «He works hard» و«He hardly works».\n• بين كلمتي «as ... as» نضع الصفة أو الظرف في صورته الأساسية دون (-er) أو (more).",
    examples: [
      {
        type: "+",
        en: "The teacher explained the new lesson clearly and patiently.",
        ar: "شرح المعلم الدرس الجديد بوضوح وصبر."
      },
      {
        type: "+",
        en: "My sister speaks English as fluently as her coach.",
        ar: "تتحدث أختي الإنجليزية بطلاقة مثل مدربتها تماماً."
      },
      {
        type: "-",
        en: "This small car is not as fast as the train.",
        ar: "هذه السيارة الصغيرة ليست سريعة بقدر القطار."
      },
      {
        type: "-",
        en: "Please do not drive carelessly in narrow streets.",
        ar: "من فضلك لا تقد بإهمال في الشوارع الضيقة."
      },
      {
        type: "?",
        en: "Did the team play well in the second half?",
        ar: "هل لعب الفريق جيداً في الشوط الثاني؟"
      },
      {
        type: "?",
        en: "Is the hotel room as comfortable as the photos online?",
        ar: "هل غرفة الفندق مريحة بقدر الصور على الإنترنت؟"
      }
    ]
  },
  {
    id: "a2-quantifiers",
    level: "A2",
    order: 8,
    titleAr: "الكميات والمحددات",
    titleEn: "Quantifiers: much, many, a lot of, a few, a little",
    summary: "تُستخدم محددات الكمية لبيان مقدار الأسماء دون ذكر رقم دقيق، ويعتمد اختيار المحدد الصحيح على نوع الاسم (معدود جمع أم غير معدود) وعلى نوع الجملة:\n• «many» و«a few» للجمع المعدود فقط (many books, a few minutes).\n• «much» و«a little» لغير المعدود فقط (much time, a little milk).\n• «a lot of / lots of» تصلح للمعدود وغير المعدود معاً، وتكثر في الجمل المثبتة.",
    formula: {
      affirmative: "a lot of / lots of + Plural / Uncountable · a few + Plural · a little + Uncountable",
      negative: "not + many + Plural · not + much + Uncountable",
      question: "How many + Plural? · How much + Uncountable? · Are/Is there many/much ...?"
    },
    tip: "انتبه لثلاثة فروق مهمة جداً في الكميات:\n1) وجود حرف (a) في «a few / a little» يعطي معنى إيجابياً (قليل ولكنه يكفي)، بينما حذفها «few / little» يعطي معنى سلبياً (قليل جداً ولا يكفي).\n2) في الإنجليزية اليومية نفضّل استخدام «a lot of» في الإثبات بدلاً من «much»، فنقول «I have a lot of work» بدلاً من «I have much work».\n3) «How much?» تُستخدم أيضاً للسؤال عن السعر (How much is this bag?).",
    examples: [
      {
        type: "+",
        en: "We have a lot of fresh fruit and a little honey in the fridge.",
        ar: "لدينا الكثير من الفاكهة الطازجة وقليل من العسل في الثلاجة."
      },
      {
        type: "+",
        en: "Only a few students missed the morning bus today.",
        ar: "عدد قليل فقط من الطلاب فاتتهم الحافلة الصباحية اليوم."
      },
      {
        type: "-",
        en: "There is not much traffic on the bridge at night.",
        ar: "لا توجد حركة مرور كثيرة على الجسر ليلاً."
      },
      {
        type: "-",
        en: "She does not have many free hours during exam week.",
        ar: "ليس لديها ساعات فراغ كثيرة خلال أسبوع الاختبارات."
      },
      {
        type: "?",
        en: "How many pages did you read from the novel today?",
        ar: "كم صفحة قرأت من الرواية اليوم؟"
      },
      {
        type: "?",
        en: "How much water should we take for the mountain trip?",
        ar: "كمية الماء التي ينبغي أن نأخذها لرحلة الجبل؟"
      }
    ]
  },
  {
    id: "a2-modals-obligation",
    level: "A2",
    order: 9,
    titleAr: "أفعال النصيحة والضرورة والإلزام",
    titleEn: "Modals: should, must, have to, don't have to",
    summary: "نستخدم أفعالاً ناقصة للتعبير عن النصيحة والواجب والضرورة، ويأتي بعدها الفعل دائماً في مصدره الأساسي (V1) دون (to) بعد (should / must):\n• «should / shouldn't»: لإعطاء نصيحة أو رأي في ما هو الأفضل.\n• «must»: لإلزام قوي أو قاعدة صارمة أو شعور داخلي بالواجب، ونفيها «mustn't» يعني المنع والتحريم التام.\n• «have to / has to»: لضرورة تفرضها القوانين أو الظروف الخارجية، ونفيها «don't / doesn't have to» يعني عدم وجود ضرورة (الأمر اختياري).",
    formula: {
      affirmative: "S + should / must + V1 · S + have to / has to + V1",
      negative: "S + shouldn't / mustn't + V1 · S + don't / doesn't have to + V1",
      question: "Should + S + V1? · Do / Does + S + have to + V1?"
    },
    tip: "انتبه للفرق الجوهري بين «mustn't» و«don't have to»؛ فهما عكس بعضهما في المعنى تقريباً:\n• «You mustn't park here» = ممنوع أن تركن هنا (مخالفة).\n• «You don't have to come early» = ليس لزاماً عليك أن تأتي مبكراً (الأمر اختياري إن شئت).\nكما أن «have to» تتغير في الماضي إلى «had to» وفي السؤال بـ «Do / Does / Did»، بينما لا نضيف (-s) أبداً لـ «must» أو «should».",
    examples: [
      {
        type: "+",
        en: "You should sleep early tonight before your morning flight.",
        ar: "ينبغي أن تنام مبكراً الليلة قبل رحلتك الصباحية."
      },
      {
        type: "+",
        en: "Every driver has to wear a seat belt in this city.",
        ar: "يجب على كل سائق ارتداء حزام الأمان في هذه المدينة."
      },
      {
        type: "-",
        en: "Visitors must not take photos inside the hospital.",
        ar: "يُمنع على الزوار التقاط الصور داخل المستشفى."
      },
      {
        type: "-",
        en: "We do not have to pay for parking on Fridays.",
        ar: "ليس علينا الدفع مقابل موقف السيارات أيام الجمعة."
      },
      {
        type: "?",
        en: "Should I bring an umbrella with me this afternoon?",
        ar: "هل ينبغي أن أحضر مظلة معي بعد ظهر اليوم؟"
      },
      {
        type: "?",
        en: "Does Nadia have to work this Saturday?",
        ar: "هل يتعين على نادية العمل يوم السبت هذا؟"
      }
    ]
  },
  {
    id: "a2-prepositions-expanded",
    level: "A2",
    order: 10,
    titleAr: "حروف الجر للمكان والحركة والوقت الموسّع",
    titleEn: "Prepositions of Place, Movement & Time",
    summary: "إلى جانب (in, on, at)، يوسّع مستوى A2 استخدام حروف الجر لتحديد الحركة والاتجاه والعلاقات الزمنية بدقة:\n• للحركة والاتجاه: «to» (نحو)، «into» (إلى داخل)، «out of» (إلى خارج)، «across» (عبر السطح من جهة لأخرى)، «through» (من خلال/عبر نفق أو غابة)، «past» (ماراً بـ)، «along» (على طول).\n• للوقت الممتد والمحدد: «for» (لمدة زمنية مثل for two hours)، «during» (أثناء حدث مثل during the flight)، «until / till» (حتى نقطة انتهاء)، «before / after» (قبل / بعد).",
    formula: {
      affirmative: "Movement: Verb + into / out of / across / through / along + Place · Time: for / during / until + Time",
      negative: "S + Aux + not + Verb + into / across / through ... · not + until + Time",
      question: "Where / Which way + Aux + S + Verb? · How long / Until when + Aux + S + Verb?"
    },
    tip: "انتبه لاثنين من أكثر الأخطاء شيوعاً:\n1) فرّق بين «in» (وجود ثابت داخل مكان: He is in the room) و«into» (حركة دخول من الخارج إلى الداخل: He walked into the room).\n2) فرّق بين «for» و«during»: تأتي «for» قبل مدة تُحسب بالأرقام والوحدات (for three days, for an hour)، بينما تأتي «during» قبل اسم الحدث أو الفترة (during the meeting, during summer) ولا نستخدم «during» قبل الأرقام.",
    examples: [
      {
        type: "+",
        en: "She walked into the bakery and bought some warm bread.",
        ar: "دخلت إلى المخبز واشترت بعض الخبز الدافئ."
      },
      {
        type: "+",
        en: "The train goes through a long tunnel and across the river.",
        ar: "يمر القطار عبر نفق طويل ويعبر النهر."
      },
      {
        type: "-",
        en: "Please do not use your phone during the exam.",
        ar: "من فضلك لا تستخدم هاتفك أثناء الاختبار."
      },
      {
        type: "-",
        en: "The shop does not open until nine o'clock on Sundays.",
        ar: "لا يفتح المتجر حتى الساعة التاسعة أيام الأحد."
      },
      {
        type: "?",
        en: "Did you wait for the bus for twenty minutes?",
        ar: "هل انتظرت الحافلة لمدة عشرين دقيقة؟"
      },
      {
        type: "?",
        en: "Can we walk along the beach past the lighthouse?",
        ar: "هل يمكننا المشي على طول الشاطئ مروراً بالمنارة؟"
      }
    ]
  },
  {
    id: "a2-pronouns-reflexive",
    level: "A2",
    order: 11,
    titleAr: "ضمائر المفعول وضمائر الملكية والضمائر الانعكاسية",
    titleEn: "Object Pronouns, Possessive Pronouns & Reflexives",
    summary: "يجمع هذا الدرس ثلاثة أنواع مهمة من الضمائر بدلاً من تكرار الأسماء:\n1) ضمائر المفعول (me, you, him, her, it, us, them): تأتي بعد الفعل أو حرف الجر لتدل على من وقع عليه الفعل (Call me later).\n2) ضمائر الملكية المستقلة (mine, yours, his, hers, ours, theirs): تحل محل (صفة الملكية + الاسم) وتأتي غالباً في نهاية الجملة دون اسم بعدها (This bag is mine).\n3) الضمائر الانعكاسية (myself, yourself, himself, herself, itself, ourselves, yourselves, themselves): تُستخدم عندما يكون الفاعل والمفعول به الشخص نفسه، أو للتأكيد بمعنى «بنفسي / بمفرده» (by myself).",
    formula: {
      affirmative: "S + Verb + Object Pronoun · Noun + is/are + Possessive Pronoun · S + Verb + Reflexive Pronoun",
      negative: "S + Aux + not + Verb + Object / Reflexive Pronoun · It is not + Possessive Pronoun",
      question: "Aux + S + Verb + Object / Reflexive Pronoun? · Is this + Possessive Pronoun?"
    },
    tip: "احذر الخلط في ثلاث مواضع دقيقة:\n• صفات الملكية (my, your, her, our, their) يتبعها اسم دائماً (my key)، بينما ضمائر الملكية (mine, yours, hers, ours, theirs) تأتي وحدها بلا اسم بعدها (It is mine).\n• فرّق بين «themselves» (كل شخص فعلها لنفسه، أو بأنفسهم) و«each other» (تبادل الفعل بين طرفين، مثل: They helped each other = ساعد بعضهم بعضاً).\n• تذكّر وجود صيغتين للمخاطب الانعكاسي: «yourself» للمفرد و«yourselves» للجمع.",
    examples: [
      {
        type: "+",
        en: "Please send me the address when you arrive.",
        ar: "من فضلك أرسل لي العنوان عندما تصل."
      },
      {
        type: "+",
        en: "That green jacket is hers, and the black one is mine.",
        ar: "تلك السترة الخضراء لها، والسوداء لي."
      },
      {
        type: "-",
        en: "He did not hurt himself when he fell off the bike.",
        ar: "لم يؤذِ نفسه عندما سقط عن الدراجة."
      },
      {
        type: "-",
        en: "We cannot finish this heavy project by ourselves.",
        ar: "لا يمكننا إنهاء هذا المشروع الثقيل بمفردنا."
      },
      {
        type: "?",
        en: "Did you teach yourself how to cook Italian pasta?",
        ar: "هل علّمت نفسك كيفية طهي المعكرونة الإيطالية؟"
      },
      {
        type: "?",
        en: "Are these notebooks yours or theirs?",
        ar: "هل هذه الدفاتر لك أم لهم؟"
      }
    ]
  },
  {
    id: "a2-conditionals-0-1",
    level: "A2",
    order: 12,
    titleAr: "الجمل الشرطية الصفرية والأولى",
    titleEn: "Zero & First Conditionals",
    summary: "تتكون جملة الشرط من جزأين: جملة الشرط (تبدأ بـ if أو when)، وجملة النتيجة:\n1) الشرطية الصفرية (Zero Conditional): تُستخدم للحقائق العلمية والقوانين الطبيعية والعادات الثابتة التي تتحقق دائماً كلما تحقق الشرط؛ ويكون الفعلان فيها في المضارع البسيط.\n2) الشرطية الأولى (First Conditional): تُستخدم لمواقف حقيقية ومحتملة الوقوع في المستقبل؛ نضع المضارع البسيط في جملة (if)، ونضع (will / won't / can / may + V1) في جملة النتيجة.",
    formula: {
      affirmative: "Zero: If + S + V1, S + V1 · First: If + S + V1, S + will ('ll) + V1",
      negative: "If + S + don't/doesn't + V1, S + V1 / won't + V1",
      question: "What happens if + S + V1? · Will + S + V1 + if + S + V1?"
    },
    tip: "انتبه لقاعدتين أساسيتين في الشرطية:\n1) لا نضع «will» أبداً داخل جملة «if» في الشرطية الأولى؛ فنقول «If it rains tomorrow, we will stay home» وليس «If it will rain».\n2) إذا بدأت الجملة بـ (If...) نضع فاصلة (,) بين الجزأين، أما إذا جاءت (if) في منتصف الجملة فنحذف الفاصلة (We will stay home if it rains).",
    examples: [
      {
        type: "+",
        en: "If you heat ice, it melts quickly into water.",
        ar: "إذا سخّنت الجليد، فإنه يذوب سريعاً إلى ماء."
      },
      {
        type: "+",
        en: "If I finish work early today, I will visit my cousin.",
        ar: "إذا أنهيت العمل مبكراً اليوم، فسأزور ابن عمي."
      },
      {
        type: "-",
        en: "Plants do not grow well if they do not get enough sunlight.",
        ar: "لا تنمو النباتات جيداً إذا لم تحصل على ضوء شمس كافٍ."
      },
      {
        type: "-",
        en: "If we do not leave now, we will miss the last train.",
        ar: "إذا لم نغادر الآن، فسيفوتنا القطار الأخير."
      },
      {
        type: "?",
        en: "What will you do if the weather gets too cold?",
        ar: "ماذا ستفعل إذا أصبح الطقس بارداً جداً؟"
      },
      {
        type: "?",
        en: "Will you call me if your bus arrives early?",
        ar: "هل ستتصل بي إذا وصلت حافلتك مبكراً؟"
      }
    ]
  },
  {
    id: "b1-present-perfect-simple",
    level: "B1",
    order: 1,
    titleAr: "المضارع التام البسيط",
    titleEn: "Present Perfect Simple: have/has + V3",
    summary: "يربط المضارع التام البسيط بين الماضي والحاضر؛ فنستخدمه للتحدث عن تجارب حياتية دون تحديد وقتها، أو عن أفعال بدأت في الماضي وما زال أثرها أو نتيجتها ظاهراً في الحاضر، أو عن إنجازات حدثت في فترة زمنية لم تنتهِ بعد (مثل today, this week, this year).\nيتكون من (have) مع (I, you, we, they) أو (has) مع (he, she, it)، متبوعاً بالتصريف الثالث للفعل (V3).",
    formula: {
      affirmative: "Subject + have ('ve) / has ('s) + Past Participle (V3)",
      negative: "Subject + have not (haven't) / has not (hasn't) + V3",
      question: "Have / Has + Subject + V3?"
    },
    tip: "انتبه لثلاث نقاط أساسية عند استخدام التصريف الثالث (V3):\n1) لا تخلط بين التصريف الثاني (V2) والتصريف الثالث (V3) في الأفعال الشاذة، مثل: write → wrote → written، وbreak → broke → broken.\n2) فرّق بين «has gone to» (ذهب إلى مكان وما زال هناك ولم يعد بعد) و«has been to» (زار مكاناً في حياته وعاد منه).\n3) لا نذكر وقتاً محدداً منتهياً (مثل yesterday أو last year) مع المضارع التام.",
    examples: [
      {
        type: "+",
        en: "I have lost my house keys, so I cannot open the door.",
        ar: "لقد أضعت مفاتيح منزلي، لذا لا أستطيع فتح الباب."
      },
      {
        type: "+",
        en: "She has written three helpful articles this month.",
        ar: "لقد كتبت ثلاثة مقالات مفيدة هذا الشهر."
      },
      {
        type: "-",
        en: "We have not finished painting the living room yet.",
        ar: "لم ننتهِ من طلاء غرفة المعيشة بعد."
      },
      {
        type: "-",
        en: "Tariq has not visited that museum before.",
        ar: "لم يزر طارق ذلك المتحف من قبل."
      },
      {
        type: "?",
        en: "Have they arrived at the hotel safely?",
        ar: "هل وصلوا إلى الفندق بسلام؟"
      },
      {
        type: "?",
        en: "Has your brother read the message I sent him?",
        ar: "هل قرأ أخوك الرسالة التي أرسلتها له؟"
      }
    ]
  },
  {
    id: "b1-present-perfect-markers",
    level: "B1",
    order: 2,
    titleAr: "المضارع التام مع الكلمات الدالة",
    titleEn: "Present Perfect with for, since, ever, never, just, already, yet",
    summary: "تحدد هذه الكلمات الدالة معنى المضارع التام بدقة أكبر:\n• «just» (للتو) و«already» (بالفعل) تأتيان بين (have/has) والتصريف الثالث في الإثبات.\n• «yet» (بعد / حتى الآن) تأتي في نهاية الجملة المنفية والسؤال.\n• «ever» (في حياتك / من قبل) في السؤال، و«never» (أبداً) في النفي مع بقاء الفعل مثبتاً.\n• «for» تسبق مدة زمنية محسوبة (for five years)، بينما «since» تسبق نقطة البداية في الماضي (since 2020 / since Monday).",
    formula: {
      affirmative: "S + have/has + just / already / never + V3 · S + have/has + V3 + for / since ...",
      negative: "S + haven't/hasn't + V3 + ... + yet · S + have/has + never + V3",
      question: "Have/Has + S + ever + V3? · Have/Has + S + V3 + ... + yet? · How long have/has + S + V3?"
    },
    tip: "احذر الأخطاء الشائعة في موقع الكلمة ومعناها:\n• لا نستخدم «not» مع «never» في الجملة نفسها؛ فنقول «I have never tried sushi» وليس «I haven't never».\n• استخدم «for» للمقدار الزمني القابل للعد (for two weeks, for a long time)، واستخدم «since» لبداية الفترة (since last June, since I moved here).\n• «yet» لا تأتي في الإثبات العادي، بل في السؤال والنفي فقط في نهاية الجملة.",
    examples: [
      {
        type: "+",
        en: "I have just finished my morning coffee and I feel ready.",
        ar: "لقد أنهيت قهوتي الصباحية للتو وأشعر أنني مستعد."
      },
      {
        type: "+",
        en: "They have lived in this neighborhood since 2019.",
        ar: "إنهم يعيشون في هذا الحي منذ عام 2019."
      },
      {
        type: "-",
        en: "He has never driven a car in heavy snow.",
        ar: "هو لم يقد سيارة في ثلج كثيف أبداً."
      },
      {
        type: "-",
        en: "The package has not arrived yet, though we ordered it early.",
        ar: "لم يصل الطرد بعد، رغم أننا طلبناه مبكراً."
      },
      {
        type: "?",
        en: "Have you ever spoken English with a tourist?",
        ar: "هل سبق لك أن تحدثت الإنجليزية مع سائح؟"
      },
      {
        type: "?",
        en: "Has Nadia already booked the train tickets for tomorrow?",
        ar: "هل حجزت نادية تذاكر القطار لغدٍ بالفعل؟"
      }
    ]
  },
  {
    id: "b1-present-perfect-vs-past",
    level: "B1",
    order: 3,
    titleAr: "المضارع التام مقابل الماضي البسيط",
    titleEn: "Present Perfect vs. Past Simple",
    summary: "يعتمد الاختيار بين الزمنين على ما إذا كان الوقت منتهياً ومحدداً أم لا، وعلى استمرار الحدث أو ارتباطه بالحاضر:\n• نستخدم الماضي البسيط (V2) لحدث انتهى في وقت محدد ومعروف في الماضي (yesterday, two weeks ago, in 2018, when I was young)؛ وعند السؤال بـ «When...?».\n• نستخدم المضارع التام (have/has + V3) عندما يكون التركيز على التجربة أو النتيجة الآن دون تحديد وقت، أو عندما تمتد الفترة الزمنية حتى الحاضر.",
    formula: {
      affirmative: "Experience/Result: S + have/has + V3 · Specific Past: S + V2 + past time",
      negative: "S + haven't/hasn't + V3 · S + didn't + V1 + past time",
      question: "Have/Has + S + ever + V3? · When / Where + did + S + V1?"
    },
    tip: "انتبه لنمط المحادثة الطبيعي في الإنجليزية:\nكثيراً ما نبدأ السؤال أو الخبر بالمضارع التام للتجربة العامة، ثم ننتقل فوراً إلى الماضي البسيط عند ذكر التفاصيل (متى، أين، كيف): «Have you ever been to Jordan? — Yes, I visited Petra three years ago».\nكما أن كلمات مثل (ago, yesterday, last month) تفرض الماضي البسيط دائماً.",
    examples: [
      {
        type: "+",
        en: "I have visited Paris twice, and I went there last summer.",
        ar: "لقد زرت باريس مرتين، وقد ذهبت إليها الصيف الماضي."
      },
      {
        type: "+",
        en: "She worked at that company for four years before she moved.",
        ar: "عملت في تلك الشركة لمدة أربع سنوات قبل أن تنتقل."
      },
      {
        type: "-",
        en: "We have not seen our cousin since the graduation party.",
        ar: "لم نرَ ابن عمنا منذ حفل التخرج."
      },
      {
        type: "-",
        en: "He did not pass the driving test yesterday, so he will try again.",
        ar: "لم يجتز اختبار القيادة أمس، لذا سيحاول مجدداً."
      },
      {
        type: "?",
        en: "When did you start learning English at school?",
        ar: "متى بدأتَ تعلم الإنجليزية في المدرسة؟"
      },
      {
        type: "?",
        en: "How long have you known your best friend?",
        ar: "منذ متى وأنت تعرف أعز أصدقائك؟"
      }
    ]
  },
  {
    id: "b1-present-perfect-continuous",
    level: "B1",
    order: 4,
    titleAr: "المضارع التام المستمر",
    titleEn: "Present Perfect Continuous",
    summary: "يُستخدم المضارع التام المستمر للتركيز على استمرارية النشاط أو مدته من الماضي حتى الآن (خاصة مع for, since, all morning, lately)، أو لتفسير أثر ظاهر الآن بسبب نشاط كان مستمراً للتو (مثل التعب أو البلل أو اتساخ اليدين).\nيتكون من (have been / has been) متبوعاً بالفعل مضافاً إليه (-ing).",
    formula: {
      affirmative: "Subject + have / has + been + Verb-ing",
      negative: "Subject + haven't / hasn't + been + Verb-ing",
      question: "Have / Has + Subject + been + Verb-ing? · How long have/has + S + been + V-ing?"
    },
    tip: "فرّق بين المضارع التام البسيط والمستمر بوضوح:\n• البسيط يركز على النتيجة والعدد المكتمل (I have read 30 pages today = أنجزت 30 صفحة).\n• المستمر يركز على طول المدة واستمرار الفعل (I have been reading for two hours = أقرأ منذ ساعتين وقد أواصل).\nولا نستخدم المضارع التام المستمر مع أفعال الحالة مثل (know, like, have = own)؛ فنقول «I have known him for years» وليس «have been knowing».",
    examples: [
      {
        type: "+",
        en: "It has been raining all morning, and the streets are wet.",
        ar: "إنها تمطر طوال الصباح، والشوارع مبللة."
      },
      {
        type: "+",
        en: "They have been practicing their presentation for three hours.",
        ar: "إنهم يتدربون على عرضهم التقديمي منذ ثلاث ساعات."
      },
      {
        type: "-",
        en: "She has not been sleeping well lately because of stress.",
        ar: "لم تكن تنام جيداً مؤخراً بسبب التوتر."
      },
      {
        type: "-",
        en: "We have not been waiting long; the bus just left.",
        ar: "لم نكن ننتظر طويلاً؛ فقد غادرت الحافلة للتو."
      },
      {
        type: "?",
        en: "How long have you been working on this report?",
        ar: "منذ متى وأنت تعمل على هذا التقرير؟"
      },
      {
        type: "?",
        en: "Have the children been playing outside in the mud?",
        ar: "هل كان الأطفال يلعبون في الخارج في الطين؟"
      }
    ]
  },
  {
    id: "b1-conditionals-1-2",
    level: "B1",
    order: 5,
    titleAr: "الجمل الشرطية الأولى والثانية",
    titleEn: "First & Second Conditionals",
    summary: "يظهر الفرق بين الشرطية الأولى والثانية في مدى واقعية الموقف:\n1) الشرطية الأولى (First Conditional): لموقف حقيقي ومحتمل الحدوث في المستقبل؛ نستخدم المضارع البسيط بعد (if)، و(will / might / can + V1) في النتيجة.\n2) الشرطية الثانية (Second Conditional): لموقف خيالي أو مستحيل أو غير محتمل في الحاضر أو المستقبل؛ نستخدم الماضي البسيط بعد (if)، و(would / could / might + V1) في النتيجة.",
    formula: {
      affirmative: "1st: If + S + V1, S + will + V1 · 2nd: If + S + V2, S + would ('d) + V1",
      negative: "1st: If + S + don't/doesn't + V1, S + won't + V1 · 2nd: If + S + didn't + V1, S + wouldn't + V1",
      question: "1st: What will S do if + S + V1? · 2nd: What would S do if + S + V2?"
    },
    tip: "احذر ثلاثة أخطاء متكررة:\n1) رغم أن الشرطية الثانية تستخدم صيغة الماضي البسيط بعد (if)، فإن معناها يشير إلى الحاضر أو المستقبل الخيالي وليس الماضي! (If I had more time now, I would join you).\n2) مع فعل الكينونة في الشرطية الثانية، يُفضل استخدام «were» مع جميع الضمائر لإعطاء النصيحة أو التمني: «If I were you, I would accept the offer».\n3) لا نضع «will» أو «would» أبداً في جملة «if».",
    examples: [
      {
        type: "+",
        en: "If the traffic is clear, we will reach the airport in twenty minutes.",
        ar: "إذا كانت حركة المرور سالكة، فسنصل إلى المطار خلال عشرين دقيقة."
      },
      {
        type: "+",
        en: "If I spoke Spanish fluently, I would travel across South America.",
        ar: "لو كنت أتحدث الإسبانية بطلاقة، لسافرت عبر أمريكا الجنوبية."
      },
      {
        type: "-",
        en: "If she does not hurry, she will miss the opening speech.",
        ar: "إذا لم تسرع، فستفوتها الكلمة الافتتاحية."
      },
      {
        type: "-",
        en: "I would not buy that old phone if I were you.",
        ar: "لم أكن لأشتري ذلك الهاتف القديم لو كنت مكانك."
      },
      {
        type: "?",
        en: "What will you cook if our guests arrive early tonight?",
        ar: "ماذا ستطبخ إذا وصل ضيوفنا مبكراً الليلة؟"
      },
      {
        type: "?",
        en: "Where would you live if you could choose any city?",
        ar: "أين كنت ستعيش لو كان بإمكانك اختيار أي مدينة؟"
      }
    ]
  },
  {
    id: "b1-passive-present-past",
    level: "B1",
    order: 6,
    titleAr: "المبني للمجهول في المضارع والماضي",
    titleEn: "Passive Voice: Present & Past Simple",
    summary: "نستخدم المبني للمجهول عندما يكون التركيز على الحدث أو المفعول به نفسه، أو عندما يكون الفاعل مجهولاً أو واضحاً من السياق أو غير مهم.\nنبدأ بالمفعول به ليصبح فاعل الجملة الجديد، ثم نضع فعل الكينونة المناسب للزمن (am / is / are للمضارع، أو was / were للماضي) متبوعاً بالتصريف الثالث للفعل (V3). وإذا أردنا ذكر من قام بالفعل نستخدم كلمة «by» في النهاية.",
    formula: {
      affirmative: "Present: S + am/is/are + V3 · Past: S + was/were + V3 (+ by + Agent)",
      negative: "Present: S + am/is/are + not + V3 · Past: S + wasn't/weren't + V3",
      question: "Am/Is/Are + S + V3? · Was/Were + S + V3?"
    },
    tip: "انتبه عند التحويل من المعلوم إلى المجهول:\n• يتغير فعل الكينونة حسب المفعول به الجديد (مفرد أم جمع)، وليس حسب الفاعل القديم: «They clean the rooms daily → The rooms are cleaned daily».\n• لا نستخدم المبني للمجهول مع الأفعال اللازمة التي لا تأخذ مفعولاً به مثل (happen, arrive, sleep)؛ فلا نقول «was happened» بل «happened».\n• استخدم «by» فقط عندما تضيف معلومة مهمة (This bridge was designed by a famous engineer).",
    examples: [
      {
        type: "+",
        en: "Fresh bread is baked in this small shop every morning.",
        ar: "يُخبز الخبز الطازج في هذا المتجر الصغير كل صباح."
      },
      {
        type: "+",
        en: "The old library was built more than eighty years ago.",
        ar: "بُنيت المكتبة القديمة قبل أكثر من ثمانين عاماً."
      },
      {
        type: "-",
        en: "Mobile phones are not allowed inside the examination hall.",
        ar: "لا يُسمح بالهواتف المحمولة داخل قاعة الاختبار."
      },
      {
        type: "-",
        en: "My luggage was not damaged during the long flight.",
        ar: "لم تتضرر أمتعتي أثناء الرحلة الجوية الطويلة."
      },
      {
        type: "?",
        en: "Is English spoken widely in international business meetings?",
        ar: "هل يُتحدّث بالإنجليزية على نطاق واسع في اجتماعات العمل الدولية؟"
      },
      {
        type: "?",
        en: "When were these historic photographs taken?",
        ar: "متى التُقطت هذه الصور التاريخية؟"
      }
    ]
  },
  {
    id: "b1-defining-relative-clauses",
    level: "B1",
    order: 7,
    titleAr: "جمل الوصل المحدِّدة",
    titleEn: "Defining Relative Clauses: who, which, that, where, whose",
    summary: "تُستخدم جملة الوصل المحدِّدة لتعريف أو تحديد الشخص أو الشيء أو المكان الذي نتحدث عنه بدقة دون وضع فواصل حولها، لأن معناها أساسي لفهم الجملة:\n• «who» أو «that» للأشخاص.\n• «which» أو «that» للأشياء والحيوانات.\n• «where» للأماكن (بمعنى: حيث / التي فيها).\n• «whose» للملكية بدلاً من (his/her/their) ويتبعها اسم مباشرة.",
    formula: {
      affirmative: "Noun + who / which / that / where + Clause · Noun + whose + Owned Noun + Verb",
      negative: "Noun + who / which / that + Aux + not + Verb ...",
      question: "Do you know the person who ...? · Is that the place where ...?"
    },
    tip: "انتبه لأكثر ثلاثة أخطاء شيوعاً في جمل الوصل:\n1) لا تكرر الضمير داخل جملة الوصل! فلا تقل «The man who I met him» بل «The man who I met».\n2) فرّق بين «which» و«where» مع الأماكن: إذا كان المكان هو مكان حدوث الفعل نستخدم «where» (The café where we met)، أما إذا وصفنا المكان كشيء أو كان هناك فعل مباشر بلا حرف جر فنستخدم «which/that» (The café which sells fresh juice).\n3) يجوز حذف (who/which/that) إذا كانت في محل مفعول به فقط (The book [that] I bought is great).",
    examples: [
      {
        type: "+",
        en: "The doctor who treated my father was very patient and kind.",
        ar: "الطبيب الذي عالج والدي كان صبوراً ولطيفاً جداً."
      },
      {
        type: "+",
        en: "This is the quiet village where my grandparents grew up.",
        ar: "هذه هي القرية الهادئة التي نشأ فيها أجدادي."
      },
      {
        type: "-",
        en: "I do not like movies that have very loud sound effects.",
        ar: "لا أحب الأفلام التي تحتوي على مؤثرات صوتية صاخبة جداً."
      },
      {
        type: "-",
        en: "The student whose phone rang did not apologize to the class.",
        ar: "الطالب الذي رنّ هاتفه لم يعتذر للصف."
      },
      {
        type: "?",
        en: "Did you find the wallet which you left on the train?",
        ar: "هل وجدت المحفظة التي تركتها في القطار؟"
      },
      {
        type: "?",
        en: "Who is the neighbor whose garden won the local prize?",
        ar: "من هو الجار الذي فازت حديقته بالجائزة المحلية؟"
      }
    ]
  },
  {
    id: "b1-reported-speech",
    level: "B1",
    order: 8,
    titleAr: "الكلام المنقول الأساسي",
    titleEn: "Reported Speech: Statements & Questions",
    summary: "نستخدم الكلام المنقول لنقل ما قاله أو سأله شخص آخر دون استخدام علامات تنصيص حرفية. عندما يكون فعل النقل في الماضي (said / told / asked)، يرجع الزمن خطوة واحدة للوراء عادةً (المضارع البسيط → ماضٍ بسيط، المضارع المستمر → ماضٍ مستمر، will → would، can → could)، وتتغير الضمائر وتعبيرات الوقت مثل (today → that day, tomorrow → the next day).\nأما عند نقل الأسئلة فنحول ترتيب السؤال إلى جملة خبرية (فاعل ثم فعل) دون علامة استفهام، ونستخدم «if / whether» لأسئلة نعم/لا.",
    formula: {
      affirmative: "S + said (that) + S + Past Verb · S + told + Object + (that) + S + Past Verb",
      negative: "S + said (that) + S + didn't / wasn't / wouldn't ... · S + told + Object + not to + V1",
      question: "S + asked (+ Obj) + if/whether + S + Past Verb · S + asked + Wh-word + S + Past Verb"
    },
    tip: "تنبّه لأربع قواعد عملية في الكلام المنقول:\n1) «said» لا تأخذ مفعولاً به مباشرة (He said he was busy)، أما «told» فيجب أن يتبعها شخص دائماً (He told me he was busy).\n2) في السؤال المنقول لا نستخدم «do / does / did» كأفعال مساعدة، ولا نعكس الفاعل والفعل: نقول «She asked me where I lived» وليس «where did I live».\n3) لنقل الأوامر والنصائح نستخدم «told / asked + شخص + (not) to + V1».",
    examples: [
      {
        type: "+",
        en: "Layla told me that she was preparing for her final exam.",
        ar: "أخبرتني ليلى أنها كانت تستعد لامتحانها النهائي."
      },
      {
        type: "+",
        en: "The manager said he would send the schedule the next morning.",
        ar: "قال المدير إنه سيرسل الجدول في الصباح التالي."
      },
      {
        type: "-",
        en: "Omar said that he could not attend the meeting on Thursday.",
        ar: "قال عمر إنه لم يستطع حضور الاجتماع يوم الخميس."
      },
      {
        type: "-",
        en: "The teacher told us not to forget our dictionaries at home.",
        ar: "أخبرنا المعلم ألا ننسى قواميسنا في المنزل."
      },
      {
        type: "?",
        en: "He asked me if I liked living near the sea.",
        ar: "سألني عمّا إذا كنت أحب العيش بالقرب من البحر."
      },
      {
        type: "?",
        en: "They asked where the nearest pharmacy was located.",
        ar: "سألوا أين تقع أقرب صيدلية."
      }
    ]
  },
  {
    id: "b1-modals-deduction",
    level: "B1",
    order: 9,
    titleAr: "الأفعال الناقصة للاستنتاج والاحتمال",
    titleEn: "Modals of Deduction & Possibility: must, might, may, can't",
    summary: "نستخدم أفعال الاستنتاج عندما نلاحظ دليلاً أو علامة في الحاضر ونستنتج بناءً عليها حقيقة أو احتمالاً، ويتبعها الفعل في المصدر (V1) أو (be + V-ing) للاستمرار:\n• «must»: عندما نكون شبه متأكدين بأن الشيء صحيح (95–100% يقين).\n• «might / may / could»: عندما يكون الشيء محتملاً وممكناً (حوالي 50% شك).\n• «can't»: عندما نكون متأكدين أن الشيء مستحيل أو غير صحيح.",
    formula: {
      affirmative: "Subject + must / might / may / could + V1 (or be + V-ing)",
      negative: "Subject + can't + V1 (impossible) · Subject + might not / may not + V1 (possibly not)",
      question: "Could + Subject + V1? · Do you think + Subject + might / must + V1?"
    },
    tip: "انتبه لفخّ شائع جداً في النفي:\nعكس «must» في الاستنتاج هو «can't» وليس «mustn't»!\n• إذا رأيت أضواء بيت جارك مطفأة وسيارته غير موجودة، تستنتج: «He can't be at home» (مستحيل أن يكون في البيت)، وليس «He mustn't be».\n• ولتقديم احتمال منفي نستخدم «might not / may not» (ربما لا) دون اختصار شائع لـ «mayn't».",
    examples: [
      {
        type: "+",
        en: "You have been driving for six hours; you must be exhausted.",
        ar: "أنت تقود منذ ست ساعات؛ لا بد أنك منهك تماماً."
      },
      {
        type: "+",
        en: "Sami is not answering; he might be in a meeting right now.",
        ar: "سامي لا يرد؛ ربما يكون في اجتماع الآن."
      },
      {
        type: "-",
        en: "That coat cannot be yours; yours is dark blue, not grey.",
        ar: "لا يمكن أن يكون ذلك المعطف لك؛ معطفك أزرق داكن وليس رمادياً."
      },
      {
        type: "-",
        en: "We may not arrive before sunset if the road stays busy.",
        ar: "قد لا نصل قبل غروب الشمس إذا بقي الطريق مزدحماً."
      },
      {
        type: "?",
        en: "Could that noise outside be the wind against the gate?",
        ar: "هل يمكن أن يكون ذلك الصوت في الخارج صوت الريح على البوابة؟"
      },
      {
        type: "?",
        en: "Do you think Nadia might join our study group later?",
        ar: "هل تظن أن نادية قد تنضم إلى مجموعة دراستنا لاحقاً؟"
      }
    ]
  },
  {
    id: "b1-used-to",
    level: "B1",
    order: 10,
    titleAr: "استخدام used to ومقارنتها بالماضي والمضارع",
    titleEn: "Used to vs. Past Simple / Usually",
    summary: "نستخدم «used to + V1» للتحدث عن عادات أو حالات أو أوضاع كانت متكررة أو مستمرة في الماضي ثم تغيرت الآن ولم تعد موجودة في الحاضر.\nأما للعادات المتكررة في الحاضر فنستخدم المضارع البسيط مع «usually» (ولا نستخدم use to في المضارع أبداً). وإذا حدث الشيء مرة واحدة فقط في الماضي في وقت محدد فنستخدم الماضي البسيط وليس «used to».",
    formula: {
      affirmative: "Subject + used to + Base Verb (V1)",
      negative: "Subject + did not (didn't) + use to + Base Verb (V1)",
      question: "Did + Subject + use to + Base Verb (V1)?"
    },
    tip: "انتبه لثلاث نقاط دقيقة:\n1) في النفي والسؤال مع (didn't / did) نحذف حرف (d) من «used» فتصبح «use to»: «Did you use to live there?» و«I didn't use to drink tea».\n2) لا تخلط بين «used to + V1» (عادة ماضية انتهت: I used to wake up late) وبين «be used to + V-ing/Noun» (معتاد على شيء في الحاضر ومألوف لديه: I am used to waking up early).\n3) للأحداث المنفردة التي وقعت مرة واحدة نستخدم الماضي البسيط فقط (I went there in 2021، وليس I used to go in 2021).",
    examples: [
      {
        type: "+",
        en: "My grandfather used to walk five kilometers to work every day.",
        ar: "كان جدي معتاداً على المشي خمسة كيلومترات إلى العمل كل يوم."
      },
      {
        type: "+",
        en: "There used to be an old cinema on this corner, but now it is a park.",
        ar: "كانت توجد سينما قديمة في هذه الزاوية، أما الآن فهي حديقة."
      },
      {
        type: "-",
        en: "I did not use to enjoy reading, yet now I read every night.",
        ar: "لم أكن معتاداً على الاستمتاع بالقراءة، لكنني الآن أقرأ كل ليلة."
      },
      {
        type: "-",
        en: "She usually drinks green tea now, though she used to prefer coffee.",
        ar: "هي تشرب الشاي الأخضر عادةً الآن، رغم أنها كانت تفضّل القهوة."
      },
      {
        type: "?",
        en: "Did you use to play football in the street when you were a child?",
        ar: "هل كنت معتاداً على لعب كرة القدم في الشارع عندما كنت طفلاً؟"
      },
      {
        type: "?",
        en: "Where did your family use to spend the summer holidays?",
        ar: "أين كانت عائلتك معتادة على قضاء عطلات الصيف؟"
      }
    ]
  },
  {
    id: "b1-gerunds-infinitives",
    level: "B1",
    order: 11,
    titleAr: "الأفعال المتبوعة بـ to + infinitive مقابل verb-ing",
    titleEn: "Gerunds vs. Infinitives",
    summary: "عندما يتبع الفعل فعلاً آخر في الجملة الإنجليزية، يأخذ الفعل الثاني إحدى صورتين بحسب الفعل الأول أو التركيب:\n1) صيغة المصدر (to + V1): تأتي بعد أفعال مثل (want, decide, hope, plan, promise, learn, refuse, need)، وبعد الصفات (It is easy to learn)، ولبيان الغرض والهدف (I came to study).\n2) صيغة المصدر المنتهي بـ (-ing) (Gerund): تأتي بعد أفعال مثل (enjoy, avoid, finish, mind, suggest, keep, give up)، وبعد حروف الجر دائماً (interested in learning, before leaving)، وعندما يكون الفعل فاعلاً في بداية الجملة (Swimming is healthy).",
    formula: {
      affirmative: "S + V (want/decide/plan) + to + V1 · S + V (enjoy/finish/avoid) + V-ing · Prep + V-ing",
      negative: "S + V + not to + V1 · S + Aux + not + V + to + V1 / V-ing · S + V + not + V-ing",
      question: "Aux + S + V + to + V1? · Do you mind + V-ing? · Would you like + to + V1?"
    },
    tip: "احفظ أهم ثلاث قواعد عملية لتفادي الخلط:\n• بعد أي حرف جر (in, on, at, for, about, without, before, after) يأتي الفعل مضافاً إليه (-ing) دائماً (Thank you for helping me).\n• لاحظ الفرق بين «like / love + V-ing» (التعبير عن هواية عامة) و«would like / would love + to + V1» (تعبير مهذب عن رغبة في موقف محدد الآن).\n• بعض الأفعال يتغير معناها حسب الصيغة مثل «stop»: «stopped smoking» (أقلع عن التدخين نهائياً) مقابل «stopped to rest» (توقف عن السير لكي يستريح).",
    examples: [
      {
        type: "+",
        en: "We decided to leave early in order to avoid the traffic.",
        ar: "قررنا المغادرة مبكراً لكي نتجنب الازدحام المروري."
      },
      {
        type: "+",
        en: "She really enjoys painting landscapes on quiet weekends.",
        ar: "هي تستمتع حقاً برسم المناظر الطبيعية في عطلات نهاية الأسبوع الهادئة."
      },
      {
        type: "-",
        en: "He promised not to repeat the same mistake again.",
        ar: "وعد بألا يكرر نفس الخطأ مرة أخرى."
      },
      {
        type: "-",
        en: "I do not mind waiting for another ten minutes.",
        ar: "لا أمانع الانتظار لعشر دقائق أخرى."
      },
      {
        type: "?",
        en: "Are you planning to apply for the scholarship next month?",
        ar: "هل تخطط للتقديم على المنحة الدراسية الشهر القادم؟"
      },
      {
        type: "?",
        en: "Have you finished reading the chapter about world history?",
        ar: "هل انتهيت من قراءة الفصل الخاص بتاريخ العالم؟"
      }
    ]
  },
  {
    id: "b1-linking-words",
    level: "B1",
    order: 12,
    titleAr: "أدوات الربط والتناقض والسبب والنتيجة",
    titleEn: "Linking Words: although, however, despite, because of, so that",
    summary: "تُستخدم أدوات الربط في مستوى B1 لتنظيم الأفكار بوضوح وربط الجمل منطقياً:\n• التناقض: «although / even though» يتبعها جملة كاملة (فاعل + فعل)، بينما «despite / in spite of» يتبعها اسم أو (V-ing). أما «however» فتبدأ جملة جديدة متبوعة بفاصلة.\n• السبب: «because / since / as» يتبعها جملة كاملة، بينما «because of / due to» يتبعها اسم.\n• النتيجة والغرض: «so / therefore» للنتيجة، و«so that / in order to» لبيان الغاية والهدف.",
    formula: {
      affirmative: "Although + S + V, S + V · Despite + Noun/V-ing, S + V · S + V + because of + Noun · S + V + so that + S + can/will + V1",
      negative: "Although + S + didn't/wasn't ..., S + V · Despite + not + V-ing ... · S + V + so that + S + won't ...",
      question: "Did S + V + although + S + V? · Why did S + V + despite + Noun?"
    },
    tip: "انتبه لأخطاء التراكيب وعلامات الترقيم الأكثر شيوعاً:\n1) لا تجمع بين «although» و«but» في جملة واحدة؛ قل «Although it was cold, we went out» ولا تقل «Although it was cold, but we went out».\n2) لا تضع جملة كاملة (فاعل + فعل) بعد «despite» أو «because of»؛ فنقول «despite the rain» أو «despite raining» (وليس despite it rained).\n3) «however» ليست أداة ربط وسط جملتين بفاصلة فقط؛ ضع قبلها نقطة أو فاصلة منقوطة وبعدها فاصلة: «It was late. However, he kept working.».",
    examples: [
      {
        type: "+",
        en: "Although the weather was cold, we enjoyed our walk by the river.",
        ar: "على الرغم من أن الطقس كان بارداً، استمتعنا بالمشي بجانب النهر."
      },
      {
        type: "+",
        en: "The outdoor match was canceled because of the heavy storm.",
        ar: "أُلغيت المباراة الخارجية بسبب العاصفة الشديدة."
      },
      {
        type: "-",
        en: "Despite feeling very tired, he did not stop working until midnight.",
        ar: "رغم شعوره بتعب شديد، لم يتوقف عن العمل حتى منتصف الليل."
      },
      {
        type: "-",
        en: "I wrote down the address carefully so that I would not get lost.",
        ar: "دوّنت العنوان بعناية لكي لا أضيع."
      },
      {
        type: "?",
        en: "Did she finish the race despite hurting her ankle?",
        ar: "هل أنهت السباق رغم إصابة كاحلها؟"
      },
      {
        type: "?",
        en: "Should we leave early so that we can find a good parking spot?",
        ar: "هل ينبغي أن نغادر مبكراً لكي نتمكن من إيجاد موقف جيد للسيارة؟"
      }
    ]
  },
  {
    id: "b2-past-perfect-simple",
    level: "B2",
    order: 1,
    titleAr: "الماضي التام البسيط",
    titleEn: "Past Perfect Simple: had + V3",
    summary: "يُستخدم الماضي التام البسيط للحديث عن حدث وقع واكتمل قبل حدث آخر في الماضي، أو قبل نقطة زمنية محددة في الماضي؛ أي أنه يمثّل «الماضي الأقدم» عندما نروي أحداثاً غير مرتبة زمنياً أو نوضح السبب الذي سبق النتيجة في الماضي.\nيتكون من (had) مع جميع الضمائر متبوعاً بالتصريف الثالث للفعل (V3)، ويكثر مجيئه مع كلمات مثل (already, just, never, before, after, by the time).",
    formula: {
      affirmative: "Subject + had ('d) + Past Participle (V3)",
      negative: "Subject + had not (hadn't) + V3",
      question: "Had + Subject + V3?"
    },
    tip: "انتبه لثلاث نقاط دقيقة عند استخدام الماضي التام:\n1) إذا ذُكرت الأحداث بترتيبها الزمني الطبيعي المتتابع (وصلتُ ثم فتحتُ الباب)، يكفي الماضي البسيط؛ أما إذا رجعت للوراء لتوضيح ما حدث أولاً فنستخدم الماضي التام (When I arrived, he had already left).\n2) لا تخلط بين اختصار «'d» للماضي التام (had + V3) واختصار «would» (would + V1)؛ نوع الفعل بعده هو الذي يحدد!\n3) مع تعبير «by the time + ماضٍ بسيط»، يكون الحدث المكتمل قبله في الماضي التام.",
    examples: [
      {
        type: "+",
        en: "By the time we arrived at the station, the express train had already departed.",
        ar: "بحلول الوقت الذي وصلنا فيه إلى المحطة، كان القطار السريع قد غادر بالفعل."
      },
      {
        type: "+",
        en: "She recognized the city immediately because she had visited it years earlier.",
        ar: "تعرّفت على المدينة فوراً لأنها كانت قد زارتها قبل سنوات."
      },
      {
        type: "-",
        en: "I had not read the instructions carefully before I assembled the desk.",
        ar: "لم أكن قد قرأت التعليمات بعناية قبل أن أركّب المكتب."
      },
      {
        type: "-",
        en: "They had never seen snow in real life until that winter trip.",
        ar: "لم يكونوا قد رأوا الثلج في الواقع أبداً حتى تلك الرحلة الشتوية."
      },
      {
        type: "?",
        en: "Had you saved a backup copy before the computer crashed?",
        ar: "هل كنت قد حفظت نسخة احتياطية قبل أن يتعطل الحاسوب؟"
      },
      {
        type: "?",
        en: "Why had the manager left the building before the meeting began?",
        ar: "لماذا كان المدير قد غادر المبنى قبل أن يبدأ الاجتماع؟"
      }
    ]
  },
  {
    id: "b2-past-perfect-continuous",
    level: "B2",
    order: 2,
    titleAr: "الماضي التام المستمر",
    titleEn: "Past Perfect Continuous: had been + verb-ing",
    summary: "يُستخدم الماضي التام المستمر للتركيز على استمرارية نشاطٍ ما ومدته الزمنية قبل وقوع حدث آخر في الماضي (خاصة مع for أو since)، أو لتفسير حالة أو أثر كان ظاهراً في الماضي بسبب فعل مستمر قبله (مثل الإرهاق أو اتساخ الثياب أو احمرار العينين).\nيتكون من (had been) متبوعاً بالفعل مضافاً إليه (-ing).",
    formula: {
      affirmative: "Subject + had ('d) + been + Verb-ing",
      negative: "Subject + had not (hadn't) + been + Verb-ing",
      question: "Had + Subject + been + Verb-ing? · How long had + S + been + V-ing?"
    },
    tip: "فرّق بدقة بين الماضي التام البسيط والمستمر:\n• البسيط (had + V3) يركز على اكتمال الفعل أو عدد المرات والكمية المنجزة (He had written three letters before noon).\n• المستمر (had been + V-ing) يركز على طول المدة واستمرار الجهد (He had been writing all morning, so his hand hurt).\nوكما في كل الأزمنة المستمرة، لا نستخدم أفعال الحالة مثل (know, believe, own) في الماضي التام المستمر.",
    examples: [
      {
        type: "+",
        en: "We had been driving for nearly four hours before we found an open cafe.",
        ar: "كنا نقود منذ قرابة أربع ساعات قبل أن نجد مقهى مفتوحاً."
      },
      {
        type: "+",
        en: "Her clothes were covered in paint because she had been decorating the studio.",
        ar: "كانت ملابسها مغطاة بالطلاء لأنها كانت تدهن الأستوديو."
      },
      {
        type: "-",
        en: "He had not been feeling well for days before he finally saw a doctor.",
        ar: "لم يكن يشعر بتحسن لأيام قبل أن يزور الطبيب أخيراً."
      },
      {
        type: "-",
        en: "They had not been waiting long when the delayed flight was announced.",
        ar: "لم يكونوا ينتظرون طويلاً عندما أُعلن عن الرحلة المتأخرة."
      },
      {
        type: "?",
        en: "How long had you been studying German before you moved to Berlin?",
        ar: "منذ متى وأنت تدرس الألمانية قبل أن تنتقل إلى برلين؟"
      },
      {
        type: "?",
        en: "Had it been raining all night before the streets flooded?",
        ar: "هل كانت تمطر طوال الليل قبل أن تغمر المياه الشوارع؟"
      }
    ]
  },
  {
    id: "b2-past-perfect-vs-simple-cont",
    level: "B2",
    order: 3,
    titleAr: "الماضي التام مقابل الماضي البسيط والمستمر",
    titleEn: "Past Perfect vs. Past Simple & Past Continuous",
    summary: "يعتمد السرد المتقن في مستوى B2 على تنسيق الأزمنة الثلاثة في الماضي حسب علاقتها الزمنية بنقطة مرجعية ماضية:\n• الماضي البسيط (V2): للأحداث المتتالية أو الحدث المرجعي الرئيسي.\n• الماضي المستمر (was/were + V-ing): لحدث كان في منتصف التنفيذ لحظة وقوع الحدث الرئيسي (تقاطع).\n• الماضي التام (had + V3 / had been + V-ing): لحدث اكتمل أو استمر قبل الحدث المرجعي (أسبقية).",
    formula: {
      affirmative: "Sequence: S + V2, then S + V2 · Interrupted: S + was/were + V-ing when S + V2 · Earlier: S + had + V3 before S + V2",
      negative: "S + didn't + V1 · S + wasn't + V-ing when S + V2 · S + hadn't + V3 before S + V2",
      question: "Did S + V1? · Was S + V-ing when ...? · Had S + V3 before ...?"
    },
    tip: "قارن هذه الجمل الثلاث لترى الفرق الدقيق في المعنى:\n1) «When I arrived, they ate dinner» = وصلتُ أولاً ثم بدأوا الأكل (تتابع).\n2) «When I arrived, they were eating dinner» = وصلتُ وهم في منتصف الأكل (تقاطع).\n3) «When I arrived, they had eaten dinner» = أنهوا الأكل قبل وصولي (أسبقية).\nبهذه المقارنة يمكنك اختيار الزمن الأدق في القصص والتقارير.",
    examples: [
      {
        type: "+",
        en: "When the guests arrived, Nadia was setting the table and had already prepared the soup.",
        ar: "عندما وصل الضيوف، كانت نادية ترتب الطاولة وكانت قد أعدّت الحساء بالفعل."
      },
      {
        type: "+",
        en: "I opened the window, took a deep breath, and looked at the quiet street.",
        ar: "فتحتُ النافذة، وأخذت نفساً عميقاً، ونظرت إلى الشارع الهادئ."
      },
      {
        type: "-",
        en: "He did not answer my call because he was driving and had left his phone in his bag.",
        ar: "لم يرد على مكالمتي لأنه كان يقود وكان قد ترك هاتفه في حقيبته."
      },
      {
        type: "-",
        en: "We were not expecting visitors since nobody had told us about the trip.",
        ar: "لم نكن نتوقع زواراً لأن أحداً لم يكن قد أخبرنا عن الرحلة."
      },
      {
        type: "?",
        en: "What were you doing when you realized you had forgotten your passport?",
        ar: "ماذا كنت تفعل عندما أدركت أنك قد نسيت جواز سفرك؟"
      },
      {
        type: "?",
        en: "Had the team finished testing the app before the presentation started?",
        ar: "هل كان الفريق قد أنهى اختبار التطبيق قبل أن يبدأ العرض التقديمي؟"
      }
    ]
  },
  {
    id: "b2-future-perfect-continuous",
    level: "B2",
    order: 4,
    titleAr: "المستقبل التام والمستقبل المستمر",
    titleEn: "Future Perfect & Future Continuous",
    summary: "يأخذنا هذان الزمنان إلى نقطة محددة في المستقبل لنرى كيف سيكون وضع الفعل عندها:\n• المستقبل المستمر (will be + V-ing): لوصف فعل سيكون قيد الاستمرار والحدوث في لحظة معينة في المستقبل (This time tomorrow, I will be flying to Cairo)، أو لشيء طبيعي متوقع وفق الروتين.\n• المستقبل التام (will have + V3): لوصف حدث سيكون قد اكتمل وانتهى قبل وقت معين في المستقبل، وغالباً ما يأتي مع «by» مثل (by next Friday, by 2030, by the time you arrive).",
    formula: {
      affirmative: "Cont: S + will be + V-ing · Perf: S + will have + V3 (+ by + Future Time)",
      negative: "Cont: S + won't be + V-ing · Perf: S + won't have + V3",
      question: "Will + S + be + V-ing? · Will + S + have + V3 (+ by ...)?"
    },
    tip: "تذكّر القاعدة الزمنية للروابط مع المستقبل:\n• بعد «by + نقطة مستقبلية» (by 5 p.m., by next year) نستخدم المستقبل التام غالباً لإظهار تمام الإنجاز قبل ذلك الموعد.\n• وبعد الروابط الزمنية مثل «by the time / when / before» نستخدم المضارع البسيط (وليس will) في جملة الرابط، ثم المستقبل التام في الجملة الرئيسية: «By the time you get home, I will have cooked dinner».",
    examples: [
      {
        type: "+",
        en: "This time next week, we will be walking along the coast in Antalya.",
        ar: "في مثل هذا الوقت الأسبوع القادم، سنكون نمشي على طول الساحل في أنطاليا."
      },
      {
        type: "+",
        en: "By the end of this year, Tariq will have completed all forty-eight grammar lessons.",
        ar: "بحلول نهاية هذا العام، سيكون طارق قد أكمل جميع دروس القواعد الثمانية والأربعين."
      },
      {
        type: "-",
        en: "Please do not call at nine tonight; I will not be checking my phone during the lecture.",
        ar: "من فضلك لا تتصل في التاسعة الليلة؛ لن أكون متفقداً لهاتفي أثناء المحاضرة."
      },
      {
        type: "-",
        en: "They will not have finished building the new bridge before next autumn.",
        ar: "لن يكونوا قد انتهوا من بناء الجسر الجديد قبل الخريف القادم."
      },
      {
        type: "?",
        en: "Will you be using the office printer later this afternoon?",
        ar: "هل ستكون مستخدماً لطابعة المكتب لاحقاً بعد ظهر اليوم؟"
      },
      {
        type: "?",
        en: "How many chapters will you have read by Friday evening?",
        ar: "كم فصلاً ستكون قد قرأت بحلول مساء الجمعة؟"
      }
    ]
  },
  {
    id: "b2-third-conditional-review",
    level: "B2",
    order: 5,
    titleAr: "الجملة الشرطية الثالثة ومراجعة الشرطيات",
    titleEn: "Third Conditional & Conditionals Review",
    summary: "تُستخدم الجملة الشرطية الثالثة للتخيل والحديث عن مواقف ماضية مستحيلة التغيير الآن (الندم أو تخيل نتيجة مختلفة لحدث قد انتهى بالفعل): نضع الماضي التام (had + V3) في جملة (if)، ونضع (would / could / might + have + V3) في جملة النتيجة.\nومعها تكتمل منظومة الشرطيات الأربع: الصفرية (حقائق دائمة)، الأولى (مستقبل محتمل)، الثانية (حاضر/مستقبل خيالي)، والثالثة (ماضٍ متخيَّل لا يمكن تغييره).",
    formula: {
      affirmative: "If + Subject + had + V3, Subject + would ('d) / could / might + have + V3",
      negative: "If + S + hadn't + V3, S + wouldn't / couldn't + have + V3",
      question: "What would + S + have + V3 + if + S + had + V3?"
    },
    tip: "انتبه لثلاث نقاط مهمة جداً في الشرطية الثالثة:\n1) في الكلام السريع يُنطق «would have» و«had» كـ «'d»، لكن في الكتابة الرسمية لا تخلط: «had» تتبع (if)، و«would have» تأتي في النتيجة.\n2) تذكّر ألا تضع «would have» أبداً داخل جملة «if»؛ فنقول «If I had known» وليس «If I would have known».\n3) للتعبير عن «لولا أن...» يمكن البدء بصيغة رسمية بدون (if) عبر تقديم (Had): «Had we left earlier, we would have caught the ferry».",
    examples: [
      {
        type: "+",
        en: "If she had checked the forecast, she would have packed a warmer coat.",
        ar: "لو كانت قد تحققت من نشرة الطقس، لكانت قد حزمت معطفاً أدفأ."
      },
      {
        type: "+",
        en: "We could have arrived an hour earlier if we had taken the highway.",
        ar: "كان بإمكاننا الوصول قبل ساعة لو كنا قد سلكنا الطريق السريع."
      },
      {
        type: "-",
        en: "If he had not missed the alarm, he would not have been late for the interview.",
        ar: "لو لم يفوّت المنبه، لما كان قد تأخر عن المقابلة."
      },
      {
        type: "-",
        en: "They would not have lost the contract if they had read every clause.",
        ar: "لم يكونوا ليخسروا العقد لو كانوا قد قرأوا كل بند."
      },
      {
        type: "?",
        en: "What would you have done if nobody had answered the emergency call?",
        ar: "ماذا كنت ستفعل لو لم يرد أحد على مكالمة الطوارئ؟"
      },
      {
        type: "?",
        en: "Would Layla have joined the course if she had heard about it sooner?",
        ar: "هل كانت ليلى لتنضم إلى الدورة لو كانت قد سمعت عنها أبكر؟"
      }
    ]
  },
  {
    id: "b2-mixed-conditionals",
    level: "B2",
    order: 6,
    titleAr: "الشرطيات المختلطة",
    titleEn: "Mixed Conditionals",
    summary: "تجمع الشرطية المختلطة بين زمنين مختلفين عندما يمتد أثر شرط ماضٍ إلى الحاضر، أو عندما يؤثر وضع حاضر دائم على قرار كان في الماضي:\n1) شرط ماضٍ ← نتيجة في الحاضر (مزيج الثالثة + الثانية): لو حدث كذا في الماضي، لكان وضعي الآن مختلفاً (If + had + V3, S + would + V1).\n2) شرط حاضر/دائم ← نتيجة في الماضي (مزيج الثانية + الثالثة): لو لم تكن هذه صفتي الدائمة الآن، لما فعلت كذا في الماضي (If + V2/were, S + would have + V3).",
    formula: {
      affirmative: "Past→Now: If + S + had + V3, S + would + V1 (+ now) · Now→Past: If + S + V2/were, S + would have + V3",
      negative: "If + S + hadn't + V3, S + wouldn't + V1 · If + S + didn't/weren't ..., S + wouldn't have + V3",
      question: "Where would S + be now if + S + had + V3? · Would S + have + V3 if + S + V2?"
    },
    tip: "انتبه لعلامة التوقيت التي تكشف الشرطية المختلطة:\n• في النوع الأول (ماضٍ ← حاضر)، غالباً تجد كلمة مثل «now» أو «today» في جملة النتيجة: «If I had taken that job, I would live in Madrid now» (عكس النتيجة الماضية would have lived).\n• وفي النوع الثاني (حاضر ← ماضٍ)، يصف جزء (if) حقيقة شخصية أو صفة مستمرة حتى الآن: «If he weren't so afraid of heights, he would have climbed the tower yesterday».",
    examples: [
      {
        type: "+",
        en: "If I had studied medicine at university, I would be working in a hospital today.",
        ar: "لو كنتُ قد درست الطب في الجامعة، لكنتُ أعمل في مستشفى اليوم."
      },
      {
        type: "+",
        en: "If Omar spoke fluent French, he would have understood the guide yesterday.",
        ar: "لو كان عمر يتحدث الفرنسية بطلاقة، لكان قد فهم المرشد أمس."
      },
      {
        type: "-",
        en: "If we had not bought this house five years ago, we would not live in such a quiet area now.",
        ar: "لو لم نشترِ هذا المنزل قبل خمس سنوات، لما كنا نسكن في منطقة هادئة كهذه الآن."
      },
      {
        type: "-",
        en: "She would not have refused the offer last week if she were not so busy this semester.",
        ar: "لم تكن لترفض العرض الأسبوع الماضي لو لم تكن مشغولة جداً هذا الفصل الدراسي."
      },
      {
        type: "?",
        en: "How different would your life be now if you had chosen another career?",
        ar: "كم كانت حياتك ستكون مختلفة الآن لو كنتَ قد اخترتَ مساراً مهنياً آخر؟"
      },
      {
        type: "?",
        en: "Would they have canceled the trip if the car were more reliable?",
        ar: "هل كانوا سيلغون الرحلة لو كانت السيارة أكثر موثوقية؟"
      }
    ]
  },
  {
    id: "b2-passive-advanced",
    level: "B2",
    order: 7,
    titleAr: "المبني للمجهول في الأزمنة المتقدمة والأفعال الناقصة",
    titleEn: "Passive Voice: Continuous, Perfect & Modals",
    summary: "لا يقتصر المبني للمجهول على المضارع والماضي البسيطين؛ ففي مستوى B2 نبني للمجهول في أي زمن بإدخال الصيغة المناسبة من فعل الكينونة (be) قبل التصريف الثالث (V3):\n• المستمر (مضارع/ماضٍ): am/is/are/was/were + being + V3.\n• التام (مضارع/ماضٍ): have/has/had + been + V3.\n• الأفعال الناقصة والمستقبل: modal / will / going to + be + V3 (أو modal + have been + V3 للماضي).",
    formula: {
      affirmative: "Cont: S + is/was + being + V3 · Perf: S + has/had + been + V3 · Modal: S + can/must/will + be + V3",
      negative: "S + isn't/wasn't + being + V3 · S + hasn't/hadn't + been + V3 · S + can't/mustn't/won't + be + V3",
      question: "Is/Was + S + being + V3? · Has/Had + S + been + V3? · Should/Will + S + be + V3?"
    },
    tip: "انتبه لكلمتين جوهريتين لا يُستغنى عنهما في هذه الصيغ:\n1) لا تحذف «being» في المجهول المستمر؛ فـ «The road is repaired» تعني عموماً، أما «The road is being repaired» فتعني أن العمل جارٍ الآن لحظة الكلام.\n2) لا تخلط بين «being» و«been»: تأتي «being» بعد (am/is/are/was/were)، بينما تأتي «been» بعد (have/has/had).\n3) تذكّر وجود صيغة المجهول مع (need / want) رسمياً بـ «to be + V3»: «This report needs to be checked».",
    examples: [
      {
        type: "+",
        en: "The main bridge is being repaired this week, so traffic is slower.",
        ar: "يتم إصلاح الجسر الرئيسي هذا الأسبوع، لذا حركة المرور أبطأ."
      },
      {
        type: "+",
        en: "All the missing files have finally been recovered by the IT team.",
        ar: "تم أخيراً استعادة جميع الملفات المفقودة من قِبل فريق تقنية المعلومات."
      },
      {
        type: "-",
        en: "Important medical records must not be shared without patient consent.",
        ar: "يجب ألا تُشارك السجلات الطبية المهمة دون موافقة المريض."
      },
      {
        type: "-",
        en: "The new metro line had not been tested properly before the opening date.",
        ar: "لم يكن خط المترو الجديد قد اختُبر بشكل سليم قبل موعد الافتتاح."
      },
      {
        type: "?",
        en: "Has the final schedule been sent to all participants yet?",
        ar: "هل أُرسل الجدول النهائي إلى جميع المشاركين بعد؟"
      },
      {
        type: "?",
        en: "Should this urgent message be translated into English today?",
        ar: "هل ينبغي أن تُترجم هذه الرسالة العاجلة إلى الإنجليزية اليوم؟"
      }
    ]
  },
  {
    id: "b2-non-defining-relative",
    level: "B2",
    order: 8,
    titleAr: "جمل الوصل غير المحدِّدة",
    titleEn: "Non-defining Relative Clauses",
    summary: "تضيف جملة الوصل غير المحدِّدة معلومة إضافية جانبية عن اسم معروف ومحدد مسبقاً (اسم شخص أو مدينة أو شيء فريد أو مسبوق بصفة ملكية)، ويمكن حذفها دون أن يختل المعنى الأساسي للجملة.\nتُفصل دائماً بفواصل (,) عن بقية الجملة، كما يمكن استخدام «which» مع فاصلة قبلها للتعليق على مضمون الجملة السابقة بأكملها.",
    formula: {
      affirmative: "Specific Noun, + who / which / whose / where + Extra Info, + Main Verb ...",
      negative: "Specific Noun, + who / which + Aux + not + Verb, + Main Verb ...",
      question: "Main Question + Specific Noun, + who / which + Extra Info?"
    },
    tip: "احفظ ثلاثة قيود صارمة في جمل الوصل غير المحدِّدة:\n1) لا يجوز أبداً استخدام «that» بدلاً من «who» أو «which» بعد الفاصلة! قل «My brother, who lives in Amman,» وليس «, that lives».\n2) لا يجوز حذف ضمير الوصل أبداً حتى لو كان مفعولاً به.\n3) الفواصل تغير المعنى أحياناً؛ فبدون فواصل «My sister who lives in Dubai» تعني أن لدي أكثر من أخت وأنا أحدد التي في دبي، أما بالفواصل «My sister, who lives in Dubai,» فتعني أن لدي أختاً واحدة فقط وأضيف معلومة عنها.",
    examples: [
      {
        type: "+",
        en: "Dr. Tariq, who has taught physics for twenty years, is retiring this June.",
        ar: "الدكتور طارق، الذي درّس الفيزياء لعشرين عاماً، سيتقاعد في شهر يونيو هذا."
      },
      {
        type: "+",
        en: "They arrived half an hour early, which gave us plenty of time to talk.",
        ar: "وصلوا قبل الموعد بنصف ساعة، مما منحنا وقتاً وافياً للحديث."
      },
      {
        type: "-",
        en: "The old museum, which has not been renovated since 1995, will close next month.",
        ar: "المتحف القديم، الذي لم يُرمم منذ عام 1995، سيغلق الشهر القادم."
      },
      {
        type: "-",
        en: "My neighbor, whose car wasn't working yesterday, asked me for a ride.",
        ar: "جاري، الذي لم تكن سيارته تعمل أمس، طلب مني توصيلة."
      },
      {
        type: "?",
        en: "Did you stay at the Seaside Hotel, where my parents celebrated their anniversary?",
        ar: "هل أقمتم في فندق سيسايد، حيث احتفل والداي بذكرى زواجهما؟"
      },
      {
        type: "?",
        en: "Have you spoken to Nadia, who usually organizes the annual conference?",
        ar: "هل تحدثتَ إلى نادية، التي تنظم المؤتمر السنوي عادةً؟"
      }
    ]
  },
  {
    id: "b2-advanced-reported-speech",
    level: "B2",
    order: 9,
    titleAr: "الكلام المنقول المتقدم والأفعال الناقلة",
    titleEn: "Advanced Reported Speech & Reporting Verbs",
    summary: "في مستوى B2 نتجاوز تكرار (said / told) إلى أفعال ناقلة دقيقة تختصر نية المتكلم وموقفه، ولكل مجموعة أفعال تركيب نحوي خاص يتبعها:\n• «Verb + (not) to + V1»: مثل (agree, offer, promise, refuse, threaten).\n• «Verb + Object + (not) to + V1»: مثل (advise, encourage, remind, warn, persuade, invite).\n• «Verb + V-ing»: مثل (admit, deny, suggest, recommend, apologize for, insist on).\nكما تبقى بعض الحالات دون تغيير للزمن إذا كانت الحقيقة لا تزال قائمة أو مع (would, could, should, might).",
    formula: {
      affirmative: "S + agreed/promised + to + V1 · S + advised/warned + Obj + to + V1 · S + suggested/denied + V-ing",
      negative: "S + refused + to + V1 · S + warned + Obj + not to + V1 · S + denied + V-ing",
      question: "Did S + advise + Obj + to + V1? · Why did S + refuse + to + V1?"
    },
    tip: "احذر الأخطاء الشائعة في أنماط الأفعال الناقلة:\n1) «suggest» و«recommend» لا يأتي بعدهما (شخص + to + مصدر)؛ فلا تقل «He suggested me to go» بل قل «He suggested going» أو «He suggested that I (should) go».\n2) «explain» لا تأخذ مفعولاً شخصياً مباشرة؛ قل «She explained the problem to me» وليس «explained me».\n3) «apologize» يتبعها «for + V-ing» (He apologized for arriving late)، بينما «blame / accuse» يتبعها «شخص + for / of + V-ing».",
    examples: [
      {
        type: "+",
        en: "The doctor advised him to reduce his daily screen time before sleep.",
        ar: "نصحه الطبيب بتقليل وقت استخدام الشاشة اليومي قبل النوم."
      },
      {
        type: "+",
        en: "She suggested taking the coastal road to enjoy the morning view.",
        ar: "اقترحت سلوك الطريق الساحلي للاستمتاع بالمنظر الصباحي."
      },
      {
        type: "-",
        en: "The witness denied seeing anyone leave the building after midnight.",
        ar: "أنكر الشاهد رؤية أي شخص يغادر المبنى بعد منتصف الليل."
      },
      {
        type: "-",
        en: "Our guide warned us not to wander off the marked forest trail.",
        ar: "حذّرنا مرشدنا ألا نبتعد عن مسار الغابة المحدد."
      },
      {
        type: "?",
        en: "Did your manager agree to extend the project deadline until Monday?",
        ar: "هل وافق مديرك على تمديد الموعد النهائي للمشروع حتى يوم الاثنين؟"
      },
      {
        type: "?",
        en: "Did Rami apologize for forgetting to bring the signed forms?",
        ar: "هل اعتذر رامي عن نسيانه إحضار النماذج الموقعة؟"
      }
    ]
  },
  {
    id: "b2-past-modals-deduction-regret",
    level: "B2",
    order: 10,
    titleAr: "الاستنتاج والندم واللوم في الماضي",
    titleEn: "Modals of Past Deduction, Regret & Criticism",
    summary: "للتعليق على أحداث ماضية انتهت، نجمع بين الفعل الناقص و(have + V3) حسب الغرض:\n• الاستنتاج القوي في الماضي: «must have + V3» (لا بد أنه حدث) وعكسها «can't / couldn't have + V3» (مستحيل أنه حدث).\n• الاحتمال في الماضي: «might / may / could have + V3» (ربما حدث).\n• الندم أو اللوم والنقد: «should have + V3» (كان ينبغي أن يحدث ولكنه لم يحدث)، و«shouldn't have + V3» (لم يكن ينبغي أن يحدث ولكنه حدث).",
    formula: {
      affirmative: "S + must / might / may / could / should + have + V3",
      negative: "S + can't / couldn't + have + V3 (impossible) · S + shouldn't / might not + have + V3",
      question: "Could + S + have + V3? · Should + S + have + V3?"
    },
    tip: "انتبه لثلاثة فروق دقيقة في المعنى:\n1) «must have + V3» تفيد الاستنتاج المبني على دليل في الماضي، وليس الإلزام؛ فالإلزام في الماضي هو «had to + V1».\n2) «could have + V3» تعني أحياناً أن الفرصة كانت متاحة في الماضي لكنك لم تستغلها (I could have won, but I slowed down).\n3) لا تستبدل «can't have + V3» بـ «mustn't have»؛ فالمستحيل في الماضي يُعبّر عنه بـ «can't / couldn't have + V3» فقط.",
    examples: [
      {
        type: "+",
        en: "The ground is soaked; it must have rained heavily overnight.",
        ar: "الأرض مبللة تماماً؛ لا بد أنها أمطرت بغزارة طوال الليل."
      },
      {
        type: "+",
        en: "I should have backed up my photos before resetting the phone.",
        ar: "كان ينبغي أن أنسخ صوري احتياطياً قبل إعادة ضبط الهاتف."
      },
      {
        type: "-",
        en: "He cannot have written that email; he does not even speak Italian.",
        ar: "مستحيل أن يكون قد كتب تلك الرسالة؛ هو لا يتحدث الإيطالية أصلاً."
      },
      {
        type: "-",
        en: "You should not have spoken so harshly during the family discussion.",
        ar: "لم يكن ينبغي لك أن تتحدث بهذه القسوة أثناء النقاش العائلي."
      },
      {
        type: "?",
        en: "Where could I have left my reading glasses this morning?",
        ar: "أين يُحتمل أنني تركت نظارة القراءة هذا الصباح؟"
      },
      {
        type: "?",
        en: "Might they have taken an earlier train without telling us?",
        ar: "هل يُحتمل أنهم استقلوا قطاراً أبكر دون إخبارنا؟"
      }
    ]
  },
  {
    id: "b2-used-to-be-get-used-to",
    level: "B2",
    order: 11,
    titleAr: "الفروق الدقيقة بين used to و be/get used to",
    titleEn: "Used to vs. Be / Get Used to",
    summary: "تتشابه هذه التراكيب الثلاثة في الشكل لكنها تختلف جذرياً في المعنى والتركيب النحوي:\n1) «used to + V1»: تدل على عادة أو وضع ماضٍ انتهى الآن.\n2) «be used to + Noun / Pronoun / V-ing»: تعني «معتاد على» وتصف وضعاً مألوفاً وسهلاً حالياً (أو في الماضي/المستقبل مع تغير be).\n3) «get used to + Noun / Pronoun / V-ing»: تعني «يعتاد بالتدريج على» وتصف عملية التكيّف مع شيء جديد أو صعب في البداية.",
    formula: {
      affirmative: "S + used to + V1 · S + am/is/are + used to + V-ing/Noun · S + get/getting + used to + V-ing/Noun",
      negative: "S + didn't use to + V1 · S + am/is/are not + used to + V-ing · S + cannot get used to + V-ing",
      question: "Did S + use to + V1? · Are you used to + V-ing? · Have you got used to + V-ing?"
    },
    tip: "انتبه لأكبر فخ نحوي هنا:\nفي «used to»، كلمة (to) هي أداة المصدر لذا يتبعها فعل مجرد (V1): «I used to drive».\nأما في «be used to» و«get used to»، فكلمة (to) هي حرف جر! ولذلك يجب أن يتبعها اسم أو ضمير أو فعل مضاف إليه (-ing) وليس مصدراً مجرداً: نقول «I am used to driving on the left» وليس «to drive».",
    examples: [
      {
        type: "+",
        en: "Moving to a busy capital was tough at first, but I slowly got used to the noise.",
        ar: "كان الانتقال إلى عاصمة مزدحمة صعباً في البداية، لكنني اعتدتُ تدريجياً على الضجيج."
      },
      {
        type: "+",
        en: "Doctors are used to working long shifts under high pressure.",
        ar: "الأطباء معتادون على العمل في نوبات طويلة تحت ضغط عالٍ."
      },
      {
        type: "-",
        en: "We did not use to check news on smartphones twenty years ago.",
        ar: "لم نكن معتادين على متابعة الأخبار عبر الهواتف الذكية قبل عشرين عاماً."
      },
      {
        type: "-",
        en: "She still cannot get used to waking up before five in winter.",
        ar: "هي ما زالت لا تستطيع الاعتياد على الاستيقاظ قبل الخامسة في الشتاء."
      },
      {
        type: "?",
        en: "Are you used to speaking English all day at your new workplace?",
        ar: "هل أنت معتاد على التحدث بالإنجليزية طوال اليوم في مكان عملك الجديد؟"
      },
      {
        type: "?",
        en: "How long did it take you to get used to living in a colder climate?",
        ar: "كم استغرق منك الأمر لتعتاد على العيش في مناخ أبرد؟"
      }
    ]
  },
  {
    id: "b2-wish-if-only-advanced",
    level: "B2",
    order: 12,
    titleAr: "التمني والافتراضات والتراكيب المتقدمة",
    titleEn: "Wish / If only & Advanced Structures",
    summary: "نستخدم «wish» و«If only» (يا ليت / لو فقط — وهي أقوى عاطفياً) للتعبير عن التمني أو الندم، حيث يرجع الزمن خطوة للوراء ليدل على أن الواقع عكس ما نتمنى:\n• لتمني تغيير وضع غير مرغوب في الحاضر: wish / If only + ماضٍ بسيط (أو were / could).\n• للندم على حدث انتهى في الماضي: wish / If only + ماضٍ تام (had + V3).\n• للانزعاج من تصرف يكرره شخص آخر أو رغبة في تغييره الآن: wish / If only + would + V1.\nكما تُستخدم صيغ متقدمة بنفس الفكرة مثل «It's (high) time + S + V2» (حان الوقت لأن...) و«I'd rather + S + V2» (أفضّل لو أنك...).",
    formula: {
      affirmative: "Present: S + wish / If only + S + V2/were · Past Regret: + S + had + V3 · Annoyance: + S + would + V1",
      negative: "S + wish / If only + S + didn't/weren't ... · + S + hadn't + V3 · + S + wouldn't + V1",
      question: "Do you ever wish + S + V2/had + V3? · Don't you think it's time + S + V2?"
    },
    tip: "احفظ أربع قواعد دقيقة لتجنب أخطاء مستوى B2:\n1) لا نستخدم «I wish I would» مع الفاعل نفسه (I... would)؛ للتمني عن نفسك في الحاضر استخدم «could» أو الماضي البسيط (I wish I could play the piano)، واستخدم «would» عندما تتمنى من شخص أو شيء آخر أن يتوقف عن إزعاجك (I wish it would stop raining).\n2) في «It's high time you started» الفعل في الماضي البسيط، لكن المعنى يشير إلى ضرورة التصرف الآن.\n3) لاحظ الفرق بين «I'd rather + V1» (أفضّل أنا أن أفعل) و«I'd rather you + V2» (أفضّل أن تفعل أنت).",
    examples: [
      {
        type: "+",
        en: "I wish I had more free time to practice calligraphy every afternoon.",
        ar: "أتمنى لو كان لدي وقت فراغ أكبر لأتدرب على الخط كل عصر."
      },
      {
        type: "+",
        en: "If only we had booked the ferry tickets earlier, we would have saved half the cost.",
        ar: "يا ليتنا حجزنا تذاكر العبّارة أبكر، لكنا وفرنا نصف التكلفة."
      },
      {
        type: "-",
        en: "I wish my upstairs neighbor would not play loud music past midnight.",
        ar: "أتمنى لو أن جاري في الطابق العلوي لا يشغّل موسيقى صاخبة بعد منتصف الليل."
      },
      {
        type: "-",
        en: "He wishes he had not spoken angrily before hearing the full explanation.",
        ar: "هو يتمنى لو لم يتحدث بغضب قبل سماع التفسير الكامل."
      },
      {
        type: "?",
        en: "Don't you think it is high time we replaced these worn-out tires?",
        ar: "ألا تعتقد أنه قد آن الأوان لأن نستبدل هذه الإطارات المهترئة؟"
      },
      {
        type: "?",
        en: "Would you rather we postponed the discussion until everyone arrives?",
        ar: "هل تفضّل أن نؤجل النقاش حتى يصل الجميع؟"
      }
    ]
  }
]);

/* أفق — تمارين القواعد: 3 أسئلة لكل درس. الصيغة: [السؤال, [الصحيح, خطأ1, خطأ2], الشرح] والتبديل عشوائي وقت العرض */
window.AFAQ_GRAMMAR_QUIZ={
"a1-pronouns-possessives":[
["My sister loves ___ job.",["her","she","hers"],"صفة الملكية «her» تأتي قبل الاسم."],
["Ali and Sam are my friends. ___ live near me.",["They","Them","Their"],"ضمير الفاعل للجمع الغائب هو «They»."],
["The cat is drinking ___ milk.",["its","it's","it"],"«its» للملكية، أما «it's» فاختصار it is."]],
"a1-verb-to-be":[
["She ___ a teacher.",["is","am","are"],"مع he / she / it نستخدم «is»."],
["They ___ at home now.",["are","is","am"],"مع they / we / you نستخدم «are»."],
["___ you tired?",["Are","Is","Am"],"في السؤال نقدّم الفعل: Are you ...?"]],
"a1-demonstratives-plurals":[
["I have two ___.",["boxes","boxs","box"],"الأسماء المنتهية بـ x تأخذ es في الجمع."],
["(I hold keys in my hand) ___ are my keys.",["These","This","That"],"للقريب والجمع نستخدم «These»."],
["(far away) ___ house is very big.",["That","This","These"],"للبعيد والمفرد نستخدم «That»."]],
"a1-articles-nouns":[
["I need ___ umbrella.",["an","a","some"],"umbrella يبدأ بصوت حرف علة فنستخدم «an»."],
["We don't have ___ milk.",["any","a","many"],"milk غير معدود، والنفي يأخذ «any»."],
["She has ___ sister and two brothers.",["a","an","many"],"sister مفرد يبدأ بحرف ساكن فنستخدم «a»."]],
"a1-there-is-are":[
["There ___ three chairs in the room.",["are","is","be"],"الجمع يأخذ «There are»."],
["___ there a bank near here?",["Is","Are","Do"],"السؤال للمفرد: Is there ...?"],
["There ___ any milk in the fridge.",["isn't","aren't","doesn't"],"milk غير معدود فنستخدم «isn't»."]],
"a1-have-has-possessive-s":[
["He ___ a new bike.",["has","have","haves"],"مع he / she / it نستخدم «has»."],
["This is Sara___ car.",["'s","s","'"],"الملكية تُكتب بـ 's بعد الاسم."],
["They ___ two children.",["have","has","having"],"مع they نستخدم «have»."]],
"a1-present-simple":[
["My brother ___ football every Friday.",["plays","play","playing"],"مع المفرد الغائب نضيف s للفعل."],
["She ___ not like coffee.",["does","do","is"],"النفي مع she يكون does not + الفعل الأصلي."],
["___ he work in a bank?",["Does","Do","Is"],"السؤال مع he يبدأ بـ Does."]],
"a1-adverbs-frequency":[
["She ___ late for work.",["is never","never is","does never"],"ظرف التكرار يأتي بعد فعل to be."],
["I ___ drink tea in the morning.",["always","am always","always is"],"ظرف التكرار يأتي قبل الفعل العادي."],
["اختر الجملة الصحيحة:",["He usually walks to school.","He walks usually to school.","Usually he to walks school."],"ظرف التكرار قبل الفعل العادي."]],
"a1-prepositions-time-place":[
["The class starts ___ 8 o'clock.",["at","in","on"],"مع الساعة نستخدم «at»."],
["My birthday is ___ July.",["in","on","at"],"مع الشهور نستخدم «in»."],
["We meet ___ Monday.",["on","in","at"],"مع أيام الأسبوع نستخدم «on»."]],
"a1-can-ability-requests":[
["I ___ swim, but I can't dive.",["can","cans","am can"],"can لا يتغير مع أي ضمير."],
["___ you help me, please?",["Can","Do","Are"],"للطلب المهذب نقول: Can you ...?"],
["She can't ___ the answer.",["find","finds","to find"],"بعد can نستخدم الفعل الأصلي بدون to."]],
"a1-imperatives":[
["___ the door, please. It's cold.",["Close","Closing","To close"],"الأمر يبدأ بالفعل الأصلي."],
["___ run in the corridor!",["Don't","Not","No"],"النهي: Don't + الفعل."],
["___ us a story, Dad.",["Tell","Telling","Tells"],"الأمر بالفعل الأصلي بدون s."]],
"a1-present-continuous":[
["I ___ a letter now.",["am writing","write","writes"],"الحدث الجاري الآن: am / is / are + ing."],
["They ___ TV at the moment.",["are watching","watch","is watching"],"مع they نستخدم are + ing."],
["___ she studying?",["Is","Does","Are"],"السؤال: Is she + ing؟"]],
"a2-past-simple":[
["We ___ to Aden last year.",["went","go","goed"],"go فعل شاذ ماضيه went."],
["She did not ___ me yesterday.",["call","called","calls"],"بعد did not نستخدم الفعل الأصلي."],
["___ you see the match?",["Did","Do","Were"],"سؤال الماضي البسيط يبدأ بـ Did."]],
"a2-present-cont-vs-simple":[
["He ___ at the office every day.",["works","is working","work"],"العادة المتكررة: مضارع بسيط."],
["Look! The baby ___.",["is sleeping","sleeps","sleep"],"Look! تدل على حدث جارٍ الآن."],
["Be quiet! Dad ___ on the phone.",["is talking","talks","talk"],"حدث يجري الآن: مضارع مستمر."]],
"a2-past-continuous":[
["At 9 last night, I ___ a film.",["was watching","watched","were watching"],"حدث جارٍ في وقت محدد بالماضي."],
["They ___ when the rain started.",["were playing","was playing","play"],"مع they نستخدم were + ing."],
["What ___ you doing at noon?",["were","was","did"],"مع you نستخدم were."]],
"a2-past-simple-vs-cont":[
["I ___ when the phone rang.",["was sleeping","slept","sleep"],"الحدث الطويل الجاري يُعبَّر عنه بالماضي المستمر."],
["While she ___ dinner, he arrived.",["was cooking","cooked","cooks"],"مع While نستخدم الماضي المستمر غالباً."],
["He ___ his key while he was running.",["lost","was losing","loses"],"الحدث القصير المقاطِع: ماضٍ بسيط."]],
"a2-future-forms":[
["Look at the sky! It ___ rain.",["is going to","goes to","will to"],"التوقع من دليل واضح: going to."],
["I'm tired. I think I ___ go to bed.",["will","am go","going"],"القرار اللحظي: will."],
["We ___ our cousins tomorrow; we have tickets.",["are visiting","visit","visited"],"الخطة المرتبة: مضارع مستمر للمستقبل."]],
"a2-comparatives-superlatives":[
["This bag is ___ than that one.",["cheaper","more cheap","cheapest"],"الصفة القصيرة تأخذ er في المقارنة."],
["She is the ___ student in class.",["smartest","smarter","most smart"],"للتفضيل نضيف est للصفة القصيرة."],
["This book is ___ than the first one.",["more interesting","interestinger","most interesting"],"الصفة الطويلة تأخذ more."]],
"a2-adverbs-as-as":[
["He speaks English very ___.",["well","good","goodly"],"ظرف الصفة good هو well."],
["She runs as ___ as her brother.",["fast","faster","fastest"],"في as ... as نستخدم الصفة كما هي."],
["The test was easy; he answered ___.",["quickly","quick","quickness"],"ظرف الحال يأخذ ly عادة."]],
"a2-quantifiers":[
["How ___ water do you drink?",["much","many","few"],"water غير معدود فنستخدم much."],
["There are ___ people in the hall.",["a lot of","much","a little"],"people معدود، و a lot of تصلح."],
["I need ___ sugar in my tea.",["a little","a few","many"],"sugar غير معدود فنستخدم a little."]],
"a2-modals-obligation":[
["You ___ wear a seatbelt. It's the law.",["must","mustn't","don't have to"],"الإلزام القوي: must."],
["You ___ bring food. We have enough.",["don't have to","mustn't","must"],"don't have to = ليس ضرورياً."],
["You ___ smoke here. It's forbidden.",["mustn't","don't have to","should"],"mustn't = ممنوع."]],
"a2-prepositions-expanded":[
["The bird flew ___ the window.",["out of","out","outside"],"الحركة للخارج: out of."],
["He has lived here ___ 2015.",["since","for","during"],"since مع نقطة بداية محددة."],
["We walked ___ the bridge to the other side.",["across","between","among"],"across = عبر."]],
"a2-pronouns-reflexive":[
["She hurt ___ while cooking.",["herself","her","hers"],"الفاعل والمفعول نفس الشخص: ضمير انعكاسي."],
["That bag is Sara's. It's ___.",["hers","her","herself"],"ضمير الملكية hers يغني عن الاسم."],
["Please call ___ tomorrow.",["me","I","myself"],"بعد الفعل نستخدم ضمير المفعول me."]],
"a2-conditionals-0-1":[
["If it ___ tomorrow, we will stay home.",["rains","will rain","rain"],"بعد If في الشرط الأول: مضارع بسيط."],
["If you mix red and blue, you ___ purple.",["get","will got","getting"],"الحقيقة العامة: مضارع في الجملتين."],
["I ___ you if I find your phone.",["will call","would call","called"],"نتيجة الشرط الأول: will + فعل."]],
"b1-present-perfect-simple":[
["I ___ my keys. I can't find them.",["have lost","has lost","have losing"],"نتيجة حالية لحدث ماضٍ: have + V3."],
["He has never ___ sushi.",["eaten","ate","eat"],"بعد has نستخدم التصريف الثالث eaten."],
["___ you ever visited Egypt?",["Have","Did","Are"],"للتجارب: Have you ever + V3؟"]],
"b1-present-perfect-markers":[
["I have lived here ___ ten years.",["for","since","ago"],"for مع مدة زمنية."],
["She has worked here ___ 2019.",["since","for","during"],"since مع نقطة بداية."],
["Have you finished ___?",["yet","already","since"],"yet في السؤال والنفي."]],
"b1-present-perfect-vs-past":[
["I ___ him yesterday.",["saw","have seen","have saw"],"yesterday وقت محدد فنستخدم الماضي البسيط."],
["We ___ in London for five years. We still live there.",["have lived","lived","are lived"],"ما زال مستمراً: مضارع تام."],
["When ___ you buy this car?",["did","have","do"],"When مع حدث ماضٍ محدد تأخذ did."]],
"b1-present-perfect-continuous":[
["I ___ for an hour.",["have been waiting","has been waiting","have been wait"],"التركيز على الاستمرار: have been + ing."],
["She is tired because she ___ all day.",["has been working","have been working","is been working"],"مع she نستخدم has been."],
["How long ___ you been studying English?",["have","has","did"],"مع you نستخدم have."]],
"b1-conditionals-1-2":[
["If I ___ rich, I would travel the world.",["were","am","will be"],"الشرط الثاني (خيالي): If + ماضٍ."],
["If it doesn't rain, we ___ to the beach.",["will go","would go","went"],"الشرط الأول (محتمل): will."],
["She would help you if she ___ time.",["had","has","will have"],"في الشرط الثاني نستخدم الماضي بعد If."]],
"b1-passive-present-past":[
["English ___ in many countries.",["is spoken","speaks","is speak"],"المبني للمجهول: be + V3."],
["The window ___ yesterday.",["was broken","were broken","has broke"],"الماضي المجهول للمفرد: was + V3."],
["These cars ___ in Japan.",["are made","is made","make"],"الجمع في المضارع المجهول: are + V3."]],
"b1-defining-relative-clauses":[
["The woman ___ lives next door is a nurse.",["who","which","whose"],"who للأشخاص كفاعل."],
["This is the book ___ I told you about.",["that","who","where"],"that تصلح للأشياء."],
["That is the man ___ car was stolen.",["whose","who","which"],"whose للملكية."]],
"b1-reported-speech":[
["He said, “I am tired.” → He said that he ___ tired.",["was","is","am"],"ننقل خطوة للماضي: am → was."],
["She said, “I will call you.” → She said she ___ call me.",["would","will","can"],"will → would في الكلام المنقول."],
["“Where do you live?” → He asked me where I ___.",["lived","did live","do live"],"السؤال المنقول: ترتيب خبري + ماضٍ."]],
"b1-modals-deduction":[
["The lights are off and the door is locked. They ___ be at home.",["can't","must","will"],"can't = استنتاج قوي بالنفي."],
["She has been working all day. She ___ be tired.",["must","can't","mustn't"],"must = استنتاج قوي بالإثبات."],
["I'm not sure, but it ___ rain later.",["might","must","can't"],"might = احتمال ضعيف."]],
"b1-used-to":[
["I ___ play football when I was a child.",["used to","use to","am used to"],"used to لعادة ماضية انتهت."],
["Did you ___ live in Aden?",["use to","used to","using to"],"بعد did نعود إلى use to."],
["He ___ smoke, but now he doesn't.",["used to","is used to","uses to"],"عادة قديمة توقفت."]],
"b1-gerunds-infinitives":[
["I enjoy ___ English.",["studying","to study","study"],"enjoy تأتي بعدها صيغة ing."],
["She decided ___ a new job.",["to find","finding","find"],"decide تأتي بعدها to + فعل."],
["He is good at ___ pictures.",["drawing","to draw","draw"],"بعد حرف الجر نستخدم ing."]],
"b1-linking-words":[
["___ it was raining, we went out.",["Although","Despite","Because of"],"Although + جملة كاملة للتناقض."],
["She stayed home ___ the rain.",["because of","because","although"],"because of + اسم."],
["I study hard ___ I can pass the exam.",["so that","because of","despite"],"so that للغرض والنتيجة."]],
"b2-past-perfect-simple":[
["When I arrived, the film ___ already started.",["had","has","have"],"حدث سبق حدثاً ماضياً: had + V3."],
["She said she ___ the report before the meeting.",["had finished","has finished","have finished"],"أسبق من الماضي في الكلام المنقول."],
["After he ___ dinner, he went out.",["had eaten","has eaten","eating"],"الحدث الأول يأخذ الماضي التام."]],
"b2-past-perfect-continuous":[
["He was tired because he ___ all night.",["had been working","has been working","was been working"],"استمرار سبق حدثاً ماضياً."],
["They ___ for two hours when it started to rain.",["had been walking","have been walking","had walk"],"had been + ing."],
["I ___ waiting long when the bus came.",["hadn't been","haven't been","wasn't been"],"النفي: hadn't been + ing."]],
"b2-past-perfect-vs-simple-cont":[
["When I got home, my mother ___ dinner. It was ready.",["had cooked","was cooking","cooks"],"الطبخ انتهى قبل وصولي."],
["I ___ TV when the lights went out.",["was watching","had watched","had been watched"],"الحدث الجاري وقت المقاطعة."],
["By the time we arrived, they ___ left.",["had","were","have"],"By the time + ماضٍ → had + V3."]],
"b2-future-perfect-continuous":[
["By 2030, I ___ my degree.",["will have finished","will finish","will be finish"],"ينتهي قبل زمن مستقبلي: will have + V3."],
["This time tomorrow, I ___ on the beach.",["will be lying","will lie","will have lain"],"حدث جارٍ في وقت مستقبلي."],
["By next June, she ___ here for ten years.",["will have worked","will be work","has worked"],"will have + V3 مع By + وقت."]],
"b2-third-conditional-review":[
["If I ___ harder, I would have passed.",["had studied","studied","would study"],"الشرط الثالث: If + had + V3."],
["She ___ the job if she had applied.",["would have got","would get","had got"],"النتيجة: would have + V3."],
["If they ___ earlier, they wouldn't have missed the train.",["had left","left","would leave"],"الشرط الثالث لا يستخدم would بعد If."]],
"b2-mixed-conditionals":[
["If I had taken that job, I ___ rich now.",["would be","would have been","will be"],"شرط ماضٍ ونتيجة حاضرة: would + فعل."],
["I'm not rich now because I didn't invest. If I ___, I'd be rich.",["had invested","invested","would invest"],"الجزء الماضي: had + V3."],
["If he were more careful, he ___ the glass yesterday.",["wouldn't have broken","wouldn't break","won't break"],"صفة حالية ونتيجة ماضية."]],
"b2-passive-advanced":[
["The house ___ right now.",["is being painted","is painted","has painting"],"المستمر المجهول: is being + V3."],
["The letter has already ___.",["been sent","sent","being sent"],"التام المجهول: has been + V3."],
["The work must ___ by Friday.",["be finished","finished","being finished"],"بعد must: be + V3."]],
"b2-non-defining-relative":[
["My brother, ___ lives in Dubai, is visiting us.",["who","that","which"],"في غير المحدِّدة لا تُستخدم that."],
["Sana'a, ___ is the capital, is very old.",["which","that","who"],"which للأشياء مع الفاصلتين."],
["اختر الجملة الصحيحة:",["Paris, which is in France, is beautiful.","Paris, that is in France, is beautiful.","Paris which, is in France is beautiful."],"جملة الوصل غير المحدِّدة بين فاصلتين وبـ which."]],
"b2-advanced-reported-speech":[
["“Don't touch it,” he said. → He ___ me not to touch it.",["told","said","explained"],"told + مفعول + to."],
["She ___ stealing the money.",["denied","refused","suggested"],"deny + ing."],
["He ___ to help us.",["offered","suggested","denied"],"offer + to + فعل."]],
"b2-past-modals-deduction-regret":[
["I ___ studied more. I failed the test.",["should have","should","must be"],"الندم على الماضي: should have + V3."],
["His car is gone. He ___ left already.",["must have","must","should be"],"استنتاج قوي عن الماضي."],
["You ___ told me earlier! I was worried.",["could have","could","can"],"لوم على فعل لم يحدث."]],
"b2-used-to-be-get-used-to":[
["I'm used to ___ up early.",["getting","get","got"],"be used to + ing."],
["I ___ the cold weather now. It's fine.",["have got used to","used to","am use to"],"get used to = اعتاد تدريجياً."],
["He ___ live in a village, but now lives in a city.",["used to","is used to","gets used to"],"عادة ماضية انتهت."]],
"b2-wish-if-only-advanced":[
["I wish I ___ more free time.",["had","have","would have"],"التمني للحاضر: wish + ماضٍ."],
["I wish I ___ for the exam last week. I failed.",["had studied","studied","would study"],"الندم على الماضي: wish + had + V3."],
["If only he ___ listen!",["would","will","is"],"If only + would للتذمّر من سلوك."]]
};
