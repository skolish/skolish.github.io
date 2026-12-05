/* Skolish · تانية ثانوي عام · Term 1 · Unit 6 — original Skolish content */
(function(){
const W={
"soft skills":{e:"🤝",pos:"n",ar:"المهارات الشخصية (الناعمة)",def:"personal qualities that affect how you work and interact with others, such as communication and teamwork",ex:"Employers value soft skills as much as qualifications.",exAr:"أصحاب الشغل بيقدّروا المهارات الشخصية قد المؤهلات."},
"hard skills":{e:"🛠️",pos:"n",ar:"المهارات الفنية (الصلبة)",def:"technical abilities that can be taught and measured, such as coding or accounting",ex:"Programming and data analysis are hard skills.",exAr:"البرمجة وتحليل البيانات مهارات فنية."},
attitude:{e:"😊",pos:"n",ar:"موقف / طريقة تفكير",def:"a person's way of thinking, feeling or behaving",ex:"A positive attitude helps you learn faster.",exAr:"الطريقة الإيجابية في التفكير بتساعدك تتعلم أسرع."},
leadership:{e:"🧭",pos:"n",ar:"القيادة",def:"the ability to guide and inspire others towards a common goal",ex:"She showed real leadership during the project.",exAr:"هي أظهرت قيادة حقيقية في المشروع."},
teamwork:{e:"👥",pos:"n",ar:"العمل الجماعي",def:"working well together with other people",ex:"Football teaches teamwork.",exAr:"الكورة بتعلّم العمل الجماعي."},
"time management":{e:"⏱️",pos:"n",ar:"إدارة الوقت",def:"the ability to plan and use your time well",ex:"Good time management reduces stress before exams.",exAr:"إدارة الوقت الكويسة بتقلل التوتر قبل الامتحانات."},
"problem-solving":{e:"🧩",pos:"n",ar:"حل المشكلات",def:"the ability to find solutions to difficult situations",ex:"Engineers need strong problem-solving skills.",exAr:"المهندسين محتاجين مهارات قوية في حل المشكلات."},
employer:{e:"🏢",pos:"n",ar:"صاحب عمل",def:"a person or company that pays people to work",ex:"Employers look for a balance of skills.",exAr:"أصحاب العمل بيدوّروا على توازن في المهارات.",ant:"employee"},
qualification:{e:"📜",pos:"n",ar:"مؤهل",def:"an official record that shows you have finished a course or have a skill",ex:"A degree is an important qualification.",exAr:"الشهادة الجامعية مؤهل مهم."},
technical:{e:"⚙️",pos:"adj",ar:"فني / تقني",def:"relating to practical knowledge of machines or science",ex:"He has strong technical knowledge of computers.",exAr:"عنده معرفة تقنية قوية بالكمبيوتر."},
flexible:{e:"🤸",pos:"adj",ar:"مرن",def:"able to change easily to suit new situations",ex:"Being flexible helps you adapt to new jobs.",exAr:"المرونة بتساعدك تتأقلم مع وظايف جديدة.",ant:"rigid"},
organized:{e:"🗂️",pos:"adj",ar:"منظم",def:"planning and arranging things well",ex:"An organized student never misses a deadline.",exAr:"الطالب المنظم عمره ما يفوّت ميعاد تسليم.",ant:"disorganized"},
cooperative:{e:"🫱🏽‍🫲🏼",pos:"adj",ar:"متعاون",def:"willing to work with others and help them",ex:"The team was cooperative and friendly.",exAr:"الفريق كان متعاون وودود."},
reliable:{e:"🪨",pos:"adj",ar:"يعتمد عليه",def:"able to be trusted to do what is expected",ex:"A reliable colleague always meets deadlines.",exAr:"الزميل اللي يُعتمد عليه دايمًا بيسلّم في الميعاد.",syn:"dependable"},
ambitious:{e:"🏔️",pos:"adj",ar:"طموح",def:"having a strong wish to be successful",ex:"Ambitious people set high goals.",exAr:"الناس الطموحة بتحط أهداف عالية."},
resilient:{e:"🌱",pos:"adj",ar:"مرن / قادر يتعافى",def:"able to stay calm and recover quickly after difficulties",ex:"Resilient people stay calm when things go wrong.",exAr:"الناس اللي عندها مرونة نفسية بتفضل هادية لما الأمور تبوظ."},
"emotional intelligence":{e:"💞",pos:"n",ar:"الذكاء العاطفي",def:"the ability to understand and manage your own and others' feelings",ex:"Emotional intelligence helps leaders solve conflicts.",exAr:"الذكاء العاطفي بيساعد القادة يحلّوا الخلافات."},
professionalism:{e:"👔",pos:"n",ar:"الاحترافية",def:"behaving in a skilled, responsible and respectful way at work",ex:"Arriving on time shows professionalism.",exAr:"الوصول في الميعاد بيدل على الاحترافية."},
creative:{e:"🎨",pos:"adj",ar:"مبدع",def:"able to produce new and original ideas",ex:"Creative thinking is useful in every job.",exAr:"التفكير الإبداعي مفيد في كل شغلانة."},
career:{e:"💼",pos:"n",ar:"مسيرة مهنية",def:"the series of jobs that a person does during their working life",ex:"Soft skills help you grow in your career.",exAr:"المهارات الشخصية بتساعدك تكبر في مسيرتك المهنية."}
};
const X={
"job interview":{e:"🗣️",ar:"مقابلة شغل",def:"a meeting in which an employer asks questions to choose a worker",ex:"She prepared carefully for her job interview."},
CV:{e:"📄",ar:"سيرة ذاتية",def:"a document that lists your education, skills and experience",ex:"Add your soft skills to your CV."},
colleague:{e:"🧑‍🤝‍🧑",ar:"زميل شغل",def:"a person you work with",ex:"My colleagues helped me on my first day."},
deadline:{e:"⏰",ar:"آخر ميعاد",def:"the time by which something must be finished",ex:"We finished before the deadline."},
coding:{e:"💻",ar:"برمجة",def:"writing computer programs",ex:"Coding is a useful hard skill."},
accounting:{e:"🧾",ar:"محاسبة",def:"keeping records of money for a business",ex:"Accounting needs accuracy."},
"land a job":{e:"🎯",ar:"يحصل على شغل",def:"to succeed in getting a job",ex:"You might land a job because of your technical skills."},
promotion:{e:"⬆️",ar:"ترقية",def:"a move to a higher position at work",ex:"Her teamwork earned her a promotion."}
};
const VOCAB=[
{t:"Lesson 1 · Soft Skills vs Hard Skills",ar:"المهارات الشخصية والفنية",keys:["soft skills","hard skills","attitude","leadership","teamwork","time management","problem-solving","employer","qualification","technical"]},
{t:"Lesson 2 · Radio Debate: Skills for Jobs",ar:"مناظرة إذاعية: مهارات الشغل",keys:["flexible","organized","cooperative","reliable","ambitious","resilient","creative"]},
{t:"Lesson 3 · Skills for Work and Life",ar:"مهارات للشغل والحياة",keys:["emotional intelligence"]},
{t:"Lesson 4 · Building a Career",ar:"بناء مسيرة مهنية",keys:["professionalism","career"]}
];
const READING=[
{id:"s2u6r1",kind:"read",title:"Two Kinds of Skills",ar:"نوعين من المهارات",g:"f",lines:[
["When you apply for a job, it is important to understand the difference between hard skills and soft skills.","لما تقدّم على شغل، مهم تفهم الفرق بين المهارات الفنية والمهارات الشخصية."],
["Hard skills are the technical abilities that can be taught and measured, such as coding, accounting or speaking a foreign language.","المهارات الفنية هي القدرات التقنية اللي ممكن تتعلم وتتقاس، زي البرمجة أو المحاسبة أو التكلم بلغة أجنبية."],
["They are usually proved by qualifications, certificates and tests.","وعادةً بتتثبت بالمؤهلات والشهادات والاختبارات."],
["Soft skills, on the other hand, are personal qualities that affect how you work with others: communication, teamwork, time management, problem-solving and leadership.","أما المهارات الشخصية فهي صفات شخصية بتأثر على شغلك مع غيرك: التواصل والعمل الجماعي وإدارة الوقت وحل المشكلات والقيادة."],
["Unlike hard skills, they are harder to measure, but they are just as important.","وعلى عكس المهارات الفنية، صعب قياسها، بس مهمة بنفس القدر."],
["Many employers say that it is easier to teach a new employee a technical skill than to change his or her attitude.","أصحاب عمل كتير بيقولوا إن تعليم موظف جديد مهارة تقنية أسهل من تغيير طريقة تفكيره."],
["That is why companies look for a balance: a candidate who has excellent technical knowledge but cannot work in a team may not succeed.","علشان كده الشركات بتدوّر على توازن: المتقدّم اللي عنده معرفة تقنية ممتازة بس مايعرفش يشتغل في فريق ممكن مايّنجحش."],
["In short, hard skills may help you land a job, but soft skills help you keep it and grow in your career.","باختصار، المهارات الفنية ممكن تجيبلك الشغل، بس المهارات الشخصية هي اللي بتخليك تحافظ عليه وتكبر في مسيرتك."]],
qs:[{q:"What are hard skills?",o:["technical abilities that can be taught and measured","personal qualities","hobbies","feelings"],a:0},
{q:"How are hard skills usually proved?",o:["by qualifications, certificates and tests","by friendly smiles","by social media","by luck"],a:0},
{q:"Which is a soft skill?",o:["teamwork","coding","accounting","speaking French"],a:0},
{q:"According to employers, what is easier?",o:["teaching a technical skill","changing a person's attitude","measuring soft skills","finding perfect employees"],a:0},
{q:"Why do companies look for a balance of skills?",o:["A person with technical skills but no teamwork may not succeed.","Soft skills are useless.","Hard skills are useless.","Balance is cheaper."],a:0},
{q:"'Hard skills may help you land a job' means they help you ____ .",o:["get a job","lose a job","change a job","hate a job"],a:0}],
open:[{q:"What is the main difference between hard skills and soft skills?",a:"Hard skills are technical abilities that can be taught and measured, while soft skills are personal qualities that affect how you work and interact with others."},
{q:"Which soft skill do you think is the most important for a student? Why?",a:"Time management, because it helps students balance studying, rest and activities and reduces stress before exams."}]},
{id:"s2u6r2",kind:"listen",title:"Radio Debate: What Makes a Great Employee?",ar:"مناظرة إذاعية: إيه اللي بيعمل موظف ممتاز؟",g:"m",lines:[
["Today's guests are an HR manager and a career coach.","ضيوف النهارده مديرة موارد بشرية ومدرّب مهني."],
["'Being organized is essential,' says the HR manager. 'An organized employee plans the day and never misses deadlines.'","مديرة الموارد البشرية بتقول: «التنظيم أساسي. الموظف المنظم بيخطط يومه وعمره ما يفوّت مواعيد.»"],
["'Being flexible helps you adapt to new situations, such as a new manager or new software,' she adds.","وبتضيف: «المرونة بتساعدك تتأقلم مع المواقف الجديدة، زي مدير جديد أو برنامج جديد.»"],
["The career coach believes that creativity is important even in non-artistic jobs, because every job has problems to solve.","المدرب المهني شايف إن الإبداع مهم حتى في الوظايف اللي مش فنية، لأن كل شغلانة فيها مشاكل محتاجة حلول."],
["'A reliable person is someone you can trust, and being cooperative helps the whole team succeed.'","«الشخص اللي يُعتمد عليه هو اللي تقدر تثق فيه، والتعاون بيساعد الفريق كله ينجح.»"],
["'Finally, resilient people stay calm when things go wrong. And being ambitious is a good quality, as long as you respect others.'","«وفي الآخر، الناس اللي عندها مرونة نفسية بتفضل هادية لما الأمور تبوظ. والطموح صفة كويسة طالما بتحترم غيرك.»"]],
qs:[{q:"Why is being organized important, according to the HR manager?",o:["You plan your day and never miss deadlines.","You can work alone.","You earn more money.","You don't need a manager."],a:0},
{q:"What does being flexible help you do?",o:["adapt to new situations","refuse changes","work fewer hours","avoid teamwork"],a:0},
{q:"Why is creativity important in non-artistic jobs?",o:["Every job has problems to solve.","Employers love paintings.","It replaces qualifications.","It isn't important."],a:0},
{q:"A reliable person is someone ____ .",o:["you can trust","who is always late","who works alone","who is very ambitious"],a:0},
{q:"According to the coach, being ambitious is ____ .",o:["a good quality if you respect others","a bad quality","dangerous at work","unimportant"],a:0}]},
{id:"s2u6r3",kind:"listen",title:"Skills for Work and Life",ar:"مهارات للشغل والحياة",g:"f",lines:[
["Hard skills are the abilities which you learn through study and practice.","المهارات الفنية هي القدرات اللي بتتعلمها بالدراسة والتمرين."],
["A person who can design websites needs hard skills such as coding.","الشخص اللي بيعرف يصمم مواقع محتاج مهارات فنية زي البرمجة."],
["Soft skills, which are harder to measure, help you succeed in the long term.","المهارات الشخصية، اللي صعب قياسها، بتساعدك تنجح على المدى الطويل."],
["Many job adverts now mention qualities that employers really want, like teamwork and emotional intelligence.","إعلانات وظايف كتير دلوقتي بتذكر صفات أصحاب العمل عاوزينها فعلًا، زي العمل الجماعي والذكاء العاطفي."],
["My aunt, whose company hires engineers, says that attitude is the first thing she notices.","خالتي، اللي شركتها بتوظف مهندسين، بتقول إن طريقة التفكير هي أول حاجة بتلاحظها."]],
qs:[{q:"How do you learn hard skills?",o:["through study and practice","by being friendly","by sleeping","by luck"],a:0},
{q:"A person who can design websites needs ____ .",o:["hard skills like coding","only soft skills","no skills","a car"],a:0},
{q:"Soft skills help you succeed ____ .",o:["in the long term","only on the first day","never","only in sports"],a:0},
{q:"What does the speaker's aunt notice first?",o:["attitude","qualifications","clothes","age"],a:0},
{q:"'My aunt, whose company hires engineers, …' contains a ____ relative clause.",o:["non-defining","defining","conditional","passive"],a:0}]},
{id:"s2u6r4",kind:"read",title:"From Intern to Team Leader",ar:"من متدرب لقائد فريق",g:"m",lines:[
["When Hassan joined a software company as an intern, he was not the best programmer in the office.","لما حسن انضم لشركة برمجيات كمتدرب، ماكانش أحسن مبرمج في المكتب."],
["Some of the other interns, who had studied at famous universities, knew far more programming languages than he did.","شوية من المتدربين التانيين، اللي كانوا درسوا في جامعات مشهورة، كانوا يعرفوا لغات برمجة أكتر منه بكتير."],
["However, Hassan had something that made him stand out: he listened carefully, asked good questions and helped anyone who was stuck.","لكن حسن كان عنده حاجة ميّزته: كان بيسمع كويس ويسأل أسئلة كويسة ويساعد أي حد واقف في حاجة."],
["When a project went badly wrong, he stayed calm, organised a meeting and suggested a simple plan that everyone could follow.","لما مشروع باظ جامد، فضل هادي ونظّم اجتماع واقترح خطة بسيطة الكل يقدر يمشي عليها."],
["The manager, who had been watching him for months, was impressed by his leadership and emotional intelligence.","المدير، اللي كان بيراقبه بقاله شهور، اتبهر بقيادته وذكائه العاطفي."],
["Two years later, Hassan became the team leader, and he now encourages every new intern to work on soft skills as seriously as on coding.","بعد سنتين، حسن بقى قائد الفريق، ودلوقتي بيشجّع كل متدرب جديد يشتغل على مهاراته الشخصية بنفس جدية البرمجة."]],
qs:[{q:"What was Hassan when he joined the company?",o:["an intern","the manager","a team leader","a customer"],a:0},
{q:"Why did some interns know more programming languages?",o:["They had studied at famous universities.","They were older.","They had worked abroad.","They were lazy."],a:0},
{q:"What made Hassan stand out?",o:["listening, asking good questions and helping others","his expensive computer","his famous university","his long working hours only"],a:0},
{q:"What did Hassan do when a project went wrong?",o:["stayed calm, organised a meeting and suggested a plan","left the company","blamed the others","said nothing"],a:0},
{q:"The manager was impressed by Hassan's ____ .",o:["leadership and emotional intelligence","programming languages","clothes","university degree"],a:0},
{q:"The main lesson of the story is that ____ .",o:["soft skills can be as important as technical skills","only coding matters","interns never succeed","managers don't notice people"],a:0}],
open:[{q:"Which soft skills did Hassan show? Give examples.",a:"Listening and communication (he asked good questions), cooperation (he helped others), resilience and leadership (he stayed calm and organised a plan when a project failed)."},
{q:"Why does Hassan encourage interns to work on soft skills?",a:"Because his own soft skills, not only his technical ability, helped him become a team leader."}]}
];
const GRAMMAR=[
{id:"s2u6g1",title:"Defining Relative Clauses",ar:"جمل الوصل المحددة",video:"u6g1",blocks:[
{type:"intro",en:"A defining relative clause gives *necessary information* that tells us exactly *which* person or thing we mean. We don't use commas.",ar:"جملة الوصل المحددة بتدي معلومة ضرورية بتحدد إحنا قصدنا مين أو إيه بالظبط، ومن غير فصلات."},
{type:"table",title:"Relative words · أدوات الوصل",head:["Word","Used for","Example"],rows:[["who / that","people","Ahmed is the student who got full marks."],["which / that","things / animals","Dogs are animals which are loyal."],["whose","possession","She's the girl whose project won."],["where","places","That's the school where we studied."],["when","times","2020 was the year when everything changed."],["whom","people (object, formal)","The man whom we met is an engineer."]],neg:-1},
{type:"uses",title:"Omitting the pronoun · حذف الأداة",ar:"",items:[["✅","object → can omit","This is the book (that) I borrowed.","لو بعدها فاعل نقدر نحذفها"],["❌","subject → can't omit","The car that is parked outside is mine.","لو بعدها فعل مانحذفهاش"],["🚫","no extra pronoun","I know the man who lives next door. (not: who he lives)","ممنوع ضمير زيادة"],["📍","where + clause","the museum where you can see statues (not: where it has)","where + فاعل + فعل"]]},
{type:"tip",en:"*whose* replaces *his / her / their*: *She is the student whose project won* ✔ — *whose her project* ✘.",ar:"whose بتحل محل his / her / their — ماتكتبهمش بعدها."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Correct: The teacher which explained the lesson is from Alexandria. → who","Correct: I know the man he lives next door. → who lives","Correct: That's the museum where it has ancient statues. → which has / that has","This is the book ______ I borrowed yesterday. → (that / which / –)"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"Ahmed is the student ____ got full marks.",o:["who","which","whose","where"],a:0},
{q:"This is the book ____ I borrowed yesterday.",o:["that","who","whose","where"],a:0},
{q:"That is the school ____ we studied last year.",o:["where","which","who","whose"],a:0},
{q:"She is the girl ____ project won the prize.",o:["whose","who","which","whom"],a:0},
{q:"The car ____ is parked outside belongs to my uncle.",o:["which","who","where","whose"],a:0},
{q:"I read a new book ____ was very exciting.",o:["that","who","where","whom"],a:0},
{q:"2020 was the year ____ online learning grew fast.",o:["when","where","which","who"],a:0},
{q:"Which sentence is correct?",o:["I know the man who lives next door.","I know the man he lives next door.","I know the man who he lives next door.","I know the man which lives next door."],a:0}]},
{type:"fill",title:"Find and correct the mistake",ar:"صحّح الغلط",items:[
{q:"The teacher which explained the lesson is from Alexandria. → The teacher ____ explained the lesson…",a:"who|that"},
{q:"That's the museum where it has ancient statues. → That's the museum ____ has ancient statues.",a:"which|that"},
{q:"She is the student whose her project won. → She is the student whose ____ won.",a:"project"}]}]},
{id:"s2u6g2",title:"Non-defining Relative Clauses",ar:"جمل الوصل غير المحددة",video:"u6g2",blocks:[
{type:"intro",en:"A non-defining relative clause gives *extra information* that is not necessary to identify the person or thing. We put it between *commas*.",ar:"جملة الوصل غير المحددة بتدي معلومة زيادة مش ضرورية علشان نعرف الشخص أو الحاجة، وبتتحط بين فصلات."},
{type:"table",title:"Defining vs non-defining",head:["Defining (no commas)","Non-defining (commas)"],rows:[["The students who studied hard passed. (only those)","The students, who studied hard, passed. (all of them)"],["The book that you lent me is great.","My new book, which you lent me, is great."],["can use that","❌ never use that"],["can omit the object pronoun","❌ can't omit the pronoun"]],neg:-1},
{type:"uses",title:"Typical uses · استخدامات",ar:"",items:[["👤","names","Talaat Harb, who founded Bank Misr, was a visionary.","مع أسماء الأعلام"],["🏙️","unique places","Cairo, which is Egypt's capital, is huge.","حاجة واحدة مفيش زيها"],["👪","my mother / my school","My father, whose company hires engineers, is busy.","حاجة متعرفة"],["💬","which = the whole idea","He arrived late, which annoyed everyone.","which بترجع على الجملة كلها"]]},
{type:"tip",en:"Never use *that* in a non-defining clause: *Cairo, that is the capital,* ✘ → *Cairo, which is the capital,* ✔.",ar:"ممنوع that بعد الفصلة."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Join: Cairo is Egypt's capital. It is very crowded. → Cairo, which is Egypt's capital, is very crowded.","Correct: My brother, that lives in Aswan, is a doctor. → who lives","He failed the test, ______ surprised everyone. → which"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"Talaat Harb, ____ founded Bank Misr, was a visionary.",o:["who","that","which","whose"],a:0},
{q:"Cairo, ____ is Egypt's capital, is very crowded.",o:["which","that","who","where"],a:0},
{q:"My brother, ____ lives in Aswan, is a doctor.",o:["who","that","which","whom"],a:0},
{q:"He arrived late, ____ annoyed everyone.",o:["which","that","who","what"],a:0},
{q:"Alexandria, ____ I was born, is by the sea.",o:["where","which","that","who"],a:0},
{q:"My aunt, ____ company hires engineers, is very busy.",o:["whose","who","which","that"],a:0},
{q:"Which sentence is correct?",o:["Hassan, who was an intern, became a team leader.","Hassan, that was an intern, became a team leader.","Hassan who was an intern, became a team leader.","Hassan, was an intern, became a team leader."],a:0}]},
{type:"fill",title:"Join with a relative pronoun",ar:"وصّل الجملتين",items:[
{q:"Aswan is in the south. It is very hot in summer. → Aswan, ____ is in the south, is very hot in summer.",a:"which"},
{q:"Dr. Magdi Yacoub is a famous surgeon. He was born in Belbeis. → Dr. Magdi Yacoub, ____ was born in Belbeis, is a famous surgeon.",a:"who"},
{q:"The interns failed the test. This surprised the manager. → The interns failed the test, ____ surprised the manager.",a:"which"}]}]}
];
const VSTUDY={fam:[["lead","leadership (n) · leader (n)"],["employ","employer (n) · employee (n) · employment (n)"],["qualify","qualification (n) · qualified (adj)"],["technique","technical (adj) · technically (adv)"],["flex","flexible (adj) · flexibility (n)"],["organize","organized (adj) · organization (n)"],["cooperate","cooperative (adj) · cooperation (n)"],["rely","reliable (adj) · reliability (n)"],["ambition","ambitious (adj)"],["resilience","resilient (adj)"],["emotion","emotional (adj) · emotionally (adv)"],["profession","professional (adj) · professionalism (n)"]],
preps:[["📝","apply for","She applied for a job at a bank."],["🤝","work with","He works well with others."],["🪨","rely on","You can rely on her."],["🎯","focus on","Focus on your strengths."],["🧭","be responsible for","She is responsible for the team."],["🌱","recover from","Resilient people recover from failure."]],
confuse:[["who / whose","who = اللي (شخص) · whose = اللي … بتاعه"],["which / where","which = اللي (حاجة) · where = اللي فيه (مكان + جملة كاملة)"],["defining / non-defining","المحددة من غير فصلات · غير المحددة بين فصلات ومن غير that"],["employer / employee","employer = صاحب العمل · employee = الموظف"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"Arriving on time shows ____ . (profession)",o:["professionalism","professional","professionally","profession"],a:0},
{q:"____ helps you adapt to change. (flexible)",o:["Flexibility","Flexible","Flexibly","Flex"],a:0},
{q:"The company needs a ____ engineer. (qualify)",o:["qualified","qualification","qualify","qualifying"],a:0},
{q:"She applied ____ a job at a bank.",o:["for","to","on","at"],a:0},
{q:"You can always rely ____ Hassan.",o:["on","to","in","with"],a:0},
{q:"Resilient people recover quickly ____ failure.",o:["from","of","to","with"],a:0}]}]};
const WRITING={
narrative:{title:"Descriptive Essay: The Skills of My Dream Job",ar:"مقال وصفي: مهارات وظيفة أحلامي",type:"Descriptive essay · 150–180 words",plan:[["🪝","Introduction","Hook + the job you describe","افتتاحية والوظيفة"],["🛠️","Hard skills","Technical abilities needed","المهارات الفنية"],["🤝","Soft skills","Personal qualities needed","المهارات الشخصية"],["🏁","Conclusion","How you are preparing","استعدادك"]],
model:"Have you ever watched a surgeon on television and wondered what makes him so calm? My dream is to become a heart surgeon, a job which requires an unusual mix of skills.\n\nFirst of all, a surgeon needs excellent hard skills. He must have a deep knowledge of anatomy and medicine, which takes many years of study. In addition, he needs steady hands and the technical ability to use modern equipment, such as robotic tools that are becoming more common in hospitals.\n\nHowever, technical skills alone are not enough. A good surgeon also needs soft skills. He must communicate clearly with patients who are frightened, and he must work closely with nurses and other doctors, whose help is essential in the operating room. Above all, he needs resilience, because operations do not always go as planned.\n\nTo prepare for this career, I study biology seriously, volunteer at a local clinic and practise staying calm under pressure. I believe that the right skills, both hard and soft, can save lives."},
essay:{title:"Essay: Are Soft Skills More Important Than Hard Skills?",ar:"مقال: المهارات الشخصية أهم من الفنية؟",type:"Essay · 150–180 words",plan:[["🪝","Introduction","Hook + thesis","افتتاحية"],["🛠️","Hard skills","Why they matter","أهمية الفنية"],["🤝","Soft skills","Why they matter more in the long term","أهمية الشخصية"],["⚖️","Conclusion","A balanced opinion","رأي متوازن"]],
model:"Imagine two engineers with the same degree. One gets promoted quickly, while the other stays in the same position for years. What makes the difference? In my view, it is usually soft skills.\n\nOf course, hard skills are essential. A doctor who doesn't understand medicine, or a programmer who can't write code, cannot do the job at all. These skills, which are proved by qualifications, open the door to a career.\n\nHowever, soft skills decide how far you go once the door is open. Employers often say that they can teach technical knowledge, but they cannot easily change a person's attitude. Communication, teamwork and time management help employees solve problems, lead teams and earn the trust of their managers.\n\nSome people argue that technology will soon make soft skills less important. Yet machines can't replace empathy or leadership.\n\nIn conclusion, hard skills may help you land a job, but soft skills help you keep it and grow. The best plan is to develop both."},
english:{title:"Job Advert: Wanted — Student Volunteer Leader",ar:"إعلان: مطلوب قائد متطوعين",type:"Advert · 120–150 words",plan:[["📢","Title","The position","الوظيفة"],["📋","Duties","What the person will do","المهام"],["🛠️","Hard skills","Technical requirements","مهارات فنية"],["🤝","Soft skills + how to apply","Personal qualities + contact","مهارات شخصية والتقديم"]],
model:"WANTED: Student Volunteer Leader\nAre you a second-year student who wants to make a difference in your community? Our charity, which supports children's libraries in rural areas, is looking for a volunteer leader for the summer.\nDuties:\n• Organise weekly reading sessions for children aged 6–10.\n• Manage a team of eight volunteers.\n• Keep simple records of books and attendance.\nRequirements:\n• Basic computer skills (Word and Excel).\n• Good English and Arabic.\nPersonal qualities:\n• Organized and reliable — we need someone who never misses a session.\n• Cooperative and patient with children.\n• Creative, with ideas that make reading fun.\nTo apply, send a short CV and a paragraph about why you would be a good leader to volunteers@readtogether.example by 30 June. Shortlisted candidates, whose applications impress us, will be invited to a friendly interview."},
orderParas:["Have you ever watched a surgeon and wondered what makes him so calm? My dream is to become a heart surgeon.","First of all, a surgeon needs excellent hard skills, such as a deep knowledge of medicine.","However, technical skills alone are not enough; a good surgeon also needs soft skills.","To prepare for this career, I study biology seriously and practise staying calm under pressure."],
theory:[{q:"A descriptive essay uses many ____ to help the reader imagine the topic.",o:["adjectives and details","tag questions only","greetings","numbers only"],a:0},
{q:"Which sentence is a good hook?",o:["Have you ever wondered what makes a surgeon so calm?","In conclusion, surgeons are good.","Dear Sir,","Thank you."],a:0},
{q:"Which connector introduces a contrast?",o:["However,","First of all,","In addition,","For example,"],a:0},
{q:"Which sentence contains a non-defining relative clause?",o:["My aunt, who is a doctor, works in Aswan.","The doctor who treated me was kind.","The book that I read was long.","This is the place where we met."],a:0},
{q:"The conclusion of a descriptive essay should ____ .",o:["sum up the main idea","start a new topic","list new examples only","be one word"],a:0}]};
const GAMES={pairs:[["🤝","soft skills"],["🛠️","hard skills"],["🧭","leadership"],["⏱️","time management"],["🤸","flexible"],["🪨","reliable"]],
spell:[["😊","attitude"],["🧭","leadership"],["👥","teamwork"],["🏢","employer"],["📜","qualification"],["⚙️","technical"],["🤸","flexible"],["🗂️","organized"],["🫱🏽‍🫲🏼","cooperative"],["🪨","reliable"],["🏔️","ambitious"],["🌱","resilient"],["🎨","creative"],["💼","career"],["👔","professionalism"]],
speed:[["She's the girl whose project won.",true],["She's the girl whose her project won.",false],["I know the man who lives here.",true],["I know the man he lives here.",false],["Cairo, which is huge, is busy.",true],["Cairo, that is huge, is busy.",false],["That's the school where I studied.",true],["That's the school where I studied it.",false],["This is the book I borrowed.",true],["This is the book who I borrowed.",false],["You can rely on him.",true],["You can rely to him.",false]]};
const TEST={title:"Unit 6 Test",minutes:50,sections:[
{id:"s1",icon:"✌️",title:"Choose TWO correct answers",ar:"اختار إجابتين صح",qs:[
{t:"two",q:"She is a reliable colleague. The synonyms of \"reliable\" are ____ .",o:["dependable","trustworthy","lazy","careless","rude"],a:[0,1]},
{t:"two",q:"Being flexible helps you adapt. The antonyms of \"flexible\" are ____ .",o:["rigid","inflexible","adaptable","open","easy-going"],a:[0,1]}]},
{id:"s2",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"Coding and accounting are examples of ____ .",o:["hard skills","soft skills","attitudes","careers"],a:0},
{q:"A person's way of thinking and behaving is their ____ .",o:["attitude","qualification","deadline","employer"],a:0},
{q:"The ability to guide and inspire others is ____ .",o:["leadership","accounting","censorship","humidity"],a:0},
{q:"____ people stay calm and recover quickly when things go wrong.",o:["Resilient","Rigid","Lazy","Disorganized"],a:0},
{q:"A degree is an important ____ .",o:["qualification","attitude","colleague","deadline"],a:0},
{q:"The ability to understand your feelings and others' is ____ .",o:["emotional intelligence","time management","technical skill","professionalism"],a:0},
{q:"Ahmed is the student ____ got full marks.",o:["who","which","whose","where"],a:0},
{q:"That is the school ____ we studied last year.",o:["where","which","who","whose"],a:0},
{q:"Cairo, ____ is Egypt's capital, is very crowded.",o:["which","that","who","where"],a:0},
{q:"She is the girl ____ project won the prize.",o:["whose","who","which","that"],a:0}]},
{id:"s3",icon:"🔄",title:"Grammar: correct / join",ar:"قواعد: صحّح أو وصّل",qs:[
{q:"Correct the mistake: 'The teacher which explained the lesson is from Alexandria.' → ____",o:["The teacher who explained the lesson is from Alexandria.","The teacher whose explained the lesson is from Alexandria.","The teacher where explained the lesson is from Alexandria.","The teacher which he explained the lesson is from Alexandria."],a:0},
{q:"Join: My brother is a doctor. He lives in Aswan. → ____",o:["My brother, who lives in Aswan, is a doctor.","My brother, that lives in Aswan, is a doctor.","My brother, which lives in Aswan, is a doctor.","My brother who he lives in Aswan is a doctor."],a:0},
{q:"He arrived late, ____ annoyed everyone.",o:["which","that","who","what"],a:0}]},
{id:"s4",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["Every summer, a large company in Alexandria offers twenty internships to secondary and university students. Last year, more than 2,000 young people applied. The selection process was surprising: instead of only checking grades, the company gave applicants a group challenge. Teams of five had to design a simple plan to reduce plastic waste in the office in just one hour. The judges, who walked quietly between the tables, didn't only look at the final plans. They also watched how the students listened to each other, shared tasks and handled disagreements. 'Some applicants with top grades never let anyone else speak,' said one judge. 'Others, whose grades were average, brought the whole team together.' Most of the chosen interns were from the second group."],qs:[
{q:"How many internships does the company offer?",o:["twenty","2,000","five","two hundred"],a:0},
{q:"What did teams have to design?",o:["a plan to reduce plastic waste","a new website","a car","an advert"],a:0},
{q:"How long did the challenge last?",o:["one hour","one day","one week","ten minutes"],a:0},
{q:"What did the judges watch?",o:["how students listened, shared tasks and handled disagreements","only the final plans","only their grades","their clothes"],a:0},
{t:"open",q:"Why were most of the chosen interns from the second group?",a:"Because they showed soft skills such as teamwork, listening and leadership, which the company valued more than top grades alone.",m:1}]},
{id:"s5",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct Arabic translation: 'Hard skills may help you get a job, but soft skills help you keep it.'",o:["قد تساعدك المهارات الفنية في الحصول على وظيفة، لكن المهارات الشخصية تساعدك على الاحتفاظ بها.","المهارات الشخصية تساعدك في الحصول على وظيفة فقط.","لا تحتاج أي مهارات للاحتفاظ بوظيفتك.","المهارات الفنية تجعلك تفقد وظيفتك."],a:0},
{q:"Choose the correct English translation: «طلعت حرب، الذي أسس بنك مصر، كان صاحب رؤية.»",o:["Talaat Harb, who founded Bank Misr, was a visionary.","Talaat Harb, which founded Bank Misr, was a visionary.","Bank Misr founded Talaat Harb's vision.","Talaat Harb was founded by Bank Misr."],a:0},
{t:"open",q:"Translate into Arabic: 'Employers look for a balance of technical and personal skills.'",a:"يبحث أصحاب العمل عن توازن بين المهارات الفنية والشخصية.",m:1}]},
{id:"s6",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{q:"Why did the train stop in the middle of the jungle?",o:["The railway line had not been completed.","The engine broke down.","Fix stopped it.","There was a storm."],a:0},
{q:"How much did Fogg pay for the elephant?",o:["two thousand pounds","twenty thousand pounds","fifty pounds","two hundred pounds"],a:0},
{t:"open",q:"What did Fogg lose and what did he gain in Chapter 6?",a:"He lost money and time, but he gained something more valuable: he saved Aouda's life, showing that doing the right thing matters more than keeping a schedule.",m:1}]},
{id:"s7",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a descriptive essay (150–180 words) about the skills needed for your dream job. Describe both hard and soft skills and use at least two relative clauses.",a:"Model plan: Hook + the job → hard skills needed (which…) → soft skills needed (who…, whose…) → how you are preparing + conclusion.",m:4}]}]};
window.SCHOOL.sec2.units[6]={n:6,title:"Soft Skills vs Hard Skills",ar:"المهارات الشخصية والمهارات الفنية",icon:"💼",
 intro:"إيه الفرق بين المهارات الفنية والشخصية، وإزاي تبني مستقبلك المهني — مع جمل الوصل المحددة وغير المحددة والمقال الوصفي.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
