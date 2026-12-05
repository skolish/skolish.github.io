/* Skolish · تالتة إعدادي · Term 1 · Unit 3 — original Skolish content */
(function(){
const W={
"Artificial Intelligence":{e:"🧠",pos:"n",ar:"الذكاء الاصطناعي",def:"computer systems that can learn, solve problems and make decisions like humans",ex:"Artificial Intelligence helps doctors read X-rays faster.",exAr:"الذكاء الاصطناعي بيساعد الدكاترة يقروا الأشعة أسرع."},
robot:{e:"🤖",pos:"n",ar:"روبوت / إنسان آلي",def:"a machine that can move and do tasks automatically",ex:"A robot puts the bottles into boxes in the factory.",exAr:"روبوت بيحط الزجاجات في الكراتين في المصنع."},
advanced:{e:"🚀",pos:"adj",ar:"متقدم / متطوّر",def:"very modern and developed; not basic",ex:"This phone has a very advanced camera.",exAr:"الموبايل ده فيه كاميرا متطورة جدًا.",ant:"basic"},
limits:{e:"🚧",pos:"n",ar:"حدود",def:"the points where something stops or cannot go further",ex:"Robots still have limits; they can't feel emotions.",exAr:"الروبوتات لسه ليها حدود؛ مش بتحس بالمشاعر."},
emotions:{e:"😊",pos:"n",ar:"مشاعر / عواطف",def:"feelings like happiness, sadness, anger or fear",ex:"Music can make us feel strong emotions.",exAr:"المزيكا ممكن تخلينا نحس بمشاعر قوية.",syn:"feelings"},
behavior:{e:"🐕",pos:"n",ar:"سلوك / تصرّف",def:"the way someone or something acts",ex:"The robot changes its behavior after each mistake.",exAr:"الروبوت بيغيّر تصرفه بعد كل غلطة."},
tasks:{e:"📋",pos:"n",ar:"مهام",def:"jobs or pieces of work that need to be done",ex:"Robots can do boring tasks for us.",exAr:"الروبوتات ممكن تعمل المهام المملة بدالنا."},
humans:{e:"👨‍👩‍👧",pos:"n",ar:"البشر",def:"people; men, women and children",ex:"Humans still control the machines.",exAr:"البشر لسه بيتحكموا في الآلات."},
innovation:{e:"💡",pos:"n",ar:"ابتكار",def:"a new idea, method or invention",ex:"Driverless cars are a great innovation.",exAr:"العربيات اللي من غير سواق ابتكار عظيم."},
compose:{e:"🎼",pos:"v",ar:"يؤلّف (مزيكا / شعر)",def:"to write music, a poem or a song",ex:"Some AI programs can compose music.",exAr:"فيه برامج ذكاء اصطناعي بتقدر تألّف مزيكا.",syn:"create"},
creative:{e:"🎨",pos:"adj",ar:"مبدع",def:"able to produce new and unusual ideas",ex:"Hany is very creative; he designs his own games.",exAr:"هاني مبدع جدًا؛ بيصمم ألعابه بنفسه."},
customize:{e:"🛠️",pos:"v",ar:"يخصّص / يفصّل حسب الطلب",def:"to change something to suit a particular person",ex:"The app customizes lessons for each student.",exAr:"التطبيق بيخصص الدروس لكل طالب."},
instantly:{e:"⚡",pos:"adv",ar:"فورًا / في الحال",def:"immediately; without any delay",ex:"The answers were checked instantly.",exAr:"الإجابات اتصححت فورًا.",syn:"immediately"},
confused:{e:"😵‍💫",pos:"adj",ar:"مرتبك / متلخبط",def:"unable to understand or think clearly",ex:"I was confused by the difficult question.",exAr:"اتلخبطت من السؤال الصعب."},
notice:{e:"👀",pos:"v",ar:"يلاحظ",def:"to see or become aware of something",ex:"Did you notice that Ali was sad today?",exAr:"لاحظت إن علي كان زعلان النهارده؟"},
feedback:{e:"📝",pos:"n",ar:"تقييم / ملاحظات",def:"comments about how well you have done something",ex:"The teacher's feedback helped me improve my essay.",exAr:"ملاحظات المدرّس ساعدتني أحسّن موضوعي."},
initiative:{e:"🚩",pos:"n",ar:"مبادرة",def:"taking action without waiting for others to tell you",ex:"Zeina showed initiative and asked for donations.",exAr:"زينة أخدت المبادرة وطلبت تبرعات."},
donations:{e:"🎁",pos:"n",ar:"تبرعات",def:"money or gifts given to help a project or people",ex:"The hospital was built with donations.",exAr:"المستشفى اتبنت بالتبرعات."},
quit:{e:"🏳️",pos:"v",ar:"يستسلم / يسيب",def:"to stop doing something, often because it is too hard",ex:"Don't quit when things get difficult.",exAr:"ماتستسلمش لما الحاجات تصعب.",syn:"give up"},
disappointed:{e:"😞",pos:"adj",ar:"محبط / خايب الأمل",def:"sad because something did not happen as you hoped",ex:"We were disappointed when the trip was cancelled.",exAr:"اتخضينا وزعلنا لما الرحلة اتلغت."}
};
const X={
climate:{e:"🌦️",ar:"المناخ",def:"the usual weather in a place",ex:"Egypt has a hot, dry climate."},
"driverless car":{e:"🚗",ar:"عربية من غير سواق",def:"a car that drives itself using AI",ex:"Driverless cars will be used in many cities."},
drone:{e:"🛸",ar:"طيارة درون",def:"a small aircraft without a pilot",ex:"Deliveries will be made by drones."},
surgery:{e:"🩺",ar:"عملية جراحية",def:"a medical operation",ex:"Robots can help doctors during surgery."},
program:{e:"💻",ar:"يبرمج / برنامج",def:"to give a computer instructions to do something",ex:"Engineers program robots to clean."},
replace:{e:"🔁",ar:"يحل محل / يستبدل",def:"to take the place of someone or something",ex:"Robots won't replace real teachers."},
"vacuum cleaner":{e:"🧹",ar:"مكنسة كهربا",def:"a machine that cleans floors by sucking up dust",ex:"Our robot vacuum cleaner learns the shape of the room."},
assist:{e:"🦾",ar:"يساعد",def:"to help someone do something",ex:"AI assists farmers in watering their crops."}
};
const VOCAB=[
{t:"Lesson 1 · AI and Robots",ar:"الذكاء الاصطناعي والروبوتات",keys:["Artificial Intelligence","robot","advanced","limits","emotions","behavior","tasks","humans"]},
{t:"Lesson 2 · AI Technology",ar:"تكنولوجيا الذكاء الاصطناعي",keys:["innovation","compose","creative"]},
{t:"Lesson 3 · A Robot Teacher",ar:"مدرّس روبوت",keys:["customize","instantly","confused","notice","feedback"]},
{t:"Lesson 4 · Facing Problems",ar:"مواجهة المشاكل",keys:["initiative","donations","quit","disappointed"]}
];
const READING=[
{id:"p3u3r1",kind:"read",title:"Is Every Robot Smart?",ar:"هل كل روبوت ذكي؟",g:"m",lines:[
["Many people use the words 'robot' and 'AI' as if they mean the same thing, but they are different.","ناس كتير بتستخدم كلمة «روبوت» و«ذكاء اصطناعي» كأنهم نفس المعنى، بس هما مختلفين."],
["A robot is a machine that can move and do tasks, like a robotic arm that paints cars.","الروبوت آلة بتتحرك وبتعمل مهام، زي دراع آلي بيدهن العربيات."],
["Artificial Intelligence is the 'brain' that helps a machine learn and make decisions.","الذكاء الاصطناعي هو «المخ» اللي بيساعد الآلة تتعلم وتاخد قرارات."],
["A simple robot only follows the same orders again and again.","الروبوت البسيط بيمشي على نفس الأوامر مرة ورا مرة."],
["An advanced robot with AI can notice mistakes and change its behavior.","الروبوت المتطور اللي فيه ذكاء اصطناعي يقدر يلاحظ الأخطاء ويغيّر تصرفه."],
["Not all AI lives inside robots: the app that suggests videos on your phone also uses AI.","مش كل الذكاء الاصطناعي جوه روبوتات: التطبيق اللي بيقترح عليك فيديوهات على موبايلك برضه بيستخدم ذكاء اصطناعي."],
["However, AI has limits; it can't truly understand human emotions.","لكن الذكاء الاصطناعي ليه حدود؛ مايقدرش يفهم مشاعر البشر بجد."],
["In the future, smart machines will be used everywhere, but they will still be controlled by humans.","في المستقبل الآلات الذكية هتُستخدم في كل حتة، بس برضه هيتحكم فيها البشر."]],
qs:[{q:"What is a robot, according to the text?",o:["a machine that can move and do tasks","a computer program only","a human brain","a mobile app"],a:0},
{q:"AI is described as the ____ of a machine.",o:["brain","arm","engine","battery"],a:0},
{q:"What can an advanced robot with AI do?",o:["notice mistakes and change its behavior","only follow the same orders","feel emotions","live without electricity"],a:0},
{q:"Which example uses AI without a robot?",o:["an app that suggests videos","a robotic arm","a factory machine","a vacuum cleaner without AI"],a:0},
{q:"What is one limit of AI?",o:["It can't truly understand emotions.","It can't learn.","It can't do tasks.","It is always cheap."],a:0},
{q:"The word 'they' in the last sentence refers to ____ .",o:["smart machines","humans","emotions","apps"],a:0}],
open:[{q:"What is the difference between a simple robot and an advanced robot?",a:"A simple robot only follows the same orders, but an advanced robot with AI can notice mistakes, learn and change its behavior."},
{q:"Do you think AI will control people in the future? Why/Why not?",a:"No, because smart machines will still be controlled by humans, and AI can't understand emotions."}]},
{id:"p3u3r2",kind:"listen",title:"Can a Computer Be Creative?",ar:"هل الكمبيوتر ممكن يبقى مبدع؟",g:"f",lines:[
["Adham, I read that an AI program composed a whole song yesterday!","يا أدهم، قريت إن برنامج ذكاء اصطناعي ألّف أغنية كاملة امبارح!"],
["Really? I know it can draw pictures, but a song?","بجد؟ أنا عارف إنه بيرسم صور، بس أغنية؟"],
["Yes. It learns from thousands of songs and then makes something new.","أيوه. بيتعلم من آلاف الأغاني وبعدين بيعمل حاجة جديدة."],
["That's a great innovation, but is it really creative?","ده ابتكار عظيم، بس هل هو مبدع بجد؟"],
["I think creative people need feelings. A computer has no emotions.","أنا شايفة إن المبدعين محتاجين مشاعر. الكمبيوتر مالوش مشاعر."],
["I agree, Lina. AI is a tool that helps us; it isn't a replacement for human artists.","موافقك يا لينا. الذكاء الاصطناعي أداة بتساعدنا؛ مش بديل للفنانين البشر."]],
qs:[{q:"What did the AI program do yesterday?",o:["composed a song","wrote a novel","drove a car","painted a house"],a:0},
{q:"How does the AI make something new?",o:["It learns from thousands of songs.","It copies one song.","It asks a singer.","It feels emotions."],a:0},
{q:"According to Lina, creative people need ____ .",o:["feelings","computers","money","robots"],a:0},
{q:"What do Adham and Lina agree on?",o:["AI is a tool, not a replacement.","AI is better than artists.","Songs are boring.","Computers have emotions."],a:0},
{q:"A synonym of 'compose' is ____ .",o:["create","destroy","sell","forget"],a:0}]},
{id:"p3u3r3",kind:"listen",title:"AI in Everyday Life",ar:"الذكاء الاصطناعي في حياتنا",g:"m",lines:[
["Artificial Intelligence is already part of our daily lives.","الذكاء الاصطناعي بقى خلاص جزء من حياتنا اليومية."],
["In hospitals, it helps doctors find diseases early.","في المستشفيات بيساعد الدكاترة يكتشفوا الأمراض بدري."],
["On the roads, it controls traffic lights to reduce traffic jams.","في الشوارع بيتحكم في إشارات المرور علشان يقلل الزحمة."],
["In schools, it can customize exercises for each student.","في المدارس ممكن يخصص التمارين لكل طالب."],
["One big benefit is that AI doesn't get tired, so it reduces human errors.","من أكبر فوايده إنه مش بيتعب، فبيقلل أخطاء البشر."],
["But experts warn that personal information must be protected.","بس الخبراء بيحذّروا إن المعلومات الشخصية لازم تتحمي."]],
qs:[{q:"How does AI help doctors?",o:["It helps them find diseases early.","It replaces them.","It cleans hospitals.","It cooks for patients."],a:0},
{q:"How is AI used on the roads?",o:["It controls traffic lights.","It builds roads.","It sells cars.","It drives all buses."],a:0},
{q:"One benefit of AI is that it ____ .",o:["reduces human errors","gets tired quickly","works only at night","replaces students"],a:0},
{q:"Where is AI used, according to the talk?",o:["in many fields like medicine, transport and education","in schools only","in games only","in factories only"],a:0},
{q:"What do experts warn about?",o:["protecting personal information","using phones in class","eating fast food","playing sports"],a:0}]},
{id:"p3u3r4",kind:"read",title:"Ms. Byte",ar:"الأستاذة بايت",g:"f",lines:[
["When the students of class 3/2 entered their classroom on Sunday, they stopped in surprise.","لما طلاب فصل ٣/٢ دخلوا فصلهم يوم الأحد، وقفوا من المفاجأة."],
["A shiny robot was standing beside the board. 'Good morning! I am Ms. Byte, your teacher this week,' it said.","كان فيه روبوت لامع واقف جنب السبورة. قال: «صباح الخير! أنا الأستاذة بايت، مدرّستكم الأسبوع ده.»"],
["Ms. Byte knew each student's weak points. Hassan was given extra fractions, and Dina was given reading games.","الأستاذة بايت كانت عارفة نقط ضعف كل طالب. حسن خد كسور زيادة، ودينا خدت ألعاب قراية."],
["Every answer was checked instantly, and the feedback appeared on their tablets in seconds.","كل إجابة كانت بتتصحح فورًا، والتقييم بيظهر على التابلت في ثواني."],
["By Wednesday, however, Dina felt something was missing.","لكن يوم الأربع، دينا حسّت إن فيه حاجة ناقصة."],
["Ms. Byte never laughed at their jokes and never noticed when someone was sad.","الأستاذة بايت عمرها ما ضحكت على هزارهم، ولا لاحظت لما حد يكون زعلان."],
["When Mr. Fathy came back the next week, the whole class cheered.","لما الأستاذ فتحي رجع الأسبوع اللي بعده، الفصل كله صقّف."],
["The students had learned a lot, but they had also learned that machines can't replace caring teachers.","الطلاب اتعلموا كتير، بس اتعلموا كمان إن الآلات ماتقدرش تحل محل المدرسين اللي بيهتموا."]],
qs:[{q:"Why did the students stop in surprise?",o:["A robot was standing beside the board.","The room was empty.","The board was broken.","Mr. Fathy was angry."],a:0},
{q:"What extra work was Hassan given?",o:["fractions","reading games","drawing","songs"],a:0},
{q:"How quickly did the feedback appear?",o:["in seconds","the next day","after a week","never"],a:0},
{q:"What did Ms. Byte never do?",o:["notice when someone was sad","check answers","teach lessons","give feedback"],a:0},
{q:"How did the class feel when Mr. Fathy came back?",o:["happy","bored","angry","confused"],a:0},
{q:"The main lesson of the story is that ____ .",o:["machines can't replace caring teachers","robots are better than teachers","tablets are dangerous","fractions are easy"],a:0}],
open:[{q:"Mention two good things about Ms. Byte.",a:"She knew each student's weak points and customized their work, and she checked answers and gave feedback instantly."},
{q:"Why did Dina feel that something was missing?",a:"Because Ms. Byte had no emotions; she never laughed at their jokes or noticed when someone was sad."}]}
];
const GRAMMAR=[
{id:"p3u3g1",title:"Future Simple (will) — Active",ar:"المستقبل البسيط (will) — المبني للمعلوم",video:"u3g1",blocks:[
{type:"intro",en:"We use *will + infinitive* to predict the future, to make promises and to decide something at the moment of speaking.",ar:"بنستخدم will + المصدر علشان نتوقع المستقبل، أو نوعد، أو ناخد قرار في نفس اللحظة."},
{type:"table",title:"Form · التكوين",head:["","Form","Example"],rows:[["✔ Positive","S + will + inf.","Robots will do many jobs."],["✘ Negative","S + won't (will not) + inf.","AI won't replace teachers."],["❓ Question","Will + S + inf. … ?","Will robots understand feelings?"]],neg:1},
{type:"uses",title:"Uses · الاستخدامات",ar:"",items:[["🔮","Prediction","In 2050, cars will drive themselves.","توقع"],["🤝","Promise","I will help you with your project.","وعد"],["⚡","Instant decision","It's cold. I'll close the window.","قرار لحظي"],["🧭","With think / hope / expect","I think AI will change education.","مع أفعال الرأي"]]},
{type:"tip",en:"After *will* use the infinitive without *to* and without *s*: *will help* ✔ — *will helps* ✘ — *will to help* ✘.",ar:"بعد will مصدر من غير to ومن غير s."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Father ______ (fix) his car tomorrow. → will fix","Do you think AI ______ (learn) to understand feelings? → will learn","Robots ______ (not / replace) humans. → won't replace"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"I think AI ____ our lives in the future.",o:["will change","changes","changed","will changes"],a:0},
{q:"Father ____ his car tomorrow.",o:["will fix","fixed","fixes","has fixed"],a:0},
{q:"Don't worry. I ____ you with your homework.",o:["'ll help","helped","have helped","am helped"],a:0},
{q:"Robots ____ real teachers completely.",o:["won't replace","don't replaced","won't replaces","not will replace"],a:0},
{q:"____ people travel in driverless cars in 2050?",o:["Will","Do","Are","Have"],a:0},
{q:"It's very hot. I ____ the air conditioner.",o:["'ll switch on","switched on","have switched on","switch on to"],a:0}]},
{type:"fill",title:"Complete with will / won't",ar:"كمّل بـ will أو won't",items:[
{q:"I promise I ____ (tell) anyone your secret. (negative)",a:"won't tell|will not tell"},
{q:"In the future, people ____ (live) longer thanks to AI.",a:"will live|'ll live"},
{q:"____ you ____ (come) to the science fair next week?",a:"Will / come"}]}]},
{id:"p3u3g2",title:"Future Simple Passive",ar:"المستقبل البسيط المبني للمجهول",video:"u3g2",blocks:[
{type:"intro",en:"We use the future passive to talk about actions that will be done in the future when the action is more important than the doer. Form: *will + be + p.p.*",ar:"بنستخدم المستقبل المبني للمجهول لحاجات هتتعمل في المستقبل لما الفعل يهمنا أكتر من الفاعل. التكوين: will + be + التصريف التالت."},
{type:"table",title:"Active → Passive",head:["Active","Passive"],rows:[["We will finish the project next Friday.","The project will be finished next Friday."],["The teacher will check the papers.","The papers will be checked by the teacher."],["AI won't replace teachers.","Teachers won't be replaced by AI."],["Will they build a new school?","Will a new school be built?"]],neg:2},
{type:"uses",title:"Common future-passive phrases",ar:"",items:[["🚗","will be used","Driverless cars will be used everywhere.","هتُستخدم"],["🔒","will be protected","Information will be protected by special programs.","هتتحمي"],["💊","will be discovered","New medicines will be discovered by AI.","هتتكتشف"],["📦","will be made","Deliveries will be made by drones.","هتتعمل"]]},
{type:"tip",en:"In the passive, *be* never changes after *will*: *will be checked* ✔ — *will checked* ✘ — *will being checked* ✘ — *will is checked* ✘.",ar:"بعد will دايمًا be زي ما هي — مفيش is / are / being."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["The exam papers will ______ (check) by the teacher. → be checked","Correct: The test will corrected by the teacher. → will be corrected","Make passive: problem / will / solved / the engineer → The problem will be solved by the engineer.","Robots will ______ (being) developed. → be"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"The exam papers will ____ by the teacher.",o:["be checked","checked","check","being checked"],a:0},
{q:"Our essays ____ next week.",o:["will be returned","will return","will returned","are return"],a:0},
{q:"Driverless cars ____ everywhere in the future.",o:["will be used","will use","will being used","will used"],a:0},
{q:"The message ____ to everyone next week.",o:["will be sent","will send","has sent","sent"],a:0},
{q:"New medicines will be discovered ____ AI.",o:["by","with","from","of"],a:0},
{q:"A new library ____ next year.",o:["will be built","will build","is building","builds"],a:0},
{q:"____ the results be announced tomorrow?",o:["Will","Are","Do","Have"],a:0}]},
{type:"fill",title:"Correct form / correct the mistake",ar:"صحّح الفعل أو الغلط",items:[
{q:"The test will corrected by the teacher. → The test will ____ corrected.",a:"be"},
{q:"Robots will ____ (being) developed to do important tasks.",a:"be"},
{q:"Cars will ____ (drive) by computers.",a:"be driven"},
{q:"Information will ____ (protect) by special programs.",a:"be protected"}]}]}
];
const VSTUDY={fam:[["advance","advanced (adj) · advancement (n)"],["limit","limits (n) · limited (adj) · unlimited (adj)"],["emotion","emotional (adj) · emotionally (adv)"],["behave","behavior (n)"],["innovate","innovation (n) · innovative (adj)"],["create","creative (adj) · creativity (n) · creation (n)"],["custom","customize (v) · customized (adj)"],["instant","instantly (adv)"],["confuse","confused (adj) · confusing (adj) · confusion (n)"],["donate","donation (n) · donor (n)"],["disappoint","disappointed (adj) · disappointing (adj)"],["initiate","initiative (n)"]],
preps:[["🦾","be used for","AI is used for translating texts."],["🔁","be replaced by","Some jobs will be replaced by robots."],["🎛️","be controlled by","AI will be controlled by humans."],["😞","be disappointed with","She was disappointed with her result."],["😵‍💫","be confused about","I'm confused about the new rules."],["🧪","depend on","Robots depend on electricity."]],
confuse:[["confused / confusing","confused = الشخص المتلخبط · confusing = الحاجة اللي بتلخبط"],["disappointed / disappointing","disappointed = الشخص · disappointing = الحاجة"],["will be + p.p. / will + inf.","will be checked (مجهول) · will check (معلوم)"],["robot / AI","robot = آلة بتتحرك · AI = المخ اللي بيخليها تتعلم"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"The new math rules were very ____ , so I asked the teacher. (confuse)",o:["confusing","confused","confusion","confuse"],a:0},
{q:"I was ____ when I couldn't solve the problem. (confuse)",o:["confused","confusing","confusion","confuses"],a:0},
{q:"The film was ____ ; it had a bad ending. (disappoint)",o:["disappointing","disappointed","disappointment","disappoint"],a:0},
{q:"Some jobs will be replaced ____ robots.",o:["by","with","for","on"],a:0},
{q:"Drawing needs a lot of ____ . (create)",o:["creativity","creative","create","creatively"],a:0},
{q:"The clinic was built with generous ____ . (donate)",o:["donations","donate","donors","donated"],a:0}]}]};
const WRITING={
narrative:{title:"Email: AI in the Future",ar:"إيميل: الذكاء الاصطناعي في المستقبل",type:"Email · about 110 words",plan:[["👋","Greeting","Hi … , How are you?","تحية"],["🎯","Purpose","Say why you are writing","سبب الكتابة"],["🔮","Predictions","Use will + be + p.p.","توقعات بالمبني للمجهول"],["✍️","Closing","Write back soon!","ختام"]],
model:"To: Sandy\nSubject: AI in the future\nHi Sandy,\nHow are you? I'm writing to tell you about an interesting article I read about Artificial Intelligence.\nIn the future, many things will be done by AI. Cars will be driven by computers, and deliveries will be made by drones. New medicines will be discovered faster, and lessons will be customized for every student. However, some people are worried that mistakes will be made if humans aren't involved. That's why rules will be created to keep everyone safe.\nIn my opinion, AI will make our lives easier, but it must always be controlled by humans.\nWhat do you think?\nWrite back soon!\nBest wishes,\nNader"},
essay:{title:"Paragraph: The Benefits of AI",ar:"فقرة: فوايد الذكاء الاصطناعي",type:"Paragraph · about 110 words",plan:[["🎯","Topic sentence","AI will bring many benefits","الفكرة الرئيسية"],["🏥","Benefit 1","health","صحة"],["🏫","Benefit 2","education / transport","تعليم / مواصلات"],["⚠️","Ending","A limit + your opinion","حدود + رأيك"]],
model:"Artificial Intelligence will bring many benefits to our lives in the future. Firstly, it will be used in hospitals to find diseases early, so many lives will be saved. Secondly, lessons will be customized for each student, and homework will be checked instantly, so students will get fast feedback. Thirdly, traffic lights will be controlled by smart programs, which will reduce traffic jams and accidents. AI will also do boring and dangerous tasks for humans. However, AI has limits; it can't understand emotions, and it can't replace the care of a real doctor or teacher. In my opinion, AI is a great innovation, but it should always be controlled by humans."},
english:{title:"Short Talk: My Robot Invention",ar:"عرض قصير: اختراعي الروبوت",type:"Description · about 110 words",plan:[["🤖","Name","What is your robot called?","اسمه"],["🛠️","Tasks","What will it do?","هيعمل إيه"],["⚙️","How","How will it be used / controlled?","هيتستخدم إزاي"],["🌍","Benefit","Why it is useful","فايدته"]],
model:"My invention is called 'Green Bot', a small robot that will help farmers in Egypt. Firstly, it will be used to check the soil every morning. It will measure the water in the ground, and then the plants will be watered automatically. Secondly, the robot will notice sick plants instantly, and the farmer will be sent a message on his phone. Green Bot will be powered by the sun, so it won't need fuel. Of course, it will be controlled by the farmer, who will decide what to plant and when. I believe my robot will save water, time and money, and it will help our farmers grow more food."},
orderParas:["I'm writing to tell you about an interesting article I read about AI.","In the future, many things will be done by AI; cars will be driven by computers.","However, some people are worried that mistakes will be made.","In my opinion, AI will make life easier, but it must be controlled by humans."],
theory:[{q:"An email to a friend should start with ____ .",o:["a greeting like 'Hi Sandy,'","'In conclusion,'","'Once upon a time,'","the date only"],a:0},
{q:"Which sentence is in the future passive?",o:["New medicines will be discovered.","New medicines will discover.","New medicines discovered.","New medicines are discovering."],a:0},
{q:"Which phrase says why you are writing?",o:["I'm writing to tell you about …","Best wishes,","Write back soon!","How are you?"],a:0},
{q:"Which word introduces a contrast?",o:["However,","Firstly,","Also,","Then,"],a:0},
{q:"A good closing phrase for an email is ____ .",o:["Talk to you later!","Dear students,","The end.","First of all,"],a:0}]};
const GAMES={pairs:[["🤖","robot"],["🚀","advanced"],["😊","emotions"],["💡","innovation"],["🎼","compose"],["🎁","donations"]],
spell:[["🤖","robot"],["🚀","advanced"],["🚧","limits"],["😊","emotions"],["🐕","behavior"],["📋","tasks"],["💡","innovation"],["🎼","compose"],["🎨","creative"],["🛠️","customize"],["⚡","instantly"],["👀","notice"],["📝","feedback"],["🚩","initiative"],["🏳️","quit"]],
speed:[["The papers will be checked tomorrow.",true],["The papers will checked tomorrow.",false],["AI won't replace teachers.",true],["AI won't replaces teachers.",false],["New roads will be built next year.",true],["New roads will be build next year.",false],["Will robots understand feelings?",true],["Do robots will understand feelings?",false],["I was confused by the question.",true],["I was confusing by the question.",false],["The film was disappointing.",true],["The film was disappointed.",false]]};
const TEST={title:"Unit 3 Test",minutes:45,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"The word ____ means the point where something stops or cannot go further.",o:["limits","tasks","emotions","donations"],a:0},
{q:"Robots can't truly understand ____ like happiness and fear.",o:["emotions","tasks","limits","programs"],a:0},
{q:"Some AI programs can ____ music and write poems.",o:["compose","quit","notice","donate"],a:0},
{q:"The homework was checked ____ ; we didn't wait at all.",o:["instantly","slowly","rarely","never"],a:0},
{q:"Money or gifts given to help a project are ____ .",o:["donations","emotions","limits","robots"],a:0},
{q:"Don't ____ when things get difficult. Keep trying!",o:["quit","notice","compose","customize"],a:0},
{q:"Driverless cars ____ everywhere in the future.",o:["will be used","will use","will being used","are used to"],a:0},
{q:"The test will ____ by the teacher tomorrow.",o:["be corrected","corrected","correct","being corrected"],a:0},
{q:"I think robots ____ real teachers.",o:["won't replace","won't replaced","don't will replace","not replace"],a:0},
{q:"New medicines will be discovered ____ AI.",o:["by","for","on","at"],a:0}]},
{id:"s2",icon:"🔤",title:"Correct verb forms",ar:"الصيغة الصحيحة للفعل",qs:[
{q:"Our essays will ____ (return) next week.",o:["be returned","returned","return","be return"],a:0},
{q:"Nader will ____ (travel) to London next week.",o:["travel","be travelled","travelled","travels"],a:0},
{q:"I was ____ (confuse) by the difficult question.",o:["confused","confusing","confusion","confuse"],a:0},
{q:"The team felt ____ (disappoint) when the plants died.",o:["disappointed","disappointing","disappoint","disappointment"],a:0}]},
{id:"s3",icon:"💬",title:"Complete the dialogue",ar:"كمّل الحوار",qs:[
{t:"open",q:"Eman: ________ ? — Ali: Yes, I've read about it. AI is becoming really advanced.",a:"Have you heard about Artificial Intelligence? / Have you read about AI?",m:1},
{t:"open",q:"Eman: Do you think AI will understand emotions? — Ali: ________ .",a:"I'm not sure. AI still has limits. / I don't think so.",m:1},
{t:"open",q:"Eman: ________ ? — Ali: It will be used in schools, hospitals and homes.",a:"Where will AI be used in the future?",m:1},
{t:"open",q:"Eman: I can't wait to see the new robots! — Ali: ________ !",a:"Me too! / Neither can I!",m:1}]},
{id:"s4",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["In a small hospital in Fayoum, a new AI system has been installed to help doctors. Patients take a photo of their skin problem with a phone, and the system compares it with thousands of other photos. In less than a minute, it suggests what the problem might be. The doctors say the system is very useful because it saves time, especially when there are many patients. However, they always check the result themselves before giving any medicine. 'The computer is fast, but it doesn't talk to the patient or notice how worried he is,' says Doctor Mona. In the future, similar systems will be used in villages where there aren't enough doctors."],qs:[
{q:"Where has the AI system been installed?",o:["in a small hospital in Fayoum","in a school","in a factory","in Cairo airport"],a:0},
{q:"What do patients do first?",o:["take a photo of their skin problem","pay the doctor","fill in a long form","wait for a week"],a:0},
{q:"How long does the system take?",o:["less than a minute","an hour","a day","a week"],a:0},
{q:"What do the doctors always do?",o:["check the result themselves","trust the computer completely","switch off the system","send patients home"],a:0},
{t:"open",q:"Where will similar systems be used in the future? Why?",a:"In villages where there aren't enough doctors, because they save time and help doctors.",m:1}]},
{id:"s5",icon:"🌻",title:"The Story",ar:"القصة",qs:[
{q:"How did Zeina try to get money for the garden?",o:["She asked the local community for donations.","She sold her books.","She asked the government.","She borrowed from Nancy."],a:0},
{q:"What happened after it rained for two weeks?",o:["Some of their first plants died.","The garden became bigger.","The school closed.","Amal planted more trees."],a:0},
{t:"open",q:"How did the team solve the plant problem?",a:"They changed their plan, researched which plants grow best in their climate and built a better watering system.",m:1}]},
{id:"s6",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write an email of about 110 words to your friend about the benefits of AI in the future. Use the future simple passive.",a:"Model plan: Greeting + purpose → 3 predictions with will be + p.p. (will be used / will be discovered / will be customized) → a limit + your opinion → closing (Write back soon!).",m:4}]}]};
window.SCHOOL.prep3.units[3]={n:3,title:"Artificial Intelligence",ar:"الذكاء الاصطناعي",icon:"🤖",
 intro:"الفرق بين الروبوت والذكاء الاصطناعي، الابتكار، مدرّس روبوت وحدود الآلات — مع المستقبل البسيط المبني للمعلوم والمجهول وكتابة الإيميل.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
