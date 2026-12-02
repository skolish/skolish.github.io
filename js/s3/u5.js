/* Skolish · تالتة ثانوي · Term 1 · Unit 5 — original Skolish content */
(function(){
const W={
workforce:{e:"👷",pos:"n",ar:"القوى العاملة",def:"all the people who work in a country or company",ex:"AI will change the future workforce.",exAr:"الذكاء الاصطناعي هيغيّر القوى العاملة في المستقبل."},
repetitive:{e:"🔁",pos:"adj",ar:"متكرر / روتيني",def:"involving doing the same thing many times",ex:"Robots are good at repetitive tasks.",exAr:"الروبوتات شاطرة في المهام المتكررة."},
mindset:{e:"🧠",pos:"n",ar:"عقلية / طريقة تفكير",def:"a person's way of thinking and attitude",ex:"A growth mindset helps you learn from mistakes.",exAr:"عقلية النمو بتساعدك تتعلم من غلطاتك."},
"human insight":{e:"💡",pos:"n",ar:"البصيرة الإنسانية",def:"the deep understanding that comes from human experience",ex:"Doctors still need human insight to make decisions.",exAr:"الدكاترة لسه محتاجين البصيرة الإنسانية علشان ياخدوا القرارات."},
collaboration:{e:"🤝",pos:"n",ar:"تعاون",def:"working together with others to achieve something",ex:"The project was a collaboration between engineers and designers.",exAr:"المشروع كان تعاون بين مهندسين ومصممين."},
"digital literacy":{e:"💻",pos:"n",ar:"الثقافة الرقمية",def:"the ability to use digital technology safely and effectively",ex:"Digital literacy is essential for every job today.",exAr:"الثقافة الرقمية أساسية لأي شغلانة النهارده."},
flexibility:{e:"🤸",pos:"n",ar:"مرونة",def:"the ability to change easily to suit new situations",ex:"Employers value flexibility and creativity.",exAr:"أصحاب الشغل بيقدّروا المرونة والإبداع."},
"emotional intelligence":{e:"❤️",pos:"n",ar:"الذكاء العاطفي",def:"the ability to understand and manage your own and others' feelings",ex:"Leaders need emotional intelligence.",exAr:"القادة محتاجين ذكاء عاطفي."},
"critical thinking":{e:"🔍",pos:"n",ar:"التفكير النقدي",def:"the ability to analyse information carefully before judging",ex:"Critical thinking helps you spot fake news.",exAr:"التفكير النقدي بيساعدك تكتشف الأخبار المزيفة."},
upskill:{e:"📈",pos:"v",ar:"يطوّر مهاراته",def:"to learn new skills, especially for work",ex:"Workers must upskill to keep their jobs.",exAr:"العمال لازم يطوروا مهاراتهم علشان يحافظوا على شغلهم."},
career:{e:"🧭",pos:"n",ar:"مسيرة مهنية",def:"the series of jobs a person does in their working life",ex:"She started her career as a nurse.",exAr:"بدأت مسيرتها المهنية كممرضة."},
construction:{e:"🏗️",pos:"n",ar:"بناء / تشييد",def:"the work of building houses, roads, etc.",ex:"Drones are now used in construction.",exAr:"الدرونز بقت بتستخدم في البناء."},
obsolete:{e:"📼",pos:"adj",ar:"عفا عليه الزمن",def:"no longer used because something newer exists",ex:"Some jobs may become obsolete.",exAr:"فيه وظايف ممكن تختفي ومحدش يستخدمها."},
adaptable:{e:"🦎",pos:"adj",ar:"قابل للتكيّف",def:"able to change to suit new conditions",ex:"Adaptable workers succeed in a changing world.",exAr:"العمال اللي بيتكيفوا بينجحوا في عالم متغير."},
"narrative writing":{e:"📖",pos:"n",ar:"الكتابة السردية",def:"writing that tells a story with characters, events and an ending",ex:"Narrative writing needs a clear sequence of events.",exAr:"الكتابة السردية محتاجة ترتيب أحداث واضح."},
causative:{e:"🛠️",pos:"adj",ar:"سببي (have / get)",def:"a structure showing that someone arranges for another person to do something",ex:"'I had my car repaired' is a causative sentence.",exAr:"I had my car repaired جملة سببية."}
};
const X={employer:{e:"🏢",ar:"صاحب العمل",def:"a person or company that pays people to work",ex:"Employers look for teamwork skills."},
automation:{e:"🤖",ar:"أتمتة",def:"using machines to do work automatically",ex:"Automation is growing fast."},
freelancer:{e:"💼",ar:"عامل حر",def:"a person who works for different clients",ex:"Many designers work as freelancers."},
"CV":{e:"📄",ar:"سيرة ذاتية",def:"a document describing your education and experience",ex:"Update your CV every year."},
interview:{e:"🗣️",ar:"مقابلة",def:"a formal meeting to decide if someone gets a job",ex:"She prepared well for the interview."},
creativity:{e:"🎨",ar:"إبداع",def:"the ability to produce new ideas",ex:"Creativity can't be automated easily."},
skill:{e:"🧰",ar:"مهارة",def:"an ability to do something well",ex:"Coding is a useful skill."},
"growth mindset":{e:"🌱",ar:"عقلية النمو",def:"the belief that abilities can grow with effort",ex:"A growth mindset helps students."}};
const VOCAB=[
{t:"Lesson 1 · Discover Your Future!",ar:"اكتشف مستقبلك!",keys:["workforce","career","repetitive","obsolete"]},
{t:"Lesson 2 · Skills for the Future",ar:"مهارات المستقبل",keys:["digital literacy","critical thinking","flexibility","adaptable","upskill"]},
{t:"Lesson 3–4 · Technology & the Power of Humans",ar:"التكنولوجيا وقوة الإنسان",keys:["human insight","emotional intelligence","collaboration","mindset","construction"]},
{t:"Lesson 5 · Life in the Year 2050",ar:"الحياة سنة ٢٠٥٠",keys:["narrative writing","causative"]}
];
const READING=[
{id:"s3u5r1",kind:"read",title:"Jobs That Don't Exist Yet",ar:"وظايف لسه مش موجودة",g:"f",lines:[
["Experts believe that many of today's primary school children will one day do jobs that don't exist yet.","الخبرا بيعتقدوا إن كتير من أطفال الابتدائي النهارده هيشتغلوا في يوم وظايف لسه مش موجودة."],
["Machines and AI are already doing many repetitive tasks in factories, banks and offices.","المكن والذكاء الاصطناعي بالفعل بيعملوا مهام متكررة كتير في المصانع والبنوك والمكاتب."],
["Some traditional jobs may become obsolete, but new careers are appearing every year.","فيه وظايف تقليدية ممكن تختفي، بس فيه مهن جديدة بتظهر كل سنة."],
["Drone pilots, data analysts and AI trainers were almost unknown twenty years ago.","طيارين الدرونز ومحللين البيانات ومدربين الذكاء الاصطناعي كانوا تقريبًا مش معروفين من عشرين سنة."],
["To succeed in this changing workforce, young people need more than good marks.","علشان الشباب ينجحوا في سوق العمل المتغير ده، محتاجين أكتر من الدرجات الكويسة."],
["They need digital literacy, critical thinking and the flexibility to keep learning.","محتاجين ثقافة رقمية، وتفكير نقدي، ومرونة إنهم يفضلوا يتعلموا."],
["Above all, they need a growth mindset: the belief that skills can be developed with effort.","وفوق كل ده، محتاجين عقلية النمو: الإيمان إن المهارات ممكن تتطور بالمجهود."]],
qs:[{q:"What do experts believe about today's children?",o:["They will do jobs that don't exist yet.","They will all become doctors.","They won't need jobs.","They will work in factories."],a:0},
{q:"Which tasks are machines already doing?",o:["repetitive tasks","creative tasks only","teaching","caring for children"],a:0},
{q:"'Obsolete' means ____ .",o:["no longer used","very new","dangerous","expensive"],a:0},
{q:"Which job was almost unknown twenty years ago?",o:["drone pilot","teacher","farmer","doctor"],a:0},
{q:"What do young people need besides good marks?",o:["digital literacy, critical thinking and flexibility","more money","only English","longer holidays"],a:0},
{q:"A growth mindset is the belief that ____ .",o:["skills can be developed with effort","talent is fixed","machines are better","work is boring"],a:0}],
open:[{q:"Why are good marks alone not enough for future jobs, according to the text?",a:"Because the workforce is changing quickly; young people also need digital literacy, critical thinking, flexibility and a growth mindset to keep learning new skills."},
{q:"Name a job you think will appear in the future and explain why.",a:"For example, a 'robot repair technician', because as more homes and factories use robots, people will be needed to fix and maintain them."}]},
{id:"s3u5r2",kind:"listen",title:"The Future Workforce",ar:"قوة العمل في المستقبل",g:"m",lines:[
["By 2050, robots will probably build houses and drive delivery trucks.","بحلول ٢٠٥٠، غالبًا الروبوتات هتبني بيوت وتسوق عربيات التوصيل."],
["But machines still find it hard to understand emotions.","بس المكن لسه صعب عليه يفهم المشاعر."],
["That's why jobs that need emotional intelligence will remain human.","علشان كده الوظايف اللي محتاجة ذكاء عاطفي هتفضل للبشر."],
["Nurses, teachers and counsellors use human insight every day.","الممرضين والمدرسين والمرشدين بيستخدموا البصيرة الإنسانية كل يوم."],
["The future belongs to collaboration between humans and machines.","المستقبل للتعاون بين الإنسان والآلة."]],
qs:[{q:"What will robots probably do by 2050?",o:["build houses and drive delivery trucks","teach children","replace all nurses","write poems"],a:0},
{q:"What do machines find hard?",o:["understanding emotions","lifting objects","working long hours","counting"],a:0},
{q:"Which jobs will remain human?",o:["those that need emotional intelligence","factory jobs","delivery jobs","bank tellers"],a:0},
{q:"Which job uses human insight?",o:["counsellor","truck driver","assembly-line worker","cashier"],a:0},
{q:"The speaker thinks the future belongs to ____ .",o:["collaboration between humans and machines","machines only","humans only","no one"],a:0}]},
{id:"s3u5r3",kind:"listen",title:"Getting Things Done",ar:"إنك تخلّي حد يعمل الحاجة",g:"f",lines:[
["Last month, my father had solar panels installed on our roof.","الشهر اللي فات، بابا ركّب ألواح شمسية على سطح بيتنا (عن طريق حد)."],
["He got a young engineer to design a smart system for the lights.","خلّى مهندس شاب يصمم نظام ذكي للأنوار."],
["Now our electricity bill is checked automatically every week.","دلوقتي فاتورة الكهربا بتتراجع أوتوماتيك كل أسبوع."],
["Next month, we're having the old water heater replaced.","الشهر الجاي، هنغيّر السخان القديم (عن طريق فني)."],
["My father says it's better to have experts do these jobs than to try alone.","بابا بيقول إنه أحسن تخلي الخبرا يعملوا الحاجات دي بدل ما تحاول لوحدك."]],
qs:[{q:"What did the father have installed?",o:["solar panels","a new door","a swimming pool","a satellite dish"],a:0},
{q:"Who designed the smart system?",o:["a young engineer","the father","the speaker","a robot"],a:0},
{q:"'He had solar panels installed' means that ____ .",o:["someone installed them for him","he installed them himself","they were not installed","he sold them"],a:0},
{q:"What will they have replaced next month?",o:["the old water heater","the roof","the car","the lights"],a:0},
{q:"The father believes it's better to ____ .",o:["have experts do the jobs","do everything alone","avoid technology","ask children"],a:0}]},
{id:"s3u5r4",kind:"read",title:"A Day in 2050",ar:"يوم في ٢٠٥٠",g:"m",lines:[
["Youssef woke up at seven when his smart window slowly let in the sunlight.","يوسف صحي الساعة سبعة لما الشباك الذكي دخّل نور الشمس بالراحة."],
["His breakfast had already been prepared by the kitchen assistant.","فطاره كان اتحضّر بالفعل عن طريق مساعد المطبخ."],
["He was a 'city farmer' who managed vertical farms on top of Cairo's skyscrapers.","كان «فلاح مدينة» بيدير مزارع رأسية فوق ناطحات سحاب القاهرة."],
["Robots planted and harvested the crops, but Youssef made the important decisions.","الروبوتات كانت بتزرع وبتحصد، بس يوسف هو اللي بياخد القرارات المهمة."],
["That afternoon, a sudden storm damaged one of the farms' solar roofs.","العصر، عاصفة مفاجئة بوّظت سقف شمسي في مزرعة منهم."],
["The robots stopped; they had never been programmed for such a situation.","الروبوتات وقفت؛ عمرها ما اتبرمجت على موقف زي ده."],
["Youssef calmly organised his team, had the roof repaired and moved the plants to safety.","يوسف نظّم فريقه بهدوء، وصلّح السقف عن طريقهم، ونقل الزرع لمكان آمن."],
["That night, he realised that machines were powerful, but people were still essential.","بالليل، فهم إن المكن قوي، بس البشر لسه أساسيين."]],
qs:[{q:"What was Youssef's job?",o:["a city farmer","a pilot","a doctor","a teacher"],a:0},
{q:"Who prepared his breakfast?",o:["the kitchen assistant","his mother","Youssef","a restaurant"],a:0},
{q:"What did the robots do on the farms?",o:["planted and harvested crops","made decisions","sold the crops","built skyscrapers"],a:0},
{q:"Why did the robots stop during the storm?",o:["They had never been programmed for it.","They were tired.","They were broken by Youssef.","They went home."],a:0},
{q:"'Youssef had the roof repaired' means ____ .",o:["his team repaired it for him","he repaired it alone","it was not repaired","the robots repaired it"],a:0},
{q:"The story's message is that ____ .",o:["people are still essential even with powerful machines","robots are useless","farming is boring","storms are common"],a:0}],
open:[{q:"Identify two features of narrative writing in this story.",a:"It has a main character (Youssef) and a setting (Cairo in 2050); it follows a sequence of events with a problem (the storm) and a resolution (repairing the roof), and ends with a lesson."},
{q:"How does the story show the value of human insight?",a:"The robots stopped because they had not been programmed for a storm, but Youssef used his judgement to organise the team, repair the roof and save the plants."}]}
];
const GRAMMAR=[
{id:"s3u5g1",title:"Causative: have / get something done",ar:"السببية: have / get + مفعول + تصريف تالت",video:"u5g1",blocks:[
{type:"intro",en:"We use the *causative* when we arrange for someone else to do something for us. The focus is on the *job*, not on who does it.",ar:"بنستخدم السببية لما نخلي حد تاني يعمل لنا حاجة. التركيز على الشغلانة مش على اللي عملها."},
{type:"table",title:"Form · التكوين",head:["Tense","Form","Example"],rows:[["Present simple","have/has + obj + p.p.","I have my hair cut every month."],["Past simple","had + obj + p.p.","He had solar panels installed."],["Present perfect","have/has had + obj + p.p.","We have had the car repaired."],["Future","will have + obj + p.p.","She will have her eyes tested."],["Continuous","be having + obj + p.p.","We're having the heater replaced."]],neg:-1},
{type:"uses",title:"get = have (informal)",ar:"",items:[["💇","get + obj + p.p.","I got my hair cut.","= had"],["😩","Bad experiences","She had her phone stolen.","حاجة وحشة حصلت"],["📝","by + doer","I had the CV checked by an expert.","لو مهم"],["❓","Questions","Where do you have your car repaired?",""]]},
{type:"tip",en:"Change the tense of *have*, not the participle: *She is having her room painted* — *She had her room painted*.",ar:"اللي بيتغير زمنه هو have، والتصريف التالت ثابت."},
{type:"list",title:"Common mistakes · أخطاء شائعة",items:["✘ I had repaired my car (I did it myself) ≠ I had my car repaired (someone else)","✘ He had his hair cutting → ✔ cut","✘ We are having replaced the heater → ✔ having the heater replaced"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"My father ____ solar panels installed last month.",o:["had","has","have","having"],a:0},
{q:"I need to have my laptop ____ .",o:["repaired","repair","repairing","to repair"],a:0},
{q:"We are ____ the old heater replaced next week.",o:["having","had","have","has"],a:0},
{q:"She has ____ her CV checked by a career adviser.",o:["had","have","having","has"],a:0},
{q:"Choose the causative: 'A mechanic fixed my car.'",o:["I had my car fixed.","I fixed my car.","My car fixed me.","I had fixed my car."],a:0},
{q:"He ____ his wallet stolen on the bus.",o:["had","made","did","got to"],a:0}]},
{type:"fill",title:"Rewrite using the causative",ar:"أعد الكتابة بالسببية",items:[
{q:"An engineer designed our website. → We ____ our website ____ .",a:"had / designed"},
{q:"A technician will check the computers. → The school will ____ the computers ____ .",a:"have / checked"},
{q:"Someone is painting my room. → I am ____ my room ____ .",a:"having / painted"}]}]},
{id:"s3u5g2",title:"Causative: have someone do / get someone to do",ar:"السببية مع الشخص",video:"u5g2",blocks:[
{type:"intro",en:"When we mention the *person* who does the job, we use *have + person + base verb* or *get + person + to + verb*.",ar:"لما نذكر الشخص اللي بيعمل الشغلانة: have + شخص + مصدر، أو get + شخص + to + مصدر."},
{type:"table",title:"Form · التكوين",head:["Structure","Example","Note"],rows:[["have + person + inf","I had the technician check the cable.","من غير to"],["get + person + to + inf","She got her brother to fix the bike.","بـ to (فيها إقناع)"],["make + person + inf","The coach made us run 5 km.","إجبار"],["let + person + inf","My parents let me choose my career.","سماح"]],neg:-1},
{type:"uses",title:"Compare · قارن",ar:"",items:[["🛠️","have sth done","I had the roof repaired.","الشغلانة"],["👷","have sb do","I had the workers repair the roof.","الشخص + مصدر"],["🗣️","get sb to do","I got the workers to repair it.","get + to"],["⚠️","make / let","No 'to' after make and let (active).",""]]},
{type:"tip",en:"*have someone do* (no *to*) but *get someone to do* (with *to*).",ar:"have من غير to · get بـ to."},
{type:"list",title:"Common mistakes · أخطاء شائعة",items:["✘ I had him to check → ✔ I had him check","✘ I got him check → ✔ I got him to check","✘ She made me to wait → ✔ She made me wait"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"He got a young engineer ____ a smart system.",o:["to design","design","designed","designing"],a:0},
{q:"The manager had the team ____ the report again.",o:["check","to check","checked","checking"],a:0},
{q:"My parents let me ____ my own career.",o:["choose","to choose","chose","choosing"],a:0},
{q:"The coach made us ____ ten laps.",o:["run","to run","ran","running"],a:0},
{q:"I'll get my sister ____ my CV.",o:["to check","check","checked","checking"],a:0}]},
{type:"fill",title:"Complete",ar:"كمّل",items:[
{q:"I had the mechanic ____ (change) the oil.",a:"change"},
{q:"She got her friend ____ (help) her with the project.",a:"to help"},
{q:"They had the robot ____ (pack) the boxes.",a:"pack"}]}]}
];
const VSTUDY={fam:[["repeat","repetitive (adj) · repetition (n)"],["collaborate","collaboration (n) · collaborative (adj)"],["literate","literacy (n) · illiterate (adj)"],["flexible","flexibility (n) · inflexible (adj)"],["emotion","emotional (adj) · emotionally (adv)"],["critic","critical (adj) · criticise (v) · criticism (n)"],["construct","construction (n) · constructive (adj)"],["adapt","adaptable (adj) · adaptation (n)"],["employ","employer (n) · employee (n) · employment (n) · unemployed (adj)"],["create","creativity (n) · creative (adj) · creator (n)"]],
preps:[["🤝","collaborate with","Engineers collaborate with designers."],["📈","be in demand","Data skills are in demand."],["🧭","apply for","She applied for a job at a tech company."],["🦎","adapt to","Workers must adapt to new technology."],["💼","work as","He works as a freelancer."],["🎯","focus on","Focus on skills machines can't copy."]],
confuse:[["employer / employee","employer = صاحب العمل · employee = الموظف"],["job / career","job = شغلانة · career = مسيرة مهنية"],["had sth done / had done sth","had sth done = حد عمله لك · had done = إنت عملته"],["make / let","make = يجبر · let = يسمح"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"Robots are good at ____ tasks. (repeat)",o:["repetitive","repeat","repetition","repeatedly"],a:0},
{q:"Teamwork and ____ are key skills. (collaborate)",o:["collaboration","collaborate","collaborative","collaborator"],a:0},
{q:"Employers value ____ in their workers. (flexible)",o:["flexibility","flexible","flexibly","inflexible"],a:0},
{q:"Workers need to adapt ____ new technologies.",o:["to","with","for","on"],a:0},
{q:"She applied ____ a job as a data analyst.",o:["for","to","at","in"],a:0},
{q:"Many young people are ____ after university. (employ)",o:["unemployed","employment","employer","employ"],a:0}]}]};
const WRITING={
narrative:{title:"Narrative: A Day in the Year 2050",ar:"قصة: يوم في سنة ٢٠٥٠",type:"Narrative · 120–150 words",plan:[["🌅","Opening","Character, time and place","البداية"],["⏭️","Sequence","first, then, later (past tenses)","ترتيب الأحداث"],["⚠️","Problem","Something unexpected","المشكلة"],["✅","Ending + lesson","How it was solved","النهاية والدرس"]],
model:"In 2050, Mona was a doctor in a smart hospital in New Cairo. One morning, she arrived at work and found that the AI system had already examined fifty patients and written their reports. At first, she felt there was nothing left for her to do. Then a little boy came in with his worried mother. The computer said that he had a simple cold, but Mona noticed how pale and quiet he was. Using her experience and human insight, she asked more questions and had extra tests done. The results showed a serious infection that the system had missed. Thanks to her quick decision, the boy recovered within days. That evening, Mona smiled. She knew that machines could help doctors, but caring and careful thinking would always be human jobs."},
essay:{title:"Will AI Take Our Jobs?",ar:"هل الذكاء الاصطناعي هياخد شغلنا؟",type:"Opinion essay · 120–150 words",plan:[["🎯","Opinion","Clear view","رأيك"],["🤖","What AI will do","Repetitive tasks","هيعمل إيه"],["❤️","What humans will do","Insight, creativity, care","البشر هيعملوا إيه"],["📈","Advice","Upskill","نصيحة"]],
model:"Many people fear that artificial intelligence will take their jobs. In my opinion, AI will change jobs more than it will destroy them.\nIt is true that machines are already doing repetitive tasks, such as packing goods, checking documents and answering simple customer questions. Some of these jobs may become obsolete.\nHowever, AI still struggles with creativity, emotional intelligence and complex decisions. Teachers, nurses, designers and leaders will remain essential because people trust human judgement and care.\nMoreover, new careers are appearing, from AI trainers to robot technicians. Workers who upskill and keep a growth mindset will find exciting opportunities.\nIn conclusion, the best way to face the future is not to fear technology, but to learn how to work with it."},
english:{title:"Describing Your Dream Career",ar:"وصف المهنة اللي بتحلم بيها",type:"Paragraph · 6–8 lines",plan:[["🧭","The career","What it is","المهنة"],["🧰","Skills","What you need","المهارات"],["🛠️","Steps","How you will prepare","هتستعد إزاي"],["❤️","Why","Your motivation","ليه"]],
model:"My dream career is to become a renewable-energy engineer. Engineers in this field design solar and wind projects that provide clean electricity. To succeed, I will need strong maths and physics, digital literacy and the ability to collaborate with large teams. I plan to study engineering at university, have my English certified and take online courses in solar design. I want this career because Egypt has enormous sunshine and wind, and I would love to help my country use them to build a cleaner, brighter future."},
orderParas:["In 2050, Mona was a doctor in a smart hospital in New Cairo.","One morning, the AI system had already examined fifty patients.","Mona noticed something the computer had missed and had extra tests done.","The boy recovered, and Mona knew that caring would always be a human job."],
theory:[{q:"Narrative writing usually uses ____ .",o:["past tenses","only the future","only commands","bullet points"],a:0},
{q:"Which linking words show sequence?",o:["First, then, later","However, although","Because, so","For example"],a:0},
{q:"A good narrative includes a problem and a ____ .",o:["resolution","bibliography","table","thesis"],a:0},
{q:"'I had my CV checked' means ____ .",o:["someone checked it for me","I checked it myself","nobody checked it","I will check it"],a:0},
{q:"Which is correct?",o:["I got my brother to help me.","I got my brother help me.","I had my brother to help me.","I made my brother to help me."],a:0}]};
const GAMES={pairs:[["👷","workforce"],["🔁","repetitive"],["🧠","mindset"],["🤝","collaboration"],["💻","digital literacy"],["📼","obsolete"]],
spell:[["👷","workforce"],["🔁","repetitive"],["🧠","mindset"],["🤝","collaboration"],["🤸","flexibility"],["📈","upskill"],["🧭","career"],["🏗️","construction"],["📼","obsolete"],["🦎","adaptable"],["🎨","creativity"],["🏢","employer"]],
speed:[["I had my hair cut.",true],["I had my hair cutting.",false],["He had the technician check the cable.",true],["He had the technician to check the cable.",false],["She got her friend to help her.",true],["She got her friend help her.",false],["We're having the heater replaced.",true],["We're having replaced the heater.",false],["My parents let me choose.",true],["My parents let me to choose.",false],["He had his phone stolen.",true],["He had stolen his phone by a thief.",false]]};
const TEST={title:"Unit 5 Test",minutes:50,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"Robots are good at ____ tasks that people find boring.",o:["repetitive","emotional","flexible","creative"],a:0},
{q:"Some jobs may become ____ because of technology.",o:["obsolete","adaptable","collaborative","digital"],a:0},
{q:"The ability to understand other people's feelings is ____ .",o:["emotional intelligence","digital literacy","construction","automation"],a:0},
{q:"Workers must ____ to keep up with new technology.",o:["upskill","obsolete","repeat","construct"],a:0},
{q:"Working together with others is ____ .",o:["collaboration","flexibility","workforce","mindset"],a:0},
{q:"A growth ____ helps you learn from mistakes.",o:["mindset","career","workforce","literacy"],a:0},
{q:"I need to have my laptop ____ .",o:["repaired","repair","repairing","to repair"],a:0},
{q:"He had the engineer ____ the plans.",o:["check","to check","checked","checking"],a:0},
{q:"She got her brother ____ her with the project.",o:["to help","help","helped","helping"],a:0},
{q:"We are ____ the old heater replaced next week.",o:["having","had","have","has"],a:0}]},
{id:"s2",icon:"🔤",title:"Word formation",ar:"كوّن الكلمة الصح",qs:[
{q:"Employers value ____ and creativity. (flexible)",o:["flexibility","flexible","flexibly","inflexible"],a:0},
{q:"Teamwork depends on good ____ . (collaborate)",o:["collaboration","collaborate","collaborative","collaborator"],a:0},
{q:"Many graduates are ____ because they lack skills. (employ)",o:["unemployed","employer","employment","employee"],a:0}]},
{id:"s3",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["A recent report on the future of work found that about half of today's job skills will need to change within ten years. Machines are expected to take over many repetitive tasks, especially in factories, warehouses and offices. However, the report also found that demand for 'human skills' is growing fast. Employers are looking for people who can solve problems creatively, communicate clearly and work well in teams. Digital literacy is no longer a special skill; it is expected in almost every job. The report advises schools to have students work on real projects with partners, so they can practise collaboration and critical thinking before they enter the workforce."],qs:[
{q:"How many of today's job skills will need to change?",o:["about half","all of them","none","a quarter"],a:0},
{q:"Where will machines take over many tasks?",o:["factories, warehouses and offices","hospitals only","schools only","homes only"],a:0},
{q:"What are employers looking for?",o:["creative problem-solving, communication and teamwork","only technical skills","long working hours","good handwriting"],a:0},
{q:"The report says digital literacy is ____ .",o:["expected in almost every job","a rare special skill","not important","only for engineers"],a:0},
{t:"open",q:"What does the report advise schools to do, and why?",a:"To have students work on real projects with partners, so they can practise collaboration and critical thinking before entering the workforce.",m:1}]},
{id:"s4",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct translation: 'He had his CV checked by a career adviser.'",o:["جعل مستشارًا مهنيًا يراجع سيرته الذاتية.","راجع سيرته الذاتية بنفسه.","كتب سيرة ذاتية لمستشار.","لم يراجع أحد سيرته."],a:0},
{t:"open",q:"Translate into English: «سيحتاج العمال إلى تطوير مهاراتهم باستمرار.»",a:"Workers will need to upskill / develop their skills continuously.",m:1}]},
{id:"s5",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{t:"open",q:"How did Abbé Faria help Edmond understand who had betrayed him?",a:"He listened to Edmond's story and connected the details: Danglars envied his promotion, Fernand wanted Mercédès, and Villefort silenced him to protect his father. So Edmond realised it was a plot, not a mistake.",m:1}]},
{id:"s6",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a narrative (120–150 words) titled 'A Day in the Year 2050'. Include a character, a problem and a resolution, and use the causative at least once.",a:"Model plan: opening (character, time, place) → sequence of events → problem → resolution using human skills → lesson.",m:4}]}]};
window.SCHOOL.sec3.units[5]={n:5,title:"From Muscles to Mindset",ar:"من العضلات للعقلية",icon:"🧠",
 intro:"وظايف المستقبل، المهارات المطلوبة، الإنسان والآلة، والحياة سنة ٢٠٥٠ — مع السببية have / get والكتابة السردية.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
