/* Skolish · تانية بكالوريا · Term 1 · Unit 4 — original Skolish content */
(function(){
const W={
leftover:{e:"🍲",pos:"adj/n",ar:"باقي الأكل / بواقي",def:"food that remains after a meal and can still be eaten",ex:"We turned yesterday's leftover rice into a delicious dish.",exAr:"حوّلنا رز امبارح الباقي لأكلة جميلة."},
confusion:{e:"😕",pos:"n",ar:"لخبطة / ارتباك",def:"a state of not understanding something clearly",ex:"There is often confusion about dates printed on food packages.",exAr:"فيه غالبًا لخبطة بخصوص التواريخ المطبوعة على علب الأكل."},
recommendation:{e:"📝",pos:"n",ar:"توصية",def:"a suggestion about what should be done",ex:"The report ends with three clear recommendations.",exAr:"التقرير بينتهي بتلات توصيات واضحة."},
generosity:{e:"🎁",pos:"n",ar:"كرم",def:"the quality of being kind and willing to give",ex:"With more generosity, restaurants can share extra meals with food banks.",exAr:"بكرم أكتر، المطاعم ممكن تشارك الوجبات الزيادة مع بنوك الطعام."},
reduce:{e:"📉",pos:"v",ar:"يقلّل",def:"to make something smaller in amount or size",ex:"Planning meals can reduce food waste at home.",exAr:"تخطيط الوجبات ممكن يقلل هدر الأكل في البيت.",ant:"increase"},
significantly:{e:"📊",pos:"adv",ar:"بشكل ملحوظ",def:"in an important or noticeable way",ex:"Waste fell significantly after the campaign.",exAr:"الهدر قل بشكل ملحوظ بعد الحملة."},
storage:{e:"🧊",pos:"n",ar:"تخزين",def:"the way or place in which things are kept for later use",ex:"Poor storage makes bread go bad quickly.",exAr:"التخزين الوحش بيخلي العيش يبوظ بسرعة."},
"brand loyalty":{e:"🏷️",pos:"n",ar:"الولاء للماركة",def:"a strong preference for buying from the same company again and again",ex:"Clever adverts build brand loyalty from a young age.",exAr:"الإعلانات الذكية بتبني الولاء للماركة من سن صغير."},
logo:{e:"Ⓜ️",pos:"n",ar:"شعار",def:"a small design that represents a company",ex:"Some people pay more just for a famous logo.",exAr:"فيه ناس بتدفع أكتر علشان شعار مشهور بس."},
belonging:{e:"🫂",pos:"n",ar:"انتماء",def:"the feeling of being accepted as part of a group",ex:"Wearing the club T-shirt gives fans a sense of belonging.",exAr:"لبس تيشيرت النادي بيدي المشجعين إحساس بالانتماء."},
preference:{e:"👍",pos:"n",ar:"تفضيل",def:"a greater liking for one thing than another",ex:"My preference is for simple designs.",exAr:"تفضيلي للتصميمات البسيطة."},
resist:{e:"✋",pos:"v",ar:"يقاوم",def:"to stop yourself from doing or accepting something",ex:"It was hard to resist the offer.",exAr:"كان صعب أقاوم العرض.",ant:"give in"},
consumer:{e:"🛍️",pos:"n",ar:"مستهلك",def:"a person who buys goods or services",ex:"A mindful consumer compares quality, not logos.",exAr:"المستهلك الواعي بيقارن الجودة مش الشعارات."},
notification:{e:"🔔",pos:"n",ar:"إشعار",def:"a message from an app that appears on your screen",ex:"Turn off notifications while you study.",exAr:"اقفل الإشعارات وانت بتذاكر."},
concentration:{e:"🎯",pos:"n",ar:"تركيز",def:"the ability to give all your attention to one thing",ex:"Repeated alerts break your concentration.",exAr:"التنبيهات المتكررة بتكسر تركيزك."},
scroll:{e:"📜",pos:"v",ar:"يقلّب / يسكرول",def:"to move through content on a screen",ex:"Stop scrolling and finish your homework first.",exAr:"بطّل تسكرول وخلص واجبك الأول."},
urgency:{e:"⏰",pos:"n",ar:"إلحاح / استعجال",def:"a feeling that you must act immediately",ex:"'Only two left!' creates a false sense of urgency.",exAr:"«باقي اتنين بس!» بتعمل إحساس مزيف بالاستعجال."},
"loss aversion":{e:"😨",pos:"n",ar:"الخوف من الخسارة",def:"the fear of missing a possible benefit, which makes people act quickly",ex:"Countdown clocks use loss aversion to push shoppers.",exAr:"عدادات الوقت بتستغل الخوف من الخسارة علشان تزق المشترين."},
impulsive:{e:"💥",pos:"adj",ar:"متهوّر / اندفاعي",def:"acting suddenly without thinking carefully",ex:"Black Friday encourages impulsive buying.",exAr:"البلاك فرايداي بيشجع على الشرا الاندفاعي.",ant:"careful"},
purchase:{e:"🧾",pos:"n/v",ar:"شراء / يشتري",def:"something you buy; to buy",ex:"Think twice before every purchase.",exAr:"فكر مرتين قبل أي عملية شرا."},
"fall for":{e:"🎣",pos:"phr v",ar:"ينخدع بـ",def:"to be tricked into believing something",ex:"Many shoppers have fallen for fake discounts.",exAr:"مشترين كتير انخدعوا بخصومات مزيفة."}
};
const X={"food bank":{e:"🥫",ar:"بنك الطعام",def:"an organisation that collects food and gives it to people in need",ex:"The restaurant sends extra meals to a food bank."},
"expiry date":{e:"📆",ar:"تاريخ انتهاء الصلاحية",def:"the date after which food should not be eaten",ex:"Check the expiry date before buying."},
bargain:{e:"💲",ar:"صفقة / لقطة",def:"something bought for less than its usual price",ex:"It looked like a bargain, but the quality was poor."},
advertisement:{e:"📺",ar:"إعلان",def:"a message that tries to persuade people to buy",ex:"The advertisement promised happiness."},
review:{e:"⭐",ar:"تقييم / مراجعة",def:"a written opinion about a product or app",ex:"A balanced review mentions benefits and drawbacks."},
discount:{e:"🔖",ar:"خصم",def:"a reduction in the usual price",ex:"The shop offered a 50% discount."},
drawback:{e:"➖",ar:"عيب",def:"a disadvantage",ex:"The main drawback is the constant alerts."},
app:{e:"📱",ar:"تطبيق",def:"a software program designed for a particular function",ex:"The app helps users plan their meals."}};
const VOCAB=[
{t:"Lesson 1 · Food Waste",ar:"هدر الطعام",keys:["leftover","confusion","recommendation","generosity","reduce","significantly","storage"]},
{t:"Lesson 2 · Beyond the Brand",ar:"ورا الماركة",keys:["brand loyalty","logo","belonging","preference","resist","consumer"]},
{t:"Lesson 3 · Digital Consumption",ar:"الاستهلاك الرقمي",keys:["notification","concentration","scroll"]},
{t:"Lesson 4 · Black Friday and Sales Culture",ar:"البلاك فرايداي وثقافة الأوكازيون",keys:["urgency","loss aversion","impulsive","purchase","fall for"]}
];
const READING=[
{id:"b4u4r1",kind:"read",title:"The School Canteen Report",ar:"تقرير كانتين المدرسة",g:"f",lines:[
["Introduction: This report examines food waste in our school canteen and suggests ways to reduce it.","مقدمة: التقرير ده بيدرس هدر الأكل في كانتين مدرستنا وبيقترح طرق لتقليله."],
["Over two weeks, the student council weighed the food left on plates every day.","على مدار أسبوعين، اتحاد الطلبة وزن الأكل اللي بيتساب في الأطباق كل يوم."],
["On average, about thirty kilograms of food were thrown away daily.","في المتوسط، حوالي ٣٠ كيلو أكل كانوا بيترموا يوميًا."],
["Most of the waste was bread and rice, which were served in portions that were too large.","معظم الهدر كان عيش ورز، كانوا بيتقدموا بكميات كبيرة زيادة."],
["There was also confusion about the 'best before' labels on yoghurt pots.","وكان فيه لخبطة بخصوص لافتات «يفضل استهلاكه قبل» على علب الزبادي."],
["As a result of poor storage, some fruit went bad before it was sold.","نتيجة للتخزين السيئ، بعض الفاكهة باظت قبل ما تتباع."],
["Recommendations: First, the canteen should offer small and large portions.","التوصيات: أولًا، الكانتين المفروض يقدم أطباق صغيرة وكبيرة."],
["Second, a short lesson should explain the difference between 'best before' and 'use by'.","تانيًا، درس قصير المفروض يشرح الفرق بين «يفضل قبل» و«يُستخدم قبل»."],
["Finally, with a little generosity, untouched leftover meals could be donated to a local food bank.","وأخيرًا، بشوية كرم، الوجبات الباقية اللي محدش لمسها ممكن تتبرع لبنك طعام محلي."],
["If these steps are taken, waste could be reduced significantly within one term.","لو الخطوات دي اتعملت، الهدر ممكن يقل بشكل ملحوظ في خلال ترم واحد."]],
qs:[{q:"How did the student council measure waste?",o:["by weighing food left on plates","by asking teachers","by counting students","by guessing"],a:0},
{q:"How much food was thrown away daily on average?",o:["about thirty kilograms","three kilograms","three hundred kilograms","nothing"],a:0},
{q:"Why was bread and rice wasted?",o:["Portions were too large.","They were expensive.","Students were allergic.","They were cold."],a:0},
{q:"'As a result of poor storage' is an example of ____ .",o:["fronting","a question","a recommendation","a title"],a:0},
{q:"Which is one of the report's recommendations?",o:["offering small and large portions","closing the canteen","banning bread","raising prices"],a:0},
{q:"A formal report recommendation tells readers ____ .",o:["what should be done","what happened first","what the writer likes","what a logo looks like"],a:0}],
open:[{q:"Suggest two possible causes of the canteen waste and two practical actions, using the report.",a:"Causes: portions that are too large; confusion about date labels (also poor storage). Actions: offer small and large portions; teach students the difference between 'best before' and 'use by', or donate untouched meals to a food bank."},
{q:"JRE: Should schools be responsible for teaching students about food waste?",a:"Judgment: Yes. Reasoning: Schools reach every student and can change habits early. Evidence: The report shows that confusion about labels causes waste, and a short lesson could solve that problem."}]},
{id:"b4u4r2",kind:"listen",title:"Why Do We Love Logos?",ar:"ليه بنحب الشعارات؟",g:"m",lines:[
["Why would someone pay three times more for the same T-shirt just because of a logo?","ليه حد يدفع تلات أضعاف في نفس التيشيرت علشان شعار بس؟"],
["The answer is not about cotton; it is about feelings.","الإجابة مش في القطن؛ دي في المشاعر."],
["Brands connect their products with identity, success and a sense of belonging.","الماركات بتربط منتجاتها بالهوية والنجاح والإحساس بالانتماء."],
["Once we trust a brand, brand loyalty makes us choose it again without comparing.","أول ما نثق في ماركة، الولاء للماركة بيخلينا نختارها تاني من غير ما نقارن."],
["A mindful consumer asks a simple question: am I paying for quality or for a name?","المستهلك الواعي بيسأل سؤال بسيط: أنا بدفع في الجودة ولا في الاسم؟"]],
qs:[{q:"According to the speaker, people pay more for logos because of ____ .",o:["feelings","cotton","size","colour"],a:0},
{q:"Brands connect products with ____ .",o:["identity, success and belonging","weather","history lessons","sports results"],a:0},
{q:"Brand loyalty makes people ____ .",o:["choose the same brand without comparing","compare every product","stop buying","make their own clothes"],a:0},
{q:"A mindful consumer asks whether they are paying for ____ .",o:["quality or a name","delivery or packaging","music or adverts","friends or family"],a:0},
{q:"The speaker's attitude to brands is ____ .",o:["critical but balanced","very angry","completely positive","uninterested"],a:0}]},
{id:"b4u4r3",kind:"listen",title:"An App Review",ar:"تقييم لتطبيق",g:"f",lines:[
["I have been using a study-planner app for three months.","بقالي تلات شهور بستخدم تطبيق لتنظيم المذاكرة."],
["On the positive side, it helps me access my timetable and notes quickly.","من الناحية الإيجابية، بيساعدني أوصل لجدولي وملاحظاتي بسرعة."],
["However, it sends far too many notifications, which break my concentration.","لكن بيبعت إشعارات كتير أوي، وده بيكسر تركيزي."],
["It also encourages me to scroll through other users' timetables, which wastes time.","وكمان بيشجعني أسكرول في جداول المستخدمين التانيين، وده بيضيع وقت."],
["Overall, I would recommend it, but only with notifications turned off.","بشكل عام، بنصح بيه، بس والإشعارات مقفولة."]],
qs:[{q:"How long has the speaker used the app?",o:["three months","three days","three years","one week"],a:0},
{q:"What is one benefit of the app?",o:["quick access to the timetable and notes","free food","no notifications","games"],a:0},
{q:"Why are the notifications a problem?",o:["They break concentration.","They are too quiet.","They are in another language.","They cost money."],a:0},
{q:"A balanced review should include ____ .",o:["benefits and drawbacks","only praise","only complaints","no recommendation"],a:0},
{q:"The speaker's final recommendation is to use the app ____ .",o:["with notifications turned off","all night","without a timetable","only on Fridays"],a:0}]},
{id:"b4u4r4",kind:"read",title:"Only Two Left!",ar:"باقي اتنين بس!",g:"f",lines:[
["At midnight on Black Friday, Rahma's phone lit up with an alert: 'Only two left! Sale ends in 9:59!'","في نص ليلة البلاك فرايداي، موبايل رحمة نوّر بتنبيه: «باقي اتنين بس! العرض بيخلص بعد ٩:٥٩!»"],
["The headphones were 'sixty per cent off', and the countdown clock was ticking.","السماعات كانت «خصم ستين في المية»، والعداد شغال."],
["Rahma felt a sudden urgency; she was afraid of losing the bargain.","رحمة حست باستعجال مفاجئ؛ كانت خايفة تخسر اللقطة."],
["This feeling is called loss aversion, and shops have used it for years.","الإحساس ده اسمه الخوف من الخسارة، والمحلات بتستخدمه بقالها سنين."],
["Instead of buying immediately, Rahma checked the price history on another website.","بدل ما تشتري على طول، رحمة شافت تاريخ السعر على موقع تاني."],
["She discovered that the 'original' price had been raised only a week earlier.","اكتشفت إن السعر «الأصلي» كان اتزود من أسبوع بس."],
["Not only was the discount fake, but the same headphones were cheaper in a local shop.","مش بس الخصم كان مزيف، لكن نفس السماعات كانت أرخص في محل قريب."],
["Only after comparing prices did she realise how close she had come to falling for the trick.","بس بعد ما قارنت الأسعار فهمت قد إيه كانت قربت تنخدع."],
["Since then, she has followed one rule: never make an impulsive purchase after midnight.","ومن ساعتها، ماشية على قاعدة واحدة: عمرها ما تشتري شرا اندفاعي بعد نص الليل."]],
qs:[{q:"What did the alert say?",o:["Only two left! Sale ends soon.","Your order has arrived.","Happy birthday!","The shop is closed."],a:0},
{q:"The feeling Rahma had is called ____ .",o:["loss aversion","brand loyalty","belonging","generosity"],a:0},
{q:"What did Rahma do instead of buying immediately?",o:["checked the price history","called her friend","bought two","turned off her phone"],a:0},
{q:"What did she discover?",o:["The original price had been raised a week earlier.","The headphones were free.","The shop was in Paris.","The sale had ended."],a:0},
{q:"'Only after comparing prices did she realise …' is an example of ____ .",o:["inversion after a fronted phrase","a question","the passive","a conditional"],a:0},
{q:"Her new rule is about avoiding ____ purchases.",o:["impulsive","careful","cheap","online"],a:0}],
open:[{q:"Identify two techniques the shop used to create pressure and one action a mindful consumer can take.",a:"Techniques: a limited-stock message ('Only two left!') and a countdown clock. Action: compare prices on other websites or in local shops before buying, or wait a day before purchasing."},
{q:"JRE: Do sales events like Black Friday help or harm consumers?",a:"Judgment: They can help careful shoppers but often harm impulsive ones. Reasoning: Real discounts exist, yet urgency and loss aversion push people to buy without thinking. Evidence: Rahma almost paid for a fake discount until she checked the price history and found the same headphones cheaper locally."}]}
];
const GRAMMAR=[
{id:"b4u4g1",title:"Present Perfect Simple & Continuous",ar:"المضارع التام والتام المستمر",video:"u4g1",blocks:[
{type:"intro",en:"The *present perfect* connects the past with the present: experiences, changes, and actions that started in the past and continue now.",ar:"المضارع التام بيربط الماضي بالحاضر: خبرات، تغييرات، أو حاجة بدأت زمان ولسه مستمرة."},
{type:"table",title:"Form · التكوين",head:["","Form","Example"],rows:[["Simple ✔","have / has + p.p.","Shops have used countdown clocks for years."],["Simple ✖","haven't / hasn't + p.p.","She hasn't bought anything yet."],["Continuous","have / has been + V-ing","I have been using this app for three months."],["Question","Have / Has + subject + p.p.?","Have you ever fallen for a fake discount?"]],neg:-1},
{type:"uses",title:"Uses & time words · الاستخدامات",ar:"",items:[["🌍","Experience","ever / never / once / twice","خبرة"],["📈","Change / result","Researchers have found that …","تغيير أو نتيجة"],["⏳","Up to now","for / since / so far / recently / lately","لحد دلوقتي"],["✅","Just / already / yet","He has just written the report.","لسه حالًا / خلاص / لسه"]]},
{type:"tip",en:"Don't use the present perfect with a finished past time: *I have bought it yesterday* ✘ → *I bought it yesterday* ✔.",ar:"ممنوع مع yesterday / ago / last … — دول ماضي بسيط."},
{type:"list",title:"Common mistakes · أخطاء شائعة",items:["✘ He has write a report → ✔ He has written a report","✘ He have written → ✔ He has written","✘ He has writing → ✔ He has been writing","for + مدة (for years) · since + بداية (since 2020)"]}],
ex:[{type:"mcq",title:"Only one sentence is correct",ar:"جملة واحدة بس صح",items:[
{q:"Choose the correct sentence:",o:["He has written a report for the manager.","He has write a report for the manager.","He have written a report for the manager.","He has writing a report for the manager."],a:0},
{q:"Shops ____ countdown clocks for years.",o:["have used","uses","are using","use"],a:0},
{q:"Many shoppers ____ for loss-aversion tricks at least once.",o:["have fallen","has fallen","fall","are falling"],a:0},
{q:"Researchers ____ that sale shoppers often spend more overall.",o:["have found","has found","finding","have find"],a:0},
{q:"Schools ____ several programmes to support students in recent years.",o:["have introduced","introduces","introduce","are introduced"],a:0},
{q:"I ____ this app since January.",o:["have been using","used","am using","use"],a:0},
{q:"Digital platforms ____ the way people receive advertising.",o:["have changed","changed yesterday","has changed","are change"],a:0},
{q:"She bought the headphones ____ .",o:["two days ago","since Monday","for two days","so far"],a:0}]},
{type:"fill",title:"Complete with the present perfect",ar:"كمّل بالمضارع التام",items:[
{q:"Museums ____ (develop) new ways to share history.",a:"have developed"},
{q:"The app ____ (notify) me five times today.",a:"has notified"},
{q:"We ____ (not / reduce) our waste yet.",a:"haven't reduced"},
{q:"How long ____ you ____ (wait)? — For an hour.",a:"have / been waiting"}]}]},
{id:"b4u4g2",title:"Fronting & Inversion",ar:"التقديم للتوكيد والقلب",video:"u4g2",blocks:[
{type:"intro",en:"In formal writing, we can move a phrase to the *front* of a sentence for emphasis or to link ideas. After some negative or limiting words, we *invert* the subject and auxiliary.",ar:"في الكتابة الرسمية بنقدّم عبارة لأول الجملة علشان التوكيد أو الربط. وبعد كلمات النفي أو التقييد بنقلب: فعل مساعد + فاعل."},
{type:"table",title:"Fronting · التقديم",head:["Normal","Fronted","Effect"],rows:[["Bread goes bad quickly as a result of poor storage.","As a result of poor storage, bread goes bad quickly.","cause first"],["Rahma checked the prices later that night.","Later that night, Rahma checked the prices.","time focus"],["The real problem lies beneath the discounts.","Beneath the discounts lies the real problem.","dramatic"]],neg:-1},
{type:"uses",title:"Inversion · القلب",ar:"",items:[["🚫","Never / Rarely / Seldom","Never have I seen such a fake discount.","never + have + I"],["⏱️","Only after / Only when","Only after comparing prices did she realise …","only after + did"],["➕","Not only … but also","Not only was the discount fake, but it was also old.","not only + was"],["⚡","Hardly … when / No sooner … than","No sooner had I paid than the price dropped.","had + subject"]]},
{type:"tip",en:"In inversion use *do / does / did* when there's no auxiliary: *Only then did he understand* (not *understood he*).",ar:"لو مفيش فعل مساعد استخدم do / does / did والفعل يرجع مصدر."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["As a result of poor storage, … ✔ (not 'As a result poor storage')","Only after examining the evidence did the researchers revise their conclusion ✔","Furthermore / Moreover / In addition at the start = linking"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"Choose the correct fronting:",o:["As a result of poor storage, bread goes bad quickly.","As a result poor storage, bread goes bad quickly.","As result of poor storage bread go bad quickly.","Poor storage as a result, goes bad bread."],a:0},
{q:"Only after examining the evidence ____ their conclusion.",o:["did the researchers revise","the researchers revised","did the researchers revised","researchers did revise"],a:0},
{q:"Never ____ such a long queue.",o:["have I seen","I have seen","I saw","seen I have"],a:0},
{q:"Not only ____ expensive, but it was also badly made.",o:["was the jacket","the jacket was","did the jacket","the jacket"],a:0},
{q:"No sooner ____ the order than the price dropped.",o:["had I placed","I had placed","did I place","I placed"],a:0},
{q:"Rarely ____ shoppers check the original price.",o:["do","are","have","does"],a:0}]},
{type:"fill",title:"Rewrite with inversion",ar:"أعد الكتابة بالقلب",items:[
{q:"I have never bought anything at midnight. → Never ____ anything at midnight.",a:"have I bought"},
{q:"She understood the trick only after she compared prices. → Only after comparing prices ____ the trick.",a:"did she understand"},
{q:"The offer was fake and it was also old. → Not only ____ fake, but it was also old.",a:"was the offer"}]}]}
];
const VSTUDY={fam:[["confuse","confusion (n) · confusing (adj) · confused (adj)"],["recommend","recommendation (n)"],["generous","generosity (n) · generously (adv)"],["reduce","reduction (n)"],["store","storage (n)"],["loyal","loyalty (n) · loyally (adv) · disloyal (adj)"],["belong","belonging (n) · belongings (n pl)"],["prefer","preference (n) · preferable (adj)"],["resist","resistance (n) · resistant (adj) · irresistible (adj)"],["notify","notification (n)"],["concentrate","concentration (n)"],["consume","consumer (n) · consumption (n)"]],
preps:[["🛍️","spend money on","Teenagers spend a lot on brands."],["✋","resist the temptation to","She resisted the temptation to buy."],["🎣","fall for a trick","Don't fall for fake discounts."],["🫂","belong to","Fans feel they belong to a group."],["🧠","concentrate on","Concentrate on your studies."],["👍","prefer A to B","My brother prefers simple designs to logos."]],
confuse:[["prefer / preference","prefer (v) · preference (n): She prefers tea to coffee."],["reduce / decrease","reduce = يقلل حاجة (transitive) · decrease = يقل أو يقلل"],["for / since","for + مدة · since + نقطة بداية"],["resist / insist","resist = يقاوم · insist = يصمم"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"Many young people want to ____ to a group through their clothes. (belonging)",o:["belong","belonging","belongings","belonged"],a:0},
{q:"Good service can make customers more ____ to a shop. (loyalty)",o:["loyal","loyalty","loyally","disloyal"],a:0},
{q:"My brother ____ simple designs to clothes with large names. (preference)",o:["prefers","preference","preferable","preferring"],a:0},
{q:"It was difficult to ____ the offer because the price was very low. (resistance)",o:["resist","resistance","resistant","resisting"],a:0},
{q:"The app will ____ users when a new lesson is uploaded. (notification)",o:["notify","notification","notified","notifying"],a:0},
{q:"Good ____ is necessary when reading long texts online. (concentrate)",o:["concentration","concentrate","concentrated","concentrating"],a:0}]}]};
const WRITING={
narrative:{title:"A Balanced App Review",ar:"تقييم متوازن لتطبيق",type:"Review · 120–150 words",plan:[["📱","Introduction","Name, purpose, how long you used it","اسمه وبيعمل إيه"],["👍","Positives","Develop each point with an example","المميزات بأمثلة"],["👎","Negatives","Drawbacks with effects","العيوب وتأثيرها"],["⭐","Recommendation","Who should use it and how","تنصح مين وإزاي"]],
model:"For the past four months, I have been using 'MealMate', an app that helps families plan meals and reduce food waste. On the positive side, it lets users record what is in the fridge and suggests recipes for leftovers, so less food is thrown away. It also reminds you when food is close to its expiry date, which has saved my family a lot of money. However, the app has two drawbacks. Firstly, it sends too many notifications, and they often break my concentration while I am studying. Secondly, the free version shows long advertisements that encourage impulsive purchases. Overall, I would recommend MealMate to busy families who want to waste less, but I advise them to turn off non-essential notifications and avoid clicking on the adverts. With these changes, it is a genuinely useful tool."},
essay:{title:"Report: Reducing Food Waste at School",ar:"تقرير رسمي: تقليل هدر الأكل",type:"Formal report · 150–180 words",plan:[["📌","Introduction","Purpose of the report","هدف التقرير"],["🔍","Findings","What you discovered, with numbers","النتائج بالأرقام"],["⚠️","Causes","Why the problem happens","الأسباب"],["✅","Recommendations","What should be done (should / it is recommended)","التوصيات"]],
model:"Introduction\nThe purpose of this report is to examine food waste in our school canteen and to recommend practical solutions.\n\nFindings\nOver a period of two weeks, the student council weighed uneaten food every day. On average, around thirty kilograms of food were wasted daily, mainly bread, rice and fruit.\n\nCauses\nAs a result of large fixed portions, many students left half of their meals. Moreover, there was confusion about date labels, and poor storage caused some fruit to go bad before it was sold.\n\nRecommendations\nFirstly, the canteen should offer small and large portions so that students can choose what they really need. Secondly, it is recommended that a short awareness session explain the difference between 'best before' and 'use by' dates. Finally, untouched meals should be donated to a local food bank.\n\nConclusion\nIf these measures are introduced, food waste is likely to fall significantly within one term."},
english:{title:"Persuasive Paragraph: Resisting Brand Pressure",ar:"فقرة إقناعية: مقاومة ضغط الماركات",type:"Persuasive paragraph · 100–120 words",plan:[["🎯","Claim","Your clear position","موقفك"],["🧠","Reason","Why","السبب"],["🔍","Example","A realistic example","مثال"],["🤝","Concession","Admit the other side","اعترف بالرأي التاني"]],
model:"Teenagers should learn to resist brand pressure when a cheaper product has the same quality. Brands sell feelings of success and belonging, but these feelings do not make a product last longer or work better. For example, two plain white T-shirts made from the same cotton may differ in price only because one has a famous logo. Of course, it is natural to want to feel part of a group, and some branded items really are better made. Nevertheless, a mindful consumer compares quality before paying for a name. By doing so, young people save money and build confidence that does not depend on what they wear."},
orderParas:["The purpose of this report is to examine food waste in our school canteen and recommend solutions.","Over two weeks, around thirty kilograms of food were wasted daily, mainly bread and rice.","As a result of large portions and confusing date labels, much of this food was thrown away.","Therefore, the canteen should offer smaller portions, explain date labels and donate untouched meals."],
theory:[{q:"A formal report recommendation should tell readers ____ .",o:["what should be done","what happened first","what the writer personally likes","what a logo looks like"],a:0},
{q:"Which sentence best develops a positive point in a review?",o:["It helps users access information quickly, which saves time before exams.","The app has several sections.","The app became popular last year.","The app is blue."],a:0},
{q:"Which heading is NOT usually part of a formal report?",o:["Once upon a time","Introduction","Findings","Recommendations"],a:0},
{q:"To be balanced in a discussion, you should ____ the other side.",o:["acknowledge","ignore","insult","hide"],a:0},
{q:"Which phrase is suitable for a formal recommendation?",o:["It is recommended that …","Gonna be great if …","Whatever, just …","LOL, try …"],a:0}]};
const GAMES={pairs:[["🍲","leftover"],["🏷️","brand loyalty"],["🔔","notification"],["⏰","urgency"],["💥","impulsive"],["🧊","storage"]],
spell:[["🍲","leftover"],["😕","confusion"],["🎁","generosity"],["📉","reduce"],["🧊","storage"],["Ⓜ️","logo"],["🫂","belonging"],["👍","preference"],["✋","resist"],["🛍️","consumer"],["🔔","notification"],["📜","scroll"],["⏰","urgency"],["💥","impulsive"],["🧾","purchase"]],
speed:[["He has written a report.",true],["He has write a report.",false],["Shops have used countdown clocks for years.",true],["Shops have used countdown clocks since years.",false],["I bought it two days ago.",true],["I have bought it two days ago.",false],["Never have I seen such a queue.",true],["Never I have seen such a queue.",false],["Only after comparing prices did she understand.",true],["Only after comparing prices she did understand.",false],["As a result of poor storage, bread goes bad.",true],["As a result poor storage, bread goes bad.",false]]};
const TEST={title:"Unit 4 Test",minutes:50,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"Food remaining after a meal is ____ food.",o:["leftover","storage","digital","loyal"],a:0},
{q:"Repeatedly choosing the same company shows brand ____ .",o:["loyalty","urgency","storage","consumption"],a:0},
{q:"'Only three left!' creates ____ .",o:["urgency","generosity","belonging","confusion"],a:0},
{q:"Fear of missing a possible benefit is ____ .",o:["loss aversion","brand loyalty","food storage","digital literacy"],a:0},
{q:"To 'fall for' a message means to ____ .",o:["be tricked by it","verify it","reject it","ignore it"],a:0},
{q:"The opposite of 'resist' is ____ .",o:["surrender","loyalty","preference","belonging"],a:0},
{q:"Shops ____ countdown clocks for years.",o:["have used","uses","use","are used"],a:0},
{q:"Choose the correct sentence:",o:["He has written a report for the manager.","He have written a report for the manager.","He has write a report for the manager.","He has writing a report for the manager."],a:0},
{q:"Only after examining the evidence ____ their conclusion.",o:["did the researchers revise","the researchers revised","researchers did revised","did revise researchers"],a:0},
{q:"Stop ____ and finish your homework first.",o:["scrolling","to scroll","scroll","scrolled"],a:0}]},
{id:"s2",icon:"🔤",title:"Word formation",ar:"كوّن الكلمة الصح",qs:[
{q:"Good service can make customers more ____ . (loyalty)",o:["loyal","loyally","loyalty","loyalist"],a:0},
{q:"Community support can increase young people's sense of ____ . (belong)",o:["belonging","belong","belonged","belongs"],a:0},
{q:"The app will ____ users about new lessons. (notification)",o:["notify","notified","notifies","notifying"],a:0}]},
{id:"s3",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["Sales events such as Black Friday have spread to many countries in recent years. Shops claim that they help customers save money, and real bargains do exist. However, researchers have found that many shoppers spend more overall during these events. Countdown clocks, limited-stock messages and repeated notifications create a feeling of urgency, which encourages impulsive purchases. In addition, some online stores raise their 'original' prices a few weeks before the sale, so the discount appears larger than it really is. Experts advise consumers to make a shopping list in advance, compare prices on several websites and wait twenty-four hours before buying expensive items."],qs:[
{q:"What have researchers found about sales events?",o:["Many shoppers spend more overall.","Everyone saves money.","Shops lose money.","Sales are illegal."],a:0},
{q:"Which technique creates urgency?",o:["countdown clocks","shopping lists","price comparison","waiting a day"],a:0},
{q:"Why do some stores raise 'original' prices before a sale?",o:["to make the discount look larger","to pay workers","to reduce waste","to help customers"],a:0},
{q:"Which is one piece of expert advice?",o:["wait twenty-four hours before buying expensive items","buy at midnight","turn on all notifications","trust every discount"],a:0},
{t:"open",q:"True or False? Justify: 'All discounts during Black Friday are real.'",a:"False. Some online stores raise their original prices before the sale, so the discount appears larger than it really is.",m:1}]},
{id:"s4",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct translation: 'A mindful consumer compares quality before paying for a name.'",o:["المستهلك الواعي يقارن الجودة قبل أن يدفع ثمن اسم.","المستهلك يدفع دائمًا ثمن الأسماء المشهورة.","الجودة لا تهم المستهلك الواعي.","الأسماء المشهورة أعلى جودة دائمًا."],a:0},
{t:"open",q:"Translate into English: «يمكن أن يقل هدر الطعام بشكل ملحوظ إذا خططت الأسر لوجباتها.»",a:"Food waste can be reduced significantly if families plan their meals.",m:1}]},
{id:"s5",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{t:"open",q:"Explain how the tree on the rock tower becomes a bridge, and why the explorers' success immediately turns into a crisis.",a:"They cut down the tree so that it fell across the chasm onto the plateau and crossed on it. Soon after, Gomez pushed the tree into the chasm, trapping them on the plateau with no known way down.",m:1},
{t:"open",q:"How are Zambo and Gomez contrasting examples of loyalty and betrayal?",a:"Gomez betrays the team by destroying the bridge to take revenge for Pedro Lopez, while Zambo stays loyal, climbs the tower, sends food and ammunition across and promises to wait below.",m:1}]},
{id:"s6",icon:"⚖️",title:"JRE",ar:"حُكم – تبرير – دليل",qs:[
{t:"open",q:"JRE: Can mindful consumption help teenagers make freer choices?",a:"Judgment: Yes. Reasoning: When teenagers understand techniques like urgency and brand loyalty, they are less controlled by them. Evidence: A shopper who compares prices and waits a day before buying avoids fake discounts and impulsive purchases.",m:2}]},
{id:"s7",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a 150–180-word formal report on food waste in your school canteen. Include findings, causes and recommendations.",a:"Model plan: Introduction (purpose) → Findings (numbers) → Causes (portions, labels, storage) → Recommendations (should / it is recommended that) → Conclusion.",m:4}]}]};
window.SCHOOL.bac2.units[4]={n:4,title:"The Power of Choice",ar:"قوة الاختيار",icon:"🛍️",
 intro:"هدر الطعام، الماركات والانتماء، الاستهلاك الرقمي، والبلاك فرايداي — مع المضارع التام والتقديم والقلب والتقرير الرسمي والتقييم.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
