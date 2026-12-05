/* Skolish · تانية ثانوي عام · Term 1 · Unit 3 — original Skolish content */
(function(){
const W={
sustainable:{e:"♻️",pos:"adj",ar:"مستدام",def:"able to continue for a long time without harming the environment or future generations",ex:"Sustainable development protects resources for our grandchildren.",exAr:"التنمية المستدامة بتحمي الموارد لأحفادنا."},
prosperity:{e:"🌟",pos:"n",ar:"ازدهار / رخاء",def:"the state of being successful and having enough money",ex:"Egypt Vision 2030 aims to build prosperity for all citizens.",exAr:"رؤية مصر ٢٠٣٠ بتهدف لبناء رخاء لكل المواطنين."},
pillar:{e:"🏛️",pos:"n",ar:"ركيزة / عمود",def:"a very important part that supports a system or idea",ex:"The strategy stands on three pillars: economy, society and environment.",exAr:"الاستراتيجية قايمة على تلات ركايز: الاقتصاد والمجتمع والبيئة."},
"social justice":{e:"⚖️",pos:"n",ar:"العدالة الاجتماعية",def:"fair treatment and equal chances for everyone in society",ex:"Free healthcare for the poor supports social justice.",exAr:"العلاج المجاني للفقرا بيدعم العدالة الاجتماعية."},
"quality of life":{e:"🏡",pos:"n",ar:"جودة الحياة",def:"how good and comfortable a person's life is",ex:"Clean water and good schools improve quality of life.",exAr:"المية النضيفة والمدارس الكويسة بتحسّن جودة الحياة."},
generation:{e:"👨‍👩‍👧‍👦",pos:"n",ar:"جيل",def:"all the people born and living at about the same time",ex:"We must protect the Nile for future generations.",exAr:"لازم نحمي النيل للأجيال الجاية."},
affordable:{e:"🏷️",pos:"adj",ar:"في متناول الإيد / سعره مناسب",def:"not too expensive; cheap enough for people to pay",ex:"The new flats are affordable for young families.",exAr:"الشقق الجديدة سعرها مناسب للأسر الشابة.",ant:"expensive"},
universal:{e:"🌐",pos:"adj",ar:"شامل / عام للجميع",def:"done by or available to all people",ex:"Universal health insurance covers every citizen.",exAr:"التأمين الصحي الشامل بيغطي كل مواطن."},
chronic:{e:"🩺",pos:"adj",ar:"مزمن",def:"(of an illness) lasting for a long time",ex:"Diabetes is a chronic disease.",exAr:"السكر مرض مزمن."},
equitable:{e:"🤲",pos:"adj",ar:"عادل / منصف",def:"fair and equal for everyone",ex:"The plan ensures equitable access to hospitals.",exAr:"الخطة بتضمن وصول عادل للمستشفيات.",syn:"fair"},
access:{e:"🔓",pos:"n / v",ar:"إمكانية الوصول / يصل",def:"the right or chance to use or reach something",ex:"Every child should have access to good education.",exAr:"كل طفل لازم يبقى عنده فرصة لتعليم كويس."},
vaccination:{e:"💉",pos:"n",ar:"تطعيم",def:"giving people a vaccine to protect them from a disease",ex:"The vaccination campaign reached millions of children.",exAr:"حملة التطعيم وصلت لملايين الأطفال."},
screening:{e:"🔬",pos:"n",ar:"فحص / كشف مبكر",def:"testing many people to find a disease early",ex:"Free screening detected thousands of early cases.",exAr:"الكشف المجاني اكتشف آلاف الحالات بدري."},
cornerstone:{e:"🧱",pos:"n",ar:"حجر الأساس",def:"the most important part on which something is built",ex:"Education is the cornerstone of development.",exAr:"التعليم حجر الأساس للتنمية."},
competitive:{e:"🏆",pos:"adj",ar:"تنافسي / قادر على المنافسة",def:"able to compete successfully with others",ex:"Egypt wants a competitive economy in world markets.",exAr:"مصر عاوزة اقتصاد قادر على المنافسة في الأسواق العالمية."},
sector:{e:"🏢",pos:"n",ar:"قطاع",def:"a part of the economy, such as health, industry or tourism",ex:"The tourism sector creates millions of jobs.",exAr:"قطاع السياحة بيوفّر ملايين الوظايف."},
memorization:{e:"🧠",pos:"n",ar:"الحفظ (الصم)",def:"learning something by repeating it until you remember it",ex:"Modern schools focus on understanding rather than memorization.",exAr:"المدارس الحديثة بتركّز على الفهم مش الحفظ."},
illiteracy:{e:"📖",pos:"n",ar:"الأمية",def:"not being able to read or write",ex:"The government aims to reduce illiteracy in rural areas.",exAr:"الحكومة بتهدف تقلل الأمية في الريف.",ant:"literacy"},
vocational:{e:"🔧",pos:"adj",ar:"مهني / فني",def:"teaching the skills needed for a particular job",ex:"Vocational schools train young technicians.",exAr:"المدارس الفنية بتدرّب فنيين شباب."},
"human capital":{e:"👥",pos:"n",ar:"رأس المال البشري",def:"the knowledge and skills of a country's people",ex:"Investing in education builds human capital.",exAr:"الاستثمار في التعليم بيبني رأس المال البشري."},
congestion:{e:"🚗",pos:"n",ar:"زحمة / اكتظاظ",def:"too many vehicles or people in one place",ex:"The new capital will reduce congestion in Cairo.",exAr:"العاصمة الجديدة هتقلل الزحمة في القاهرة."}
};
const X={
"Vision 2030":{e:"🎯",ar:"رؤية ٢٠٣٠",def:"Egypt's long-term development plan",ex:"Vision 2030 covers the economy, society and environment."},
"health insurance":{e:"🏥",ar:"تأمين صحي",def:"a system that pays for people's medical care",ex:"Health insurance protects families from high costs."},
"solar park":{e:"🔆",ar:"محطة طاقة شمسية",def:"a large area of solar panels producing electricity",ex:"Benban is one of the largest solar parks in the world."},
blog:{e:"💻",ar:"مدونة",def:"a website where someone writes regularly about a topic",ex:"She writes a blog about healthy food."},
vlog:{e:"📹",ar:"فلوج (مدونة فيديو)",def:"a video blog",ex:"His vlog about Aswan has thousands of views."},
reform:{e:"🛠️",ar:"إصلاح",def:"a change made to improve a system",ex:"Education reform takes many years."},
"civil society":{e:"🤝",ar:"المجتمع المدني",def:"organizations and groups that are not part of the government",ex:"Civil society helped design the plan."},
diabetes:{e:"🩸",ar:"مرض السكر",def:"a disease in which the body cannot control sugar levels",ex:"Screening helps find diabetes early."}
};
const VOCAB=[
{t:"Lesson 1 · Egypt Vision 2030",ar:"رؤية مصر ٢٠٣٠",keys:["sustainable","prosperity","pillar","social justice","quality of life","generation"]},
{t:"Lesson 2 · Better Healthcare",ar:"رعاية صحية أفضل",keys:["affordable","universal","chronic","equitable","access","vaccination","screening"]},
{t:"Lesson 3 · National Projects",ar:"مشروعات قومية",keys:["congestion"]},
{t:"Lesson 4 · Education Vision 2030",ar:"رؤية التعليم ٢٠٣٠",keys:["cornerstone","competitive","sector","memorization","illiteracy","vocational","human capital"]}
];
const READING=[
{id:"s2u3r1",kind:"read",title:"A Plan for Every Egyptian",ar:"خطة لكل مصري",g:"f",lines:[
["Egypt Vision 2030 is a long-term strategy that aims to improve people's lives in a fair and balanced way.","رؤية مصر ٢٠٣٠ استراتيجية طويلة المدى بتهدف لتحسين حياة الناس بشكل عادل ومتوازن."],
["It follows the principle of sustainable development: meeting today's needs without harming future generations.","بتمشي على مبدأ التنمية المستدامة: إننا نلبّي احتياجات النهارده من غير ما نضر الأجيال الجاية."],
["The strategy stands on three pillars: a strong economy, social justice and a healthy environment.","الاستراتيجية قايمة على تلات ركايز: اقتصاد قوي وعدالة اجتماعية وبيئة صحية."],
["It was designed carefully by the government together with experts, civil society and international partners.","اتصممت بعناية من الحكومة مع خبرا ومجتمع مدني وشركا دوليين."],
["Its goals are ambitious: better schools and hospitals, cleaner energy, affordable housing and more jobs for young people.","أهدافها طموحة: مدارس ومستشفيات أحسن، وطاقة أنضف، وسكن سعره مناسب، ووظايف أكتر للشباب."],
["Because of Egypt's unique location, the plan also gives the country a strong advantage in facing global changes.","وبسبب موقع مصر الفريد، الخطة كمان بتدي البلد ميزة قوية في مواجهة التغيرات العالمية."],
["However, no plan can succeed without the people. Every citizen can participate actively, for example by saving water, recycling and learning new skills.","لكن مفيش خطة تنجح من غير الناس. كل مواطن يقدر يشارك بشكل فعّال، مثلًا بإنه يوفّر المية ويعيد التدوير ويتعلم مهارات جديدة."]],
qs:[{q:"What is the main goal of Egypt Vision 2030?",o:["to improve people's lives in a fair and balanced way","to focus only on tourism","to depend only on foreign partners","to reduce education"],a:0},
{q:"What does sustainable development mean, according to the text?",o:["meeting today's needs without harming future generations","building as fast as possible","using all resources now","stopping all industry"],a:0},
{q:"Which is NOT one of the three pillars?",o:["military power","a strong economy","social justice","a healthy environment"],a:0},
{q:"Who designed the strategy?",o:["the government with experts, civil society and partners","only the government","only foreign investors","only university professors"],a:0},
{q:"The word 'carefully' in the text is ____ .",o:["an adverb of manner","an adjective","a noun","a verb"],a:0},
{q:"How can citizens participate, according to the writer?",o:["by saving water, recycling and learning new skills","by waiting for the government","by moving abroad","by buying more cars"],a:0}],
open:[{q:"Why does the writer say 'no plan can succeed without the people'?",a:"Because the goals depend on citizens' everyday behaviour, such as saving water, recycling and developing their skills."},
{q:"Which goal of Vision 2030 do you think is the most important? Why?",a:"Better schools, because education builds skills and creates a generation that can achieve all the other goals."}]},
{id:"s2u3r2",kind:"listen",title:"Egypt's Path to Better Healthcare",ar:"طريق مصر لرعاية صحية أفضل",g:"m",lines:[
["Egypt is working hard to become a regional leader in healthcare.","مصر بتشتغل بجد علشان تبقى رائدة إقليميًا في الرعاية الصحية."],
["The Universal Health Insurance System, launched in 2019, aims to give every citizen equitable access to quality care.","منظومة التأمين الصحي الشامل اللي اتطلقت سنة ٢٠١٩ بتهدف تدي كل مواطن وصول عادل لرعاية كويسة."],
["Through a national screening initiative, more than sixty million people have been checked for chronic diseases such as diabetes and high blood pressure.","من خلال مبادرة قومية للكشف، أكتر من ٦٠ مليون شخص اتكشف عليهم لأمراض مزمنة زي السكر والضغط."],
["Vaccination campaigns have also protected millions of children.","وحملات التطعيم كمان حمت ملايين الأطفال."],
["New hospitals are being built, and doctors are being trained to use modern technology.","مستشفيات جديدة بتتبني، والدكاترة بيتدربوا يستخدموا التكنولوجيا الحديثة."],
["The aim is clear: good healthcare should be affordable, not a luxury for the rich.","الهدف واضح: الرعاية الصحية الكويسة لازم تبقى في متناول الإيد، مش رفاهية للأغنيا."]],
qs:[{q:"What is Egypt working hard to become?",o:["a regional leader in healthcare","a tourist destination only","an oil exporter","a film centre"],a:0},
{q:"When was the Universal Health Insurance System launched?",o:["in 2019","in 2009","in 2025","in 1999"],a:0},
{q:"How many people have been screened for chronic diseases?",o:["more than sixty million","six thousand","six million","sixteen million"],a:0},
{q:"Which diseases are mentioned?",o:["diabetes and high blood pressure","colds and flu","broken bones","eye problems"],a:0},
{q:"According to the speaker, good healthcare should be ____ .",o:["affordable, not a luxury","only for the rich","expensive","private only"],a:0}]},
{id:"s2u3r3",kind:"listen",title:"Projects That Are Changing Egypt",ar:"مشروعات بتغيّر مصر",g:"f",lines:[
["The New Administrative Capital is being built to reduce congestion in Cairo.","العاصمة الإدارية الجديدة بتتبني علشان تقلل الزحمة في القاهرة."],
["In Aswan, Benban Solar Park, one of the largest in the world, produces clean electricity efficiently.","في أسوان، مجمع بنبان للطاقة الشمسية، من أكبر المجمعات في العالم، بينتج كهربا نضيفة بكفاءة."],
["The Suez Canal expansion was completed remarkably quickly, in only one year.","توسعة قناة السويس اتنفذت بسرعة مذهلة، في سنة واحدة بس."],
["New roads and bridges have made travelling between governorates much easier.","الطرق والكباري الجديدة خلّت السفر بين المحافظات أسهل بكتير."],
["Together, these projects are strongly positioning Egypt on the global stage.","المشروعات دي مع بعض بتحط مصر بقوة على الساحة العالمية."]],
qs:[{q:"Why is the New Administrative Capital being built?",o:["to reduce congestion in Cairo","to increase congestion","to build factories only","to replace Aswan"],a:0},
{q:"Where is Benban Solar Park?",o:["in Aswan","in Alexandria","in Sinai","in Giza"],a:0},
{q:"How long did the Suez Canal expansion take?",o:["one year","ten years","five years","one month"],a:0},
{q:"In 'completed remarkably quickly', the word 'quickly' describes ____ .",o:["the verb 'completed'","the canal","the year","the word 'remarkably' only"],a:0},
{q:"What have new roads and bridges done?",o:["made travelling between governorates easier","caused more traffic","closed old cities","increased prices"],a:0}]},
{id:"s2u3r4",kind:"read",title:"Learning for the Future",ar:"التعليم من أجل المستقبل",g:"m",lines:[
["Education is the cornerstone of Egypt Vision 2030, because a competitive economy needs skilled, creative people.","التعليم حجر الأساس في رؤية مصر ٢٠٣٠، لأن الاقتصاد التنافسي محتاج ناس ماهرين ومبدعين."],
["For many years, schools focused heavily on memorization, and students often forgot what they had learned after the exams.","لسنين طويلة، المدارس ركّزت جدًا على الحفظ، والطلاب غالبًا كانوا بينسوا اللي اتعلموه بعد الامتحانات."],
["Today, the aim is to help students think critically, solve problems and work in teams.","النهارده الهدف إننا نساعد الطلاب يفكروا بشكل نقدي ويحلوا مشاكل ويشتغلوا في فرق."],
["The vision also focuses on reducing illiteracy, expanding early childhood education and increasing the number of students in vocational and technical schools.","الرؤية كمان بتركّز على تقليل الأمية، وتوسيع تعليم الطفولة المبكرة، وزيادة عدد الطلاب في المدارس الفنية والتقنية."],
["Technology plays an important role: digital platforms allow students in remote villages to access the same lessons as students in big cities.","والتكنولوجيا ليها دور مهم: المنصات الرقمية بتخلي طلاب القرى البعيدة يوصلوا لنفس الدروس اللي طلاب المدن الكبيرة بيدرسوها."],
["By investing in human capital, Egypt hopes to build a generation that is not only knowledgeable but also skilful and confident.","بالاستثمار في رأس المال البشري، مصر بتأمل تبني جيل مش بس عنده معرفة لكن كمان ماهر وواثق في نفسه."]],
qs:[{q:"Why is education the cornerstone of Vision 2030?",o:["A competitive economy needs skilled, creative people.","It is the cheapest sector.","Students prefer school to work.","It replaces healthcare."],a:0},
{q:"What was the problem with old schools?",o:["They focused heavily on memorization.","They had too many computers.","They taught too many skills.","They had no exams."],a:0},
{q:"What does the vision want to increase?",o:["the number of students in vocational and technical schools","illiteracy","memorization","the number of exams"],a:0},
{q:"How does technology help students in remote villages?",o:["It gives them access to the same lessons as city students.","It replaces their teachers completely.","It makes their exams easier.","It stops them going to school."],a:0},
{q:"The word 'heavily' in the text is ____ .",o:["an adverb","an adjective","a noun","a preposition"],a:0},
{q:"What can be inferred about Egypt's view of education?",o:["It is considered important for national progress.","It is seen as a burden.","It is only for young children.","It will not change soon."],a:0}],
open:[{q:"What is meant by 'human capital'?",a:"The knowledge, skills and abilities of a country's people, which help the country develop."},
{q:"What might happen if these educational reforms succeed?",a:"Egypt will have a skilled, confident generation, the economy will become more competitive, and the country will prosper."}]}
];
const GRAMMAR=[
{id:"s2u3g1",title:"Adjectives vs Adverbs",ar:"الصفات والظروف",video:"u3g1",blocks:[
{type:"intro",en:"*Adjectives* describe nouns (What kind? Which one? How many?). *Adverbs* describe verbs, adjectives or other adverbs (How? When? Where? How often?). Many adverbs of manner are formed by adding *-ly* to an adjective.",ar:"الصفة بتوصف الاسم. الظرف بيوصف الفعل أو الصفة أو ظرف تاني. ظروف الطريقة غالبًا بنزود ly على الصفة."},
{type:"table",title:"Forming adverbs · تكوين الظروف",head:["Adjective","Rule","Adverb"],rows:[["quick / careful","+ ly","quickly / carefully"],["easy / happy","y → ily","easily / happily"],["gentle / simple","le → ly","gently / simply"],["fantastic","ic → ically","fantastically"],["good / fast / hard / late / early","irregular","well / fast / hard / late / early"]],neg:-1},
{type:"uses",title:"Position · المكان",ar:"",items:[["🧑","Adjective + noun","She has a unique personality.","قبل الاسم"],["🔗","be / seem / look / feel + adjective","The plan seems realistic.","بعد أفعال الحالة"],["🏃","verb + adverb","He speaks quietly.","بعد الفعل"],["📶","adverb + adjective","It's extremely important.","قبل الصفة"]]},
{type:"tip",en:"*hard* = بجد, *hardly* = بالكاد; *late* = متأخر, *lately* = مؤخرًا. *friendly, lovely, lonely* are adjectives, not adverbs: *in a friendly way*.",ar:"خد بالك: hardly ≠ hard · lately ≠ late · friendly صفة مش ظرف."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["He speaks very quietly. (in a quiet way) → He speaks in a quiet way.","He is very slow when he does his homework. (slowly) → He does his homework very slowly.","My sister speaks French very well. (fluent) → My sister is a fluent French speaker. / speaks fluent French.","She always arrives on time. (punctual) → She is always punctual."]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"She has a ____ personality.",o:["unique","uniquely","uniqueness","uniquer"],a:0},
{q:"The workers finished the project ____ .",o:["quickly","quick","quickness","quicker than"],a:0},
{q:"The plan seems ____ .",o:["realistic","realistically","reality","realism"],a:0},
{q:"He did ____ in the exam; he got full marks.",o:["well","good","goodly","best than"],a:0},
{q:"It's ____ important to protect the Nile.",o:["extremely","extreme","extremity","extremer"],a:0},
{q:"I could ____ hear him because of the noise.",o:["hardly","hard","harder","hardness"],a:0},
{q:"She spoke to the children in a ____ way.",o:["friendly","friend","friendlily","friendship"],a:0},
{q:"The Suez Canal expansion was finished ____ quickly.",o:["remarkably","remarkable","remark","remarking"],a:0}]},
{type:"fill",title:"Rewrite using the word in brackets",ar:"أعد الكتابة بالكلمة اللي بين القوسين",items:[
{q:"He is very slow when he does his homework. (slowly) → He does his homework very ____ .",a:"slowly"},
{q:"She always arrives on time. (punctual) → She is always ____ .",a:"punctual"},
{q:"He speaks very quietly. (in a quiet way) → He speaks in a ____ way.",a:"quiet"}]}]},
{id:"s2u3g2",title:"Adverbs of Frequency & -ed / -ing Adjectives",ar:"ظروف التكرار وصفات ed / ing",video:"u3g2",blocks:[
{type:"intro",en:"Adverbs of frequency tell us *how often*. Adjectives ending in *-ed* describe how a person *feels*; adjectives ending in *-ing* describe the *thing* that causes the feeling.",ar:"ظروف التكرار بتقول كل قد إيه. والصفة بـ ed بتوصف إحساس الشخص، وبـ ing بتوصف الحاجة اللي عملت الإحساس."},
{type:"table",title:"How often? · كل قد إيه؟",head:["Adverb","%","Example"],rows:[["always","100%","She always arrives on time."],["usually","≈ 80%","I usually clean my room at weekends."],["often / frequently","≈ 60%","It frequently rains in winter here."],["sometimes","≈ 40%","We sometimes visit our cousins."],["rarely / seldom","≈ 10%","They rarely go to the cinema."],["never","0%","He never eats fast food."]],neg:-1},
{type:"uses",title:"Position · المكان",ar:"",items:[["🏃","before the main verb","We usually go to the beach in summer.","قبل الفعل الأساسي"],["🟰","after be","She is always punctual.","بعد be"],["🔧","after the first auxiliary","I have never seen snow.","بعد الفعل المساعد"],["⏱️","right now / at the moment","Right now = At the moment.","تعبيرات وقت"]]},
{type:"table",title:"-ed / -ing",head:["Feeling (person)","Cause (thing)"],rows:[["I was bored.","The film was boring."],["She felt tired.","The journey was tiring."],["We were interested.","The lecture was interesting."],["He was confused.","The rules were confusing."]],neg:-1},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["They don't often go to the cinema. (rarely) → They rarely go to the cinema.","It rains a lot in this city. (frequently) → It frequently rains in this city.","The movie was boring, so I fell asleep. (bored) → I was bored with the movie, so I fell asleep.","She cleans her room every weekend. (usually) → She usually cleans her room at weekends."]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"She is ____ punctual; she has never been late.",o:["always","rarely","never","seldom"],a:0},
{q:"Which sentence is correct?",o:["We usually go to the beach in summer.","We go usually to the beach in summer.","Usually we go usually to the beach.","We go to usually the beach."],a:0},
{q:"The lecture was so ____ that I took lots of notes.",o:["interesting","interested","interest","interestedly"],a:0},
{q:"I was ____ because the film was too long.",o:["bored","boring","bore","boredom"],a:0},
{q:"They don't often go to the theatre. They ____ go.",o:["rarely","always","usually","frequently"],a:0},
{q:"I have ____ seen such a beautiful sunset.",o:["never","ever","always not","rarely not"],a:0},
{q:"The new rules are ____ ; nobody understands them.",o:["confusing","confused","confuse","confusion"],a:0}]},
{type:"fill",title:"Rewrite using the word in brackets",ar:"أعد الكتابة",items:[
{q:"We go to the beach every summer. (always) → We ____ go to the beach in summer.",a:"always"},
{q:"The movie was boring. (bored) → I was ____ by the movie.",a:"bored"},
{q:"It rains a lot in this city. (frequently) → It ____ rains in this city.",a:"frequently"}]}]}
];
const VSTUDY={fam:[["sustain","sustainable (adj) · sustainability (n)"],["prosper","prosperity (n) · prosperous (adj)"],["just","justice (n) · unjust (adj)"],["afford","affordable (adj)"],["access","accessible (adj) · accessibility (n)"],["vaccine","vaccination (n) · vaccinate (v)"],["compete","competitive (adj) · competition (n)"],["memorize","memorization (n)"],["literate","illiteracy (n) · literacy (n)"],["vocation","vocational (adj)"],["congest","congestion (n) · congested (adj)"],["equal","equitable (adj) · equality (n)"]],
preps:[["🔓","access to","Every child needs access to education."],["🎯","aim at / aim to","The plan aims to reduce poverty."],["🧑‍🤝‍🧑","participate in","Citizens participate in development."],["🌍","contribute to","Recycling contributes to a cleaner city."],["💰","invest in","Egypt invests in human capital."],["🛡️","protect … from","Vaccines protect children from diseases."]],
confuse:[["hard / hardly","hard = بجد · hardly = بالكاد"],["late / lately","late = متأخر · lately = مؤخرًا"],["bored / boring","bored = الشخص · boring = الحاجة"],["good / well","good صفة · well ظرف (أو صفة بمعنى بصحة كويسة)"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"The new flats are ____ for young families. (afford)",o:["affordable","afford","affordably","affording"],a:0},
{q:"The aim is to build ____ for all. (prosper)",o:["prosperity","prosperous","prosper","prosperously"],a:0},
{q:"Cairo's streets are very ____ in the morning. (congest)",o:["congested","congestion","congest","congesting"],a:0},
{q:"Every child should have access ____ good schools.",o:["to","for","at","on"],a:0},
{q:"Citizens can participate ____ achieving development.",o:["in","on","at","with"],a:0},
{q:"Vaccines protect children ____ dangerous diseases.",o:["from","of","with","at"],a:0}]}]};
const WRITING={
narrative:{title:"Blog Post: My Vision for My Future Life",ar:"بوست مدونة: رؤيتي لحياتي المستقبلية",type:"Blog post · 150–180 words",plan:[["🪝","Catchy title & hook","Grab the reader's attention","عنوان وافتتاحية جذابة"],["🧭","Introduction","How you discovered your goal","اكتشفت هدفك إزاي"],["🪜","Body","Practical steps + challenges","خطوات عملية وتحديات"],["📣","Conclusion","Strong ending / call to action","خاتمة قوية"]],
model:"From Fixing Phones to Building Smart Cities\nDo you remember the first thing you ever repaired? For me, it was my mother's old phone, and that small moment completely changed my dreams.\nSince then, I have been fascinated by technology. My vision is to become a software engineer who helps design smart, sustainable cities in Egypt.\nTo reach this goal, I am working hard every day. I usually spend an hour after school learning programming online, and I have joined a robotics club where we build simple machines together. I also read regularly about the New Administrative Capital to understand how smart services work.\nOf course, the road is not always easy. Sometimes I feel tired and confused, especially before exams. However, I have learned to organise my time carefully and to ask for help when I need it.\nI believe that young people are the real human capital of Egypt. So, what is your vision? Write it down today, and take the first small step!"},
essay:{title:"Essay: How Can Young People Help Achieve Vision 2030?",ar:"مقال: إزاي الشباب يساعدوا في تحقيق رؤية ٢٠٣٠",type:"Essay · 150–180 words",plan:[["🪝","Introduction","Hook + thesis","افتتاحية"],["📚","Body 1","Education and skills","التعليم والمهارات"],["🌱","Body 2","Environment and community","البيئة والمجتمع"],["🏁","Conclusion","Restate + call to action","الخاتمة"]],
model:"Egypt Vision 2030 is often discussed as a government plan, but in my opinion, it can only succeed if young people play an active role.\n\nFirst and foremost, young people can invest in themselves. By studying seriously, learning digital skills and joining vocational training, they become the skilled human capital that a competitive economy needs. A student who learns programming today could create jobs tomorrow.\n\nSecondly, young people can protect the environment and serve their communities. They can save water at home, recycle regularly and volunteer in local campaigns such as tree-planting or literacy classes. These small actions, repeated by millions, make a huge difference.\n\nSome people argue that teenagers are too young to influence national plans. However, history shows that energetic young people have always been a powerful force for change.\n\nIn conclusion, Vision 2030 is not only about roads and buildings; it is about people. If we work hard, act responsibly and believe in our country, we can build a sustainable future together."},
english:{title:"Vlog Script: A Day at a National Project",ar:"سكريبت فلوج: يوم في مشروع قومي",type:"Vlog script · 150–180 words",plan:[["👋","Opening","Greet viewers + where you are","تحية ومكانك"],["🎥","What you see","Describe with adjectives","وصف بالصفات"],["💡","Facts","Why the project matters","معلومات"],["📣","Ending","Ask viewers to like / comment","ختام"]],
model:"Hi everyone, and welcome back to my channel! Today I'm standing in the middle of Benban Solar Park near Aswan, and honestly, the view is absolutely amazing.\nLook around me: thousands of shiny solar panels stretch quietly towards the horizon. The sun is shining brightly, as it usually does here, and every panel is turning that sunlight into clean electricity.\nSo, why is this project so important? First, it produces enough energy for hundreds of thousands of homes. Second, it doesn't pollute the air, so it helps Egypt reach its sustainable development goals. And third, it has created thousands of jobs for local workers and engineers.\nI spoke to an engineer here, and she told me that working on this project is extremely rewarding because she is building something for future generations.\nI really hope you enjoyed this short tour. If you did, don't forget to like the video, share it with your friends and tell me in the comments which national project I should visit next. See you soon!"},
orderParas:["Do you remember the first thing you ever repaired? That moment completely changed my dreams.","My vision is to become a software engineer who helps design smart, sustainable cities.","To reach this goal, I usually spend an hour after school learning programming online.","So, what is your vision? Write it down today, and take the first small step!"],
theory:[{q:"Which phrase is commonly used to express opinion in a blog?",o:["I think / I believe","I don't care","Maybe someone will","It's not important"],a:0},
{q:"A blog post should start with ____ .",o:["a catchy title or hook","'Dear Sir,'","a list of references","the conclusion"],a:0},
{q:"A strong blog post often ends with ____ .",o:["a call to action","a signature and phone number only","a grammar rule","nothing"],a:0},
{q:"Which sentence uses an adverb correctly?",o:["I organise my time carefully.","I organise my time careful.","I carefully organise careful my time.","I organise carefully my careful."],a:0},
{q:"Headings in a blog post help to ____ .",o:["break up the text and make it easy to follow","make it longer","hide the main idea","replace the conclusion"],a:0}]};
const GAMES={pairs:[["♻️","sustainable"],["🌟","prosperity"],["🏛️","pillar"],["💉","vaccination"],["🧱","cornerstone"],["🚗","congestion"]],
spell:[["♻️","sustainable"],["🌟","prosperity"],["🏛️","pillar"],["🏷️","affordable"],["🌐","universal"],["🩺","chronic"],["🤲","equitable"],["🔓","access"],["💉","vaccination"],["🔬","screening"],["🧱","cornerstone"],["🏆","competitive"],["🏢","sector"],["📖","illiteracy"],["🔧","vocational"]],
speed:[["She speaks English fluently.",true],["She speaks English fluent.",false],["He did well in the exam.",true],["He did good in the exam.",false],["We usually go out on Fridays.",true],["We go usually out on Fridays.",false],["The film was boring.",true],["The film was bored.",false],["I was interested in the talk.",true],["I was interesting in the talk.",false],["She is always punctual.",true],["She always is punctual.",false]]};
const TEST={title:"Unit 3 Test",minutes:50,sections:[
{id:"s1",icon:"✌️",title:"Choose TWO correct answers",ar:"اختار إجابتين صح",qs:[
{t:"two",q:"This small flat is affordable. The antonyms of \"affordable\" are ____ .",o:["expensive","costly","cheap","reasonable","inexpensive"],a:[0,1]},
{t:"two",q:"The plan ensures equitable access to healthcare. The synonyms of \"equitable\" are ____ .",o:["fair","just","unequal","biased","strange"],a:[0,1]}]},
{id:"s2",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"Education is the ____ of Egypt Vision 2030.",o:["cornerstone","congestion","pesticide","setback"],a:0},
{q:"Diabetes is a ____ disease that lasts for a long time.",o:["chronic","universal","vocational","competitive"],a:0},
{q:"Free ____ helps doctors find diseases early.",o:["screening","congestion","memorization","illiteracy"],a:0},
{q:"The new capital will reduce ____ in Cairo.",o:["congestion","prosperity","access","vaccination"],a:0},
{q:"Modern schools focus on understanding rather than ____ .",o:["memorization","vocation","pillar","screening"],a:0},
{q:"The knowledge and skills of a country's people are its ____ .",o:["human capital","quality of life","social justice","sector"],a:0},
{q:"She sings ____ ; everyone loves her voice.",o:["beautifully","beautiful","beauty","beautify"],a:0},
{q:"The plan seems ____ .",o:["realistic","realistically","reality","realise"],a:0},
{q:"I could ____ believe my eyes; it was amazing.",o:["hardly","hard","harder","hardness"],a:0},
{q:"The documentary was so ____ that I watched it twice.",o:["interesting","interested","interest","interestingly"],a:0}]},
{id:"s3",icon:"🔄",title:"Grammar: rewrite / transform",ar:"قواعد: إعادة صياغة",qs:[
{q:"She always arrives on time for work. (punctual) → She is always ____ .",o:["punctual","punctually","punctuality","on punctual"],a:0},
{q:"They don't often go to the cinema. (rarely) → They ____ go to the cinema.",o:["rarely","rarely don't","don't rarely","always"],a:0},
{q:"My sister speaks French very well. (fluent) → My sister is a ____ French speaker.",o:["fluent","fluently","fluency","fluents"],a:0}]},
{id:"s4",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["Until three years ago, the nearest hospital to Om Hanafy's village in Minya was two hours away by bus. Pregnant women and elderly patients often waited until their illness became serious before making the long journey. Today, a modern health unit stands at the entrance of the village. It was built as part of a national programme to improve rural life, and it is connected to a large hospital in the city through video calls. Doctors there can examine X-rays instantly and advise local nurses. Om Hanafy, who has diabetes, now has regular check-ups and receives her medicine for a small fee. 'I used to feel forgotten,' she says. 'Now I feel that my health matters.'"],qs:[
{q:"How far was the nearest hospital three years ago?",o:["two hours by bus","ten minutes on foot","in the same village","one day by train"],a:0},
{q:"What did patients often do in the past?",o:["They waited until their illness became serious.","They went to hospital every week.","They moved to the city.","They paid doctors to visit them."],a:0},
{q:"How is the health unit connected to the city hospital?",o:["through video calls","by a new railway","by helicopter","it isn't connected"],a:0},
{q:"Which chronic disease does Om Hanafy have?",o:["diabetes","asthma","a broken leg","flu"],a:0},
{t:"open",q:"What does Om Hanafy's last quote show?",a:"It shows that the new health unit has made her feel cared for and that rural people's health now matters.",m:1}]},
{id:"s5",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct Arabic translation: 'Sustainable development meets today's needs without harming future generations.'",o:["التنمية المستدامة تلبي احتياجات اليوم دون الإضرار بالأجيال القادمة.","التنمية السريعة تضر الأجيال القادمة لتلبية احتياجات اليوم.","الأجيال القادمة تلبي احتياجات التنمية اليوم.","لا تهتم التنمية المستدامة بالمستقبل."],a:0},
{q:"Choose the correct English translation: «يجب أن تكون الرعاية الصحية الجيدة في متناول الجميع.»",o:["Good healthcare should be affordable for everyone.","Good healthcare is only for the rich.","Everyone should pay a lot for healthcare.","Healthcare was cheap in the past."],a:0},
{t:"open",q:"Translate into Arabic: 'Education is the cornerstone of a competitive economy.'",a:"التعليم هو حجر الأساس لاقتصاد قادر على المنافسة.",m:1}]},
{id:"s6",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{q:"At what time did Fogg and Passepartout leave Savile Row?",o:["8:45 in the evening","8:45 in the morning","midnight","noon"],a:0},
{q:"Who was following Fogg because he suspected him of the bank robbery?",o:["Detective Fix","Andrew Stuart","Mr. Ralph","Passepartout"],a:0},
{t:"open",q:"How did Fogg behave on board the Mongolia?",a:"He lived exactly as he did in London: he followed a strict timetable, played whist, read his guidebook at fixed hours and never wasted time on sightseeing or idle talk.",m:1}]},
{id:"s7",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a blog post (150–180 words) titled 'My Vision for My Future Life'. Use a catchy hook, at least four adverbs and a call to action.",a:"Model plan: Catchy title + hook → how you discovered your goal → practical steps (usually, carefully, regularly…) → challenges → conclusion + call to action.",m:4}]}]};
window.SCHOOL.sec2.units[3]={n:3,title:"Sustainable Development Goals",ar:"أهداف التنمية المستدامة",icon:"🌱",
 intro:"رؤية مصر ٢٠٣٠: الصحة والتعليم والمشروعات القومية وجودة الحياة — مع الصفات والظروف وظروف التكرار وكتابة البلوج.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
