/* Skolish · تانية بكالوريا · Term 1 · Unit 1 — original Skolish content */
window.SCHOOL=window.SCHOOL||{};
window.SCHOOL.bac2=window.SCHOOL.bac2||{grade:'bac2',code:'Bacc 2',all:[1,2,3,4,5],units:{},soon:[],ready:true};
(function(){
const W={
"self-image":{e:"🪞",pos:"n",ar:"صورة الشخص عن نفسه",def:"the way you see yourself and judge your own looks, abilities and value",ex:"Comparing herself with influencers slowly damaged her self-image.",exAr:"مقارنة نفسها بالمؤثرين بوّظت صورتها عن نفسها شوية بشوية."},
curated:{e:"🖼️",pos:"adj",ar:"منتقى بعناية",def:"carefully selected and arranged to give a particular impression",ex:"Her account is so curated that you never see an ordinary day.",exAr:"الحساب بتاعها متنقي بعناية لدرجة إنك عمرك ما تشوف يوم عادي.",syn:"selected"},
"highlight-reel effect":{e:"🎞️",pos:"n",ar:"تأثير «أحلى اللقطات»",def:"feeling that your life is worse because you compare it with other people's best moments only",ex:"The highlight-reel effect made Omar think everyone was happier than him.",exAr:"تأثير أحلى اللقطات خلّى عمر يفتكر إن كل الناس أسعد منه."},
"social comparison":{e:"⚖️",pos:"n",ar:"المقارنة الاجتماعية",def:"judging yourself by comparing your life, looks or success with other people's",ex:"Constant social comparison can lead to stress and low confidence.",exAr:"المقارنة الاجتماعية المستمرة ممكن تؤدي لضغط وثقة قليلة."},
bias:{e:"🎯",pos:"n",ar:"تحيّز",def:"an unfair preference for one side, idea or group",ex:"The article showed clear bias because it ignored every opposing view.",exAr:"المقالة كان فيها تحيز واضح لأنها تجاهلت كل الآراء المعارضة.",ant:"fairness"},
intensifier:{e:"🔊",pos:"n",ar:"كلمة تأكيد / مُقوّية",def:"a word such as 'extremely' or 'totally' that makes the meaning of another word stronger",ex:"Adverts often use intensifiers like 'totally amazing' to persuade us.",exAr:"الإعلانات بتستخدم كلمات تأكيد زي «مذهل تمامًا» علشان تقنعنا."},
"passive scrolling":{e:"📱",pos:"n",ar:"التصفح السلبي",def:"moving through posts for a long time without really interacting or thinking",ex:"An hour of passive scrolling left him tired and bored.",exAr:"ساعة تصفح سلبي سابته تعبان وزهقان."},
isolation:{e:"🏝️",pos:"n",ar:"عزلة",def:"the state of being alone or separated from other people",ex:"Spending every evening online increased his feeling of isolation.",exAr:"إنه يقضي كل ليلة أونلاين زوّد إحساسه بالعزلة.",ant:"connection"},
sedentary:{e:"🛋️",pos:"adj",ar:"قليل الحركة / خامل",def:"involving a lot of sitting and very little physical activity",ex:"Doctors warn that a sedentary routine harms the heart.",exAr:"الدكاترة بيحذروا إن الروتين قليل الحركة بيضر القلب.",ant:"active"},
balanced:{e:"☯️",pos:"adj",ar:"متوازن",def:"having the right amount of different things, so that none is too much",ex:"A balanced lifestyle mixes study, rest, movement and fun.",exAr:"أسلوب الحياة المتوازن بيجمع بين المذاكرة والراحة والحركة والمتعة."},
mindful:{e:"🧘",pos:"adj",ar:"واعٍ / منتبه",def:"fully aware of what you are doing and why you are doing it",ex:"Be mindful of how many hours you spend on your phone.",exAr:"خلي بالك وانت واعي بعدد الساعات اللي بتقضيها على موبايلك.",ant:"mindless"},
"well-being":{e:"🌿",pos:"n",ar:"الرفاهية / الصحة النفسية والجسدية",def:"the state of being healthy, comfortable and happy",ex:"Good sleep is essential for students' well-being.",exAr:"النوم الكويس أساسي لراحة وصحة الطلاب."},
nutrition:{e:"🥗",pos:"n",ar:"تغذية",def:"the food your body needs to grow and stay healthy",ex:"Good nutrition helps teenagers concentrate in class.",exAr:"التغذية الكويسة بتساعد المراهقين يركزوا في الفصل."},
consumption:{e:"🛒",pos:"n",ar:"استهلاك",def:"the amount of food, energy, media or products that people use",ex:"Mindful consumption includes the media we watch, not only the food we eat.",exAr:"الاستهلاك الواعي بيشمل الميديا اللي بنتفرج عليها، مش الأكل بس."},
agency:{e:"🧭",pos:"n",ar:"القدرة على الاختيار والتصرف",def:"the power to make your own choices and act independently",ex:"Learning to cook gave Salma more agency over her health.",exAr:"إن سلمى تتعلم الطبخ إدّاها قدرة أكبر تتحكم في صحتها."},
nudge:{e:"👉",pos:"n",ar:"دفعة لطيفة / تحفيز",def:"a gentle change that encourages a choice without forcing it",ex:"Putting fruit near the canteen door is a simple nudge.",exAr:"إن الفاكهة تتحط جنب باب الكانتين دي دفعة لطيفة بسيطة."},
resilience:{e:"🌱",pos:"n",ar:"المرونة / القدرة على التعافي",def:"the ability to recover quickly after difficulty and adapt",ex:"Failing one exam taught her resilience, not defeat.",exAr:"إنها سقطت في امتحان علّمها المرونة، مش الهزيمة."},
"self-efficacy":{e:"💪",pos:"n",ar:"الثقة في القدرة على النجاح",def:"belief in your own ability to succeed and reach your goals",ex:"Small daily wins build self-efficacy.",exAr:"الانتصارات الصغيرة اليومية بتبني الثقة في قدرتك على النجاح."},
"structural barrier":{e:"🚧",pos:"n",ar:"عائق هيكلي / بيئي",def:"an obstacle in the environment, such as cost or distance, that limits real choice",ex:"The lack of a safe park is a structural barrier to exercise.",exAr:"عدم وجود جنينة آمنة ده عائق بيئي قدام الرياضة."},
empower:{e:"⚡",pos:"v",ar:"يمكّن / يدّي قوة",def:"to give someone the confidence or ability to control their life",ex:"The workshop empowered students to plan their own study time.",exAr:"الورشة مكّنت الطلاب يخططوا لوقت مذاكرتهم بنفسهم.",ant:"weaken"},
nutritionist:{e:"👩‍⚕️",pos:"n",ar:"أخصائي تغذية",def:"a health expert who gives advice on diet and food",ex:"The nutritionist advised him to eat breakfast every day.",exAr:"أخصائي التغذية نصحه يفطر كل يوم."},
counselling:{e:"🗣️",pos:"n",ar:"إرشاد نفسي",def:"professional advice and support for people with personal problems",ex:"The school now offers free counselling during exam periods.",exAr:"المدرسة بقت بتقدم إرشاد نفسي مجاني في فترات الامتحانات."},
sample:{e:"🧪",pos:"n",ar:"عيّنة",def:"a small group chosen from a larger group to be studied",ex:"A sample of twelve students is too small to prove anything.",exAr:"عينة من ١٢ طالب صغيرة جدًا علشان تثبت أي حاجة."},
anonymous:{e:"🎭",pos:"adj",ar:"مجهول الاسم",def:"done or given without saying who you are",ex:"Students filled in an anonymous survey about stress.",exAr:"الطلاب ملوا استبيان من غير أسماء عن الضغط."},
cope:{e:"🛟",pos:"v",ar:"يتأقلم / يتعامل مع",def:"to deal successfully with a difficult situation",ex:"Deep breathing helps me cope with exam stress.",exAr:"التنفس العميق بيساعدني أتعامل مع ضغط الامتحانات."}
};
const X={
influencer:{e:"🤳",ar:"مؤثر (على السوشيال ميديا)",def:"a person who affects what many online followers think or buy",ex:"The influencer only posts photos from luxury hotels."},
unrealistic:{e:"🎈",ar:"غير واقعي",def:"not based on what is really possible",ex:"Edited photos create unrealistic beauty standards."},
routine:{e:"🗓️",ar:"روتين",def:"the usual order in which you do things",ex:"A fixed bedtime routine improves sleep."},
obstacle:{e:"🪨",ar:"عقبة",def:"something that blocks your way or makes progress difficult",ex:"Cost is the biggest obstacle to joining the club."},
affordable:{e:"🏷️",ar:"في المتناول (سعره)",def:"cheap enough for most people to pay",ex:"The school started offering affordable healthy meals."},
"peer support":{e:"🤝",ar:"دعم الأقران",def:"help given by people of the same age or group",ex:"A peer support group meets every Tuesday."},
symptom:{e:"🤒",ar:"عَرَض",def:"a sign that someone has a health problem",ex:"Lack of sleep is a common symptom of stress."},
reliable:{e:"✅",ar:"موثوق",def:"that can be trusted",ex:"Results from a larger sample are more reliable."},
"screen time":{e:"⏱️",ar:"وقت الشاشة",def:"the time spent using phones, computers or TV",ex:"She cut her screen time to two hours a day."},
pressure:{e:"🎈",ar:"ضغط",def:"a feeling that you must do or achieve something",ex:"Exam pressure affects many teenagers."},
adolescent:{e:"🧑",ar:"مراهق",def:"a young person who is developing into an adult",ex:"Adolescents need eight to ten hours of sleep."},
evidence:{e:"🔍",ar:"دليل",def:"facts or information that show whether something is true",ex:"Give one piece of evidence to support your judgment."}
};
const VOCAB=[
{t:"Lesson 1 · Social Media and Self-Image",ar:"السوشيال ميديا وصورة الذات",keys:["self-image","curated","highlight-reel effect","social comparison","bias","intensifier","passive scrolling","isolation"]},
{t:"Lesson 2 · Exploring Modern Lifestyles",ar:"أساليب الحياة الحديثة",keys:["sedentary","balanced","mindful","well-being","nutrition","consumption"]},
{t:"Lesson 3 · Whose Responsibility Is It?",ar:"مسؤولية مين؟",keys:["agency","nudge","resilience","self-efficacy","structural barrier","empower"]},
{t:"Lesson 4 · Understanding Mental Health",ar:"فهم الصحة النفسية",keys:["nutritionist","counselling","sample","anonymous","cope"]}
];
const READING=[
{id:"b4u1r1",kind:"read",title:"Behind the Perfect Feed",ar:"ورا الصفحة المثالية",g:"f",lines:[
["Nadine is sixteen and follows more than three hundred accounts on her phone.","نادين عندها ١٦ سنة ومتابعة أكتر من ٣٠٠ حساب على موبايلها."],
["Every night, she scrolls through photos of perfect bedrooms, perfect breakfasts and perfect holidays.","كل ليلة بتتصفح صور أوض مثالية وفطار مثالي وأجازات مثالية."],
["Slowly, her own life began to look dull and ordinary in comparison.","شوية بشوية، حياتها هي بدأت تبان مملة وعادية بالمقارنة."],
["One evening, her older cousin, a photographer, showed her how a single 'natural' photo is made.","في ليلة، بنت خالتها الكبيرة، وهي مصورة، ورّتها إزاي صورة «طبيعية» واحدة بتتعمل."],
["It took forty attempts, two lamps, a borrowed jacket and ten minutes of editing.","أخدت ٤٠ محاولة، ولمبتين، وجاكت مستلف، وعشر دقايق تعديل."],
["Nadine realised that most accounts she followed were curated highlight reels, not real lives.","نادين فهمت إن معظم الحسابات اللي بتتابعها هي أحلى لقطات متنقية، مش حياة حقيقية."],
["The next day, she unfollowed accounts that made her feel bad and followed artists and science pages instead.","تاني يوم، لغت متابعة الحسابات اللي بتحسسها بالضيق، وتابعت فنانين وصفحات علمية بدالها."],
["She also set a simple boundary: no phone after ten o'clock at night.","وكمان حطت حد بسيط: مفيش موبايل بعد الساعة عشرة بالليل."],
["Within a month, she was sleeping better and comparing herself less.","في خلال شهر، بقت بتنام أحسن وبتقارن نفسها أقل."],
["Social media did not disappear from her life, but she started using it mindfully.","السوشيال ميديا ما اختفتش من حياتها، بس بدأت تستخدمها بوعي."]],
qs:[{q:"Why did Nadine's life begin to look dull?",o:["She compared it with other people's best moments.","She had no phone.","Her cousin criticised her.","She stopped going to school."],a:0},
{q:"What did the photographer's example prove?",o:["Natural-looking photos may be carefully planned and edited.","Lamps are expensive.","Editing is impossible.","Photos are always honest."],a:0},
{q:"The word 'curated' in the text means ____ .",o:["carefully selected","badly made","completely random","very old"],a:0},
{q:"Which action shows that Nadine became a mindful user?",o:["She set a time limit for phone use.","She deleted her phone.","She posted more photos.","She followed more influencers."],a:0},
{q:"Which statement is TRUE according to the text?",o:["Nadine kept using social media but in a healthier way.","Nadine stopped using social media completely.","Nadine's sleep got worse.","Nadine's cousin was an influencer."],a:0},
{q:"The main idea of the text is that ____ .",o:["understanding curated content can protect self-image","photography is a good job","teenagers should never use phones","holidays are always perfect"],a:0}],
open:[{q:"JRE: Was Nadine's decision to unfollow some accounts wise? Give judgment, reasoning and evidence.",a:"Judgment: Yes, it was wise. Reasoning: The accounts encouraged unfair social comparison and harmed her self-image. Evidence: After she unfollowed them and set a time limit, she slept better and compared herself less within a month."},
{q:"Is a curated account dishonest even if every single photo is real? Explain.",a:"Not completely dishonest, because each photo may be true, but it gives an incomplete picture. By showing only the best moments, it can make viewers believe that someone's whole life is perfect."}]},
{id:"b4u1r2",kind:"listen",title:"A Day Without Moving",ar:"يوم من غير حركة",g:"m",lines:[
["Let me describe a normal school day for many teenagers.","خليني أوصف يوم مدرسة عادي لمراهقين كتير."],
["They sit in a bus, sit in class for seven hours, then sit for private lessons.","بيقعدوا في الأتوبيس، ويقعدوا في الفصل سبع ساعات، وبعدين يقعدوا في الدروس."],
["In the evening, they sit again in front of a screen until midnight.","وبالليل يقعدوا تاني قدام شاشة لنص الليل."],
["This sedentary routine slowly weakens muscles, the heart and even concentration.","الروتين قليل الحركة ده بيضعّف العضلات والقلب وحتى التركيز شوية بشوية."],
["The good news is that small changes make a big difference.","الخبر الحلو إن التغييرات الصغيرة بتعمل فرق كبير."],
["Walking to school, using the stairs and stretching between lessons all count.","إنك تمشي للمدرسة، وتطلع على السلم، وتعمل إطالة بين الحصص، كل ده بيفرق."],
["Nutritionists also recommend a balanced breakfast instead of sugary snacks.","وأخصائيين التغذية بينصحوا بفطار متوازن بدل السناكس اللي فيها سكر."],
["A balanced lifestyle is not about being perfect; it is about being mindful every day.","أسلوب الحياة المتوازن مش إنك تبقى مثالي؛ ده إنك تبقى واعي كل يوم."]],
qs:[{q:"According to the speaker, most of a teenager's day is spent ____ .",o:["sitting","running","sleeping","cooking"],a:0},
{q:"What can a sedentary routine weaken?",o:["muscles, the heart and concentration","only the eyes","only the hair","nothing at all"],a:0},
{q:"Which of these is suggested as a small change?",o:["using the stairs","buying a car","sleeping in class","skipping breakfast"],a:0},
{q:"Nutritionists recommend ____ .",o:["a balanced breakfast","sugary snacks","no breakfast","energy drinks"],a:0},
{q:"The speaker believes a balanced lifestyle is about ____ .",o:["being mindful every day","being perfect","never using screens","joining a gym"],a:0}]},
{id:"b4u1r3",kind:"listen",title:"The Water Station",ar:"محطة المية",g:"f",lines:[
["Last year, our school canteen sold more fizzy drinks than any other item.","السنة اللي فاتت، كانتين مدرستنا كان بيبيع حاجة ساقعة غازية أكتر من أي حاجة تانية."],
["The head teacher did not ban them; she tried a different idea.","الناظرة ما منعتهاش؛ جربت فكرة تانية."],
["She placed free, cold water stations beside every entrance and in the playground.","حطت محطات مية ساقعة ببلاش جنب كل مدخل وفي الحوش."],
["Fizzy drinks were still available, but water was now the easiest choice.","الحاجة الساقعة كانت لسه موجودة، بس المية بقت أسهل اختيار."],
["After three months, sales of fizzy drinks fell by almost half.","بعد تلات شهور، مبيعات المشروبات الغازية قلت تقريبًا للنص."],
["This is called a nudge: changing the environment without removing freedom.","ده اسمه «دفعة لطيفة»: إنك تغيّر البيئة من غير ما تشيل الحرية."]],
qs:[{q:"What did the head teacher do about fizzy drinks?",o:["She made water easier to get.","She banned them completely.","She raised their price.","She punished students."],a:0},
{q:"After three months, fizzy-drink sales ____ .",o:["fell by almost half","doubled","stayed the same","stopped completely"],a:0},
{q:"The water stations are an example of ____ .",o:["a nudge","a structural barrier","bias","isolation"],a:0},
{q:"Why is this idea not a ban?",o:["Students could still choose fizzy drinks.","Water was expensive.","The canteen closed.","Teachers chose for students."],a:0},
{q:"The best title for the talk is ____ .",o:["Changing Choices Gently","Fizzy Drinks Are Delicious","A New Canteen","How to Punish Students"],a:0}]},
{id:"b4u1r4",kind:"read",title:"Reading a Stress Survey",ar:"إزاي تقرا استبيان عن الضغط",g:"f",lines:[
["A local website recently claimed that 'all teenagers suffer from extreme stress'.","موقع محلي قال مؤخرًا إن «كل المراهقين عندهم ضغط شديد جدًا»."],
["The claim was based on a survey of only fifteen students from one class.","الادعاء ده كان مبني على استبيان لـ ١٥ طالب بس من فصل واحد."],
["The survey was also done during the final exam week.","والاستبيان كمان اتعمل في أسبوع امتحانات آخر السنة."],
["A careful reader should notice two weaknesses here.","القارئ الواعي لازم ياخد باله من نقطتين ضعف هنا."],
["First, the sample is too small and not representative of all teenagers.","أولًا، العينة صغيرة جدًا ومش بتمثل كل المراهقين."],
["Second, exam week is a special time, so stress levels may be unusually high.","تانيًا، أسبوع الامتحانات وقت مخصوص، فمستويات الضغط ممكن تكون عالية بشكل مش طبيعي."],
["The intensifiers 'all' and 'extreme' also make the claim sound stronger than the evidence.","وكلمات التأكيد «كل» و«شديد جدًا» بتخلي الادعاء يبان أقوى من الدليل."],
["A fairer conclusion would be: 'Some students in one class felt stressed during exams.'","استنتاج أعدل هيكون: «بعض الطلاب في فصل واحد حسوا بضغط وقت الامتحانات»."],
["If the website had surveyed a large sample at different times, its results would have been more reliable.","لو الموقع كان عمل استبيان على عينة كبيرة في أوقات مختلفة، نتايجه كانت هتبقى أوثق."]],
qs:[{q:"How many students took part in the survey?",o:["fifteen","fifty","five hundred","all teenagers"],a:0},
{q:"Why is exam week a problem for this survey?",o:["Stress may be unusually high at that time.","Students are on holiday.","Teachers answered instead.","The website was closed."],a:0},
{q:"The words 'all' and 'extreme' are examples of ____ .",o:["intensifiers","nudges","samples","symptoms"],a:0},
{q:"A representative sample should be ____ .",o:["large and varied","from one class only","chosen by friends","taken on one day"],a:0},
{q:"Which conclusion is the most defensible?",o:["Some students in one class felt stressed during exams.","All teenagers suffer from extreme stress.","No teenager feels stress.","Exams cause every mental-health problem."],a:0},
{q:"The writer's purpose is to ____ .",o:["teach readers to evaluate claims based on data","stop students from taking exams","advertise a website","describe a holiday"],a:0}],
open:[{q:"Identify two weaknesses in the website's survey and explain why each matters.",a:"1) The sample was too small (15 students from one class), so it does not represent all teenagers. 2) It was done in exam week, so stress was probably higher than usual, which makes the results misleading."},
{q:"Rewrite the website's claim in a fairer, more accurate way.",a:"Some students in one class reported feeling stressed during the final exam week."}]}
];
const GRAMMAR=[
{id:"b4u1g1",title:"Relative & Participle Clauses",ar:"جمل الوصل والجمل المختصرة بالـ ing / p.p.",video:"u1g1",blocks:[
{type:"intro",en:"A *relative clause* gives information about a noun: *Students who sleep well concentrate better.* We can often *reduce* it to a *participle clause*: *Students sleeping well concentrate better.*",ar:"جملة الوصل بتوصف اسم (who / which / that). وممكن نختصرها: الفعل المبني للمعلوم ← ing، والمبني للمجهول ← التصريف التالت."},
{type:"table",title:"Reducing relative clauses · الاختصار",head:["Full relative clause","Reduced form","Rule"],rows:[["Teens who follow a routine sleep better.","Teens following a routine sleep better.","active → V-ing"],["Habits which reduce stress are useful.","Habits reducing stress are useful.","active → V-ing"],["Students who are supported by parents …","Students supported by parents …","passive → p.p."],["A post that was shared by thousands …","A post shared by thousands …","passive → p.p."]],neg:-1},
{type:"uses",title:"Participle clauses at the start · في أول الجملة",ar:"",items:[["⚡","Active (same subject does it)","Choosing balanced meals, teenagers support their energy.","ing = هو اللي بيعمل"],["📦","Passive (subject receives it)","Supported by family, many teens keep healthy habits.","p.p. = الفعل وقع عليه"],["⏮️","Completed before","Having finished the survey, the students left.","Having + p.p. = حصل الأول"],["🚫","Negative","Not knowing the truth, he believed the post.","Not قبل ing"]]},
{type:"tip",en:"The subject after the comma MUST be the one doing the participle: *Choosing balanced meals, teenagers…* ✔ — *Choosing balanced meals, energy is supported…* ✘",ar:"الفاعل اللي بعد الفصلة لازم يكون هو نفسه اللي عمل الفعل اللي في أول الجملة. ومفيش who / which مع ing في نفس الوقت."},
{type:"list",title:"Common mistakes · أخطاء شائعة",items:["✘ The habits which reducing stress… → ✔ The habits which reduce / reducing stress…","✘ Supporting by family… → ✔ Supported by family…","✘ Teenagers choosing meals, they… → ✔ Choosing meals, teenagers…","✘ The habits, that reduce stress… (no comma before 'that')"]}],
ex:[{type:"mcq",title:"Only one sentence is correct",ar:"جملة واحدة بس صح",items:[
{q:"Choose the correct sentence:",o:["Students who exercise regularly often feel calmer.","Students who exercising regularly often feel calmer.","Students exercised regularly often feel calmer.","Students who they exercise regularly often feel calmer."],a:0},
{q:"Choose the correct sentence:",o:["Encouraged by her coach, Salma joined the team.","Encouraging by her coach, Salma joined the team.","Encouraged by her coach, the team was joined by Salma.","Salma encouraged by her coach, she joined the team."],a:0},
{q:"Choose the correct sentence:",o:["Limiting screen time, Omar slept better.","Limited screen time, Omar slept better.","Limiting screen time, better sleep came to Omar.","Omar limiting screen time, he slept better."],a:0},
{q:"Posts ____ only perfect moments can harm self-image.",o:["showing","shown","show","which showing"],a:0},
{q:"Meals ____ by the school nutritionist are healthier.",o:["planned","planning","plan","which planning"],a:0},
{q:"____ the homework, she went for a walk.",o:["Having finished","Finished","Having finishing","Finish"],a:0},
{q:"The survey, ____ was anonymous, included 400 students.",o:["which","that","who","whose"],a:0},
{q:"____ the danger, he shared the false post.",o:["Not knowing","Knowing not","Not known","Don't knowing"],a:0}]},
{type:"fill",title:"Complete with the correct form",ar:"كمّل بالصيغة الصح",items:[
{q:"Teenagers ____ (follow) regular sleep routines concentrate better.",a:"following"},
{q:"____ (choose) balanced meals, they keep steady energy.",a:"Choosing"},
{q:"Students ____ (encourage) by their families keep healthier habits.",a:"encouraged"},
{q:"A bedtime routine ____ (reduce) screen use can improve sleep.",a:"reducing"},
{q:"The advice ____ (give) by the counsellor was useful.",a:"given"}]}]},
{id:"b4u1g2",title:"Conditionals (0, 1, 2, 3 & Mixed)",ar:"جمل الشرط بأنواعها",video:"u1g2",blocks:[
{type:"intro",en:"Conditionals show a *condition* and its *result*. The type depends on whether the situation is *always true*, *possible*, *imaginary* or *in the past*.",ar:"جملة الشرط فيها شرط (If) ونتيجة. النوع بيتحدد حسب الموقف: حقيقة دايمًا، ممكن يحصل، خيالي، ولا في الماضي."},
{type:"table",title:"The four types · الأنواع",head:["Type","If-clause","Result"],rows:[["0 · facts","If + present simple","present simple — If you don't sleep, you feel tired."],["1 · possible future","If + present simple","will / may / can + inf — If schools offer counselling, more students will ask for help."],["2 · imaginary now","If + past simple","would / might + inf — If the school provided a room, more students would come."],["3 · past regret","If + past perfect","would have + p.p. — If support had been available, they might have coped better."]],neg:-1},
{type:"uses",title:"Mixed & alternatives · المختلط والبدائل",ar:"",items:[["🔀","Mixed (past → now)","If I had slept earlier, I would feel better now.","شرط ماضي ونتيجة حاضر"],["⛔","Unless = if … not","Unless you rest, you will get ill.","إلا إذا"],["🎛️","Provided / As long as","You can go out provided you finish your work.","بشرط إن"],["🔁","Inversion (formal)","Had support been available, they would have coped.","Had = If … had"]]},
{type:"tip",en:"Never use *will* or *would* in the if-clause: *If schools would provide…* ✘ → *If schools provided…* ✔",ar:"ممنوع will أو would بعد If مباشرة. وفي النوع التاني: If I were (مع كل الضمائر في الكلام الرسمي)."},
{type:"list",title:"Exam tricks · تريكات الامتحان",items:["Last year / earlier + regret → Type 3","'Next month / if the program begins' → Type 1","Imaginary or unlikely now → Type 2","'would be more reliable if' → past simple after if"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"If schools provided more affordable clubs, more students ____ able to participate.",o:["would be","will be","would have been","are"],a:0},
{q:"If support had been available earlier, some students ____ the pressure better.",o:["might have managed","might manage","manage","will manage"],a:0},
{q:"If teenagers exercise regularly, they ____ less stressed.",o:["feel","felt","would have felt","had felt"],a:0},
{q:"If the program begins next month, teachers ____ anonymous feedback.",o:["will collect","would collect","collected","had collected"],a:0},
{q:"The results would be more reliable if more students ____ part.",o:["took","take","will take","had took"],a:0},
{q:"____ you sleep earlier, you will feel tired in class.",o:["Unless","If","Provided","As long as"],a:0},
{q:"____ the survey included a larger sample, its results would have been more convincing.",o:["Had","If","Were","Should"],a:0},
{q:"If I had eaten breakfast, I ____ hungry now.",o:["wouldn't be","won't be","wouldn't have been","am not"],a:0}]},
{type:"fill",title:"Complete with the correct form",ar:"كمّل بالصيغة الصح",items:[
{q:"If trained students ____ (meet) younger students weekly, some may feel less isolated.",a:"meet"},
{q:"If the school ____ (provide) a private room, more students would ask for help.",a:"provided"},
{q:"If support ____ (be) available earlier, they might have coped better.",a:"had been"},
{q:"If more students had taken part, the findings ____ (be) more convincing.",a:"would have been"}]}]}
];
const VSTUDY={fam:[["image","self-image (n) · imagine (v) · imaginary (adj)"],["compare","comparison (n) · comparable (adj) · comparative (adj)"],["isolate","isolation (n) · isolated (adj)"],["balance","balanced (adj) · imbalance (n)"],["mind","mindful (adj) · mindfulness (n) · mindless (adj)"],["nutrition","nutritionist (n) · nutritious (adj)"],["consume","consumption (n) · consumer (n)"],["resilient","resilience (n) · resiliently (adv)"],["power","empower (v) · empowerment (n) · powerful (adj)"],["access","accessible (adj) · accessibility (n)"],["rely","reliable (adj) · reliability (n) · unreliable (adj)"]],
preps:[["⚖️","compare … with / to","Don't compare your life with influencers' posts."],["🎯","be biased against / towards","The report was biased against young people."],["🛟","cope with","She copes with stress by walking."],["👉","encourage someone to + inf","Nudges encourage people to choose water."],["🧭","be responsible for","Who is responsible for students' well-being?"],["🧪","be based on","The claim was based on a small sample."]],
confuse:[["sedentary / stationary","sedentary = little physical activity (lifestyle) · stationary = not moving (car)"],["agency / agent","agency = power to choose · agent = person who acts for others"],["effect / affect","effect (n) نتيجة · affect (v) يؤثر"],["mindful / mindless","mindful = aware · mindless = without thinking"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"Support from family can strengthen a teenager's ____ after setbacks.",o:["resilience","resilient","resiliently","resile"],a:0},
{q:"The workshop aims to ____ students to take control of their future.",o:["empower","power","powerful","empowerment"],a:0},
{q:"Results from a larger sample are more ____ .",o:["reliable","rely","reliability","reliance"],a:0},
{q:"He finds it hard to cope ____ pressure.",o:["with","for","at","on"],a:0},
{q:"Constant ____ with others may lower confidence.",o:["comparison","compare","comparable","comparatively"],a:0},
{q:"A ____ diet gives the body what it needs.",o:["nutritious","nutrition","nutritionist","nutritiously"],a:0}]}]};
const WRITING={
narrative:{title:"JRE Response: Personal Responsibility Online",ar:"إجابة JRE (حُكم – تبرير – دليل)",type:"JRE · 60–80 words",plan:[["⚖️","Judgment","Answer the question clearly: yes / no / partly","احكم بوضوح"],["🧠","Reasoning","Explain WHY in one or two sentences","وضّح السبب"],["🔍","Evidence","Give a fact, example or detail","هات مثال أو دليل"],["🔗","Link","Connect the evidence back to your judgment","اربط بالحكم"]],
model:"Should teenagers be fully responsible for protecting their own well-being online?\nJudgment: Teenagers should share this responsibility, but they should not carry it alone.\nReasoning: They can control some choices, such as who they follow and when they log off, yet many apps are designed to keep users scrolling.\nEvidence: For example, a student may set a one-hour limit, but endless feeds and late-night notifications still make the limit hard to keep. Therefore, families, schools and platforms must support teenagers' efforts."},
essay:{title:"Which Project Makes Healthy Choices Easier?",ar:"مقال تحليلي: أنهي مشروع يسهّل الاختيارات الصحية؟",type:"Analytical essay · 150–180 words",plan:[["🎯","Introduction + thesis","Name the issue and your clear judgment","المشكلة + رأيك الواضح"],["🧱","Body 1","Main reason + evidence / example","السبب الأول + دليل"],["⚖️","Body 2","Counter-argument and your reply","الرأي المعارض والرد عليه"],["🏁","Conclusion","Restate judgment + who is responsible","تلخيص الحكم + المسؤولية"]],
model:"Many young people want to live healthily, but their surroundings often make this difficult. Of the possible projects, opening school playgrounds after classes would make the biggest difference.\n\nFirstly, this project removes a common structural barrier. In many neighbourhoods, there are no safe or affordable places to exercise, so even motivated students stay at home. A school playground is already safe, free and close to students' homes.\n\nSome people argue that providing healthy meals is more important, since nutrition affects energy and concentration. This is a fair point; however, meals depend on daily budgets, while a playground uses facilities that already exist and benefits hundreds of students immediately.\n\nIn conclusion, opening playgrounds after school is the most realistic and effective project. Success, though, requires shared responsibility: the school should provide supervision, parents should encourage participation, and students should use the opportunity regularly."},
english:{title:"Evaluating a Claim About Stress",ar:"تقييم ادعاء مبني على بيانات",type:"Analytical paragraph · 100–120 words",plan:[["📌","The claim","State what the source claims","الادعاء"],["🔍","Weakness 1","Sample size / who was asked","حجم العينة"],["⏱️","Weakness 2","Timing, wording or bias","التوقيت أو التحيّز"],["✅","Fair conclusion","What we can really say","الاستنتاج العادل"]],
model:"A school report claims that counselling has reduced students' stress. Although this may be true, the evidence is incomplete. Firstly, the report does not say how many students were surveyed or how they were selected, so we cannot judge whether the sample was representative. Secondly, it gives no results from before the programme started, which means there is nothing to compare the new figures with. As a result, the claim should be treated cautiously. A fair conclusion would be that some students felt counselling helped them. If the school had collected data from a large, varied sample before and after the programme, its claim would have been far more convincing."},
orderParas:["Many young people want to live healthily, but their surroundings often make this difficult; opening school playgrounds after classes would help most.","Firstly, this project removes a structural barrier, because many neighbourhoods have no safe or affordable place to exercise.","Some people argue that healthy meals are more important; however, a playground uses existing facilities and benefits hundreds of students at once.","In conclusion, opening playgrounds is the most realistic project, but schools, parents and students must share responsibility for its success."],
theory:[{q:"In a JRE answer, 'J' stands for ____ .",o:["Judgment","Journal","Joke","Jump"],a:0},
{q:"The thesis statement of an analytical essay usually appears in ____ .",o:["the introduction","the conclusion only","the title","the last sentence of body 2"],a:0},
{q:"Which sentence is the most defensible analytical claim?",o:["Regular exercise can support well-being, although access also matters.","Exercise solves every problem.","No teenager can control screen time.","Social media is always harmful."],a:0},
{q:"Which expression introduces an opposing view?",o:["Some people argue that …","In conclusion, …","Firstly, …","For example, …"],a:0},
{q:"Evidence in a JRE answer should be ____ .",o:["a specific detail, fact or example","a new question","an intensifier","a personal insult"],a:0}]};
const GAMES={pairs:[["🪞","self-image"],["🛋️","sedentary"],["🧘","mindful"],["👉","nudge"],["🌱","resilience"],["🧪","sample"]],
spell:[["🪞","self-image"],["🖼️","curated"],["🎯","bias"],["🏝️","isolation"],["🛋️","sedentary"],["☯️","balanced"],["🧘","mindful"],["🥗","nutrition"],["🧭","agency"],["👉","nudge"],["🌱","resilience"],["⚡","empower"],["🧪","sample"],["🎭","anonymous"],["🛟","cope"]],
speed:[["Students sleeping regularly concentrate better.",true],["Students who sleeping regularly concentrate better.",false],["Supported by family, she kept healthy habits.",true],["Supporting by family, she kept healthy habits.",false],["If schools provided clubs, more students would join.",true],["If schools would provide clubs, more students join.",false],["If support had been available, they would have coped.",true],["If support was available, they would have coped.",false],["Unless you rest, you will get ill.",true],["Unless you don't rest, you will get ill.",false],["Having finished the survey, the students left.",true],["Having finish the survey, the students left.",false]]};
const TEST={title:"Unit 1 Test",minutes:50,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"A post showing only perfect moments is ____ .",o:["curated","sedentary","anonymous","balanced"],a:0},
{q:"Comparing ordinary life with influencers' best moments is ____ .",o:["social comparison","mindfulness","agency","nutrition"],a:0},
{q:"A gentle policy that encourages a choice without forcing it is a ____ .",o:["nudge","bias","sample","symptom"],a:0},
{q:"Belief in one's ability to succeed is ____ .",o:["self-efficacy","isolation","bias","consumption"],a:0},
{q:"A neighbourhood with no safe pavement or affordable sports facility shows a ____ .",o:["structural barrier","highlight reel","nudge","intensifier"],a:0},
{q:"Language that strongly favours one side shows ____ .",o:["bias","resilience","nutrition","agency"],a:0},
{q:"Students ____ by supportive families may keep healthier habits.",o:["encouraged","encouraging","encourage","encourages"],a:0},
{q:"____ balanced meals, teenagers can support steady energy.",o:["Choosing","Chosen","Choose","Chose"],a:0},
{q:"If the survey ____ a larger sample, its results would be more reliable.",o:["included","includes","had included","will include"],a:0},
{q:"If more students had taken part, the findings ____ more convincing.",o:["would have been","would be","will be","were"],a:0}]},
{id:"s2",icon:"🔤",title:"Word formation",ar:"كوّن الكلمة الصح",qs:[
{q:"Support can strengthen a teenager's ____ after setbacks. (resilient)",o:["resilience","resiliently","resilient","resiliency's"],a:0},
{q:"Clear information can ____ students to make independent choices. (power)",o:["empower","powerful","powerless","powerfully"],a:0},
{q:"Good ____ helps students concentrate. (nutritious)",o:["nutrition","nutritionally","nutritiously","nourish"],a:0}]},
{id:"s3",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["Our school recently asked 600 students from all grades to complete an anonymous survey about sleep. Most students said they sleep less than seven hours on school nights, and many blamed late-night phone use. The survey also found that students who walk or cycle to school report better moods than those who are driven. However, the researchers warned that the survey shows a connection, not proof that walking causes better moods. As a result, the school has decided to introduce a 'screens off at ten' campaign and to create safe cycling routes around the school. If the campaign succeeds, it may be adopted by other schools in the city."],qs:[
{q:"How many students took part in the survey?",o:["600","60","6,000","one class"],a:0},
{q:"Why was the survey anonymous?",o:["So students could answer honestly.","Because students had no names.","To make it shorter.","Because teachers wrote it."],a:0},
{q:"The researchers warned that the survey ____ .",o:["shows a connection, not proof","proves that walking causes good moods","is unreliable","was too small"],a:0},
{q:"Which is a structural change the school will make?",o:["creating safe cycling routes","punishing late sleepers","banning phones","closing the canteen"],a:0},
{t:"open",q:"True or False? Justify: 'The survey proves that cycling causes better moods.'",a:"False. The researchers said the survey shows a connection, not proof that walking or cycling causes better moods.",m:1}]},
{id:"s4",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct translation: «الحدود الواضحة لوقت الشاشة قد تساعد المراهقين على حماية نومهم.»",o:["Clear screen-time boundaries may help teenagers protect their sleep.","Clear screens stop teenagers from sleeping.","Teenagers must avoid all screens to sleep.","Screen time helps teenagers sleep more."],a:0},
{q:"Choose the correct translation: 'A structural barrier may limit a young person's choices even when they are highly motivated.'",o:["قد يحد عائق بيئي من اختيارات الشاب حتى عندما يكون لديه دافع قوي.","الدافع القوي يزيل كل العوائق أمام الشباب.","العوائق تمنح الشباب اختيارات أكثر.","قلة الدافع تمنع الشباب من الاختيار."],a:0},
{t:"open",q:"Translate into Arabic: 'Mindful consumption includes the media we watch, not only the food we eat.'",a:"الاستهلاك الواعي يشمل الوسائط التي نشاهدها، وليس فقط الطعام الذي نأكله.",m:1}]},
{id:"s5",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{t:"open",q:"How does Gladys's idea of a hero influence Malone's decision to look for danger?",a:"Gladys says she can only love a man who does brave, famous deeds, so Malone decides to ask his editor for a dangerous mission to prove he is worthy of her.",m:1}]},
{id:"s6",icon:"⚖️",title:"JRE",ar:"حُكم – تبرير – دليل",qs:[
{t:"open",q:"JRE: Are healthy outcomes determined only by personal responsibility? Give judgment, reasoning and one relevant example.",a:"Judgment: No. Reasoning: Personal choices matter, but structural barriers such as cost, distance and safety also limit what people can do. Evidence: A motivated student may want to exercise, yet if there is no safe or affordable facility nearby, staying active becomes much harder.",m:2}]},
{id:"s7",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a 150–180-word analytical essay: \"To what extent should schools and families help teenagers build healthy digital and leisure habits?\" Include a clear judgment.",a:"Model plan: Introduction with judgment (shared responsibility) → Body 1: schools can create nudges and remove structural barriers (clubs, safe spaces, counselling) → Body 2: families model balanced habits and set boundaries; counter-argument: teenagers need agency → Conclusion: support + personal responsibility together.",m:4}]}]};
window.SCHOOL.bac2.units[1]={n:1,title:"Living Well in a Complex World",ar:"الحياة الصحية في عالم معقّد",icon:"🌿",
 intro:"السوشيال ميديا وصورة الذات، أسلوب الحياة المتوازن، مسؤولية مين صحتنا، والصحة النفسية — مع جمل الوصل المختصرة وجمل الشرط وإجابات JRE والمقال التحليلي.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
