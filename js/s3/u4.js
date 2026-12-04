/* Skolish · تالتة ثانوي · Term 1 · Unit 4 — original Skolish content */
(function(){
const W={
"coral reef":{e:"🪸",pos:"n",ar:"شعاب مرجانية",def:"an underwater structure made by tiny sea animals, home to many fish",ex:"The Red Sea's coral reefs attract divers from all over the world.",exAr:"الشعاب المرجانية في البحر الأحمر بتجذب غواصين من كل العالم."},
magnificent:{e:"🤩",pos:"adj",ar:"رائع / مهيب",def:"extremely beautiful and impressive",ex:"We saw a magnificent whale near the boat.",exAr:"شفنا حوت مهيب جنب المركب.",syn:"splendid"},
endangered:{e:"⚠️",pos:"adj",ar:"مهدد بالانقراض",def:"at risk of disappearing completely",ex:"Dugongs are endangered in the Red Sea.",exAr:"عرائس البحر مهددة بالانقراض في البحر الأحمر."},
disrupt:{e:"🚫",pos:"v",ar:"يعطّل / يربك",def:"to stop something from continuing normally",ex:"Noise from boats can disrupt whales' communication.",exAr:"دوشة المراكب ممكن تعطل تواصل الحيتان."},
hazardous:{e:"☣️",pos:"adj",ar:"خطِر",def:"dangerous, especially to health or safety",ex:"Plastic waste is hazardous to sea turtles.",exAr:"مخلفات البلاستيك خطر على السلاحف البحرية.",syn:"dangerous"},
entangled:{e:"🕸️",pos:"adj",ar:"متشابك / عالق",def:"caught in nets, ropes or wires",ex:"A dolphin was entangled in a fishing net.",exAr:"دولفين كان عالق في شبكة صيد."},
struggle:{e:"💪",pos:"v/n",ar:"يكافح / صراع",def:"to try very hard to do something difficult",ex:"The turtle struggled to reach the sea.",exAr:"السلحفاة كافحت علشان توصل للبحر."},
haunting:{e:"🎶",pos:"adj",ar:"مؤثر ويفضل في الذاكرة",def:"beautiful or sad in a way that stays in your mind",ex:"Whales sing haunting songs under the sea.",exAr:"الحيتان بتغني أغاني مؤثرة تحت البحر."},
dedicated:{e:"🎯",pos:"adj",ar:"متفانٍ / مخصص",def:"working hard because something is very important to you",ex:"A dedicated team protects the reef.",exAr:"فريق متفانٍ بيحمي الشعاب."},
"non-invasive":{e:"🔬",pos:"adj",ar:"غير جراحي / بدون إيذاء",def:"not involving cutting or harming the body",ex:"Scientists use non-invasive methods to study whales.",exAr:"العلماء بيستخدموا طرق مش مؤذية لدراسة الحيتان."},
underestimate:{e:"📉",pos:"v",ar:"يقلل من قيمة / يستهين بـ",def:"to think something is smaller or less important than it really is",ex:"Never underestimate the power of the ocean.",exAr:"عمرك ما تستهين بقوة المحيط.",ant:"overestimate"},
"glow-producing":{e:"✨",pos:"adj",ar:"بيطلع ضوء",def:"able to produce its own light",ex:"Some deep-sea fish have glow-producing organs.",exAr:"فيه أسماك أعماق عندها أعضاء بتطلع ضوء."},
"in deep water":{e:"🌊",pos:"idiom",ar:"في ورطة كبيرة",def:"in serious trouble",ex:"If we keep polluting the sea, we'll be in deep water.",exAr:"لو فضلنا نلوث البحر، هنبقى في ورطة كبيرة."},
"compound adjective":{e:"🔗",pos:"n",ar:"صفة مركبة",def:"an adjective made of two or more words, usually joined by a hyphen",ex:"'Well-known' is a compound adjective.",exAr:"well-known صفة مركبة."},
legend:{e:"🐉",pos:"n",ar:"أسطورة",def:"an old story that may not be true",ex:"Sailors told legends about sea monsters.",exAr:"البحارة كانوا بيحكوا أساطير عن وحوش البحر."},
tension:{e:"😬",pos:"n",ar:"توتر / تشويق",def:"a feeling of nervous excitement in a story",ex:"Add tension before the story's climax.",exAr:"زوّد التوتر قبل ذروة القصة."}
};
const X={tourism:{e:"🧳",ar:"سياحة",def:"the business of providing services for visitors",ex:"Diving tourism brings money to the Red Sea."},
diver:{e:"🤿",ar:"غطّاس",def:"a person who swims under water",ex:"The divers photographed the reef."},
species:{e:"🐠",ar:"نوع (من الكائنات)",def:"a group of similar animals or plants",ex:"Over 1,000 fish species live in the Red Sea."},
pollution:{e:"🛢️",ar:"تلوث",def:"damage caused by harmful substances",ex:"Oil pollution kills sea life."},
dolphin:{e:"🐬",ar:"دولفين",def:"an intelligent sea mammal",ex:"Dolphins swim near Marsa Alam."},
whale:{e:"🐋",ar:"حوت",def:"a very large sea mammal",ex:"Whales can live for decades."},
"climax":{e:"⛰️",ar:"ذروة",def:"the most exciting part of a story",ex:"The climax comes when the storm hits."},
conservation:{e:"🛡️",ar:"حماية / حفظ",def:"protecting nature",ex:"Marine conservation saves reefs."}};
const VOCAB=[
{t:"Lesson 1 · A Colourful World",ar:"عالم ملوّن",keys:["coral reef","magnificent","endangered","hazardous"]},
{t:"Lesson 2 · The Ocean's Giants",ar:"عمالقة المحيط",keys:["haunting","disrupt","entangled","struggle"]},
{t:"Lesson 3–4 · The Underwater World & the Deep",ar:"العالم تحت المية والأعماق",keys:["dedicated","non-invasive","underestimate","glow-producing","in deep water"]},
{t:"Lesson 5 · Ocean Legends & Stories",ar:"أساطير وقصص المحيط",keys:["compound adjective","legend","tension"]}
];
const READING=[
{id:"s3u4r1",kind:"read",title:"The Red Sea's Rainbow",ar:"قوس قزح البحر الأحمر",g:"f",lines:[
["Below the calm blue surface of the Red Sea lies one of the most colourful places on Earth.","تحت سطح البحر الأحمر الأزرق الهادي فيه مكان من أكتر الأماكن الملونة على الأرض."],
["Its coral reefs are home to more than a thousand species of fish.","شعابه المرجانية بيت لأكتر من ألف نوع من السمك."],
["Bright yellow butterfly fish, slow-moving turtles and shy, long-nosed fish swim between the corals.","سمك الفراشة الأصفر الفاقع، والسلاحف البطيئة، والسمك الخجول أبو بوز طويل بيعوموا بين المرجان."],
["The reefs also protect the coast from strong waves and attract thousands of tourists.","الشعاب كمان بتحمي الساحل من الموج القوي وبتجذب آلاف السياح."],
["However, careless tourism can be hazardous to this fragile world.","لكن السياحة اللي من غير وعي ممكن تبقى خطر على العالم الهش ده."],
["Anchors break corals, and some divers touch or even take pieces home.","المراسي بتكسر المرجان، وفيه غواصين بيلمسوه أو حتى بياخدوا حتت منه."],
["Fortunately, many diving centres now use fixed moorings and teach visitors to look but not touch.","لحسن الحظ، مراكز غوص كتير بقت بتستخدم مرابط ثابتة وبتعلم الزوار يتفرجوا من غير ما يلمسوا."],
["If we protect the reefs, they will continue to amaze our grandchildren.","لو حمينا الشعاب، هتفضل تبهر أحفادنا."]],
qs:[{q:"How many fish species live on the reefs?",o:["more than a thousand","about a hundred","ten","one million"],a:0},
{q:"Which is a compound adjective in the text?",o:["slow-moving","colourful","bright","calm"],a:0},
{q:"How do reefs help the coast?",o:["They protect it from strong waves.","They make it colder.","They bring rain.","They stop tourists."],a:0},
{q:"'Hazardous' is closest in meaning to ____ .",o:["dangerous","beautiful","expensive","necessary"],a:0},
{q:"What damages corals?",o:["anchors and careless divers","fish","sunlight","waves only"],a:0},
{q:"What have diving centres started doing?",o:["using fixed moorings and teaching 'look but don't touch'","selling corals","closing beaches","feeding fish"],a:0}],
open:[{q:"Give two advantages and one disadvantage of tourism in the Red Sea.",a:"Advantages: it brings money and jobs, and it raises awareness of marine life. Disadvantage: careless tourism damages corals through anchors and touching."},
{q:"Write three compound adjectives from the text or your own to describe sea creatures.",a:"slow-moving, long-nosed, brightly-coloured (also well-known, deep-sea, glow-producing)."}]},
{id:"s3u4r2",kind:"listen",title:"Songs of the Giants",ar:"أغاني العمالقة",g:"m",lines:[
["Humpback whales are famous for their long, haunting songs.","الحيتان الحدباء مشهورة بأغانيها الطويلة المؤثرة."],
["They use these songs to communicate across hundreds of kilometres.","بيستخدموا الأغاني دي علشان يتواصلوا عبر مئات الكيلومترات."],
["Sadly, noise from ships can disrupt their communication.","للأسف، دوشة السفن ممكن تعطل تواصلهم."],
["Every year, many whales become entangled in old fishing nets and struggle to swim.","كل سنة، حيتان كتير بتعلق في شبك صيد قديم وبتكافح علشان تعوم."],
["Dedicated rescue teams cut the nets and free them using careful, non-invasive methods.","فرق إنقاذ متفانية بتقطع الشبك وبتحررهم بطرق دقيقة مش مؤذية."]],
qs:[{q:"What are humpback whales famous for?",o:["their haunting songs","their speed","their colours","their size only"],a:0},
{q:"Why do whales sing?",o:["to communicate","to sleep","to hunt birds","to scare boats"],a:0},
{q:"What can disrupt their communication?",o:["noise from ships","sunlight","rain","coral"],a:0},
{q:"What happens to whales caught in nets?",o:["They struggle to swim.","They sing louder.","They become faster.","They are happy."],a:0},
{q:"How do rescue teams free whales?",o:["using careful, non-invasive methods","by catching them","by using noise","by feeding them"],a:0}]},
{id:"s3u4r3",kind:"listen",title:"Lights in the Dark",ar:"أنوار في الضلمة",g:"f",lines:[
["Two kilometres below the surface, there is no sunlight at all.","على عمق ٢ كيلو تحت السطح، مفيش ضوء شمس خالص."],
["Yet the deep ocean is full of life.","ومع ذلك المحيط العميق مليان حياة."],
["Many creatures have glow-producing organs that help them hunt and hide.","كائنات كتير عندها أعضاء بتطلع ضوء بتساعدها تصطاد وتستخبى."],
["Scientists say we have explored less than a quarter of the deep sea.","العلماء بيقولوا إننا استكشفنا أقل من ربع أعماق البحر."],
["We should never underestimate how much we still don't know.","المفروض عمرنا ما نستهين بقد إيه لسه مش عارفين."]],
qs:[{q:"Is there sunlight two kilometres below the surface?",o:["No, none at all.","Yes, a lot.","Only in summer.","Only at noon."],a:0},
{q:"Why do some creatures produce light?",o:["to hunt and hide","to sleep","to keep warm","to find sunlight"],a:0},
{q:"How much of the deep sea have we explored?",o:["less than a quarter","all of it","half","almost all"],a:0},
{q:"'Underestimate' means to think something is ____ than it really is.",o:["smaller or less important","bigger","older","more dangerous"],a:0},
{q:"The speaker's message is that ____ .",o:["there is still much to discover","the deep sea is empty","scientists know everything","light is dangerous"],a:0}]},
{id:"s3u4r4",kind:"read",title:"The Night of the Glowing Sea",ar:"ليلة البحر اللي بينوّر",g:"m",lines:[
["Old Fisherman Saber always told the village children a strange legend.","عم صابر الصياد العجوز كان دايمًا بيحكي لأطفال القرية أسطورة غريبة."],
["'Once in a lifetime,' he said, 'the sea glows like a sky full of stars.'","«مرة في العمر»، قال، «البحر بينوّر زي سما مليانة نجوم.»"],
["Nobody believed him — until one hot, moonless night in August.","محدش صدقه — لحد ليلة حر من غير قمر في أغسطس."],
["Young Omar was fishing alone when the engine of his old, wooden boat suddenly stopped.","عمر الصغير كان بيصطاد لوحده لما موتور مركبه الخشب القديم وقف فجأة."],
["Dark waves pushed the boat towards the sharp rocks, and his heart beat wildly.","الموج الضلمة زق المركب ناحية الصخور الحادة، وقلبه دق بجنون."],
["Then, as he dipped his oar into the water, the sea exploded with blue light.","وبعدين، لما غطّس المجداف في المية، البحر انفجر بنور أزرق."],
["Millions of tiny glow-producing creatures lit up the rocks like a map.","ملايين الكائنات الصغيرة اللي بتطلع ضوء نوّرت الصخور زي خريطة."],
["Using the light, Omar rowed carefully through a narrow passage to safety.","باستخدام النور، عمر جدّف بحرص من ممر ضيق لحد ما وصل بأمان."],
["The next morning, the whole village finally believed the old man's legend.","تاني يوم الصبح، القرية كلها أخيرًا صدقت أسطورة الراجل العجوز."]],
qs:[{q:"What legend did Saber tell?",o:["The sea glows like a sky full of stars.","A monster lives in the sea.","Fish can talk.","The sea is made of gold."],a:0},
{q:"What problem did Omar face?",o:["His engine stopped and waves pushed him towards rocks.","He lost his net.","He fell asleep.","He caught too many fish."],a:0},
{q:"Which adjectives describe the boat in the correct order?",o:["old, wooden","wooden, old","old wood","wood, old"],a:0},
{q:"What caused the light?",o:["tiny glow-producing creatures","the moon","a lighthouse","another boat"],a:0},
{q:"How did the light help Omar?",o:["It showed him a safe passage.","It warmed him.","It attracted fish.","It called his father."],a:0},
{q:"Where is the climax of the story?",o:["when the sea explodes with light","in the first sentence","the next morning","when Saber tells the legend"],a:0}],
open:[{q:"Identify the problem, the climax and the resolution in the story.",a:"Problem: Omar's engine stops and the waves push him towards the rocks. Climax: the sea suddenly glows with blue light. Resolution: he uses the light to row to safety and the village believes the legend."},
{q:"How does the writer create tension in the story?",a:"By describing dark waves, sharp rocks, a stopped engine and Omar's wildly beating heart just before the surprise of the glowing sea."}]}
];
const GRAMMAR=[
{id:"s3u4g1",title:"Order of Adjectives",ar:"ترتيب الصفات",video:"u4g1",blocks:[
{type:"intro",en:"When we use several adjectives before a noun, they usually follow a fixed order. *Opinion* adjectives come before *fact* adjectives.",ar:"لما نستخدم كذا صفة قبل الاسم بيبقى ليها ترتيب ثابت: صفات الرأي الأول وبعدين صفات الحقيقة."},
{type:"table",title:"OSASCOMP",head:["Order","Type","Example"],rows:[["1","Opinion","beautiful, magnificent"],["2","Size","huge, tiny"],["3","Age","old, young"],["4","Shape","round, long"],["5","Colour","blue, yellow"],["6","Origin","Egyptian, Japanese"],["7","Material","wooden, plastic"],["8","Purpose","fishing (boat), diving (mask)"]],neg:-1},
{type:"uses",title:"Examples · أمثلة",ar:"",items:[["🐋","opinion + size + colour","a magnificent huge grey whale",""],["⛵","age + material + purpose","an old wooden fishing boat",""],["🐠","size + colour + origin","a small yellow Red Sea fish",""],["🧥","opinion + age + material","a lovely old silk scarf",""]]},
{type:"tip",en:"We rarely use more than three adjectives before one noun. Use *and* between two colours: *a black and white fish*.",ar:"غالبًا مش أكتر من ٣ صفات. وبين لونين نستخدم and."},
{type:"list",title:"Common mistakes · أخطاء شائعة",items:["✘ a wooden old boat → ✔ an old wooden boat","✘ a blue beautiful sea → ✔ a beautiful blue sea","✘ an Egyptian big statue → ✔ a big Egyptian statue"]}],
ex:[{type:"mcq",title:"Choose the correct order",ar:"اختار الترتيب الصح",items:[
{q:"We sailed in ____ boat.",o:["an old wooden fishing","a wooden old fishing","a fishing old wooden","an old fishing wooden"],a:0},
{q:"I saw ____ whale.",o:["a magnificent huge grey","a grey huge magnificent","a huge magnificent grey","a magnificent grey huge"],a:0},
{q:"She bought ____ scarf.",o:["a beautiful red silk","a silk red beautiful","a red beautiful silk","a beautiful silk red"],a:0},
{q:"They found ____ vase.",o:["a small ancient Egyptian","an Egyptian small ancient","an ancient small Egyptian","a small Egyptian ancient"],a:0},
{q:"He has ____ table.",o:["a lovely round wooden","a wooden round lovely","a round lovely wooden","a lovely wooden round"],a:0}]},
{type:"fill",title:"Put the adjectives in order",ar:"رتّب الصفات",items:[
{q:"a ____ fish (yellow / small / beautiful)",a:"beautiful small yellow"},
{q:"an ____ ship (Italian / old / huge)",a:"huge old Italian"},
{q:"a ____ mask (diving / new / black)",a:"new black diving"}]}]},
{id:"s3u4g2",title:"Compound Adjectives",ar:"الصفات المركبة",video:"u4g2",blocks:[
{type:"intro",en:"A *compound adjective* is made of two or more words, usually joined by a *hyphen*, and it describes a noun: *a slow-moving turtle*.",ar:"الصفة المركبة من كلمتين أو أكتر بينهم شرطة (-) وبتوصف اسم."},
{type:"table",title:"Common patterns · الأشكال",head:["Pattern","Example","Meaning"],rows:[["adj + V-ing","slow-moving, good-looking","بيتحرك ببطء"],["adv/adj + p.p.","well-known, brightly-coloured","معروف / ملوّن بألوان زاهية"],["noun + V-ing","glow-producing, record-breaking","بيطلع ضوء / بيكسر الرقم"],["number + noun","a two-hour trip, a ten-year-old boy","رحلة ساعتين / ولد ١٠ سنين"],["adj + noun-ed","long-nosed, blue-eyed","بوز طويل / عيون زرقا"]],neg:-1},
{type:"uses",title:"Rules · قواعد",ar:"",items:[["➖","Hyphen before the noun","a well-known diver","قبل الاسم بشرطة"],["🔢","No plural with numbers","a ten-year-old boy (not years)","مفيش s"],["↔️","After the verb (often no hyphen)","The diver is well known.","بعد الفعل"],["🧩","Make your own","a sun-warmed beach","اعمل صفتك"]]},
{type:"tip",en:"With numbers, the noun stays *singular*: *a five-star hotel*, *a three-day trip* — NOT *five-stars*, *three-days*.",ar:"مع الأرقام الاسم يفضل مفرد."},
{type:"list",title:"Common mistakes · أخطاء شائعة",items:["✘ a two-hours trip → ✔ a two-hour trip","✘ a slow moving turtle → ✔ a slow-moving turtle","✘ a well-know diver → ✔ a well-known diver"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"We went on a ____ boat trip.",o:["three-hour","three-hours","three hour's","three-houred"],a:0},
{q:"Turtles are ____ animals.",o:["slow-moving","slow-moved","slowly-move","slow-move"],a:0},
{q:"Jacques Cousteau was a ____ ocean explorer.",o:["well-known","well-knowing","good-known","well-know"],a:0},
{q:"The deep sea has many ____ creatures.",o:["glow-producing","glow-produced","glowing-produce","produce-glowing"],a:0},
{q:"Writing a research paper is a ____ task.",o:["time-consuming","time-consumed","consuming-time","time-consume"],a:0}]},
{type:"fill",title:"Make a compound adjective",ar:"كوّن صفة مركبة",items:[
{q:"a girl who is ten years old → a ____ girl",a:"ten-year-old"},
{q:"a fish with a long nose → a ____ fish",a:"long-nosed"},
{q:"a reef with bright colours → a ____ reef",a:"brightly-coloured|brightly coloured|bright-coloured|brightly-colored|brightly colored|bright-colored|colourful|colorful"}]}]}
];
const VSTUDY={fam:[["magnify","magnificent (adj) · magnificence (n)"],["danger","endangered (adj) · dangerous (adj) · endanger (v)"],["disrupt","disruption (n) · disruptive (adj)"],["hazard","hazardous (adj)"],["dedicate","dedicated (adj) · dedication (n)"],["invade","invasive (adj) · non-invasive (adj) · invasion (n)"],["estimate","underestimate (v) · overestimate (v)"],["conserve","conservation (n)"],["tense","tension (n)"],["pollute","pollution (n) · pollutant (n) · polluted (adj)"]],
preps:[["🐠","be home to","The reef is home to many species."],["🕸️","be entangled in","A turtle was entangled in a net."],["⚠️","be in danger of","Many species are in danger of extinction."],["🛡️","protect from","Reefs protect the coast from waves."],["💪","struggle to","The whale struggled to breathe."],["🎯","be dedicated to","They are dedicated to marine conservation."]],
confuse:[["endangered / dangerous","endangered = مهدد · dangerous = خطير"],["sea / ocean","sea أصغر وجزء من ocean"],["fish / fishes","fish جمعها fish غالبًا"],["legend / myth","legend = أسطورة ممكن ليها أصل · myth = خرافة"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"Plastic is a serious ____ to sea life. (hazardous)",o:["hazard","hazardous","hazardously","hazards'"],a:0},
{q:"Noise causes ____ to whales' communication. (disrupt)",o:["disruption","disrupt","disruptive","disrupted"],a:0},
{q:"The Red Sea is home ____ many species.",o:["to","for","of","with"],a:0},
{q:"Many turtles are in danger ____ extinction.",o:["of","from","in","with"],a:0},
{q:"Overfishing ____ many species. (danger)",o:["endangers","dangerous","endangered","danger"],a:0},
{q:"The view was ____ . (magnify)",o:["magnificent","magnify","magnificence","magnificently"],a:0}]}]};
const WRITING={
narrative:{title:"A Short Story: A Day at Sea",ar:"قصة قصيرة: يوم في البحر",type:"Short story · 120–150 words",plan:[["🏝️","Setting & character","Where, when, who","المكان والشخصية"],["⚠️","Problem","Something goes wrong","المشكلة"],["😬","Tension & climax","Add surprise","التوتر والذروة"],["✅","Resolution","How it ends + lesson","النهاية"]],
model:"It was a bright, windy morning in Hurghada when Salma, a fifteen-year-old diver, joined her first deep-water trip. The water was crystal-clear, and colourful fish danced around the magnificent coral reef. Suddenly, Salma noticed something strange: a young sea turtle was entangled in an old fishing net and was struggling to reach the surface. Her heart pounded. She was running low on air, and the instructor was far away. Calmly, she signalled for help, took out her small diving knife and carefully cut the net. For a terrible moment the turtle did not move. Then, with one powerful kick, it swam towards the light. Back on the boat, everyone cheered. Salma learned that day that a small, brave action can save a life, and she has volunteered for beach clean-ups ever since."},
essay:{title:"Descriptive Paragraph: An Underwater Scene",ar:"فقرة وصفية: منظر تحت المية",type:"Paragraph · 6–8 lines",plan:[["👀","Sight","Colours and shapes","اللي بتشوفه"],["🔊","Sound & feeling","Calm, silence, cold","الأصوات والإحساس"],["🔗","Compound adjectives","At least three","٣ صفات مركبة"],["❤️","Your feeling","End with emotion","مشاعرك"]],
model:"As I dived beneath the surface, I entered a silent, magical world. A magnificent coral reef stretched below me, covered with bright-red, purple and yellow corals. Hundreds of small, silver fish moved together like a shining cloud, while a slow-moving turtle glided past me without fear. Long-nosed fish searched the sand for food, and a shy, blue-spotted ray rested on the sea floor. The only sound was my own breathing. I felt calm, tiny and grateful to be a guest in this breathtaking world."},
english:{title:"For and Against: Tourism in the Red Sea",ar:"مع وضد: السياحة في البحر الأحمر",type:"Discussion paragraph · 6–8 lines",plan:[["👍","Advantages","Jobs, income, awareness","المميزات"],["👎","Disadvantages","Damage to reefs","العيوب"],["⚖️","Balance","Your opinion","رأيك"],["🛡️","Solution","Eco-friendly tourism","الحل"]],
model:"Tourism in the Red Sea has both advantages and disadvantages. On the one hand, it brings money and creates thousands of jobs for local people. It also helps visitors appreciate the beauty of marine life. On the other hand, careless divers, boat anchors and plastic waste can damage fragile coral reefs. In my opinion, tourism should continue, but it must become eco-friendly. Diving centres should use fixed moorings, limit visitor numbers in sensitive areas and teach every tourist to look but not touch."},
orderParas:["It was a bright, windy morning in Hurghada when Salma joined her first deep-water trip.","Suddenly, she noticed a young sea turtle entangled in an old fishing net.","Calmly, she signalled for help and carefully cut the net.","With one powerful kick, the turtle swam towards the light, and everyone cheered."],
theory:[{q:"The most exciting moment of a story is the ____ .",o:["climax","setting","title","resolution"],a:0},
{q:"Which describes how the problem is solved?",o:["resolution","setting","hook","character"],a:0},
{q:"Which sentence adds tension?",o:["Her heart pounded as the air ran low.","It was a nice day.","She liked fish.","The sea is blue."],a:0},
{q:"Which is a correctly formed compound adjective?",o:["a three-day trip","a three-days trip","a three day's trip","a trip three-day"],a:0},
{q:"Which adjective order is correct?",o:["a beautiful old wooden boat","a wooden old beautiful boat","an old beautiful wooden boat","a beautiful wooden old boat"],a:0}]};
const GAMES={pairs:[["🪸","coral reef"],["⚠️","endangered"],["🕸️","entangled"],["☣️","hazardous"],["✨","glow-producing"],["🐉","legend"]],
spell:[["🤩","magnificent"],["⚠️","endangered"],["🚫","disrupt"],["☣️","hazardous"],["🕸️","entangled"],["💪","struggle"],["🎶","haunting"],["🎯","dedicated"],["📉","underestimate"],["🐉","legend"],["😬","tension"],["🐋","whale"],["🐬","dolphin"],["🤿","diver"]],
speed:[["an old wooden boat",true],["a wooden old boat",false],["a beautiful blue sea",true],["a blue beautiful sea",false],["a two-hour trip",true],["a two-hours trip",false],["a well-known diver",true],["a well-know diver",false],["a slow-moving turtle",true],["a slow moving-turtle",false],["a magnificent huge grey whale",true],["a grey huge magnificent whale",false]]};
const TEST={title:"Unit 4 Test",minutes:50,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"Sea turtles are ____ ; they may disappear if we don't protect them.",o:["endangered","magnificent","dedicated","haunting"],a:0},
{q:"A dolphin was ____ in an old fishing net.",o:["entangled","disrupted","underestimated","dedicated"],a:0},
{q:"Plastic waste is ____ to marine life.",o:["hazardous","magnificent","non-invasive","haunting"],a:0},
{q:"Noise from ships can ____ whales' communication.",o:["disrupt","struggle","glow","dedicate"],a:0},
{q:"If we keep polluting the sea, we'll be in ____ water.",o:["deep","high","cold","shallow"],a:0},
{q:"Never ____ the power of the ocean.",o:["underestimate","undergo","understand","underline"],a:0},
{q:"We sailed in ____ boat.",o:["an old wooden fishing","a wooden old fishing","a fishing wooden old","an old fishing wooden"],a:0},
{q:"We went on a ____ trip to the islands.",o:["two-day","two-days","two day's","two-dayed"],a:0},
{q:"Turtles are ____ animals.",o:["slow-moving","slow-moved","slowly-moving","slow move"],a:0},
{q:"She is a ____ marine scientist.",o:["well-known","well-knowing","well-knew","good-known"],a:0}]},
{id:"s2",icon:"🔤",title:"Word formation",ar:"كوّن الكلمة الصح",qs:[
{q:"The view of the reef was ____ . (magnify)",o:["magnificent","magnificence","magnify","magnificently"],a:0},
{q:"Overfishing ____ many species. (danger)",o:["endangers","dangerous","endangered","dangerously"],a:0},
{q:"Marine ____ is everyone's responsibility. (conserve)",o:["conservation","conserve","conservative","conserved"],a:0}]},
{id:"s3",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["The dugong, sometimes called the 'sea cow', is a gentle, slow-moving mammal that feeds on seagrass in the shallow waters of the Red Sea. It can grow to three metres long and live for more than seventy years. Sadly, dugongs are now endangered. Many become entangled in fishing nets, while others are hit by fast boats. The loss of seagrass meadows, caused by pollution and coastal building, has also reduced their food. Egyptian marine scientists have started a non-invasive programme to count and track dugongs using drones, so they do not disturb the animals. Local fishermen have been trained to report sightings and to release any dugong caught in their nets."],qs:[
{q:"What do dugongs eat?",o:["seagrass","fish","coral","plankton"],a:0},
{q:"How long can a dugong live?",o:["more than seventy years","seven years","seventeen years","two hundred years"],a:0},
{q:"Which is NOT mentioned as a threat?",o:["hunting by sharks","fishing nets","fast boats","loss of seagrass"],a:0},
{q:"Why do scientists use drones?",o:["so they don't disturb the animals","to catch dugongs","to feed them","to film tourists"],a:0},
{t:"open",q:"How are local fishermen helping to protect dugongs?",a:"They have been trained to report sightings and to release any dugong caught in their nets.",m:1}]},
{id:"s4",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct translation: «الشعاب المرجانية موطن لآلاف الكائنات البحرية.»",o:["Coral reefs are home to thousands of sea creatures.","Sea creatures build homes for coral reefs.","Thousands of reefs are homes.","Coral reefs are dangerous to sea creatures."],a:0},
{t:"open",q:"Translate into Arabic: 'Careless tourism can be hazardous to fragile coral reefs.'",a:"يمكن أن تكون السياحة غير المسؤولة خطرًا على الشعاب المرجانية الهشة.",m:1}]},
{id:"s5",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{t:"open",q:"How did Abbé Faria first make contact with Edmond?",a:"Edmond heard a steady scratching sound under the floor; it was Faria digging an escape tunnel that had reached Edmond's cell by mistake. They dug towards each other and met.",m:1}]},
{id:"s6",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a short story (120–150 words) about an adventure at sea. Include a problem, tension, a climax and a resolution, and use at least three compound adjectives.",a:"Model plan: setting + character → problem → tension → climax → resolution + lesson.",m:4}]}]};
window.SCHOOL.sec3.units[4]={n:4,title:"Marine Life",ar:"الحياة البحرية",icon:"🐋",
 intro:"الشعاب المرجانية، عمالقة المحيط، أسرار الأعماق، وأساطير البحر — مع ترتيب الصفات والصفات المركبة وكتابة القصة القصيرة.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
