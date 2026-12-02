/* Skolish · تالتة ثانوي · Term 1 · Unit 2 — original Skolish content */
(function(){
const W={
sophisticated:{e:"⚙️",pos:"adj",ar:"متطور / معقد",def:"advanced and complex in design",ex:"Modern factories use sophisticated machines.",exAr:"المصانع الحديثة بتستخدم مكن متطور جدًا.",ant:"simple"},
adopt:{e:"🤝",pos:"v",ar:"يتبنّى",def:"to start using a new method, idea or technology",ex:"Egypt adopted steam engines in the nineteenth century.",exAr:"مصر اتبنت الماكينات البخارية في القرن التسعتاشر."},
initiative:{e:"🚀",pos:"n",ar:"مبادرة",def:"a new plan or project to achieve a goal",ex:"A national initiative trained thousands of young programmers.",exAr:"مبادرة قومية دربت آلاف المبرمجين الشباب."},
infrastructure:{e:"🌉",pos:"n",ar:"البنية التحتية",def:"the basic systems a country needs, such as roads, bridges and power",ex:"Good infrastructure helps industry grow.",exAr:"البنية التحتية الكويسة بتساعد الصناعة تكبر."},
"cotton gin":{e:"🧶",pos:"n",ar:"محلج القطن",def:"a machine that separates cotton fibres from seeds",ex:"Cotton gins changed farming in Egypt's Delta.",exAr:"محالج القطن غيرت الزراعة في الدلتا."},
troubleshoot:{e:"🛠️",pos:"v",ar:"يحدد المشكلة ويحلها",def:"to find and solve problems in a machine or system",ex:"The technician helped me troubleshoot my laptop.",exAr:"الفني ساعدني ألاقي مشكلة اللابتوب وأحلها."},
driver:{e:"💾",pos:"n",ar:"تعريف (برنامج تشغيل جهاز)",def:"software that allows a computer to work with a device such as a printer",ex:"You need to update the printer driver.",exAr:"محتاج تحدّث تعريف الطابعة."},
version:{e:"🔢",pos:"n",ar:"إصدار / نسخة",def:"a form of something that is slightly different from earlier forms",ex:"Download the latest version of the app.",exAr:"نزّل أحدث إصدار من التطبيق."},
offline:{e:"📴",pos:"adj",ar:"غير متصل بالإنترنت",def:"not connected to the internet",ex:"The system went offline for an hour.",exAr:"النظام فصل عن الإنترنت لمدة ساعة.",ant:"online"},
automation:{e:"🤖",pos:"n",ar:"الأتمتة / التشغيل الآلي",def:"the use of machines to do work that people used to do",ex:"Automation has made car factories faster.",exAr:"الأتمتة خلت مصانع العربيات أسرع."},
efficient:{e:"⚡",pos:"adj",ar:"كفء / فعّال",def:"working well without wasting time or energy",ex:"Modern trains are more efficient than old ones.",exAr:"القطارات الحديثة أكفأ من القديمة.",ant:"inefficient"},
rely:{e:"🧲",pos:"v",ar:"يعتمد على",def:"to depend on someone or something",ex:"Many students rely on spellcheck to write.",exAr:"طلاب كتير بيعتمدوا على المدقق الإملائي في الكتابة."},
replace:{e:"🔄",pos:"v",ar:"يستبدل / يحل محل",def:"to take the place of someone or something",ex:"Will robots replace human workers?",exAr:"هل الروبوتات هتحل محل العمال؟"},
innovation:{e:"💡",pos:"n",ar:"ابتكار",def:"a new idea, method or invention",ex:"Egyptian innovation in irrigation is growing.",exAr:"الابتكار المصري في الري بيكبر."},
drawback:{e:"➖",pos:"n",ar:"عيب",def:"a disadvantage or problem",ex:"The main drawback of the machine is its noise.",exAr:"العيب الرئيسي في المكنة إنها دوشة.",ant:"advantage"},
"argumentative essay":{e:"⚖️",pos:"n",ar:"مقال جدلي / حِجاجي",def:"an essay that gives a clear claim and supports it with reasons and evidence",ex:"Start your argumentative essay with a clear thesis.",exAr:"ابدأ مقالك الحجاجي بفكرة رئيسية واضحة."},
thesis:{e:"📌",pos:"n",ar:"الفكرة الرئيسية / الأطروحة",def:"the main claim of an essay",ex:"Your thesis should appear in the first paragraph.",exAr:"فكرتك الرئيسية لازم تظهر في أول فقرة."},
"counter-argument":{e:"🔁",pos:"n",ar:"الرأي المعارض",def:"an opposing argument that a writer answers",ex:"A strong essay answers a counter-argument.",exAr:"المقال القوي بيرد على الرأي المعارض."}
};
const X={engineer:{e:"👷",ar:"مهندس",def:"a person who designs or builds machines or structures",ex:"Engineers designed the new monorail."},
factory:{e:"🏭",ar:"مصنع",def:"a building where goods are made",ex:"The factory has replaced old machines."},
cable:{e:"🔌",ar:"كابل / سلك",def:"a wire that carries electricity or signals",ex:"Check that the cable is connected."},
update:{e:"⬆️",ar:"تحديث",def:"a newer version of software",ex:"Install the update tonight."},
spellcheck:{e:"✔️",ar:"المدقق الإملائي",def:"a tool that finds spelling mistakes",ex:"Spellcheck missed one mistake."},
irrigation:{e:"💧",ar:"ري",def:"supplying water to land for crops",ex:"Modern irrigation saves water."},
robot:{e:"🤖",ar:"روبوت",def:"a machine that can do tasks automatically",ex:"A robot assembles the cars."},
dynasty:{e:"👑",ar:"أسرة حاكمة",def:"a series of rulers from the same family",ex:"Muhammad Ali's dynasty modernised Egypt."}};
const VOCAB=[
{t:"Lesson 1 · Machines in Egypt",ar:"المكن في مصر",keys:["sophisticated","adopt","initiative","infrastructure","cotton gin"]},
{t:"Lesson 2 · Technical Support Call",ar:"مكالمة دعم فني",keys:["troubleshoot","driver","version","offline"]},
{t:"Lesson 3–4 · Our Machine-Driven World",ar:"عالمنا اللي بيمشي بالمكن",keys:["automation","efficient","rely","replace","innovation","drawback"]},
{t:"Lesson 5 · For or Against?",ar:"مع ولا ضد؟",keys:["argumentative essay","thesis","counter-argument"]}
];
const READING=[
{id:"s3u2r1",kind:"read",title:"From Water Wheels to Smart Factories",ar:"من السواقي للمصانع الذكية",g:"m",lines:[
["For thousands of years, Egyptian farmers relied on simple machines such as the shaduf and the water wheel.","لآلاف السنين، الفلاحين المصريين اعتمدوا على مكن بسيط زي الشادوف والساقية."],
["In the nineteenth century, Egypt adopted steam engines and built its first railways.","في القرن التسعتاشر، مصر اتبنت الماكينات البخارية وبنت أول سكك حديد."],
["Cotton gins in the Delta made cotton one of the country's most important exports.","محالج القطن في الدلتا خلت القطن من أهم صادرات البلد."],
["Later, factories, dams and power stations improved the nation's infrastructure.","بعدها، المصانع والسدود ومحطات الكهربا حسنت البنية التحتية للبلد."],
["Today, sophisticated machines assemble cars, produce medicine and drive modern trains.","النهارده، مكن متطور بيجمّع عربيات وبينتج أدوية وبيسوق قطارات حديثة."],
["Government initiatives have also trained thousands of young people to programme and repair them.","ومبادرات حكومية كمان دربت آلاف الشباب على برمجتها وتصليحها."],
["However, automation brings a challenge: some jobs disappear while new ones appear.","لكن الأتمتة بتجيب تحدي: وظايف بتختفي ووظايف جديدة بتظهر."],
["Experts say that workers who keep learning will always find a place in this changing world.","الخبرا بيقولوا إن العمال اللي بيفضلوا يتعلموا هيلاقوا دايمًا مكان في العالم المتغير ده."]],
qs:[{q:"What did Egyptian farmers rely on for thousands of years?",o:["simple machines like the shaduf","robots","steam engines","computers"],a:0},
{q:"When did Egypt adopt steam engines?",o:["in the nineteenth century","in ancient times","last year","in the 1990s"],a:0},
{q:"What made cotton an important export?",o:["cotton gins","robots","railways","dams"],a:0},
{q:"'Sophisticated' is opposite in meaning to ____ .",o:["simple","advanced","modern","expensive"],a:0},
{q:"What challenge does automation bring?",o:["Some jobs disappear while new ones appear.","Machines stop working.","Trains get slower.","Cotton disappears."],a:0},
{q:"According to experts, which workers will always find a place?",o:["those who keep learning","those who avoid machines","the oldest workers","those who work alone"],a:0}],
open:[{q:"How has the role of machines in Egypt changed over time? Mention three stages.",a:"From simple machines like the shaduf and water wheel, to steam engines, railways and cotton gins in the 19th century, to sophisticated automated machines in modern factories today."},
{q:"Do you agree that automation is more of an opportunity than a threat? Give a reason.",a:"Yes, because although some jobs disappear, new jobs in programming and repair appear, and workers who keep learning can benefit."}]},
{id:"s3u2r2",kind:"listen",title:"Technical Support Call",ar:"مكالمة دعم فني",g:"f",lines:[
["Technician: Good morning, technical support. How can I help?","الفنية: صباح الخير، الدعم الفني. أقدر أساعدك إزاي؟"],
["Customer: My printer has gone offline, and I need to print a report urgently.","العميل: الطابعة فصلت، ومحتاج أطبع تقرير ضروري."],
["Technician: First, check that the cable is connected properly.","الفنية: الأول، اتأكد إن الكابل متوصل كويس."],
["Customer: It's connected. What should I do next?","العميل: متوصل. أعمل إيه بعد كده؟"],
["Technician: Right-click the printer icon and choose 'Update driver'.","الفنية: دوس كليك يمين على أيقونة الطابعة واختار «تحديث التعريف»."],
["Customer: It says the latest version has been installed. It's working now. Thank you!","العميل: بيقول إن أحدث إصدار اتنزّل. اشتغلت دلوقتي. شكرًا!"]],
qs:[{q:"What is the customer's problem?",o:["His printer has gone offline.","His phone is broken.","His laptop is stolen.","He forgot his password."],a:0},
{q:"What does the technician ask first?",o:["to check the cable","to buy a new printer","to restart the city","to call back later"],a:0},
{q:"What does 'Update driver' do?",o:["installs the latest software for the printer","changes the cable","prints the report","turns off the printer"],a:0},
{q:"'Check that the cable is connected' is a ____ .",o:["command","question","statement about the past","conditional"],a:0},
{q:"How does the call end?",o:["The printer works again.","The customer gets angry.","The technician visits.","The call is cut off."],a:0}]},
{id:"s3u2r3",kind:"listen",title:"Can You Write Without Spellcheck?",ar:"تقدر تكتب من غير مدقق إملائي؟",g:"m",lines:[
["A teacher recently told me that her students struggle to write without spellcheck.","مدرّسة قالتلي مؤخرًا إن طلابها بيتعبوا يكتبوا من غير مدقق إملائي."],
["She said that they had become too dependent on their devices.","قالت إنهم بقوا معتمدين زيادة على أجهزتهم."],
["One student told her that he couldn't remember how to spell 'necessary'.","طالب قالها إنه مش فاكر إزاي يكتب كلمة necessary."],
["Of course, machines make our lives more efficient.","طبعًا، المكن بيخلي حياتنا أكفأ."],
["But if we rely on them for everything, we may lose important skills.","بس لو اعتمدنا عليه في كل حاجة، ممكن نخسر مهارات مهمة."]],
qs:[{q:"What do the teacher's students struggle with?",o:["writing without spellcheck","using computers","reading aloud","doing maths"],a:0},
{q:"The teacher said that her students ____ too dependent on devices.",o:["had become","become","will become","are becoming"],a:0},
{q:"What couldn't one student remember?",o:["how to spell 'necessary'","his password","the teacher's name","the date"],a:0},
{q:"According to the speaker, machines make life ____ .",o:["more efficient","more difficult","slower","boring"],a:0},
{q:"The speaker's warning is that ____ .",o:["over-reliance on machines may cause us to lose skills","machines are always bad","spelling is unimportant","teachers use too much technology"],a:0}]},
{id:"s3u2r4",kind:"read",title:"Robots in the Classroom: For or Against?",ar:"روبوتات في الفصل: مع ولا ضد؟",g:"f",lines:[
["Last week, our school debate asked whether robots should help teachers in class.","الأسبوع اللي فات، مناظرة مدرستنا سألت هل الروبوتات المفروض تساعد المدرسين في الفصل."],
["Malak said that robots could mark tests quickly and give every student instant feedback.","ملك قالت إن الروبوتات ممكن تصحح الامتحانات بسرعة وتدي كل طالب رأي فوري."],
["She added that teachers would then have more time to talk to students.","وضافت إن المدرسين ساعتها هيبقى عندهم وقت أكتر يتكلموا مع الطلاب."],
["Adam disagreed. He argued that machines could not understand students' feelings.","آدم ما وافقش. قال إن المكن مش ممكن يفهم مشاعر الطلاب."],
["He told the audience to imagine a sad student talking to a screen.","وقال للجمهور يتخيلوا طالب زعلان بيتكلم مع شاشة."],
["The judges asked both speakers to suggest a solution that kept the best of both.","الحكام طلبوا من الاتنين يقترحوا حل ياخد أحسن ما في الاتنين."],
["In the end, they agreed that robots should support teachers, not replace them.","في الآخر، اتفقوا إن الروبوتات المفروض تساعد المدرسين، مش تحل محلهم."]],
qs:[{q:"What was the debate about?",o:["whether robots should help teachers","school uniforms","homework","sports"],a:0},
{q:"Malak said that robots ____ tests quickly.",o:["could mark","can marked","marks","will marked"],a:0},
{q:"What was Adam's main argument?",o:["Machines can't understand feelings.","Robots are cheap.","Teachers are lazy.","Tests are easy."],a:0},
{q:"'He told the audience to imagine…' is an example of ____ .",o:["a reported command","a direct question","the passive","a conditional"],a:0},
{q:"What did they finally agree?",o:["Robots should support teachers, not replace them.","Robots should replace teachers.","Robots should be banned.","Teachers should become robots."],a:0},
{q:"In an argumentative essay, Adam's point would be a ____ to Malak's.",o:["counter-argument","thesis statement","title","conclusion"],a:0}],
open:[{q:"Report what Malak and Adam said, using reported speech.",a:"Malak said that robots could mark tests quickly and that teachers would have more time to talk to students. Adam said that machines could not understand students' feelings."},
{q:"Which side do you agree with, and why?",a:"I agree with the final decision: robots should support teachers by doing routine tasks, while teachers handle the human and emotional side of learning."}]}
];
const GRAMMAR=[
{id:"s3u2g1",title:"Reported Statements",ar:"الكلام المنقول: الجمل الخبرية",video:"u2g1",blocks:[
{type:"intro",en:"When we report what someone said, the tense usually moves *one step back* if the reporting verb (said / told) is in the past.",ar:"لما ننقل كلام حد بفعل ماضي (said / told)، الزمن بيرجع خطوة لورا."},
{type:"table",title:"Tense changes · تغيير الأزمنة",head:["Direct","Reported","Example"],rows:[["present simple","past simple","'I need help.' → He said he needed help."],["present continuous","past continuous","'I'm working.' → She said she was working."],["present perfect / past","past perfect","'I've fixed it.' → He said he had fixed it."],["will / can / may","would / could / might","'It will work.' → He said it would work."]],neg:-1},
{type:"uses",title:"Other changes · تغييرات تانية",ar:"",items:[["📍","now / today","→ then / that day",""],["📅","tomorrow / yesterday","→ the next day / the day before",""],["🔙","here / this","→ there / that",""],["🗣️","said vs told","He said (that)… / He told me (that)…","told لازم بعدها مفعول"]]},
{type:"tip",en:"*Told* needs an object: *She told me that…* ✔ — *She told that…* ✘. *Said* has no object: *She said that…* ✔ (or *said to me*).",ar:"told + شخص · said من غير شخص."},
{type:"list",title:"Common mistakes · أخطاء شائعة",items:["✘ He said me … → ✔ He told me … / He said to me …","✘ She said she will come → ✔ she would come","No tense change if the reporting verb is present: He says he is tired."]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"'My printer has gone offline.' → He said that his printer ____ offline.",o:["had gone","has gone","goes","was go"],a:0},
{q:"'I can't remember the word.' → He said he ____ remember the word.",o:["couldn't","can't","won't","didn't can"],a:0},
{q:"She ____ me that the machine was broken.",o:["told","said","spoke","talked"],a:0},
{q:"'We will finish tomorrow.' → They said they would finish ____ .",o:["the next day","tomorrow","yesterday","the day before"],a:0},
{q:"'I am fixing the cable now.' → He said he ____ the cable then.",o:["was fixing","is fixing","fixed","has fixed"],a:0},
{q:"The teacher said that her students ____ too dependent on devices.",o:["had become","have become","become","will become"],a:0}]},
{type:"fill",title:"Report these statements",ar:"انقل الجمل دي",items:[
{q:"'I need a new laptop.' → She said that she ____ a new laptop.",a:"needed"},
{q:"'The robot will help us.' → He said that the robot ____ help them.",a:"would"},
{q:"'I have installed the update.' → He told me that he ____ the update.",a:"had installed"}]}]},
{id:"s3u2g2",title:"Reported Commands & Requests",ar:"الكلام المنقول: الأوامر والطلبات",video:"u2g2",blocks:[
{type:"intro",en:"To report commands, requests and advice we use *verb + object + (not) to + infinitive*.",ar:"لنقل الأوامر والطلبات والنصايح: فعل + مفعول + (not) to + مصدر."},
{type:"table",title:"Form · التكوين",head:["Direct","Reported","Verb"],rows:[["'Check the cable.'","She told me to check the cable.","tell"],["'Please restart the computer.'","He asked me to restart the computer.","ask"],["'Don't touch the wires!'","She warned us not to touch the wires.","warn"],["'You should update it.'","He advised me to update it.","advise"]],neg:-1},
{type:"uses",title:"Reporting verbs · أفعال النقل",ar:"",items:[["🗣️","tell / order","command","أمر"],["🙏","ask / beg","request","طلب"],["💡","advise / recommend","advice","نصيحة"],["⚠️","warn / remind","warning / reminder","تحذير / تذكير"]]},
{type:"tip",en:"Negative command: *not to* — *He told us not to unplug it.* (NOT *to not* / *don't*).",ar:"النفي: not to قبل الفعل."},
{type:"list",title:"Common mistakes · أخطاء شائعة",items:["✘ She told me check → ✔ She told me to check","✘ He asked me don't leave → ✔ He asked me not to leave","✘ She said me to wait → ✔ She told me to wait"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"'Check the cable.' → The technician told me ____ the cable.",o:["to check","check","checking","checked"],a:0},
{q:"'Don't touch the machine!' → He warned us ____ the machine.",o:["not to touch","to not touching","don't touch","not touch"],a:0},
{q:"'Please wait a moment.' → She asked me ____ a moment.",o:["to wait","wait","waited","waiting"],a:0},
{q:"The judges asked both speakers ____ a solution.",o:["to suggest","suggest","suggesting","suggested"],a:0},
{q:"'You should save your work.' → He ____ me to save my work.",o:["advised","said","spoke","asked that"],a:0}]},
{type:"fill",title:"Report these commands",ar:"انقل الأوامر دي",items:[
{q:"'Turn off your phones.' → The teacher told us ____ off our phones.",a:"to turn"},
{q:"'Don't rely on spellcheck.' → She advised us ____ on spellcheck.",a:"not to rely"},
{q:"'Please help me.' → He asked me ____ him.",a:"to help"}]}]}
];
const VSTUDY={fam:[["sophisticate","sophisticated (adj) · sophistication (n)"],["adopt","adoption (n)"],["automate","automation (n) · automatic (adj) · automatically (adv)"],["efficient","efficiency (n) · efficiently (adv) · inefficient (adj)"],["rely","reliable (adj) · reliance (n) · reliability (n)"],["replace","replacement (n)"],["innovate","innovation (n) · innovative (adj) · innovator (n)"],["argue","argument (n) · argumentative (adj)"],["depend","dependent (adj) · dependence (n) · independent (adj)"],["install","installation (n)"]],
preps:[["🧲","rely on / depend on","Don't rely on machines for everything."],["🔄","replace A with B","They replaced old machines with robots."],["💾","be connected to","Is the printer connected to Wi-Fi?"],["🤖","be responsible for","Robots are responsible for packing."],["⚖️","argue for / against","She argued for using robots."],["🛠️","be good at","He is good at troubleshooting."]],
confuse:[["say / tell","say (that) · tell + شخص"],["efficient / effective","efficient = من غير هدر · effective = بيجيب نتيجة"],["advise / advice","advise (v) · advice (n)"],["economic / economical","economic = اقتصادي · economical = موفّر"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"____ has changed car factories. (automate)",o:["Automation","Automatic","Automate","Automatically"],a:0},
{q:"The new train works very ____ . (efficient)",o:["efficiently","efficient","efficiency","inefficient"],a:0},
{q:"This machine is very ____ ; it never breaks. (rely)",o:["reliable","rely","reliance","reliably"],a:0},
{q:"Students shouldn't depend too much ____ devices.",o:["on","in","at","with"],a:0},
{q:"The company replaced the workers ____ robots.",o:["with","by","for","to"],a:0},
{q:"Egyptian engineers are very ____ . (innovate)",o:["innovative","innovation","innovate","innovator"],a:0}]}]};
const WRITING={
narrative:{title:"Argumentative Essay: Will Machines Replace Teachers?",ar:"مقال حِجاجي: المكن هيحل محل المدرسين؟",type:"Argumentative essay · 120–150 words",plan:[["📌","Thesis","Your clear claim in the introduction","رأيك الواضح"],["🧱","Reasons","Two reasons with examples","سببين وأمثلة"],["🔁","Counter-argument","The other view + your reply","الرأي المعارض والرد"],["🏁","Conclusion","Restate your claim","تأكيد الرأي"]],
model:"Some people believe that machines will soon replace teachers. In my view, machines will support teachers but never replace them.\nFirstly, learning is not only about information. Teachers notice when a student is worried, encourage those who are losing confidence and teach values such as honesty and teamwork. No machine can do this with real understanding.\nSecondly, students need human role models. A good teacher inspires students to love a subject, which a screen cannot easily do.\nOn the other hand, supporters of automation argue that machines are cheaper and available all the time. This is partly true; robots can mark tests and answer simple questions instantly. However, these tasks should free teachers' time, not remove them from the classroom.\nIn conclusion, the best classroom of the future will combine efficient machines with caring human teachers."},
essay:{title:"Report a Technical Support Conversation",ar:"انقل مكالمة دعم فني بالكلام المنقول",type:"Paragraph · 6–8 lines",plan:[["📞","Situation","Who called and why","مين واتصل ليه"],["🗣️","Statements","Report what each said","انقل الجمل"],["👉","Commands","Report instructions (told … to)","انقل الأوامر"],["✅","Result","How it ended","النتيجة"]],
model:"Yesterday my laptop suddenly went offline, so I called technical support. The technician asked me what the problem was, and I told her that I couldn't connect to the internet. She told me to check that the cable was connected properly. When I said that it was, she advised me to restart the router and warned me not to unplug it while it was updating. Finally, she asked me to update the network driver. A few minutes later, I told her that everything was working again, and she said that she was glad she had helped."},
english:{title:"A Machine That Changed Our Lives",ar:"فقرة عن آلة غيرت حياتنا",type:"Paragraph · 6–8 lines",plan:[["⚙️","The machine","Name it","اسم الآلة"],["⏮️","Before","Life before it","قبلها"],["⏭️","After","How it changed life","بعدها"],["⚖️","Drawback","One disadvantage","عيب"]],
model:"In my opinion, the washing machine is one of the most important machines ever invented. Before it appeared, women in many Egyptian villages spent hours washing clothes by hand in the canal, which was exhausting and sometimes unhealthy. Today, a sophisticated washing machine does the job in less than an hour while families study, work or rest. It has saved millions of hours and protected people's health. However, it has a drawback: it uses a lot of water and electricity, so we should use it efficiently."},
orderParas:["Some people believe that machines will soon replace teachers; in my view, they will support them instead.","Firstly, learning is not only about information; teachers understand students' feelings.","On the other hand, supporters of automation say machines are cheaper; however, they should free teachers' time.","In conclusion, the best classroom will combine efficient machines with caring teachers."],
theory:[{q:"The thesis of an argumentative essay is ____ .",o:["the writer's main claim","the last sentence","a counter-argument","a quotation"],a:0},
{q:"Where should the thesis usually appear?",o:["in the introduction","in the conclusion only","in the title only","nowhere"],a:0},
{q:"Which phrase introduces a counter-argument?",o:["On the other hand,","Firstly,","In conclusion,","For example,"],a:0},
{q:"After presenting a counter-argument, a writer should ____ .",o:["refute it","ignore it","agree with it completely","repeat it"],a:0},
{q:"Which reporting verb is best for advice?",o:["advise","order","warn","beg"],a:0}]};
const GAMES={pairs:[["⚙️","sophisticated"],["🌉","infrastructure"],["🛠️","troubleshoot"],["📴","offline"],["🤖","automation"],["💡","innovation"]],
spell:[["⚙️","sophisticated"],["🤝","adopt"],["🚀","initiative"],["🌉","infrastructure"],["🛠️","troubleshoot"],["💾","driver"],["🔢","version"],["📴","offline"],["🤖","automation"],["⚡","efficient"],["🧲","rely"],["🔄","replace"],["💡","innovation"],["➖","drawback"],["📌","thesis"]],
speed:[["She told me that the printer was broken.",true],["She said me that the printer was broken.",false],["He told us not to touch the wires.",true],["He told us don't touch the wires.",false],["He said he would come the next day.",true],["He said he will come tomorrow.",false],["She asked me to wait.",true],["She asked me wait.",false],["They said they had fixed it.",true],["They said they have fix it.",false],["He advised me to save my work.",true],["He advised me saving my work.",false]]};
const TEST={title:"Unit 2 Test",minutes:50,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"Roads, bridges and power stations are part of a country's ____ .",o:["infrastructure","version","driver","thesis"],a:0},
{q:"The technician helped me ____ the problem with my laptop.",o:["troubleshoot","adopt","replace","rely"],a:0},
{q:"You need to download the latest ____ of the app.",o:["version","cable","dynasty","drawback"],a:0},
{q:"The opposite of 'online' is ____ .",o:["offline","inline","outline","sideline"],a:0},
{q:"The use of machines instead of people is called ____ .",o:["automation","initiative","innovation","infrastructure"],a:0},
{q:"The main claim of an essay is its ____ .",o:["thesis","drawback","counter-argument","version"],a:0},
{q:"'I need help.' → He said that he ____ help.",o:["needed","needs","has needed","will need"],a:0},
{q:"The technician ____ me to restart the router.",o:["told","said","spoke","talked"],a:0},
{q:"'Don't unplug it!' → She warned me ____ it.",o:["not to unplug","to not unplugging","don't unplug","not unplug"],a:0},
{q:"'We will finish tomorrow.' → They said they would finish ____ .",o:["the next day","tomorrow","yesterday","now"],a:0}]},
{id:"s2",icon:"🔤",title:"Word formation",ar:"كوّن الكلمة الصح",qs:[
{q:"This old machine is not ____ ; it wastes energy. (efficient)",o:["efficient","efficiency","efficiently","inefficiency"],a:0},
{q:"We need more ____ ideas to solve traffic problems. (innovate)",o:["innovative","innovation","innovate","innovator"],a:0},
{q:"The ____ of new technology takes time. (adopt)",o:["adoption","adopt","adopted","adoptive"],a:0}]},
{id:"s3",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["The new monorail in Cairo is one of the most sophisticated transport systems in the Middle East. It runs automatically, without a driver, and is controlled from a central station. Engineers say that each train can carry hundreds of passengers and that the system will reduce traffic and pollution. However, some citizens worry about job losses, because automatic systems need fewer workers. The transport authority has answered these concerns by saying that it has trained many young Egyptians as technicians and controllers. It also told passengers to report any technical problems through a free mobile app, so engineers could troubleshoot them quickly."],qs:[
{q:"What is special about the monorail?",o:["It runs automatically without a driver.","It is very old.","It runs on water.","It has no passengers."],a:0},
{q:"According to engineers, the system will ____ .",o:["reduce traffic and pollution","increase traffic","stop pollution completely","replace all cars"],a:0},
{q:"Why are some citizens worried?",o:["They fear job losses.","Tickets are expensive.","It is slow.","It is dangerous."],a:0},
{q:"The authority told passengers ____ problems through an app.",o:["to report","report","reporting","reported"],a:0},
{t:"open",q:"How has the transport authority answered people's concerns about jobs?",a:"It said it has trained many young Egyptians as technicians and controllers, so new jobs have been created.",m:1}]},
{id:"s4",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct translation: «طلب الفني مني أن أتأكد من توصيل الكابل.»",o:["The technician asked me to make sure the cable was connected.","The technician connected the cable for me.","I asked the technician to connect the cable.","The cable was asked by the technician."],a:0},
{t:"open",q:"Translate into Arabic: 'Machines should support workers, not replace them.'",a:"يجب أن تدعم الآلات العمال لا أن تحل محلهم.",m:1}]},
{id:"s5",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{t:"open",q:"Why did Villefort send Edmond to prison although he believed he was innocent?",a:"Because the letter Edmond carried was addressed to Villefort's own father, a Bonapartist. To protect his career and family name, he burned the letter and sent Edmond to the Château d'If.",m:1}]},
{id:"s6",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write an argumentative essay (120–150 words): \"Students today depend too much on technology.\" Do you agree? Include a thesis, two reasons and a counter-argument.",a:"Model plan: thesis → reason 1 (spellcheck / memory) → reason 2 (attention) → counter-argument (technology helps learning) + refutation → conclusion.",m:4}]}]};
window.SCHOOL.sec3.units[2]={n:2,title:"The Power of Machines",ar:"قوة المكن",icon:"⚙️",
 intro:"تاريخ المكن في مصر، مكالمة دعم فني، الاعتماد على التكنولوجيا، ومناظرة الروبوتات — مع الكلام المنقول (الجمل والأوامر) والمقال الحِجاجي.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
