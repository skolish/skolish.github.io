/* Skolish · تانية بكالوريا · Term 1 · Unit 3 — original Skolish content */
(function(){
const W={
"site of memory":{e:"🏛️",pos:"n",ar:"مكان للذاكرة",def:"a historical place that keeps shared experiences and a group's identity alive",ex:"For many Egyptians, the Citadel is a site of memory.",exAr:"بالنسبة لمصريين كتير، القلعة مكان بيحفظ الذاكرة."},
massive:{e:"🗿",pos:"adj",ar:"ضخم جدًا",def:"extremely large and heavy",ex:"The massive columns of the hall made us feel tiny.",exAr:"الأعمدة الضخمة في القاعة خلتنا نحس إننا صغيرين أوي.",ant:"tiny"},
encode:{e:"💾",pos:"v",ar:"يشفّر / يحوّل لصيغة خاصة",def:"to change information into a special form so it can be stored or sent",ex:"The museum encoded thousands of old letters into digital files.",exAr:"المتحف حوّل آلاف الجوابات القديمة لملفات رقمية."},
inscription:{e:"🔠",pos:"n",ar:"نقش / كتابة منقوشة",def:"words cut into stone or metal",ex:"The inscription on the wall tells the story of a king's victory.",exAr:"النقش اللي على الحيطة بيحكي قصة انتصار ملك."},
accumulation:{e:"🏜️",pos:"n",ar:"تراكم",def:"the gradual increase of something over time",ex:"The accumulation of sand covered the temple for centuries.",exAr:"تراكم الرملة غطى المعبد لقرون."},
devotion:{e:"🤲",pos:"n",ar:"إخلاص / تفانٍ",def:"great love, loyalty or effort given to someone or something",ex:"The workers built the tomb with great devotion.",exAr:"العمال بنوا المقبرة بتفانٍ كبير."},
representation:{e:"🖼️",pos:"n",ar:"تمثيل / رمز",def:"something that shows or stands for something else",ex:"The statue is a powerful representation of royal strength.",exAr:"التمثال رمز قوي لقوة الملك."},
reign:{e:"👑",pos:"n",ar:"فترة حكم",def:"the period of time when a king or queen rules",ex:"The temple was expanded during the reigns of several pharaohs.",exAr:"المعبد اتوسع خلال فترات حكم كذا فرعون."},
curator:{e:"🧑‍🏫",pos:"n",ar:"أمين متحف",def:"a person who selects, organises and explains objects in a museum",ex:"The curator chose which statues to display in the main hall.",exAr:"أمين المتحف اختار أنهي تماثيل تتعرض في القاعة الرئيسية."},
chronological:{e:"📅",pos:"adj",ar:"مرتب زمنيًا",def:"arranged in the order in which events happened",ex:"The displays follow a chronological journey through history.",exAr:"المعروضات ماشية في رحلة مرتبة زمنيًا عبر التاريخ."},
multilingual:{e:"🌍",pos:"adj",ar:"متعدد اللغات",def:"available in or using several languages",ex:"Multilingual labels help visitors from all over the world.",exAr:"اللافتات متعددة اللغات بتساعد الزوار من كل حتة في العالم."},
artifact:{e:"🏺",pos:"n",ar:"قطعة أثرية",def:"an object made by people in the past, especially one of historical interest",ex:"The museum displays more than fifty thousand artifacts.",exAr:"المتحف بيعرض أكتر من خمسين ألف قطعة أثرية."},
dynasty:{e:"🏰",pos:"n",ar:"أسرة حاكمة",def:"a series of rulers from the same family",ex:"Each hall represents a different dynasty.",exAr:"كل قاعة بتمثل أسرة حاكمة مختلفة."},
conservation:{e:"🛡️",pos:"n",ar:"حفظ / صيانة",def:"the protection of valuable objects or nature from damage",ex:"Careful conservation keeps fragile papyrus safe.",exAr:"الحفظ الدقيق بيخلي البردي الهش في أمان."},
claim:{e:"📢",pos:"n",ar:"ادعاء",def:"a statement that something is true, often without proof",ex:"The viral post made a claim that nobody could prove.",exAr:"البوست المنتشر قال ادعاء محدش قدر يثبته."},
verify:{e:"✔️",pos:"v",ar:"يتحقق من",def:"to check that something is true or correct",ex:"Always verify the source before sharing historical content.",exAr:"دايمًا اتحقق من المصدر قبل ما تشير محتوى تاريخي."},
"media literacy":{e:"📰",pos:"n",ar:"الوعي الإعلامي",def:"the ability to question, check and understand information from the media",ex:"Media literacy helps users recognise misleading posts.",exAr:"الوعي الإعلامي بيساعد المستخدمين يعرفوا البوستات المضللة."},
prioritise:{e:"🔝",pos:"v",ar:"يعطي أولوية",def:"to treat something as more important than other things",ex:"Platforms often prioritise emotional content.",exAr:"المنصات غالبًا بتدي أولوية للمحتوى العاطفي."},
significant:{e:"❗",pos:"adj",ar:"مهم / ملحوظ",def:"important or great enough to be noticed",ex:"The discovery was a significant addition to our history.",exAr:"الاكتشاف كان إضافة مهمة لتاريخنا.",ant:"trivial"},
trivial:{e:"🪶",pos:"adj",ar:"تافه / غير مهم",def:"not serious or important",ex:"It was a trivial mistake that changed nothing.",exAr:"كانت غلطة تافهة ما غيرتش حاجة.",ant:"significant"},
fragile:{e:"🥚",pos:"adj",ar:"هش / سهل الكسر",def:"easily broken or damaged",ex:"The glass bottle was so fragile that staff carried it carefully.",exAr:"الإزازة كانت هشة لدرجة إن الموظفين شالوها بحرص."},
excavation:{e:"⛏️",pos:"n",ar:"تنقيب / حفر أثري",def:"the careful digging of the ground to find ancient objects",ex:"An excavation started after stones were found near the temple.",exAr:"بدأ تنقيب بعد ما لقوا حجارة جنب المعبد."},
documentation:{e:"🗂️",pos:"n",ar:"توثيق",def:"photos, maps, notes and records that prove what happened",ex:"Good documentation makes a discovery easier to study.",exAr:"التوثيق الكويس بيخلي الاكتشاف أسهل في الدراسة."},
submerged:{e:"🌊",pos:"adj",ar:"مغمور بالمية",def:"covered by water",ex:"Divers explored the submerged ruins near Alexandria.",exAr:"الغواصين استكشفوا الآثار المغمورة جنب إسكندرية."},
"selective framing":{e:"🔲",pos:"n",ar:"التأطير الانتقائي",def:"showing only some details in order to shape how people understand something",ex:"Showing only dramatic images is a kind of selective framing.",exAr:"إنك تعرض الصور الدرامية بس ده نوع من التأطير الانتقائي."},
"citizen journalism":{e:"🤳",pos:"n",ar:"صحافة المواطن",def:"news reported by ordinary people, not trained journalists",ex:"A live video by a visitor is an example of citizen journalism.",exAr:"فيديو لايف من زائر مثال على صحافة المواطن."}
};
const X={remarkable:{e:"🤩",ar:"لافت / مدهش",def:"unusual and impressive",ex:"The tomb contains remarkable wall paintings."},
"digital archive":{e:"💽",ar:"أرشيف رقمي",def:"a collection of records saved online for the future",ex:"The class created a digital archive of verified photos."},
hashtag:{e:"#️⃣",ar:"هاشتاج",def:"a word after # that groups posts about one topic",ex:"They added a clear hashtag to their posts."},
viral:{e:"🦠",ar:"منتشر بسرعة",def:"spreading very quickly online",ex:"The video went viral in a few hours."},
heritage:{e:"🏺",ar:"تراث",def:"the history and traditions of a country",ex:"Museums protect our national heritage."},
monument:{e:"🗽",ar:"أثر / نُصب",def:"an old building or structure of historical importance",ex:"Karnak is one of Egypt's greatest monuments."},
"hypostyle hall":{e:"🏛️",ar:"صالة الأعمدة",def:"a large hall whose roof rests on many columns",ex:"The hypostyle hall at Karnak has 134 columns."},
exhibition:{e:"🖼️",ar:"معرض",def:"a public show of objects or art",ex:"The new exhibition opened last week."}};
const VOCAB=[
{t:"Lesson 1 · Sites of Memory",ar:"أماكن الذاكرة",keys:["site of memory","massive","encode","inscription","accumulation","devotion","representation","reign"]},
{t:"Lesson 2 · The Museum as a Storyteller",ar:"المتحف حكّاء",keys:["curator","chronological","multilingual","artifact","dynasty","conservation"]},
{t:"Lesson 3 · The Viral Past",ar:"الماضي المنتشر أونلاين",keys:["claim","verify","media literacy","prioritise","significant","trivial"]},
{t:"Lesson 4 · Social Media and Historical Events",ar:"السوشيال ميديا والأحداث التاريخية",keys:["fragile","excavation","documentation","submerged","selective framing","citizen journalism"]}
];
const READING=[
{id:"b4u3r1",kind:"read",title:"A Forest of Stone",ar:"غابة من الحجر",g:"f",lines:[
["On the east bank of the Nile, in the heart of Luxor, stands the temple complex of Karnak.","على الضفة الشرقية للنيل، في قلب الأقصر، واقف مجمع معابد الكرنك."],
["It was not built in one lifetime; it grew over nearly two thousand years.","ما اتبناش في عمر واحد؛ ده كبر على مدار حوالي ألفين سنة."],
["During the reigns of many pharaohs, new halls, gates and obelisks were added.","خلال فترات حكم فراعنة كتير، اتضافت قاعات وبوابات ومسلات جديدة."],
["Its most famous space is the hypostyle hall, a forest of massive stone columns.","أشهر مكان فيه هو صالة الأعمدة، غابة من الأعمدة الحجرية الضخمة."],
["Inscriptions on the walls record battles, festivals and prayers.","النقوش على الحيطان بتسجل حروب ومهرجانات وصلوات."],
["Over the centuries, the accumulation of sand and mud buried parts of the temple.","على مر القرون، تراكم الرمل والطين دفن أجزاء من المعبد."],
["Today, archaeologists encode every inscription into digital files to protect it.","النهارده، علماء الآثار بيحولوا كل نقش لملفات رقمية علشان يحموه."],
["For Egyptians, Karnak is more than a tourist attraction; it is a site of memory.","بالنسبة للمصريين، الكرنك أكتر من مزار سياحي؛ ده مكان للذاكرة."],
["It reminds us of the devotion of the people who built it and of who we are today.","بيفكرنا بتفاني الناس اللي بنوه وبمين إحنا النهارده."]],
qs:[{q:"Where is Karnak?",o:["on the east bank of the Nile in Luxor","on the west bank in Aswan","in Alexandria","in Giza"],a:0},
{q:"How long did the temple take to grow?",o:["nearly two thousand years","twenty years","one lifetime","two hundred years"],a:0},
{q:"'Massive' is opposite in meaning to ____ .",o:["tiny","enormous","ancient","impressive"],a:0},
{q:"What buried parts of the temple?",o:["the accumulation of sand and mud","a flood","tourists","an earthquake"],a:0},
{q:"Why do archaeologists encode the inscriptions?",o:["to protect them","to sell them","to hide them","to change them"],a:0},
{q:"Karnak is described as a site of memory because it ____ .",o:["preserves shared identity","is very hot","is new","has a café"],a:0}],
open:[{q:"Find two prepositional phrases of time and two of place in the text.",a:"Time: during the reigns of many pharaohs / over the centuries / over nearly two thousand years. Place: on the east bank of the Nile / in the heart of Luxor / on the walls."},
{q:"JRE: Should historical sites be treated mainly as tourist attractions or as sites of memory?",a:"Judgment: Mainly as sites of memory, although tourism is important. Reasoning: Their real value lies in the identity and history they preserve; if we see them only as money-makers, we may damage them. Evidence: Karnak's inscriptions record battles, festivals and prayers that remind Egyptians of who they are."}]},
{id:"b4u3r2",kind:"listen",title:"A Day with a Curator",ar:"يوم مع أمينة متحف",g:"f",lines:[
["Good morning! I'm Dina, and I'm a curator at a large Egyptian museum.","صباح الخير! أنا دينا، وأمينة متحف في متحف مصري كبير."],
["My job is to choose which artifacts we display and how we tell their story.","شغلي إني أختار أنهي قطع أثرية نعرضها وإزاي نحكي حكايتها."],
["We arrange most halls in chronological order, from the earliest dynasty to the latest.","بنرتب معظم القاعات بترتيب زمني، من أقدم أسرة حاكمة لأحدثها."],
["Every object has multilingual labels, so visitors from any country can understand it.","كل قطعة ليها لافتات بلغات كتير، علشان الزوار من أي بلد يفهموها."],
["Fragile pieces, like papyrus, are kept in special cases with controlled light and temperature.","القطع الهشة، زي البردي، بتتحط في فتارين مخصوصة بإضاءة وحرارة متظبطة."],
["Conservation is the part of my job that visitors never see, but it's the most important.","الحفظ هو الجزء من شغلي اللي الزوار عمرهم ما بيشوفوه، بس هو الأهم."]],
qs:[{q:"What is Dina's job?",o:["a curator","a tour guide","a journalist","a pilot"],a:0},
{q:"Most halls are arranged in ____ order.",o:["chronological","alphabetical","random","colour"],a:0},
{q:"Why are labels multilingual?",o:["so visitors from any country can understand","to save money","to look modern","because of the law only"],a:0},
{q:"Fragile pieces are kept ____ .",o:["in special cases with controlled light and temperature","outside in the garden","in the café","in visitors' hands"],a:0},
{q:"Which part of her job does Dina consider most important?",o:["conservation","selling tickets","taking photos","cleaning floors"],a:0}]},
{id:"b4u3r3",kind:"listen",title:"Before You Share",ar:"قبل ما تعمل شير",g:"m",lines:[
["Yesterday a post claimed that a golden statue had been found under a school in Giza.","امبارح بوست ادّعى إن تمثال دهب اتلقى تحت مدرسة في الجيزة."],
["It was shared fifty thousand times in six hours.","اتعمله شير خمسين ألف مرة في ست ساعات."],
["But the photo was ten years old and came from another country.","بس الصورة كانت قديمة من عشر سنين ومن بلد تانية."],
["Platforms often prioritise emotional content, not accurate content.","المنصات غالبًا بتدي أولوية للمحتوى العاطفي، مش المحتوى الدقيق."],
["So, before you share, verify the source, check the date and compare with reliable websites.","فقبل ما تشير، اتحقق من المصدر، وشوف التاريخ، وقارن بمواقع موثوقة."],
["Popularity does not make a claim true.","الانتشار ما بيخليش الادعاء حقيقي."]],
qs:[{q:"What did the post claim?",o:["A golden statue had been found under a school.","A school had closed.","A museum had opened.","A pyramid had fallen."],a:0},
{q:"How many times was it shared in six hours?",o:["fifty thousand","five thousand","five hundred","fifty"],a:0},
{q:"What was wrong with the photo?",o:["It was old and from another country.","It was blurry.","It was a drawing.","It was taken at night."],a:0},
{q:"Platforms often prioritise ____ content.",o:["emotional","accurate","boring","historical"],a:0},
{q:"The speaker's main message is ____ .",o:["verify before you share","share quickly","never use the internet","statues are valuable"],a:0}]},
{id:"b4u3r4",kind:"read",title:"Live from the Dig",ar:"لايف من موقع الحفر",g:"m",lines:[
["Last spring, a student called Youssef was visiting a village near Saqqara when workers uncovered painted stones.","في الربيع اللي فات، طالب اسمه يوسف كان بيزور قرية جنب سقارة لما العمال كشفوا حجارة ملوّنة."],
["He immediately started a live video, which reached thousands of viewers within minutes.","على طول بدأ فيديو لايف، ووصل لآلاف المشاهدين في خلال دقايق."],
["This kind of real-time documentation by ordinary people is called citizen journalism.","النوع ده من التوثيق اللحظي من ناس عاديين اسمه صحافة المواطن."],
["Although his video spread excitement, it also caused problems.","رغم إن الفيديو نشر حماس، إلا إنه عمل مشاكل كمان."],
["Some viewers claimed that the stones were a royal tomb full of gold, which was not true.","بعض المشاهدين ادعوا إن الحجارة دي مقبرة ملكية مليانة دهب، وده ماكانش صحيح."],
["Experts later confirmed that they were part of a small workers' chapel.","الخبراء بعدها أكدوا إنها جزء من مصلّى صغير للعمال."],
["Despite the confusion, the discovery was still significant for historians.","رغم اللخبطة، الاكتشاف كان برضه مهم للمؤرخين."],
["Youssef's school then built a digital archive containing only verified photos and reports.","مدرسة يوسف بعدها عملت أرشيف رقمي فيه الصور والتقارير المتأكد منها بس."],
["The lesson was clear: speed spreads stories, but accuracy protects history.","الدرس كان واضح: السرعة بتنشر الحكايات، بس الدقة بتحمي التاريخ."]],
qs:[{q:"Where was Youssef when the stones were uncovered?",o:["in a village near Saqqara","in Luxor","in his school","in a museum"],a:0},
{q:"Youssef's live video is an example of ____ .",o:["citizen journalism","selective framing","conservation","excavation"],a:0},
{q:"What false claim did some viewers make?",o:["The stones were a royal tomb full of gold.","The stones were fake.","The workers were tourists.","The video was old."],a:0},
{q:"What were the stones really?",o:["part of a small workers' chapel","a royal tomb","a modern house","a statue"],a:0},
{q:"What did the school create?",o:["a digital archive of verified material","a new museum","a TV channel","a hashtag only"],a:0},
{q:"Which word in the text is a concession connector?",o:["Although","which","later","then"],a:0}],
open:[{q:"Give one benefit and one risk of Youssef's live video.",a:"Benefit: it shared an important discovery with thousands of people in real time. Risk: it spread before experts confirmed the facts, so false claims about a golden royal tomb appeared."},
{q:"JRE: Should speed or accuracy be the first priority when discoveries are shared online?",a:"Judgment: Accuracy should come first. Reasoning: Fast but unverified posts can spread false claims that are hard to correct. Evidence: Viewers wrongly believed Youssef's stones were a royal tomb until experts confirmed they were a workers' chapel."}]}
];
const GRAMMAR=[
{id:"b4u3g1",title:"Prepositional Phrases of Time & Place",ar:"عبارات حروف الجر للزمان والمكان",video:"u3g1",blocks:[
{type:"intro",en:"A *prepositional phrase* = preposition + noun phrase. It tells us *when* or *where* something happened and is very useful in descriptive and analytical writing about history.",ar:"العبارة دي = حرف جر + اسم. بتقول إمتى أو فين، ومهمة جدًا في الكتابة عن الأماكن التاريخية."},
{type:"table",title:"Time · الزمان",head:["Preposition","Use","Example"],rows:[["during","inside a period","during the reigns of several pharaohs"],["throughout","from start to end","throughout the New Kingdom"],["over","across a long time","over the centuries"],["by","not later than","by the 4th century BC"],["since / for","from a point / a length","since 1922 / for 3,000 years"],["in / on / at","year · day · time","in 1922 · on 4 November · at sunrise"]],neg:-1},
{type:"uses",title:"Place · المكان",ar:"",items:[["🏞️","on the west bank of","The tombs lie on the west bank of the Nile.","على الضفة"],["⛰️","at the foot of","The village sits at the foot of the hill.","عند سفح"],["⬇️","beneath / under","beneath the sand","تحت"],["🧭","in the heart of","in the heart of Cairo","في قلب"]]},
{type:"tip",en:"Use *during* + noun (*during the reign*), NOT *during* + clause. For a clause use *while*: *while the king ruled*.",ar:"during + اسم، أما while + جملة فيها فعل."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Karnak changed during (✔) / at / on / along (✘) the reigns of several pharaohs","Write a paragraph using THREE prepositional phrases of place and time","in the 19th century · at the end of · on the edge of · across the desert"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"Karnak Temple changed ____ the reigns of several pharaohs.",o:["during","at","on","along"],a:0},
{q:"The Valley of the Kings lies ____ the west bank of the Nile.",o:["on","in","at","since"],a:0},
{q:"The statue was found ____ three metres of sand.",o:["beneath","during","since","throughout"],a:0},
{q:"The temple was used ____ the whole Roman period.",o:["throughout","since","at","by"],a:0},
{q:"Tutankhamun's tomb was discovered ____ 1922.",o:["in","on","at","during"],a:0},
{q:"The museum is located ____ the heart of the city.",o:["in","on","during","by"],a:0}]},
{type:"fill",title:"Complete with a suitable preposition",ar:"كمّل بحرف الجر المناسب",items:[
{q:"The workers lived in a village ____ the foot of the cliffs.",a:"at"},
{q:"Sand accumulated ____ the centuries.",a:"over|during|throughout|for"},
{q:"The museum has been open ____ 2023.",a:"since"},
{q:"The festival took place ____ the flood season.",a:"during|in"}]}]},
{id:"b4u3g2",title:"Concession: although, despite, however…",ar:"أدوات التناقض / الاستدراك",video:"u3g2",blocks:[
{type:"intro",en:"We use *concession* to show contrast: one idea is true, *but* another surprising idea is also true. It is essential in *discursive* writing.",ar:"بنستخدم أدوات التناقض علشان نوري إن فكرتين بيعارضوا بعض، وده أساسي في المقال الجدلي."},
{type:"table",title:"What follows? · إيه اللي بييجي بعدها؟",head:["Connector","Followed by","Example"],rows:[["Although / Though / Even though","subject + verb","Although the museum is modern, it presents ancient history."],["Despite / In spite of","noun / V-ing","Despite its enormous size, visitors follow a clear journey."],["Despite the fact that","subject + verb","Despite the fact that it is large, it is easy to visit."],["However / Nevertheless","new sentence + comma","Some visitors prefer small museums. However, …"],["While / Whereas","clause (contrast)","While some prefer…, others …"]],neg:-1},
{type:"uses",title:"Transformations · التحويلات",ar:"",items:[["🔁","Although → Despite","Although it rained, we went. → Despite the rain, we went.","اسم بدل الجملة"],["🔁","Although → Despite + -ing","Although he was tired, … → Despite being tired, …","ing"],["🔁","but → However","It is old, but it is strong. → It is old. However, it is strong.","جملتين"],["🚫","No 'but' after although","Although it is old, (but) it is strong. ✘","ممنوع but"]]},
{type:"tip",en:"*Despite* is never followed by *of* or by a subject + verb: *despite of* ✘, *despite it is* ✘.",ar:"despite من غير of، ومن غير فاعل وفعل بعدها مباشرة."},
{type:"list",title:"Discursive phrases · عبارات المقال الجدلي",items:["On the one hand, … On the other hand, …","Some people argue that …; however, …","While it is true that …, …","Nevertheless, the evidence suggests …"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"____ the Grand Egyptian Museum is modern, it presents thousands of years of history.",o:["Although","Despite","However","In spite of"],a:0},
{q:"____ its enormous size, visitors can follow a clear journey.",o:["Despite","Although","However","But"],a:0},
{q:"One museum cannot tell every story. ____, the GEM presents a remarkable selection.",o:["However","Although","Despite","Even though"],a:0},
{q:"____ some visitors prefer smaller museums, large museums offer wider collections.",o:["Although","Despite","However","In spite"],a:0},
{q:"In spite ____ the crowds, we enjoyed the visit.",o:["of","for","that","from"],a:0},
{q:"Despite ____ tired, the guide answered every question.",o:["being","he was","be","to be"],a:0}]},
{type:"fill",title:"Rewrite using the word in brackets",ar:"أعد الكتابة بالكلمة اللي بين القوسين",items:[
{q:"It was raining, but the excavation continued. (Despite) → Despite ____, the excavation continued.",a:"the rain"},
{q:"The post was viral, but it was false. (Although) → ____ the post was viral, it was false.",a:"Although"},
{q:"The statue is old. It is in excellent condition. (However) → The statue is old. ____, it is in excellent condition.",a:"However"}]}]}
];
const VSTUDY={fam:[["accumulate","accumulation (n) · accumulative (adj)"],["inscribe","inscription (n)"],["devote","devotion (n) · devoted (adj)"],["represent","representation (n) · representative (n/adj)"],["conserve","conservation (n) · conservative (adj)"],["verify","verification (n) · verified (adj)"],["literate","literacy (n) · illiterate (adj)"],["consistent","consistency (n) · consistently (adv)"],["document","documentation (n) · documentary (n)"],["excavate","excavation (n)"],["accurate","accuracy (n) · accurately (adv) · inaccurate (adj)"]],
preps:[["🏛️","be famous for","Luxor is famous for its temples."],["🛡️","protect … from","Cases protect papyrus from light."],["🔍","be based on evidence","A claim should be based on evidence."],["📢","make a claim about","He made a claim about the tomb."],["🧭","be located in / on","The museum is located near the pyramids."],["📚","devote … to","She devoted her life to archaeology."]],
confuse:[["historic / historical","historic = مهم في التاريخ (a historic day) · historical = متعلق بالتاريخ (historical documents)"],["although / despite","although + جملة · despite + اسم / ing"],["significant / trivial","significant = مهم · trivial = تافه"],["excavation / conservation","excavation = حفر واكتشاف · conservation = حماية وحفظ"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"The continuous ____ of sand covered the ruins. (accumulate)",o:["accumulation","accumulate","accumulated","accumulative"],a:0},
{q:"The tomb was covered with detailed ____ . (inscribe)",o:["inscriptions","inscribe","inscribed","inscribing"],a:0},
{q:"Before sharing, students should ____ the source. (verification)",o:["verify","verified","verifying","verifies"],a:0},
{q:"Strong ____ helps users recognise misleading posts. (literate)",o:["literacy","literate","literally","literature"],a:0},
{q:"Reliable researchers work ____ . (consistency)",o:["consistently","consistent","consistency","consist"],a:0},
{q:"Showing absolute ____ to his family, Saad works day and night. (devoted)",o:["devotion","devoted","devote","devotedly"],a:0}]}]};
const WRITING={
narrative:{title:"A Site of Memory",ar:"فقرة تحليلية عن مكان تاريخي",type:"Analytical paragraph · 150–180 words",plan:[["📍","Where","Location with prepositional phrases","المكان بعبارات حروف الجر"],["⏳","When","History with phrases of time","التاريخ بعبارات الزمن"],["🧠","Significance","What memory it preserves","الذاكرة اللي بيحفظها"],["🔗","Today","Why it still matters","أهميته النهارده"]],
model:"Standing proudly on a rocky hill in the heart of Cairo, the Citadel of Salah El-Din is one of Egypt's most powerful sites of memory. It was built during the 12th century to protect the city from attacks, and throughout the following seven hundred years it served as the seat of government. Inside its walls, visitors can see the Mosque of Muhammad Ali, whose silver domes shine above the city at sunset. The Citadel preserves more than stones; it keeps alive the memory of rulers, soldiers and ordinary Cairenes who shaped Egypt's history. Each gate and tower represents a different period, from the age of Salah El-Din to the modern era. Today, the Citadel still matters because it connects young Egyptians with their past and reminds them that their identity was built over centuries. For this reason, it should be treated not only as a tourist attraction but also as a classroom of national memory that must be protected for future generations."},
essay:{title:"How Social Media Brings Egyptian Discoveries to the World",ar:"مقال جدلي: السوشيال ميديا والاكتشافات",type:"Discursive essay · 150–180 words",plan:[["🎯","Introduction","Topic + both sides","الموضوع والجانبين"],["👍","On the one hand","Benefits with examples","المميزات"],["👎","On the other hand","Risks with examples","المخاطر"],["⚖️","Conclusion","Balanced judgment","حكم متوازن"]],
model:"In the past, news of an archaeological discovery took weeks to reach the public. Today, a single post can carry it around the world in minutes. This raises an important question: is social media helping or harming our history?\n\nOn the one hand, social media has made Egyptian heritage more visible than ever. Official museum pages share high-quality photos, and live videos from excavations allow millions of people to feel part of the moment. As a result, interest in tourism and archaeology has grown, especially among young people.\n\nOn the other hand, speed often comes before accuracy. Emotional posts with dramatic headlines may spread false claims, and selective framing can give a misleading picture of a discovery. Although experts later correct these mistakes, the false versions are rarely forgotten.\n\nIn conclusion, social media is a powerful tool for sharing Egypt's discoveries with the world. However, its benefits depend on users who verify sources and value accuracy more than popularity."},
english:{title:"Evaluating a Viral Post",ar:"تقييم بوست منتشر",type:"Evaluation · 80–100 words",plan:[["📢","Claim","What the post says","الادعاء"],["🚩","Warning sign 1","Missing source / date","مفيش مصدر"],["🚩","Warning sign 2","Emotional pressure","ضغط عاطفي"],["✅","Action","What a literate user does","تتصرف إزاي"]],
model:"A viral post claims that a huge golden statue has been discovered beneath a village in Giza. Although the post has been shared thousands of times, it shows two clear warning signs. Firstly, it gives no source, date or expert name, so the claim cannot be verified. Secondly, it uses dramatic images and asks users to share immediately, which suggests that it depends on emotion rather than evidence. A media-literate user should not share the post. Instead, they should search for the story on reliable news sites or official museum pages and wait for experts to confirm the facts."},
orderParas:["Today, a single post can carry news of a discovery around the world in minutes, which raises an important question.","On the one hand, social media has made Egyptian heritage more visible than ever.","On the other hand, speed often comes before accuracy, and false claims may spread.","In conclusion, social media is a powerful tool, but only when users verify sources and value accuracy."],
theory:[{q:"Which expression is most suitable for introducing an opposite perspective?",o:["On the other hand,","In my opinion,","In conclusion,","For example,"],a:0},
{q:"A discursive essay should present ____ .",o:["both sides of an issue","only one opinion","a story","a list of instructions"],a:0},
{q:"Which sentence uses a prepositional phrase of time correctly?",o:["The temple changed during the reigns of several pharaohs.","The temple changed at the reigns of several pharaohs.","The temple changed on the reigns of several pharaohs.","The temple changed along the reigns of several pharaohs."],a:0},
{q:"Which is a warning sign of an unreliable post?",o:["It gives no source or date.","It names an expert.","It links to an official site.","It includes several perspectives."],a:0},
{q:"The conclusion of a discursive essay should give ____ .",o:["a balanced judgment","a completely new argument","a joke","only questions"],a:0}]};
const GAMES={pairs:[["🏺","artifact"],["🧑‍🏫","curator"],["📅","chronological"],["⛏️","excavation"],["🥚","fragile"],["✔️","verify"]],
spell:[["🗿","massive"],["🔠","inscription"],["👑","reign"],["🧑‍🏫","curator"],["🏺","artifact"],["🏰","dynasty"],["🛡️","conservation"],["📢","claim"],["✔️","verify"],["❗","significant"],["🪶","trivial"],["🥚","fragile"],["⛏️","excavation"],["🌊","submerged"]],
speed:[["Although it rained, we visited Karnak.",true],["Although it rained, but we visited Karnak.",false],["Despite the rain, we visited Karnak.",true],["Despite of the rain, we visited Karnak.",false],["Despite being tired, she continued.",true],["Despite she was tired, she continued.",false],["The temple changed during the reigns of many kings.",true],["The temple changed at the reigns of many kings.",false],["The tombs lie on the west bank of the Nile.",true],["The tombs lie in the west bank of the Nile.",false],["It is old. However, it is strong.",true],["It is old however it is strong but.",false]]};
const TEST={title:"Unit 3 Test",minutes:50,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"A place preserving shared identity is a ____ .",o:["site of memory","viral claim","digital archive","hashtag"],a:0},
{q:"A person who selects museum objects is a ____ .",o:["curator","journalist","visitor","representative"],a:0},
{q:"Labels in several languages are ____ .",o:["multilingual","colossal","selective","fragile"],a:0},
{q:"Safeguarding objects for the future is ____ .",o:["conservation","accumulation","framing","excavation"],a:0},
{q:"An object covered under water is ____ .",o:["submerged","fragile","remarkable","accurate"],a:0},
{q:"Showing only selected details to shape understanding is ____ .",o:["selective framing","citizen journalism","an archive","accuracy"],a:0},
{q:"Karnak changed ____ the reigns of several pharaohs.",o:["during","at","on","along"],a:0},
{q:"____ its large size, the museum guides visitors through a clear story.",o:["Despite","Although","But","However"],a:0},
{q:"____ some visitors prefer smaller museums, large museums offer wider collections.",o:["Although","Despite","But","However"],a:0},
{q:"The tombs were cut ____ the foot of the cliffs.",o:["at","on","during","since"],a:0}]},
{id:"s2",icon:"🔤",title:"Word formation",ar:"كوّن الكلمة الصح",qs:[
{q:"Historical reports should present evidence with ____ . (accurate)",o:["accuracy","accurately","accurate","inaccurate"],a:0},
{q:"Digital archives support the long-term ____ of fragile records. (conserve)",o:["conservation","conserve","conservative","conserved"],a:0},
{q:"The statues are a powerful ____ of the kingdom's wealth. (represent)",o:["representation","represent","representative","represented"],a:0}]},
{id:"s3",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["The Grand Egyptian Museum, located near the Giza pyramids, is one of the largest archaeological museums in the world. Although it is a modern building, its main purpose is to tell a very old story. Curators have arranged many galleries in chronological order, so visitors can trace the rise and fall of successive dynasties. Every artifact has multilingual labels, and interactive screens explain how objects were discovered and conserved. Behind the public halls, conservation laboratories work every day to protect fragile items such as textiles and papyrus. Some critics argue that one museum cannot represent the whole of Egypt's history; however, most visitors agree that the experience is educational, accessible and deeply moving."],qs:[
{q:"Where is the museum located?",o:["near the Giza pyramids","in Luxor","in Alexandria","in Aswan"],a:0},
{q:"Why are many galleries arranged chronologically?",o:["so visitors can trace successive dynasties","to save space","to confuse visitors","because objects are small"],a:0},
{q:"What happens in the conservation laboratories?",o:["Fragile items are protected.","Tickets are sold.","Films are shown.","Statues are made."],a:0},
{q:"Which word in the passage introduces a contrast?",o:["however","so","and","every"],a:0},
{t:"open",q:"True or False? Justify: 'Everyone agrees that one museum can represent all of Egypt's history.'",a:"False. Some critics argue that one museum cannot represent the whole of Egypt's history.",m:1}]},
{id:"s4",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct translation: 'Popularity does not make a historical claim trustworthy.'",o:["الانتشار لا يجعل الادعاء التاريخي جديرًا بالثقة.","الادعاءات التاريخية دائمًا منتشرة.","الثقة تجعل التاريخ مشهورًا.","التاريخ لا يحب الشهرة."],a:0},
{t:"open",q:"Translate into English: «يجب أن نتحقق من المصدر قبل مشاركة أي محتوى تاريخي.»",a:"We should verify the source before sharing any historical content.",m:1}]},
{id:"s5",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{t:"open",q:"Why does Professor Summerlee agree to test Challenger's claims in person?",a:"Because he is a sceptical scientist who wants proof that can be tested, so when Challenger challenges him, he accepts in order to examine the evidence with his own eyes.",m:1},
{t:"open",q:"Why does Challenger send a blank sheet of paper and then appear in Manaos himself?",a:"He had secretly decided to guide the expedition himself, because he believed no written directions could be as reliable as his own memory and he wanted to avoid arguments and curious followers.",m:1}]},
{id:"s6",icon:"⚖️",title:"JRE",ar:"حُكم – تبرير – دليل",qs:[
{t:"open",q:"JRE: Do museums preserve identity as well as objects?",a:"Judgment: Yes. Reasoning: Museums explain the stories behind objects and connect people with their shared past. Evidence: Chronological galleries let visitors trace successive dynasties and understand how Egyptian civilisation developed.",m:2}]},
{id:"s7",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a 150–180-word discursive essay discussing how social media is bringing Egyptian discoveries to the world.",a:"Model plan: Introduction (both sides) → On the one hand: visibility, live videos, interest in heritage → On the other hand: false claims, selective framing → Conclusion: balanced judgment + need to verify.",m:4}]}]};
window.SCHOOL.bac2.units[3]={n:3,title:"Echoes of the Past",ar:"أصداء الماضي",icon:"🏛️",
 intro:"أماكن الذاكرة، المتحف كحكّاء، الماضي المنتشر أونلاين، والسوشيال ميديا والاكتشافات — مع عبارات الزمان والمكان وأدوات التناقض والمقال الجدلي.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
