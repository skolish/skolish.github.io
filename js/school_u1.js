/* Lingo Planet School · Secondary 1 · Unit 1 — all texts and questions are original Lingo Planet content */
window.SCHOOL=window.SCHOOL||{};
(function(){
const W={
civilization:{e:"🏛️",pos:"n",ar:"حضارة",def:"a large society with its own culture, writing, laws and great achievements",ex:"The ancient Egyptians created a great civilization on the banks of the Nile.",exAr:"المصريون القدماء صنعوا حضارة عظيمة على ضفاف النيل."},
ancestor:{e:"👴",pos:"n",ar:"جَدّ / سَلَف",def:"a family member who lived many years before you were born",ex:"My ancestors were farmers who lived near the Nile.",exAr:"أجدادي كانوا فلاحين عايشين جنب النيل.",ant:"descendant"},
hieroglyphs:{e:"📜",pos:"n",ar:"الكتابة الهيروغليفية",def:"the old Egyptian way of writing with small pictures and signs",ex:"Students tried to read the hieroglyphs on the temple wall.",exAr:"الطلبة حاولوا يقروا الهيروغليفي اللي على حيطة المعبد."},
merchant:{e:"🧔",pos:"n",ar:"تاجر",def:"someone whose job is buying and selling goods, often in large amounts",ex:"The merchant sold cotton and spices in the old market.",exAr:"التاجر باع قطن وتوابل في السوق القديم."},
crossroads:{e:"🚦",pos:"n",ar:"ملتقى طرق",def:"a point where roads cross; also a place where people, goods and ideas meet",ex:"Because of its location, Egypt has always been a crossroads between continents.",exAr:"بسبب موقعها، مصر طول عمرها ملتقى طرق بين القارات.",syn:"junction, intersection"},
trade:{e:"⚖️",pos:"n / v",ar:"تجارة / يتاجر",def:"buying and selling things, especially between countries",ex:"Trade between Egypt and other countries grew quickly.",exAr:"التجارة بين مصر والدول التانية زادت بسرعة."},
neighborhood:{e:"🏘️",pos:"n",ar:"حي سكني",def:"a part of a town where people live and know each other",ex:"A new library opened in our neighborhood last month.",exAr:"مكتبة جديدة اتفتحت في حيّنا الشهر اللي فات.",syn:"district, area"},
monument:{e:"🗿",pos:"n",ar:"أثر / نُصب",def:"an old building or statue that is kept because it is important in history",ex:"Abu Simbel is one of the most famous monuments in Egypt.",exAr:"أبو سمبل من أشهر الآثار في مصر.",syn:"statue, memorial"},
determination:{e:"💪",pos:"n",ar:"عزم / إصرار",def:"the quality of continuing to try hard until you reach your goal",ex:"With great determination, Nour practised every day and won the race.",exAr:"بإصرار كبير، نور اتمرنت كل يوم وكسبت السباق.",ant:"hesitation, indecision"},
sacrifice:{e:"🤲",pos:"n / v",ar:"تضحية / يضحّي",def:"giving up something you love or need to help someone or something more important",ex:"Soldiers make great sacrifices to protect their country.",exAr:"الجنود بيقدموا تضحيات كبيرة علشان يحموا بلدهم."},
citizen:{e:"🧑‍🤝‍🧑",pos:"n",ar:"مواطن",def:"a person who belongs to a country, with rights and duties there",ex:"A good citizen keeps the streets clean.",exAr:"المواطن الصالح بيحافظ على نضافة الشوارع."},
heritage:{e:"🏺",pos:"n",ar:"تراث",def:"the buildings, customs and values that a country keeps from its past",ex:"Old songs and traditional crafts are part of our heritage.",exAr:"الأغاني القديمة والحرف التقليدية جزء من تراثنا.",syn:"legacy, inheritance"},
economy:{e:"📈",pos:"n",ar:"اقتصاد",def:"the way a country makes and uses money, goods and services",ex:"Tourism is very important for Egypt's economy.",exAr:"السياحة مهمة جدًا لاقتصاد مصر."},
preserve:{e:"🛡️",pos:"v",ar:"يحافظ على / يصون",def:"to keep something in good condition so it is not lost or damaged",ex:"Special rooms preserve the old papers from heat and light.",exAr:"أوض مخصوصة بتحافظ على الورق القديم من الحرارة والنور.",syn:"protect, conserve",ant:"destroy, damage"},
restore:{e:"🛠️",pos:"v",ar:"يرمّم",def:"to repair something old so that it looks and works as it did in the past",ex:"Experts spent two years restoring the old palace.",exAr:"الخبراء قضوا سنتين بيرمموا القصر القديم.",syn:"repair, renovate",ant:"ruin, damage"},
identity:{e:"🪪",pos:"n",ar:"هوية",def:"the things that make a person or a nation different and special",ex:"Our language and history are an important part of our identity.",exAr:"لغتنا وتاريخنا جزء مهم من هويتنا.",syn:"character, individuality"},
pride:{e:"🦁",pos:"n",ar:"فخر / اعتزاز",def:"a happy feeling you have because you or people close to you did something good",ex:"The fans cheered with pride when the national team won.",exAr:"الجمهور هتف بفخر لما المنتخب كسب.",syn:"dignity, satisfaction",ant:"shame, humility"},
proud:{e:"😊",pos:"adj",ar:"فخور",def:"feeling happy about something good that you or others have done",ex:"My parents were proud of my high marks.",exAr:"أهلي كانوا فخورين بدرجاتي العالية."},
awareness:{e:"💡",pos:"n",ar:"وعي",def:"knowing about something and understanding why it matters",ex:"The school started a campaign to raise awareness about saving water.",exAr:"المدرسة بدأت حملة لزيادة الوعي بتوفير المية.",syn:"knowledge, understanding",ant:"ignorance"},
archaeologist:{e:"⛏️",pos:"n",ar:"عالم آثار",def:"a scientist who digs in the ground to find and study very old things",ex:"The archaeologist found an ancient tomb near Saqqara.",exAr:"عالم الآثار لقى مقبرة قديمة جنب سقارة."},
ancient:{e:"⏳",pos:"adj",ar:"قديم / أثري",def:"belonging to a time thousands of years ago",ex:"We visited an ancient temple in Edfu.",exAr:"زرنا معبد أثري في إدفو.",ant:"modern"},
generation:{e:"👨‍👩‍👧‍👦",pos:"n",ar:"جيل",def:"all the people who were born at about the same time",ex:"Each generation learns something new from the one before it.",exAr:"كل جيل بيتعلم حاجة جديدة من الجيل اللي قبله."},
progress:{e:"🚀",pos:"n / v",ar:"تقدّم / يتقدم",def:"movement towards a better or more developed situation",ex:"Hana made great progress in her English this term.",exAr:"هنا اتقدمت جدًا في الإنجليزي الترم ده."},
survive:{e:"🌱",pos:"v",ar:"ينجو / يعيش",def:"to stay alive or continue to exist in a difficult situation",ex:"Desert plants can survive with very little water.",exAr:"نباتات الصحرا تقدر تعيش بمية قليلة جدًا."},
communicate:{e:"💬",pos:"v",ar:"يتواصل",def:"to share ideas, news or feelings with other people",ex:"Today we communicate with friends abroad in seconds.",exAr:"النهارده بنتواصل مع صحابنا برّه في ثواني."},
valuable:{e:"💎",pos:"adj",ar:"قيّم / ثمين",def:"worth a lot of money, or very useful and important",ex:"The museum keeps the most valuable jewels in a safe room.",exAr:"المتحف بيحتفظ بأغلى المجوهرات في أوضة آمنة.",ant:"worthless"},
contribute:{e:"🤝",pos:"v",ar:"يساهم",def:"to give help, money or ideas so that something succeeds",ex:"Every student can contribute to keeping the school clean.",exAr:"كل طالب يقدر يساهم في نضافة المدرسة."},
inspire:{e:"✨",pos:"v",ar:"يُلهم",def:"to give someone the wish and energy to do something great",ex:"Dr. Magdi Yacoub's story inspires many young doctors.",exAr:"قصة د. مجدي يعقوب بتلهم دكاترة شباب كتير.",syn:"motivate, encourage",ant:"discourage"},
achievement:{e:"🏆",pos:"n",ar:"إنجاز",def:"something great that you do after working hard",ex:"Building the pyramids was an amazing achievement.",exAr:"بناء الأهرامات كان إنجاز مذهل."},
magnificent:{e:"🌟",pos:"adj",ar:"رائع / عظيم",def:"very big, beautiful and impressive",ex:"The view of the Nile at sunset was magnificent.",exAr:"منظر النيل وقت الغروب كان رائع.",syn:"impressive, splendid"},
mighty:{e:"🗻",pos:"adj",ar:"عظيم / جبّار",def:"very large, strong and powerful",ex:"The mighty Nile has given life to Egypt for thousands of years.",exAr:"النيل العظيم بيدي الحياة لمصر من آلاف السنين."},
legacy:{e:"🎁",pos:"n",ar:"إرث",def:"something that people leave for those who come after them",ex:"Great scientists leave a legacy of knowledge.",exAr:"العلماء العظماء بيسيبوا إرث من المعرفة.",syn:"heritage, inheritance"},
admire:{e:"😍",pos:"v",ar:"يُعجب بـ",def:"to like and respect someone or something very much",ex:"I admire my grandfather's patience and wisdom.",exAr:"أنا معجب بصبر جدي وحكمته."},
inherit:{e:"🗝️",pos:"v",ar:"يرث",def:"to get something from people who lived before you",ex:"She inherited her love of art from her grandmother.",exAr:"ورثت حب الفن من جدتها."},
introduction:{e:"🚪",pos:"n",ar:"المقدمة",def:"the opening paragraph of an essay that tells the reader what it is about",ex:"Her introduction began with a surprising question.",exAr:"مقدمتها بدأت بسؤال مفاجئ."},
hook:{e:"🪝",pos:"n",ar:"جملة جذب الانتباه",def:"the first sentence of an essay that makes the reader want to read more",ex:"A good hook can be a question, a fact or a short story.",exAr:"جملة الجذب الكويسة ممكن تكون سؤال أو حقيقة أو قصة قصيرة."},
"thesis statement":{e:"🎯",pos:"n",ar:"الفكرة الرئيسية للمقال",def:"one clear sentence in the introduction that gives the main idea of the whole essay",ex:"Your thesis statement tells the reader what you will prove.",exAr:"الفكرة الرئيسية بتقول للقارئ إنت هتثبت إيه."},
"body paragraph":{e:"🧱",pos:"n",ar:"فقرة العرض",def:"a middle paragraph that explains one point with details and examples",ex:"Each body paragraph should discuss only one idea.",exAr:"كل فقرة عرض لازم تناقش فكرة واحدة بس."},
"topic sentence":{e:"📌",pos:"n",ar:"الجملة الرئيسية للفقرة",def:"the sentence, usually first, that tells the main idea of a paragraph",ex:"Start every paragraph with a clear topic sentence.",exAr:"ابدأ كل فقرة بجملة رئيسية واضحة."},
conclusion:{e:"🏁",pos:"n",ar:"الخاتمة",def:"the last paragraph of an essay that sums up the ideas and ends with a final thought",ex:"In the conclusion, repeat your main idea in new words.",exAr:"في الخاتمة، كرر فكرتك الرئيسية بكلام جديد."}
};
const X={
temple:{e:"🛕",ar:"معبد",def:"a building where people in the past went to pray",ex:"Karnak Temple is full of huge columns."},
papyrus:{e:"📃",ar:"ورق البردي",def:"a tall water plant that the ancient Egyptians made paper from",ex:"The doctor wrote his notes on papyrus."},
spices:{e:"🌶️",ar:"توابل",def:"dried seeds or powders that give food a strong flavour",ex:"Cumin and pepper are popular spices in Egypt."},
grain:{e:"🌾",ar:"حبوب",def:"seeds of plants such as wheat and rice that we eat",ex:"Farmers stored grain for the winter."},
exchange:{e:"🔄",ar:"يتبادل",def:"to give something and get something else in return",ex:"Students exchanged ideas about the project."},
pollution:{e:"🏭",ar:"تلوث",def:"dirt and harmful materials in the air, water or land",ex:"Air pollution can damage old stone buildings."},
traffic:{e:"🚗",ar:"زحمة / حركة المرور",def:"all the cars and buses moving on the roads",ex:"The traffic was heavy on the way to school."},
flood:{e:"🌊",ar:"فيضان",def:"a lot of water that covers land that is usually dry",ex:"In the past, the Nile flood came every summer."},
historian:{e:"📚",ar:"مؤرخ",def:"an expert who studies and writes about the past",ex:"The historian explained how the pyramids were built."},
wisdom:{e:"🦉",ar:"حكمة",def:"the ability to make good decisions because of knowledge and experience",ex:"My grandmother's advice is full of wisdom."},
vision:{e:"👓",ar:"البصر / رؤية",def:"the ability to see; also a clear plan for the future",ex:"Carrots are said to be good for your vision."},
courage:{e:"🦸",ar:"شجاعة",def:"the ability to face danger or difficulty without fear",ex:"It takes courage to say sorry."},
challenge:{e:"🧗",ar:"تحدٍّ / يتحدى",def:"something difficult that tests your skill; to compete against someone",ex:"Learning a new language is a fun challenge."},
duty:{e:"✅",ar:"واجب",def:"something you must do because it is right",ex:"Voting is a duty of every citizen."},
architect:{e:"📐",ar:"مهندس معماري",def:"a person who designs buildings",ex:"The architect drew a plan for the new school."},
descendant:{e:"👶",ar:"من الأحفاد / سليل",def:"a person from a family that lived long before",ex:"They are descendants of a famous poet."},
"tourist attraction":{e:"📸",ar:"معلم جذب سياحي",def:"a place that many visitors want to see",ex:"The Citadel is a popular tourist attraction."},
privilege:{e:"🎖️",ar:"شرف / امتياز",def:"a special honour or advantage",ex:"It was a privilege to meet the famous writer."},
deserve:{e:"🥇",ar:"يستحق",def:"to earn something because of what you have done",ex:"You worked hard, so you deserve the prize."},
observe:{e:"🔭",ar:"يلاحظ / يراقب",def:"to watch something carefully to learn about it",ex:"Scientists observe the stars at night."}
};
const VOCAB=[
 {t:"Lesson 1",ar:"الدرس الأول",keys:["civilization","ancestor","hieroglyphs","merchant","crossroads","trade","neighborhood","monument","determination","sacrifice","citizen","heritage","economy"]},
 {t:"Lesson 2",ar:"الدرس التاني",keys:["preserve","restore","identity","pride","proud","awareness","archaeologist","ancient","generation"]},
 {t:"Lesson 3",ar:"الدرس التالت",keys:["progress","survive","communicate","valuable","contribute"]},
 {t:"Lesson 4",ar:"الدرس الرابع",keys:["inspire","achievement","magnificent","mighty","legacy","admire","inherit"]},
 {t:"Lesson 5",ar:"الدرس الخامس",keys:["introduction","hook","thesis statement","body paragraph","topic sentence","conclusion"]}];

/* ---------- reading & listening (original texts) ---------- */
const READING=[
{id:'r1',kind:'read',title:"Proud to Be Egyptian",ar:"فخور إني مصري",g:'f',lines:[
["Few countries in the world can tell a story as long and as rich as Egypt's.","دول قليلة في العالم تقدر تحكي قصة طويلة وغنية زي قصة مصر."],
["More than five thousand years ago, our ancestors built a civilization on the banks of the Nile.","من أكتر من خمس آلاف سنة، أجدادنا بنوا حضارة على ضفاف النيل."],
["They invented a way of writing called hieroglyphs and carved it on temples and tombs, so we can still read their history today.","اخترعوا طريقة كتابة اسمها الهيروغليفية ونقشوها على المعابد والمقابر، علشان نقدر نقرا تاريخهم لحد النهارده."],
["They also studied the stars, measured the land and treated the sick, and their knowledge travelled to many other nations.","وكمان درسوا النجوم وقاسوا الأرض وعالجوا المرضى، ومعرفتهم سافرت لأمم كتير تانية."],
["Egypt's location made it a crossroads between Africa, Asia and Europe.","موقع مصر خلّاها ملتقى طرق بين أفريقيا وآسيا وأوروبا."],
["Merchants sailed up and down the Nile and crossed the desert with camels, buying and selling grain, cloth and spices.","التجار كانوا بيبحروا في النيل رايح جاي ويعدّوا الصحرا بالجمال، ويشتروا ويبيعوا حبوب وقماش وتوابل."],
["This trade made the country rich and brought people with new ideas to its cities.","التجارة دي خلّت البلد غنية وجابت لمدنها ناس بأفكار جديدة."],
["Today, the story continues.","والنهارده، القصة مستمرة."],
["Modern bridges, roads and new neighborhoods are rising all over the country, and they show our determination to build a better future.","كباري وطرق وأحياء جديدة حديثة بتطلع في كل حتة في البلد، وبتوضح عزمنا على بناء مستقبل أحسن."],
["At the same time, huge projects like the Grand Egyptian Museum protect the monuments of the past.","وفي نفس الوقت، مشروعات ضخمة زي المتحف المصري الكبير بتحمي آثار الماضي."],
["Our pride does not come only from beautiful buildings.","وفخرنا مش جاي بس من المباني الحلوة."],
["It comes from remembering the sacrifices of the people who worked and fought for this land.","هو جاي من إننا بنفتكر تضحيات الناس اللي اشتغلوا وحاربوا علشان الأرض دي."],
["Because of them, every citizen today has a duty: to protect our heritage, to work hard for our economy and to show the world the true face of Egypt.","وبسببهم، كل مواطن النهارده عليه واجب: إنه يحمي تراثنا، ويشتغل بجد لاقتصادنا، ويوري العالم الوش الحقيقي لمصر."]],
 qs:[
 {q:"What is the main idea of the passage?",o:["Egypt is rich only because of trade.","Egypt's long history and modern progress make Egyptians proud.","Ancient Egyptians were better than modern Egyptians.","Tourists should visit the Grand Egyptian Museum."],a:1},
 {q:"Why can we still read about ancient Egyptian history today?",o:["Because merchants wrote books about it.","Because they carved hieroglyphs on temples and tombs.","Because other nations kept their papers.","Because the Nile protected their houses."],a:1},
 {q:"According to the passage, Egypt became a crossroads because of its .............. .",o:["weather","location","museums","army"],a:1},
 {q:"The word \"it\" in \"made it a crossroads\" refers to .............. .",o:["Egypt","the Nile","the desert","Africa"],a:0},
 {q:"Which sentence is an OPINION, not a fact?",o:["Merchants crossed the desert with camels.","Egypt's location is between Africa, Asia and Europe.","Few countries can tell a story as rich as Egypt's.","The Grand Egyptian Museum protects monuments."],a:2},
 {q:"In the passage, \"determination\" is closest in meaning to .............. .",o:["strong will","great fear","lack of interest","old tradition"],a:0},
 {q:"What duty does every citizen have, according to the writer?",o:["To travel to other countries.","To protect heritage, work hard and show Egypt's true face.","To build new museums alone.","To become a merchant."],a:1}],
 open:[{q:"Why does the writer say that pride does not come only from beautiful buildings?",model:"Because it also comes from remembering the sacrifices of the people who worked and fought for Egypt.",keys:["sacrifice"]},
  {q:"Define \"crossroads\" in your own words.",model:"A crossroads is a place where roads meet, or where people and ideas from different places come together.",keys:["meet|together"]}]},
{id:'r2',kind:'listen',title:"Heritage Is Who We Are",ar:"التراث هو إحنا",g:'f',lines:[
["Hello, everyone. I'm Dr. Salma Fathy, and I have been an archaeologist for fifteen years.","أهلًا بيكم. أنا الدكتورة سلمى فتحي، وبقالي خمستاشر سنة عالمة آثار."],
["Students often ask me: why do we spend so much money on old stones?","الطلبة كتير بيسألوني: ليه بنصرف فلوس كتير على حجارة قديمة؟"],
["My answer is that these stones are not just old; they are our memory.","وإجابتي إن الحجارة دي مش قديمة وبس؛ دي ذاكرتنا."],
["Without our heritage, we would lose an important part of our national identity.","من غير تراثنا، هنخسر جزء مهم من هويتنا الوطنية."],
["In my work, the biggest danger I see is not time or weather.","في شغلي، أكبر خطر بشوفه مش الزمن ولا الجو."],
["It is the lack of awareness, especially among teenagers.","هو قلة الوعي، خصوصًا عند المراهقين."],
["Some young people write their names on ancient walls without thinking.","بعض الشباب بيكتبوا أساميهم على حيطان أثرية من غير تفكير."],
["So, every summer I take groups of students to Luxor and Aswan.","علشان كده، كل صيف باخد مجموعات من الطلبة للأقصر وأسوان."],
["When they see a temple with their own eyes, they start to feel real pride.","لما بيشوفوا المعبد بعينيهم، بيبدأوا يحسوا بفخر حقيقي."],
["Last year, we helped a team that was restoring a small chapel near Edfu.","السنة اللي فاتت، ساعدنا فريق كان بيرمم معبد صغير جنب إدفو."],
["The students were amazed when the old colours appeared again.","الطلبة اتبهروا لما الألوان القديمة ظهرت تاني."],
["Restoring a monument is like giving a voice back to our ancestors.","ترميم الأثر عامل زي إننا بنرجّع الصوت لأجدادنا."],
["Let's preserve it for the next generation.","يلا نحافظ عليه للجيل الجاي."]],
 qs:[
 {q:"What is Dr. Salma's job?",o:["She is a tour guide.","She is an archaeologist.","She is a history teacher.","She is a journalist."],a:1},
 {q:"How does she describe old stones?",o:["As useless rocks","As our memory","As expensive gifts","As tourist souvenirs"],a:1},
 {q:"What is the biggest danger to heritage, in her opinion?",o:["Bad weather","Time","Lack of awareness among teenagers","Too many tourists"],a:2},
 {q:"What does she do every summer?",o:["She writes books.","She takes students to Luxor and Aswan.","She works in Alexandria.","She visits other countries."],a:1},
 {q:"How did the students feel when the old colours appeared?",o:["Bored","Angry","Amazed","Tired"],a:2},
 {q:"\"Restoring a monument is like giving a voice back to our ancestors\" means that restoring .............. .",o:["makes monuments noisy","helps us hear the story of the past again","is very expensive","is only for experts"],a:1}]},
{id:'r3',kind:'listen',title:"Then and Now",ar:"زمان والنهارده",g:'m',lines:[
["A long time ago, people lived very simple lives.","من زمان أوي، الناس كانت عايشة حياة بسيطة جدًا."],
["There were no cars, no phones and no electricity.","ماكانش فيه عربيات ولا تليفونات ولا كهربا."],
["Most families survived by growing crops and keeping cows and sheep.","معظم العيلات كانت عايشة على الزرع وتربية البقر والغنم."],
["Children learned by watching their parents, not by going to school.","العيال كانت بتتعلم من إنها تتفرج على أهلها، مش بالمدرسة."],
["Everything changed when people began to write.","كل حاجة اتغيرت لما الناس بدأت تكتب."],
["Writing allowed them to keep records, send messages and pass knowledge to their children and grandchildren.","الكتابة سمحت لهم يسجلوا ويبعتوا رسايل وينقلوا المعرفة لولادهم وأحفادهم."],
["But messages travelled slowly; a letter from Cairo to Aswan could take many days.","لكن الرسايل كانت بتوصل ببطء؛ الجواب من القاهرة لأسوان كان ممكن ياخد أيام كتير."],
["Today, we communicate instantly with people on the other side of the planet, and we can travel there in a few hours.","النهارده بنتواصل في لحظتها مع ناس في الناحية التانية من الكوكب، ونقدر نسافر هناك في كام ساعة."],
["This is real progress.","ده تقدم حقيقي."],
["Still, the past is valuable.","ومع ذلك، الماضي قيّم."],
["When we remember how our ancestors solved their problems, we can make wiser choices today.","لما نفتكر أجدادنا حلّوا مشاكلهم إزاي، نقدر ناخد قرارات أحكم النهارده."]],
 qs:[
 {q:"How did most families survive long ago?",o:["By working in factories","By growing crops and keeping animals","By trading phones","By teaching at schools"],a:1},
 {q:"What changed everything, according to the speaker?",o:["Electricity","Writing","Cars","Schools"],a:1},
 {q:"A letter from Cairo to Aswan could take .............. .",o:["a few seconds","a few hours","many days","many years"],a:2},
 {q:"\"This is real progress\" refers to .............. .",o:["slow letters","quick communication and travel","farming","simple lives"],a:1},
 {q:"Why is the past still valuable?",o:["Because it was easier","Because our ancestors' solutions help us choose better today","Because there was no electricity","Because letters were slow"],a:1}],
 tf:[["Long ago, children learned mainly at school.",false],["Writing helped people pass knowledge to their grandchildren.",true],["Today we can communicate instantly.",true],["The speaker thinks the past has no value.",false]]},
{id:'r4',kind:'read',title:"The Roots of Pride",ar:"جذور الفخر",g:'f',lines:[
["Think of a palm tree standing tall in the Egyptian sun.","تخيّل نخلة واقفة عالية تحت شمس مصر."],
["Nobody can see its roots, but they hold it strong against the wind.","محدش شايف جذورها، لكنها هي اللي ماسكاها قوية قدام الريح."],
["National pride is similar: it stands on deep roots of history, language and shared values.","الفخر الوطني شبهها: واقف على جذور عميقة من التاريخ واللغة والقيم المشتركة."],
["Our roots go back to people who did magnificent things.","جذورنا بترجع لناس عملوا حاجات عظيمة."],
["They raised the mighty pyramids without modern machines, built temples that still stand after thousands of years and made medicines from plants.","رفعوا الأهرامات العظيمة من غير آلات حديثة، وبنوا معابد لسه واقفة بعد آلاف السنين، وعملوا أدوية من النباتات."],
["These achievements did not stay inside Egypt; scientists and travellers from many lands came to learn from them.","الإنجازات دي ماقعدتش جوه مصر بس؛ علماء ومسافرين من بلاد كتير جم يتعلموا منها."],
["Even today, millions of visitors admire their work.","ولحد النهارده، ملايين الزوار معجبين بشغلهم."],
["Later, Egyptian writers, poets and thinkers added a new kind of treasure: books, songs and ideas.","وبعدين، الكتّاب والشعراء والمفكرين المصريين زوّدوا نوع جديد من الكنوز: كتب وأغاني وأفكار."],
["Their words described the hopes of ordinary people and inspired readers across the Arab world.","كلامهم وصف أحلام الناس العاديين وألهم القراء في الوطن العربي كله."],
["We inherited this rich legacy, but a legacy is not something to keep in a box.","إحنا ورثنا الإرث الغني ده، لكن الإرث مش حاجة نحطها في صندوق."],
["Real pride means learning from the past and then adding something of our own.","الفخر الحقيقي معناه إننا نتعلم من الماضي وبعدين نضيف حاجة من عندنا."],
["Like a tree that keeps growing new branches, each generation must add its own leaves for the people who will come after it.","زي الشجرة اللي بتفضل تطلّع فروع جديدة، كل جيل لازم يضيف ورقه علشان اللي جايين بعده."]],
 qs:[
 {q:"The writer uses the image of a palm tree because pride, like the tree, .............. .",o:["is tall and green","depends on deep roots that keep it strong","grows in the desert only","needs a lot of water"],a:1},
 {q:"Which achievement of the ancient Egyptians is NOT mentioned?",o:["Building pyramids","Making medicines from plants","Inventing paper money","Building temples"],a:2},
 {q:"What did writers and poets add to Egypt's treasure?",o:["Gold and jewels","Books, songs and ideas","New temples","Modern machines"],a:1},
 {q:"The word \"admire\" in the passage is closest in meaning to .............. .",o:["dislike","respect and like","forget","copy"],a:1},
 {q:"According to the writer, a legacy should be .............. .",o:["kept in a box","sold to visitors","learned from and added to","forgotten"],a:2},
 {q:"What can we infer about the writer's opinion of young people?",o:["They have no role.","They must build on the past and add something new.","They should only study history.","They should leave Egypt."],a:1},
 {q:"The best title for the passage is .............. .",o:["How to Plant a Palm Tree","Growing from Strong Roots","Modern Machines in Egypt","A Trip to the Pyramids"],a:1}],
 open:[{q:"What does the writer mean by \"each generation must add its own leaves\"?",model:"He means that every generation should add new achievements to the legacy it inherited, for the people who will come after it.",keys:["add|new","generation|after|future"]},
  {q:"Which word in the text has the meaning \"very large, strong and powerful\"?",model:"mighty",keys:["mighty"]}]}
];

/* ---------- grammar (original examples) ---------- */
const GRAMMAR=[
{id:'g1',title:"The Past Simple",ar:"الماضي البسيط",video:'g1',blocks:[
 {type:'intro',en:"We use the *past simple* for actions that started and *finished* at a known time in the past.",ar:"بنستخدم الماضي البسيط لحدث بدأ وانتهى في وقت معروف في الماضي."},
 {type:'table',title:"Form · التكوين",head:["","Form","Example"],rows:[["✔ Affirmative","subject + V2","We visited the Citadel last Friday."],["✖ Negative","subject + didn't + infinitive","We didn't visit the zoo."],["? Question","Did + subject + infinitive …?","Did you visit Al-Azhar Park?"]],neg:-1},
 {type:'list',title:"Time words · كلمات دالة",items:["yesterday","last week / month / year","two days ago","in 2019","once","one day","in the past"]},
 {type:'uses',title:"Exam tricks · تريكات الامتحان",ar:"",items:[["🚫","After did / didn't","She didn't *go* to the club.","بعد did / didn't الفعل يرجع مصدر"],["⏪","ago","I started karate three years *ago*.","ago دايمًا مع الماضي البسيط"],["📈","rise vs raise","The river *rose* after the storm. / He *raised* his hand.","rise لازم – raise متعدي"],["✍️","Spelling","stop → stopped · carry → carried · play → played","قواعد إضافة ed"]]},
 {type:'list',title:"Irregular verbs to remember",items:["go – went","see – saw","take – took","build – built","write – wrote","teach – taught","break – broke","fall – fell","find – found","rise – rose","bring – brought","think – thought"]}],
 ex:[
 {type:'mcq',title:'Choose the correct answer',ar:'اختار الإجابة الصح',items:[
  {q:"The price of bread ____ sharply last month.",o:["rose","raised","rises","rising"],a:0},
  {q:"Did your brother ____ the match yesterday?",o:["watched","watch","watching","watches"],a:1},
  {q:"We ____ to Siwa Oasis two years ago.",o:["travel","have travelled","travelled","are travelling"],a:2},
  {q:"How long ____ did you move to this neighborhood?",o:["since","for","ago","when"],a:2},
  {q:"The workers ____ the new bridge in only one year.",o:["build","built","were build","building"],a:1},
  {q:"Mona ____ her keys, so she couldn't open the door.",o:["didn't find","doesn't find","not found","didn't found"],a:0},
  {q:"The teacher asked a question and Ali ____ his hand.",o:["rose","raised","risen","rise"],a:1},
  {q:"My grandfather ____ in the army in 1973.",o:["serves","served","has served","is serving"],a:1}]},
 {type:'fill',title:'Write the past simple',ar:'اكتب الفعل في الماضي البسيط',items:[
  {before:"The ancient Egyptians",after:"(write) on papyrus.",ans:"wrote",full:"The ancient Egyptians wrote on papyrus."},
  {before:"Last summer, we",after:"(stay) in Marsa Alam.",ans:"stayed",full:"Last summer, we stayed in Marsa Alam."},
  {before:"Kareem",after:"(not / go) to school yesterday.",ans:"didn't go",full:"Kareem didn't go to school yesterday."},
  {before:"The baby",after:"(cry) all night.",ans:"cried",full:"The baby cried all night."},
  {before:"Who",after:"(teach) you to swim?",ans:"taught",full:"Who taught you to swim?"}]}]},
{id:'g2',title:"The Past Continuous",ar:"الماضي المستمر",video:'g2',blocks:[
 {type:'intro',en:"We use the *past continuous* (was / were + V-ing) for an action that was *in progress* in the past.",ar:"بنستخدم الماضي المستمر لحدث كان مستمر في وقت معين في الماضي."},
 {type:'table',title:"Form · التكوين",head:["","Form","Example"],rows:[["✔ Affirmative","subject + was / were + V-ing","At 9 p.m., I was revising for the test."],["✖ Negative","subject + wasn't / weren't + V-ing","They weren't playing; they were studying."],["? Question","Was / Were + subject + V-ing …?","Were you sleeping when I called?"]],neg:-1},
 {type:'uses',title:"Uses · الاستخدامات",items:[["🕘","At a time","At 8 o'clock, Hany *was having* breakfast.","حدث مستمر في وقت محدد"],["⚡","Interrupted","I *was crossing* the street when I *saw* an accident.","الطويل مستمر – القصير بسيط"],["👯","Two at once","Mum *was cooking* while Dad *was reading*.","حدثين مستمرين في نفس الوقت"],["🌇","Background","The sun *was setting* and birds *were flying* home.","وصف خلفية القصة"]]},
 {type:'uses',title:"Linking words · أدوات الربط",items:[["⏳","while / as","*While* Salma was shopping, she met her teacher.","+ الماضي المستمر"],["🔔","when","*When* the bell rang, we were writing.","+ الماضي البسيط (القصير)"],["🧩","while + V-ing","*While* jogging, he dropped his phone.","لو مفيش فاعل بعدها"],["📅","during + noun","*During* the film, the lights went out.","during + اسم بس"],["🚀","on + V-ing","*On* hearing the news, she smiled.","= as soon as"]]},
 {type:'tip',en:"Stative verbs (know, love, like, want, believe, hear, see…) are not usually used in the continuous.",ar:"أفعال الحالة زي know و love و want و hear ما بتجيش مستمر: I *knew* the answer (مش was knowing)."}],
 ex:[
 {type:'mcq',title:'Choose the correct answer',ar:'اختار الإجابة الصح',items:[
  {q:"I ____ my homework when the electricity went off.",o:["did","was doing","am doing","do"],a:1},
  {q:"While we were waiting for the bus, it ____ to rain.",o:["was starting","started","starts","starting"],a:1},
  {q:"____ the lesson, nobody used their phone.",o:["While","When","During","As"],a:2},
  {q:"While ____ the stairs, she fell and hurt her knee.",o:["climbed","climbing","was climbing","climb"],a:1},
  {q:"On ____ the result, Ahmed jumped with joy.",o:["see","saw","seeing","seen"],a:2},
  {q:"My sister was reading while my brother ____ video games.",o:["played","was playing","plays","play"],a:1},
  {q:"I ____ the answer, so I raised my hand.",o:["was knowing","knew","know","was knew"],a:1},
  {q:"What ____ you doing at 10 o'clock last night?",o:["did","was","were","are"],a:2}]},
 {type:'ord',title:'Put the words in order',ar:'رتّب الكلمات',items:[
  {c:["I","was","walking","home","when","I","saw","Omar"],a:[0,1,2,3,4,5,6,7]},
  {c:["they","were","watching","TV","while","we","were","studying"],a:[0,1,2,3,4,5,6,7]}]}]},
{id:'g3',title:"Exam Extras: used to · wish · would rather · it's time",ar:"إضافات الامتحان",video:'g3',blocks:[
 {type:'intro',en:"These structures often come with Unit 1 in tests. Learn them well!",ar:"القواعد دي بتيجي كتير مع الوحدة الأولى في الامتحانات."},
 {type:'table',title:"used to · كان معتادًا",head:["","Form","Example"],rows:[["✔","subject + used to + infinitive","I used to ride a bike to school."],["✖","subject + didn't use to + infinitive","She didn't use to drink coffee."],["?","Did + subject + use to + infinitive?","Did you use to live in Tanta?"]],neg:-1},
 {type:'uses',title:"Rewrite tricks · تحويلات",items:[["🔁","no longer","He used to smoke. → He *no longer* smokes.","no longer + مضارع"],["🛑","stopped + V-ing","He *stopped* smoking.","توقف عن"],["📅","usually","When I was a child, I *usually* walked to school.","= used to"],["🔄","be / get used to + V-ing","I *got used to* waking up early.","اتعوّد على"]]},
 {type:'table',title:"wish · would rather · it's time",head:["","Form","Example"],rows:[["wish (now)","wish + past simple","I'm short. → I wish I *were* taller."],["wish (past)","wish + had + V3","I failed. → I wish I *had studied* harder."],["would rather (same subject)","would rather + infinitive","I'd rather *stay* at home."],["would rather (other person)","would rather + subject + past","I'd rather you *came* early."],["it's time","it's (high) time + subject + past","It's time we *left*."]],neg:-1},
 {type:'tip',en:"Passive in the past: was / were + V3. The car *was repaired* yesterday.",ar:"المبني للمجهول في الماضي: was / were + التصريف التالت."}],
 ex:[
 {type:'mcq',title:'Choose the correct answer',ar:'اختار الإجابة الصح',items:[
  {q:"When I was ten, I ____ play in the street with my cousins.",o:["used to","was used to","use to","got used to"],a:0},
  {q:"When she was little, she ____ cried at night.",o:["used to","usually","is used to","use to"],a:1},
  {q:"I used to eat fast food, but now I ____ .",o:["don't","didn't","am not","wasn't"],a:0},
  {q:"Mazen used to be shy, but now he ____ .",o:["doesn't","isn't","didn't","wasn't"],a:1},
  {q:"I wish I ____ more time to finish my project yesterday.",o:["had","had had","have","would have"],a:1},
  {q:"I wish I ____ how to swim. I'd like to go to the sea.",o:["know","knew","had known","knowing"],a:1},
  {q:"It's high time we ____ for the final exam.",o:["prepare","prepared","preparing","will prepare"],a:1},
  {q:"I'd rather you ____ your phone during the lesson.",o:["don't use","didn't use","not use","haven't used"],a:1},
  {q:"I'd rather ____ by train than by bus.",o:["travelled","travel","travelling","to travel"],a:1},
  {q:"The old palace ____ by a team of experts last year.",o:["restored","was restored","is restoring","restores"],a:1}]}]}
];

/* ---------- vocabulary study ---------- */
const VSTUDY={fam:[["heritage","inherit (v) · inheritance (n) · inherited (adj)"],["identity","identify (v) · identification (n)"],["merchant","merchandise (n)"],["monument","monumental (adj)"],["neighborhood","neighbor (n) · neighboring (adj) · neighborly (adj)"],["preserve","preservation (n) · preserved (adj) · preservative (n)"],["pride","proud (adj) · proudly (adv)"],["restore","restoration (n) · restored (adj)"],["inspire","inspiration (n) · inspiring (adj)"],["achieve","achievement (n) · achiever (n)"]],
 preps:[["🤝","contribute to","Volunteers contributed to the clean-up campaign."],["🔗","reconnect with","Old photos help us reconnect with our past."],["🪨","carve into","The artist carved a name into the stone."],["📤","share … with","Share your notes with your classmates."],["📣","encourage … to","Our coach encouraged us to keep trying."],["🏠","welcome … back","The village welcomed the champions back."]],
 confuse:[["be proud of / be proud to / take pride in","I'm proud of my school. · I'm proud to represent it. · We take pride in our history."],["able to / capable of","She is able to solve it. · She is capable of solving it."],["agree on / agree to / agree with","We agreed on a plan. · He agreed to help. · I agree with you."],["along / across / through","a walk along the Nile · swim across the river · drive through the tunnel"],["remember / remind","I remember her name. · Remind me to call her."],["job / work","a new job (countable) · too much work (uncountable)"]],
 ex:[{type:'mcq',title:'Vocabulary study practice',ar:'تدريب على عائلة الكلمة وحروف الجر',items:[
  {q:"You need a form of ____ to enter the exam hall.",o:["identify","identification","identical","identified"],a:1},
  {q:"Many children ____ their parents' habits.",o:["heritage","inherit","inheritance","inherited"],a:1},
  {q:"Students from ____ schools joined the competition.",o:["neighbor","neighborhood","neighboring","neighborly"],a:2},
  {q:"The ____ of old films needs special equipment.",o:["preserve","preserved","preservation","preserving"],a:2},
  {q:"She showed her certificate ____ to her family.",o:["pride","proud","proudly","prouder"],a:2},
  {q:"After the ____ , the old house looked new again.",o:["restore","restored","restoration","restoring"],a:2},
  {q:"The new library is a ____ building in the city centre.",o:["monument","monumental","monuments","monumentally"],a:1},
  {q:"Egyptians ____ pride in their long history.",o:["take","make","do","give"],a:0},
  {q:"Yassin is proud ____ be the captain of the team.",o:["of","to","in","with"],a:1},
  {q:"Our new teacher is capable ____ explaining difficult rules easily.",o:["to","of","for","at"],a:1},
  {q:"Please ____ me to buy bread on the way home.",o:["remember","remind","memorize","mind"],a:1},
  {q:"Do you agree ____ me that homework is useful?",o:["on","to","with","about"],a:2},
  {q:"We cycled ____ the river bank for an hour.",o:["across","along","through","over"],a:1},
  {q:"Many people contributed ____ building the new hospital.",o:["to","for","in","with"],a:0},
  {q:"I can't go out. I have a lot of ____ to do.",o:["job","jobs","work","works"],a:2}]}]};

/* ---------- writing ---------- */
const WRITING={
 narrative:{title:"A Strange Day in My Life",ar:"يوم غريب في حياتي",type:"Narrative paragraph · 120–150 words",
  plan:[["⏰","Start","When and where did it happen?","إمتى وفين؟"],["🌇","Background","Use was / were + V-ing.","استخدم الماضي المستمر للخلفية"],["⚡","Events","Use the past simple + suddenly, then, when.","الأحداث بالماضي البسيط"],["🏁","Ending","How did the day end? How did you feel?","اليوم خلص إزاي وحسيت بإيه"]],
  model:"Last Thursday started like any normal school day, but it ended in a very strange way. I was walking home with my friend Omar when we heard loud music coming from an old house in our neighborhood. Nobody had lived there for years! We stopped and looked through the gate. Inside, a group of young artists were painting the walls with bright colours, and an old man was telling them stories about the house. Suddenly, he saw us and invited us in. He explained that his grandfather built the house in 1920 and that he was turning it into a small museum for the neighborhood. While we were listening, he showed us old photos, coins and letters. When I got home, I told my family everything. That strange afternoon taught me that history is sometimes hiding right next door."},
 essay:{title:"How Can We Protect Our Heritage?",ar:"إزاي نحمي تراثنا؟",type:"Essay · about 150 words",
  plan:[["🪝","Introduction","Hook + background + thesis statement","جملة جذب + خلفية + الفكرة الرئيسية"],["🧱","Body 1","Topic sentence + details: the role of the state","دور الدولة"],["🧱","Body 2","Topic sentence + details: the role of citizens","دور المواطنين"],["🏁","Conclusion","Sum up + final thought","تلخيص + فكرة أخيرة"]],
  model:"What would Egypt be without its temples, mosques and old markets? These places are not only beautiful; they tell the story of who we are. That is why protecting our heritage is a shared duty.\nFirstly, the state plays the biggest role. It should restore old buildings carefully, train young experts and build modern museums where valuable objects are safe from heat and pollution.\nSecondly, citizens must do their part. We should never write on ancient walls or leave rubbish at historical sites. Moreover, schools can organise trips so that students see monuments with their own eyes and feel real pride.\nIn conclusion, our heritage is a legacy that we inherited and must pass on. If the government and the people work together, future generations will still be able to enjoy it."},
 english:{title:"Why Learning English Is Important Today",ar:"أهمية تعلم الإنجليزي النهارده",type:"Essay · 120–150 words",
  model:"Imagine searching the Internet, travelling abroad or reading the latest science without understanding a single word. For most people, English is the key that opens these doors, so learning it has become essential.\nFirstly, English is the main language of education and work. Many university books and online courses use it, and employers prefer people who can communicate in it.\nSecondly, English helps us connect with the world. We can make friends from other countries, enjoy films and books, and even introduce Egypt's heritage to visitors in their own language.\nIn conclusion, English is much more than a school subject. It is a tool that can shape our future, so we should practise it every day."},
 orderParas:["Do you know someone who never stops reading? Such people often seem calmer and better informed than others. Reading is a habit that can change our lives in many ways.","To begin with, reading builds our language. Every book introduces new words and shows us how good sentences are written, so our speaking and writing become stronger.","In addition, reading trains the mind. Novels help us imagine other places and people, while science books give us facts that make us think more clearly.","To sum up, reading is more than a hobby. It improves our language, sharpens our thinking and opens our eyes to the world, so we should all read a little every day."],
 theory:[
  {q:"The paragraph that opens an essay and gives its main idea is the ____ .",o:["conclusion","body paragraph","introduction","topic sentence"],a:2},
  {q:"An essay usually has ____ body paragraphs.",o:["no","two or three","ten","only one"],a:1},
  {q:"A question or surprising fact at the start of an essay is called a ____ .",o:["hook","thesis statement","closing","title"],a:0},
  {q:"The sentence that tells the main idea of the WHOLE essay is the ____ .",o:["topic sentence","hook","thesis statement","example"],a:2},
  {q:"\"To sum up\" and \"In conclusion\" are used in the ____ .",o:["introduction","first body paragraph","conclusion","title"],a:2},
  {q:"In a body paragraph, the ____ usually comes first.",o:["topic sentence","conclusion","hook","thesis statement"],a:0},
  {q:"Which is a good thesis statement?",o:["I like history.","Protecting our heritage is the duty of both the state and every citizen.","Museums are buildings.","The end."],a:1},
  {q:"A conclusion should NOT ____ .",o:["sum up the main points","repeat the thesis in new words","introduce a completely new idea","end with a final thought"],a:2}]
};

/* ---------- games ---------- */
const GAMES={pairs:["civilization","merchant","monument","heritage","archaeologist","achievement"].map(k=>[W[k].e,k]),
 spell:["civilization","ancestor","merchant","monument","heritage","preserve","restore","identity","awareness","generation","valuable","achievement","magnificent","legacy","inherit","citizen"].map(k=>[W[k].e,k]),
 speed:[["We visited Luxor last year.",true],["Did you went to school yesterday?",false],["While I was walking, I saw a cat.",true],["During we were eating, the phone rang.",false],["I used to swim in the canal when I was a child.",true],["I wish I am taller.",false],["It's time we went home.",true],["She was knowing the answer.",false],["On hearing the news, he smiled.",true],["They was playing in the garden.",false],["An archaeologist studies very old things.",true],["A merchant designs buildings.",false],["Preserve means to destroy.",false],["Heritage is what we keep from the past.",true],["I'd rather you didn't shout.",true],["He no longer smoke.",false],["Prices rose last month.",true],["The teacher rose his hand.",false],["A thesis statement gives the main idea of an essay.",true],["The hook comes in the conclusion.",false]]};

/* ---------- exam-style unit test (30 marks, official specification) ---------- */
const TEST={title:"Unit 1 Test",minutes:45,sections:[
 {id:'s1',icon:'🔀',title:"Choose the TWO correct answers",ar:"اختر إجابتين صحيحتين (مرادفات ومتضادات)",qs:[
  {t:'two',q:"Experts are working hard to restore the old mosque. The synonyms of \"restore\" are ……",o:["repair","ruin","renovate","neglect","ignore"],a:[0,2]},
  {t:'two',q:"He showed great determination in the final match. The antonyms of \"determination\" are ……",o:["will","hesitation","strength","indecision","effort"],a:[1,3]}]},
 {id:'s2',icon:'✅',title:"Choose the correct answer",ar:"اختر الإجابة الصحيحة (٦ كلمات – ٤ قواعد – ٢ كتابة)",qs:[
  {q:"Thousands of visitors come to see the ancient ____ of Aswan every winter.",o:["merchants","monuments","citizens","crossroads"],a:1},
  {q:"In the past, ____ carried goods by camel across the desert.",o:["merchants","archaeologists","historians","architects"],a:0},
  {q:"Learning about our history helps us understand our national ____ .",o:["economy","identity","pollution","traffic"],a:1},
  {q:"The government is building new ____ with schools, parks and hospitals.",o:["neighborhoods","hieroglyphs","sacrifices","ancestors"],a:0},
  {q:"The story of the young inventor ____ many students to start their own projects.",o:["preserved","inspired","inherited","survived"],a:1},
  {q:"Old manuscripts are kept in dark, cool rooms to ____ them.",o:["destroy","preserve","trade","admire"],a:1},
  {q:"I ____ my bike when I saw a beautiful old house.",o:["rode","was riding","ride","am riding"],a:1},
  {q:"____ the storm, all the shops closed.",o:["While","When","During","As"],a:2},
  {q:"Samy ____ go fishing with his father every Friday, but now he works on Fridays.",o:["used to","is used to","uses to","got used to"],a:0},
  {q:"I wish I ____ to the museum with you last week.",o:["went","had gone","go","have gone"],a:1},
  {q:"In a body paragraph, the sentence that gives the main idea of the paragraph is the ____ .",o:["hook","topic sentence","thesis statement","closing"],a:1},
  {q:"The first paragraph of an essay is called the ____ .",o:["conclusion","introduction","body","title"],a:1}]},
 {id:'s3',icon:'📖',title:"Reading",ar:"اقرأ القطعة ثم أجب",passage:["Yasmine was sixteen when she joined a summer volunteer programme at an old palace in Cairo. On her first morning, she expected to clean floors or carry boxes. Instead, a restorer called Mr. Adel gave her a soft brush and a small piece of wooden ceiling covered with dust.","\"Clean it very gently,\" he said. \"This wood was painted about two hundred years ago.\" For three hours, Yasmine moved the brush slowly. Little by little, blue and gold flowers appeared. She was so excited that she forgot to eat her lunch.","During the following weeks, she learned how experts photograph every piece before touching it, how they test colours on paper first and why they never use modern paint on old surfaces. \"Our job is to save the past, not to change it,\" Mr. Adel always said.","On the last day, the team placed the restored ceiling back in its room. Visitors looked up and took photos. Yasmine stood quietly in the corner. Nobody knew that she had cleaned one of those flowers, but she felt prouder than ever. That evening, she wrote in her diary: \"Today I touched history, and history touched me.\""],qs:[
  {q:"What is the main idea of the passage?",o:["A girl's summer experience restoring part of an old palace","How to paint wooden ceilings","Why visitors take photos","Mr. Adel's life story"],a:0},
  {q:"What did Yasmine expect to do on her first morning?",o:["Paint flowers","Clean floors or carry boxes","Take photos","Write a diary"],a:1},
  {q:"Why did Yasmine forget to eat her lunch?",o:["She was ill.","She was too excited by her work.","Mr. Adel told her not to eat.","There was no food."],a:1},
  {q:"The word \"gently\" is closest in meaning to ____ .",o:["quickly","carefully and softly","angrily","loudly"],a:1},
  {q:"Experts never use modern paint on old surfaces because ____ .",o:["it is expensive","their job is to save the past, not change it","it dries slowly","visitors don't like it"],a:1},
  {q:"How did Yasmine feel on the last day?",o:["Bored","Jealous","Prouder than ever","Disappointed"],a:2},
  {q:"What can we predict about Yasmine's future?",o:["She will never visit a museum again.","She may become interested in restoration or history.","She will become a painter of houses.","She will stop volunteering."],a:1}]},
 {id:'s4',icon:'🔤',title:"Translation",ar:"الترجمة",qs:[
  {q:"Choose the correct Arabic translation: \"Our ancestors built a great civilization. We must preserve it for future generations.\"",o:["أجدادنا بنوا حضارة عظيمة. يجب أن نحافظ عليها للأجيال القادمة.","أجدادنا سيبنون حضارة عظيمة. يجب أن نحافظ عليها للأجيال الماضية.","بنينا حضارة عظيمة لأجدادنا. يجب أن نرممها للأجيال القادمة.","أجدادنا بنوا حضارة صغيرة. لا يجب أن نحافظ عليها."],a:0,m:2},
  {q:"Choose the correct English translation: \"بينما كنت أزور الأقصر، قابلت عالم آثار مشهورًا. وحكى لي قصصًا رائعة.\"",o:["While I visited Luxor, I meet a famous archaeologist. He tells me great stories.","While I was visiting Luxor, I met a famous archaeologist. He told me wonderful stories.","When I will visit Luxor, I will meet a famous archaeologist. He will tell me stories.","While I was visiting Luxor, I was meeting a famous historian. He told me sad stories."],a:1,m:2}]},
 {id:'s5',icon:'🎣',title:"The Novel",ar:"القصة – أسئلة تفكير ناقد",qs:[
  {t:'open',q:"Santiago kept his dignity although the other fishermen laughed at him. What does this tell you about his character?",model:"It shows that he was strong and self-confident. He did not let other people's opinions or his bad luck break his spirit.",keys:["strong|confident|dignity|patient|brave"],m:.5},
  {t:'open',q:"Manolin's parents made him work on another boat, but he still helped Santiago every evening. Do you think he was right? Why?",model:"Yes, he was right, because he respected his parents and at the same time stayed loyal to the old man who taught him fishing.",keys:["because|loyal|respect"],m:.5}]},
 {id:'s6',icon:'🔁',title:"Rewrite",ar:"أعد كتابة الجمل",qs:[
  {t:'rw',q:"Nader no longer eats fast food. (used to)",a:["nader used to eat fast food."],m:.5},
  {t:'rw',q:"During the lesson, the fire alarm rang. (While)",a:["while we were having the lesson, the fire alarm rang.","while the lesson was going on, the fire alarm rang.","while we were in the lesson, the fire alarm rang.","while the teacher was giving the lesson, the fire alarm rang."],m:.5}]},
 {id:'s7',icon:'✍️',title:"Writing",ar:"اكتب مقالًا من ١٥٠ كلمة",qs:[
  {t:'essay',q:"Write about 150 words on this topic: \"Why Young People Should Visit Historical Places\"",model:"Have you ever stood in front of a building that is thousands of years old? It is an experience that no book or video can give. That is why young people should visit historical places.\nFirstly, these visits make history alive. When students see a temple or an old mosque with their own eyes, they understand the lessons better and remember them longer.\nSecondly, visiting historical places builds pride and awareness. Young people discover the achievements of their ancestors, and they learn why monuments must be preserved and never damaged.\nIn conclusion, historical places are open classrooms. Every young Egyptian should visit them, learn from them and help protect them for the next generations.",m:3}]}]};

window.SCHOOL.sec1={grade:'sec1',code:'Sec 1',units:{1:{n:1,title:"Egypt's Heritage",ar:"تراث مصر",icon:"🏛️",cover:'img/u1.jpg',
 intro:"اتعرّف على حضارة مصر وتراثها، واتعلم الماضي البسيط والماضي المستمر وإضافات الامتحان، واكتب فقرة سردية ومقال.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST}},
 soon:[[2,"Hands Help, Hearts Care","أيادي تساعد وقلوب ترعى","🤝"],[3,"Truth Vs. Lies","الحقيقة والكذب","🕵️"],[4,"Save and Shine","وفّر وتألّق","♻️"],[5,"Using Technology at Schools","التكنولوجيا في المدارس","💻"],[6,"Job Hunting","البحث عن وظيفة","💼"]]};
})();
