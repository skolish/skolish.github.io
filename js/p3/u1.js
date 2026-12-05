/* Skolish · تالتة إعدادي · Term 1 · Unit 1 — original Skolish content */
window.SCHOOL=window.SCHOOL||{};
window.SCHOOL.prep3=window.SCHOOL.prep3||{grade:'prep3',code:'Prep 3',all:[1,2,3,4,5,6],units:{},soon:[],ready:true};
(function(){
const W={
identity:{e:"🪪",pos:"n",ar:"هوية",def:"who a person is; the things that make you different from others",ex:"Your identity is more than your name and your face.",exAr:"هويتك أكبر من اسمك وشكلك."},
background:{e:"🏡",pos:"n",ar:"خلفية / أصل",def:"the family, place and experiences that someone comes from",ex:"Karim comes from a farming background in Minya.",exAr:"كريم جاي من عيلة بتشتغل في الزراعة في المنيا."},
value:{e:"💎",pos:"v / n",ar:"يقدّر / قيمة",def:"(v) to think that something is important; (n) a belief about what is important in life",ex:"My parents value honesty more than anything.",exAr:"أهلي بيقدّروا الأمانة أكتر من أي حاجة."},
belief:{e:"🙏",pos:"n",ar:"اعتقاد / إيمان",def:"an idea that you are sure is true or right",ex:"Her strong belief in hard work helped her succeed.",exAr:"إيمانها القوي بالشغل الجامد ساعدها تنجح."},
character:{e:"🧭",pos:"n",ar:"شخصية / طباع",def:"the qualities that make a person good, kind, strong, etc.",ex:"Helping others shows that you have a good character.",exAr:"مساعدة الناس بتبيّن إن طباعك كويسة."},
strength:{e:"💪",pos:"n",ar:"نقطة قوة / قوة",def:"a good quality or ability that you have",ex:"Listening carefully is one of Mona's greatest strengths.",exAr:"إنها بتسمع كويس دي من أكبر نقط قوة منى.",ant:"weakness"},
weakness:{e:"🩹",pos:"n",ar:"نقطة ضعف",def:"something that you are not good at",ex:"Speaking in front of the class is my weakness, but I'm working on it.",exAr:"الكلام قدام الفصل نقطة ضعفي، بس أنا بشتغل عليها.",ant:"strength"},
confidence:{e:"😎",pos:"n",ar:"ثقة بالنفس",def:"the feeling that you can do things well",ex:"Joining the drama club gave Omar more confidence.",exAr:"الانضمام لفريق التمثيل إدّى عمر ثقة أكتر في نفسه."},
"self-discovery":{e:"🔍",pos:"n",ar:"اكتشاف الذات",def:"learning more about who you really are",ex:"Travelling alone was a journey of self-discovery for him.",exAr:"السفر لوحده كان رحلة اكتشاف لنفسه."},
individuality:{e:"🌈",pos:"n",ar:"التفرّد / الشخصية المستقلة",def:"the qualities that make one person different from all others",ex:"The art teacher encourages individuality in every drawing.",exAr:"مدرّسة الرسم بتشجّع التفرّد في كل رسمة."},
growth:{e:"🌱",pos:"n",ar:"نمو / تطوّر",def:"the process of developing and becoming better",ex:"Mistakes are an important part of personal growth.",exAr:"الأخطاء جزء مهم من التطور الشخصي."},
support:{e:"🤝",pos:"n / v",ar:"دعم / يدعم",def:"help and encouragement that you give someone",ex:"With her family's support, Hana entered the science fair.",exAr:"بدعم عيلتها، هنا دخلت معرض العلوم."},
curious:{e:"🧐",pos:"adj",ar:"فضولي / محب للمعرفة",def:"wanting to know or learn about new things",ex:"Curious students always ask 'why' and 'how'.",exAr:"الطلاب المحبين للمعرفة دايمًا بيسألوا «ليه» و«إزاي».",syn:"interested"},
unique:{e:"🦄",pos:"adj",ar:"فريد / مميز",def:"different from everyone and everything else",ex:"Every fingerprint is unique.",exAr:"كل بصمة صباع فريدة من نوعها.",syn:"special"},
popular:{e:"🌟",pos:"adj",ar:"مشهور / محبوب",def:"liked by many people",ex:"Football is the most popular sport in Egypt.",exAr:"الكورة أشهر رياضة في مصر.",ant:"unpopular"},
"self-respect":{e:"🧍",pos:"n",ar:"احترام الذات",def:"the feeling that you are a good person who deserves respect",ex:"She refused to cheat because of her self-respect.",exAr:"رفضت تغش علشان بتحترم نفسها."},
honesty:{e:"🗣️",pos:"n",ar:"الأمانة / الصدق",def:"the quality of always telling the truth",ex:"Honesty helps people trust you.",exAr:"الصدق بيخلي الناس تثق فيك."},
honest:{e:"✅",pos:"adj",ar:"صادق / أمين",def:"always telling the truth",ex:"Be honest with your friends, even when it is hard.",exAr:"خليك صادق مع صحابك حتى لو ده صعب.",ant:"dishonest"},
adjust:{e:"🔧",pos:"v",ar:"يعدّل / يتأقلم",def:"to change something a little; to get used to a new situation",ex:"It took Laila a month to adjust to her new school.",exAr:"لَيْلى أخدت شهر علشان تتأقلم على مدرستها الجديدة."},
stressed:{e:"😣",pos:"adj",ar:"متوتر / مضغوط",def:"worried and nervous because of problems or too much work",ex:"I always feel stressed the night before an exam.",exAr:"دايمًا بحس إني متوتر الليلة اللي قبل الامتحان.",ant:"relaxed"},
proud:{e:"🏅",pos:"adj",ar:"فخور",def:"feeling pleased about something good that you or others did",ex:"My father was proud of me when I won the prize.",exAr:"بابا كان فخور بيّا لما كسبت الجايزة."},
worth:{e:"⚖️",pos:"adj",ar:"يستاهل",def:"good or useful enough to deserve the time, effort or money",ex:"The trip was long, but it was worth it.",exAr:"الرحلة كانت طويلة بس كانت تستاهل."}
};
const X={
"fit in":{e:"🧩",ar:"يندمج / يتماشى مع",def:"to feel accepted by a group because you are like them",ex:"New students often try hard to fit in."},
"stand out":{e:"🔆",ar:"يتميّز / يلفت النظر",def:"to be easy to notice because you are different or better",ex:"Her bright ideas made her stand out in class."},
portrait:{e:"🖼️",ar:"صورة شخصية (بورتريه)",def:"a painting or drawing of a person",ex:"He drew a portrait of his grandmother."},
outgoing:{e:"🥳",ar:"اجتماعي",def:"friendly and enjoying meeting people",ex:"My outgoing cousin makes friends everywhere."},
shy:{e:"🙈",ar:"خجول",def:"nervous and uncomfortable with other people",ex:"The shy boy spoke quietly."},
fake:{e:"🎭",ar:"مزيّف",def:"not real; pretending to be something else",ex:"Don't be fake just to be popular."},
"social media":{e:"📱",ar:"السوشيال ميديا",def:"websites and apps where people share photos, videos and messages",ex:"Many teens spend hours on social media."},
achievement:{e:"🏆",ar:"إنجاز",def:"something good that you succeed in doing after effort",ex:"Learning to swim was a big achievement for me."}
};
const VOCAB=[
{t:"Lesson 1 · Beyond My Looks",ar:"أكتر من شكلي",keys:["identity","background","value","belief","character","strength","weakness","confidence"]},
{t:"Lesson 2 · Self-Discovery",ar:"اكتشاف الذات",keys:["self-discovery","individuality","growth","support","curious"]},
{t:"Lesson 3 · The Real Me",ar:"أنا الحقيقي",keys:["unique","popular","self-respect","honesty","honest"]},
{t:"Lesson 4 · Finding My Place",ar:"ألاقي مكاني",keys:["adjust","stressed","proud","worth"]}
];
const READING=[
{id:"p3u1r1",kind:"read",title:"More Than a Profile Picture",ar:"أكتر من صورة بروفايل",g:"m",lines:[
["My name is Youssef, I am fourteen, and I live in Mansoura.","اسمي يوسف، عندي ١٤ سنة، وساكن في المنصورة."],
["For a long time, I thought my identity was my profile picture and the number of my followers.","فترة طويلة كنت فاكر إن هويتي هي صورة البروفايل وعدد المتابعين."],
["I have changed my mind since last summer, when I volunteered at a children's library.","غيّرت رأيي من الصيف اللي فات، لما اتطوعت في مكتبة أطفال."],
["There, nobody cared about my clothes or my phone; they cared about how patient and kind I was.","هناك محدش كان مهتم بلبسي ولا موبايلي؛ كانوا مهتمين أنا صبور وطيب قد إيه."],
["My background is simple: my father is a teacher and my mother is a nurse, and they have always valued hard work.","أصلي بسيط: بابا مدرس وماما ممرضة، ودايمًا كانوا بيقدّروا الشغل الجامد."],
["These values have shaped my character more than any post online.","القيم دي شكّلت شخصيتي أكتر من أي بوست أونلاين."],
["I am not the funniest boy in class, but I know that patience is one of my strengths.","أنا مش أظرف ولد في الفصل، بس عارف إن الصبر من نقط قوتي."],
["Now, when I feel stressed by what others post, I remind myself that being real is more important than being popular.","دلوقتي، لما أحس بتوتر من اللي الناس بتنشره، بفكّر نفسي إن إني أكون حقيقي أهم من إني أكون مشهور."]],
qs:[{q:"Where does Youssef live?",o:["in Mansoura","in Giza","in Aswan","in Alexandria"],a:0},
{q:"What did Youssef think his identity was at first?",o:["his profile picture and followers","his family and values","his school marks","his hobbies"],a:0},
{q:"When did Youssef change his mind?",o:["since last summer","since he was six","last week","yesterday"],a:0},
{q:"What did the children at the library care about?",o:["how patient and kind he was","his clothes","his phone","his followers"],a:0},
{q:"Which of these is one of Youssef's strengths?",o:["patience","being the funniest","being popular","drawing"],a:0},
{q:"The underlined phrase 'these values' refers to ____ .",o:["valuing hard work","his followers","his clothes","the library books"],a:0}],
open:[{q:"What is the main idea of the text?",a:"Your real identity comes from your values and character, not from how you look or how popular you are online."},
{q:"How have Youssef's parents affected his character?",a:"They have always valued hard work, and these values have shaped his character more than anything online."}]},
{id:"p3u1r2",kind:"listen",title:"Radio Interview: Finding My Voice",ar:"لقاء إذاعي: لقيت صوتي",g:"f",lines:[
["Welcome back! Today we are talking to Nada, a fifteen-year-old student from Sohag.","أهلًا بيكم تاني! النهارده بنتكلم مع ندى، طالبة عندها ١٥ سنة من سوهاج."],
["Nada, you have just won the school debate competition. How do you feel?","يا ندى، انتي لسه كسبانة مسابقة المناظرات في المدرسة. حاسة بإيه؟"],
["I feel proud, but two years ago I was too shy to speak in class.","حاسة بفخر، بس من سنتين كنت مكسوفة جدًا أتكلم في الفصل."],
["What has helped you grow so much?","إيه اللي ساعدك تتطوري كده؟"],
["My teachers' support has helped me a lot, and I have read many books about famous speakers.","دعم مدرسيني ساعدني جدًا، وقريت كتب كتير عن متحدثين مشهورين."],
["I have also learned that my individuality is important; I don't need to copy anyone.","واتعلمت كمان إن تفرّدي مهم؛ مش محتاجة أقلّد حد."],
["What is your message to other students?","إيه رسالتك لباقي الطلاب؟"],
["Be curious about yourself. Self-discovery takes time, but it is worth it.","خليك فضولي تجاه نفسك. اكتشاف الذات بياخد وقت، بس يستاهل."]],
qs:[{q:"What has Nada just won?",o:["the school debate competition","a football match","a drawing prize","a science fair"],a:0},
{q:"How was Nada two years ago?",o:["too shy to speak in class","very popular","the class leader","a famous speaker"],a:0},
{q:"What helped Nada most?",o:["her teachers' support and reading","changing her school","social media","a sports club"],a:0},
{q:"Nada's main message is ____ .",o:["Self-discovery takes time, but it is worth it.","Copy famous people to succeed.","Shy people can't win.","Debates are boring."],a:0},
{q:"The word 'individuality' in the interview means ____ .",o:["being different from others","being shy","being popular","being tired"],a:0}]},
{id:"p3u1r3",kind:"listen",title:"A Doctor with a Dream",ar:"دكتور عنده حلم",g:"m",lines:[
["Doctor Samir grew up in a small village in Upper Egypt.","الدكتور سمير اتربّى في قرية صغيرة في الصعيد."],
["As a boy, he was very curious about how the human body works.","وهو صغير كان فضولي جدًا يعرف جسم الإنسان بيشتغل إزاي."],
["His family wasn't rich, but they believed in education and supported his dream.","عيلته ماكانتش غنية، بس كانوا مؤمنين بالتعليم ودعموا حلمه."],
["He has worked as a heart doctor for thirty years and has saved hundreds of lives.","اشتغل دكتور قلب تلاتين سنة وأنقذ مئات الأرواح."],
["He has also opened a free clinic in his village.","وكمان فتح عيادة ببلاش في قريته."],
["He says, 'Success means using your strengths to help other people.'","هو بيقول: «النجاح معناه إنك تستخدم نقط قوتك علشان تساعد الناس.»"]],
qs:[{q:"Where did Doctor Samir grow up?",o:["in a village in Upper Egypt","in Cairo","abroad","in Alexandria"],a:0},
{q:"What was he curious about as a boy?",o:["how the human body works","how cars work","computers","the stars"],a:0},
{q:"How long has he worked as a heart doctor?",o:["for thirty years","for three years","since last year","for ten years"],a:0},
{q:"What has he opened in his village?",o:["a free clinic","a school","a restaurant","a library"],a:0},
{q:"For Doctor Samir, success means ____ .",o:["using your strengths to help others","becoming rich","being famous","living abroad"],a:0}]},
{id:"p3u1r4",kind:"read",title:"The Identity Box",ar:"صندوق الهوية",g:"f",lines:[
["On the first day of term, Ms. Rania put an empty shoebox on every desk.","في أول يوم في الترم، الأستاذة رانيا حطت علبة جزمة فاضية على كل ديسك."],
["'Fill it with five things that show who you are,' she said.","قالت: «املوها بخمس حاجات بتوضح انتوا مين.»"],
["Malak felt nervous. She was new and quiet, and she didn't want to stand out.","مَلَك حسّت بقلق. كانت جديدة وهادية، ومش عاوزة تلفت النظر."],
["At home, she looked around her room for a long time.","في البيت، فضلت تبص حوالين أوضتها وقت طويل."],
["Finally, she chose a small plant she had grown, her grandmother's recipe book, a broken watch she had fixed, a photo of her village and a pencil.","في الآخر اختارت زرعة صغيرة كانت زرعتها، وكتاب وصفات جدتها، وساعة بايظة كانت صلّحتها، وصورة لقريتها، وقلم رصاص."],
["When she presented her box, the class listened quietly.","لما عرضت صندوقها، الفصل سمعها في هدوء."],
["'I'm patient, I love fixing things, and I'm proud of where I come from,' she said.","قالت: «أنا صبورة، وبحب أصلّح الحاجات، وفخورة بالمكان اللي جاية منه.»"],
["After class, two girls asked her to teach them how to fix their old watches.","بعد الحصة، بنتين طلبوا منها تعلّمهم إزاي يصلّحوا ساعاتهم القديمة."]],
qs:[{q:"What did Ms. Rania put on every desk?",o:["an empty shoebox","a book","a plant","a watch"],a:0},
{q:"How did Malak feel at first?",o:["nervous","bored","angry","excited"],a:0},
{q:"Why didn't Malak want to stand out?",o:["She was new and quiet.","She was ill.","She didn't like the teacher.","She had no box."],a:0},
{q:"The broken watch in her box shows that Malak ____ .",o:["loves fixing things","is rich","likes sport","is popular"],a:0},
{q:"What happened after class?",o:["Two girls asked her to teach them to fix watches.","The teacher punished her.","She left the school.","She lost her box."],a:0},
{q:"The best title for the story is ____ .",o:["Small Things, Big Identity","A Broken Watch Shop","The Lazy Student","My Grandmother's Kitchen"],a:0}],
open:[{q:"What do the things in Malak's box tell us about her?",a:"They show that she is patient, loves fixing things, cares about her family's traditions and is proud of her village."},
{q:"How did presenting the box change Malak's place in the class?",a:"Her classmates respected her, and two girls asked her to teach them, so she started to make friends and feel accepted."}]}
];
const GRAMMAR=[
{id:"p3u1g1",title:"Present Perfect (Active) + since / for",ar:"المضارع التام المبني للمعلوم + since / for",video:"u1g1",blocks:[
{type:"intro",en:"We form the present perfect with *have / has + past participle (p.p.)*. We use it for experiences at an unknown time, actions that started in the past and continue now, and actions that have just finished.",ar:"المضارع التام = have / has + التصريف التالت. بنستخدمه لخبرة حصلت في وقت مش محدد، أو حاجة بدأت في الماضي ولسه مستمرة، أو حاجة لسه خالصة حالًا."},
{type:"table",title:"Form · التكوين",head:["","Form","Example"],rows:[["✔ Positive","S + have / has + p.p.","She has finished her homework."],["✘ Negative","S + haven't / hasn't + p.p.","I haven't seen that film yet."],["❓ Question","Have / Has + S + p.p. … ?","Have you ever ridden a camel?"]],neg:1},
{type:"uses",title:"Key words · كلمات دالة",ar:"",items:[["⚡","just","They have just left.","حالًا — بين have و p.p."],["✅","already","I have already done it.","بالفعل — في جملة مثبتة"],["⏳","yet","Has she called yet? / She hasn't called yet.","لسه / حتى الآن — آخر الجملة في النفي والسؤال"],["🌍","ever / never","Have you ever been to Siwa? / I have never been there.","أبدًا / قبل كده"]]},
{type:"table",title:"since / for",head:["Word","+","Example"],rows:[["since","point of time (2020, Monday, I was six)","We have lived here since 2020."],["for","period of time (two years, a week, ages)","We have lived here for five years."]],neg:-1},
{type:"tip",en:"Don't use the present perfect with a finished time: *I have visited Luxor last year* ✘ → *I visited Luxor last year* ✔.",ar:"ممنوع المضارع التام مع وقت منتهي زي yesterday / last year / ago — دول للماضي البسيط."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["We ______ (live) in Tanta since 2019. → have lived","Ahmed ______ (not see) that film yet. → hasn't seen","______ you ever ______ (ride) a horse? → Have … ridden","I have studied English ______ ten years. → for"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"I ____ English since I was six.",o:["have studied","studied","study","am studying"],a:0},
{q:"They have ____ finished the science project.",o:["just","yet","ever","since"],a:0},
{q:"Has she called you ____ ?",o:["yet","just","already","never"],a:0},
{q:"We have lived in this city ____ 2017.",o:["since","for","ago","yet"],a:0},
{q:"My uncle has worked in Kuwait ____ five years.",o:["for","since","ago","already"],a:0},
{q:"I ____ to Aswan. I'd love to go one day.",o:["have never been","have ever been","never went","was never"],a:0},
{q:"She ____ her phone again! It's broken.",o:["has broken","have broken","has broke","broken"],a:0},
{q:"I visited Luxor ____ .",o:["last year","since 2020","for a year","yet"],a:0}]},
{type:"fill",title:"Correct form of the verb",ar:"صحّح الفعل",items:[
{q:"We ____ (read) three chapters already.",a:"have read|'ve read"},
{q:"Ahmed ____ (not see) that film yet.",a:"hasn't seen|has not seen"},
{q:"____ you ever ____ (eat) falafel?",a:"Have / eaten"},
{q:"My sister ____ (study) English since she was a child.",a:"has studied|'s studied"}]}]},
{id:"p3u1g2",title:"Present Perfect Passive",ar:"المضارع التام المبني للمجهول",video:"u1g2",blocks:[
{type:"intro",en:"We use the passive when the action is more important than the person who did it. Present perfect passive = *have / has + been + p.p.*",ar:"بنستخدم المبني للمجهول لما الفعل يكون أهم من اللي عمله. المضارع التام المبني للمجهول = have / has + been + التصريف التالت."},
{type:"table",title:"Active → Passive",head:["Active","Passive"],rows:[["The teacher has explained the lesson.","The lesson has been explained (by the teacher)."],["They have built a new hospital.","A new hospital has been built."],["Someone hasn't cleaned the room.","The room hasn't been cleaned."],["Have they repaired the bus?","Has the bus been repaired?"]],neg:2},
{type:"uses",title:"Steps · الخطوات",ar:"",items:[["1️⃣","Object → subject","the lesson → The lesson","المفعول يبقى فاعل"],["2️⃣","have / has + been","has been","حسب الفاعل الجديد"],["3️⃣","p.p. of the main verb","explained","التصريف التالت"],["4️⃣","by + doer (optional)","by the teacher","لو مهم نذكره"]]},
{type:"tip",en:"Choose *has* or *have* by the NEW subject: *The windows have been cleaned* (plural) / *The window has been cleaned* (singular).",ar:"has ولا have؟ بصّ على الفاعل الجديد: مفرد ← has، جمع ← have."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["The lesson (has explained / has been explained). → has been explained","The window has ______ (break). → been broken","Find the mistake: The movie have been watched. → has been watched","Lunch hasn't cooked yet. → hasn't been cooked"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"The lesson ____ by Mr. Adel.",o:["has been explained","has explained","have been explained","was explaining"],a:0},
{q:"The Pyramids ____ by millions of tourists.",o:["have been visited","has been visited","have visited","has visited"],a:0},
{q:"The visitors have just ____ .",o:["left","been left","leaving","leave"],a:0},
{q:"The window has ____ .",o:["been broken","broken by","break","been break"],a:0},
{q:"Lunch ____ yet.",o:["hasn't been cooked","hasn't cooked","haven't been cooked","didn't cook"],a:0},
{q:"The museum ____ by many tourists this year.",o:["has been visited","has visited","have visited","visited"],a:0},
{q:"____ the homework been checked?",o:["Has","Have","Is","Did"],a:0}]},
{type:"fill",title:"Find the mistake and correct it",ar:"طلّع الغلط وصحّحه",items:[
{q:"The movie have been watched. → The movie ____ been watched.",a:"has"},
{q:"She has supported by her friends. → She has ____ supported by her friends.",a:"been"},
{q:"He has never saw snow. → He has never ____ snow.",a:"seen"},
{q:"We has gone to the market. → We ____ gone to the market.",a:"have"}]}]}
];
const VSTUDY={fam:[["identity","identify (v) · identical (adj)"],["value","valuable (adj) · values (n, pl.)"],["believe","belief (n) · believer (n)"],["strong","strength (n) · strengthen (v)"],["weak","weakness (n) · weaken (v)"],["confident","confidence (n) · confidently (adv)"],["discover","discovery (n) · self-discovery (n)"],["grow","growth (n) · grown (adj)"],["curious","curiosity (n) · curiously (adv)"],["honest","honesty (n) · dishonest (adj) · honestly (adv)"],["respect","respectful (adj) · self-respect (n)"],["proud","pride (n) · proudly (adv)"]],
preps:[["🏡","come from","Karim comes from a big family."],["🔧","adjust to","She adjusted to her new school."],["🏅","be proud of","I'm proud of my country."],["🧐","be curious about","He is curious about space."],["🙏","believe in","They believe in hard work."],["🤝","depend on","You can depend on me."]],
confuse:[["since / for","since + بداية (2020) · for + مدة (5 years)"],["honest / honesty","honest صفة (صادق) · honesty اسم (الصدق)"],["strength / strong","strength اسم · strong صفة"],["just / yet","just في المثبت (لسه حالًا) · yet في النفي والسؤال آخر الجملة"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"Students who show ____ are trusted by their teachers. (honest)",o:["honesty","honest","honestly","dishonest"],a:0},
{q:"Her ____ grew after she won the match. (confident)",o:["confidence","confident","confidently","confide"],a:0},
{q:"He is very curious ____ how robots work.",o:["about","of","on","at"],a:0},
{q:"I'm really proud ____ my brother.",o:["of","about","with","from"],a:0},
{q:"It took me weeks to adjust ____ the new timetable.",o:["to","with","for","in"],a:0},
{q:"Swimming every day has helped me ____ my legs. (strong)",o:["strengthen","strength","strong","strongly"],a:0}]}]};
const WRITING={
narrative:{title:"Descriptive Paragraph: What I Stand For",ar:"فقرة وصفية: أنا بقف مع إيه",type:"Descriptive paragraph · about 110 words",plan:[["🎯","Topic sentence","Say clearly what you are describing","جملة بتقول الموضوع"],["🧠","Explanation","Give more details about your values","وضّح أكتر"],["🔍","Example","Real actions with the present perfect","مثال من حياتك"],["🏁","Ending sentence","Go back to the topic or show feelings","جملة ختام"]],
model:"Honesty, patience and kindness are the values that I stand for, and they have shaped my identity. My parents have always taught me that a person's character is more important than his looks. For example, I have helped my younger brother with his homework every evening since last year, and I have never told my friends a lie, even when the truth was hard. Because of this, I have been trusted by my teachers and classmates. Sometimes I feel stressed when others try to be popular online, but I remind myself that being real is worth more. These values have given me confidence, and I am proud of the person I am becoming."},
essay:{title:"Paragraph: A Person Who Has Inspired Me",ar:"فقرة: شخص ألهمني",type:"Paragraph · about 110 words",plan:[["👤","Who?","Name the person and your relation","مين الشخص"],["⭐","Qualities","Two or three strengths","صفاته"],["📌","What he/she has done","Use the present perfect","عمل إيه"],["💡","Effect on you","What you have learned","أثّر فيك إزاي"]],
model:"The person who has inspired me most is my grandmother. She comes from a simple background in a village near Qena, but she is one of the strongest people I know. She has worked hard all her life, and she has raised six children. She has always valued education, so she has supported all her grandchildren in their studies. Her honesty and patience are her greatest strengths. Whenever I feel stressed, she listens to me and gives me wise advice. Since I was a child, I have learned from her that confidence comes from hard work, not from money or looks. I am proud of her, and I hope I can be like her one day."},
english:{title:"Email: Tell a Friend About Your New School",ar:"إيميل لصاحبك عن مدرستك الجديدة",type:"Email · about 110 words",plan:[["👋","Greeting","Hi … , How are you?","تحية"],["🏫","News","What has happened since you moved","الأخبار"],["😊","Feelings","How you have adjusted","مشاعرك"],["✍️","Closing","Write back soon!","ختام"]],
model:"Hi Salma,\nHow are you? I'm sorry I haven't written for a long time. I have moved to a new school in Damietta, and I have been here for three weeks now.\nAt first, I felt shy and stressed because I didn't know anyone. However, I have already made two good friends, Hoda and Farida. They have shown me around the school, and I have joined the art club with them. The teachers have been very supportive, too.\nI have discovered that I'm braver than I thought! I haven't adjusted completely yet, but I'm getting better every day.\nWhat about you? Have you started your new English course yet?\nWrite back soon!\nBest wishes,\nMariam"},
orderParas:["Honesty and kindness are the values I stand for, and they have shaped my identity.","My parents have always taught me that character is more important than looks.","For example, I have helped my brother with his homework every day since last year.","These values have given me confidence, and I am proud of who I am."],
theory:[{q:"A descriptive paragraph starts with a ____ .",o:["topic sentence","closing sentence","dialogue","list of questions"],a:0},
{q:"Which sentence is the best ending sentence?",o:["These values have made me proud of who I am.","First, I wake up early.","My name is Ali.","For example, I helped my friend."],a:0},
{q:"Which linking word gives a reason?",o:["because","but","also","then"],a:0},
{q:"Which tense describes experiences that have shaped you?",o:["present perfect","future simple","past continuous","present continuous"],a:0},
{q:"An email to a friend should end with something like ____ .",o:["Write back soon!","Dear Sir,","Once upon a time,","In conclusion, the end."],a:0}]};
const GAMES={pairs:[["🪪","identity"],["💪","strength"],["🩹","weakness"],["😎","confidence"],["🦄","unique"],["🏅","proud"]],
spell:[["🪪","identity"],["🏡","background"],["🙏","belief"],["🧭","character"],["💪","strength"],["🩹","weakness"],["😎","confidence"],["🌱","growth"],["🤝","support"],["🧐","curious"],["🦄","unique"],["🌟","popular"],["🗣️","honesty"],["🔧","adjust"],["🏅","proud"]],
speed:[["I have lived here since 2020.",true],["I have lived here for 2020.",false],["She has just finished her work.",true],["She has finished just her work.",false],["Have you ever been to Siwa?",true],["Did you ever been to Siwa?",false],["The lesson has been explained.",true],["The lesson has explained by the teacher.",false],["They haven't arrived yet.",true],["They haven't arrived already.",false],["I visited Luxor last year.",true],["I have visited Luxor last year.",false]]};
const TEST={title:"Unit 1 Test",minutes:45,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"A journalist needs to be ____ to find new stories.",o:["curious","lazy","shy","stressed"],a:0},
{q:"Sama's ____ helps her get through difficult situations.",o:["strength","weakness","background","popularity"],a:0},
{q:"Every fingerprint is ____ ; no two are the same.",o:["unique","popular","stressed","honest"],a:0},
{q:"Learning more about who you really are is called ____ .",o:["self-discovery","background","weakness","growth"],a:0},
{q:"It took Ali a few weeks to ____ to his new school.",o:["adjust","value","support","belief"],a:0},
{q:"She always tells the truth. She is ____ .",o:["honest","dishonest","fake","curious"],a:0},
{q:"We have lived in this flat ____ ten years.",o:["for","since","ago","yet"],a:0},
{q:"Have you finished your homework ____ ?",o:["yet","just","already","since"],a:0},
{q:"The Pyramids ____ by millions of tourists.",o:["have been visited","has been visited","have visited","visited by"],a:0},
{q:"I ____ to Aswan. I'd like to go there one day.",o:["have never been","have ever been","never have","was never been"],a:0}]},
{id:"s2",icon:"🔤",title:"Correct verb forms",ar:"الصيغة الصحيحة للفعل",qs:[
{q:"They ____ (just / finish) the science project.",o:["have just finished","have finished just","just finished have","has just finished"],a:0},
{q:"Ahmed ____ (not see) that film yet.",o:["hasn't seen","haven't seen","didn't saw","hasn't saw"],a:0},
{q:"The task ____ (carry) out already.",o:["has been carried","has carried","have been carried","is carry"],a:0},
{q:"Students who show ____ (honest) are trusted by teachers.",o:["honesty","honest","honestly","dishonest"],a:0}]},
{id:"s3",icon:"💬",title:"Complete the dialogue",ar:"كمّل الحوار",qs:[
{t:"open",q:"Laila: ________ ? — Omar: Because I have just won the art prize.",a:"Why are you so happy? / What has made you so happy today?",m:1},
{t:"open",q:"Laila: ________ ? — Omar: I have studied drawing for three years.",a:"How long have you studied drawing?",m:1},
{t:"open",q:"Laila: ________ ? — Omar: No, I've never entered a competition before.",a:"Have you ever entered a competition before?",m:1},
{t:"open",q:"Laila: Congratulations! I'm proud of you. — Omar: ________ .",a:"Thank you very much! / Thanks, that's very kind of you.",m:1}]},
{id:"s4",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["Amr has always been a quiet boy. He doesn't enjoy loud parties, and he isn't the most popular student in his class. For years, he felt that something was wrong with him. Last year, his science teacher noticed that Amr was very curious and asked him to help in the school laboratory. Since then, Amr has spent most of his breaks there. He has learned how to use a microscope, and he has helped younger students with their experiments. Last month, his project about clean water was chosen for the national science fair. Amr has finally understood that being quiet is not a weakness. It is simply part of his identity."],qs:[
{q:"How does Amr feel at loud parties?",o:["He doesn't enjoy them.","He loves them.","He is the leader.","He sings."],a:0},
{q:"Who noticed that Amr was curious?",o:["his science teacher","his mother","a classmate","the headmaster"],a:0},
{q:"Where has Amr spent most of his breaks?",o:["in the school laboratory","on the playground","in the library","at home"],a:0},
{q:"What was Amr's project about?",o:["clean water","space","robots","plants"],a:0},
{t:"open",q:"What has Amr finally understood?",a:"He has understood that being quiet is not a weakness; it is part of his identity.",m:1}]},
{id:"s5",icon:"🌻",title:"The Story",ar:"القصة",qs:[
{q:"What was the school playground like when Zeina first saw it?",o:["large, grey and empty","small and green","full of flowers","closed"],a:0},
{q:"What idea did Zeina have?",o:["to plant a garden","to build a football pitch","to paint the classrooms","to open a shop"],a:0},
{t:"open",q:"How did Zeina show honesty when Nancy asked if she knew how to grow plants?",a:"She admitted that she didn't really know how, but said she wanted to learn with Nancy.",m:1}]},
{id:"s6",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a paragraph of about 110 words about the values you stand for and how they have shaped your identity. Use the present perfect.",a:"Model plan: Topic sentence (my values) → Explanation (who taught me) → Examples with the present perfect (I have helped… / I have been trusted…) → Ending sentence (feelings / pride).",m:4}]}]};
window.SCHOOL.prep3.units[1]={n:1,title:"Personal Identity",ar:"الهوية الشخصية",icon:"🪪",
 intro:"إنت مين بجد؟ القيم والخلفية ونقط القوة والضعف واكتشاف الذات — مع المضارع التام المبني للمعلوم والمجهول و since / for والفقرة الوصفية.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
