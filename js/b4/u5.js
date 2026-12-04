/* Skolish · تانية بكالوريا · Term 1 · Unit 5 — original Skolish content */
(function(){
const W={
"greenhouse effect":{e:"🌡️",pos:"n",ar:"ظاهرة الاحتباس الحراري / الصوبة",def:"the warming of the Earth when gases in the atmosphere trap heat",ex:"The greenhouse effect is growing stronger because of human activity.",exAr:"ظاهرة الصوبة بتزيد بسبب نشاط الإنسان."},
trap:{e:"🪤",pos:"v",ar:"يحبس",def:"to keep something in a place so it cannot escape",ex:"Carbon dioxide traps heat in the atmosphere.",exAr:"ثاني أكسيد الكربون بيحبس الحرارة في الغلاف الجوي."},
emissions:{e:"🏭",pos:"n",ar:"انبعاثات",def:"gases released into the air, especially from factories and vehicles",ex:"Cities must cut carbon emissions.",exAr:"المدن لازم تقلل انبعاثات الكربون."},
biodiversity:{e:"🦋",pos:"n",ar:"التنوع البيولوجي",def:"the variety of plant and animal life in an area",ex:"Coral reefs are rich in biodiversity.",exAr:"الشعاب المرجانية غنية بالتنوع البيولوجي."},
acidification:{e:"🧪",pos:"n",ar:"تحمّض",def:"the process of becoming more acidic, for example the oceans",ex:"Ocean acidification damages coral and shellfish.",exAr:"تحمض المحيطات بيضر الشعاب والقواقع."},
consensus:{e:"🤝",pos:"n",ar:"إجماع",def:"general agreement among a group of people",ex:"There is a scientific consensus that the climate is warming.",exAr:"فيه إجماع علمي إن المناخ بيسخن."},
arid:{e:"🏜️",pos:"adj",ar:"جاف / قاحل",def:"very dry, with little rain",ex:"Fertile land is becoming increasingly arid.",exAr:"الأرض الخصبة بتبقى جافة أكتر وأكتر.",ant:"fertile"},
adaptation:{e:"🦎",pos:"n",ar:"تكيّف",def:"changing to suit new conditions",ex:"Farmers need adaptation strategies, such as drought-resistant seeds.",exAr:"الفلاحين محتاجين استراتيجيات تكيف زي بذور بتستحمل الجفاف."},
renewable:{e:"♻️",pos:"adj",ar:"متجدد",def:"(of energy) that comes from sources that are never used up",ex:"Renewable energy comes from the sun, wind and water.",exAr:"الطاقة المتجددة جاية من الشمس والهوا والمية."},
photovoltaic:{e:"☀️",pos:"adj",ar:"كهروضوئي (ألواح شمسية)",def:"changing sunlight directly into electricity",ex:"Photovoltaic panels cover the roofs of the new school.",exAr:"الألواح الكهروضوئية مغطية أسطح المدرسة الجديدة."},
harness:{e:"🪢",pos:"v",ar:"يستغل / يسخّر",def:"to control and use the natural force of something",ex:"Wind turbines harness the energy of the wind.",exAr:"توربينات الرياح بتسخر طاقة الهوا."},
turbine:{e:"🌬️",pos:"n",ar:"توربينة",def:"a machine with blades that turn to produce electricity",ex:"Hundreds of turbines stand along the Red Sea coast.",exAr:"مئات التوربينات واقفة على ساحل البحر الأحمر."},
geothermal:{e:"🌋",pos:"adj",ar:"حراري أرضي",def:"using the natural heat from inside the Earth",ex:"Geothermal energy uses the Earth's heat.",exAr:"الطاقة الحرارية الأرضية بتستخدم حرارة باطن الأرض."},
intermittency:{e:"⏯️",pos:"n",ar:"التقطّع / عدم الاستمرارية",def:"the fact that something stops and starts, like solar power at night",ex:"Battery storage may solve the intermittency of solar power.",exAr:"تخزين البطاريات ممكن يحل مشكلة تقطع الطاقة الشمسية."},
sustainable:{e:"🌱",pos:"adj",ar:"مستدام",def:"able to continue without harming the environment or future generations",ex:"We need a sustainable way to produce energy.",exAr:"محتاجين طريقة مستدامة لإنتاج الطاقة."},
awareness:{e:"💡",pos:"n",ar:"وعي",def:"knowing about and understanding an issue",ex:"The campaign raised awareness of plastic pollution.",exAr:"الحملة رفعت الوعي بتلوث البلاستيك."},
initiative:{e:"🚀",pos:"n",ar:"مبادرة",def:"a plan or programme introduced to achieve a specific goal",ex:"The 'Plant a Tree' initiative reached every governorate.",exAr:"مبادرة «ازرع شجرة» وصلت كل محافظة."},
efficiency:{e:"⚙️",pos:"n",ar:"كفاءة",def:"using resources well without wasting them",ex:"LED lights improve energy efficiency.",exAr:"لمبات الليد بتحسن كفاءة الطاقة."},
recycling:{e:"🔄",pos:"n",ar:"إعادة تدوير",def:"converting waste into reusable materials or products",ex:"Recycling reduces the waste sent to landfills.",exAr:"إعادة التدوير بتقلل الزبالة اللي بتروح المدافن."},
determination:{e:"🔥",pos:"n",ar:"عزيمة / إصرار",def:"a strong will to finish a task in spite of difficulties",ex:"With determination, the team cleaned the whole beach.",exAr:"بالعزيمة، الفريق نضف الشط كله."},
collective:{e:"👥",pos:"adj",ar:"جماعي",def:"done by a group of people together",ex:"Climate change needs collective action.",exAr:"تغير المناخ محتاج تحرك جماعي.",ant:"individual"},
innovation:{e:"🛠️",pos:"n",ar:"ابتكار",def:"a new idea, method or device",ex:"Students built an innovation: a cheap solar water heater.",exAr:"الطلاب عملوا ابتكار: سخان مية شمسي رخيص."}
};
const X={glacier:{e:"🧊",ar:"نهر جليدي",def:"a large mass of ice that moves slowly",ex:"Glaciers are melting faster than ever."},
"fossil fuel":{e:"🛢️",ar:"وقود أحفوري",def:"fuel such as coal, oil or gas formed from ancient plants and animals",ex:"Burning fossil fuels releases carbon dioxide."},
drought:{e:"🌵",ar:"جفاف",def:"a long period with little or no rain",ex:"The drought destroyed many crops."},
habitat:{e:"🏞️",ar:"موطن طبيعي",def:"the natural home of an animal or plant",ex:"Rising temperatures are shifting habitats."},
landfill:{e:"🗑️",ar:"مدفن نفايات",def:"a place where waste is buried",ex:"Most plastic ends up in landfills."},
leaflet:{e:"📄",ar:"منشور / مطوية",def:"a printed sheet of paper giving information",ex:"A leaflet should end with a clear call to action."},
"coral bleaching":{e:"🪸",ar:"ابيضاض الشعاب",def:"when coral turns white because the water is too warm",ex:"Coral bleaching threatens the Red Sea reefs."},
volunteer:{e:"🙋",ar:"متطوع",def:"a person who works without being paid",ex:"Volunteers plant trees every Friday."}};
const VOCAB=[
{t:"Lesson 1 · The Climate Crisis",ar:"أزمة المناخ",keys:["greenhouse effect","trap","emissions","biodiversity","acidification","consensus","arid","adaptation"]},
{t:"Lesson 2 · Renewable Energy",ar:"الطاقة المتجددة",keys:["renewable","photovoltaic","harness","turbine","geothermal","intermittency","sustainable"]},
{t:"Lesson 3 · Greening Projects in Egypt",ar:"مشروعات خضراء في مصر",keys:["awareness","initiative","efficiency","recycling"]},
{t:"Lesson 4 · Individual and Collective Actions",ar:"التحرك الفردي والجماعي",keys:["determination","collective","innovation"]}
];
const READING=[
{id:"b4u5r1",kind:"read",title:"A Blanket Around the Earth",ar:"بطانية حوالين الأرض",g:"f",lines:[
["Imagine sleeping under a thin blanket on a cold night; you stay comfortably warm.","تخيل إنك نايم تحت بطانية خفيفة في ليلة برد؛ بتفضل دافي ومرتاح."],
["The Earth's atmosphere works in a similar way, because certain gases trap some of the sun's heat.","الغلاف الجوي للأرض بيشتغل بنفس الطريقة، لأن غازات معينة بتحبس جزء من حرارة الشمس."],
["This natural greenhouse effect makes life on our planet possible.","ظاهرة الصوبة الطبيعية دي هي اللي بتخلي الحياة على كوكبنا ممكنة."],
["However, burning fossil fuels has added huge amounts of carbon dioxide to the air.","لكن حرق الوقود الأحفوري زوّد كميات ضخمة من ثاني أكسيد الكربون في الهوا."],
["As a result, the blanket has become thicker, and the planet is warming too quickly.","ونتيجة لكده، البطانية بقت أتقل، والكوكب بيسخن بسرعة زيادة."],
["Due to rising temperatures, glaciers are melting and sea levels are rising.","بسبب ارتفاع الحرارة، الأنهار الجليدية بتدوب ومستوى البحر بيعلى."],
["The oceans absorb extra carbon dioxide; consequently, they are becoming more acidic.","المحيطات بتمتص ثاني أكسيد كربون زيادة؛ وبالتالي بتبقى أكثر حمضية."],
["Ocean acidification and warmer water threaten coral reefs and their rich biodiversity.","تحمض المحيطات والمية الأدفى بيهددوا الشعاب المرجانية وتنوعها البيولوجي الغني."],
["There is now a strong scientific consensus that human activity is the main cause.","دلوقتي فيه إجماع علمي قوي إن نشاط الإنسان هو السبب الرئيسي."]],
qs:[{q:"Why does the writer compare the atmosphere to a blanket?",o:["Because certain gases trap heat.","Because it is soft.","Because it is thin.","Because it is cold."],a:0},
{q:"Why is the natural greenhouse effect important?",o:["It makes life on Earth possible.","It melts glaciers.","It causes storms.","It creates fossil fuels."],a:0},
{q:"What has made the 'blanket' thicker?",o:["burning fossil fuels","planting trees","ocean waves","solar panels"],a:0},
{q:"Which connector in the text is followed by a noun phrase?",o:["Due to","consequently","because","As a result"],a:0},
{q:"What happens to the oceans when they absorb extra CO₂?",o:["They become more acidic.","They become colder.","They dry up.","They become fresh water."],a:0},
{q:"'Consensus' means ____ .",o:["general agreement","strong disagreement","a type of gas","a hurricane"],a:0}],
open:[{q:"Explain one cause and two effects of global warming mentioned in the text, using cause-and-effect connectors.",a:"Because people burn fossil fuels, more carbon dioxide traps heat. As a result, glaciers are melting and sea levels are rising; moreover, oceans are becoming more acidic, which threatens coral reefs."},
{q:"JRE: Should governments invest urgently in reducing emissions?",a:"Judgment: Yes. Reasoning: The damage is already happening and gets harder to reverse over time. Evidence: Rising temperatures are melting glaciers and acidifying oceans, which threatens biodiversity and coastal cities."}]},
{id:"b4u5r2",kind:"listen",title:"Sun and Wind in Egypt",ar:"الشمس والهوا في مصر",g:"m",lines:[
["Egypt is one of the sunniest countries on Earth, with more than three thousand hours of sunshine a year.","مصر من أكتر البلاد المشمسة على الأرض، بأكتر من تلات آلاف ساعة شمس في السنة."],
["Huge solar parks now use photovoltaic panels to convert sunlight into electricity.","حدائق شمسية ضخمة دلوقتي بتستخدم ألواح كهروضوئية علشان تحول ضوء الشمس لكهربا."],
["Along the Red Sea coast, rows of turbines harness strong, steady winds.","على ساحل البحر الأحمر، صفوف من التوربينات بتسخر رياح قوية ومنتظمة."],
["The main challenge is intermittency: the sun sets and the wind sometimes stops.","التحدي الرئيسي هو التقطع: الشمس بتغيب والهوا ساعات بيقف."],
["Battery storage might solve this problem, but it is still expensive.","تخزين البطاريات ممكن يحل المشكلة دي، بس لسه غالي."],
["Even so, renewable energy is the most sustainable path for the future.","ومع ذلك، الطاقة المتجددة هي الطريق الأكثر استدامة للمستقبل."]],
qs:[{q:"How many hours of sunshine does Egypt get a year?",o:["more than three thousand","three hundred","thirty","one thousand"],a:0},
{q:"Photovoltaic panels convert sunlight into ____ .",o:["electricity","fossil fuel","coal","natural gas"],a:0},
{q:"Where are the wind turbines?",o:["along the Red Sea coast","in the Delta","in Cairo","in Siwa only"],a:0},
{q:"What is 'intermittency'?",o:["Power stops when the sun sets or wind stops.","Power is always available.","Panels are expensive.","Turbines are noisy."],a:0},
{q:"The modal 'might' in 'Battery storage might solve this problem' shows ____ .",o:["possibility","strong necessity","past habit","permission"],a:0}]},
{id:"b4u5r3",kind:"listen",title:"The Bottle Bricks Project",ar:"مشروع طوب الزجاجات",g:"f",lines:[
["In a village near Fayoum, a group of secondary students noticed plastic bottles everywhere.","في قرية جنب الفيوم، مجموعة من طلاب الثانوي لاحظوا زجاجات بلاستيك في كل حتة."],
["They started an initiative to fill old bottles with sand and use them as building bricks.","بدأوا مبادرة إنهم يملوا الزجاجات القديمة رمل ويستخدموها طوب للبنا."],
["Every Friday, volunteers collected bottles and recorded how many they had recycled.","كل جمعة، المتطوعين كانوا بيجمعوا زجاجات ويسجلوا عددها."],
["Within six months, they had built a small shaded reading corner for children.","في خلال ست شهور، كانوا بنوا ركن قراية صغير بضل للأطفال."],
["The project raised awareness and showed that collective action can change a whole village.","المشروع رفع الوعي ووضح إن التحرك الجماعي ممكن يغير قرية كاملة."]],
qs:[{q:"What problem did the students notice?",o:["plastic bottles everywhere","no schools","lack of water","traffic"],a:0},
{q:"What did they use the bottles for?",o:["building bricks","flower pots","lamps","toys"],a:0},
{q:"How did they measure their success?",o:["They recorded how many bottles they recycled.","They counted tourists.","They asked the government.","They didn't measure it."],a:0},
{q:"What did they build?",o:["a shaded reading corner","a hospital","a bridge","a football pitch"],a:0},
{q:"The project shows that ____ .",o:["collective action can change a village","plastic is useful in food","villages don't need help","only governments can help"],a:0}]},
{id:"b4u5r4",kind:"read",title:"Me or Us?",ar:"أنا ولا إحنا؟",g:"m",lines:[
["Some people argue that individual actions are too small to stop climate change.","فيه ناس بتقول إن التصرفات الفردية صغيرة أوي علشان توقف تغير المناخ."],
["After all, one person switching off a light cannot balance a power station.","في الآخر، شخص واحد بيطفي نور مش هيعادل محطة كهربا."],
["Large changes, such as clean transport and renewable power plants, must come from governments and companies.","التغييرات الكبيرة، زي المواصلات النظيفة ومحطات الطاقة المتجددة، لازم تيجي من الحكومات والشركات."],
["However, institutions respond to people's choices and demands.","لكن المؤسسات بتستجيب لاختيارات الناس ومطالبهم."],
["When thousands of families use energy efficiently, demand falls significantly.","لما آلاف الأسر يستخدموا الطاقة بكفاءة، الطلب بيقل بشكل ملحوظ."],
["When young people always choose reusable bottles, shops usually offer more of them.","لما الشباب يختاروا دايمًا زجاجات بتتعاد، المحلات عادةً بتوفر منها أكتر."],
["Therefore, individual and collective actions are not opposites; they support each other.","وبالتالي، التحرك الفردي والجماعي مش عكس بعض؛ دول بيكملوا بعض."],
["We should never wait for others to start: every successful initiative began with a few determined people.","المفروض عمرنا ما نستنى غيرنا يبدأ: كل مبادرة ناجحة بدأت بكام شخص عندهم عزيمة."]],
qs:[{q:"What do some people argue?",o:["Individual actions are too small.","Governments do nothing.","Climate change isn't real.","Lights cause pollution."],a:0},
{q:"According to the writer, large changes must come from ____ .",o:["governments and companies","children only","tourists","farmers only"],a:0},
{q:"Why do individual choices matter?",o:["Institutions respond to people's choices and demands.","They are always enough alone.","They cost nothing.","Nobody notices them."],a:0},
{q:"'Usually' and 'always' are adverbs of ____ .",o:["frequency","degree","place","manner"],a:0},
{q:"'Significantly' in the text is an adverb of ____ .",o:["degree","frequency","time","place"],a:0},
{q:"The writer's conclusion is that individual and collective actions ____ .",o:["support each other","are opposites","are useless","are the same thing"],a:0}],
open:[{q:"Identify the counter-argument in the text and how the writer refutes it.",a:"Counter-argument: individual actions are too small to stop climate change. Refutation: institutions respond to people's choices, so when many people act, demand changes significantly and companies follow."},
{q:"JRE: Can young people make a real difference to their communities' environment?",a:"Judgment: Yes. Reasoning: Their collective efforts and choices influence others and institutions. Evidence: Students near Fayoum recycled bottles into bricks and built a reading corner, raising awareness across the village."}]}
];
const GRAMMAR=[
{id:"b4u5g1",title:"Cause & Effect Connectors",ar:"أدوات السبب والنتيجة",video:"u5g1",blocks:[
{type:"intro",en:"Cause-and-effect connectors explain *why* something happens and *what* happens as a result. Notice what comes after each one: a *clause* or a *noun phrase*.",ar:"أدوات السبب والنتيجة بتوضح ليه حاجة بتحصل وإيه نتيجتها. ركّز إيه اللي بييجي بعدها: جملة كاملة ولا اسم."},
{type:"table",title:"Cause · السبب",head:["Connector","Followed by","Example"],rows:[["because / since / as","clause (S + V)","Since the planet is warming, glaciers are melting."],["because of / due to / owing to","noun phrase / V-ing","Due to changing rainfall, land is becoming arid."],["The reason for … is …","noun","The reason for the floods is heavy rain."]],neg:-1},
{type:"uses",title:"Effect · النتيجة",ar:"",items:[["➡️","so","It was hot, so crops failed.","قبلها فصلة"],["🔚","therefore / consequently / as a result","Heat is increasing; therefore, crop yields are falling.","أول الجملة + فصلة"],["🔗","lead to / result in / cause","Emissions lead to global warming.","فعل + اسم"],["📌","result from","Warming results from emissions.","السبب بعدها"]]},
{type:"tip",en:"*because* + clause, but *because of* + noun: *because of the heat* ✔ — *because of it is hot* ✘. *Due to* is followed by a noun phrase.",ar:"because + جملة · because of / due to + اسم. result in = بيؤدي لـ، result from = ناتج عن."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Which connector is followed by a noun phrase? → due to","Rewrite: 'The ice melts. Sea levels rise.' → Because the ice melts, sea levels rise. / The ice melts; as a result, sea levels rise.","Use at least two cause-and-effect connectors in your argument."]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"Which connector is followed by a noun phrase?",o:["due to","because","since","therefore"],a:0},
{q:"____ the planet is warming, glaciers are melting faster than ever.",o:["Since","Due to","Because of","Owing to"],a:0},
{q:"Extreme heat is increasing; ____, crop yields are falling.",o:["therefore","because","due to","since"],a:0},
{q:"____ changing rainfall patterns, many fertile regions are becoming arid.",o:["Due to","Because","Since","As"],a:0},
{q:"____ the extreme heat, crops failed.",o:["Because of","Because","Since","So"],a:0},
{q:"Burning fossil fuels ____ higher temperatures.",o:["leads to","results from","is due","because"],a:0},
{q:"Coral bleaching ____ warmer sea water.",o:["results from","results in","leads to","causes"],a:0}]},
{type:"fill",title:"Rewrite / complete",ar:"أعد الكتابة أو كمّل",items:[
{q:"The ice melts. Sea levels rise. → ____ the ice melts, sea levels rise.",a:"Because|As|Since|When|If|Whenever|Once"},
{q:"Habitats are shifting. ____, many species struggle to adapt.",a:"As a result|Therefore|Consequently|As a consequence|Thus|So|Hence"},
{q:"The drought happened. Crops died. → Crops died because ____ the drought.",a:"of"}]}]},
{id:"b4u5g2",title:"Modals + Adverbs of Degree & Frequency",ar:"الأفعال الناقصة وظروف الدرجة والتكرار",video:"u5g2",blocks:[
{type:"intro",en:"In arguments and leaflets we use *modals* to express necessity, recommendation and possibility, and *adverbs* to show how much and how often.",ar:"في المقالات والمطويات بنستخدم الأفعال الناقصة علشان نعبر عن الضرورة والنصيحة والاحتمال، والظروف علشان نقول قد إيه وكل قد إيه."},
{type:"table",title:"Modals · الأفعال الناقصة",head:["Meaning","Modal","Example"],rows:[["Strong necessity","must / have to","Governments must cut emissions now."],["Recommendation","should / ought to","Schools should consider installing solar panels."],["Possibility (not certain)","may / might / could","Battery storage might solve intermittency."],["Ability","can","Recycling can reduce waste."]],neg:-1},
{type:"uses",title:"Adverbs · الظروف",ar:"",items:[["📶","Degree","significantly, greatly, considerably, slightly, extremely","قد إيه"],["🔁","Frequency","always, usually, often, sometimes, rarely, never","كل قد إيه"],["📍","Position","Volunteers regularly meet. / Egypt has significantly expanded clean energy.","قبل الفعل الأساسي"],["⚠️","With be","Solar power is usually cheaper at midday.","بعد be"]]},
{type:"tip",en:"Modals are followed by the *bare infinitive*: *should consider* ✔, *should to consider* ✘, *should considers* ✘.",ar:"بعد الـ modal مصدر من غير to ومن غير s."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Schools ______ consider installing solar panels. (recommendation) → should","A modal expressing strong necessity → must","Recycling can ______ reduce waste. (adverb of degree) → significantly","Volunteers ______ meet to clean the area. (adverb of frequency) → regularly / often"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"Schools ____ consider installing solar panels. (recommendation)",o:["should","might","can't","needn't"],a:0},
{q:"Battery storage technology ____ solve intermittency, but this is not certain.",o:["might","must","has to","should"],a:0},
{q:"A modal expressing strong necessity is ____ .",o:["must","may","could","might"],a:0},
{q:"Egypt has ____ expanded clean-energy projects. (degree)",o:["significantly","always","never","sometimes"],a:0},
{q:"Volunteers ____ meet to clean the local area. (frequency)",o:["regularly","significantly","slightly","greatly"],a:0},
{q:"You should ____ off the lights when you leave.",o:["switch","to switch","switches","switching"],a:0}]},
{type:"fill",title:"Complete",ar:"كمّل",items:[
{q:"Recycling can ____ (adverb of degree) reduce waste sent to landfills.",a:"greatly|significantly|considerably|really|largely|dramatically"},
{q:"Community volunteers ____ (adverb of frequency) plant trees in the neighbourhood.",a:"often|regularly|usually|always|sometimes|frequently|occasionally"},
{q:"Every citizen ____ (necessity) save water during the summer.",a:"must|should"}]}]}
];
const VSTUDY={fam:[["emit","emissions (n)"],["diverse","biodiversity (n) · diversity (n)"],["acid","acidic (adj) · acidification (n)"],["adapt","adaptation (n) · adaptable (adj)"],["renew","renewable (adj) · renewal (n)"],["sustain","sustainable (adj) · sustainability (n)"],["aware","awareness (n) · unaware (adj)"],["efficient","efficiency (n) · efficiently (adv) · inefficient (adj)"],["recycle","recycling (n) · recyclable (adj)"],["determine","determination (n) · determined (adj)"],["innovate","innovation (n) · innovative (adj)"],["urgent","urgency (n) · urgently (adv)"]],
preps:[["🌡️","contribute to","Emissions contribute to global warming."],["🦎","adapt to","Species struggle to adapt to new temperatures."],["💡","raise awareness of","The campaign raised awareness of recycling."],["🔄","convert … into","Panels convert sunlight into electricity."],["🔗","lead to / result in","Deforestation leads to biodiversity loss."],["📌","depend on","Farming depends on regular rainfall."]],
confuse:[["result in / result from","result in = بيؤدي لـ (السبب أولًا) · result from = ناتج عن (النتيجة أولًا)"],["because / because of","because + جملة · because of + اسم"],["effective / efficient","effective = بيجيب نتيجة · efficient = بيجيبها من غير هدر"],["individual / collective","individual = فردي · collective = جماعي"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"Investment in clean transport may improve environmental ____ . (sustain)",o:["sustainability","sustain","sustainable","sustainably"],a:0},
{q:"The campaign raised public ____ of climate change. (aware)",o:["awareness","aware","awarely","unaware"],a:0},
{q:"LED lights use energy more ____ . (efficient)",o:["efficiently","efficient","efficiency","inefficient"],a:0},
{q:"Species struggle to adapt ____ rising temperatures.",o:["to","for","with","on"],a:0},
{q:"Solar panels convert sunlight ____ electricity.",o:["into","from","at","by"],a:0},
{q:"The students showed great ____ to finish the project. (determine)",o:["determination","determined","determine","determining"],a:0}]}]};
const WRITING={
narrative:{title:"Leaflet: Save Energy at Home",ar:"مطوية توعوية",type:"Leaflet · 100–130 words",plan:[["📣","Headline","Short, catchy title","عنوان جذاب"],["❓","Problem","Why it matters (cause & effect)","المشكلة وليه مهمة"],["✅","Tips","3–4 clear actions with modals","نصايح واضحة"],["👉","Call to action","Tell readers what to do now","ادعُ القارئ يتحرك"]],
model:"💡 SWITCH OFF, SAVE MORE!\nDid you know that most of Egypt's electricity still comes from fossil fuels? Because burning these fuels releases carbon dioxide, every wasted kilowatt contributes to global warming.\nWhat can your family do?\n• You should switch off lights and chargers when you leave a room.\n• Replace old bulbs with LED lights; they use significantly less energy.\n• Set your air conditioner to 24°C instead of 18°C.\n• Always dry clothes in the sun rather than in a dryer.\nSmall habits can greatly reduce your bills and your carbon footprint.\nJoin our 'Green Home Challenge' this month — start today, and share your savings with your class!"},
essay:{title:"Argumentative Essay: Renewable Energy",ar:"مقال حِجاجي: الطاقة المتجددة",type:"Argumentative essay · 150–180 words",plan:[["🎯","Claim","Clear position in the introduction","رأيك الواضح"],["🧱","Reasons + evidence","Use cause & effect connectors","أسباب ودليل"],["⚖️","Counter-argument","Acknowledge and refute","اعترف وفنّد"],["🏁","Conclusion","Restate + recommendation (should)","تلخيص وتوصية"]],
model:"As the climate crisis becomes more serious, many people ask whether Egypt should invest heavily in renewable energy. In my view, it must do so urgently.\n\nFirstly, Egypt has an enormous natural advantage. Because the country receives more than three thousand hours of sunshine a year and strong winds along the Red Sea, solar and wind power can be produced at a low cost. As a result, the country could reduce its dependence on imported fuel.\n\nSecondly, renewable energy cuts emissions. Burning fossil fuels leads to air pollution and global warming; therefore, replacing them with clean power protects both public health and the environment.\n\nSome critics argue that solar and wind energy are unreliable due to intermittency. This is a fair concern; however, battery storage and a mix of different sources can greatly reduce the problem.\n\nIn conclusion, renewable energy is not only possible but necessary. The government should continue expanding solar and wind projects, and citizens should support them by using energy efficiently."},
english:{title:"Proposal: A Greening Project for Your Area",ar:"مقترح مشروع أخضر",type:"Proposal · 120–150 words",plan:[["🎯","Aim","The problem and the goal","الهدف"],["🛠️","Plan","What, who, when","الخطة"],["✅","Realistic?","Evidence it can work","دليل إنه ممكن"],["📏","Measuring success","Numbers you will track","هتقيس النجاح إزاي"]],
model:"Aim\nOur neighbourhood produces large amounts of plastic waste, which blocks drains and pollutes the canal. This proposal aims to reduce plastic waste by 30% within six months.\n\nPlan\nWe will set up recycling points beside three schools and the local market. Student volunteers will collect bottles every Friday, and a local recycling company has agreed to buy them.\n\nWhy it is realistic\nA similar initiative in a nearby village recycled more than 10,000 bottles in its first year. Moreover, the project needs only cheap bins and volunteers' time.\n\nMeasuring success\nVolunteers will weigh the plastic collected each week and record it in a shared spreadsheet. We will also photograph the canal every month to compare its condition.\n\nWith determination and collective action, our area can become cleaner and healthier."},
orderParas:["Many people ask whether Egypt should invest in renewable energy; in my view, it must do so urgently.","Because Egypt receives so much sunshine and wind, clean power can be produced at a low cost.","Some critics argue that renewable energy is unreliable; however, storage can greatly reduce the problem.","In conclusion, the government should expand clean energy, and citizens should use energy efficiently."],
theory:[{q:"A leaflet should usually include a clear ____ .",o:["call to action","fictional climax","dialogue","secret"],a:0},
{q:"In an argumentative essay, you should state the counter-argument and ____ .",o:["refute it","ignore it","repeat it","agree completely"],a:0},
{q:"Which sentence shows a recommendation?",o:["Schools should install solar panels.","Solar panels might be expensive.","Solar panels were installed.","Solar panels are blue."],a:0},
{q:"Which connector is best for showing a result?",o:["Consequently,","Although,","Despite","Unless"],a:0},
{q:"A proposal should explain how you will ____ .",o:["measure success","tell a story","describe your feelings only","list your hobbies"],a:0}]};
const GAMES={pairs:[["🌡️","greenhouse effect"],["🏭","emissions"],["🦋","biodiversity"],["🌬️","turbine"],["🔄","recycling"],["🚀","initiative"]],
spell:[["🪤","trap"],["🏭","emissions"],["🦋","biodiversity"],["🤝","consensus"],["🏜️","arid"],["🦎","adaptation"],["♻️","renewable"],["🪢","harness"],["🌬️","turbine"],["🌱","sustainable"],["💡","awareness"],["🚀","initiative"],["⚙️","efficiency"],["🔥","determination"],["🛠️","innovation"]],
speed:[["Due to the heat, crops failed.",true],["Due to it was hot, crops failed.",false],["Because of the drought, rivers dried up.",true],["Because the drought, rivers dried up.",false],["Schools should consider solar panels.",true],["Schools should to consider solar panels.",false],["Emissions lead to global warming.",true],["Emissions result from global warming.",false],["Volunteers regularly plant trees.",true],["Volunteers plant regularly trees.",false],["Battery storage might solve the problem.",true],["Battery storage might solves the problem.",false]]};
const TEST={title:"Unit 5 Test",minutes:50,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"The greenhouse effect happens when gases in the atmosphere ____ heat.",o:["trap","recycle","remove","divide"],a:0},
{q:"The variety of plant and animal life in an area is ____ .",o:["biodiversity","intensity","fraction","consensus"],a:0},
{q:"A general agreement is a ____ .",o:["consensus","hurricane","fraction","bleaching"],a:0},
{q:"Geothermal energy uses ____ .",o:["the Earth's heat","moving water","sunlight","coal"],a:0},
{q:"A plan introduced to achieve a goal is an ____ .",o:["initiative","emission","efficiency","awareness"],a:0},
{q:"Meeting present needs without harming future generations is ____ .",o:["sustainability","urgency","bleaching","loss aversion"],a:0},
{q:"Which connector is followed by a noun phrase?",o:["due to","because","since","therefore"],a:0},
{q:"Extreme heat is increasing; ____, crop yields are falling.",o:["therefore","because","due to","since"],a:0},
{q:"Schools ____ consider installing solar panels. (recommendation)",o:["should","might","can't","needn't"],a:0},
{q:"Volunteers ____ meet to clean the local area. (frequency)",o:["regularly","significantly","greatly","slightly"],a:0}]},
{id:"s2",icon:"🔤",title:"Word formation",ar:"كوّن الكلمة الصح",qs:[
{q:"Investment in clean transport may improve environmental ____ . (sustain)",o:["sustainability","sustainable","sustain","sustained"],a:0},
{q:"The campaign raised ____ of recycling. (aware)",o:["awareness","aware","unaware","awarely"],a:0},
{q:"The team showed great ____ . (determine)",o:["determination","determined","determine","determinedly"],a:0}]},
{id:"s3",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["Egypt has significantly expanded its clean-energy projects in recent years. One of the largest solar parks in the world now stands near Aswan, where thousands of photovoltaic panels convert sunlight into electricity. Wind farms along the Gulf of Suez harness some of the strongest and most regular winds in the region. Because these sources produce no emissions while working, they help reduce air pollution and support Egypt's climate goals. However, experts warn that renewable energy alone is not enough. Homes and factories must also use energy more efficiently, and communities should support local initiatives such as recycling and tree planting. As a result, climate action needs both large national projects and everyday individual choices."],qs:[
{q:"Where is one of the world's largest solar parks?",o:["near Aswan","in Cairo","in Alexandria","in Sinai only"],a:0},
{q:"What do wind farms along the Gulf of Suez use?",o:["strong, regular winds","sunlight","coal","the Nile"],a:0},
{q:"Why do these sources reduce air pollution?",o:["They produce no emissions while working.","They are cheap.","They are far from cities.","They use fossil fuels."],a:0},
{q:"What do experts say is also necessary?",o:["using energy more efficiently","closing factories","stopping recycling","building more coal plants"],a:0},
{t:"open",q:"True or False? Justify: 'Experts believe renewable energy alone can solve the climate problem.'",a:"False. Experts warn that renewable energy alone is not enough; efficiency and local initiatives are also needed.",m:1}]},
{id:"s4",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct translation: «بسبب تغير أنماط سقوط الأمطار، تصبح مناطق خصبة كثيرة أكثر جفافًا.»",o:["Due to changing rainfall patterns, many fertile regions are becoming more arid.","Rain is falling more often in fertile regions.","Fertile regions cause rainfall to change.","Many arid regions are becoming fertile."],a:0},
{t:"open",q:"Translate into Arabic: 'Collective action can significantly reduce the effects of climate change.'",a:"يمكن أن يقلل العمل الجماعي من آثار تغير المناخ بشكل ملحوظ.",m:1}]},
{id:"s5",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{t:"open",q:"What do the iguanodons prove, and how does Summerlee's reaction show that his position has changed?",a:"They prove that prehistoric animals really survive on the plateau, so Challenger was right. Summerlee stops arguing, looks amazed and finally admits, 'You were right.'",m:1},
{t:"open",q:"What does Malone see from the top of the tree, and why is it important?",a:"He sees a large central lake and, on the far side, cliffs with caves and a thin line of smoke. The smoke suggests fire, which means people or human-like creatures live on the plateau.",m:1}]},
{id:"s6",icon:"⚖️",title:"JRE",ar:"حُكم – تبرير – دليل",qs:[
{t:"open",q:"JRE: Should governments invest urgently in renewable energy?",a:"Judgment: Yes. Reasoning: Burning fossil fuels leads to emissions and global warming, while clean energy reduces them. Evidence: Egypt's solar park near Aswan and wind farms on the Gulf of Suez produce electricity without emissions while working.",m:2}]},
{id:"s7",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a 150–180-word argumentative essay: 'Individual actions are too small to tackle climate change.' Do you agree? State a clear claim, acknowledge an opposing view and use at least two cause-and-effect connectors.",a:"Model plan: Claim (disagree: individual + collective actions support each other) → Reasons with connectors (because, as a result) → Counter-argument (institutions matter most) + refutation → Conclusion with a recommendation (should).",m:4}]}]};
window.SCHOOL.bac2.units[5]={n:5,title:"The Greenhouse Effect",ar:"ظاهرة الاحتباس الحراري",icon:"🌍",
 intro:"أزمة المناخ، الطاقة المتجددة، المشروعات الخضراء في مصر، والتحرك الفردي والجماعي — مع أدوات السبب والنتيجة والأفعال الناقصة وظروف الدرجة والتكرار.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
