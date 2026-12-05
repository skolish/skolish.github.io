/* Skolish · تالتة إعدادي · Term 1 · Unit 5 — original Skolish content */
(function(){
const W={
designer:{e:"📐",pos:"n",ar:"مصمم",def:"a person who plans how something will look and work",ex:"A good designer asks, 'Who will use this?'",exAr:"المصمم الشاطر بيسأل: «مين اللي هيستخدم ده؟»"},
prototype:{e:"🧪",pos:"n",ar:"نموذج أولي",def:"a simple first model of a design that you can test",ex:"They built a cardboard prototype of the new bag.",exAr:"عملوا نموذج أولي من الكرتون للشنطة الجديدة."},
creativity:{e:"🎨",pos:"n",ar:"الإبداع",def:"the ability to make new and original ideas",ex:"Designing a game needs a lot of creativity.",exAr:"تصميم لعبة محتاج إبداع كتير."},
"point of view":{e:"👓",pos:"n",ar:"وجهة نظر",def:"a way of looking at or thinking about something",ex:"Try to see the problem from the user's point of view.",exAr:"حاول تشوف المشكلة من وجهة نظر المستخدم.",syn:"view"},
stylish:{e:"👟",pos:"adj",ar:"شيك / أنيق",def:"attractive in a fashionable way",ex:"Her new trainers are stylish and comfortable.",exAr:"الكوتشي الجديد بتاعها شيك ومريح."},
schedule:{e:"🗓️",pos:"n",ar:"جدول مواعيد",def:"a plan that lists activities and their times",ex:"Check the train schedule before you leave.",exAr:"شوف جدول مواعيد القطر قبل ما تمشي.",syn:"timetable"},
solution:{e:"🔑",pos:"n",ar:"حل",def:"a way to solve a problem",ex:"We found a simple solution to the noise problem.",exAr:"لقينا حل بسيط لمشكلة الدوشة.",ant:"problem"},
function:{e:"⚙️",pos:"n",ar:"وظيفة / غرض",def:"the job that something is designed to do",ex:"The function of a chair is to let you sit comfortably.",exAr:"وظيفة الكرسي إنه يخليك تقعد مرتاح."},
comfort:{e:"🛋️",pos:"n",ar:"راحة",def:"a pleasant feeling of being relaxed and free from pain",ex:"For a school bag, comfort is more important than style.",exAr:"في شنطة المدرسة، الراحة أهم من الشكل."},
practical:{e:"🧰",pos:"adj",ar:"عملي",def:"useful and suitable for real situations",ex:"Ali's ideas were practical, so they worked.",exAr:"أفكار علي كانت عملية، علشان كده نجحت."},
brainstorm:{e:"🌪️",pos:"v",ar:"يعصف ذهنيًا / يطرح أفكار كتير",def:"to think of many ideas quickly in a group",ex:"Let's brainstorm ideas for the school trip.",exAr:"يلا نطرح أفكار كتير لرحلة المدرسة."},
define:{e:"🖊️",pos:"v",ar:"يحدد بوضوح / يعرّف",def:"to state clearly what something is, for example a problem",ex:"First, define the problem you want to solve.",exAr:"الأول حدّد المشكلة اللي عاوز تحلها."},
test:{e:"🔬",pos:"v",ar:"يجرّب / يختبر",def:"to try something to see if it works",ex:"Test your prototype with real users.",exAr:"جرّب النموذج بتاعك مع مستخدمين حقيقيين."},
challenge:{e:"🧗",pos:"n",ar:"تحدي",def:"something difficult that needs effort to do",ex:"Our challenge was to help new students feel welcome.",exAr:"التحدي بتاعنا كان إننا نساعد الطلاب الجداد يحسوا إنهم مرحب بيهم."},
"come up with":{e:"💡",pos:"phr v",ar:"يطلع بفكرة / يبتكر",def:"to think of an idea or plan",ex:"She came up with a clever idea.",exAr:"طلعت بفكرة ذكية."},
"make sense":{e:"🧠",pos:"phr",ar:"يبقى منطقي / مفهوم",def:"to be logical and easy to understand",ex:"Your explanation makes sense.",exAr:"شرحك منطقي."},
process:{e:"🔄",pos:"n",ar:"عملية / مراحل",def:"a series of steps taken to achieve something",ex:"Design thinking is a process of five steps.",exAr:"التفكير التصميمي عملية من خمس خطوات."},
agriculture:{e:"🚜",pos:"n",ar:"الزراعة",def:"the science or work of farming",ex:"Nancy wants to study agriculture.",exAr:"نانسي عاوزة تدرس زراعة."},
dedicated:{e:"💯",pos:"adj",ar:"مخلص / متفاني",def:"working hard because something is important to you",ex:"Amal became one of the most dedicated gardeners.",exAr:"أمل بقت من أكتر الجناينية تفانيًا.",ant:"lazy"},
trust:{e:"🤲",pos:"v / n",ar:"يثق / ثقة",def:"to believe that someone is honest and good",ex:"I trust my friends; I always ask them for advice.",exAr:"أنا بثق في صحابي؛ دايمًا باخد رأيهم."}
};
const X={
user:{e:"🧑‍💻",ar:"مستخدم",def:"a person who uses a product or service",ex:"Ask the users what they need."},
sprint:{e:"🏃‍♂️",ar:"سباق قصير / مرحلة عمل سريعة",def:"a short period of fast, focused work to solve a problem",ex:"We solved the problem in a three-day design sprint."},
ideation:{e:"💭",ar:"توليد الأفكار",def:"the stage of coming up with ideas",ex:"During ideation, no idea is wrong."},
crazy:{e:"🤪",ar:"غريب جدًا / مجنون",def:"very unusual or strange",ex:"One crazy idea was a backpack with wheels and wings!"},
buddy:{e:"🧑‍🤝‍🧑",ar:"زميل مرافق / صاحب",def:"a friend who helps you, especially when you are new",ex:"Every new student gets a welcome buddy."},
cardboard:{e:"📦",ar:"كرتون",def:"thick, stiff paper used to make boxes",ex:"They made the first model out of cardboard."},
"backpack":{e:"🎒",ar:"شنطة ضهر",def:"a bag that you carry on your back",ex:"A good backpack is light and comfortable."},
improve:{e:"📈",ar:"يحسّن",def:"to make something better",ex:"Use feedback to improve your design."}
};
const VOCAB=[
{t:"Lesson 1 · Think Like a Designer",ar:"فكّر زي المصمم",keys:["designer","prototype","creativity","point of view","stylish","schedule","solution","function","comfort"]},
{t:"Lesson 2 · Dream It, Build It",ar:"احلم بيها وابنيها",keys:["practical","brainstorm","define","test"]},
{t:"Lesson 3 · See Through Their Eyes",ar:"شوف بعينيهم",keys:["challenge","come up with","make sense","process"]},
{t:"Lesson 4 · The Impact of Growth",ar:"أثر النمو",keys:["agriculture","dedicated","trust"]}
];
const READING=[
{id:"p3u5r1",kind:"read",title:"Everyone Can Be a Designer",ar:"أي حد ممكن يبقى مصمم",g:"m",lines:[
["Designers are problem-solvers: they create things that are useful, easy to use and enjoyable.","المصممين بيحلوا مشاكل: بيعملوا حاجات مفيدة وسهلة الاستخدام وممتعة."],
["A designer always asks: Who will use this? What do they need? How can I make it better?","المصمم دايمًا بيسأل: مين هيستخدم ده؟ محتاجين إيه؟ أخليه أحسن إزاي؟"],
["Good design is not only about being stylish; function and comfort are just as important.","التصميم الكويس مش بس إنه يبقى شيك؛ الوظيفة والراحة مهمين بنفس القدر."],
["For example, a water bottle for children must be light, easy to open and hard to break.","مثلًا، زمزمية الأطفال لازم تبقى خفيفة وسهلة الفتح وصعب تتكسر."],
["Designers explore ideas from different points of view and test simple prototypes.","المصممين بيدرسوا الأفكار من وجهات نظر مختلفة وبيجربوا نماذج أولية بسيطة."],
["If a prototype fails, they don't give up; they learn from the feedback and improve it.","لو النموذج فشل، مابيستسلموش؛ بيتعلموا من الملاحظات وبيحسّنوه."],
["You don't need to be an artist to think like a designer.","مش لازم تكون فنان علشان تفكر زي المصمم."],
["All you need is creativity, curiosity and a wish to make life better for others.","كل اللي محتاجه إبداع وفضول ورغبة إنك تخلي حياة الناس أحسن."]],
qs:[{q:"Which question does a designer always ask?",o:["Who will use this?","How much will I earn?","When is the holiday?","Who is the best artist?"],a:0},
{q:"Besides style, what is important in good design?",o:["function and comfort","colour only","price only","fame"],a:0},
{q:"A water bottle for children must be ____ .",o:["light and hard to break","heavy and expensive","big and glass","dark and stylish"],a:0},
{q:"What do designers do when a prototype fails?",o:["learn from feedback and improve it","give up","blame the users","sell it anyway"],a:0},
{q:"The word 'prototype' means ____ .",o:["a simple first model","a final product","a shop","a teacher"],a:0},
{q:"According to the text, to think like a designer you need ____ .",o:["creativity, curiosity and a wish to help","to be a famous artist","a lot of money","expensive tools"],a:0}],
open:[{q:"Why is a backpack or a bottle a good example of design thinking?",a:"Because designing them isn't only about style; you must think about the user's comfort, weight, safety and how easy they are to use."},
{q:"What does the writer mean by 'designers are problem-solvers'?",a:"Designers create things that solve real problems and make people's lives easier."}]},
{id:"p3u5r2",kind:"listen",title:"Sara's Blog: Our Three-Day Sprint",ar:"مدونة سارة: سباق التلات أيام",g:"f",lines:[
["Hi! This week our class did a design sprint to solve a real problem.","أهلًا! الأسبوع ده فصلنا عمل «سبرينت» تصميم علشان نحل مشكلة حقيقية."],
["The problem was the long queue at the school canteen during break.","المشكلة كانت الطابور الطويل عند كانتين المدرسة في البريك."],
["First, we interviewed students and workers to understand their needs.","الأول عملنا مقابلات مع الطلاب والعمال علشان نفهم احتياجاتهم."],
["Then we brainstormed more than forty ideas. One crazy idea was a robot waiter!","بعدين طرحنا أكتر من أربعين فكرة. فكرة منهم غريبة كانت جرسون روبوت!"],
["Most students preferred a practical one: ordering on paper slips before break.","أغلب الطلاب فضّلوا فكرة عملية: الطلب في ورق صغير قبل البريك."],
["Next, we tested it for two days, and the queue became much shorter.","بعد كده جربناها يومين، والطابور بقى أقصر بكتير."],
["Finally, we improved the slips after the workers' feedback.","وفي الآخر حسّنا الورق بعد ملاحظات العمال."]],
qs:[{q:"What was the problem?",o:["the long queue at the canteen","dirty classrooms","late buses","noisy students"],a:0},
{q:"What did they do first?",o:["interviewed students and workers","built a robot","tested the idea","closed the canteen"],a:0},
{q:"How many ideas did they brainstorm?",o:["more than forty","five","two","a hundred"],a:0},
{q:"Which solution did students prefer?",o:["ordering on paper slips before break","a robot waiter","a longer break","a new canteen"],a:0},
{q:"What happened when they tested the idea?",o:["The queue became much shorter.","Nothing changed.","The canteen closed.","The workers left."],a:0}]},
{id:"p3u5r3",kind:"listen",title:"Five Steps to a Great Idea",ar:"خمس خطوات لفكرة عظيمة",g:"m",lines:[
["Design thinking has five simple steps.","التفكير التصميمي ليه خمس خطوات بسيطة."],
["First, empathise: talk to the users and understand how they feel.","أولًا، اتعاطف: كلّم المستخدمين وافهم بيحسوا بإيه."],
["Then, define the problem clearly in one sentence.","بعدين، حدّد المشكلة بوضوح في جملة واحدة."],
["Next, brainstorm as many ideas as possible. Don't judge any idea yet.","بعد كده، اطرح أفكار على قد ما تقدر. ماتحكمش على أي فكرة لسه."],
["After that, build a simple prototype from paper or cardboard.","بعد كده، اعمل نموذج بسيط من ورق أو كرتون."],
["Finally, test it with real users, listen to their feedback and improve it.","وفي الآخر، جرّبه مع مستخدمين حقيقيين، واسمع ملاحظاتهم وحسّنه."]],
qs:[{q:"How many steps does design thinking have here?",o:["five","three","seven","ten"],a:0},
{q:"What is the first step?",o:["understand the users' feelings","build a prototype","test the idea","sell the product"],a:0},
{q:"How should you define the problem?",o:["clearly in one sentence","in a long report","with pictures only","you shouldn't define it"],a:0},
{q:"During brainstorming you shouldn't ____ .",o:["judge ideas","write ideas","share ideas","think fast"],a:0},
{q:"A prototype can be made from ____ .",o:["paper or cardboard","gold","glass only","steel only"],a:0}]},
{id:"p3u5r4",kind:"read",title:"The Welcome Buddy",ar:"صاحب الترحيب",g:"m",lines:[
["Ms. Amira gave her class a challenge: 'How can we make new students feel at home?'","الأستاذة أميرة إدّت فصلها تحدي: «إزاي نخلي الطلاب الجداد يحسوا إنهم في بيتهم؟»"],
["Taha wanted to start drawing posters at once, but she stopped him.","طه كان عاوز يبدأ يرسم بوسترات على طول، بس هي وقفته."],
["'First, see through their eyes,' she said.","قالت: «الأول شوف بعينيهم.»"],
["So Taha spent a whole day with Yassin, a new boy from Aswan.","فطه قضّى يوم كامل مع ياسين، ولد جديد من أسوان."],
["He noticed that Yassin didn't know where to sit, where the lab was, or who to play with at break.","لاحظ إن ياسين مش عارف يقعد فين، ولا المعمل فين، ولا يلعب مع مين في البريك."],
["Then Taha's group brainstormed and came up with three ideas: a welcome buddy, a simple school map and a break-time corner.","بعدين مجموعة طه طرحوا أفكار وطلعوا بتلات أفكار: صاحب ترحيب، وخريطة بسيطة للمدرسة، وركن للبريك."],
["When they tested the ideas, the new students smiled and felt more relaxed.","لما جربوا الأفكار، الطلاب الجداد ابتسموا وحسوا براحة أكتر."],
["Taha learned that good design starts with real people and real feelings.","طه اتعلم إن التصميم الكويس بيبدأ بناس حقيقيين ومشاعر حقيقية."]],
qs:[{q:"What was the class challenge?",o:["to make new students feel at home","to draw the best poster","to clean the school","to win a match"],a:0},
{q:"What did Taha want to do at first?",o:["draw posters at once","talk to Yassin","ask the headmaster","go home"],a:0},
{q:"Where was Yassin from?",o:["Aswan","Cairo","Alexandria","Sinai"],a:0},
{q:"Which was NOT one of the group's ideas?",o:["a new canteen","a welcome buddy","a school map","a break-time corner"],a:0},
{q:"How did the new students feel after the test?",o:["more relaxed","more confused","angry","bored"],a:0},
{q:"'See through their eyes' means ____ .",o:["understand how they feel","look at their eyes","buy glasses","draw their faces"],a:0}],
open:[{q:"Which design thinking steps did Taha's group follow? Put them in order.",a:"First, they understood the user (Taha spent a day with Yassin). Then, they brainstormed ideas. Next, they came up with solutions. Finally, they tested them."},
{q:"What could you do to help a new student in your school?",a:"I could be his welcome buddy, show him around the school and invite him to play with us at break."}]}
];
const GRAMMAR=[
{id:"p3u5g1",title:"Sequence Adverbs",ar:"ظروف الترتيب",video:"u5g1",blocks:[
{type:"intro",en:"Sequence adverbs show the *order* of steps in a process, a story or instructions. They usually come at the beginning of the sentence, followed by a comma.",ar:"ظروف الترتيب بتوضح ترتيب الخطوات في عملية أو قصة أو تعليمات، وغالبًا بتيجي في أول الجملة وبعدها فصلة."},
{type:"table",title:"Order · الترتيب",head:["Stage","Adverbs","Example"],rows:[["Beginning","First, / Firstly, / To begin with,","First, identify the problem."],["Middle","Next, / Then, / After that, / Secondly,","Then, brainstorm many ideas."],["End","Finally, / Lastly, / In the end,","Finally, test the prototype."]],neg:-1},
{type:"uses",title:"Where to use them",ar:"",items:[["🧪","Processes","First, define … Next, build …","خطوات عملية"],["📖","Stories","First, the fox smiled. Then, he spoke.","حكاية"],["🍳","Recipes","First, wash the rice. After that, …","وصفات"],["✍️","Reviews","Finally, we improved the design.","تقرير عن مشروع"]]},
{type:"tip",en:"*Finally* = the last step. *At last* = after a long wait (with feeling): *At last, the bus came!* Don't use *Firstly* in the middle.",ar:"Finally = آخر خطوة · At last = أخيرًا بعد انتظار طويل."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Put in order: brainstorm / define / test / prototype → First define, then brainstorm, next build a prototype, finally test.","______ , our group wants to solve the problem. (beginning) → First / To begin with","______ , we will ask for feedback. (middle) → Then / Next / After that"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"____ , identify the problem by talking to users. (beginning)",o:["First","Finally","Lastly","In the end"],a:0},
{q:"____ , test the prototype with real users. (last step)",o:["Finally","Firstly","To begin with","Next"],a:0},
{q:"First, wash your hands. ____ , cut the vegetables.",o:["Then","Firstly","At first","Lastly"],a:0},
{q:"Which adverb means 'to begin with'?",o:["Firstly","Finally","After that","Then"],a:0},
{q:"We waited for two hours. ____ , the bus arrived!",o:["At last","Firstly","Next","To begin with"],a:0},
{q:"Which word shows the middle of a process?",o:["After that","Finally","First","Lastly"],a:0}]},
{type:"fill",title:"Complete the review with sequence adverbs",ar:"كمّل بظروف الترتيب",items:[
{q:"____ , our group wants to solve the problem of students forgetting their homework.",a:"First|Firstly|To begin with|First of all"},
{q:"____ , we will test it by giving the chart to some students.",a:"Then|Next|After that|Secondly"},
{q:"____ , if students don't like it, we can change the design.",a:"Finally|Lastly|In the end"}]}]},
{id:"p3u5g2",title:"Imperatives",ar:"صيغة الأمر",video:"u5g2",blocks:[
{type:"intro",en:"Imperatives are commands or instructions. We use the *base form of the verb* with no subject: *Brainstorm many ideas.* For negative imperatives we use *Don't* or *Never*.",ar:"صيغة الأمر للأوامر والتعليمات: بنستخدم المصدر من غير فاعل. والنفي بـ Don't أو Never."},
{type:"table",title:"Form · التكوين",head:["Type","Form","Example"],rows:[["✔ Positive","base verb …","Test the prototype."],["✘ Negative","Don't + base verb …","Don't judge ideas during brainstorming."],["⛔ Strong","Never + base verb …","Never waste your time."],["🤝 Polite","Please + base verb …","Please close the door."],["👥 Suggestion","Let's + base verb …","Let's build a prototype."]],neg:-1},
{type:"uses",title:"Uses · الاستخدامات",ar:"",items:[["📋","Instructions","Open the box carefully.","تعليمات"],["⚠️","Warnings","Don't touch the wire!","تحذير"],["💡","Advice","Trust your abilities.","نصيحة"],["🙏","Requests","Please help me.","طلب"]]},
{type:"tip",en:"After *Don't / Never / Let's* use the base verb only: *Don't be afraid* ✔ — *Don't being afraid* ✘ — *Never tries* ✘.",ar:"بعد Don't / Never / Let's مصدر بس — مفيش ing ولا s."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["______ open the window. It's very cold. → Don't","Never ______ smoking. It's harmful. → try","Don't ______ afraid of cats. → be","______ your time and effort. → Save"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"____ open the window. It's very cold outside.",o:["Don't","Isn't","Haven't","Doesn't"],a:0},
{q:"Never ____ smoking. It's harmful.",o:["try","tries","trying","tried"],a:0},
{q:"Don't ____ afraid of cats. They're cute.",o:["be","being","been","is"],a:0},
{q:"____ hesitate. Trust your abilities.",o:["Don't","Aren't","Doesn't","Isn't"],a:0},
{q:"____ your time and effort.",o:["Save","Saving","To save","Saves"],a:0},
{q:"Let's ____ a simple prototype.",o:["build","to build","building","builds"],a:0}]},
{type:"fill",title:"Find the mistake and correct it",ar:"طلّع الغلط وصحّحه",items:[
{q:"Don't judging ideas during brainstorming. → Don't ____ ideas.",a:"judge"},
{q:"Never wastes your time. → Never ____ your time.",a:"waste"},
{q:"Please to close the door. → Please ____ the door.",a:"close"}]}]}
];
const VSTUDY={fam:[["design","designer (n) · design (n)"],["create","creativity (n) · creative (adj)"],["style","stylish (adj)"],["solve","solution (n)"],["comfort","comfortable (adj) · uncomfortable (adj)"],["practice","practical (adj) · impractical (adj)"],["define","definition (n)"],["challenge","challenging (adj)"],["improve","improvement (n)"],["farm","agriculture (n) · agricultural (adj)"],["dedicate","dedicated (adj) · dedication (n)"],["trust","trustworthy (adj)"]],
preps:[["💡","come up with","They came up with a smart idea."],["🧠","make sense","Your plan makes sense."],["🔑","a solution to","We found a solution to the problem."],["👓","from … point of view","See it from the user's point of view."],["🤲","trust in","I have trust in my team."],["💯","be dedicated to","She is dedicated to her studies."]],
confuse:[["Finally / At last","Finally = آخر خطوة · At last = أخيرًا بعد انتظار"],["Don't / Never","Don't = متعملش · Never = أوعى تعمل خالص (أقوى)"],["practical / practice","practical صفة (عملي) · practice اسم/فعل (تمرين)"],["comfort / comfortable","comfort اسم · comfortable صفة"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"This chair is very ____ . (comfort)",o:["comfortable","comfort","comforting","comfortably"],a:0},
{q:"Designing a game needs ____ . (create)",o:["creativity","creative","create","created"],a:0},
{q:"Nancy wants to study ____ . (farm)",o:["agriculture","agricultural","farmer","farmed"],a:0},
{q:"They came ____ with a smart solution.",o:["up","down","in","on"],a:0},
{q:"We need a solution ____ this problem.",o:["to","at","in","on"],a:0},
{q:"She is dedicated ____ her studies.",o:["to","for","on","with"],a:0}]}]};
const WRITING={
narrative:{title:"Review: Our Design Project",ar:"تقرير: مشروع التصميم بتاعنا",type:"Review · about 110 words",plan:[["❓","The problem","What does your group want to solve?","المشكلة"],["💡","Your idea","Our idea is to …","الفكرة"],["🔬","Test & feedback","We will test it by …","التجربة والملاحظات"],["📈","Improve","If they like it … / If not …","التحسين"]],
model:"Helping Students Remember Their Homework\nFirst, our group wants to solve the problem of students forgetting their homework. We talked to ten students and two teachers to understand the problem from their point of view. Then, we brainstormed many ideas, and we came up with a colourful homework chart that students can keep on their desks. Next, we will test it by giving the chart to a group of students for one week. After that, we will ask the students and teachers for feedback. Finally, if students like it, we will print more charts. If they don't, we can change the design or add space for parents' notes."},
essay:{title:"Paragraph: Using Design Thinking to Solve a Problem",ar:"فقرة: نحل مشكلة بالتفكير التصميمي",type:"Paragraph · about 110 words",plan:[["🎯","Topic","The problem you chose","المشكلة"],["1️⃣","Steps","First … Then … Next …","الخطوات"],["🧪","Prototype & test","What you built and tested","النموذج والتجربة"],["🏁","Result","What you learned","النتيجة"]],
model:"Our classroom was always too hot in the afternoon, so we decided to use design thinking to solve the problem. First, we asked our classmates how they felt, and many said they couldn't focus after lunch. Then, we defined the problem clearly: the sun shines directly through the big windows. Next, we brainstormed ideas, from planting trees to making curtains. After that, we built a simple prototype: cardboard shades covered with white paper. Finally, we tested them for a week, and the room was noticeably cooler. We learned that good solutions don't have to be expensive; they need creativity, teamwork and real feedback."},
english:{title:"Instructions: How to Make a Paper Prototype",ar:"تعليمات: إزاي تعمل نموذج من الورق",type:"Instructions · 6–8 steps",plan:[["🧰","Materials","What you need","الأدوات"],["1️⃣","Steps","Imperatives + sequence adverbs","الخطوات بصيغة الأمر"],["⚠️","Warnings","Don't … / Never …","تحذيرات"],["✅","Last step","Finally, test it","آخر خطوة"]],
model:"How to Make a Paper Prototype of a School App\nYou need: paper, coloured pens, scissors and sticky notes.\n1. First, draw the main screen of your app on a sheet of paper.\n2. Then, draw each button on a sticky note and stick it on the screen.\n3. Next, ask a friend to 'use' your app by touching the paper buttons.\n4. After that, change the screen when your friend touches a button.\n5. Don't explain too much; just watch how your friend uses it.\n6. Never laugh at your friend's mistakes. They show you what to improve!\n7. Finally, write down the feedback and improve your design."},
orderParas:["First, our group wants to solve the problem of students forgetting their homework.","Then, we brainstormed many ideas and came up with a colourful homework chart.","Next, we will test it by giving the chart to a group of students.","Finally, if students like it, we will print more charts."],
theory:[{q:"A review of a design project should start with ____ .",o:["the problem you want to solve","the final result","a joke","a list of materials"],a:0},
{q:"Which sentence is an imperative?",o:["Test your idea with real users.","We tested our idea.","They will test it.","Testing is fun."],a:0},
{q:"Which adverb shows the last step?",o:["Finally,","First,","Then,","Next,"],a:0},
{q:"'Our idea is to …' is used to ____ .",o:["state your solution","end the review","say hello","give a warning"],a:0},
{q:"Which phrase shows how you will test the idea?",o:["We will test it by …","Once upon a time …","Dear Sir, …","In my free time …"],a:0}]};
const GAMES={pairs:[["📐","designer"],["🧪","prototype"],["🎨","creativity"],["🗓️","schedule"],["🔑","solution"],["🚜","agriculture"]],
spell:[["📐","designer"],["🧪","prototype"],["🎨","creativity"],["👟","stylish"],["🗓️","schedule"],["🔑","solution"],["⚙️","function"],["🛋️","comfort"],["🧰","practical"],["🌪️","brainstorm"],["🖊️","define"],["🧗","challenge"],["🔄","process"],["💯","dedicated"],["🤲","trust"]],
speed:[["Don't be afraid.",true],["Don't being afraid.",false],["Never waste your time.",true],["Never wastes your time.",false],["First, define the problem.",true],["Finally, define the problem first.",false],["Let's build a prototype.",true],["Let's to build a prototype.",false],["They came up with an idea.",true],["They came on with an idea.",false],["This chair is comfortable.",true],["This chair is comfort.",false]]};
const TEST={title:"Unit 5 Test",minutes:45,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"In my point of ____ , Egypt is the most beautiful country.",o:["view","schedule","process","function"],a:0},
{q:"Ali's solutions were ____ ; they worked in real life.",o:["practical","crazy","stylish","confused"],a:0},
{q:"To ____ means to clearly state the problem you want to solve.",o:["define","brainstorm","trust","quit"],a:0},
{q:"A simple first model of a design is a ____ .",o:["prototype","schedule","comfort","designer"],a:0},
{q:"Farmers work in the field of ____ to grow food.",o:["agriculture","industry","trade","design"],a:0},
{q:"She is ____ to her studies and always does her homework on time.",o:["dedicated","lazy","late","awkward"],a:0},
{q:"____ hesitate. Trust your abilities.",o:["Don't","Aren't","Doesn't","Isn't"],a:0},
{q:"Never ____ your time.",o:["waste","wastes","wasting","to waste"],a:0},
{q:"____ , build a simple prototype. Then test it.",o:["First","Finally","Lastly","In the end"],a:0},
{q:"We waited all morning. ____ , the results were announced!",o:["At last","Firstly","Next","To begin with"],a:0}]},
{id:"s2",icon:"🔤",title:"Correct verb forms",ar:"الصيغة الصحيحة للفعل",qs:[
{q:"Don't ____ (be) afraid of making mistakes.",o:["be","being","been","is"],a:0},
{q:"____ (save) your time and effort.",o:["Save","Saving","To save","Saves"],a:0},
{q:"This chair is very ____ (comfort).",o:["comfortable","comfort","comforts","comfortably"],a:0},
{q:"Designing needs a lot of ____ (create).",o:["creativity","creative","create","creatively"],a:0}]},
{id:"s3",icon:"💬",title:"Complete the dialogue",ar:"كمّل الحوار",qs:[
{t:"open",q:"Magdy: ________ ? — Amir: It's a way to solve problems by following some steps.",a:"What is design thinking?",m:1},
{t:"open",q:"Magdy: What is the first step? — Amir: ________ .",a:"First, you must understand the users and what they need.",m:1},
{t:"open",q:"Magdy: ________ ? — Amir: Yes! It doesn't have to be perfect; you improve it many times.",a:"Is it okay if the prototype isn't perfect?",m:1},
{t:"open",q:"Magdy: Thanks, that makes sense! — Amir: ________ .",a:"You're welcome! / Good luck with your project!",m:1}]},
{id:"s4",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["Many old people in Fadia's building found it difficult to carry their shopping up the stairs. Fadia, a student in Grade 9, decided to help using design thinking. First, she spent an afternoon with her neighbour, Uncle Fathy, and noticed that his bags were heavy and his hands got tired. Then, she brainstormed ideas with her brother. They thought of a lift, but it was too expensive. Next, they designed a simple trolley with big wheels that could climb stairs, and they made a prototype from an old shopping cart. Finally, they tested it with three neighbours. Uncle Fathy said, 'It's practical and easy to use!' Now the building's residents share two trolleys."],qs:[
{q:"What was the neighbours' problem?",o:["carrying shopping up the stairs","finding a parking space","noisy children","no water"],a:0},
{q:"What did Fadia do first?",o:["spent an afternoon with Uncle Fathy","bought a lift","made a trolley","asked her teacher"],a:0},
{q:"Why didn't they choose a lift?",o:["It was too expensive.","It was too slow.","It was too small.","Uncle Fathy hated it."],a:0},
{q:"What did they make the prototype from?",o:["an old shopping cart","cardboard","wood","a bicycle"],a:0},
{t:"open",q:"Which design thinking steps did Fadia follow?",a:"First she understood the user, then she brainstormed ideas, next she built a prototype, and finally she tested it with neighbours.",m:1}]},
{id:"s5",icon:"🌻",title:"The Story",ar:"القصة",qs:[
{q:"What did Nancy want to study after the project?",o:["agriculture","medicine","art","engineering"],a:0},
{q:"Who almost quit but became one of the most dedicated gardeners?",o:["Amal","Noha","Sarah","Nancy"],a:0},
{t:"open",q:"What did Zeina realize about honesty and leadership?",a:"That being honest with others and with yourself helps people trust you; talking about her limits made her a better leader.",m:1}]},
{id:"s6",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a paragraph of about 110 words about using the design thinking process to solve a problem at your school. Use sequence adverbs.",a:"Model plan: The problem → First (understand users) → Then (define + brainstorm) → Next (prototype) → Finally (test + improve) → What you learned.",m:4}]}]};
window.SCHOOL.prep3.units[5]={n:5,title:"Design Thinking",ar:"التفكير التصميمي",icon:"📐",
 intro:"فكّر زي المصمم: افهم الناس، حدّد المشكلة، اطرح أفكار، اعمل نموذج وجرّبه — مع ظروف الترتيب وصيغة الأمر وكتابة التقرير.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
