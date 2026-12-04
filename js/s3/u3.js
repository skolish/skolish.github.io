/* Skolish · تالتة ثانوي · Term 1 · Unit 3 — original Skolish content */
(function(){
const W={
vulnerable:{e:"🛖",pos:"adj",ar:"معرّض للخطر / ضعيف",def:"easily harmed physically or emotionally",ex:"Poor coastal villages are the most vulnerable to floods.",exAr:"القرى الساحلية الفقيرة هي الأكتر عرضة للفيضانات."},
"bear the brunt":{e:"🏋️",pos:"idiom",ar:"يتحمّل العبء الأكبر",def:"to suffer the worst part of something unpleasant",ex:"Poor countries bear the brunt of climate change.",exAr:"الدول الفقيرة بتتحمل العبء الأكبر من تغير المناخ."},
marginalized:{e:"🚷",pos:"adj",ar:"مُهمَّش",def:"treated as unimportant and given little power",ex:"Marginalized communities are rarely heard at climate summits.",exAr:"المجتمعات المهمشة نادرًا ما بيتسمع صوتها في قمم المناخ."},
equity:{e:"⚖️",pos:"n",ar:"عدالة / إنصاف",def:"fairness; giving people what they need to have equal chances",ex:"Climate equity means helping those who suffer most.",exAr:"العدالة المناخية معناها مساعدة اللي بيتأذوا أكتر."},
emissions:{e:"🏭",pos:"n",ar:"انبعاثات",def:"gases sent into the air, especially carbon dioxide",ex:"Rich countries produce most of the world's emissions.",exAr:"الدول الغنية بتنتج معظم انبعاثات العالم."},
greenhouse:{e:"🌡️",pos:"n/adj",ar:"صوبة / (غازات) الاحتباس",def:"a glass building for plants; (greenhouse gases) gases that trap heat",ex:"Greenhouse gases warm the planet.",exAr:"غازات الاحتباس بتسخن الكوكب."},
displace:{e:"🧳",pos:"v",ar:"يُهجّر / يُزيح",def:"to force people to leave their homes",ex:"Rising seas may displace millions of people.",exAr:"ارتفاع البحار ممكن يهجّر ملايين الناس."},
drought:{e:"🌵",pos:"n",ar:"جفاف",def:"a long period with little or no rain",ex:"The drought destroyed the farmers' crops.",exAr:"الجفاف دمر محاصيل الفلاحين."},
erosion:{e:"🏖️",pos:"n",ar:"تآكل",def:"the gradual wearing away of land by water or wind",ex:"Coastal erosion threatens Alexandria's beaches.",exAr:"تآكل السواحل بيهدد شواطئ إسكندرية."},
activist:{e:"📣",pos:"n",ar:"ناشط",def:"a person who works to bring about social or political change",ex:"A young activist spoke at the climate summit.",exAr:"ناشطة شابة اتكلمت في قمة المناخ."},
summit:{e:"🗻",pos:"n",ar:"قمة (اجتماع)",def:"an important meeting between leaders",ex:"Egypt hosted a global climate summit.",exAr:"مصر استضافت قمة مناخ عالمية."},
pledge:{e:"✋",pos:"n/v",ar:"تعهّد",def:"a serious promise",ex:"Leaders made a pledge to cut emissions.",exAr:"القادة تعهدوا يقللوا الانبعاثات."},
sustainable:{e:"🌱",pos:"adj",ar:"مستدام",def:"able to continue without harming the environment",ex:"We need sustainable farming.",exAr:"محتاجين زراعة مستدامة."},
persuasive:{e:"🗣️",pos:"adj",ar:"مُقنع",def:"able to make people believe or do something",ex:"Write a persuasive essay about saving water.",exAr:"اكتب مقال مقنع عن توفير المية."},
deduction:{e:"🔍",pos:"n",ar:"استنتاج",def:"a conclusion reached by reasoning from evidence",ex:"'He must be tired' is a deduction.",exAr:"«أكيد هو تعبان» ده استنتاج."},
regret:{e:"😔",pos:"n/v",ar:"ندم / يندم",def:"a feeling of sadness about something you did or didn't do",ex:"We should have planted more trees — that's my regret.",exAr:"كان لازم نزرع شجر أكتر — ده ندمي."}
};
const X={flood:{e:"🌊",ar:"فيضان",def:"a large amount of water covering land",ex:"The flood damaged hundreds of homes."},
"sea level":{e:"📏",ar:"مستوى سطح البحر",def:"the average height of the sea",ex:"The sea level is rising."},
campaign:{e:"📢",ar:"حملة",def:"organised activities to achieve a goal",ex:"Students started a recycling campaign."},
renewable:{e:"♻️",ar:"متجدد",def:"that will not run out",ex:"Solar power is renewable."},
heatwave:{e:"🥵",ar:"موجة حارة",def:"a period of very hot weather",ex:"The heatwave lasted two weeks."},
refugee:{e:"🏕️",ar:"لاجئ",def:"a person forced to leave their country",ex:"Climate refugees need support."},
"carbon footprint":{e:"👣",ar:"البصمة الكربونية",def:"the amount of CO₂ your activities produce",ex:"Cycling reduces your carbon footprint."},
justice:{e:"⚖️",ar:"عدالة",def:"fair treatment",ex:"Climate justice is a global issue."}};
const VOCAB=[
{t:"Lesson 1 · A Global Problem",ar:"مشكلة عالمية",keys:["greenhouse","emissions","vulnerable","bear the brunt"]},
{t:"Lesson 2 · An Interview with an Activist",ar:"حوار مع ناشطة",keys:["activist","marginalized","equity"]},
{t:"Lesson 3 · Coastal Cities in Danger",ar:"مدن ساحلية في خطر",keys:["displace","erosion","drought"]},
{t:"Lesson 4–5 · Global Climate Summits & How to Help",ar:"قمم المناخ وإزاي نساعد",keys:["summit","pledge","sustainable","persuasive","deduction","regret"]}
];
const READING=[
{id:"s3u3r1",kind:"read",title:"Who Pays the Price?",ar:"مين بيدفع التمن؟",g:"f",lines:[
["Climate change affects everyone, but it does not affect everyone equally.","تغير المناخ بيأثر على الكل، بس مش بيأثر على الكل بنفس الدرجة."],
["Rich industrial countries have produced most of the greenhouse gases in the atmosphere.","الدول الصناعية الغنية هي اللي أنتجت معظم غازات الاحتباس في الجو."],
["Yet poor farming and coastal communities bear the brunt of droughts, floods and heatwaves.","ومع ذلك المجتمعات الفقيرة الزراعية والساحلية هي اللي بتتحمل العبء الأكبر من الجفاف والفيضانات والموجات الحارة."],
["These vulnerable people have contributed least to the problem.","الناس الضعيفة دي هي اللي ساهمت أقل حاجة في المشكلة."],
["Climate justice is the idea that solutions must be fair.","العدالة المناخية هي فكرة إن الحلول لازم تكون عادلة."],
["Those who caused more pollution should do more to help.","اللي سببوا تلوث أكتر المفروض يعملوا أكتر علشان يساعدوا."],
["Many experts say that rich nations should have acted decades ago.","خبرا كتير بيقولوا إن الدول الغنية كان المفروض تتحرك من عشرات السنين."],
["It is not too late, but every year of delay makes the problem harder to solve.","مش متأخر، بس كل سنة تأخير بتخلي المشكلة أصعب في الحل."]],
qs:[{q:"Who has produced most greenhouse gases?",o:["rich industrial countries","poor farmers","coastal villages","children"],a:0},
{q:"Who bears the brunt of climate change?",o:["poor farming and coastal communities","rich cities","factories","governments"],a:0},
{q:"'Vulnerable' means ____ .",o:["easily harmed","very rich","powerful","careless"],a:0},
{q:"Climate justice means that solutions must be ____ .",o:["fair","cheap","fast","secret"],a:0},
{q:"'Rich nations should have acted decades ago' expresses ____ .",o:["criticism of a past failure","a future plan","certainty about now","permission"],a:0},
{q:"The writer believes that ____ .",o:["it is not too late, but delay makes things harder","nothing can be done","only poor nations should act","climate change is fair"],a:0}],
open:[{q:"Explain why climate change is described as a problem of justice.",a:"Because the people who suffer most (poor farmers and coastal communities) have contributed least to the pollution, while the richest countries, who caused most emissions, suffer less."},
{q:"Rewrite this sentence using 'should have': 'Rich nations didn't act decades ago.'",a:"Rich nations should have acted decades ago."}]},
{id:"s3u3r2",kind:"listen",title:"An Interview with a Young Activist",ar:"حوار مع ناشطة شابة",g:"f",lines:[
["Interviewer: Nour, why did you become a climate activist?","المحاورة: نور، ليه بقيتي ناشطة في المناخ؟"],
["Nour: My grandparents' village in the Delta has lost much of its farmland to salty water.","نور: قرية جدودي في الدلتا خسرت جزء كبير من أرضها الزراعية بسبب المية المالحة."],
["Nour: Marginalized farmers like them are rarely heard at international summits.","نور: الفلاحين المهمشين زيهم نادرًا ما صوتهم بيتسمع في القمم الدولية."],
["Interviewer: What do you want world leaders to do?","المحاورة: عاوزة قادة العالم يعملوا إيه؟"],
["Nour: Keep their pledges and support equity, not just make speeches.","نور: يلتزموا بتعهداتهم ويدعموا العدالة، مش يلقوا خطب وبس."],
["Nour: The young will live with the results, so we must be part of the decisions.","نور: الشباب هيعيشوا بالنتايج، فلازم نبقى جزء من القرارات."]],
qs:[{q:"What happened to Nour's grandparents' village?",o:["It lost farmland to salty water.","It became a city.","It was flooded by a river.","It moved to Cairo."],a:0},
{q:"Who are rarely heard at summits, according to Nour?",o:["marginalized farmers","presidents","scientists","businessmen"],a:0},
{q:"What does Nour want leaders to do?",o:["keep their pledges and support equity","give more speeches","stop all industry","ignore farmers"],a:0},
{q:"Why should young people be part of decisions?",o:["They will live with the results.","They are experts.","They are rich.","They like meetings."],a:0},
{q:"A 'pledge' is ____ .",o:["a serious promise","a speech","a crop","a summit"],a:0}]},
{id:"s3u3r3",kind:"listen",title:"Alexandria and the Rising Sea",ar:"إسكندرية والبحر اللي بيعلى",g:"m",lines:[
["Alexandria has faced the Mediterranean for more than two thousand years.","إسكندرية واقفة قدام البحر المتوسط من أكتر من ألفين سنة."],
["Today, coastal erosion and rising sea levels threaten its beaches and buildings.","النهارده، تآكل السواحل وارتفاع مستوى البحر بيهددوا شواطئها ومبانيها."],
["Scientists warn that, without action, thousands of people might be displaced.","العلماء بيحذروا إن من غير تحرك، آلاف الناس ممكن يتهجّروا."],
["Concrete barriers have been built, and sand is added to some beaches every year.","اتبنت حواجز خرسانية، وبيتضاف رمل لبعض الشواطئ كل سنة."],
["These solutions help, but long-term protection must include cutting global emissions.","الحلول دي بتساعد، بس الحماية على المدى الطويل لازم تشمل تقليل الانبعاثات العالمية."]],
qs:[{q:"What threatens Alexandria's beaches?",o:["coastal erosion and rising sea levels","drought","earthquakes","tourists"],a:0},
{q:"What might happen without action?",o:["Thousands might be displaced.","The city might grow.","The sea might disappear.","Nothing."],a:0},
{q:"What has been built to protect the coast?",o:["concrete barriers","new hotels","a bridge","a dam on the Nile"],a:0},
{q:"'might be displaced' expresses ____ .",o:["possibility","certainty","obligation","permission"],a:0},
{q:"What does long-term protection require?",o:["cutting global emissions","more hotels","moving the city","nothing"],a:0}]},
{id:"s3u3r4",kind:"read",title:"The Empty Well",ar:"البير الفاضي",g:"m",lines:[
["When Mr. Hassan returned to his farm after a long trip, the well was completely dry.","لما أستاذ حسن رجع لمزرعته بعد سفرية طويلة، البير كان ناشف خالص."],
["The trees looked weak, and the ground was cracked.","الشجر كان شكله ضعيف، والأرض كانت مشققة."],
["'There must have been very little rain this year,' he thought.","«أكيد المطر كان قليل جدًا السنة دي»، فكّر كده."],
["His son admitted that he had watered the crops by flooding the fields every day.","ابنه اعترف إنه كان بيروي الزرع بالغمر كل يوم."],
["'You shouldn't have wasted so much water,' Mr. Hassan said sadly.","«ما كانش المفروض تهدر مية كتير كده»، قالها أستاذ حسن بحزن."],
["'I ought to have taught you drip irrigation before I left.'","«كان المفروض أعلّمك الري بالتنقيط قبل ما أسافر.»"],
["Together they installed a drip system and planted trees that need little water.","مع بعض ركبوا نظام تنقيط وزرعوا شجر محتاج مية قليلة."],
["By the next summer, the farm was green again — and the well was never empty.","لحد الصيف اللي بعده، المزرعة رجعت خضرا — والبير عمره ما فضي تاني."]],
qs:[{q:"What did Mr. Hassan find when he returned?",o:["The well was dry.","The farm was flooded.","The trees were taller.","The house was sold."],a:0},
{q:"'There must have been very little rain' is a ____ .",o:["deduction about the past","regret","command","future plan"],a:0},
{q:"Why had the well become dry?",o:["His son had wasted water by flooding the fields.","Thieves took the water.","The river moved.","An earthquake happened."],a:0},
{q:"'You shouldn't have wasted so much water' expresses ____ .",o:["criticism / blame","certainty","ability","possibility"],a:0},
{q:"What solution did they choose?",o:["drip irrigation and low-water trees","digging a deeper well only","selling the farm","buying water"],a:0},
{q:"The story's message is that ____ .",o:["sustainable water use protects the future","farming is impossible","rain is not important","children should not farm"],a:0}],
open:[{q:"Find one modal of deduction and one modal of regret/blame in the story and explain each.",a:"Deduction: 'There must have been very little rain' — he is almost sure about a past situation. Regret/blame: 'You shouldn't have wasted so much water' — criticism of a past action; 'I ought to have taught you…' — regret for not doing something."},
{q:"What lesson about water can Egyptian farmers learn from this story?",a:"They should use sustainable methods like drip irrigation and plant crops that need little water, especially as droughts become more common."}]}
];
const GRAMMAR=[
{id:"s3u3g1",title:"Modals of Deduction (present & past)",ar:"أفعال الاستنتاج",video:"u3g1",blocks:[
{type:"intro",en:"We use modals to show how *sure* we are about something, based on evidence.",ar:"بنستخدم الأفعال الناقصة علشان نوضح قد إيه متأكدين من حاجة بناءً على دليل."},
{type:"table",title:"How sure? · قد إيه متأكد؟",head:["Certainty","Present","Past"],rows:[["✅ almost sure (yes)","must + inf","must have + p.p."],["🤔 possible","may / might / could + inf","may / might / could have + p.p."],["❌ almost sure (no)","can't / couldn't + inf","can't / couldn't have + p.p."]],neg:-1},
{type:"uses",title:"Examples · أمثلة",ar:"",items:[["🌧️","must have","The streets are wet. It must have rained.","أكيد"],["📴","can't have","He can't have seen the message; his phone was off.","مستحيل"],["🚌","might have","She's late. She might have missed the bus.","يمكن"],["🥵","must (present)","It's 45°C. They must be exhausted.","أكيد دلوقتي"]]},
{type:"tip",en:"For a negative deduction use *can't / couldn't*, NOT *mustn't*: *He can't be at home* ✔ — *He mustn't be at home* ✘ (mustn't = prohibition).",ar:"الاستنتاج المنفي = can't مش mustn't."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["I'm sure he was tired → He must have been tired.","It's impossible that she forgot → She can't have forgotten.","Perhaps they left early → They might have left early."]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"The ground is wet. It ____ last night.",o:["must have rained","can't have rained","must rain","should rain"],a:0},
{q:"He ____ the email; his computer was offline all day.",o:["can't have read","must have read","should have read","must read"],a:0},
{q:"She isn't answering. She ____ asleep.",o:["might be","must have be","can't to be","should been"],a:0},
{q:"I'm sure the farmers were worried. → The farmers ____ worried.",o:["must have been","can't have been","should have been","might be"],a:0},
{q:"Perhaps the flood destroyed the bridge. → The flood ____ the bridge.",o:["might have destroyed","must destroy","can't destroy","should have destroyed"],a:0},
{q:"That ____ Ahmed — he's in Aswan this week.",o:["can't be","mustn't be","must be","should be"],a:0}]},
{type:"fill",title:"Rewrite with a modal",ar:"أعد الكتابة بفعل ناقص",items:[
{q:"I'm sure there was very little rain. → There ____ very little rain.",a:"must have been"},
{q:"It's impossible that he forgot. → He ____ forgotten.",a:"can't have"},
{q:"Perhaps they left early. → They ____ left early.",a:"might have"}]}]},
{id:"s3u3g2",title:"Modals of Regret & Blame",ar:"أفعال الندم واللوم",video:"u3g2",blocks:[
{type:"intro",en:"To talk about past mistakes, we use *should have / ought to have / shouldn't have + past participle*.",ar:"للكلام عن غلطات الماضي: should have / ought to have / shouldn't have + التصريف التالت."},
{type:"table",title:"Meaning · المعنى",head:["Form","Meaning","Example"],rows:[["should have + p.p.","It was right, but we didn't do it","We should have planted more trees."],["shouldn't have + p.p.","It was wrong, but we did it","You shouldn't have wasted water."],["ought to have + p.p.","= should have (more formal)","Leaders ought to have kept their pledges."],["needn't have + p.p.","We did it, but it wasn't necessary","You needn't have bought water; we had plenty."]],neg:-1},
{type:"uses",title:"Regret vs blame · ندم ولوم",ar:"",items:[["😔","Regret (myself)","I should have listened to the experts.","ندم"],["👉","Blame (others)","They shouldn't have cut down the forest.","لوم"],["📝","Advice now","We should act now.","نصيحة حاضر"],["⏮️","Past regret","We should have acted earlier.","ندم ماضي"]]},
{type:"tip",en:"*Should have* is followed by the *past participle*: *should have went* ✘ → *should have gone* ✔.",ar:"بعد should have دايمًا تصريف تالت."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["It was a mistake to waste water. → You shouldn't have wasted water.","I regret not studying. → I should have studied.","It was wrong of them to ignore the warning. → They shouldn't have ignored the warning."]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"Rich nations ____ decades ago.",o:["should have acted","should act","must act","can't have acted"],a:0},
{q:"You ____ so much water. Now the well is dry.",o:["shouldn't have wasted","must have wasted","needn't waste","might waste"],a:0},
{q:"I failed because I didn't revise. I ____ harder.",o:["should have studied","must have studied","can't have studied","should study"],a:0},
{q:"Leaders ____ their pledges, but they broke them.",o:["ought to have kept","ought keep","must have kept","can't have kept"],a:0},
{q:"You ____ an umbrella; it didn't rain.",o:["needn't have brought","mustn't have brought","can't have brought","should have brought"],a:0}]},
{type:"fill",title:"Rewrite using should/shouldn't have",ar:"أعد الكتابة",items:[
{q:"It was a mistake to cut down the trees. → They ____ the trees.",a:"shouldn't have cut down|shouldn't have cut"},
{q:"I regret not recycling. → I ____ .",a:"should have recycled"},
{q:"It was wrong to ignore the farmers. → Leaders ____ the farmers.",a:"shouldn't have ignored"}]}]}
];
const VSTUDY={fam:[["vulnerable","vulnerability (n)"],["margin","marginalized (adj) · marginal (adj)"],["equal","equity (n) · equality (n) · unequal (adj)"],["emit","emissions (n)"],["displace","displacement (n) · displaced (adj)"],["erode","erosion (n)"],["act","activist (n) · activity (n) · active (adj)"],["sustain","sustainable (adj) · sustainability (n)"],["persuade","persuasive (adj) · persuasion (n)"],["deduce","deduction (n)"]],
preps:[["🏋️","bear the brunt of","Farmers bear the brunt of droughts."],["🌍","contribute to","Factories contribute to pollution."],["🛡️","protect … from","Barriers protect the city from the sea."],["📣","campaign for / against","They campaigned for clean energy."],["🧳","be forced to","Families were forced to leave."],["⚖️","be responsible for","Who is responsible for the damage?"]],
confuse:[["mustn't / can't","mustn't = ممنوع · can't = مستحيل (استنتاج)"],["equity / equality","equity = إنصاف حسب الاحتياج · equality = مساواة"],["affect / effect","affect (v) · effect (n)"],["drought / flood","drought = جفاف · flood = فيضان"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"Climate change increases the ____ of poor communities. (vulnerable)",o:["vulnerability","vulnerable","vulnerably","vulnerables"],a:0},
{q:"Coastal ____ is a serious problem in Egypt. (erode)",o:["erosion","erode","eroded","erosive"],a:0},
{q:"Her speech was very ____ . (persuade)",o:["persuasive","persuade","persuasion","persuaded"],a:0},
{q:"Factories contribute ____ air pollution.",o:["to","for","in","on"],a:0},
{q:"The wall protects the town ____ floods.",o:["from","of","about","with"],a:0},
{q:"We need a ____ solution for future generations. (sustain)",o:["sustainable","sustain","sustainability","sustained"],a:0}]}]};
const WRITING={
narrative:{title:"Persuasive Essay: Save Every Drop",ar:"مقال إقناعي: وفّر كل نقطة مية",type:"Persuasive essay · 120–150 words",plan:[["🪝","Hook + claim","Grab attention and state your position","جذب الانتباه + الرأي"],["🧱","Reasons + facts","Evidence and examples","أسباب ودليل"],["🔁","Answer objections","Counter-argument + reply","الرد على المعارض"],["👉","Call to action","Tell readers what to do","ادعُ للتحرك"]],
model:"Imagine turning on the tap one morning and finding no water at all. For millions of people, this is already a reality, and Egypt cannot afford to waste a single drop.\nFirstly, our water comes almost entirely from the Nile, while our population keeps growing. Every litre wasted at home or on farms is a litre taken from the future.\nSecondly, saving water is easy. Fixing a dripping tap, taking shorter showers and using drip irrigation can reduce consumption greatly.\nSome people say that one family's savings make no difference. However, if every family saved just ten litres a day, the country would save hundreds of millions of litres daily.\nWe should have started earlier, but it is not too late. Start today: check your taps, share this message and be part of the solution."},
essay:{title:"A Letter of Regret from the Future",ar:"جواب ندم من المستقبل",type:"Paragraph · 6–8 lines",plan:[["⏳","Setting","Write as someone in 2070","اكتب من 2070"],["😔","Regrets","Use should have / shouldn't have","الندم"],["🔍","Deductions","Use must have / can't have","الاستنتاج"],["🌱","Hope","A message to today's youth","رسالة أمل"]],
model:"Dear young people of today,\nI am writing to you from the year 2070, where summers are long and water is precious. Looking back, I am sure people must have known the dangers; the warnings were everywhere. We should have planted more trees, and we shouldn't have wasted so much water and energy. Leaders ought to have kept their pledges instead of making speeches. However, it can't have been impossible to change, because some brave communities did. So please act now, while you still have time.\nWith hope,\nYour future self"},
english:{title:"Describe a Natural Place in Danger",ar:"وصف مكان طبيعي في خطر",type:"Descriptive paragraph · 6–8 lines",plan:[["🏞️","Place","Where it is","المكان"],["🎨","Description","Senses and details","وصف بالحواس"],["⚠️","Danger","What threatens it","الخطر"],["🛡️","Action","What should be done","المطلوب"]],
model:"The beaches of Alexandria are among the most beautiful places in Egypt. In summer, the turquoise sea sparkles under the sun, seagulls glide above the waves, and families enjoy the cool breeze along the Corniche. However, this lovely coast is in danger. Rising sea levels and coastal erosion have already swallowed parts of some beaches, and scientists warn that more areas might disappear. We must protect this treasure by building natural barriers, planting coastal plants and reducing emissions, so that our grandchildren can enjoy it too."},
orderParas:["Imagine turning on the tap and finding no water; Egypt cannot afford to waste a single drop.","Firstly, our water comes almost entirely from the Nile, while our population keeps growing.","Some people say one family makes no difference; however, millions of small savings add up.","We should have started earlier, but it is not too late: act today."],
theory:[{q:"A persuasive essay usually ends with ____ .",o:["a call to action","a list of references","a new topic","a question to the teacher"],a:0},
{q:"Which is the best 'hook'?",o:["Imagine turning on the tap and finding no water.","Water is H₂O.","In this essay I will write.","Hello."],a:0},
{q:"'We should have acted earlier' expresses ____ .",o:["regret","certainty","ability","permission"],a:0},
{q:"Which modal shows a strong negative deduction?",o:["can't have","mustn't","should have","needn't"],a:0},
{q:"In persuasive writing, it is useful to ____ objections.",o:["answer","ignore","hide","repeat"],a:0}]};
const GAMES={pairs:[["🛖","vulnerable"],["⚖️","equity"],["🧳","displace"],["🌵","drought"],["📣","activist"],["🗻","summit"]],
spell:[["🛖","vulnerable"],["🚷","marginalized"],["⚖️","equity"],["🏭","emissions"],["🧳","displace"],["🌵","drought"],["🏖️","erosion"],["📣","activist"],["🗻","summit"],["✋","pledge"],["🌱","sustainable"],["🗣️","persuasive"],["😔","regret"]],
speed:[["It must have rained last night.",true],["It must rained last night.",false],["He can't have seen it.",true],["He mustn't have seen it.",false],["You shouldn't have wasted water.",true],["You shouldn't wasted water.",false],["We should have gone earlier.",true],["We should have went earlier.",false],["They might have left.",true],["They might left.",false],["She must be exhausted.",true],["She must to be exhausted.",false]]};
const TEST={title:"Unit 3 Test",minutes:50,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"Poor countries ____ the brunt of climate change.",o:["bear","carry","hold","make"],a:0},
{q:"People who are easily harmed are ____ .",o:["vulnerable","sustainable","persuasive","marginal"],a:0},
{q:"A long period without rain is a ____ .",o:["drought","flood","summit","pledge"],a:0},
{q:"Leaders made a ____ to reduce emissions.",o:["pledge","drought","deduction","regret"],a:0},
{q:"Rising seas may ____ millions of people from their homes.",o:["displace","sustain","persuade","pledge"],a:0},
{q:"Fairness in giving everyone what they need is ____ .",o:["equity","erosion","emission","activist"],a:0},
{q:"The streets are wet. It ____ during the night.",o:["must have rained","can't have rained","should rain","mustn't rain"],a:0},
{q:"He ____ the message; his phone was off all day.",o:["can't have received","must have received","should have received","mustn't receive"],a:0},
{q:"You ____ the lights on all night. What a waste!",o:["shouldn't have left","must have left","needn't leave","can't leave"],a:0},
{q:"I regret not planting trees. → I ____ trees.",o:["should have planted","must have planted","can't have planted","should plant"],a:0}]},
{id:"s2",icon:"🔤",title:"Word formation",ar:"كوّن الكلمة الصح",qs:[
{q:"Coastal ____ is threatening Egypt's beaches. (erode)",o:["erosion","eroded","erode","erosive"],a:0},
{q:"Her argument was very ____ . (persuade)",o:["persuasive","persuasion","persuade","persuasively"],a:0},
{q:"We must protect ____ communities. (margin)",o:["marginalized","margin","marginally","marginalize"],a:0}]},
{id:"s3",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["In 2022, Egypt hosted a major international climate summit in Sharm El-Sheikh. One of its most important results was an agreement to create a special fund to help vulnerable countries recover from climate disasters such as floods and droughts. For years, poor nations had argued that they should not pay alone for damage caused mostly by the emissions of rich industrial countries. Many activists celebrated the decision as a victory for climate justice. However, they warned that pledges must be turned into real money and projects. 'Leaders should have made this decision decades ago,' one young activist said. 'Now they must act quickly.'"],qs:[
{q:"Where was the summit held?",o:["Sharm El-Sheikh","Alexandria","Cairo","Aswan"],a:0},
{q:"What was one important result?",o:["a fund to help vulnerable countries","a ban on all cars","closing factories","a new city"],a:0},
{q:"What had poor nations argued?",o:["They shouldn't pay alone for damage caused by others.","They wanted more factories.","They didn't care about climate.","They caused most emissions."],a:0},
{q:"What did activists warn?",o:["Pledges must become real money and projects.","The summit was useless.","Floods are impossible.","Rich countries should do nothing."],a:0},
{t:"open",q:"What does the activist's statement 'Leaders should have made this decision decades ago' show?",a:"It shows criticism/regret that the decision came too late; it should have been made many years earlier.",m:1}]},
{id:"s4",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct translation: «كان يجب على الدول الغنية أن تتحرك منذ عقود.»",o:["Rich countries should have acted decades ago.","Rich countries must act in decades.","Rich countries acted decades ago.","Rich countries can't have acted."],a:0},
{t:"open",q:"Translate into Arabic: 'Poor communities bear the brunt of droughts and floods.'",a:"تتحمل المجتمعات الفقيرة العبء الأكبر من الجفاف والفيضانات.",m:1}]},
{id:"s5",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{t:"open",q:"How did Mercédès show her loyalty to Edmond after his arrest?",a:"She went from official to official pleading for him, refused Fernand's attempts to win her and said she would wait for Edmond even for a hundred years.",m:1}]},
{id:"s6",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a persuasive essay (120–150 words) encouraging students to reduce their carbon footprint. Include a hook, reasons, an answer to an objection and a call to action.",a:"Model plan: hook → claim → reasons with facts → objection + reply → call to action.",m:4}]}]};
window.SCHOOL.sec3.units[3]={n:3,title:"Protect Nature, Protect Future",ar:"احمي الطبيعة تحمي المستقبل",icon:"🌍",
 intro:"العدالة المناخية، حوار مع ناشطة، المدن الساحلية في خطر، وقمم المناخ — مع أفعال الاستنتاج والندم واللوم، والمقال الإقناعي.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
