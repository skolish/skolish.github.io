/* Skolish · تانية ثانوي عام · Term 1 · Unit 4 — original Skolish content */
(function(){
const W={
"natural disaster":{e:"🌪️",pos:"n",ar:"كارثة طبيعية",def:"a sudden event in nature, such as a flood or earthquake, that causes great damage",ex:"Floods are the most common natural disaster in the world.",exAr:"الفيضانات أكتر كارثة طبيعية منتشرة في العالم."},
forecast:{e:"🌦️",pos:"n / v",ar:"توقّع (الطقس) / يتنبأ",def:"a statement about what the weather will be like",ex:"The forecast says heavy rain is coming.",exAr:"توقعات الطقس بتقول إن فيه مطر تقيل جاي."},
accuracy:{e:"🎯",pos:"n",ar:"دقة",def:"how correct or exact something is",ex:"Satellites have improved the accuracy of forecasts.",exAr:"الأقمار الصناعية حسّنت دقة التوقعات."},
meteorologist:{e:"👩‍🔬",pos:"n",ar:"خبير أرصاد جوية",def:"a scientist who studies and forecasts the weather",ex:"Meteorologists use radar to track storms.",exAr:"خبرا الأرصاد بيستخدموا الرادار علشان يتابعوا العواصف."},
humidity:{e:"💧",pos:"n",ar:"الرطوبة",def:"the amount of water in the air",ex:"High humidity makes hot days feel even hotter.",exAr:"الرطوبة العالية بتخلي الأيام الحر تبان أحر."},
track:{e:"🛰️",pos:"v",ar:"يتتبع",def:"to follow or watch the movement of something",ex:"Scientists track hurricanes for days.",exAr:"العلماء بيتتبعوا الأعاصير لأيام."},
intensity:{e:"📶",pos:"n",ar:"شدة",def:"how strong or powerful something is",ex:"The storm grew in intensity overnight.",exAr:"العاصفة زادت شدتها بالليل."},
pose:{e:"⚠️",pos:"v",ar:"يشكّل (خطر)",def:"to cause a problem or danger",ex:"Earthquakes pose a serious threat to old buildings.",exAr:"الزلازل بتشكّل خطر كبير على المباني القديمة."},
"tectonic plates":{e:"🌋",pos:"n",ar:"الصفائح التكتونية",def:"the huge pieces of rock that form the Earth's surface and move slowly",ex:"Earthquakes happen when tectonic plates move suddenly.",exAr:"الزلازل بتحصل لما الصفائح التكتونية تتحرك فجأة."},
drill:{e:"🚨",pos:"n",ar:"تدريب (طوارئ)",def:"practice activities to prepare for real emergencies",ex:"Our school holds a fire drill every term.",exAr:"مدرستنا بتعمل تدريب حريق كل ترم."},
"emergency kit":{e:"🧰",pos:"n",ar:"شنطة طوارئ",def:"a bag with water, food, a torch and medicine for emergencies",ex:"Every family should keep an emergency kit at home.",exAr:"كل أسرة لازم تحتفظ بشنطة طوارئ في البيت."},
"non-perishable":{e:"🥫",pos:"adj",ar:"مش بيبوظ بسرعة",def:"(of food) able to be kept for a long time without going bad",ex:"Store non-perishable food like tins and dates.",exAr:"خزّن أكل مش بيبوظ زي المعلبات والبلح."},
waterproof:{e:"☔",pos:"adj",ar:"ضد المية",def:"not allowing water to go through",ex:"Keep important documents in a waterproof container.",exAr:"احتفظ بالورق المهم في علبة ضد المية."},
evacuate:{e:"🏃",pos:"v",ar:"يُخلي / يهرب من مكان",def:"to move people from a dangerous place to a safe one",ex:"Thousands of people were evacuated before the flood.",exAr:"آلاف الناس اتخلوا قبل الفيضان."},
trapped:{e:"🪤",pos:"adj",ar:"محاصر / محبوس",def:"unable to escape from a dangerous place",ex:"Rescuers saved a family trapped under the ruins.",exAr:"فرق الإنقاذ أنقذت أسرة محاصرة تحت الأنقاض."},
strike:{e:"⚡",pos:"v",ar:"يضرب (عاصفة / زلزال)",def:"(of a disaster) to happen suddenly and cause damage",ex:"The storm struck the coastal town at midnight.",exAr:"العاصفة ضربت المدينة الساحلية نص الليل."},
blocked:{e:"🚧",pos:"adj",ar:"مقفول / مسدود",def:"closed so that nothing can pass",ex:"Fallen trees blocked the main road.",exAr:"الشجر اللي وقع قفل الطريق الرئيسي."},
"in advance":{e:"⏩",pos:"phr",ar:"مقدمًا / بدري",def:"before something happens",ex:"Pack your emergency kit in advance.",exAr:"جهّز شنطة الطوارئ بدري."},
preparedness:{e:"🛡️",pos:"n",ar:"الاستعداد",def:"being ready for a dangerous situation",ex:"Disaster preparedness saves lives.",exAr:"الاستعداد للكوارث بينقذ أرواح."},
adaptation:{e:"🦎",pos:"n",ar:"تكيّف",def:"changing to suit new conditions",ex:"Climate adaptation is now a priority for every country.",exAr:"التكيف مع المناخ بقى أولوية لكل دولة."}
};
const X={
earthquake:{e:"🏚️",ar:"زلزال",def:"a sudden shaking of the ground",ex:"The earthquake lasted only thirty seconds."},
flood:{e:"🌊",ar:"فيضان / سيل",def:"a large amount of water covering land that is usually dry",ex:"Heavy rain caused floods in the valley."},
hurricane:{e:"🌀",ar:"إعصار",def:"a violent storm with very strong winds",ex:"Hurricanes form over warm seas."},
tsunami:{e:"🌊",ar:"تسونامي",def:"a huge sea wave caused by an earthquake",ex:"The tsunami destroyed the coast."},
flashlight:{e:"🔦",ar:"كشاف",def:"a small electric light you can carry",ex:"Keep a flashlight in your emergency kit."},
"first aid":{e:"🩹",ar:"إسعافات أولية",def:"simple medical help given before a doctor arrives",ex:"She learned first aid at school."},
shelter:{e:"⛺",ar:"مأوى",def:"a place that protects people from danger",ex:"Families stayed in a shelter during the storm."},
satellite:{e:"🛰️",ar:"قمر صناعي",def:"a machine in space that sends information to Earth",ex:"Satellites send pictures of clouds."}
};
const VOCAB=[
{t:"Lesson 1 · A Call for Adaptation",ar:"دعوة للتكيّف",keys:["natural disaster","forecast","accuracy","meteorologist","humidity","track","intensity","pose","tectonic plates","adaptation"]},
{t:"Lesson 2 · Emergency Awareness",ar:"التوعية بالطوارئ",keys:["drill","emergency kit","non-perishable","waterproof"]},
{t:"Lesson 3 · Comparing Disasters",ar:"مقارنة الكوارث",keys:["preparedness"]},
{t:"Lesson 4 · Learning from the Past",ar:"نتعلم من الماضي",keys:["evacuate","trapped","strike","blocked","in advance"]}
];
const READING=[
{id:"s2u4r1",kind:"read",title:"Can We Predict the Next Disaster?",ar:"نقدر نتوقع الكارثة الجاية؟",g:"f",lines:[
["Weather forecasting has become far more accurate than it was a hundred years ago.","التنبؤ بالطقس بقى أدق بكتير من مية سنة فاتت."],
["Meteorologists now use satellites, radar and powerful computers to track temperature, wind, pressure and humidity.","خبرا الأرصاد دلوقتي بيستخدموا أقمار صناعية ورادار وكمبيوترات قوية علشان يتتبعوا الحرارة والرياح والضغط والرطوبة."],
["As a result, they can predict many storms several days in advance, giving people time to prepare.","ونتيجة لكده، بيقدروا يتوقعوا عواصف كتير قبلها بكذا يوم، وده بيدي الناس وقت يستعدوا."],
["Hurricane forecasts, for example, are much better than they were in the past, so fewer people lose their lives.","توقعات الأعاصير مثلًا بقت أحسن بكتير من الماضي، فعدد أقل من الناس بيموت."],
["However, earthquakes are the most difficult disasters to predict.","لكن الزلازل هي أصعب كوارث في التوقع."],
["Scientists know which regions are more dangerous because they lie near the edges of tectonic plates, but they cannot say exactly when an earthquake will strike.","العلماء عارفين المناطق الأخطر لأنها قريبة من حواف الصفائح التكتونية، بس مايقدروش يقولوا بالظبط امتى الزلزال هيضرب."],
["That is why adaptation is so important: stronger buildings, better warning systems and regular drills can reduce the damage even when a disaster is unexpected.","علشان كده التكيّف مهم جدًا: مباني أقوى، وأنظمة إنذار أحسن، وتدريبات منتظمة ممكن تقلل الضرر حتى لو الكارثة مش متوقعة."]],
qs:[{q:"What do meteorologists use to track the weather?",o:["satellites, radar and powerful computers","only thermometers","old maps","phone calls"],a:0},
{q:"How far in advance can many storms be predicted?",o:["several days","several years","several minutes","never"],a:0},
{q:"Which disasters are the most difficult to predict?",o:["earthquakes","hurricanes","storms","heatwaves"],a:0},
{q:"Why do scientists know which regions are more dangerous?",o:["They lie near the edges of tectonic plates.","They have more rain.","They are near the sea.","They have tall buildings."],a:0},
{q:"'far more accurate than' is an example of ____ .",o:["a comparative with an intensifier","a superlative","a passive","a tag question"],a:0},
{q:"The main idea of the last sentence is that ____ .",o:["adaptation reduces damage even when disasters are unexpected","drills are useless","buildings should be smaller","earthquakes are easy to predict"],a:0}],
open:[{q:"Why is it still difficult to predict earthquakes?",a:"Because scientists can only identify dangerous regions near tectonic plates; they cannot say exactly when an earthquake will strike."},
{q:"What can governments do to reduce damage from natural disasters?",a:"Build stronger buildings, improve warning systems, hold regular drills and teach people how to prepare."}]},
{id:"s2u4r2",kind:"listen",title:"Radio Show: Ready for Anything",ar:"برنامج إذاعي: مستعدين لأي حاجة",g:"m",lines:[
["Welcome to 'Ready for Anything'. Today our guest is Sami Naguib, a fire chief with twenty years of experience.","أهلًا بيكم في «مستعدين لأي حاجة». ضيفنا النهارده سامي نجيب، رئيس مطافي عنده ٢٠ سنة خبرة."],
["'Every family should prepare before a disaster, not during it,' he says.","بيقول: «كل أسرة لازم تستعد قبل الكارثة، مش في نصها.»"],
["'Store four litres of water per person per day for at least three days, and keep non-perishable food such as tins and dates.'","«خزّنوا أربعة لتر مية للفرد في اليوم لمدة تلات أيام على الأقل، واحتفظوا بأكل مش بيبوظ زي المعلبات والبلح.»"],
["'Keep copies of important documents in a waterproof container.'","«احتفظوا بنسخ من الورق المهم في علبة ضد المية.»"],
["'Choose a contact person who lives in another city, because local phone lines are often busier during emergencies.'","«اختاروا شخص للتواصل ساكن في مدينة تانية، لأن خطوط التليفون المحلية بتبقى أزحم وقت الطوارئ.»"],
["'And finally, practise your plan. A family drill twice a year is the safest way to make sure everyone knows what to do.'","«وفي الآخر، اتدربوا على خطتكم. تدريب عائلي مرتين في السنة أأمن طريقة تضمنوا بيها إن الكل عارف يعمل إيه.»"]],
qs:[{q:"What is Sami Naguib's job?",o:["a fire chief","a doctor","a meteorologist","a teacher"],a:0},
{q:"How much water should families store per person per day?",o:["four litres","two litres","ten litres","one litre"],a:0},
{q:"Where should important documents be kept?",o:["in a waterproof container","in a wallet","on the computer only","under the bed"],a:0},
{q:"Why should the contact person live in another city?",o:["Local phone lines are busier during emergencies.","It is cheaper.","He can drive faster.","He knows the area better."],a:0},
{q:"How often should families practise their plan?",o:["twice a year","every day","once every ten years","never"],a:0}]},
{id:"s2u4r3",kind:"listen",title:"Which Disaster Is the Most Dangerous?",ar:"أنهي كارثة أخطر؟",g:"f",lines:[
["Floods affect more people than any other natural disaster.","الفيضانات بتأثر على ناس أكتر من أي كارثة طبيعية تانية."],
["However, earthquakes are often deadlier, because they strike without warning.","لكن الزلازل غالبًا أكتر فتكًا، لأنها بتضرب من غير إنذار."],
["The 2011 earthquake in Japan was one of the strongest ever recorded.","زلزال اليابان سنة ٢٠١١ كان من أقوى الزلازل اللي اتسجلت."],
["Hurricanes are easier to predict than earthquakes, but they can be just as destructive.","الأعاصير أسهل في التوقع من الزلازل، بس ممكن تبقى مدمّرة بنفس القدر."],
["In general, the stronger a building is, the safer it is during an earthquake.","عمومًا، كل ما المبنى يبقى أقوى، كل ما يبقى أأمن وقت الزلزال."]],
qs:[{q:"Which disaster affects the most people?",o:["floods","earthquakes","hurricanes","volcanoes"],a:0},
{q:"Why are earthquakes often deadlier?",o:["They strike without warning.","They last for weeks.","They happen only at night.","They are easy to predict."],a:0},
{q:"What happened in Japan in 2011?",o:["one of the strongest earthquakes ever recorded","the biggest flood","a small storm","a volcano erupted in Cairo"],a:0},
{q:"Hurricanes are ____ to predict than earthquakes.",o:["easier","more difficult","the easiest","as hard"],a:0},
{q:"'The stronger a building is, the safer it is' means ____ .",o:["stronger buildings are safer","weak buildings are safer","all buildings are the same","safety doesn't matter"],a:0}]},
{id:"s2u4r4",kind:"read",title:"The Storm That Taught Us",ar:"العاصفة اللي علّمتنا",g:"m",lines:[
["Ten years ago, a powerful storm struck a small coastal town without much warning.","من عشر سنين، عاصفة قوية ضربت مدينة ساحلية صغيرة من غير إنذار كافي."],
["In fact, meteorologists had issued warnings two days earlier, but many people had ignored them.","في الحقيقة، خبرا الأرصاد كانوا أصدروا تحذيرات قبلها بيومين، بس ناس كتير كانوا طنّشوها."],
["Roads were blocked by fallen trees, electricity was cut, and dozens of families were trapped in their homes.","الطرق اتقفلت بالشجر اللي وقع، والكهربا اتقطعت، وعشرات الأسر اتحاصرت في بيوتها."],
["Afterwards, people realised that they should have listened to the early warnings.","بعدها، الناس أدركوا إنهم كان لازم يسمعوا التحذيرات بدري."],
["Some could have evacuated in time, and others might have saved their belongings if they had packed emergency kits in advance.","شوية منهم كان ممكن يخلوا في الوقت المناسب، وغيرهم يمكن كانوا أنقذوا حاجاتهم لو كانوا جهّزوا شنط طوارئ بدري."],
["Today, the town is one of the best-prepared places in the region.","النهارده المدينة من أكتر الأماكن المستعدة في المنطقة."],
["Schools hold drills every term, and every family has an emergency plan.","المدارس بتعمل تدريبات كل ترم، وكل أسرة عندها خطة طوارئ."],
["The lesson is simple: preparedness saves lives.","الدرس بسيط: الاستعداد بينقذ أرواح."]],
qs:[{q:"When did the storm strike?",o:["ten years ago","last week","a hundred years ago","last month"],a:0},
{q:"What had meteorologists done two days earlier?",o:["issued warnings","evacuated the town","built shelters","closed the roads"],a:0},
{q:"What blocked the roads?",o:["fallen trees","snow","cars","sand"],a:0},
{q:"'They should have listened' shows that people ____ .",o:["didn't listen and now regret it","listened carefully","will listen tomorrow","always listen"],a:0},
{q:"How is the town today?",o:["one of the best-prepared places in the region","still unprepared","completely destroyed","empty"],a:0},
{q:"According to the text, disaster preparedness includes all of the following EXCEPT ____ .",o:["waiting for help","making a plan","holding drills","packing emergency kits"],a:0}],
open:[{q:"Why was the town not fully prepared for the storm?",a:"Because many people had ignored the warnings that meteorologists had issued two days earlier, and they hadn't packed emergency kits."},
{q:"Mention three things you can do today to prepare for a natural disaster.",a:"Pack an emergency kit, keep documents in a waterproof container and agree on a family emergency plan with a contact person."}]}
];
const GRAMMAR=[
{id:"s2u4g1",title:"Comparative & Superlative Adjectives",ar:"صيغ المقارنة والتفضيل",video:"u4g1",blocks:[
{type:"intro",en:"We use *comparatives* to compare two things and *superlatives* to show the highest degree among three or more.",ar:"المقارنة بين حاجتين بالـ comparative، والأعلى بين تلاتة أو أكتر بالـ superlative."},
{type:"table",title:"Forms · التكوين",head:["Adjective","Comparative","Superlative"],rows:[["short: tall, strong","taller, stronger (than)","the tallest, the strongest"],["ending in -e: safe","safer","the safest"],["consonant-vowel-consonant: big, hot","bigger, hotter","the biggest, the hottest"],["ending in -y: easy, heavy","easier, heavier","the easiest, the heaviest"],["long: dangerous, accurate","more / less dangerous","the most / the least dangerous"],["irregular: good / bad / far","better / worse / farther (further)","the best / the worst / the farthest"]],neg:-1},
{type:"uses",title:"Useful patterns · تراكيب",ar:"",items:[["⬆️","much / far + comparative","Forecasts are far more accurate now.","بكتير"],["🔝","one of the + superlative + plural","one of the strongest earthquakes","واحد من أكتر"],["🏆","the + superlative + in / of","the deadliest storm in history","الأكتر في"],["🔽","less + adjective + than","Earthquakes are less frequent than floods.","أقل"]]},
{type:"tip",en:"Never use *more* with *-er*: *more stronger* ✘. Always use *the* with superlatives: *the safest* ✔.",ar:"ممنوع more مع er. والـ superlative لازم قبله the."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Ahmed is ______ (strong) than his competitor. → stronger","The 2011 earthquake was one of the ______ (strong) ever recorded. → strongest","Hurricanes are ______ (easy) to predict than earthquakes. → easier","This is the ______ (bad) flood in fifty years. → worst"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"Ahmed is ____ than his competitor.",o:["stronger","more strong","strongest","the strongest"],a:0},
{q:"The 2011 earthquake in Japan was one of the ____ ever recorded.",o:["strongest","stronger","most strong","strong"],a:0},
{q:"Hurricanes are ____ to predict than earthquakes.",o:["easier","more easy","easiest","the easier"],a:0},
{q:"This is the ____ flood in fifty years.",o:["worst","baddest","worse","most bad"],a:0},
{q:"Floods are ____ than earthquakes in this region.",o:["more common","commoner most","the most common","more commoner"],a:0},
{q:"Forecasts are ____ more accurate than they were a century ago.",o:["far","very","too","so"],a:0},
{q:"Old buildings are ____ safe than new ones.",o:["less","least","the less","fewer"],a:0},
{q:"Which is the ____ place in Egypt?",o:["hottest","hotest","more hot","hotter"],a:0}]},
{type:"fill",title:"Correct the adjective",ar:"صحّح الصفة",items:[
{q:"Stronger buildings are usually ____ (safe) during earthquakes.",a:"safer"},
{q:"Benban is one of the ____ (large) solar parks in the world.",a:"largest"},
{q:"Earthquakes are ____ (dangerous) than storms here.",a:"more dangerous|less dangerous"}]}]},
{id:"s2u4g2",title:"Other Ways to Compare",ar:"تراكيب مقارنة تانية",video:"u4g2",blocks:[
{type:"intro",en:"Besides *-er / more* and *-est / most*, English has other useful structures for comparing: *as … as*, *not as / so … as*, *the + comparative, the + comparative* and *comparative and comparative*.",ar:"غير er وmost، فيه تراكيب تانية للمقارنة: as … as، not as … as، كل ما … كل ما، وبيزيد بيزيد."},
{type:"table",title:"Structures · التراكيب",head:["Structure","Meaning","Example"],rows:[["as + adj + as","equal","This storm is as strong as the last one."],["not as / so + adj + as","less than","Earthquakes are not as frequent as floods."],["the + comp…, the + comp…","when one changes, the other changes","The earlier you prepare, the safer you are."],["comp + and + comp","growing gradually","Storms are getting stronger and stronger."],["the same as / different from","same / different","Our plan is the same as theirs."]],neg:-1},
{type:"uses",title:"Rewriting · إعادة صياغة",ar:"",items:[["🔁","A is stronger than B.","B is not as strong as A.","عكس المقارنة"],["🏆","No river is longer than the Nile.","The Nile is the longest river.","تفضيل"],["⬆️","If you study more, you learn more.","The more you study, the more you learn.","كل ما … كل ما"],["📈","It's getting more and more dangerous.","more and more + long adj","بيزيد"]]},
{type:"tip",en:"In *as … as* we use the normal adjective, not the comparative: *as strong as* ✔ — *as stronger as* ✘.",ar:"في as … as الصفة عادية من غير er."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Floods are more frequent than earthquakes. (not as) → Earthquakes are not as frequent as floods.","No storm was stronger than this one. (the strongest) → This was the strongest storm.","If you prepare early, you will be safer. (The earlier) → The earlier you prepare, the safer you will be."]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"This storm is as ____ as the last one.",o:["strong","stronger","strongest","more strong"],a:0},
{q:"Earthquakes are not ____ frequent as floods.",o:["as","than","more","so than"],a:0},
{q:"The earlier you prepare, ____ you are.",o:["the safer","safer","the safest","more safe"],a:0},
{q:"Storms are getting ____ .",o:["stronger and stronger","strong and strong","more strong and stronger","strongest and strongest"],a:0},
{q:"No river in the world is longer than the Nile. → The Nile is ____ river in the world.",o:["the longest","longer","the longer","as long"],a:0},
{q:"Floods are more common than earthquakes. → Earthquakes are ____ floods.",o:["less common than","more common than","as common as","the least common"],a:0}]},
{type:"fill",title:"Complete",ar:"كمّل",items:[
{q:"The more you practise, the ____ (good) you become.",a:"better"},
{q:"This year's flood was not as ____ (bad) as last year's.",a:"bad"},
{q:"It is getting ____ and ____ (hot) every summer.",a:"hotter / hotter"}]}]}
];
const VSTUDY={fam:[["accurate","accuracy (n) · accurately (adv) · inaccurate (adj)"],["meteorology","meteorologist (n)"],["humid","humidity (n)"],["intense","intensity (n) · intensely (adv)"],["prepare","preparedness (n) · prepared (adj) · preparation (n)"],["evacuate","evacuation (n)"],["adapt","adaptation (n) · adaptable (adj)"],["destroy","destruction (n) · destructive (adj)"],["emerge","emergency (n)"],["predict","prediction (n) · predictable (adj)"],["warn","warning (n)"],["perish","non-perishable (adj)"]],
preps:[["⚠️","pose a threat to","Floods pose a threat to villages."],["🛡️","prepare for","Families should prepare for emergencies."],["🏃","evacuate … from","People were evacuated from the coast."],["🪤","be trapped in / under","They were trapped under the ruins."],["📢","warn … about","Experts warned people about the storm."],["🦎","adapt to","Cities must adapt to climate change."]],
confuse:[["farther / further","الاتنين للمسافة · further كمان بمعنى إضافي"],["less / fewer","less + غير معدود · fewer + معدود جمع"],["as … as / than","as + صفة عادية + as · صفة er + than"],["the more … the more","كل ما … كل ما (لازم the في الجزئين)"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"The ____ of the forecast surprised everyone. (accurate)",o:["accuracy","accurate","accurately","inaccurate"],a:0},
{q:"The ____ of the town took six hours. (evacuate)",o:["evacuation","evacuate","evacuated","evacuating"],a:0},
{q:"Disaster ____ saves lives. (prepare)",o:["preparedness","prepare","prepared","preparing"],a:0},
{q:"Floods pose a serious threat ____ farmers.",o:["to","for","on","with"],a:0},
{q:"Families should prepare ____ emergencies.",o:["for","to","with","about"],a:0},
{q:"Cities must adapt ____ climate change.",o:["to","with","for","on"],a:0}]}]};
const WRITING={
narrative:{title:"Formal Report: How Ready Is Our School for Emergencies?",ar:"تقرير رسمي: مدرستنا مستعدة للطوارئ؟",type:"Formal report · 150–180 words",plan:[["📌","Title / To / From / Date","Basic information","البيانات الأساسية"],["🎯","Introduction","The purpose of this report is to…","الغرض"],["🔍","Findings","Facts with comparatives / superlatives","النتائج"],["✅","Recommendations + conclusion","We recommend that…","التوصيات"]],
model:"Title: Emergency Preparedness at Al-Nour Secondary School\nTo: The Headmaster\nFrom: Student Safety Committee\nDate: 10 November\n\nIntroduction\nThe purpose of this report is to examine how ready our school is for emergencies such as fires, earthquakes and floods.\n\nFindings\nWe surveyed 200 students and 20 teachers. The results show that fire safety is the strongest area: extinguishers are checked regularly, and most students know the exits. However, earthquake preparedness is the weakest area. Only 30% of students know what to do during an earthquake, and the school has not held an earthquake drill this year. Furthermore, the first-aid kits on the second floor are older and less complete than those on the ground floor.\n\nRecommendations\nWe recommend that the school hold an earthquake drill every term, replace the old first-aid kits and display clear evacuation maps in every classroom.\n\nConclusion\nIn conclusion, our school is better prepared than many others, but these simple steps would make it much safer."},
essay:{title:"Essay: Prevention Is Better Than Cure",ar:"مقال: الوقاية خير من العلاج",type:"Essay · 150–180 words",plan:[["🪝","Introduction","Hook + thesis","افتتاحية"],["🛡️","Body 1","Preparing before disasters","الاستعداد"],["💸","Body 2","Saving lives and money","إنقاذ الأرواح والفلوس"],["🏁","Conclusion","Restate + advice","الخاتمة"]],
model:"Every year, natural disasters cost thousands of lives and billions of pounds. Most of this damage, however, could be reduced. I strongly believe that preparing for disasters is far wiser than reacting after they strike.\n\nFirstly, preparation saves lives. When families have emergency kits and know their evacuation routes, they can leave dangerous areas quickly. Countries that hold regular drills, such as Japan, suffer fewer deaths than countries that ignore warnings.\n\nSecondly, prevention is cheaper than repair. Building stronger homes and better drainage systems costs money, but it is much less expensive than rebuilding whole towns. The stronger our infrastructure is, the smaller the losses will be.\n\nSome people argue that disasters are unpredictable, so preparation is useless. Although we cannot predict every earthquake, we can still reduce its effects.\n\nIn conclusion, disasters may be natural, but their consequences are often man-made. The earlier we prepare, the safer our communities will be."},
english:{title:"Emergency Plan: Our Family Plan",ar:"خطة طوارئ لأسرتنا",type:"Plan · 5–8 points",plan:[["🧰","Emergency kit","What it contains","شنطة الطوارئ"],["📞","Contact person","Someone in another city","شخص للتواصل"],["🗺️","Meeting place","Where to meet","مكان التجمع"],["🔁","Practice","How often","التدريب"]],
model:"Our Family Emergency Plan\n1. Emergency kit: We keep a bag by the front door with four litres of water per person for three days, non-perishable food, a flashlight, a radio, batteries and a first-aid kit.\n2. Documents: Copies of our ID cards and birth certificates are kept in a waterproof container.\n3. Contact person: Our uncle in Assiut is our contact, because local phone lines are usually the busiest during emergencies.\n4. Meeting place: If we are separated, we will meet at the mosque at the end of our street.\n5. Special needs: Grandma's medicine is always packed in advance.\n6. Practice: We hold a family drill twice a year, and the youngest child chooses the date.\nLooking back, we should have made this plan earlier. Now we feel much safer."},
orderParas:["Title: Emergency Preparedness at Al-Nour Secondary School — To: The Headmaster","The purpose of this report is to examine how ready our school is for emergencies.","The results show that fire safety is the strongest area, but earthquake preparedness is the weakest.","We recommend that the school hold an earthquake drill every term."],
theory:[{q:"A formal report usually starts with ____ .",o:["a title, To, From and Date","'Hi guys!'","a joke","a story"],a:0},
{q:"Which phrase states the purpose of a report?",o:["The purpose of this report is to…","Once upon a time…","See you soon!","Love,"],a:0},
{q:"Recommendations in a report usually use ____ .",o:["should / We recommend that…","the past perfect only","tag questions","exclamations"],a:0},
{q:"Which connector adds information in a report?",o:["Furthermore,","Once,","Bye,","Anyway lol,"],a:0},
{q:"A formal report should be written in ____ language.",o:["clear and formal","slang","emoji","poetic"],a:0}]};
const GAMES={pairs:[["🌦️","forecast"],["👩‍🔬","meteorologist"],["💧","humidity"],["🧰","emergency kit"],["☔","waterproof"],["🏃","evacuate"]],
spell:[["🌦️","forecast"],["🎯","accuracy"],["💧","humidity"],["🛰️","track"],["📶","intensity"],["⚠️","pose"],["🚨","drill"],["☔","waterproof"],["🏃","evacuate"],["🪤","trapped"],["⚡","strike"],["🚧","blocked"],["🛡️","preparedness"],["🦎","adaptation"],["🥫","non-perishable"]],
speed:[["Ahmed is stronger than Ali.",true],["Ahmed is more stronger than Ali.",false],["This is the worst flood in years.",true],["This is the baddest flood in years.",false],["It's as strong as the last storm.",true],["It's as stronger as the last storm.",false],["The earlier you leave, the safer you are.",true],["Earlier you leave, safer you are.",false],["Storms are getting stronger and stronger.",true],["Storms are getting strong and stronger.",false],["Families should prepare for emergencies.",true],["Families should prepare to emergencies.",false]]};
const TEST={title:"Unit 4 Test",minutes:50,sections:[
{id:"s1",icon:"✌️",title:"Choose TWO correct answers",ar:"اختار إجابتين صح",qs:[
{t:"two",q:"Thousands of people were evacuated from the coast. The synonyms of \"evacuated\" are ____ .",o:["moved out","removed","trapped","welcomed","kept"],a:[0,1]},
{t:"two",q:"The road was blocked by fallen trees. The antonyms of \"blocked\" are ____ .",o:["open","clear","closed","shut","jammed"],a:[0,1]}]},
{id:"s2",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"Scientists who study and forecast the weather are called ____ .",o:["meteorologists","entrepreneurs","delegates","investors"],a:0},
{q:"The amount of water in the air is called ____ .",o:["humidity","intensity","accuracy","adaptation"],a:0},
{q:"Earthquakes ____ a serious threat to old buildings.",o:["pose","track","evacuate","forecast"],a:0},
{q:"Keep your documents in a ____ container.",o:["waterproof","non-perishable","blocked","trapped"],a:0},
{q:"Rescuers saved a family ____ under the ruins.",o:["trapped","blocked","evacuated","struck"],a:0},
{q:"Our school holds a fire ____ every term.",o:["drill","forecast","pillar","yield"],a:0},
{q:"Hurricanes are ____ to predict than earthquakes.",o:["easier","more easy","easiest","the easiest"],a:0},
{q:"This was the ____ storm in fifty years.",o:["worst","baddest","worse","most bad"],a:0},
{q:"The earlier you prepare, ____ you will be.",o:["the safer","safer","the safest","more safer"],a:0},
{q:"Earthquakes are not ____ common as floods.",o:["as","than","more","the"],a:0}]},
{id:"s3",icon:"🔄",title:"Grammar: rewrite / transform",ar:"قواعد: إعادة صياغة",qs:[
{q:"No river is longer than the Nile. → The Nile is ____ river in the world.",o:["the longest","longer","the longer","as long"],a:0},
{q:"Floods are more frequent than earthquakes. → Earthquakes are ____ floods.",o:["not as frequent as","as frequent as","more frequent than","the most frequent"],a:0},
{q:"If you practise more, you will improve more. → ____ you practise, the more you will improve.",o:["The more","More","The most","Most"],a:0}]},
{id:"s4",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["In 2023, heavy rain caused sudden floods in a mountain village. Within hours, the main bridge was destroyed, and the village was completely cut off. Fortunately, the village had been preparing for such a situation for two years. Every house had an emergency kit, and young volunteers had been trained in first aid. When the water rose, the volunteers knocked on every door and guided elderly people to the school, which stands on the highest ground in the village. Food and water from the school's storeroom lasted until rescue teams arrived by helicopter three days later. Not a single person died. 'The more prepared you are, the less you have to fear,' said one of the volunteers."],qs:[
{q:"What caused the floods?",o:["heavy rain","an earthquake","a broken dam","melting snow"],a:0},
{q:"What happened to the main bridge?",o:["It was destroyed.","It was repaired.","It was closed for a week.","Nothing happened."],a:0},
{q:"Why did the volunteers take people to the school?",o:["It stands on the highest ground.","It was the newest building.","It had a hospital.","It was near the river."],a:0},
{q:"How did rescue teams arrive?",o:["by helicopter","by boat","by train","on foot"],a:0},
{t:"open",q:"Why did nobody die in the village?",a:"Because the village had prepared: every house had an emergency kit, volunteers were trained in first aid and guided people to the safest building, and food and water were stored in advance.",m:1}]},
{id:"s5",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct Arabic translation: 'Earthquakes are the most difficult natural disasters to predict.'",o:["الزلازل هي أصعب الكوارث الطبيعية في التنبؤ بها.","الزلازل أسهل في التنبؤ من الفيضانات.","لا توجد كوارث طبيعية يصعب التنبؤ بها.","تنبأ العلماء بكل الزلازل."],a:0},
{q:"Choose the correct English translation: «كلما استعددنا مبكرًا، أصبحنا أكثر أمانًا.»",o:["The earlier we prepare, the safer we become.","We prepared early because we were safe.","Being safe is earlier than preparing.","We will prepare when it is safe."],a:0},
{t:"open",q:"Translate into Arabic: 'Disaster preparedness saves lives and reduces damage.'",a:"الاستعداد للكوارث ينقذ الأرواح ويقلل الأضرار.",m:1}]},
{id:"s6",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{q:"Which city did Fogg and Passepartout visit after Suez?",o:["Cairo","Alexandria","Aswan","Port Said"],a:0},
{q:"What did Passepartout tell Fix about Fogg's journey?",o:["that Fogg was a man of honour who would win his challenge","that Fogg was a thief","that Fogg wanted to live in Egypt","that Fogg had no money"],a:0},
{t:"open",q:"Compare Fogg's and Passepartout's reactions to Egypt.",a:"Passepartout was amazed by the desert, camels, markets and minarets, while Fogg saw Egypt only as a point on his timetable and cared only about staying on schedule.",m:1}]},
{id:"s7",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a formal report (150–180 words) about how ready families in your area are for emergencies. Include a title, To/From/Date, an introduction, findings, recommendations and a conclusion. Use comparatives and superlatives.",a:"Model plan: Title + To/From/Date → Introduction (The purpose of this report is to…) → Findings (the most/least prepared…, better than…) → Recommendations (We recommend that…) → Conclusion (In conclusion,…).",m:4}]}]};
window.SCHOOL.sec2.units[4]={n:4,title:"Natural Disasters",ar:"الكوارث الطبيعية",icon:"🌪️",
 intro:"التنبؤ بالطقس، الزلازل والفيضانات، شنطة الطوارئ ودروس من الماضي — مع المقارنة والتفضيل بكل أنواعها والتقرير الرسمي.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
