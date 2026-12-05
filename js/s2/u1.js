/* Skolish · تانية ثانوي عام · Term 1 · Unit 1 — original Skolish content */
window.SCHOOL=window.SCHOOL||{};
window.SCHOOL.sec2=window.SCHOOL.sec2||{grade:'sec2',code:'Sec 2',all:[1,2,3,4,5,6],units:{},soon:[],ready:true};
(function(){
const W={
gateway:{e:"🚪",pos:"n",ar:"بوابة / مدخل",def:"a point of entry or access to a larger place",ex:"Egypt is often called Africa's northeastern gateway.",exAr:"مصر بيتقال عليها كتير بوابة أفريقيا الشمالية الشرقية."},
strategic:{e:"🗺️",pos:"adj",ar:"استراتيجي",def:"carefully planned or very important for achieving a goal",ex:"The Suez Canal gives Egypt a strategic position in world trade.",exAr:"قناة السويس بتدي مصر موقع استراتيجي في التجارة العالمية."},
infrastructure:{e:"🛣️",pos:"n",ar:"البنية التحتية",def:"the basic structures a country needs, such as roads, bridges and power supplies",ex:"Good infrastructure attracts foreign investment.",exAr:"البنية التحتية الكويسة بتجذب الاستثمار الأجنبي."},
partnership:{e:"🤝",pos:"n",ar:"شراكة",def:"an arrangement in which two or more sides work together for shared benefits",ex:"The partnership between the two universities is growing every year.",exAr:"الشراكة بين الجامعتين بتكبر كل سنة.",syn:"cooperation"},
manufactured:{e:"🏭",pos:"adj",ar:"مُصنَّع",def:"made in large quantities using machines",ex:"Egypt exports manufactured goods to many African markets.",exAr:"مصر بتصدّر سلع مصنّعة لأسواق أفريقية كتير."},
mutual:{e:"🔁",pos:"adj",ar:"متبادل / مشترك",def:"felt or done equally by each of two or more sides",ex:"Their friendship is based on mutual respect.",exAr:"صداقتهم مبنية على احترام متبادل.",ant:"one-sided"},
scholarship:{e:"🎓",pos:"n",ar:"منحة دراسية",def:"money given to a student to pay for his or her studies",ex:"Hundreds of African students study in Cairo on Egyptian scholarships.",exAr:"مئات الطلاب الأفارقة بيدرسوا في القاهرة بمنح مصرية."},
convoy:{e:"🚑",pos:"n",ar:"قافلة",def:"a group of vehicles travelling together, often to deliver help",ex:"A medical convoy is being sent to South Sudan this week.",exAr:"قافلة طبية بتتبعت لجنوب السودان الأسبوع ده."},
integration:{e:"🧩",pos:"n",ar:"تكامل / اندماج",def:"the process of bringing different groups or systems together to work as one",ex:"Economic integration helps African countries trade more easily.",exAr:"التكامل الاقتصادي بيساعد الدول الأفريقية تتاجر بسهولة أكتر."},
hybrid:{e:"🌽",pos:"adj / n",ar:"هجين",def:"a mix of two different things, especially to make something better",ex:"Scientists have developed hybrid crops that need less water.",exAr:"العلماء طوّروا محاصيل هجينة محتاجة مية أقل."},
expanding:{e:"📈",pos:"adj",ar:"متوسّع / بيكبر",def:"becoming bigger or spreading to more places",ex:"Trade between Egypt and Sudan is expanding rapidly.",exAr:"التجارة بين مصر والسودان بتتوسع بسرعة.",ant:"shrinking"},
rural:{e:"🌾",pos:"adj",ar:"ريفي",def:"in the countryside, away from big cities",ex:"Solar pumps are changing life in rural areas.",exAr:"طلمبات الطاقة الشمسية بتغيّر الحياة في المناطق الريفية.",ant:"urban"},
stable:{e:"⚓",pos:"adj",ar:"مستقر / ثابت",def:"not changing too much; strong and steady",ex:"Investors prefer countries with stable economies.",exAr:"المستثمرين بيفضّلوا الدول اللي اقتصادها مستقر.",ant:"unstable"},
funding:{e:"💰",pos:"n",ar:"تمويل",def:"money given to support a project or activity",ex:"The irrigation project is receiving funding from three countries.",exAr:"مشروع الري بياخد تمويل من تلات دول."},
enhance:{e:"✨",pos:"v",ar:"يعزّز / يحسّن",def:"to improve the quality or value of something",ex:"Modern irrigation enhances crop yields.",exAr:"الري الحديث بيحسّن إنتاجية المحاصيل.",syn:"improve"},
yield:{e:"🌾",pos:"n",ar:"محصول / إنتاجية",def:"the amount of crops or profit that is produced",ex:"This year's wheat yield is the highest in a decade.",exAr:"محصول القمح السنة دي الأعلى من عشر سنين."},
milestone:{e:"🏁",pos:"n",ar:"إنجاز مهم / علامة فارقة",def:"a very important event or stage in development",ex:"The new dam is a milestone in African cooperation.",exAr:"السد الجديد علامة فارقة في التعاون الأفريقي."},
capacity:{e:"🔋",pos:"n",ar:"قدرة / طاقة استيعابية",def:"the ability to do something; the amount something can produce or hold",ex:"Training local doctors builds long-term capacity.",exAr:"تدريب الدكاترة المحليين بيبني قدرة على المدى الطويل."},
collaboration:{e:"👥",pos:"n",ar:"تعاون",def:"working together with others to achieve something",ex:"The film festival encourages artistic collaboration.",exAr:"مهرجان الأفلام بيشجّع التعاون الفني.",syn:"cooperation"},
annual:{e:"📅",pos:"adj",ar:"سنوي",def:"happening once every year",ex:"The annual African film festival is held in Cairo.",exAr:"مهرجان الأفلام الأفريقية السنوي بيتعمل في القاهرة."},
solidarity:{e:"✊",pos:"n",ar:"تضامن",def:"support and agreement among people who share the same aims",ex:"The conference showed strong African solidarity.",exAr:"المؤتمر بيّن تضامن أفريقي قوي."},
delegate:{e:"🧑‍💼",pos:"n",ar:"مندوب",def:"a person chosen to represent a group or country at a meeting",ex:"Delegates from twenty countries are attending the forum.",exAr:"مندوبين من عشرين دولة بيحضروا المنتدى."}
};
const X={
continent:{e:"🌍",ar:"قارة",def:"one of the large land masses of the world, such as Africa",ex:"Africa is the second-largest continent."},
export:{e:"📦",ar:"يصدّر",def:"to sell goods to another country",ex:"Egypt exports textiles to Kenya."},
import:{e:"🚢",ar:"يستورد",def:"to buy goods from another country",ex:"Egypt imports tea from Kenya."},
"raw materials":{e:"🪵",ar:"مواد خام",def:"natural materials used to make products",ex:"Cotton is an important raw material."},
irrigation:{e:"💧",ar:"ري",def:"supplying water to land so crops can grow",ex:"Drip irrigation saves water."},
textiles:{e:"🧵",ar:"منسوجات",def:"cloth or fabric made by weaving",ex:"Egyptian textiles are famous worldwide."},
summit:{e:"🏛️",ar:"قمة (اجتماع)",def:"an important meeting between leaders",ex:"The African summit is being held in Cairo."},
"renewable energy":{e:"☀️",ar:"طاقة متجددة",def:"energy from sources that never run out, like the sun",ex:"Renewable energy projects are creating jobs."}
};
const VOCAB=[
{t:"Lesson 1 · Egypt: Gateway to Africa",ar:"مصر بوابة أفريقيا",keys:["gateway","strategic","infrastructure","partnership","manufactured","mutual","scholarship","convoy"]},
{t:"Lesson 2 · Voices from the Partnership",ar:"أصوات من الشراكة",keys:["integration","hybrid","expanding","rural","stable","funding"]},
{t:"Lesson 3 · Egypt and Africa",ar:"مصر وأفريقيا",keys:["solidarity","delegate"]},
{t:"Lesson 4 · Success Stories",ar:"قصص نجاح",keys:["enhance","yield","milestone","capacity","collaboration","annual"]}
];
const READING=[
{id:"s2u1r1",kind:"read",title:"A Bridge Between Continents",ar:"جسر بين القارات",g:"m",lines:[
["Look at a map, and you will understand why Egypt is often described as Africa's northeastern gateway.","بص على الخريطة، وهتفهم ليه مصر بيتوصف كتير إنها بوابة أفريقيا الشمالية الشرقية."],
["Its strategic location links Africa with the Middle East and Europe, and the Suez Canal carries a large share of world trade.","موقعها الاستراتيجي بيربط أفريقيا بالشرق الأوسط وأوروبا، وقناة السويس بتشيل جزء كبير من التجارة العالمية."],
["Today, Egypt is using this position to build stronger partnerships with its African neighbours.","النهارده مصر بتستغل الموقع ده علشان تبني شراكات أقوى مع جيرانها الأفارقة."],
["Egyptian companies are building roads, bridges and power stations, because good infrastructure is the first step towards development.","الشركات المصرية بتبني طرق وكباري ومحطات كهربا، لأن البنية التحتية الكويسة أول خطوة للتنمية."],
["At the same time, trade is flourishing: manufactured goods and textiles are being exported south, while tea, coffee and raw materials are being imported north.","وفي نفس الوقت التجارة مزدهرة: السلع المصنّعة والمنسوجات بتتصدّر للجنوب، والشاي والبن والمواد الخام بتتستورد للشمال."],
["Health is another priority. Medical convoys are regularly sent to countries such as South Sudan and Chad, and local doctors are being trained in Egyptian hospitals.","الصحة أولوية تانية. القوافل الطبية بتتبعت بانتظام لدول زي جنوب السودان وتشاد، والدكاترة المحليين بيتدربوا في مستشفيات مصرية."],
["Education also plays its part: thousands of African students are studying at Egyptian universities on scholarships.","والتعليم كمان ليه دور: آلاف الطلاب الأفارقة بيدرسوا في جامعات مصرية بمنح."],
["This mutual exchange is creating jobs and boosting growth on both sides of the Sahara.","التبادل ده المشترك بيوفّر وظايف وبيزوّد النمو على الناحيتين من الصحرا."]],
qs:[{q:"Why is Egypt described as Africa's gateway?",o:["Its location links Africa with the Middle East and Europe.","It is the largest African country.","It has the most universities.","It produces the most oil."],a:0},
{q:"According to the text, what is the first step towards development?",o:["good infrastructure","more tourists","bigger armies","new films"],a:0},
{q:"What is Egypt exporting to African markets?",o:["manufactured goods and textiles","tea and coffee","raw materials only","electricity only"],a:0},
{q:"How is Egypt supporting healthcare in Africa?",o:["by sending medical convoys and training doctors","by closing hospitals","by selling medicine only","by building roads only"],a:0},
{q:"The word 'mutual' in the last sentence means ____ .",o:["shared by both sides","one-sided","dangerous","temporary"],a:0},
{q:"Which sentence is in the present continuous passive?",o:["Local doctors are being trained in Egyptian hospitals.","Egypt is using this position.","Trade is flourishing.","Look at a map."],a:0}],
open:[{q:"Mention three fields in which Egypt is cooperating with African countries.",a:"Infrastructure (roads, bridges, power stations), trade, healthcare (medical convoys and training doctors) and education (scholarships)."},
{q:"How does this cooperation benefit both Egypt and Africa?",a:"It creates jobs and boosts economic growth on both sides, because each side exports what it produces and imports what it needs."}]},
{id:"s2u1r2",kind:"listen",title:"Three Voices from the Partnership",ar:"تلات أصوات من الشراكة",g:"f",lines:[
["First, an economist: 'Trade between Egypt and the Nile Basin countries is expanding fast; it has reached about two billion dollars a year.'","الأول، خبيرة اقتصاد: «التجارة بين مصر ودول حوض النيل بتتوسع بسرعة؛ وصلت حوالي ٢ مليار دولار في السنة.»"],
["'Our biggest challenge is infrastructure. Without better roads and railways, goods move too slowly.'","«أكبر تحدي عندنا البنية التحتية. من غير طرق وسكك حديد أحسن، البضاعة بتتحرك ببطء.»"],
["Next, a Kenyan agricultural scientist: 'For four years, we have been working with Egyptian researchers on hybrid seeds that survive dry seasons.'","بعد كده، عالم زراعة كيني: «بقالنا أربع سنين بنشتغل مع باحثين مصريين على بذور هجينة بتستحمل مواسم الجفاف.»"],
["'Yields in rural villages have doubled, and next year we are testing the seeds in Uganda.'","«الإنتاجية في القرى الريفية اتضاعفت، والسنة الجاية هنجرّب البذور في أوغندا.»"],
["Finally, a journalist: 'The most impressive project I have seen is a solar-powered irrigation system built by Egyptian engineers and local farmers together.'","وفي الآخر، صحفية: «أكتر مشروع أبهرني نظام ري بالطاقة الشمسية بناه مهندسين مصريين مع الفلاحين المحليين سوا.»"],
["'My recommendation is clear: we need more stable funding for small projects, because they change people's lives directly.'","«توصيتي واضحة: محتاجين تمويل مستقر أكتر للمشاريع الصغيرة، لأنها بتغيّر حياة الناس بشكل مباشر.»"]],
qs:[{q:"How much is the yearly trade between Egypt and the Nile Basin countries?",o:["about two billion dollars","about two million dollars","twenty billion dollars","two hundred dollars"],a:0},
{q:"According to the economist, the biggest challenge is ____ .",o:["infrastructure","language","the weather","prices"],a:0},
{q:"How long has the Kenyan scientist been working with Egyptian researchers?",o:["four years","two years","ten years","one year"],a:0},
{q:"What are the hybrid seeds designed to do?",o:["survive dry seasons","grow faster in winter","need more water","grow only in cities"],a:0},
{q:"What does the journalist recommend?",o:["more stable funding for small projects","stopping small projects","more funding for big cities only","building more factories"],a:0}]},
{id:"s2u1r3",kind:"listen",title:"Egypt and Africa Today",ar:"مصر وأفريقيا النهارده",g:"m",lines:[
["Right now, Egyptian companies are investing in energy and agriculture projects across the continent.","دلوقتي، الشركات المصرية بتستثمر في مشاريع طاقة وزراعة في كل القارة."],
["In Cairo, African students are contributing to research labs and cultural clubs.","في القاهرة، الطلاب الأفارقة بيشاركوا في معامل البحث والأندية الثقافية."],
["Egyptian doctors are providing free surgeries in remote hospitals.","الدكاترة المصريين بيعملوا عمليات ببلاش في مستشفيات بعيدة."],
["This week, leaders are discussing water security and trade at an African summit.","الأسبوع ده، القادة بيناقشوا الأمن المائي والتجارة في قمة أفريقية."],
["New projects are being launched every month, and bridges of trust are being built between peoples.","مشاريع جديدة بتتطلق كل شهر، وجسور ثقة بتتبني بين الشعوب."]],
qs:[{q:"What are Egyptian companies investing in?",o:["energy and agriculture projects","sports competitions","fashion shows","video games"],a:0},
{q:"How are African students contributing in Cairo?",o:["in research labs and cultural clubs","by working in shops","by playing football only","they are not mentioned"],a:0},
{q:"What are Egyptian doctors providing?",o:["free surgeries in remote hospitals","expensive medicine","online classes","new cars"],a:0},
{q:"What are leaders discussing at the summit?",o:["water security and trade","football","fashion","tourism only"],a:0},
{q:"'New projects are being launched' is in the ____ .",o:["present continuous passive","past perfect","present simple active","future simple"],a:0}]},
{id:"s2u1r4",kind:"read",title:"Partnerships That Work",ar:"شراكات ناجحة",g:"f",lines:[
["Since 2019, an Egyptian-Sudanese agricultural project has been transforming farming communities along the Nile.","من ٢٠١٩، مشروع زراعي مصري سوداني بيغيّر مجتمعات الفلاحين على طول النيل."],
["Egyptian experts are working with Sudanese farmers to enhance crop yields and introduce modern irrigation.","الخبراء المصريين بيشتغلوا مع الفلاحين السودانيين علشان يحسّنوا إنتاجية المحاصيل ويدخّلوا الري الحديث."],
["As a result, food production in the targeted areas has risen by more than a third.","ونتيجة لكده، إنتاج الغذاء في المناطق المستهدفة زاد بأكتر من التلت."],
["Further south, a large dam in Tanzania, built by Egyptian companies, has become a milestone in African engineering.","وأبعد جنوبًا، سد كبير في تنزانيا بنته شركات مصرية بقى علامة فارقة في الهندسة الأفريقية."],
["In Kenya, solar panel factories established with Egyptian investment are supplying clean energy to East African markets.","في كينيا، مصانع ألواح شمسية اتعملت باستثمار مصري بتوفّر طاقة نضيفة لأسواق شرق أفريقيا."],
["Culture matters too: an annual African film festival in Egypt encourages collaboration between artists from dozens of countries.","والثقافة مهمة كمان: مهرجان سنوي للأفلام الأفريقية في مصر بيشجّع التعاون بين فنانين من عشرات الدول."],
["Through agriculture, infrastructure, health, energy and culture, Egypt is building real capacity, not just sending aid.","من خلال الزراعة والبنية التحتية والصحة والطاقة والثقافة، مصر بتبني قدرات حقيقية، مش بس بتبعت مساعدات."]],
qs:[{q:"Since when has the Egyptian-Sudanese project been working?",o:["since 2019","since 2009","since 2023","since 1999"],a:0},
{q:"By how much has food production risen in the targeted areas?",o:["by more than a third","by ten per cent","it has fallen","by half exactly"],a:0},
{q:"Where is the dam built by Egyptian companies?",o:["in Tanzania","in Kenya","in Sudan","in Chad"],a:0},
{q:"What are the factories in Kenya producing?",o:["solar panels","cars","textiles","medicine"],a:0},
{q:"The word 'milestone' means ____ .",o:["a very important stage or achievement","a small stone","a problem","a delay"],a:0},
{q:"The main idea of the text is that Egypt ____ .",o:["works across many sectors to build real capacity in Africa","only sends aid","only cares about films","is reducing its role in Africa"],a:0}],
open:[{q:"What does the writer mean by 'building real capacity, not just sending aid'?",a:"Egypt helps African countries develop their own skills, industries and systems so they can grow by themselves, instead of only giving temporary help."},
{q:"In your opinion, which of these projects has the greatest long-term impact? Why?",a:"The agricultural project, because food security affects everyone, and modern irrigation and training keep helping farmers for many years."}]}
];
const GRAMMAR=[
{id:"s2u1g1",title:"Present Continuous (Active)",ar:"المضارع المستمر المبني للمعلوم",video:"u1g1",blocks:[
{type:"intro",en:"We form the present continuous with *am / is / are + verb-ing*. We use it for actions happening *now*, temporary situations, changing trends, *future arrangements* and annoying habits with *always*.",ar:"المضارع المستمر = am / is / are + فعل بـ ing. بنستخدمه للي بيحصل دلوقتي، والمواقف المؤقتة، والتغييرات، والترتيبات المستقبلية، والعادات المزعجة مع always."},
{type:"table",title:"Uses · الاستخدامات",head:["Use","Example"],rows:[["now / at the moment","We are working on a new project right now."],["temporary (these days / this week)","The students are studying for exams this week."],["changing trends","Trade with Africa is growing fast."],["future arrangement","We're holding a forum in Cairo next Monday."],["annoying habit (always)","Rodayna is always borrowing my pens!"]],neg:-1},
{type:"uses",title:"Key words · كلمات دالة",ar:"",items:[["⏰","now / right now / at the moment","She is writing a report at the moment.","دلوقتي"],["📆","these days / this week / currently","Egypt is currently expanding its ties.","الأيام دي"],["👀","Look! / Listen!","Listen! The delegates are speaking.","بُص / اسمع"],["🔜","tonight / next week (planned)","They are flying to Nairobi tomorrow.","ترتيب متفق عليه"]]},
{type:"tip",en:"Stative verbs (*know, believe, want, own, belong, understand*) are not usually used in the continuous: *I know him* ✔ — *I am knowing him* ✘.",ar:"أفعال الحالة زي know / want / believe مابتجيش في المستمر."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Egypt (launch) new projects now. → is launching","They ______ a new bridge across the Nile now. → are building","Rewrite: Right now, the students are working on a project. (at the moment) → At the moment, the students are working on a project.","The tag: She is always complaining → habit that annoys the speaker"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"They ____ a new bridge across the Nile now.",o:["are building","build","is built","are built"],a:0},
{q:"The students ____ for their exams this week.",o:["are studying","study","are studied","is studying"],a:0},
{q:"My friends ____ football in the park now.",o:["are playing","is played","are played","is playing"],a:0},
{q:"I ____ to music while I do my homework at the moment.",o:["am listening","listens","am listened","is listening"],a:0},
{q:"We ____ a conference in Aswan next Monday. Everything is booked.",o:["are holding","hold","are held","held"],a:0},
{q:"I ____ the answer now. Thanks for explaining.",o:["understand","am understanding","am understood","understanding"],a:0},
{q:"My brother ____ my charger without asking! It's so annoying.",o:["is always taking","always takes now","has always took","always is taken"],a:0},
{q:"Egypt ____ its ties with African countries these days.",o:["is strengthening","strengthens now","is strengthened","strengthening"],a:0}]},
{type:"fill",title:"Correct the verb",ar:"صحّح الفعل",items:[
{q:"Egypt ____ (launch) new projects at the moment.",a:"is launching|'s launching"},
{q:"Doctors ____ (provide) medical help in remote villages now.",a:"are providing|'re providing"},
{q:"Look! The delegates ____ (arrive).",a:"are arriving|'re arriving"}]}]},
{id:"s2u1g2",title:"Present Continuous Passive",ar:"المضارع المستمر المبني للمجهول",video:"u1g2",blocks:[
{type:"intro",en:"We use the present continuous passive for actions that are *being done* to the subject now or around now, when the doer is unknown or less important. Form: *am / is / are + being + p.p.*",ar:"المضارع المستمر المبني للمجهول لحاجة بتتعمل دلوقتي لما الفاعل مش مهم أو مش معروف. التكوين: am / is / are + being + التصريف التالت."},
{type:"table",title:"Active → Passive",head:["Active","Passive"],rows:[["They are building new houses.","New houses are being built."],["Engineers are paving the road.","The road is being paved."],["Nobody is cleaning the streets.","The streets aren't being cleaned."],["Are they repairing the bridge?","Is the bridge being repaired?"]],neg:2},
{type:"uses",title:"Steps · الخطوات",ar:"",items:[["1️⃣","Object → subject","new houses → New houses","المفعول يبقى فاعل"],["2️⃣","am / is / are","are","حسب الفاعل الجديد"],["3️⃣","being","are being","دايمًا being"],["4️⃣","p.p.","are being built","التصريف التالت"]]},
{type:"tip",en:"Don't forget *being*: *The road is paved now* means a finished state; *The road is being paved now* means the work is in progress.",ar:"is being paved = بيترصف دلوقتي (لسه شغالين) · is paved = متسفلت (حالة)."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["The road (pave) now. → is being paved","English ______ in many schools right now. → is being taught","The roads ______ because of the heavy rain today. → are being cleaned","Many new projects ______ out in the countryside now. → are being carried"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"English ____ in many schools right now.",o:["is being taught","is teaching","are teaching","is taught"],a:0},
{q:"New houses ____ quickly in this area.",o:["are being built","is built","are building","being built"],a:0},
{q:"The roads ____ because of the heavy rain today.",o:["are being cleaned","are cleaning","is being cleaned","was cleaned"],a:0},
{q:"Many new projects ____ out in the countryside now.",o:["are being carried","are carrying","have carried","is being carried"],a:0},
{q:"The final match ____ on TV right now.",o:["is being shown","is showing","are being shown","shows"],a:0},
{q:"____ the bridge being repaired at the moment?",o:["Is","Are","Does","Has"],a:0},
{q:"Medical convoys ____ to South Sudan this week.",o:["are being sent","are sending","is being sent","sent"],a:0}]},
{type:"fill",title:"Put the verb in the present continuous passive",ar:"حط الفعل في المضارع المستمر المجهول",items:[
{q:"The road ____ (pave) now.",a:"is being paved"},
{q:"New scholarships ____ (offer) to African students this year.",a:"are being offered"},
{q:"The patient ____ (examine) by the doctor at the moment.",a:"is being examined"}]}]}
];
const VSTUDY={fam:[["strategy","strategic (adj) · strategically (adv)"],["partner","partnership (n)"],["manufacture","manufactured (adj) · manufacturer (n)"],["integrate","integration (n) · integrated (adj)"],["expand","expansion (n) · expanding (adj)"],["stable","stability (n) · unstable (adj)"],["fund","funding (n)"],["enhance","enhancement (n)"],["collaborate","collaboration (n) · collaborative (adj)"],["capable","capacity (n) · capability (n)"],["solid","solidarity (n)"],["export","exporter (n) · exports (n, pl.)"]],
preps:[["🔗","cooperate with","Egypt cooperates with Sudan in agriculture."],["🧑‍🎓","contribute to","African students contribute to research."],["🌍","invest in","Companies are investing in solar energy."],["📦","export … to","Egypt exports textiles to Kenya."],["🚢","import … from","Egypt imports tea from Kenya."],["🔁","be based on","The partnership is based on mutual respect."]],
confuse:[["export / import","export = يصدّر (برّه) · import = يستورد (جوه)"],["is built / is being built","is built = حالة أو عادة · is being built = بيتبني دلوقتي"],["rural / urban","rural = ريفي · urban = حضري (مدن)"],["annual / annually","annual صفة (سنوي) · annually ظرف (سنويًا)"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"Economic ____ between African countries is growing. (integrate)",o:["integration","integrate","integrated","integrating"],a:0},
{q:"Investors look for political ____ . (stable)",o:["stability","stable","stably","unstable"],a:0},
{q:"The ____ of the port will create jobs. (expand)",o:["expansion","expand","expanding","expanded"],a:0},
{q:"African students contribute ____ research in Cairo.",o:["to","for","with","at"],a:0},
{q:"Egypt imports tea ____ Kenya.",o:["from","to","with","by"],a:0},
{q:"The festival encourages artistic ____ . (collaborate)",o:["collaboration","collaborate","collaborative","collaborator"],a:0}]}]};
const WRITING={
narrative:{title:"Essay: Why Egypt–Africa Cooperation Matters",ar:"مقال: ليه التعاون المصري الأفريقي مهم",type:"Essay · 150–180 words",plan:[["🪝","Introduction","Hook + thesis statement","افتتاحية + الفكرة الرئيسية"],["🧱","Body 1","Economic benefits + example","فوايد اقتصادية"],["🩺","Body 2","Health and education + example","صحة وتعليم"],["🏁","Conclusion","Restate the thesis + final thought","الخاتمة"]],
model:"Did you know that Egypt shares the Nile with ten African countries? This simple fact explains why cooperation with Africa is not a choice but a necessity. In my view, strong Egyptian-African partnerships benefit everyone in three main ways.\n\nFirst, cooperation boosts the economy. Egyptian companies are building roads, bridges and power stations across the continent, while trade is expanding every year. As a result, new markets are being opened for Egyptian products, and thousands of jobs are being created on both sides.\n\nSecond, cooperation saves lives and builds skills. Medical convoys are being sent to remote areas, and African doctors are being trained in Egyptian hospitals. Moreover, Egyptian universities offer scholarships that prepare future African leaders.\n\nFinally, partnership builds trust and solidarity, which helps countries solve shared problems such as water security and climate change.\n\nIn conclusion, cooperation with Africa makes Egypt stronger and Africa more prosperous. If we keep building bridges, not walls, our continent's future will be brighter."},
essay:{title:"Essay: Studying Abroad in an African Country",ar:"مقال: الدراسة في بلد أفريقي",type:"Essay · 150–180 words",plan:[["🪝","Introduction","Hook + your opinion","رأيك"],["🌍","Advantage 1","Culture and language","الثقافة"],["💼","Advantage 2","Future career","المستقبل المهني"],["⚖️","Challenge + conclusion","A challenge and how to deal with it","تحدي + خاتمة"]],
model:"Imagine spending a year in Nairobi, Accra or Kigali. Many students dream of studying in Europe, but I believe studying in another African country can be just as valuable.\n\nTo begin with, it opens your eyes to new cultures. You learn a new language, such as Swahili, try different food and make friends whose lives are very different from yours. This experience teaches you respect and flexibility.\n\nIn addition, it can help your future career. African economies are expanding quickly, and companies are looking for young people who understand African markets. A student who has lived in Kenya or Ghana will have a clear advantage.\n\nOf course, there are challenges. Students may feel homesick, and the climate or food may be difficult at first. However, universities usually offer support programmes, and video calls keep families close.\n\nTo sum up, studying in Africa is an investment in yourself and in our continent. It builds bridges that last for a lifetime."},
english:{title:"Role-play Speech: A Delegate at an African Forum",ar:"كلمة مندوب في منتدى أفريقي",type:"Speech · 150–180 words",plan:[["👋","Greeting","Address the forum","تحية"],["🛠️","Current projects","We are currently working on…","المشاريع الحالية"],["🤝","Shared vision","We see eye to eye on…","رؤية مشتركة"],["🙏","Closing","Call for cooperation","دعوة للتعاون"]],
model:"Honourable delegates, good morning.\nIt is an honour to speak to you on behalf of Egypt. Our countries have been cooperating for decades, and today our partnership is stronger than ever.\nAt this moment, we are working on several joint projects. Egyptian and Nigerian engineers are building solar-powered schools in rural areas, and new online courses are being designed for students in both our countries. In addition, teachers are being trained to use technology in their classrooms.\nWe see eye to eye on one important idea: education is the key to development. When a girl in a small village can study science online, a whole community changes.\nOf course, challenges remain. Internet access is still limited in many areas, and stable funding is needed. However, if we share our experience and resources, we can overcome these obstacles.\nI therefore invite every country here to join this initiative. Together, we can build bridges of knowledge across Africa.\nThank you."},
orderParas:["Did you know that Egypt shares the Nile with ten African countries? Cooperation with Africa is a necessity.","First, cooperation boosts the economy: roads and bridges are being built and trade is expanding.","Second, medical convoys are being sent to remote areas and doctors are being trained.","In conclusion, cooperation with Africa makes Egypt stronger and Africa more prosperous."],
theory:[{q:"The thesis statement in an essay is usually found in the ____ .",o:["introduction","conclusion only","title","second body paragraph"],a:0},
{q:"Each body paragraph should begin with a ____ .",o:["topic sentence","conclusion","greeting","question for the teacher"],a:0},
{q:"Which is a good hook?",o:["Did you know that Egypt shares the Nile with ten countries?","In conclusion, it is good.","Dear Sir,","Best regards,"],a:0},
{q:"The conclusion should ____ .",o:["restate the thesis in a new way","introduce a completely new topic","list new examples only","be the longest paragraph"],a:0},
{q:"Which phrase is persuasive?",o:["I strongly believe that…","Once upon a time…","Yours faithfully,","Look at the picture."],a:0}]};
const GAMES={pairs:[["🚪","gateway"],["🛣️","infrastructure"],["🤝","partnership"],["🎓","scholarship"],["🌽","hybrid"],["🏁","milestone"]],
spell:[["🚪","gateway"],["🗺️","strategic"],["🛣️","infrastructure"],["🤝","partnership"],["🏭","manufactured"],["🔁","mutual"],["🎓","scholarship"],["🚑","convoy"],["🧩","integration"],["🌽","hybrid"],["🌾","rural"],["⚓","stable"],["💰","funding"],["✨","enhance"],["👥","collaboration"]],
speed:[["New roads are being built.",true],["New roads are been built.",false],["They are building a bridge now.",true],["They building a bridge now.",false],["English is being taught here.",true],["English is teaching here.",false],["I know the answer.",true],["I am knowing the answer.",false],["Is the road being paved?",true],["Is the road paving by workers?",false],["Egypt exports textiles to Kenya.",true],["Egypt exports textiles from Kenya.",false]]};
const TEST={title:"Unit 1 Test",minutes:50,sections:[
{id:"s1",icon:"✌️",title:"Choose TWO correct answers",ar:"اختار إجابتين صح",qs:[
{t:"two",q:"Their partnership is based on mutual respect. The synonyms of \"mutual\" are ____ .",o:["shared","common","one-sided","unilateral","rare"],a:[0,1]},
{t:"two",q:"Trade between the two countries is expanding. The antonyms of \"expanding\" are ____ .",o:["shrinking","declining","growing","increasing","spreading"],a:[0,1]}]},
{id:"s2",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"Egypt serves as a strategic ____ between Africa, the Middle East and Europe.",o:["gateway","barrier","scholarship","yield"],a:0},
{q:"Egyptian universities offer ____ to thousands of African students.",o:["scholarships","convoys","yields","procedures"],a:0},
{q:"Farmers in dry regions benefit from ____ seeds that need less water.",o:["hybrid","rural","annual","manufactured"],a:0},
{q:"Roads, bridges and power supplies are part of a country's ____ .",o:["infrastructure","solidarity","milestone","scholarship"],a:0},
{q:"The new solar project is a ____ in Egypt's energy cooperation.",o:["milestone","limitation","setback","delegate"],a:0},
{q:"Investors prefer countries with ____ economies.",o:["stable","annual","mutual","hybrid"],a:0},
{q:"Look! The workers ____ the new hospital.",o:["are painting","paint","are painted","painted"],a:0},
{q:"The final match ____ on TV right now.",o:["is being shown","is showing","shows","has shown"],a:0},
{q:"We ____ a forum in Cairo next week; the tickets are booked.",o:["are holding","hold","are held","will be holding by"],a:0},
{q:"I ____ what you mean now.",o:["understand","am understanding","am understood","understanding"],a:0}]},
{id:"s3",icon:"🔄",title:"Grammar: rewrite / transform",ar:"قواعد: إعادة صياغة",qs:[
{q:"Engineers are repairing the bridge. → The bridge ____ .",o:["is being repaired","is repairing","is repaired by now","are being repaired"],a:0},
{q:"Right now, the students are working on a project. (at the moment) → ____ , the students are working on a project.",o:["At the moment","At moment","In the moment","On the moment"],a:0},
{q:"Choose the correct question: '____ ?' — 'Yes, new scholarships are being offered this year.'",o:["Are new scholarships being offered this year","Are new scholarships offering this year","Is new scholarships being offered","Do new scholarships being offered"],a:0}]},
{id:"s4",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["In a small village in western Uganda, a group of Egyptian and Ugandan engineers is installing solar-powered water pumps. Until last year, women and children walked for hours every day to fetch water from a distant river. Now, clean water is being pumped directly to the village, and a new health centre is being built next to the school. 'The children are attending school more regularly, because they don't spend their mornings carrying water,' says the head teacher. The project is part of a wider programme that aims to bring water and electricity to 500 rural communities by 2030. Its organisers believe that small, practical projects often change more lives than huge, expensive ones."],qs:[
{q:"What are the engineers installing?",o:["solar-powered water pumps","wind turbines","new roads","mobile phone towers"],a:0},
{q:"What did women and children use to do?",o:["walk for hours to fetch water","work in factories","travel to the city","sell crops"],a:0},
{q:"What is being built next to the school?",o:["a health centre","a bridge","a market","a stadium"],a:0},
{q:"How many communities does the programme aim to reach by 2030?",o:["500","50","5,000","5"],a:0},
{t:"open",q:"Why are the children attending school more regularly?",a:"Because they no longer spend their mornings carrying water from the distant river.",m:1}]},
{id:"s5",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct Arabic translation: 'Egypt is strengthening its ties with African countries through trade, education and health projects.'",o:["تعزز مصر علاقاتها مع الدول الأفريقية من خلال مشروعات التجارة والتعليم والصحة.","عززت مصر علاقاتها مع الدول الأوروبية من خلال التجارة.","تضعف علاقات مصر مع الدول الأفريقية بسبب التجارة.","ستعزز الدول الأفريقية التعليم في مصر."],a:0},
{q:"Choose the correct English translation: «يتم تدريب الأطباء المحليين في المستشفيات المصرية.»",o:["Local doctors are being trained in Egyptian hospitals.","Local doctors are training Egyptian hospitals.","Egyptian doctors trained local hospitals.","Local doctors will train in Egypt."],a:0},
{t:"open",q:"Translate into Arabic: 'Mutual cooperation is creating jobs and boosting growth on both sides.'",a:"التعاون المتبادل يوفر فرص عمل ويعزز النمو على كلا الجانبين.",m:1}]},
{id:"s6",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{q:"Where did Phileas Fogg live?",o:["in Savile Row, London","in Paris","in Bombay","in Cairo"],a:0},
{q:"Why did Passepartout want to work for Mr. Fogg?",o:["He wanted a quiet, regular life.","He wanted to travel the world.","He needed a lot of money.","He wanted to be a detective."],a:0},
{t:"open",q:"Describe Phileas Fogg's character as it appears in Chapter 1.",a:"He was calm, precise and extremely punctual; he lived by strict habits and timetables, spoke little but clearly, and valued order and discipline above all things.",m:1}]},
{id:"s7",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write an essay (150–180 words) on: 'The importance of cooperation between Egypt and African countries.' Use the present continuous (active and passive) at least twice.",a:"Model plan: Hook + thesis → Body 1: economy (roads are being built, trade is expanding) → Body 2: health & education (convoys are being sent, scholarships) → Conclusion: restate + final thought.",m:4}]}]};
window.SCHOOL.sec2.units[1]={n:1,title:"Egypt-Africa Cooperation",ar:"التعاون المصري الأفريقي",icon:"🌍",
 intro:"مصر بوابة أفريقيا: التجارة والبنية التحتية والصحة والتعليم والشراكات — مع المضارع المستمر المبني للمعلوم والمجهول وكتابة المقال.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
