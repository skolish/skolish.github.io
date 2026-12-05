/* Skolish · تالتة إعدادي · Term 1 · Unit 4 — original Skolish content */
(function(){
const W={
"screen time":{e:"📱",pos:"n",ar:"وقت الشاشة",def:"the time a person spends looking at phones, computers, tablets or TV",ex:"My screen time report says I use my phone five hours a day.",exAr:"تقرير وقت الشاشة بيقول إني بستخدم الموبايل خمس ساعات في اليوم."},
entertainment:{e:"🎮",pos:"n",ar:"ترفيه / تسلية",def:"fun activities like games, films and TV shows",ex:"Experts say teens shouldn't spend more than two hours a day on entertainment.",exAr:"الخبراء بيقولوا المراهقين مايقضوش أكتر من ساعتين في اليوم على التسلية."},
expert:{e:"👩‍🔬",pos:"n",ar:"خبير",def:"a person who knows a lot about something",ex:"An eye expert told us to take regular breaks.",exAr:"خبير عيون قالّنا ناخد بريكات منتظمة."},
balance:{e:"⚖️",pos:"n / v",ar:"توازن / يوازن",def:"to keep things equal or in the right amount",ex:"Try to balance screen time with sport and reading.",exAr:"حاول توازن بين وقت الشاشة والرياضة والقراية."},
physical:{e:"🏃",pos:"adj",ar:"جسدي / بدني",def:"related to the body",ex:"Physical activity keeps your heart healthy.",exAr:"النشاط البدني بيحافظ على صحة قلبك."},
useful:{e:"🧰",pos:"adj",ar:"مفيد",def:"helpful for learning or work",ex:"Online dictionaries are very useful for students.",exAr:"القواميس الأونلاين مفيدة جدًا للطلاب.",ant:"useless"},
smart:{e:"🏙️",pos:"adj",ar:"ذكي",def:"using modern technology; also clever and wise",ex:"Egypt is building smart cities with modern services.",exAr:"مصر بتبني مدن ذكية فيها خدمات حديثة."},
focused:{e:"🎯",pos:"adj",ar:"مركّز",def:"giving all your attention to one thing",ex:"Stay focused during class to learn more.",exAr:"خليك مركّز في الحصة علشان تتعلم أكتر.",ant:"distracted"},
modern:{e:"🚝",pos:"adj",ar:"حديث / عصري",def:"new and using the latest ideas or technology",ex:"The monorail is a modern means of transport.",exAr:"المونوريل وسيلة مواصلات حديثة.",ant:"old-fashioned"},
distraction:{e:"🔔",pos:"n",ar:"حاجة بتشتت",def:"something that takes your attention away",ex:"Notifications are a big distraction when you study.",exAr:"الإشعارات بتشتت جدًا وانت بتذاكر."},
notifications:{e:"📳",pos:"n",ar:"إشعارات",def:"messages that appear on your phone to tell you about something new",ex:"Turn off notifications before you start studying.",exAr:"اقفل الإشعارات قبل ما تبدأ تذاكر."},
relaxed:{e:"🧘",pos:"adj",ar:"مرتاح / هادي الأعصاب",def:"calm and not worried",ex:"After a walk in the park, I felt relaxed.",exAr:"بعد مشوار في الجنينة حسيت إني مرتاح.",ant:"stressed"},
habit:{e:"🔁",pos:"n",ar:"عادة",def:"something you do often and regularly",ex:"Reading before bed is a good habit.",exAr:"القراية قبل النوم عادة كويسة."},
reduce:{e:"📉",pos:"v",ar:"يقلّل",def:"to make something smaller or less",ex:"I want to reduce my screen time to two hours.",exAr:"عاوز أقلل وقت الشاشة لساعتين.",ant:"increase"},
waste:{e:"🗑️",pos:"v / n",ar:"يضيّع / إهدار",def:"to use time or money badly",ex:"Don't waste your time scrolling for hours.",exAr:"ماتضيعش وقتك تقلّب بالساعات."},
leader:{e:"🧑‍✈️",pos:"n",ar:"قائد",def:"a person who guides or is in charge of a group",ex:"A good leader listens to the team.",exAr:"القائد الكويس بيسمع لفريقه."},
"eco-friendly":{e:"♻️",pos:"adj",ar:"صديق للبيئة",def:"not harmful to nature",ex:"Using solar energy is eco-friendly.",exAr:"استخدام الطاقة الشمسية صديق للبيئة."},
blame:{e:"👉",pos:"v",ar:"يلوم",def:"to say that someone is responsible for a mistake",ex:"Zeina didn't blame anyone when the plants died.",exAr:"زينة مالامتش حد لما الزرع مات."},
responsible:{e:"🧑‍⚖️",pos:"adj",ar:"مسؤول",def:"having the duty to take care of something",ex:"Leaders are responsible for both success and mistakes.",exAr:"القادة مسؤولين عن النجاح والأخطاء."},
proud:{e:"🏅",pos:"adj",ar:"فخور",def:"feeling pleased about something good",ex:"Egyptians are proud of their glorious past.",exAr:"المصريين فخورين بماضيهم المجيد."}
};
const X={
"global responsibility":{e:"🌍",ar:"المسؤولية العالمية",def:"caring for the Earth and future generations",ex:"Recycling is part of our global responsibility."},
"natural fertilizers":{e:"🌿",ar:"أسمدة طبيعية",def:"natural materials used to help plants grow",ex:"They used natural fertilizers instead of chemicals."},
journal:{e:"📔",ar:"مذكرات يومية",def:"a notebook where you write about your day",ex:"I write in my journal before bed."},
headache:{e:"🤕",ar:"صداع",def:"a pain in your head",ex:"Too much screen time gave me a headache."},
"turn off":{e:"🔌",ar:"يقفل / يطفي",def:"to stop a machine or light working",ex:"Turn off the lights when you leave the room."},
"keep away":{e:"🚫",ar:"يبعد",def:"to stay or keep something at a distance",ex:"Joury keeps her phone away when she studies."},
password:{e:"🔑",ar:"كلمة سر",def:"a secret word used to open an account",ex:"You must use a strong password."},
monorail:{e:"🚝",ar:"مونوريل",def:"a train that runs on one rail",ex:"The monorail connects new cities."}
};
const VOCAB=[
{t:"Lesson 1 · Screen Time",ar:"وقت الشاشة",keys:["screen time","entertainment","expert","balance","physical","useful"]},
{t:"Lesson 2 · Egypt's Smart Future",ar:"مستقبل مصر الذكي",keys:["smart","focused","modern","distraction"]},
{t:"Lesson 3 · Balancing Screen Time",ar:"توازن وقت الشاشة",keys:["notifications","relaxed","habit","reduce","waste"]},
{t:"Lesson 4 · Growing Success",ar:"نجاح بيكبر",keys:["leader","eco-friendly","blame","responsible","proud"]}
];
const READING=[
{id:"p3u4r1",kind:"read",title:"Not All Screen Time Is Equal",ar:"مش كل وقت الشاشة زي بعضه",g:"f",lines:[
["Screen time is the total time you spend looking at phones, computers, tablets or TVs.","وقت الشاشة هو مجموع الوقت اللي بتقضيه وانت باصص للموبايل أو الكمبيوتر أو التابلت أو التلفزيون."],
["Some screen time is useful, like doing research for a project or learning a new skill online.","فيه وقت شاشة مفيد، زي إنك تعمل بحث لمشروع أو تتعلم مهارة جديدة أونلاين."],
["Other screen time, such as watching videos for hours, may not help you at all.","وفيه وقت شاشة تاني، زي إنك تتفرج على فيديوهات بالساعات، ممكن مايفيدكش خالص."],
["Experts say teenagers shouldn't spend more than two hours a day on entertainment screens.","الخبراء بيقولوا المراهقين مايقضوش أكتر من ساعتين في اليوم على شاشات الترفيه."],
["Too much screen time can cause tired eyes, headaches and trouble sleeping.","وقت الشاشة الكتير ممكن يسبب تعب في العين وصداع ومشاكل في النوم."],
["It can also make it harder to stay focused at school.","وممكن كمان يصعّب عليك التركيز في المدرسة."],
["You should balance screens with physical activity, family time and rest.","المفروض توازن بين الشاشات والنشاط البدني ووقت العيلة والراحة."],
["Although screens are part of modern life, you must control them; don't let them control you.","مع إن الشاشات جزء من الحياة الحديثة، لازم انت اللي تتحكم فيها؛ ماتخليهاش تتحكم فيك."]],
qs:[{q:"Which is an example of useful screen time?",o:["doing research for a project","watching videos for hours","playing games all night","scrolling social media"],a:0},
{q:"How much entertainment screen time do experts recommend?",o:["no more than two hours a day","six hours a day","no screens at all","as much as you like"],a:0},
{q:"Too much screen time can cause ____ .",o:["headaches and trouble sleeping","better sleep","stronger eyes","more energy"],a:0},
{q:"What should we balance screens with?",o:["physical activity, family time and rest","more screens","fast food","homework only"],a:0},
{q:"The connector 'Although' in the last sentence shows ____ .",o:["contrast","reason","result","time"],a:0},
{q:"The main idea of the text is ____ .",o:["we should use screens wisely and in balance","screens are always harmful","screens are always useful","teenagers don't use screens"],a:0}],
open:[{q:"Why isn't all screen time the same?",a:"Because some of it is useful, like research or learning skills, while watching videos for hours may not help at all."},
{q:"Give two pieces of advice to a friend who spends too long on screens.",a:"You should limit entertainment to two hours a day, and you should do physical activity and spend time with family."}]},
{id:"p3u4r2",kind:"listen",title:"Smart Habits for a Smart Egypt",ar:"عادات ذكية لمصر ذكية",g:"m",lines:[
["Egypt is building smart cities, new roads and modern transport like the monorail.","مصر بتبني مدن ذكية وطرق جديدة ومواصلات حديثة زي المونوريل."],
["But a smart country also needs smart citizens with smart habits.","بس البلد الذكية محتاجة كمان مواطنين أذكيا عندهم عادات ذكية."],
["Too much screen time makes you lose energy and focus.","وقت الشاشة الكتير بيخليك تفقد طاقتك وتركيزك."],
["A focused student uses technology to learn, not only to play.","الطالب المركّز بيستخدم التكنولوجيا علشان يتعلم، مش علشان يلعب بس."],
["By building strong habits, we get ready to build a better country.","لما نبني عادات قوية، بنستعد نبني بلد أحسن."],
["Remember: young people are the future of Egypt.","افتكر: الشباب هما مستقبل مصر."]],
qs:[{q:"Which modern transport is mentioned?",o:["the monorail","the Metro only","planes","ships"],a:0},
{q:"What does a smart country also need?",o:["smart citizens with smart habits","more phones","more games","bigger screens"],a:0},
{q:"What happens when you spend too much time on screens?",o:["You lose energy and focus.","You become stronger.","You sleep better.","You learn faster."],a:0},
{q:"How does a focused student use technology?",o:["to learn, not only to play","only to play","never","only at night"],a:0},
{q:"Who are the future of Egypt?",o:["young people","robots","tourists","experts only"],a:0}]},
{id:"p3u4r3",kind:"listen",title:"A Talk with Mum",ar:"كلام مع ماما",g:"f",lines:[
["Mum, can I play one more hour? My game helps me stay focused!","يا ماما، ممكن ألعب ساعة كمان؟ اللعبة بتساعدني أركّز!"],
["I see, but you have played for three hours. You should take a break now.","فاهمة، بس انت لعبت تلات ساعات. المفروض تاخد بريك دلوقتي."],
["So how can I make my screen time more useful?","طيب إزاي أخلي وقت الشاشة بتاعي مفيد أكتر؟"],
["You could set times for studying and times for games. Also, you mustn't use your phone during meals.","ممكن تحدد مواعيد للمذاكرة ومواعيد للعب. وكمان ممنوع تستخدم الموبايل على الأكل."],
["I understand. I should turn off notifications because they distract me.","فهمت. المفروض أقفل الإشعارات علشان بتشتتني."],
["Exactly! And you can go out with your friends on Friday instead of gaming all day.","بالظبط! وتقدر تخرج مع صحابك يوم الجمعة بدل ما تلعب طول اليوم."]],
qs:[{q:"How long has the son played?",o:["three hours","one hour","thirty minutes","all week"],a:0},
{q:"What does the mother advise first?",o:["to take a break","to buy a new game","to sleep","to call his friends"],a:0},
{q:"When mustn't he use his phone?",o:["during meals","on Friday","at school breaks","in the morning"],a:0},
{q:"Why should he turn off notifications?",o:["They distract him.","They are expensive.","They are broken.","His teacher said so."],a:0},
{q:"The modal 'mustn't' here shows ____ .",o:["prohibition","advice","permission","ability"],a:0}]},
{id:"p3u4r4",kind:"read",title:"My Six-Hour Shock",ar:"صدمة الست ساعات",g:"f",lines:[
["Last weekend, I opened my phone's screen time report and I couldn't believe it.","آخر الأسبوع اللي فات، فتحت تقرير وقت الشاشة في موبايلي ومش مصدقة."],
["I had used my phone for almost six hours every day!","كنت مستخدمة الموبايل تقريبًا ست ساعات كل يوم!"],
["I didn't realize how many times I picked it up without a reason.","ماكنتش واخدة بالي كام مرة بمسكه من غير سبب."],
["So I made a new plan: I will use my phone for only one hour after school.","فعملت خطة جديدة: هستخدم الموبايل ساعة بس بعد المدرسة."],
["I have turned off social media notifications, and I keep my phone in another room when I study.","قفلت إشعارات السوشيال ميديا، وبسيب الموبايل في أوضة تانية وأنا بذاكر."],
["Before bedtime, I read a book or write in my journal instead.","وقبل النوم بقرا كتاب أو بكتب في مذكراتي بدل كده."],
["It isn't easy, but I already sleep better and feel more relaxed.","مش سهل، بس أنا بالفعل بنام أحسن وحاسة إني مرتاحة أكتر."],
["Little by little, I'm taking control of my time.","واحدة واحدة، بتحكم في وقتي."]],
qs:[{q:"Why was the writer shocked?",o:["She had used her phone for almost six hours a day.","She lost her phone.","Her phone broke.","She had no internet."],a:0},
{q:"How long will she use her phone after school now?",o:["one hour","six hours","three hours","no time"],a:0},
{q:"What does she do with her phone when she studies?",o:["keeps it in another room","keeps it on her desk","gives it to her friend","switches on notifications"],a:0},
{q:"What does she do before bedtime now?",o:["reads a book or writes in her journal","plays games","watches videos","texts friends"],a:0},
{q:"The opposite of 'relaxed' is ____ .",o:["stressed","calm","happy","quiet"],a:0},
{q:"The best title for the text is ____ .",o:["Taking Control of My Time","The Best Phone Games","Why I Love Social Media","My New Phone"],a:0}],
open:[{q:"Mention three changes the writer has made.",a:"She uses her phone for only one hour after school, has turned off notifications, keeps her phone in another room when she studies and reads before bed."},
{q:"If you were the writer, what habit would you change first? Why?",a:"I would turn off notifications first, because they distract me and make me pick up my phone without a reason."}]}
];
const GRAMMAR=[
{id:"p3u4g1",title:"Modals: must · mustn't · should · can · can't",ar:"الأفعال الناقصة: الإلزام والمنع والنصيحة والإذن",video:"u4g1",blocks:[
{type:"intro",en:"Modal verbs show *obligation*, *prohibition*, *advice* and *permission*. They are followed by the *infinitive without to*.",ar:"الأفعال الناقصة بتعبّر عن الإلزام والمنع والنصيحة والإذن، وبعدها مصدر من غير to."},
{type:"table",title:"Meanings · المعاني",head:["Modal","Meaning","Example"],rows:[["must","obligation (لازم)","You must follow the safety rules."],["mustn't","prohibition (ممنوع)","You mustn't share your password."],["should / shouldn't","advice (المفروض)","You should limit your screen time."],["can","permission / ability (مسموح / يقدر)","You can change your settings."],["can't","no permission / impossibility (مش مسموح)","You can't use phones in the exam."]],neg:-1},
{type:"uses",title:"Signs & situations · إشارات ومواقف",ar:"",items:[["🚭","No smoking.","You mustn't smoke here.","لافتة منع"],["🦺","Wear a helmet.","You must wear a helmet.","تعليمات إلزام"],["😴","I'm always tired.","You should sleep earlier.","نصيحة"],["✏️","Can I borrow your eraser?","Of course, you can use it.","استئذان"]]},
{type:"tip",en:"*mustn't* = it is NOT allowed. Don't confuse it with *don't have to* (= it isn't necessary). After a modal: no *to*, no *s*: *She should go* ✔ — *She should goes* ✘ — *She must to go* ✘.",ar:"mustn't = ممنوع (مش «مش لازم»). وبعد الـ modal مفيش to ولا s."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["You ______ make noise in the library. → mustn't","Students ______ come to school on time. → must","You shouldn't ______ (make / making) noise. → make","users / read / the privacy policy → Users should read the privacy policy."]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"You ____ make noise in the library.",o:["mustn't","must","should","can"],a:0},
{q:"Students ____ come to school on time.",o:["must","mustn't","can't","needn't"],a:0},
{q:"You look tired. You ____ go to bed earlier.",o:["should","mustn't","can't","shouldn't"],a:0},
{q:"A: Can I use your eraser? B: Of course, you ____ .",o:["can","can't","mustn't","shouldn't"],a:0},
{q:"You shouldn't ____ noise.",o:["make","making","to make","makes"],a:0},
{q:"You ____ cross the road when the light is red.",o:["mustn't","must","should","can"],a:0},
{q:"Users ____ use a strong password.",o:["should","shouldn't","can't","mustn't"],a:0},
{q:"She must ____ her homework before she goes out.",o:["finish","to finish","finishes","finishing"],a:0}]},
{type:"fill",title:"Write sentences using modals",ar:"كوّن جمل بالأفعال الناقصة",items:[
{q:"you / post photos / without asking (prohibition) → You ____ post photos without asking.",a:"mustn't|must not|shouldn't|should not"},
{q:"students / be quiet / in class (obligation) → Students ____ be quiet in class.",a:"must|should"},
{q:"we / help / elderly people (advice) → We ____ help elderly people.",a:"should|must"}]}]},
{id:"p3u4g2",title:"Connectors of Contrast and Balance",ar:"أدوات الربط: التضاد والموازنة",video:"u4g2",blocks:[
{type:"intro",en:"We use *although / even though / while* to join two ideas that contrast. We use *On one hand … On the other hand …* to give a balanced view.",ar:"بنستخدم although / even though / while علشان نربط فكرتين عكس بعض، وOn one hand … On the other hand … علشان نعرض الرأيين."},
{type:"table",title:"Contrast · التضاد",head:["Connector","Followed by","Example"],rows:[["Although / Even though","clause (S + V)","Although it was raining, we went outside."],["While","clause (S + V)","While screens are useful, they can be distracting."],["but","clause (in the middle)","It's useful, but it wastes time."],["However,","new sentence + comma","Technology helps us. However, it causes distractions."]],neg:-1},
{type:"uses",title:"Balance & reason · الموازنة والسبب",ar:"",items:[["⚖️","On one hand, … On the other hand, …","On one hand, online study is easy. On the other hand, it's hard to focus.","رأيين"],["➡️","so","My eyes hurt, so I spend less time on screens.","نتيجة"],["❓","because","You are tired because you don't sleep enough.","سبب"],["➕","and / also","I read and I play football. I also swim.","إضافة"]]},
{type:"tip",en:"Don't use *but* with *although* in the same sentence: *Although he is rich, but he isn't happy* ✘ → *Although he is rich, he isn't happy* ✔.",ar:"ممنوع but مع although في نفس الجملة."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["______ it was raining, we went outside. → Although / Even though","______ , technology helps us. On the other hand, it causes distractions. → On one hand","he / tired / Even though / finished / his homework → Even though he was tired, he finished his homework.","My mobile distracts me, ______ I can't control my time. → so / and"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"____ it was raining, we went outside.",o:["Although","Because","So","On the other hand"],a:0},
{q:"____ , technology helps us. On the other hand, it causes distractions.",o:["On one hand","Although","Because","So"],a:0},
{q:"You are always tired ____ you don't get enough sleep.",o:["because","so","although","but"],a:0},
{q:"My eyes started to hurt, ____ I spend less time on screens now.",o:["so","because","although","while"],a:0},
{q:"____ he is rich, he isn't happy.",o:["Even though","Because","So","On one hand"],a:0},
{q:"Although the game was exciting, ____ .",o:["I stopped playing to study","but I stopped playing","so I stopped playing","because I stopped playing"],a:0}]},
{type:"fill",title:"Complete with a suitable connector",ar:"كمّل بأداة ربط مناسبة",items:[
{q:"____ it is useful, it sometimes has many disadvantages.",a:"Although|Even though|While|Though"},
{q:"Screens can be fun, ____ they can also be distracting.",a:"but"},
{q:"Phones are useful. ____, they can waste our time.",a:"However|On the other hand"}]}]}
];
const VSTUDY={fam:[["entertain","entertainment (n) · entertaining (adj)"],["balance","balanced (adj) · imbalance (n)"],["physical","physically (adv)"],["use","useful (adj) · useless (adj) · user (n)"],["focus","focused (adj)"],["distract","distraction (n) · distracted (adj)"],["notify","notification (n)"],["relax","relaxed (adj) · relaxing (adj) · relaxation (n)"],["reduce","reduction (n)"],["lead","leader (n) · leadership (n)"],["respond","responsible (adj) · responsibility (n)"],["pride","proud (adj) · proudly (adv)"]],
preps:[["🔌","turn off / turn on","Turn off the lights when you leave."],["📦","pick up","I picked up my phone without a reason."],["🚫","keep … away","Keep your phone away when you study."],["🎯","focus on","Focus on your homework."],["👉","blame … for","Don't blame others for your mistakes."],["🏅","be proud of","We are proud of our history."]],
confuse:[["mustn't / don't have to","mustn't = ممنوع · don't have to = مش لازم"],["should / must","should = نصيحة · must = إلزام"],["although / however","although + جملة في نفس الجملة · However, في أول جملة جديدة"],["relaxed / relaxing","relaxed = الشخص · relaxing = الحاجة"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"A long walk is very ____ . (relax)",o:["relaxing","relaxed","relax","relaxation"],a:0},
{q:"Online dictionaries are very ____ for students. (use)",o:["useful","useless","user","usefully"],a:0},
{q:"A good leader shows ____ . (lead)",o:["leadership","leader","lead","leading"],a:0},
{q:"Turn ____ the lights when you don't need them.",o:["off","up","away","on to"],a:0},
{q:"Joury keeps her phone ____ when she is studying.",o:["away","up","at","over"],a:0},
{q:"Don't blame your brother ____ your mistakes.",o:["for","of","with","about"],a:0}]}]};
const WRITING={
narrative:{title:"Blog Post: Improving My Screen Time Habits",ar:"بوست مدونة: أحسّن عادات الشاشة",type:"Blog post · about 110 words",plan:[["📣","Catchy title","A title that gets attention","عنوان جذاب"],["📱","The problem","Your screen time now","المشكلة"],["✅","Your plan","Use must / should / can","خطتك بالأفعال الناقصة"],["👉","Call to action","Invite readers to join you","ادعُ القارئ"]],
model:"Six Hours? Not Anymore!\nLast week, I checked my screen time report and I was shocked: I had spent almost six hours a day on my phone! Although screens are useful for learning, most of my time was wasted on videos.\nSo I have made a new plan. First, I must finish my homework before I touch my phone. Second, I should turn off notifications because they distract me. Third, I can play games for only one hour a day. Finally, I mustn't use my phone in bed.\nI already feel more focused and relaxed.\nWhat about you? Check your screen time today and share your plan in the comments!"},
essay:{title:"Paragraph: Screens — Friend or Enemy?",ar:"فقرة: الشاشات صديق ولا عدو؟",type:"Paragraph · about 110 words",plan:[["🎯","Topic sentence","Screens have advantages and disadvantages","الفكرة"],["👍","On one hand","Benefits","المزايا"],["👎","On the other hand","Problems","العيوب"],["⚖️","Conclusion","Advice with should","نصيحة"]],
model:"Screens have become a big part of our daily lives, and they can be both helpful and harmful. On one hand, they are very useful. We can do research for school projects, learn new skills and keep in touch with relatives abroad. On the other hand, too much screen time can damage our physical and mental health. It causes tired eyes, headaches and trouble sleeping, and it makes it hard to stay focused. Although screens are part of modern life, we must control them. In my opinion, teenagers should spend no more than two hours a day on entertainment, and they should balance screens with sport, reading and family time."},
english:{title:"Rules Poster: Our Class Screen Rules",ar:"لوحة قوانين الفصل للشاشات",type:"Rules · 6–8 sentences",plan:[["📌","Title","Our Screen Rules","العنوان"],["✅","must","Obligations","الإلزام"],["⛔","mustn't / can't","Prohibitions","المنع"],["💡","should","Advice","النصايح"]],
model:"Our Class Screen Rules\n1. You must switch your phone to silent before the lesson starts.\n2. You mustn't take photos of other students without asking.\n3. You can't use your phone during exams.\n4. You can use tablets for research when the teacher asks you to.\n5. You should take a short break from screens every 30 minutes.\n6. You shouldn't share your password with anyone.\n7. You must be respectful in the class group chat.\nLet's make technology our friend, not our boss!"},
orderParas:["Last week, I checked my screen time report and I was shocked.","Although screens are useful for learning, most of my time was wasted on videos.","So I have made a new plan: I must finish my homework before I touch my phone.","I already feel more focused and relaxed. What about you?"],
theory:[{q:"A blog post usually starts with ____ .",o:["a title that gets people interested","'Dear Sir,'","a list of words","the date only"],a:0},
{q:"A blog post often ends with ____ .",o:["a call to action","a signature only","a grammar rule","a question for the teacher"],a:0},
{q:"Which modal gives advice?",o:["should","mustn't","can't","must"],a:0},
{q:"Which sentence shows prohibition?",o:["You mustn't use your phone in the exam.","You should sleep early.","You can borrow my pen.","You must study."],a:0},
{q:"Which connector gives a balanced view?",o:["On one hand … On the other hand …","because","so","then"],a:0}]};
const GAMES={pairs:[["📱","screen time"],["🎮","entertainment"],["⚖️","balance"],["🎯","focused"],["🔔","distraction"],["♻️","eco-friendly"]],
spell:[["🎮","entertainment"],["👩‍🔬","expert"],["⚖️","balance"],["🏃","physical"],["🧰","useful"],["🏙️","smart"],["🎯","focused"],["🚝","modern"],["🔔","distraction"],["🧘","relaxed"],["🔁","habit"],["📉","reduce"],["🗑️","waste"],["🧑‍✈️","leader"],["👉","blame"]],
speed:[["You mustn't use phones in the exam.",true],["You mustn't to use phones in the exam.",false],["You should sleep earlier.",true],["You should sleeps earlier.",false],["Although it rained, we played.",true],["Although it rained, but we played.",false],["Turn off the lights.",true],["Turn away the lights.",false],["She must finish her homework.",true],["She musts finish her homework.",false],["A walk is relaxing.",true],["A walk is relaxed.",false]]};
const TEST={title:"Unit 4 Test",minutes:45,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"Too much ____ time can affect sleep and mood.",o:["screen","physical","modern","smart"],a:0},
{q:"Staying ____ during class helps us learn more.",o:["focused","distracted","awkward","relaxed"],a:0},
{q:"A person who knows a lot about something is an ____ .",o:["expert","entertainment","habit","leader"],a:0},
{q:"Using solar energy is ____ .",o:["eco-friendly","physical","distant","useless"],a:0},
{q:"Zeina didn't ____ anyone when some plants didn't grow.",o:["blame","balance","reduce","waste"],a:0},
{q:"Related to the body means ____ .",o:["physical","modern","smart","useful"],a:0},
{q:"You ____ make noise in the library.",o:["mustn't","must","should","can"],a:0},
{q:"A: I want to use your eraser. B: Of course, you ____ use it.",o:["can","can't","mustn't","shouldn't"],a:0},
{q:"____ he is rich, he isn't happy.",o:["Although","Because","So","However"],a:0},
{q:"My eyes started to hurt, ____ I spend less time on screens.",o:["so","because","although","while"],a:0}]},
{id:"s2",icon:"🔤",title:"Correct verb forms",ar:"الصيغة الصحيحة للفعل",qs:[
{q:"You shouldn't ____ (make) noise.",o:["make","making","to make","makes"],a:0},
{q:"Students must ____ (come) to school on time.",o:["come","to come","coming","comes"],a:0},
{q:"A walk in the park is very ____ (relax).",o:["relaxing","relaxed","relaxation","relax"],a:0},
{q:"Leaders are ____ (respond) for successes and mistakes.",o:["responsible","responsibility","respond","responsibly"],a:0}]},
{id:"s3",icon:"💬",title:"Complete the dialogue",ar:"كمّل الحوار",qs:[
{t:"open",q:"Nader: ________ ? — Gamal: About five hours a day on my phone.",a:"How much time do you spend on screens every day?",m:1},
{t:"open",q:"Nader: That's too much! ________ . — Gamal: You're right. I'll try.",a:"You should reduce your screen time. / You shouldn't spend so long on your phone.",m:1},
{t:"open",q:"Gamal: ________ ? — Nader: You could set a timer and turn off notifications.",a:"What can I do to use my screen time better? / How can I reduce my screen time?",m:1},
{t:"open",q:"Gamal: Thanks for the advice! — Nader: ________ .",a:"You're welcome. / Any time!",m:1}]},
{id:"s4",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["Many families in Egypt have started a new habit called 'the phone basket'. Before dinner, every member of the family puts his or her phone in a basket in the kitchen. Nobody can touch the phones until the meal is over. Mrs. Nadia, a mother of three from Ismailia, says the idea has changed her family. 'Before the basket, my children answered every notification during meals, and we hardly talked. Now we discuss our day, tell jokes and plan our weekends.' Experts agree that meals without screens improve family communication. Although it may seem difficult at first, the phone basket is a small, simple step towards a healthier balance."],qs:[
{q:"Where do family members put their phones?",o:["in a basket in the kitchen","in their pockets","on the dinner table","in their bedrooms"],a:0},
{q:"When can they touch their phones again?",o:["after the meal","during the meal","before dinner","never"],a:0},
{q:"Where is Mrs. Nadia from?",o:["Ismailia","Cairo","Luxor","Tanta"],a:0},
{q:"What did her children do before the basket?",o:["answered notifications during meals","cooked dinner","talked a lot","planned weekends"],a:0},
{t:"open",q:"What do experts say about meals without screens?",a:"They say meals without screens improve family communication.",m:1}]},
{id:"s5",icon:"🌻",title:"The Story",ar:"القصة",qs:[
{q:"What did the cafeteria begin to use?",o:["some of the garden vegetables","new chairs","frozen food","plastic plates"],a:0},
{q:"What kind of methods did the students use in the garden?",o:["eco-friendly methods","harmful chemicals","expensive machines","old tools only"],a:0},
{t:"open",q:"What did Zeina learn about being a leader?",a:"That a leader doesn't always have the answers; a leader is responsible for both successes and mistakes and works with the team to find solutions instead of blaming anyone.",m:1}]},
{id:"s6",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a blog post of about 110 words: 'How can you improve your screen time habits?' Use modals (must / should / can) and at least one contrast connector.",a:"Model plan: Catchy title → the problem (your screen time) → plan with must / should / can / mustn't → contrast (Although…) → call to action.",m:4}]}]};
window.SCHOOL.prep3.units[4]={n:4,title:"Screen Time",ar:"وقت الشاشة",icon:"📱",
 intro:"إزاي نستخدم الشاشات بذكاء ونوازن وقتنا، ومستقبل مصر الذكي — مع الأفعال الناقصة must / should / can وأدوات الربط وبوست المدونة.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
