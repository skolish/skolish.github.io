/* Skolish · تانية ثانوي عام · Term 1 · Unit 2 — original Skolish content */
(function(){
const W={
entrepreneur:{e:"🧑‍💼",pos:"n",ar:"رائد أعمال",def:"a person who starts a business and takes financial risks to make a profit",ex:"Young entrepreneurs are changing Egypt's economy.",exAr:"رواد الأعمال الشباب بيغيّروا اقتصاد مصر."},
startup:{e:"🚀",pos:"n",ar:"شركة ناشئة",def:"a new, small company, often based on a new idea",ex:"Her startup delivers fresh vegetables from farms to homes.",exAr:"شركتها الناشئة بتوصّل خضار طازة من المزارع للبيوت."},
capital:{e:"💵",pos:"n",ar:"رأس مال",def:"money used to start a business or to invest",ex:"Bank Misr was founded with completely Egyptian capital.",exAr:"بنك مصر اتأسس برأس مال مصري بالكامل."},
founder:{e:"🏗️",pos:"n",ar:"مؤسِّس",def:"a person who starts an organization or company",ex:"Talaat Harb was the founder of Bank Misr.",exAr:"طلعت حرب كان مؤسس بنك مصر.",syn:"establisher"},
institution:{e:"🏛️",pos:"n",ar:"مؤسسة",def:"a large, important organization such as a bank or university",ex:"Cairo University is a respected national institution.",exAr:"جامعة القاهرة مؤسسة وطنية محترمة."},
commitment:{e:"💯",pos:"n",ar:"التزام / تفاني",def:"staying dedicated and working hard to achieve something, even when it is difficult",ex:"Building a company needs years of commitment.",exAr:"بناء شركة محتاج سنين التزام."},
inspire:{e:"💡",pos:"v",ar:"يُلهم",def:"to make someone feel that they want to do something and can do it",ex:"His success story inspired many young people.",exAr:"قصة نجاحه ألهمت شباب كتير."},
risk:{e:"🎲",pos:"n / v",ar:"مخاطرة / يخاطر",def:"the possibility of losing something; to take that chance",ex:"Every entrepreneur has to take some risks.",exAr:"كل رائد أعمال لازم ياخد شوية مخاطرة."},
setback:{e:"🧱",pos:"n",ar:"انتكاسة / عقبة",def:"a problem that delays progress",ex:"Losing the first investor was a serious setback.",exAr:"خسارة أول مستثمر كانت انتكاسة كبيرة."},
pitch:{e:"🎤",pos:"n / v",ar:"عرض تقديمي للمستثمرين",def:"a short, persuasive talk to win investors or customers",ex:"She gave a three-minute pitch to the investors.",exAr:"قدّمت عرض تلات دقايق للمستثمرين."},
investor:{e:"🤑",pos:"n",ar:"مستثمر",def:"a person who puts money into a business to make a profit",ex:"Investors asked how the startup would make money.",exAr:"المستثمرين سألوا الشركة الناشئة هتكسب فلوس إزاي."},
inventory:{e:"📋",pos:"n",ar:"مخزون / جرد",def:"a list or count of all the goods a business has for sale",ex:"The app helps small shops track their inventory.",exAr:"التطبيق بيساعد المحلات الصغيرة تتابع مخزونها."},
tutoring:{e:"👩‍🏫",pos:"n",ar:"دروس خصوصية / تعليم فردي",def:"helping someone learn one-on-one",ex:"Online tutoring is popular among secondary students.",exAr:"الدروس الأونلاين منتشرة بين طلاب الثانوي."},
rental:{e:"🔑",pos:"n / adj",ar:"إيجار / تأجير",def:"paying to use something for a short time",ex:"Her clothing rental service reduces fashion waste.",exAr:"خدمة تأجير الهدوم بتاعتها بتقلل هدر الموضة."},
investment:{e:"📊",pos:"n",ar:"استثمار",def:"putting money into something to get a profit later",ex:"The government is encouraging investment in villages.",exAr:"الحكومة بتشجّع الاستثمار في القرى."},
boost:{e:"🚀",pos:"v / n",ar:"يعزّز / يرفع",def:"to increase or improve something",ex:"Local crafts have boosted family incomes.",exAr:"الحرف المحلية رفعت دخل الأسر.",syn:"increase"},
notable:{e:"⭐",pos:"adj",ar:"ملحوظ / بارز",def:"important or interesting enough to be noticed",ex:"The village has made notable progress in exports.",exAr:"القرية حققت تقدّم ملحوظ في التصدير."},
organic:{e:"🍃",pos:"adj",ar:"عضوي",def:"grown without artificial chemicals",ex:"Organic figs from Marsa Matrouh are exported abroad.",exAr:"التين العضوي من مرسى مطروح بيتصدّر برّه."},
heritage:{e:"🏺",pos:"n",ar:"تراث",def:"traditions and skills passed down from the past",ex:"Hand weaving is part of our heritage.",exAr:"النسيج اليدوي جزء من تراثنا."},
pesticides:{e:"🧴",pos:"n",ar:"مبيدات",def:"chemicals used to kill insects that damage crops",ex:"The figs are grown without pesticides.",exAr:"التين بيتزرع من غير مبيدات."},
perseverance:{e:"🧗",pos:"n",ar:"مثابرة",def:"continuing to try even when something is difficult",ex:"Perseverance turned his small shop into a big company.",exAr:"المثابرة حوّلت محله الصغير لشركة كبيرة.",syn:"persistence"},
ambition:{e:"🏔️",pos:"n",ar:"طموح",def:"a strong wish to succeed",ex:"Her ambition is to export Egyptian products worldwide.",exAr:"طموحها تصدّر منتجات مصرية للعالم كله."}
};
const X={
profit:{e:"💹",ar:"ربح",def:"money you gain after paying all costs",ex:"The startup made its first profit last month."},
loan:{e:"🏦",ar:"قرض",def:"money borrowed that must be paid back",ex:"He took a small loan from the bank."},
customer:{e:"🛍️",ar:"عميل / زبون",def:"a person who buys goods or services",ex:"Happy customers return again."},
competitor:{e:"🥊",ar:"منافس",def:"a person or company trying to win against others",ex:"Their competitor copied the idea."},
packaging:{e:"📦",ar:"تغليف",def:"the materials used to wrap products",ex:"Eco-friendly packaging is made from paper."},
flax:{e:"🌿",ar:"الكتان",def:"a plant used to make linen cloth and oil",ex:"Shubra Mellas is famous for flax."},
"think outside the box":{e:"📦",ar:"يفكر خارج الصندوق",def:"to think in a new, creative way",ex:"Successful startups think outside the box."},
"business email":{e:"📧",ar:"إيميل رسمي للعمل",def:"a formal message for professional purposes",ex:"Start a business email with 'Dear Mr. …'."}
};
const VOCAB=[
{t:"Lesson 1 · Inspiring Entrepreneurs",ar:"رواد أعمال ملهمين",keys:["entrepreneur","startup","capital","founder","institution","commitment","inspire","risk","setback"]},
{t:"Lesson 2 · Startup Pitch Competition",ar:"مسابقة عروض الشركات الناشئة",keys:["pitch","investor","inventory","tutoring","rental"]},
{t:"Lesson 3 · Past Perfect in Context",ar:"الماضي التام في سياق",keys:["perseverance","ambition"]},
{t:"Lesson 4 · Small Places, Big Impact",ar:"أماكن صغيرة وأثر كبير",keys:["investment","boost","notable","organic","heritage","pesticides"]}
];
const READING=[
{id:"s2u2r1",kind:"read",title:"A Bank Built on a Dream",ar:"بنك اتبنى على حلم",g:"m",lines:[
["In the early twentieth century, almost all banks in Egypt were controlled by foreign institutions.","في أوائل القرن العشرين، تقريبًا كل البنوك في مصر كانت تحت سيطرة مؤسسات أجنبية."],
["Talaat Harb believed that Egypt could never be truly independent without its own national economy.","طلعت حرب كان مؤمن إن مصر عمرها ما هتبقى مستقلة بجد من غير اقتصاد وطني بتاعها."],
["Before he founded Bank Misr in 1920, he had written books and articles encouraging Egyptians to invest in their country.","قبل ما يأسس بنك مصر سنة ١٩٢٠، كان كتب كتب ومقالات بيشجّع المصريين يستثمروا في بلدهم."],
["He had also travelled from city to city, persuading ordinary people to buy shares, because foreign banks had refused to support him.","وكمان كان لف من مدينة لمدينة يقنع الناس العادية يشتروا أسهم، لأن البنوك الأجنبية كانت رفضت تدعمه."],
["The bank was built with completely Egyptian capital, which was a notable achievement at that time.","البنك اتبنى برأس مال مصري بالكامل، وده كان إنجاز ملحوظ في الوقت ده."],
["Later, it helped to establish Egyptian companies in textiles, aviation and even filmmaking.","بعد كده ساعد في تأسيس شركات مصرية في النسيج والطيران وحتى صناعة الأفلام."],
["His story shows that success needs vision, commitment and the courage to take risks.","قصته بتوضّح إن النجاح محتاج رؤية والتزام وشجاعة إنك تخاطر."],
["Young entrepreneurs today have resources he could only dream of, but the values behind success have not changed.","رواد الأعمال الشباب النهارده عندهم إمكانيات هو كان بيحلم بيها بس، لكن القيم اللي ورا النجاح ماتغيّرتش."]],
qs:[{q:"Who controlled most banks in Egypt in the early twentieth century?",o:["foreign institutions","the Egyptian government","Talaat Harb","farmers"],a:0},
{q:"What had Talaat Harb done before founding Bank Misr?",o:["He had written books and articles encouraging investment.","He had worked in a foreign bank for years.","He had lived abroad.","He had made films."],a:0},
{q:"Why did he travel from city to city?",o:["to persuade people to buy shares","to sell textiles","to make films","to study abroad"],a:0},
{q:"Bank Misr was built with ____ capital.",o:["completely Egyptian","foreign","mixed","government"],a:0},
{q:"Which sectors did Bank Misr help to develop?",o:["textiles, aviation and filmmaking","tourism only","oil and gas","farming only"],a:0},
{q:"Which sentence contains the past perfect?",o:["Foreign banks had refused to support him.","The bank was built with Egyptian capital.","His story shows that success needs vision.","Young entrepreneurs today have resources."],a:0}],
open:[{q:"What qualities helped Talaat Harb succeed?",a:"Vision, commitment, patriotism, perseverance and the courage to take risks when foreign banks refused to help."},
{q:"Is it easier to be an entrepreneur today than in Talaat Harb's time? Why?",a:"In some ways yes, because young people have the internet, funding and training; but they still need the same values: vision, commitment and courage."}]},
{id:"s2u2r2",kind:"listen",title:"Three Startup Pitches",ar:"تلات عروض لشركات ناشئة",g:"f",lines:[
["Pitch one: 'Restaurants throw away tons of food every day. Our AI system predicts how much food they need, so waste falls by forty per cent. We need fifty thousand dollars.'","العرض الأول: «المطاعم بترمي أطنان أكل كل يوم. نظام الذكاء الاصطناعي بتاعنا بيتوقع هما محتاجين قد إيه، فالهدر بيقل ٤٠٪. محتاجين ٥٠ ألف دولار.»"],
["Pitch two: 'Many students struggle with maths. Our platform offers one-on-one online tutoring with university students for a small monthly fee.'","العرض التاني: «طلاب كتير بيتعبوا في الرياضيات. منصتنا بتقدّم دروس أونلاين فردية مع طلاب جامعة باشتراك شهري بسيط.»"],
["'Our target market is secondary school students in Upper Egypt.'","«سوقنا المستهدف طلاب الثانوي في الصعيد.»"],
["Pitch three: 'Fast fashion is harming the planet. Our clothing rental service lets you wear designer clothes for an evening and send them back.'","العرض التالت: «الموضة السريعة بتأذي الكوكب. خدمة تأجير الهدوم بتاعتنا بتخليك تلبس هدوم مصممين لليلة وترجّعها.»"],
["'Our unique selling point is that every item is cleaned with eco-friendly products.'","«ميزتنا الفريدة إن كل قطعة بتتنضف بمنتجات صديقة للبيئة.»"]],
qs:[{q:"What problem does the first startup solve?",o:["food waste in restaurants","traffic jams","expensive clothes","maths problems"],a:0},
{q:"How much funding does the first entrepreneur need?",o:["fifty thousand dollars","five thousand dollars","fifteen thousand dollars","fifty million dollars"],a:0},
{q:"Who are the tutors on the second platform?",o:["university students","retired teachers","robots","parents"],a:0},
{q:"What is the target market of the second startup?",o:["secondary school students in Upper Egypt","primary pupils in Cairo","university students abroad","teachers"],a:0},
{q:"What is the third startup's unique selling point?",o:["every item is cleaned with eco-friendly products","clothes are free","it sells cheap shoes","it has shops everywhere"],a:0}]},
{id:"s2u2r3",kind:"listen",title:"Omar's Eco-Packaging Story",ar:"قصة عمر وتغليفه الصديق للبيئة",g:"m",lines:[
["Omar Khalil studied environmental engineering at Alexandria University.","عمر خليل درس هندسة بيئية في جامعة إسكندرية."],
["He had seen plastic bags floating in the sea since he was a child, and this inspired his startup.","كان بيشوف أكياس بلاستيك عايمة في البحر من وهو صغير، وده ألهمه يعمل شركته."],
["By the age of twenty-five, he had developed boxes and cups made from sugarcane waste.","وهو عنده ٢٥ سنة، كان طوّر علب وكوبايات معمولة من مخلفات قصب السكر."],
["Within a year, his products had been used in more than fifty cafés.","في خلال سنة، منتجاته كانت اتستخدمت في أكتر من ٥٠ كافيه."],
["Several agreements had already been signed before investors offered him funding.","كان فيه كذا اتفاقية اتمضت قبل ما المستثمرين يعرضوا عليه تمويل."],
["He says the most important lesson he had learned before turning thirty was never to give up after a setback.","بيقول إن أهم درس كان اتعلمه قبل ما يتم التلاتين إنه مايستسلمش أبدًا بعد أي عقبة."]],
qs:[{q:"What did Omar study?",o:["environmental engineering","business management","computer science","marketing"],a:0},
{q:"What inspired his startup?",o:["plastic bags floating in the sea","a TV programme","his father's company","a teacher"],a:0},
{q:"What were his boxes and cups made from?",o:["sugarcane waste","plastic","glass","metal"],a:0},
{q:"Within a year, his products had been used in ____ .",o:["more than fifty cafés","five cafés","fifty countries","one restaurant"],a:0},
{q:"What had happened before investors offered funding?",o:["Several agreements had been signed.","His company had closed.","He had moved to Europe.","He had failed to sell anything."],a:0}]},
{id:"s2u2r4",kind:"read",title:"Villages That Mean Business",ar:"قرى بتعرف تشتغل",g:"f",lines:[
["More than half of Egypt's population lives in about 4,700 villages, so rural development is vital for the national economy.","أكتر من نص سكان مصر عايشين في حوالي ٤٧٠٠ قرية، علشان كده تنمية الريف أساسية للاقتصاد الوطني."],
["Many villages have become famous for a special product or craft that boosts family incomes.","قرى كتير بقت مشهورة بمنتج أو حرفة مميزة بتزوّد دخل الأسر."],
["Near Marsa Matrouh, farmers grow organic figs using only rainwater and no pesticides, and their fruit is exported to Europe.","جنب مرسى مطروح، الفلاحين بيزرعوا تين عضوي بمية المطر بس ومن غير مبيدات، وفاكهتهم بتتصدّر لأوروبا."],
["In Aswan, one village owns hundreds of thousands of date palms, and its people make baskets and furniture from palm leaves.","في أسوان، قرية فيها مئات الآلاف من النخل، وأهلها بيعملوا سبت وموبيليا من الجريد."],
["In Gharbia, a village has been producing flax for generations and now exports it to China and Belgium.","في الغربية، قرية بتنتج كتان من أجيال ودلوقتي بتصدّره للصين وبلجيكا."],
["The government has introduced programmes that allow small factories to be set up at home, and young people are being trained in marketing and processing.","الحكومة عملت برامج بتسمح إن مصانع صغيرة تتعمل في البيوت، والشباب بيتدربوا على التسويق والتصنيع."],
["These villages prove that heritage and modern business can grow together.","القرى دي بتثبت إن التراث والبيزنس الحديث ممكن يكبروا مع بعض."]],
qs:[{q:"About how many villages are there in Egypt?",o:["4,700","470","47,000","47"],a:0},
{q:"How are the figs near Marsa Matrouh grown?",o:["with rainwater and no pesticides","with chemical fertilizers","in greenhouses","with river water"],a:0},
{q:"What do people in the Aswan village make from palm leaves?",o:["baskets and furniture","clothes","paper","boats"],a:0},
{q:"Where is flax from the Gharbia village exported?",o:["to China and Belgium","to Kenya","to the USA","to Sudan"],a:0},
{q:"The word 'heritage' means ____ .",o:["traditions passed down from the past","modern technology","money","pesticides"],a:0},
{q:"The main idea of the text is that ____ .",o:["villages can combine heritage and modern business to boost the economy","villages should be replaced by cities","only big factories help the economy","farming is no longer useful"],a:0}],
open:[{q:"Why is the government focusing on villages for economic growth?",a:"Because more than half of the population lives in villages, and supporting local crafts and small factories creates jobs and increases family incomes."},
{q:"Choose one village from the text and explain how it helps the local and national economy.",a:"The flax village in Gharbia provides jobs and income for local families and earns foreign currency for Egypt by exporting flax to China and Belgium."}]}
];
const GRAMMAR=[
{id:"s2u2g1",title:"Past Perfect (Active)",ar:"الماضي التام المبني للمعلوم",video:"u2g1",blocks:[
{type:"intro",en:"We use the past perfect (*had + p.p.*) for an action that happened *before another action* in the past. The earlier action takes the past perfect; the later one takes the past simple.",ar:"الماضي التام (had + التصريف التالت) لحدث حصل قبل حدث تاني في الماضي: الأقدم بالماضي التام والأحدث بالماضي البسيط."},
{type:"table",title:"Form · التكوين",head:["","Form","Example"],rows:[["✔ Positive","S + had + p.p.","She had saved enough money."],["✘ Negative","S + hadn't + p.p.","They hadn't heard of the company."],["❓ Question","Had + S + p.p. … ?","Had he signed the contract?"]],neg:1},
{type:"uses",title:"Time words · كلمات الربط",ar:"",items:[["⏮️","before / after","After he had graduated, he started a company.","قبل / بعد"],["⏳","by the time","By the time investors arrived, he had built a prototype.","لما (بحلول)"],["⚡","when / as soon as","When I arrived, the meeting had started.","لما / أول ما"],["🧠","already / just / never … before","She had never flown before 2020.","بالفعل / لسه / عمره ما"]]},
{type:"tip",en:"With *after*, the past perfect goes with the first action: *After he had finished, he left.* With *before*, it goes with the earlier action: *He had finished before he left.*",ar:"بعد after: الفعل اللي بعدها ماضي تام · قبل before: الفعل اللي بعدها ماضي بسيط."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["By the age of 25, Omar ______ his own startup. → had developed","Rewrite: First he saved money; then he started a business. (After) → After he had saved money, he started a business.","Before launching his app, he ______ (test) it for months. → had tested","She was tired because she ______ (work) all day. → had worked"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"By the age of 25, Omar ____ his own startup.",o:["had developed","has developed","develops","is developed"],a:0},
{q:"When I arrived at the meeting, it ____ .",o:["had already started","has already started","already starts","was already start"],a:0},
{q:"After she ____ the contract, she called her investors.",o:["had signed","has signed","signs","had sign"],a:0},
{q:"He ____ a business plan before he asked for a loan.",o:["had written","has written","writes","had wrote"],a:0},
{q:"They were tired because they ____ all night.",o:["had worked","have worked","work","had work"],a:0},
{q:"By the time investors offered funding, he ____ strong partnerships.",o:["had built","has built","builds","was built"],a:0},
{q:"____ you ever pitched an idea before you joined the competition?",o:["Had","Have","Did","Were"],a:0},
{q:"She ____ never travelled abroad before she won the prize.",o:["had","has","was","did"],a:0}]},
{type:"fill",title:"Use the past perfect",ar:"استخدم الماضي التام",items:[
{q:"Before launching his app, he ____ (test) it for months.",a:"had tested|'d tested"},
{q:"By the age of 25, Omar ____ (develop) a small startup.",a:"had developed|'d developed"},
{q:"When the bank opened, people ____ already ____ (buy) shares.",a:"had / bought"}]}]},
{id:"s2u2g2",title:"Past Perfect Passive",ar:"الماضي التام المبني للمجهول",video:"u2g2",blocks:[
{type:"intro",en:"We use the past perfect passive (*had been + p.p.*) for an action done to the subject *before* another past action, when the doer is unknown or unimportant.",ar:"الماضي التام المبني للمجهول (had been + التصريف التالت) لحاجة اتعملت قبل حدث تاني في الماضي والفاعل مش مهم."},
{type:"table",title:"Active → Passive",head:["Active","Passive"],rows:[["They had signed several agreements.","Several agreements had been signed."],["Someone had banned plastic bags.","Plastic bags had been banned."],["They hadn't tested the product.","The product hadn't been tested."],["Had they chosen the winner?","Had the winner been chosen?"]],neg:2},
{type:"uses",title:"Common phrases",ar:"",items:[["📝","had been signed","The contract had been signed before noon.","كان اتمضى"],["🚫","had been banned","Single-use plastics had been banned in some cities.","كان اتمنع"],["🏆","had been chosen","The winner had been chosen before we arrived.","كان اتختار"],["📦","had been delivered","The orders had been delivered by 9 a.m.","كانت اتسلمت"]]},
{type:"tip",en:"*had been* is the same for all subjects: *it had been*, *they had been*. Don't write *had being* or *have been* for the past.",ar:"had been ثابتة مع كل الفاعلين — مفيش had being."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Many single-use plastics ______ in some cities before his products reached the market. → had been banned","Within a year, his products ______ in more than fifty cafés. → had been used","Several agreements ______ (sign) before he received funding. → had been signed"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"Many single-use plastics ____ in some cities before his products reached the market.",o:["had been banned","were banning","have banned","are banning"],a:0},
{q:"Within a year, his products ____ in more than fifty cafés.",o:["had been used","were using","had used","have used"],a:0},
{q:"His team proudly said they ____ eco-friendly boxes and cups.",o:["had designed","had been designed","were designed","are designed"],a:0},
{q:"When we arrived, the winner ____ .",o:["had already been chosen","had already chosen","has already been chosen","already chose"],a:0},
{q:"The orders ____ before the shop opened.",o:["had been delivered","had delivered","have been delivered","delivers"],a:0},
{q:"____ the contract been signed before the meeting?",o:["Had","Has","Was","Did"],a:0}]},
{type:"fill",title:"Past perfect active or passive",ar:"ماضي تام معلوم ولا مجهول",items:[
{q:"Several agreements ____ (sign) before he received funding.",a:"had been signed"},
{q:"His vision ____ (recognize) both in Egypt and abroad by 2024.",a:"had been recognized|had been recognised"},
{q:"By 2020, she ____ (open) three branches.",a:"had opened|'d opened"}]}]}
];
const VSTUDY={fam:[["enterprise","entrepreneur (n) · entrepreneurial (adj)"],["found","founder (n) · foundation (n)"],["institute","institution (n) · institutional (adj)"],["commit","commitment (n) · committed (adj)"],["inspire","inspiration (n) · inspiring (adj)"],["risk","risky (adj)"],["invest","investor (n) · investment (n)"],["rent","rental (n/adj)"],["note","notable (adj) · notably (adv)"],["organ","organic (adj)"],["persevere","perseverance (n)"],["ambition","ambitious (adj)"]],
preps:[["💵","invest in","She invested in a small bakery."],["💡","be inspired by","He was inspired by Talaat Harb."],["🎲","take a risk","Entrepreneurs must take risks."],["🧗","succeed in","She succeeded in winning funding."],["📈","depend on","Startups depend on good ideas."],["🛑","give up","Never give up after a setback."]],
confuse:[["had done / had been done","had done = معلوم (هو عمل) · had been done = مجهول (اتعمل)"],["by the time / until","by the time = بحلول الوقت اللي · until = لحد ما"],["capital (money) / capital (city)","capital = رأس مال أو عاصمة حسب السياق"],["investor / investment","investor = الشخص · investment = الاستثمار"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"Talaat Harb's story is a great ____ for young people. (inspire)",o:["inspiration","inspire","inspiring","inspired"],a:0},
{q:"Starting a business without a plan is very ____ . (risk)",o:["risky","risk","risked","riskily"],a:0},
{q:"She is a very ____ young woman with big dreams. (ambition)",o:["ambitious","ambition","ambitiously","ambitions"],a:0},
{q:"He invested all his savings ____ the project.",o:["in","on","at","for"],a:0},
{q:"She was inspired ____ her grandmother's craft.",o:["by","from","with","of"],a:0},
{q:"Success depends ____ hard work and good ideas.",o:["on","in","from","to"],a:0}]}]};
const WRITING={
narrative:{title:"Business Email: Requesting Information",ar:"إيميل عمل: طلب معلومات",type:"Business email · 150–180 words",plan:[["📌","Subject line","Short and clear","العنوان"],["👔","Formal greeting","Dear Mr. / Ms. …","تحية رسمية"],["🎯","Purpose + request","I am writing to… / Could you please…","الغرض والطلب"],["🙏","Polite closing","I look forward to… / Best regards","ختام مهذب"]],
model:"Subject: Request for Information – Young Entrepreneurs Training Programme\n\nDear Ms. Farouk,\n\nI hope this email finds you well. My name is Youssef Adel, and I am a second-year secondary student in Tanta. I am writing to request information about the Young Entrepreneurs Training Programme that your organisation is offering this summer.\n\nI have recently developed an idea for a small online service that connects local farmers with restaurants, and I believe your programme could help me turn it into a real business.\n\nCould you please send me details about the course dates, the application process and the fees? I would also like to know whether the programme includes mentoring sessions with experienced entrepreneurs.\n\nThank you for your time and support. I look forward to your reply.\n\nBest regards,\nYoussef Adel\nPhone: 010 1234 5678\nEmail: youssef.adel@example.com"},
essay:{title:"Essay: Should Young People Start Their Own Businesses?",ar:"مقال: هل الشباب المفروض يبدأوا مشاريعهم؟",type:"Essay · 150–180 words",plan:[["🪝","Introduction","Hook + thesis","افتتاحية"],["👍","Advantages","Energy, ideas, technology","المزايا"],["⚠️","Challenges","Experience, money, risk","التحديات"],["🏁","Conclusion","Your opinion + advice","رأيك ونصيحتك"]],
model:"Many of the world's biggest companies were started by people in their twenties. This raises an important question: should young people start their own businesses? I believe they should, as long as they prepare carefully.\n\nFirstly, young people are full of energy and fresh ideas. They understand technology and social media better than older generations, so they can reach customers cheaply and quickly. In addition, they usually have fewer responsibilities, which allows them to take risks.\n\nHowever, there are real challenges. Most young people lack experience and capital, and a single setback can be very discouraging. For example, my cousin had invested all his savings in a delivery app before he had studied the market, and he lost everything within six months.\n\nTherefore, young entrepreneurs should start small, learn from mentors and test their ideas before investing large sums.\n\nIn conclusion, starting a business at a young age can be a wonderful experience, but success needs planning, commitment and perseverance."},
english:{title:"Pitch: My Startup Idea",ar:"عرض: فكرة شركتي الناشئة",type:"Pitch · 150–180 words",plan:[["❓","The problem","What problem are you solving?","المشكلة"],["💡","Your solution","What makes it different?","الحل"],["👥","Target market","Who are your customers?","العملاء"],["💰","Funding","How much do you need and why?","التمويل"]],
model:"Good morning. My name is Mariam, and I'm here to present 'GrandmaCrafts'.\nThe problem: thousands of talented women in Egyptian villages make beautiful handmade products, such as baskets, carpets and embroidered bags, but they can't reach customers outside their villages.\nOur solution is a mobile app that connects these craftswomen directly with buyers in Egyptian cities and abroad. Each product comes with a short video of the woman who made it, so customers know the story behind it.\nOur target market is young professionals and tourists who value unique, eco-friendly products.\nWhat makes us different is that 80% of every sale goes directly to the craftswoman, and we train women to photograph and price their work.\nWe have already tested the idea in two villages in Fayoum, and more than 300 products had been sold before the end of the first month.\nWe are asking for 500,000 pounds to build the full app and expand to twenty villages.\nThank you. I'm happy to answer your questions."},
orderParas:["Subject: Request for Information – Young Entrepreneurs Training Programme","Dear Ms. Farouk, I hope this email finds you well.","Could you please send me details about the course dates and fees?","Thank you for your time and support. I look forward to your reply. Best regards, Youssef Adel"],
theory:[{q:"Which phrase is appropriate for stating the purpose of an email?",o:["I am writing to request a meeting.","I don't know why I'm writing.","Maybe you'll read this.","Just wanted to say hi."],a:0},
{q:"To politely ask for information, you should say ____ .",o:["Could you please send the report?","Tell me now.","Give me the report.","I need it yesterday."],a:0},
{q:"Which closing is most appropriate for a formal business email?",o:["Best regards, Ali Hassan","Love, Sarah","Bye!","See you!"],a:0},
{q:"Which greeting is formal?",o:["Dear Mr. Smith,","Hi buddy!","Hey you,","What's up?"],a:0},
{q:"A good subject line should be ____ .",o:["short and clear","very long","written in capitals only","empty"],a:0}]};
const GAMES={pairs:[["🧑‍💼","entrepreneur"],["🚀","startup"],["💵","capital"],["🎤","pitch"],["🍃","organic"],["🏺","heritage"]],
spell:[["🧑‍💼","entrepreneur"],["🚀","startup"],["💵","capital"],["🏗️","founder"],["🏛️","institution"],["💯","commitment"],["💡","inspire"],["🧱","setback"],["🎤","pitch"],["🤑","investor"],["📋","inventory"],["📊","investment"],["⭐","notable"],["🍃","organic"],["🧗","perseverance"]],
speed:[["After he had saved money, he opened a shop.",true],["After he saved had money, he opened a shop.",false],["The contract had been signed.",true],["The contract had being signed.",false],["By 2020, she had opened three branches.",true],["By 2020, she has opened three branches.",false],["When I arrived, the meeting had started.",true],["When I had arrived, the meeting started already.",false],["He invested in a bakery.",true],["He invested on a bakery.",false],["She was inspired by her teacher.",true],["She was inspired from her teacher.",false]]};
const TEST={title:"Unit 2 Test",minutes:50,sections:[
{id:"s1",icon:"✌️",title:"Choose TWO correct answers",ar:"اختار إجابتين صح",qs:[
{t:"two",q:"She is the founder of the company. The synonyms of \"founder\" are ____ .",o:["originator","establisher","client","employee","agent"],a:[0,1]},
{t:"two",q:"The new product has boosted sales. The antonyms of \"boosted\" are ____ .",o:["reduced","decreased","increased","improved","raised"],a:[0,1]}]},
{id:"s2",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"Talaat Harb founded Bank Misr with completely Egyptian ____ .",o:["capital","institutions","setbacks","pesticides"],a:0},
{q:"A short, persuasive talk to investors is called a ____ .",o:["pitch","rental","yield","convoy"],a:0},
{q:"Losing the first customer was a serious ____ , but she didn't give up.",o:["setback","heritage","inventory","profit"],a:0},
{q:"These figs are ____ ; they are grown without chemicals.",o:["organic","notable","rental","manufactured"],a:0},
{q:"Continuing to try when things are difficult is called ____ .",o:["perseverance","pesticide","inventory","capital"],a:0},
{q:"A list of all the goods a shop has for sale is its ____ .",o:["inventory","heritage","pitch","founder"],a:0},
{q:"By the time investors arrived, he ____ a prototype.",o:["had built","has built","builds","was built"],a:0},
{q:"Within a year, his products ____ in fifty cafés.",o:["had been used","had used","have used","were using"],a:0},
{q:"After she ____ her degree, she started a company.",o:["had finished","has finished","finishes","had been finished"],a:0},
{q:"When we arrived, all the tickets ____ .",o:["had been sold","had sold","have sold","had sell"],a:0}]},
{id:"s3",icon:"🔄",title:"Grammar: rewrite / transform",ar:"قواعد: إعادة صياغة",qs:[
{q:"First he saved money; then he opened a shop. (After) → After he ____ money, he opened a shop.",o:["had saved","has saved","saves","was saved"],a:0},
{q:"They had signed several agreements. → Several agreements ____ .",o:["had been signed","had signed","have been signed","were signing"],a:0},
{q:"She hadn't finished the report ____ the meeting started.",o:["when","after","since","for"],a:0}]},
{id:"s4",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["Salma was only seventeen when she noticed that her grandmother's traditional bread was sold out every morning at the village market. She had always loved baking, so she decided to turn the recipe into a small business. Before she sold her first loaf, she had studied food safety online and had saved money from tutoring younger students. Her first months were difficult: her oven broke twice, and a large order was cancelled. However, she refused to give up. She started taking orders on social media and delivering bread by bicycle. By the time she finished secondary school, her bakery had been featured on a local TV programme, and she had hired three young women from her village. 'Every setback taught me something new,' she says."],qs:[
{q:"How old was Salma when she started?",o:["seventeen","twenty-five","fifteen","thirty"],a:0},
{q:"Where did the recipe come from?",o:["her grandmother","a cookbook","the internet","a TV show"],a:0},
{q:"How had she saved money?",o:["from tutoring younger students","from a bank loan","from her parents","from selling cakes"],a:0},
{q:"What happened by the time she finished school?",o:["Her bakery had been featured on TV.","Her bakery had closed.","She had moved to Cairo.","She had stopped baking."],a:0},
{t:"open",q:"What does Salma's quote tell us about her character?",a:"It shows that she is persistent and positive; she learns from problems instead of giving up.",m:1}]},
{id:"s5",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct Arabic translation: 'Successful entrepreneurs take calculated risks and turn their ideas into sustainable businesses.'",o:["رواد الأعمال الناجحون يخاطرون بحذر ويحولون أفكارهم إلى مشروعات مستدامة.","رواد الأعمال الناجحون لا يخاطرون أبدًا ويحولون أموالهم إلى مشروعات مؤقتة.","المشروعات المستدامة تحول رواد الأعمال إلى أفكار.","يخاطر رواد الأعمال بأفكارهم فيخسرون مشروعاتهم."],a:0},
{q:"Choose the correct English translation: «كانت عدة اتفاقيات قد وُقِّعت قبل أن يحصل على التمويل.»",o:["Several agreements had been signed before he received funding.","He signed several agreements after he received funding.","Several agreements are being signed to receive funding.","He had received funding before any agreements."],a:0},
{t:"open",q:"Translate into Arabic: 'His story inspires young people to achieve economic independence.'",a:"قصته تلهم الشباب لتحقيق الاستقلال الاقتصادي.",m:1}]},
{id:"s6",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{q:"How much money had been stolen from the Bank of England?",o:["fifty-five thousand pounds","twenty thousand pounds","eighty thousand pounds","five thousand pounds"],a:0},
{q:"How much did Fogg bet that he could travel around the world in eighty days?",o:["twenty thousand pounds","fifty-five thousand pounds","two thousand pounds","eighty pounds"],a:0},
{t:"open",q:"Why did Andrew Stuart think the journey was impossible?",a:"Because Fogg's plan counted only the timetable and ignored storms, delays and accidents that could happen on the way.",m:1}]},
{id:"s7",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a business email (150–180 words) to a training centre asking for information about a course for young entrepreneurs. Include a subject line, formal greeting, clear request and polite closing.",a:"Model plan: Subject line → Dear Mr./Ms. … → I hope this email finds you well + introduce yourself → I am writing to… → Could you please…? → Thank you for… / I look forward to your reply → Best regards + name & contact.",m:4}]}]};
window.SCHOOL.sec2.units[2]={n:2,title:"Startups & Young Entrepreneurs",ar:"الشركات الناشئة ورواد الأعمال الشباب",icon:"🚀",
 intro:"رواد أعمال ملهمين زي طلعت حرب، عروض الشركات الناشئة، وقرى مصرية بتصدّر للعالم — مع الماضي التام المبني للمعلوم والمجهول والإيميل الرسمي.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
