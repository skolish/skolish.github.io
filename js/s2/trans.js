/* Skolish — Translation training (original sentences). تانية ثانوي عام · الترم الأول */
window.TRANS=window.TRANS||{};
window.TRANS[2]={
title:"Translation Lab",ar:"معمل الترجمة — من الصفر للاحتراف (تانية ثانوي)",
rules:[
 ["🧭","Meaning first","اقرا الجملة كلها وافهم الفكرة الأول، وبعدين ترجم المعنى مش كلمة بكلمة."],
 ["🔄","Present continuous passive","is / are being + p.p. = «يجري / يتم … الآن» · New roads are being built = «يجري بناء طرق جديدة.»"],
 ["⏪","Past perfect","had + p.p. = «كان قد …» · had been + p.p. = «كان قد تم …»"],
 ["📏","Comparison","more … than = «أكثر … من» · the most … = «الأكثر …» · as … as = «بنفس قدر …» · The more …, the more … = «كلما … كلما …»"],
 ["❓","Tag questions","…, isn't it? / …, didn't they? = «… أليس كذلك؟»"],
 ["🔗","Relative clauses","who / which / that = «الذي / التي / الذين» · whose = «الذي … ـه» · where = «حيث / الذي … فيه»"],
 ["🌍","Fixed terms","Sustainable development = التنمية المستدامة · infrastructure = البنية التحتية · startup = شركة ناشئة · misinformation = المعلومات المضللة · soft skills = المهارات الشخصية"],
 ["✨","Exam trick","في سؤال الاختيار: استبعد اللي بيعكس الفاعل أو النفي أو بيغيّر الزمن أو المقارنة."]
],
levels:[
{id:"s2t1",icon:"🌱",t:"Level 1 · Clear sentences",ar:"المستوى الأول: جمل واضحة",
mcq:[
{q:"\"Egypt is a gateway between Africa and Europe.\"",o:["مصر بوابة بين أفريقيا وأوروبا.","أفريقيا بوابة مصر إلى أوروبا.","تغلق مصر بوابتها أمام أوروبا.","أوروبا أكبر من أفريقيا ومصر."],a:0},
{q:"«رواد الأعمال الشباب يخلقون فرص عمل جديدة.»",o:["Young entrepreneurs create new job opportunities.","Young people need new entrepreneurs.","New jobs create young entrepreneurs.","Entrepreneurs don't like young workers."],a:0},
{q:"\"Education is the cornerstone of development.\"",o:["التعليم هو حجر الأساس للتنمية.","التنمية تبني المدارس الحجرية.","التعليم أقل أهمية من التنمية.","حجر الأساس مصنوع في المدرسة."],a:0},
{q:"«يتتبع خبراء الأرصاد العواصف بالأقمار الصناعية.»",o:["Meteorologists track storms with satellites.","Satellites cause storms for meteorologists.","Storms destroy satellites every year.","Meteorologists build satellites in storms."],a:0},
{q:"\"Always verify a story before you share it.\"",o:["تحقق دائمًا من الخبر قبل أن تشاركه.","شارك الخبر دائمًا قبل أن تقرأه.","لا تشارك أي خبر أبدًا.","الأخبار دائمًا صحيحة."],a:0},
{q:"«المهارات الشخصية مهمة مثل المهارات الفنية.»",o:["Soft skills are as important as hard skills.","Hard skills are not important at all.","Soft skills are harder than hard skills.","Personal skills replace technical jobs."],a:0}],
write:[
{q:"Africa is rich in natural resources.",a:"أفريقيا غنية بالموارد الطبيعية.",d:"en"},
{q:"الصبر سر النجاح.",a:"Patience is the secret of success.",d:"ar"},
{q:"Clean water is a basic human right.",a:"المياه النظيفة حق أساسي من حقوق الإنسان.",d:"en"}]},
{id:"s2t2",icon:"🧩",t:"Level 2 · Grammar in translation",ar:"المستوى التاني: القواعد في الترجمة",
mcq:[
{q:"\"A new bridge is being built across the Nile.\"",o:["يجري الآن بناء كوبري جديد عبر النيل.","تم بناء كوبري جديد عبر النيل منذ سنوات.","سوف يبنون كوبري جديدًا العام القادم.","الكوبري الجديد يبني النيل."],a:0},
{q:"«كان المصنع قد أُغلق قبل أن نصل.»",o:["The factory had been closed before we arrived.","The factory closed after we had arrived.","We had closed the factory before it arrived.","The factory is being closed now."],a:0},
{q:"\"The more you read, the more you learn.\"",o:["كلما قرأت أكثر، تعلمت أكثر.","تقرأ أكثر مما تتعلم.","القراءة أكثر من التعلم.","لا تتعلم إذا قرأت كثيرًا."],a:0},
{q:"«هذا هو أخطر زلزال في تاريخ المدينة.»",o:["This is the most dangerous earthquake in the city's history.","This earthquake is more dangerous than the city.","The city is as dangerous as this earthquake.","This is a less dangerous earthquake in the city."],a:0},
{q:"\"You checked the source, didn't you?\"",o:["لقد تحققت من المصدر، أليس كذلك؟","لم تتحقق من المصدر، أليس كذلك؟","هل ستتحقق من المصدر؟","المصدر لم يتحقق منك."],a:0},
{q:"«المهندسة التي صممت المشروع فازت بجائزة.»",o:["The engineer who designed the project won a prize.","The engineer won the project which designed a prize.","The prize designed the engineer's project.","The engineer, whose prize won, designed it."],a:0},
{q:"\"After he had saved enough money, he started his own business.\"",o:["بعد أن ادّخر ما يكفي من المال، بدأ عمله الخاص.","بدأ عمله ثم ادّخر المال.","لم يدّخر أي مال لعمله.","سوف يبدأ عمله بعد أن يدّخر."],a:0},
{q:"«يتم تدريب المعلمين على أساليب حديثة هذا العام.»",o:["Teachers are being trained in modern methods this year.","Teachers are training modern methods this year.","Teachers had been trained last year.","Modern methods train the teachers."],a:0}],
write:[
{q:"Medical convoys are being sent to African countries.",a:"يجري إرسال قوافل طبية إلى الدول الأفريقية.",d:"en"},
{q:"كانت الشركة قد خسرت الكثير قبل أن تنجح.",a:"The company had lost a lot before it succeeded.",d:"ar"},
{q:"Cairo, which is Egypt's capital, is one of the largest cities in Africa.",a:"القاهرة، وهي عاصمة مصر، واحدة من أكبر المدن في أفريقيا.",d:"en"},
{q:"لا تصدق كل ما تراه على الإنترنت.",a:"Don't believe everything you see on the internet.",d:"ar"}]},
{id:"s2t3",icon:"🏆",t:"Level 3 · Pro (exam level)",ar:"المستوى التالت: احتراف (مستوى الامتحان)",
mcq:[
{q:"\"Sustainable development meets the needs of the present without harming future generations.\"",o:["التنمية المستدامة تلبي احتياجات الحاضر دون الإضرار بالأجيال القادمة.","الأجيال القادمة تحتاج إلى تنمية الحاضر فقط.","التنمية تضر الحاضر من أجل المستقبل.","لا تهتم التنمية المستدامة بالمستقبل."],a:0},
{q:"«تلعب وسائل الإعلام دورًا كبيرًا في تشكيل الرأي العام.»",o:["The media play a major role in shaping public opinion.","Public opinion plays a big role in the media.","The media don't affect public opinion.","Big roles are played by public media only."],a:0},
{q:"\"Early warning systems have saved thousands of lives.\"",o:["أنقذت أنظمة الإنذار المبكر آلاف الأرواح.","تسببت أنظمة الإنذار في فقدان الأرواح.","الأرواح أنقذت أنظمة الإنذار.","سوف تنقذ أنظمة الإنذار بعض الأرواح يومًا ما."],a:0},
{q:"«يبحث أصحاب العمل عن موظفين مرنين ويمكن الاعتماد عليهم.»",o:["Employers look for flexible and reliable employees.","Employees look for flexible employers only.","Employers don't rely on flexible people.","Reliable employers look for jobs."],a:0},
{q:"\"Strengthening ties with African countries benefits everyone.\"",o:["تعزيز العلاقات مع الدول الأفريقية يفيد الجميع.","الدول الأفريقية لا تحتاج إلى علاقات.","العلاقات القوية تضر بالجميع.","تفيد الدول الأفريقية مصر وحدها."],a:0},
{q:"«الشركات الناشئة هي محرك الاقتصاد الحديث.»",o:["Startups are the engine of the modern economy.","The modern economy stops startups.","Old companies are the startups of the economy.","Engines are made by modern startups."],a:0}],
write:[
{q:"Fake news spreads faster than the truth.",a:"تنتشر الأخبار الكاذبة أسرع من الحقيقة.",d:"en"},
{q:"يجب أن نستعد للكوارث الطبيعية قبل حدوثها.",a:"We must prepare for natural disasters before they happen.",d:"ar"},
{q:"Teamwork and communication are the keys to success in any job.",a:"العمل الجماعي والتواصل هما مفتاحا النجاح في أي وظيفة.",d:"en"}]}
]};
