/* Skolish · تانية بكالوريا · Term 1 · Unit 2 — original Skolish content */
(function(){
const W={
fulfilling:{e:"🌟",pos:"adj",ar:"مُشبِع / مُرضي",def:"making you feel happy and satisfied because it is meaningful",ex:"Teaching younger children to read was a fulfilling experience.",exAr:"إني أعلم أطفال أصغر القراية كانت تجربة مُرضية جدًا.",ant:"unsatisfying"},
boundary:{e:"🚧",pos:"n",ar:"حد / حدود",def:"a clear limit, for example on how long you use a device",ex:"Setting a screen-time boundary helped him sleep earlier.",exAr:"إنه حط حد لوقت الشاشة ساعده ينام بدري."},
addictive:{e:"🎰",pos:"adj",ar:"إدماني / بيخلي الواحد يدمنه",def:"making people want to keep doing it again and again",ex:"Some games are designed to be addictive.",exAr:"فيه ألعاب متصممة إنها تتدمن."},
withdraw:{e:"🚪",pos:"v",ar:"ينسحب / ينعزل",def:"to stop taking part and move away from other people or activities",ex:"After hours online, he began to withdraw from his friends.",exAr:"بعد ساعات أونلاين، بدأ ينعزل عن صحابه.",ant:"engage"},
"screen dependence":{e:"📲",pos:"n",ar:"الاعتماد على الشاشات",def:"needing screens so much that it is hard to stop using them",ex:"Screen dependence can reduce sleep and concentration.",exAr:"الاعتماد على الشاشات ممكن يقلل النوم والتركيز."},
absorbed:{e:"🎧",pos:"adj",ar:"مستغرق / مندمج",def:"giving all your attention to something",ex:"Ali was so absorbed in chess that he forgot lunch.",exAr:"علي كان مندمج في الشطرنج لدرجة إنه نسي الغدا."},
flow:{e:"🌊",pos:"n",ar:"حالة الاندماج الكامل",def:"a state of complete absorption in a challenging activity, when you lose track of time",ex:"While painting, she reaches a state of flow.",exAr:"وهي بترسم بتوصل لحالة اندماج كامل."},
rehearsal:{e:"🎭",pos:"n",ar:"بروفة",def:"a practice session before a public performance",ex:"The drama club has a rehearsal every Thursday.",exAr:"نادي المسرح عنده بروفة كل خميس."},
authentic:{e:"💯",pos:"adj",ar:"أصلي / حقيقي",def:"genuine and true to its original character or source",ex:"The restaurant serves authentic Nubian food.",exAr:"المطعم بيقدم أكل نوبي أصلي.",syn:"genuine",ant:"fake"},
"cognitive flexibility":{e:"🧩",pos:"n",ar:"المرونة الذهنية",def:"the ability to change your ideas and try different solutions",ex:"Drama games develop cognitive flexibility.",exAr:"ألعاب المسرح بتنمّي المرونة الذهنية."},
access:{e:"🔑",pos:"n",ar:"إمكانية الوصول / الحق في الاستخدام",def:"the opportunity or right to use something",ex:"Every student should have access to a safe playground.",exAr:"كل طالب المفروض يبقى عنده إمكانية يستخدم ملعب آمن."},
enjoyment:{e:"😄",pos:"n",ar:"استمتاع",def:"the pleasure you get from doing something",ex:"Enjoyment keeps teenagers active for longer than competition.",exAr:"الاستمتاع بيخلي المراهقين نشيطين مدة أطول من المنافسة."},
inactive:{e:"🪑",pos:"adj",ar:"خامل / غير نشيط",def:"not doing much physical activity",ex:"Inactive teenagers are more likely to feel tired.",exAr:"المراهقين الخاملين أكتر عرضة إنهم يحسوا بتعب.",ant:"active"},
psychological:{e:"🧠",pos:"adj",ar:"نفسي",def:"connected with the mind and feelings",ex:"Team sports have psychological benefits, such as confidence.",exAr:"الرياضات الجماعية ليها فوايد نفسية زي الثقة.",syn:"mental"},
"life skills":{e:"🛠️",pos:"n",ar:"مهارات حياتية",def:"practical abilities such as planning, cooperating and solving problems",ex:"Scouting teaches life skills like first aid and teamwork.",exAr:"الكشافة بتعلم مهارات حياتية زي الإسعافات الأولية والعمل الجماعي."},
participation:{e:"🙋",pos:"n",ar:"مشاركة",def:"the act of taking part in an activity",ex:"Free clubs increased students' participation in sport.",exAr:"النوادي المجانية زودت مشاركة الطلاب في الرياضة."},
competitive:{e:"🏆",pos:"adj",ar:"تنافسي",def:"involving people trying to win against each other",ex:"The final match was highly competitive.",exAr:"الماتش النهائي كان تنافسي جدًا."},
"wear on":{e:"⏳",pos:"phr v",ar:"يمر ببطء (الوقت)",def:"(of time) to pass slowly and gradually",ex:"As the morning wore on, the heat grew stronger.",exAr:"ومع مرور الصبح ببطء، الحر زاد."},
shimmer:{e:"✨",pos:"v",ar:"يلمع بلمعان متقطع",def:"to shine with a soft light that seems to move",ex:"The Nile shimmered in the sunset.",exAr:"النيل كان بيلمع وقت الغروب."},
"pedal stroke":{e:"🚴",pos:"n",ar:"ضغطة على البدّال",def:"a single push of a bicycle pedal",ex:"With each pedal stroke, the hill felt steeper.",exAr:"مع كل ضغطة على البدال، الطلعة كانت بتبان أصعب."},
exhausted:{e:"😩",pos:"adj",ar:"منهك تمامًا",def:"extremely tired",ex:"She reached the river exhausted but proud.",exAr:"وصلت النهر منهكة بس فخورة."}
};
const X={hobby:{e:"🎨",ar:"هواية",def:"an activity you do for pleasure in your free time",ex:"Her hobby is sketching buildings."},
orchestra:{e:"🎻",ar:"أوركسترا",def:"a large group of musicians who play together",ex:"Nour joined the school orchestra."},
sketch:{e:"✏️",ar:"اسكتش / رسم سريع",def:"a quick simple drawing",ex:"He sketches for an hour every evening."},
outdoor:{e:"🏞️",ar:"في الهواء الطلق",def:"happening outside, not in a building",ex:"Outdoor activities improve mood."},
diary:{e:"📔",ar:"يوميات",def:"a book in which you write about your experiences each day",ex:"She wrote a diary entry about the trip."},
reflection:{e:"💭",ar:"تأمّل / مراجعة للنفس",def:"careful thought about what you have done or learned",ex:"End your diary entry with a short reflection."},
breeze:{e:"🍃",ar:"نسمة",def:"a light, pleasant wind",ex:"A cool breeze moved across the water."},
facility:{e:"🏟️",ar:"منشأة",def:"a place or building provided for a particular activity",ex:"The new sports facility is free for students."}};
const VOCAB=[
{t:"Lesson 1 · Leisure Time",ar:"وقت الفراغ",keys:["fulfilling","boundary","addictive","withdraw","screen dependence"]},
{t:"Lesson 2 · Creative Arts as Leisure",ar:"الفنون الإبداعية",keys:["absorbed","flow","rehearsal","authentic","cognitive flexibility"]},
{t:"Lesson 3 · Sport and Physical Activity",ar:"الرياضة والنشاط البدني",keys:["access","enjoyment","inactive","psychological","life skills","participation","competitive"]},
{t:"Lesson 4 · Not Exactly a Relaxing Day",ar:"يوم مش مريح خالص",keys:["wear on","shimmer","pedal stroke","exhausted"]}
];
const READING=[
{id:"b4u2r1",kind:"read",title:"The One-Hour Rule",ar:"قاعدة الساعة الواحدة",g:"m",lines:[
["Karim used to play an online game every evening until two in the morning.","كريم كان متعود يلعب لعبة أونلاين كل ليلة لحد الساعة اتنين الصبح."],
["The game gave him rewards every few minutes, so stopping always felt impossible.","اللعبة كانت بتديله مكافآت كل كام دقيقة، فالتوقف كان دايمًا بيبان مستحيل."],
["Slowly, he began to withdraw from his family and skip football with his friends.","شوية بشوية، بدأ ينعزل عن أهله ويزوّغ من الكورة مع صحابه."],
["When his marks dropped, his older sister suggested a simple boundary: one hour a day.","لما درجاته نزلت، أخته الكبيرة اقترحت حد بسيط: ساعة واحدة في اليوم."],
["At first Karim hated the rule, but he agreed to try it for a month.","في الأول كريم كره القاعدة، بس وافق يجربها شهر."],
["To fill the free time, he started learning the guitar from online lessons.","علشان يملا وقت الفراغ، بدأ يتعلم جيتار من دروس أونلاين."],
["Learning a difficult chord was frustrating, yet playing a full song felt truly fulfilling.","إنه يتعلم كورد صعب كان محبط، بس إنه يعزف أغنية كاملة كان مُرضي جدًا."],
["After a month, he was sleeping seven hours and had played at a family wedding.","بعد شهر، بقى بينام سبع ساعات وعزف في فرح في العيلة."],
["Karim still plays his game, but now he controls it instead of letting it control him.","كريم لسه بيلعب لعبته، بس دلوقتي هو اللي بيتحكم فيها بدل ما هي تتحكم فيه."]],
qs:[{q:"Why did stopping the game feel impossible?",o:["It gave him rewards every few minutes.","It was very short.","His sister played with him.","It was free."],a:0},
{q:"What does 'withdraw' mean in the text?",o:["move away from people and activities","win a game","join a club","sleep early"],a:0},
{q:"The 'boundary' suggested by his sister was ____ .",o:["one hour of gaming a day","no gaming at all","gaming only at weekends","two hours before bed"],a:0},
{q:"Why was learning the guitar fulfilling?",o:["He achieved something meaningful after effort.","It was very easy.","It gave him game rewards.","His friends forced him."],a:0},
{q:"Which sentence is TRUE?",o:["Karim kept playing but in a controlled way.","Karim deleted the game.","Karim's sleep got worse.","Karim never played the guitar in public."],a:0},
{q:"The text mainly shows that ____ .",o:["boundaries and fulfilling hobbies can reduce screen dependence","games are always bad","guitars are expensive","sisters are strict"],a:0}],
open:[{q:"JRE: Was the one-hour rule a good idea for Karim? Give judgment, reasoning and evidence.",a:"Judgment: Yes. Reasoning: It reduced his screen dependence without removing gaming completely, so it was realistic. Evidence: After a month he was sleeping seven hours and had learned enough guitar to play at a family wedding."},
{q:"Explain the difference between an addictive activity and a fulfilling one, using details from the text.",a:"An addictive activity, like Karim's game, gives quick rewards that make you want to continue even when it harms you. A fulfilling activity, like learning the guitar, requires effort but leaves you satisfied and proud, as when he played a full song."}]},
{id:"b4u2r2",kind:"listen",title:"Finding Flow",ar:"إزاي توصل لحالة الاندماج",g:"f",lines:[
["Have you ever been so absorbed in an activity that hours felt like minutes?","عمرك اندمجت في نشاط لدرجة إن الساعات عدت كأنها دقايق؟"],
["Psychologists call this experience flow.","علماء النفس بيسموا التجربة دي «الفلو» أو الاندماج الكامل."],
["Flow usually happens when a task is challenging but not impossible.","الاندماج غالبًا بيحصل لما المهمة تكون فيها تحدي بس مش مستحيلة."],
["If it is too easy, we get bored; if it is too hard, we feel anxious.","لو سهلة أوي بنزهق؛ ولو صعبة أوي بنقلق."],
["Creative activities like drawing, music and drama are excellent ways to find flow.","الأنشطة الإبداعية زي الرسم والموسيقى والمسرح طرق ممتازة للوصول للاندماج."],
["They also build cognitive flexibility, because you keep trying new solutions.","وكمان بتبني المرونة الذهنية، لأنك بتفضل تجرب حلول جديدة."],
["However, comparing your work with others' can break your flow and your confidence.","لكن مقارنة شغلك بشغل غيرك ممكن تكسر اندماجك وثقتك."]],
qs:[{q:"Flow is an experience in which ____ .",o:["time seems to pass quickly because you are absorbed","you feel bored","you sleep","you compare yourself with others"],a:0},
{q:"When does flow usually happen?",o:["when a task is challenging but possible","when a task is very easy","when a task is impossible","when you are tired"],a:0},
{q:"If a task is too hard, we feel ____ .",o:["anxious","bored","sleepy","proud"],a:0},
{q:"Creative activities build cognitive flexibility because ____ .",o:["you keep trying new solutions","they are expensive","they are short","they need no effort"],a:0},
{q:"What can break flow?",o:["comparing your work with others'","practising regularly","rehearsals","music"],a:0}]},
{id:"b4u2r3",kind:"listen",title:"Why I Walk Instead",ar:"ليه بقيت أمشي بدل كده",g:"m",lines:[
["My name is Omar, and I used to be on the school football team.","اسمي عمر، وكنت في فريق كورة المدرسة."],
["The training was very competitive, and every mistake was criticised.","التمرين كان تنافسي جدًا، وكل غلطة كان عليها نقد."],
["Slowly, I lost my enjoyment and stopped going.","شوية بشوية فقدت استمتاعي وبطلت أروح."],
["Now I walk with my friends along the Corniche three evenings a week.","دلوقتي بتمشى مع صحابي على الكورنيش تلات ليالي في الأسبوع."],
["It is not a sport with medals, but I have not missed a single week in a year.","مش رياضة فيها ميداليات، بس ما فوتّش ولا أسبوع في سنة."],
["Research agrees with my experience: enjoyment predicts long-term participation better than competition.","والأبحاث بتتفق مع تجربتي: الاستمتاع بيتنبأ بالاستمرار على المدى الطويل أكتر من المنافسة."]],
qs:[{q:"Why did Omar stop playing football?",o:["He lost his enjoyment because training was too competitive.","He was injured.","The club closed.","He moved house."],a:0},
{q:"How often does Omar walk now?",o:["three evenings a week","every morning","once a month","only at weekends"],a:0},
{q:"What shows Omar's long-term participation?",o:["He has not missed a week in a year.","He won a medal.","He joined a gym.","He became a coach."],a:0},
{q:"According to research, what best predicts long-term participation?",o:["enjoyment","competition","medals","cost"],a:0},
{q:"Omar's walking is an example of ____ .",o:["an enjoyable physical leisure activity","a structural barrier","screen dependence","a rehearsal"],a:0}]},
{id:"b4u2r4",kind:"read",title:"Diary: The Longest Ride",ar:"يوميات: أطول مشوار بالعجلة",g:"f",lines:[
["Friday, 14 March — I had planned a relaxing ride to the river with my cousin Hady.","الجمعة ١٤ مارس — كنت مخططة لمشوار مريح بالعجلة للنهر مع ابن عمي هادي."],
["By the time we reached the first hill, the sun had already risen high and hot.","لحد ما وصلنا أول طلعة، كانت الشمس طلعت وعليت وبقت حامية."],
["As the morning wore on, every pedal stroke felt heavier than the one before.","ومع مرور الصبح، كل ضغطة على البدال كانت أتقل من اللي قبلها."],
["While we were climbing the steepest part, my water bottle fell and rolled away.","وإحنا طالعين أصعب حتة، إزازة الميه وقعت واتدحرجت بعيد."],
["I wanted to give up, but Hady encouraged me to rest for five minutes and continue.","كنت عاوزة أستسلم، بس هادي شجعني أرتاح خمس دقايق وأكمل."],
["When we finally arrived, the river was shimmering under the bright sky.","لما وصلنا أخيرًا، النهر كان بيلمع تحت السما المنورة."],
["I was exhausted, sunburnt and hungry, yet I felt prouder than ever.","كنت منهكة ومحروقة من الشمس وجعانة، ومع ذلك حسيت بفخر أكتر من أي وقت."],
["Today taught me that a difficult experience can still be meaningful.","النهارده علمني إن التجربة الصعبة ممكن برضه تبقى ليها معنى."],
["Next time, I will remember to start earlier and carry two bottles.","المرة الجاية هفتكر أبدأ بدري وأشيل إزازتين."]],
qs:[{q:"What had the writer planned?",o:["a relaxing ride to the river","a football match","a school trip","a swimming lesson"],a:0},
{q:"'As the morning wore on' means ____ .",o:["as the morning passed gradually","as the morning ended suddenly","as the sun disappeared","as it started raining"],a:0},
{q:"What happened while they were climbing?",o:["Her water bottle fell.","Her bike broke.","Hady fell.","It started raining."],a:0},
{q:"How did Hady help?",o:["He encouraged her to rest and continue.","He carried her bike.","He called a car.","He gave up too."],a:0},
{q:"Which feature of a diary entry appears in the last two sentences?",o:["personal reflection","a list of references","passive instructions","statistics"],a:0},
{q:"The writer learned that ____ .",o:["a difficult experience can be meaningful","cycling is boring","rivers are dangerous","rest is a waste of time"],a:0}],
open:[{q:"JRE: Can a difficult physical leisure experience still be meaningful? Use the diary as evidence.",a:"Judgment: Yes. Reasoning: Challenges build resilience and a sense of achievement. Evidence: The writer was exhausted and sunburnt, yet she felt prouder than ever and learned to plan better next time."},
{q:"Find two narrative tenses in the diary and explain why each is used.",a:"Past perfect: 'the sun had already risen' shows an action completed before another past action. Past continuous: 'While we were climbing' shows an action in progress when another action (the bottle fell) happened."}]}
];
const GRAMMAR=[
{id:"b4u2g1",title:"Gerunds & Infinitives",ar:"الفعل بـ ing والمصدر بـ to",video:"u2g1",blocks:[
{type:"intro",en:"Some verbs are followed by a *gerund (-ing)*, others by an *infinitive (to + verb)*. A few change their meaning.",ar:"فيه أفعال بييجي بعدها ing، وأفعال بييجي بعدها to + مصدر، وأفعال المعنى بيتغير حسب اللي بعدها."},
{type:"table",title:"Which form? · أنهي صيغة؟",head:["+ -ing","+ to + verb","object + to + verb"],rows:[["enjoy, avoid, mind, finish","decide, plan, hope, agree","allow, encourage, advise"],["practise, suggest, keep, risk","refuse, manage, afford, learn","ask, want, persuade, remind"],["can't stand, look forward to","would like, need, promise","teach, help (to)"]],neg:-1},
{type:"uses",title:"Meaning changes · المعنى بيتغير",ar:"",items:[["🧠","remember / forget + to","Remember to bring your violin. (لسه هتعمله)","مهمة مستقبلية"],["📼","remember / forget + -ing","I remember bringing it. (عملته فعلًا)","ذكرى ماضية"],["🛑","stop + -ing","Stop scrolling! (بطّل)","يبطّل الفعل"],["🚶","stop + to","He stopped to rest. (وقف علشان)","وقف علشان يعمل حاجة"]]},
{type:"tip",en:"After prepositions use *-ing*: *interested in painting, good at singing, instead of scrolling, look forward to meeting.*",ar:"بعد أي حرف جر (in / at / of / to في look forward to) لازم ing."},
{type:"list",title:"Exam favourites · الأشهر في الامتحان",items:["enjoy creating ✔ — enjoy to create ✘","decide to join ✔ — decide joining ✘","avoid allowing ✔ / allow students to set ✔","stop comparing (يبطّل يقارن)","try + -ing = جرّب · try + to = حاول"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"Students enjoy ____ art in their free time.",o:["creating","to create","create","created"],a:0},
{q:"Nour decided ____ the school orchestra.",o:["to join","joining","join","to joining"],a:0},
{q:"Lina remembered ____ her violin, so she put it in her bag before leaving.",o:["to bring","bringing","bring","brought"],a:0},
{q:"Teenagers should avoid ____ online activities to replace all offline experiences.",o:["allowing","to allow","allow","allowed"],a:0},
{q:"Students should remember ____ clear boundaries.",o:["to set","setting","set","sets"],a:0},
{q:"Teenagers may stop ____ their leisure choices with others.",o:["comparing","compares","compare","compared"],a:0},
{q:"The coach encouraged us ____ again after we lost.",o:["to try","trying","try","tried"],a:0},
{q:"I'm looking forward to ____ in the concert.",o:["performing","perform","performed","to performing"],a:0}]},
{type:"fill",title:"Complete with the correct form",ar:"كمّل بالصيغة الصح",items:[
{q:"Karim agreed ____ (try) the one-hour rule.",a:"to try"},
{q:"She is interested in ____ (write) short stories.",a:"writing"},
{q:"My parents allow me ____ (play) games at weekends.",a:"to play"},
{q:"Do you mind ____ (wait) for me after rehearsal?",a:"waiting"}]}]},
{id:"b4u2g2",title:"Narrative Tenses",ar:"أزمنة الحكي: الماضي البسيط والمستمر والتام",video:"u2g2",blocks:[
{type:"intro",en:"When we tell a story, we use the *past simple* for main events, the *past continuous* for background actions in progress, and the *past perfect* for actions that happened *before* another past action.",ar:"في الحكي: الماضي البسيط للأحداث الرئيسية، والماضي المستمر للخلفية أو فعل كان شغال، والماضي التام لفعل حصل قبل فعل تاني في الماضي."},
{type:"table",title:"Form · التكوين",head:["Tense","Form","Example"],rows:[["Past simple","V2","She reached the river."],["Past continuous","was / were + V-ing","While she was cycling, the heat grew."],["Past perfect","had + p.p.","The sun had risen before she left."]],neg:-1},
{type:"uses",title:"Key time words · كلمات مفتاحية",ar:"",items:[["⏱️","By the time + past simple","By the time she reached the river, the sun had risen.","ماضي تام في الجملة التانية"],["🔄","While + past continuous","While she was cycling, her bottle fell.","فعل شغال + فعل قطعه"],["✅","After + past perfect","After she had finished, she felt proud.","بعد ما خلص"],["⚡","When + past simple","When the bottle fell, she stopped.","حدث ورا حدث"]]},
{type:"tip",en:"*By the time* + past simple → the other clause is usually *past perfect*.",ar:"By the time + ماضي بسيط ← الجملة التانية ماضي تام غالبًا."},
{type:"list",title:"Common mistakes · أخطاء شائعة",items:["✘ While she cycled beside the Nile, … → ✔ While she was cycling …","✘ By the time Hady reached, the sun rose → ✔ the sun had risen","✘ After she finish → ✔ After she had finished / finished"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"By the time Hady reached the river, the sun ____ .",o:["had risen","rose","rises","has risen"],a:0},
{q:"While Mariam ____ beside the Nile, the heat grew stronger.",o:["was cycling","has cycled","had cycled","cycles"],a:0},
{q:"After Mariam ____ the trip, she felt a sense of achievement.",o:["had finished","has finished","was finishing","finishes"],a:0},
{q:"By the time Challenger showed the evidence, Malone ____ more willing to listen.",o:["had become","becomes","was becoming","has become"],a:0},
{q:"She almost stopped, but her friend ____ her to continue.",o:["encouraged","has encouraged","had been encouraged","encourages"],a:0},
{q:"We ____ dinner when the lights went out.",o:["were having","has","have had","are having"],a:0}]},
{type:"fill",title:"Complete with the correct tense",ar:"كمّل بالزمن الصح",items:[
{q:"Last Saturday, Mariam ____ (go) on a long cycling trip.",a:"went"},
{q:"By the time she reached the river, the sun ____ (rise).",a:"had risen"},
{q:"While she ____ (cycle), she began to feel exhausted.",a:"was cycling"},
{q:"When we arrived, the river ____ (shimmer) in the sun.",a:"was shimmering"}]}]}
];
const VSTUDY={fam:[["fulfil","fulfilling (adj) · fulfilment (n) · fulfilled (adj)"],["addict","addictive (adj) · addiction (n) · addicted (adj)"],["depend","dependence (n) · dependent (adj) · independent (adj)"],["rehearse","rehearsal (n)"],["enjoy","enjoyment (n) · enjoyable (adj)"],["act","active (adj) · inactive (adj) · activity (n)"],["participate","participation (n) · participant (n)"],["compete","competition (n) · competitive (adj) · competitor (n)"],["signify","significance (n) · significant (adj) · significantly (adv)"],["exhaust","exhausted (adj) · exhausting (adj) · exhaustion (n)"]],
preps:[["🎧","be absorbed in","She was absorbed in her painting."],["🙋","participate in / take part in","Encourage students to participate in sport."],["🚪","withdraw from","He withdrew from his friends."],["🔑","have access to","Not everyone has access to a gym."],["💪","benefit from","Teenagers benefit from outdoor activities."],["📈","have an effect on","Exercise has a significant effect on mood."]],
confuse:[["exhausted / exhausting","exhausted = الشخص تعبان · exhausting = الحاجة متعبة"],["remember to / remember -ing","to = مهمة لسه · ing = ذكرى عملتها"],["stop to / stop -ing","stop to rest = وقف علشان يرتاح · stop resting = بطّل يرتاح"],["competition / competitive","competition (n) مسابقة · competitive (adj) تنافسي"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"Regular exercise has a ____ effect on teenagers' mental health. (significance)",o:["significant","significance","significantly","signify"],a:0},
{q:"Schools should encourage every student to ____ in physical activity. (participation)",o:["participate","participation","participant","participating"],a:0},
{q:"The final match was highly ____ until the final whistle. (compete)",o:["competitive","competition","competitor","competitively"],a:0},
{q:"A school art club can be highly ____ . (fulfil)",o:["fulfilling","fulfilment","fulfil","fulfilled"],a:0},
{q:"Affordable facilities improve the ____ of physical activity. (accessible)",o:["accessibility","accessible","access","accessibly"],a:0},
{q:"The long ride was ____ ; I needed to sleep immediately.",o:["exhausting","exhausted","exhaust","exhaustion"],a:0}]}]};
const WRITING={
narrative:{title:"Diary Entry: A Difficult Leisure Day",ar:"يوميات: يوم أجازة صعب",type:"Diary entry · 120–150 words",plan:[["📅","Date + setting","When and where, what you planned","التاريخ والمكان والخطة"],["⏳","Events","Narrative tenses: past simple / continuous / perfect","الأحداث بأزمنة الحكي"],["😩","Feelings","Senses and emotions","المشاعر والحواس"],["💭","Reflection","What you learned / will do next time","اتعلمت إيه"]],
model:"Saturday, 8 November\nI had planned a calm fishing trip with my father, but the day turned into a real test. By the time we reached the lake, the wind had already become strong and cold. While we were setting up our rods, dark clouds were gathering over the water, and soon heavy rain began to fall. For two hours we caught nothing except colds! I wanted to go home, yet my father kept smiling and telling funny stories under our small umbrella. Just as we were packing up, my line suddenly pulled hard, and I landed the biggest fish of my life. I was soaked, tired and freezing, but I laughed all the way home. Today taught me that patience can turn a disappointing day into an unforgettable one. Next time, I will check the weather and bring a raincoat!"},
essay:{title:"Which Project Encourages Physical Activity?",ar:"مقال تحليلي: مشروع لتشجيع النشاط البدني",type:"Analytical essay · 150–180 words",plan:[["🎯","Introduction + thesis","Issue + your chosen project","المشكلة + المشروع اللي اخترته"],["🧱","Body 1","Why it works: access + enjoyment","ليه هينجح"],["⚖️","Body 2","Counter-argument + reply","الرأي المعارض والرد"],["🏁","Conclusion","Who is responsible","مين المسؤول"]],
model:"Many teenagers today are becoming less active because of screens and academic pressure. Among the possible projects, free after-school sports clubs would be the most effective way to encourage physical activity.\n\nFirstly, free clubs remove the most common access barrier: cost. Many students would happily play basketball or volleyball, but private clubs are too expensive or too far away. A club inside school is free, safe and easy to reach.\n\nSome people believe that a school fitness challenge would motivate students more because it creates competition. However, research suggests that enjoyment predicts long-term participation better than competition. Clubs that offer several fun activities are therefore more likely to keep students active for years.\n\nIn conclusion, free after-school clubs are the most realistic and inclusive choice. Their success depends on shared responsibility: the school must provide coaches and equipment, parents should encourage attendance, and students should commit to taking part regularly."},
english:{title:"Profile Analysis: Creative Habits",ar:"تحليل بروفايل: عادات إبداعية",type:"Analytical response · 80–100 words",plan:[["✅","Strengths","Two habits that help","عادتين كويسين"],["🧠","Explain","How each one helps","بيساعدوا إزاي"],["⚠️","Problem","One habit to change","عادة محتاجة تتغير"],["💡","Recommendation","A practical change","اقتراح عملي"]],
model:"Mariam has two strong creative habits. Firstly, she writes stories regularly, which develops her imagination and cognitive flexibility. Secondly, she attends drama rehearsals, where she practises working with others and performing with confidence. However, she often compares her work with her classmates' and gives up after mistakes. This habit breaks her flow and damages her self-belief. I would recommend that she keep a private notebook of drafts and compare her new work only with her own earlier work. In this way, she can measure her progress, accept mistakes as part of learning and enjoy creating again."},
orderParas:["Many teenagers are becoming less active; free after-school sports clubs would be the most effective solution.","Firstly, free clubs remove the most common access barrier, which is cost.","Some people prefer a fitness challenge; however, enjoyment predicts long-term participation better than competition.","In conclusion, free clubs are the most inclusive choice, but schools, parents and students must share responsibility."],
theory:[{q:"Which feature is most appropriate in a diary entry about a difficult leisure experience?",o:["a personal reflection on what the writer learned","a list of references","instructions in the passive","only statistics"],a:0},
{q:"In an analytical essay, the counter-argument should be ____ .",o:["acknowledged and answered","ignored","written in the title","repeated in every paragraph"],a:0},
{q:"Which word best introduces a reply to a counter-argument?",o:["However,","Firstly,","For instance,","Once upon a time,"],a:0},
{q:"A diary entry is usually written in ____ .",o:["the first person","the passive voice","a formal report style","bullet points"],a:0},
{q:"Which is the best conclusion sentence?",o:["Their success depends on shared responsibility between schools, parents and students.","I like sport.","Football is a game.","There are many clubs."],a:0}]};
const GAMES={pairs:[["🚧","boundary"],["🎭","rehearsal"],["🌊","flow"],["🔑","access"],["🏆","competitive"],["😩","exhausted"]],
spell:[["🌟","fulfilling"],["🚧","boundary"],["🎰","addictive"],["🚪","withdraw"],["🎧","absorbed"],["🎭","rehearsal"],["💯","authentic"],["🔑","access"],["😄","enjoyment"],["🪑","inactive"],["🙋","participation"],["🏆","competitive"],["✨","shimmer"],["😩","exhausted"]],
speed:[["Students enjoy creating art.",true],["Students enjoy to create art.",false],["Nour decided to join the orchestra.",true],["Nour decided joining the orchestra.",false],["Stop comparing yourself with others.",true],["Stop to compare yourself with others all day.",false],["By the time we arrived, the film had started.",true],["By the time we arrived, the film has started.",false],["While she was cycling, her bottle fell.",true],["While she cycling, her bottle fell.",false],["I look forward to meeting you.",true],["I look forward to meet you.",false]]};
const TEST={title:"Unit 2 Test",minutes:50,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"A clear limit on device use is a ____ .",o:["boundary","rehearsal","flow","comparison"],a:0},
{q:"Complete absorption in a meaningful activity is ____ .",o:["flow","withdrawal","screen dependence","access"],a:0},
{q:"A game that creates a strong need to keep playing may be ____ .",o:["addictive","authentic","mindful","fulfilling"],a:0},
{q:"The ability to adjust ideas and try new solutions is ____ .",o:["cognitive flexibility","screen dependence","withdrawal","competition"],a:0},
{q:"'Psychological' is closest in meaning to ____ .",o:["mental","physical","material","bodily"],a:0},
{q:"A single push of a bicycle pedal is a ____ .",o:["pedal stroke","rehearsal","boundary","breeze"],a:0},
{q:"Students enjoy ____ art in their free time.",o:["creating","to create","create","created"],a:0},
{q:"Lina remembered ____ her violin, so she packed it the night before.",o:["to bring","bringing","bring","brought"],a:0},
{q:"By the time we arrived, the rehearsal ____ .",o:["had started","has started","starts","was start"],a:0},
{q:"While Hady ____ up the hill, it started to rain.",o:["was cycling","has cycled","had cycled","cycles"],a:0}]},
{id:"s2",icon:"🔤",title:"Word formation",ar:"كوّن الكلمة الصح",qs:[
{q:"Schools should encourage every student to ____ in sport. (participation)",o:["participate","participant","participating","participated"],a:0},
{q:"The final was highly ____ . (compete)",o:["competitive","competition","competitor","competing"],a:0},
{q:"Regular activity has a ____ effect on health. (significance)",o:["significant","signify","significantly","signs"],a:0}]},
{id:"s3",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["Many teenagers say they have no time for hobbies, yet the average teenager spends more than four hours a day on screens. Experts do not suggest giving up technology completely. Instead, they recommend setting realistic boundaries and replacing some screen time with activities that are both challenging and enjoyable. Creative hobbies such as drawing or playing music can lead to a state called flow, in which people become so absorbed that they lose track of time. Physical activities, especially those done with friends, bring psychological benefits such as lower stress and greater confidence. However, access is not equal: some areas have no safe parks or affordable clubs. For this reason, experts believe that schools and local councils share responsibility for making healthy leisure possible."],qs:[
{q:"How much time does the average teenager spend on screens?",o:["more than four hours a day","one hour a day","ten minutes a day","the whole night"],a:0},
{q:"Experts recommend ____ .",o:["realistic boundaries","giving up technology completely","more screen time","only competitive sport"],a:0},
{q:"What is flow, according to the passage?",o:["a state of deep absorption","a type of sport","a screen rule","a club"],a:0},
{q:"Why is access not equal?",o:["Some areas have no safe parks or affordable clubs.","Some teenagers dislike sport.","Clubs are always free.","Parents forbid hobbies."],a:0},
{t:"open",q:"True or False? Justify: 'Experts believe teenagers alone are responsible for healthy leisure.'",a:"False. The passage says schools and local councils share responsibility for making healthy leisure possible.",m:1}]},
{id:"s4",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct translation: «الاستمتاع مؤشر مهم على الاستمرار في ممارسة الرياضة على المدى الطويل.»",o:["Enjoyment is an important predictor of long-term participation in sport.","Sport is enjoyable only for a long time.","Competition predicts enjoyment in sport.","People enjoy long sports matches."],a:0},
{t:"open",q:"Translate into Arabic: 'Creative hobbies can help teenagers lose track of time in a healthy way.'",a:"الهوايات الإبداعية يمكن أن تساعد المراهقين على الاندماج ونسيان الوقت بطريقة صحية.",m:1}]},
{id:"s5",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{t:"open",q:"Why does Challenger invite Malone back into the house after their fight?",a:"Because Malone admitted the fight was partly his fault and refused to press charges with the policeman, which made Challenger respect his honesty.",m:1},
{t:"open",q:"Why are the sketchbook, the damaged photograph and the wing bone more convincing together than separately?",a:"Each piece alone could be explained away, but together they support each other and form a consistent body of evidence that is much harder to dismiss.",m:1}]},
{id:"s6",icon:"⚖️",title:"JRE",ar:"حُكم – تبرير – دليل",qs:[
{t:"open",q:"JRE: Is enjoyment more important than competition for keeping teenagers physically active?",a:"Judgment: Yes, mostly. Reasoning: Teenagers continue activities they find pleasant, while constant pressure can make them quit. Evidence: For example, a student who leaves a competitive team may keep walking with friends every week for a year.",m:2}]},
{id:"s7",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a 150–180-word analytical essay: Your school plans to introduce ONE project to encourage physical activity (free clubs, activity breaks, a fitness challenge or safe cycling routes). Which should be chosen, and who should be responsible?",a:"Model plan: Thesis (choose one project) → Body 1: access + enjoyment → Body 2: counter-argument and reply → Conclusion: shared responsibility of school, parents and students.",m:4}]}]};
window.SCHOOL.bac2.units[2]={n:2,title:"Leisure Time",ar:"وقت الفراغ",icon:"🎨",
 intro:"وقت الشاشة والحدود الصحية، الفنون والاندماج الكامل، الرياضة والاستمتاع، ويوميات يوم صعب — مع الـ ing والـ to وأزمنة الحكي.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
