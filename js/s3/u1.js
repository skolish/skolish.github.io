/* Skolish · تالتة ثانوي · Term 1 · Unit 1 — original Skolish content */
window.SCHOOL=window.SCHOOL||{};
window.SCHOOL.sec3=window.SCHOOL.sec3||{grade:'sec3',code:'Sec 3',all:[1,2,3,4,5,6],units:{},soon:[],ready:true};
(function(){
const W={
shift:{e:"🕗",pos:"n",ar:"وردية / نوبتجية",def:"a fixed period of work, for example in a hospital or factory",ex:"Nurse Hala starts her twelve-hour shift at seven.",exAr:"الممرضة هالة بتبدأ وردية الـ ١٢ ساعة الساعة سبعة."},
administer:{e:"💉",pos:"v",ar:"يعطي (دواء)",def:"to give medicine or treatment to someone",ex:"Only trained staff may administer this medicine.",exAr:"الطاقم المدرَّب بس هو اللي يدّي الدوا ده."},
victim:{e:"🤕",pos:"n",ar:"ضحية / مصاب",def:"a person who is hurt or killed by an accident, crime or illness",ex:"The accident victim was rushed into the emergency room.",exAr:"مصاب الحادثة اتنقل بسرعة لأوضة الطوارئ."},
chaos:{e:"🌀",pos:"n",ar:"فوضى",def:"a state of complete confusion and disorder",ex:"Despite the chaos, the doctors stayed calm.",exAr:"رغم الفوضى، الدكاترة فضلوا هاديين.",ant:"order"},
rewarding:{e:"🏅",pos:"adj",ar:"مُجزٍ / مُرضٍ",def:"giving satisfaction because it is useful or important",ex:"Caring for patients is tiring but rewarding.",exAr:"رعاية المرضى متعبة بس مُرضية جدًا.",syn:"fulfilling"},
heartbreaking:{e:"💔",pos:"adj",ar:"مُحزن جدًا",def:"causing great sadness",ex:"It was heartbreaking to see the child in pain.",exAr:"كان محزن جدًا تشوف الطفل وهو بيتوجع."},
collapse:{e:"😵",pos:"v",ar:"ينهار / يقع فجأة",def:"to fall down suddenly because you are ill or weak",ex:"An old man collapsed in the street.",exAr:"راجل كبير وقع فجأة في الشارع."},
pulse:{e:"💓",pos:"n",ar:"نبض",def:"the regular beat of the heart that you can feel at the wrist or neck",ex:"The paramedic checked his pulse.",exAr:"المسعف قاس نبضه."},
consciousness:{e:"🧠",pos:"n",ar:"الوعي",def:"the state of being awake and aware",ex:"She lost consciousness for a few seconds.",exAr:"فقدت الوعي كام ثانية."},
paramedic:{e:"🚑",pos:"n",ar:"مُسعف",def:"a person trained to give emergency medical care before hospital",ex:"The paramedics arrived within ten minutes.",exAr:"المسعفين وصلوا في خلال عشر دقايق."},
urgency:{e:"⏰",pos:"n",ar:"إلحاح / استعجال",def:"the need to act very quickly",ex:"The doctor spoke with urgency.",exAr:"الدكتور اتكلم باستعجال."},
exhausted:{e:"😩",pos:"adj",ar:"منهك",def:"extremely tired",ex:"After the night shift, she felt exhausted but proud.",exAr:"بعد الوردية الليلية حست إنها منهكة بس فخورة."},
compassion:{e:"🤲",pos:"n",ar:"رحمة / تعاطف",def:"a strong feeling of sympathy and wish to help people who suffer",ex:"Good nurses treat patients with compassion.",exAr:"الممرضين الكويسين بيعاملوا المرضى برحمة."},
dedication:{e:"🎯",pos:"n",ar:"تفانٍ",def:"hard work and loyalty to a task or purpose",ex:"Her dedication to her patients is admirable.",exAr:"تفانيها مع مرضاها يستاهل الإعجاب."},
diagnose:{e:"🩺",pos:"v",ar:"يشخّص",def:"to find out what illness someone has",ex:"The doctor diagnosed the illness quickly.",exAr:"الدكتور شخّص المرض بسرعة."},
recover:{e:"🌤️",pos:"v",ar:"يتعافى",def:"to become healthy again after an illness or injury",ex:"Mr. Samy has been recovering from surgery.",exAr:"أستاذ سامي بيتعافى من العملية."},
stitch:{e:"🧵",pos:"n",ar:"غُرزة",def:"a piece of thread used to close a cut in the skin",ex:"The cut on his forehead needed four stitches.",exAr:"الجرح اللي في جبهته احتاج أربع غرز."},
"burnout":{e:"🔥",pos:"n",ar:"الاحتراق الوظيفي",def:"extreme tiredness caused by working too hard for too long",ex:"Long shifts can lead to burnout.",exAr:"الورديات الطويلة ممكن تؤدي للاحتراق الوظيفي."},
blog:{e:"💻",pos:"n",ar:"مدونة",def:"a website where someone regularly writes about their experiences or opinions",ex:"A young doctor writes a blog about hospital life.",exAr:"دكتور شاب بيكتب مدونة عن الحياة في المستشفى."}
};
const X={ward:{e:"🛏️",ar:"عنبر",def:"a room in a hospital with beds for patients",ex:"The children's ward is on the second floor."},
surgeon:{e:"🧑‍⚕️",ar:"جرّاح",def:"a doctor who performs operations",ex:"The surgeon operated for six hours."},
ambulance:{e:"🚑",ar:"عربية إسعاف",def:"a vehicle that takes ill or injured people to hospital",ex:"Call an ambulance immediately!"},
CPR:{e:"❤️‍🩹",ar:"الإنعاش القلبي",def:"an emergency procedure using chest pressure to keep a person alive",ex:"She learned CPR at a first-aid course."},
volunteer:{e:"🙋",ar:"متطوع",def:"a person who works without being paid",ex:"Volunteers have helped at the clinic for years."},
patience:{e:"⏳",ar:"صبر",def:"the ability to stay calm when waiting or facing difficulty",ex:"Caring for the elderly needs patience."},
symptom:{e:"🤒",ar:"عَرَض",def:"a sign of an illness",ex:"Fever is a common symptom."},
"first aid":{e:"🩹",ar:"إسعافات أولية",def:"simple medical help given before a doctor arrives",ex:"Every student should learn first aid."}};
const VOCAB=[
{t:"Lesson 1 · A Day in the Hospital",ar:"يوم في المستشفى",keys:["shift","administer","victim","chaos","rewarding","heartbreaking"]},
{t:"Lesson 2 · Emergency Call",ar:"مكالمة طوارئ",keys:["collapse","pulse","consciousness","paramedic","urgency"]},
{t:"Lesson 3 · Tired Hands, Caring Hearts",ar:"إيدين تعبانة وقلوب رحيمة",keys:["exhausted","compassion","dedication","burnout"]},
{t:"Lesson 4–5 · Beyond the White Coat & My Blog",ar:"ورا البالطو الأبيض ومدونتي",keys:["diagnose","recover","stitch","blog"]}
];
const READING=[
{id:"s3u1r1",kind:"read",title:"Twelve Hours with Nurse Hala",ar:"١٢ ساعة مع الممرضة هالة",g:"f",lines:[
["Nurse Hala starts every shift with a short walk around the ward to greet her patients.","الممرضة هالة بتبدأ كل وردية بلفة قصيرة في العنبر تسلّم على مرضاها."],
["She has worked at the same hospital in Tanta for eight years.","بقالها تمن سنين شغالة في نفس المستشفى في طنطا."],
["Her first job is to check the charts and administer the morning medicine.","أول شغلانة ليها إنها تراجع الملفات وتدّي أدوية الصبح."],
["One patient, Mr. Samy, has been recovering from heart surgery for a week.","مريض منهم، أستاذ سامي، بيتعافى من عملية قلب بقاله أسبوع."],
["By noon, an accident victim has been rushed in, and the ward is in chaos.","لحد الضهر، اتنقل مصاب حادثة بسرعة، والعنبر بقى في فوضى."],
["Hala stays calm, helps the surgeon and comforts the patient's frightened mother.","هالة بتفضل هادية، وبتساعد الجراح وتطمّن أم المريض المرعوبة."],
["Some moments are heartbreaking, but most days are deeply rewarding.","فيه لحظات محزنة جدًا، بس معظم الأيام مُرضية جدًا."],
["By the end of her shift, she has checked every patient and written a report on each one.","لحد آخر ورديتها، تكون شافت كل المرضى وكتبت تقرير عن كل واحد."],
["She goes home exhausted, yet she says she would never choose another job.","بتروّح منهكة، ومع ذلك بتقول عمرها ما هتختار شغلانة تانية."]],
qs:[{q:"How long has Hala worked at the hospital?",o:["for eight years","since last month","for eight months","for twelve hours"],a:0},
{q:"What is Hala's first job every shift?",o:["checking charts and administering medicine","operating on patients","cleaning the ward","answering phones"],a:0},
{q:"Mr. Samy ____ from heart surgery for a week.",o:["has been recovering","recovered","recovers","was recover"],a:0},
{q:"The word 'chaos' is opposite in meaning to ____ .",o:["order","noise","danger","speed"],a:0},
{q:"How does Hala react to the emergency?",o:["She stays calm and helps.","She panics.","She leaves the ward.","She calls her family."],a:0},
{q:"Why does Hala keep her job despite being exhausted?",o:["She finds it rewarding.","It is easy.","It pays a lot.","She has no choice."],a:0}],
open:[{q:"What qualities make Hala a successful nurse? Give two with evidence.",a:"Calmness: she stays calm during the chaos of the emergency. Compassion: she comforts the patient's frightened mother. (Also dedication: she checks every patient and writes reports.)"},
{q:"Find two examples of the present perfect in the text and say why each is used.",a:"'She has worked at the same hospital for eight years' — an action that started in the past and continues now. 'Mr. Samy has been recovering for a week' — a continuous action up to now."}]},
{id:"s3u1r2",kind:"listen",title:"Call 123",ar:"اتصل بـ ١٢٣",g:"m",lines:[
["Operator: Emergency services. What has happened?","الموظف: خدمة الطوارئ. إيه اللي حصل؟"],
["Caller: My grandfather has just collapsed in the living room!","المتصل: جدي لسه واقع فجأة في الصالة!"],
["Operator: Stay calm. Is he breathing, and can you feel a pulse?","الموظف: خليك هادي. بيتنفس؟ وحاسس بنبض؟"],
["Caller: He's breathing, but he has lost consciousness.","المتصل: بيتنفس، بس فقد الوعي."],
["Operator: An ambulance has already been sent. Turn him gently onto his side.","الموظف: عربية الإسعاف اتبعتت خلاص. لفّه على جنبه براحة."],
["Operator: The paramedics will be there in eight minutes. Don't hang up.","الموظف: المسعفين هيوصلوا في تمن دقايق. ما تقفلش الخط."]],
qs:[{q:"What has happened to the caller's grandfather?",o:["He has collapsed.","He has broken his arm.","He has cut his hand.","He has a fever."],a:0},
{q:"What does the operator ask first?",o:["whether he is breathing and has a pulse","his address only","his age","his name"],a:0},
{q:"What is the grandfather's condition?",o:["breathing but unconscious","awake and talking","not breathing","walking"],a:0},
{q:"'An ambulance has already been sent' is in the ____ .",o:["present perfect passive","past continuous","future simple","present simple active"],a:0},
{q:"When will the paramedics arrive?",o:["in eight minutes","in an hour","tomorrow","in eight seconds"],a:0}]},
{id:"s3u1r3",kind:"listen",title:"Tired Hands",ar:"إيدين تعبانة",g:"f",lines:[
["Hospitals have become busier than ever in recent years.","المستشفيات بقت مشغولة أكتر من أي وقت في السنين الأخيرة."],
["Many doctors have worked double shifts to care for patients.","دكاترة كتير اشتغلوا ورديتين علشان يرعوا المرضى."],
["Some nurses have been supporting the same patients for months.","فيه ممرضين بيدعموا نفس المرضى بقالهم شهور."],
["This dedication is admirable, but it can lead to burnout.","التفاني ده يستاهل الإعجاب، بس ممكن يؤدي للاحتراق الوظيفي."],
["That's why many hospitals have introduced rest rooms and counselling for staff.","علشان كده مستشفيات كتير عملت أوض راحة وإرشاد نفسي للطاقم."],
["Caring hearts also need care.","القلوب اللي بترعى محتاجة هي كمان رعاية."]],
qs:[{q:"Hospitals have become ____ in recent years.",o:["busier","quieter","smaller","cheaper"],a:0},
{q:"What have many doctors done?",o:["worked double shifts","stopped working","moved abroad","opened clinics"],a:0},
{q:"Long dedication can lead to ____ .",o:["burnout","compassion","recovery","victory"],a:0},
{q:"What have hospitals introduced for staff?",o:["rest rooms and counselling","more shifts","new uniforms","free cars"],a:0},
{q:"The speaker's main message is that ____ .",o:["health workers also need care","nurses should work more","hospitals are empty","patients are rude"],a:0}]},
{id:"s3u1r4",kind:"read",title:"My Blog: Beyond the White Coat",ar:"مدونتي: ورا البالطو الأبيض",g:"m",lines:[
["Hi, I'm Dr. Karim, and I've been working as a junior doctor for two years.","أهلًا، أنا دكتور كريم، وبقالي سنتين شغال طبيب امتياز ومقيم."],
["People see the white coat and imagine a calm, perfect hero.","الناس بتشوف البالطو الأبيض وتتخيل بطل هادي ومثالي."],
["The truth is that I have made mistakes, felt afraid and cried after hard nights.","الحقيقة إني غلطت، وخفت، وعيّطت بعد ليالي صعبة."],
["Last month, a boy came in with a deep cut on his forehead, groaning with pain.","الشهر اللي فات، ولد جه بجرح عميق في جبهته، وبيأنّ من الوجع."],
["I had never given stitches to a child before, and my hands were shaking.","عمري ما كنت خيطت جرح لطفل قبل كده، وإيديا كانت بتترعش."],
["A senior nurse calmly guided me, and the boy left smiling with six neat stitches.","ممرضة كبيرة وجهتني بهدوء، والولد مشي وهو بيضحك بست غرز مظبوطة."],
["Since then, I have learned that asking for help is a strength, not a weakness.","من ساعتها، اتعلمت إن طلب المساعدة قوة مش ضعف."],
["If you dream of medicine, bring compassion, patience and a sense of humour.","لو بتحلم بالطب، هات معاك رحمة وصبر وروح هزار."],
["Leave a comment and tell me: what job would you like to have, and why?","اكتب تعليق وقولي: نفسك تشتغل إيه، وليه؟"]],
qs:[{q:"How long has Dr. Karim been working?",o:["for two years","since yesterday","for twenty years","for two months"],a:0},
{q:"What do people imagine when they see the white coat?",o:["a calm, perfect hero","a tired worker","a scientist","a teacher"],a:0},
{q:"Why were Karim's hands shaking?",o:["He had never stitched a child's cut before.","He was cold.","He was ill.","The boy shouted."],a:0},
{q:"Who helped Karim?",o:["a senior nurse","the boy's father","another patient","a paramedic"],a:0},
{q:"What has Karim learned?",o:["Asking for help is a strength.","Doctors never make mistakes.","Children are difficult.","Medicine is easy."],a:0},
{q:"Which feature shows that the text is a blog?",o:["It ends by inviting readers to comment.","It has a bibliography.","It uses headlines only.","It is written in the third person."],a:0}],
open:[{q:"Why does Karim share his mistakes on his blog? What effect could this have on readers?",a:"To show that doctors are human and that learning involves mistakes. It may encourage young readers who want to study medicine and make them less afraid of failure."},
{q:"Write two features of a good blog post, using examples from the text.",a:"A friendly, personal tone (\"Hi, I'm Dr. Karim\"); a real story or example (the boy with the cut); and a closing question to interact with readers (\"Leave a comment and tell me…\")."}]}
];
const GRAMMAR=[
{id:"s3u1g1",title:"Present Perfect Simple vs Continuous",ar:"المضارع التام والتام المستمر",video:"u1g1",blocks:[
{type:"intro",en:"Both tenses connect the *past* with the *present*. The *simple* focuses on the *result* or the number of times; the *continuous* focuses on the *activity* and how long it has lasted.",ar:"الاتنين بيربطوا الماضي بالحاضر. التام البسيط بيركز على النتيجة أو عدد المرات، والتام المستمر بيركز على الفعل نفسه ومدته."},
{type:"table",title:"Form · التكوين",head:["Tense","Form","Example"],rows:[["Present perfect simple","have / has + p.p.","She has checked all the patients."],["Present perfect continuous","have / has been + V-ing","She has been working since 7 a.m."],["Negative","haven't / hasn't (been)","He hasn't recovered yet."],["Question","Have / Has … ?","How long have you been learning English?"]],neg:-1},
{type:"uses",title:"Which one? · أستخدم أنهي؟",ar:"",items:[["✅","Result / completed","I have finished the report.","النتيجة"],["🔢","How many times","She has visited Paris three times.","عدد المرات"],["⏳","How long (activity)","They have been waiting for two hours.","المدة"],["🧤","Visible evidence now","My hands are dirty because I have been gardening.","أثر باين"]]},
{type:"tip",en:"Stative verbs (know, believe, own, love) are NOT used in the continuous: *I have known him for years* ✔ — *I have been knowing* ✘.",ar:"أفعال الحالة (know – own – believe – love) ما بتجيش مستمر."},
{type:"list",title:"Key words · كلمات مفتاحية",items:["for + مدة · since + بداية","already · just · yet · ever · never · so far · recently","How long …? → غالبًا continuous","How many …? → simple"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"Many doctors ____ long hours to care for patients over the years.",o:["have worked","has worked","are working","will work"],a:0},
{q:"Some nurses ____ the same patients for weeks.",o:["have been supporting","support","supported","are support"],a:0},
{q:"How long ____ English?",o:["have you been learning","did you learn","are you learning","you have learned"],a:0},
{q:"I ____ such a beautiful sunset.",o:["have never seen","never see","was never seeing","had never see"],a:0},
{q:"My hands are dirty because I ____ in the garden.",o:["have been working","have worked","worked","work"],a:0},
{q:"I ____ Hala since we were children.",o:["have known","have been knowing","know","am knowing"],a:0},
{q:"She has visited the clinic ____ this month.",o:["three times","since three days","for three times ago","yet"],a:0},
{q:"Have you finished your shift ____?",o:["yet","already","since","for"],a:0}]},
{type:"fill",title:"Complete with the correct form",ar:"كمّل بالصيغة الصح",items:[
{q:"Hospitals ____ (introduce) new technology recently.",a:"have introduced"},
{q:"She ____ (wait) for the doctor since nine o'clock.",a:"has been waiting"},
{q:"He ____ (not / recover) from his illness yet.",a:"hasn't recovered"},
{q:"How many patients ____ you ____ (see) today?",a:"have seen"}]}]},
{id:"s3u1g2",title:"Present Perfect Passive",ar:"المضارع التام المبني للمجهول",video:"u1g2",blocks:[
{type:"intro",en:"We use the *present perfect passive* when the action is more important than who did it, or when the doer is unknown.",ar:"بنستخدم المبني للمجهول لما الفعل يكون أهم من الفاعل أو الفاعل مش معروف."},
{type:"table",title:"Form · التكوين",head:["Active","Passive","Form"],rows:[["The nurse has given the medicine.","The medicine has been given.","has / have + been + p.p."],["They have sent an ambulance.","An ambulance has been sent.","has / have + been + p.p."],["Someone hasn't cleaned the ward.","The ward hasn't been cleaned.","hasn't / haven't + been + p.p."]],neg:-1},
{type:"uses",title:"Steps · الخطوات",ar:"",items:[["1️⃣","Object → subject","The medicine …","المفعول يبقى فاعل"],["2️⃣","have/has + been","… has been …","حسب الفاعل الجديد"],["3️⃣","Past participle","… given.","التصريف التالت"],["4️⃣","by + doer (optional)","… by the nurse.","لو مهم"]]},
{type:"tip",en:"Choose *has* or *have* according to the NEW subject: *Two patients have been discharged* — *The report has been written*.",ar:"has / have بتتحدد حسب الفاعل الجديد (المفرد ولا الجمع)."},
{type:"list",title:"Common mistakes · أخطاء شائعة",items:["✘ The patients has been treated → ✔ have been treated","✘ The report has written by the doctor → ✔ has been written","✘ An ambulance has been send → ✔ has been sent"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"An ambulance ____ to the accident.",o:["has been sent","has sent","have been sent","has been send"],a:0},
{q:"Several new hospitals ____ in Upper Egypt.",o:["have been built","has been built","have built","have been build"],a:0},
{q:"The patient ____ yet.",o:["hasn't been discharged","hasn't discharged","haven't been discharged","isn't discharge"],a:0},
{q:"Choose the passive of: 'Doctors have diagnosed the illness.'",o:["The illness has been diagnosed by doctors.","The illness has diagnosed doctors.","Doctors have been diagnosed.","The illness have been diagnosed."],a:0},
{q:"More nurses ____ this year.",o:["have been trained","has been trained","have trained","were train"],a:0}]},
{type:"fill",title:"Change into the passive",ar:"حوّل للمبني للمجهول",items:[
{q:"They have opened a new clinic. → A new clinic ____ .",a:"has been opened"},
{q:"The nurse has checked the charts. → The charts ____ by the nurse.",a:"have been checked"},
{q:"Someone has stolen the medicine. → The medicine ____ .",a:"has been stolen"}]}]}
];
const VSTUDY={fam:[["administer","administration (n) · administrative (adj)"],["reward","rewarding (adj) · reward (n)"],["collapse","collapse (n)"],["conscious","consciousness (n) · unconscious (adj)"],["urgent","urgency (n) · urgently (adv)"],["exhaust","exhausted (adj) · exhausting (adj) · exhaustion (n)"],["compassion","compassionate (adj)"],["dedicate","dedication (n) · dedicated (adj)"],["diagnose","diagnosis (n)"],["recover","recovery (n)"]],
preps:[["🌤️","recover from","He is recovering from surgery."],["🤲","care for / take care of","Nurses care for patients day and night."],["🎯","be dedicated to","She is dedicated to her work."],["🚑","be rushed to","The victim was rushed to hospital."],["🩺","suffer from","He suffers from back pain."],["🧑‍⚕️","specialise in","Dr. Mona specialises in children's medicine."]],
confuse:[["exhausted / exhausting","exhausted = الشخص · exhausting = الحاجة"],["for / since","for + مدة · since + بداية"],["have gone / have been","gone = راح ولسه هناك · been = راح ورجع"],["patient / patience","patient = مريض أو صبور · patience = صبر"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"The doctor's ____ was correct. (diagnose)",o:["diagnosis","diagnose","diagnosed","diagnostic"],a:0},
{q:"He made a full ____ after the operation. (recover)",o:["recovery","recover","recovered","recovering"],a:0},
{q:"Night shifts can be ____ . (exhaust)",o:["exhausting","exhausted","exhaust","exhaustion"],a:0},
{q:"She is completely dedicated ____ her patients.",o:["to","for","on","with"],a:0},
{q:"He has been recovering ____ a serious illness.",o:["from","of","with","at"],a:0},
{q:"A ____ nurse listens to patients' worries. (compassion)",o:["compassionate","compassion","compassionately","compassions"],a:0}]}]};
const WRITING={
narrative:{title:"A Blog Post: A Day I Helped Someone",ar:"بوست مدونة: يوم ساعدت فيه حد",type:"Blog post · 120–150 words",plan:[["👋","Friendly opening","Greet readers and introduce the topic","افتح بتحية"],["📖","Your story","What happened (use the present perfect for experiences)","الحكاية"],["💭","What you learned","Feelings and lesson","اتعلمت إيه"],["💬","Call to comment","Ask readers a question","اسأل القرّاء"]],
model:"Hi everyone, and welcome back to my blog!\nToday I want to share something that has changed the way I see helping others. Last week, an elderly woman collapsed at the bus stop near my school. Everyone froze, but I remembered the first-aid course I had taken in the summer. I checked her breathing, called 123 and stayed with her until the paramedics arrived. She has since recovered, and her grandson has visited me to say thank you!\nSince that day, I have been reading more about first aid, and I have encouraged five of my friends to join the next course. I have learned that you don't need a white coat to save a life; you need calm, knowledge and compassion.\nNow it's your turn: have you ever helped someone in an emergency? What did you do? Tell me in the comments below!"},
essay:{title:"Should Every Student Learn First Aid?",ar:"فقرة/مقال: هل كل طالب لازم يتعلم الإسعافات الأولية؟",type:"Opinion essay · 120–150 words",plan:[["🎯","Opinion","State your view clearly","رأيك"],["🧱","Reason 1 + example","Why it is important","السبب الأول"],["🧱","Reason 2 + example","Another benefit","السبب التاني"],["🏁","Conclusion","Restate + recommendation","الخلاصة"]],
model:"In my opinion, every secondary school student should learn first aid.\nFirstly, emergencies can happen anywhere and at any time. A classmate may faint in the playground, or a family member may collapse at home. In the minutes before paramedics arrive, a trained student can check breathing, call for help correctly and keep the patient safe.\nSecondly, first-aid training builds confidence and responsibility. Students who have practised CPR and bandaging are less likely to panic and more likely to act with compassion.\nSome people believe that medical help should be left to professionals. However, first aid does not replace doctors; it simply keeps people alive until professionals arrive.\nIn conclusion, a short first-aid course should be part of every school year, because the skills it teaches can save lives."},
english:{title:"Describing a Job You Admire",ar:"فقرة وصفية عن مهنة بتعجبك",type:"Paragraph · 6–8 lines",plan:[["👩‍⚕️","The job","Name and main duties","المهنة"],["💪","Qualities","Skills needed","الصفات"],["⚖️","Challenges & rewards","Both sides","التحديات والمكاسب"],["❤️","Why you admire it","Your personal reason","ليه بتعجبك"]],
model:"The job I admire most is nursing. Nurses care for patients day and night, administer medicine, check vital signs and support doctors during emergencies. To succeed, a nurse needs patience, quick thinking and, above all, compassion. The job is challenging: shifts are long, and some moments are heartbreaking. However, it is also deeply rewarding, because nurses see their patients recover and return to their families. I admire nurses because they have given comfort to millions of people without asking for fame."},
orderParas:["Hi everyone, and welcome back to my blog!","Last week, an elderly woman collapsed near my school, and I used the first aid I had learned.","Since that day, I have learned that you don't need a white coat to save a life.","Now it's your turn: have you ever helped someone? Tell me in the comments!"],
theory:[{q:"A blog post usually ends with ____ .",o:["a question or invitation to comment","a list of references","a formal signature","a table"],a:0},
{q:"Which tense is best for describing life experiences in a blog?",o:["present perfect","future perfect","past perfect continuous","present continuous"],a:0},
{q:"The tone of a personal blog is usually ____ .",o:["friendly and personal","very formal","scientific","legal"],a:0},
{q:"An opinion essay should begin with ____ .",o:["a clear statement of your opinion","the conclusion","a joke only","a question to the teacher"],a:0},
{q:"Which linking word introduces an opposite view?",o:["However,","Firstly,","In addition,","For example,"],a:0}]};
const GAMES={pairs:[["🕗","shift"],["🚑","paramedic"],["💓","pulse"],["🌀","chaos"],["🤲","compassion"],["🩺","diagnose"]],
spell:[["🕗","shift"],["💉","administer"],["🤕","victim"],["🌀","chaos"],["🏅","rewarding"],["😵","collapse"],["💓","pulse"],["🚑","paramedic"],["⏰","urgency"],["😩","exhausted"],["🤲","compassion"],["🎯","dedication"],["🩺","diagnose"],["🌤️","recover"],["🧵","stitch"]],
speed:[["She has worked here for eight years.",true],["She has worked here since eight years.",false],["I have known him for years.",true],["I have been knowing him for years.",false],["An ambulance has been sent.",true],["An ambulance has sent.",false],["The patients have been treated.",true],["The patients has been treated.",false],["Have you finished yet?",true],["Have you finished already yesterday?",false],["My hands are dirty because I have been gardening.",true],["I have bought it two days ago.",false]]};
const TEST={title:"Unit 1 Test",minutes:50,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"Nurses work long ____ , sometimes twelve hours at a time.",o:["shifts","pulses","stitches","victims"],a:0},
{q:"The doctor checked the man's ____ to see if his heart was beating.",o:["pulse","chaos","shift","blog"],a:0},
{q:"After the accident, he lost ____ for a few minutes.",o:["consciousness","dedication","urgency","compassion"],a:0},
{q:"Caring for others is tiring but very ____ .",o:["rewarding","heartbreaking","exhausted","unconscious"],a:0},
{q:"Long working hours without rest can lead to ____ .",o:["burnout","recovery","diagnosis","consciousness"],a:0},
{q:"The opposite of 'chaos' is ____ .",o:["order","disorder","confusion","noise"],a:0},
{q:"Some nurses ____ the same patients for weeks.",o:["have been supporting","support","has supported","are supported"],a:0},
{q:"I ____ him since we were at primary school.",o:["have known","have been knowing","know","knew"],a:0},
{q:"Several new hospitals ____ recently.",o:["have been built","has been built","have built","were build"],a:0},
{q:"How long ____ for the doctor?",o:["have you been waiting","did you wait","you have waited","are you wait"],a:0}]},
{id:"s2",icon:"🔤",title:"Word formation",ar:"كوّن الكلمة الصح",qs:[
{q:"His ____ after the operation was fast. (recover)",o:["recovery","recovered","recovering","recover"],a:0},
{q:"Her ____ to her patients is admirable. (dedicate)",o:["dedication","dedicated","dedicate","dedicating"],a:0},
{q:"The man was found ____ on the floor. (conscious)",o:["unconscious","consciousness","consciously","conscience"],a:0}]},
{id:"s3",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["Egypt's emergency ambulance service has developed rapidly in recent years. Hundreds of new ambulances have been added to the fleet, and many paramedics have been trained in modern life-saving techniques. Callers who dial 123 are now asked clear questions about the patient's breathing, pulse and consciousness, so help can be sent more quickly. Despite these improvements, experts say that the first few minutes are still the most important. If people nearby know basic first aid, such as CPR, the patient's chances of survival increase greatly. For this reason, several schools have started offering free first-aid workshops, and thousands of students have already taken part."],qs:[
{q:"What has happened to the ambulance fleet?",o:["Hundreds of ambulances have been added.","It has been reduced.","It has been sold.","It has stayed the same."],a:0},
{q:"Why do operators ask about breathing and pulse?",o:["so help can be sent more quickly","to waste time","to test callers","because it is the law"],a:0},
{q:"According to experts, the most important time is ____ .",o:["the first few minutes","the next day","after reaching hospital","the first hour"],a:0},
{q:"What have several schools started?",o:["free first-aid workshops","new hospitals","ambulance companies","medical colleges"],a:0},
{t:"open",q:"Why do experts think everyone should learn basic first aid? Answer in your own words.",a:"Because the first minutes before the ambulance arrives are the most important, and people nearby who know CPR can greatly increase the patient's chance of survival.",m:1}]},
{id:"s4",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct translation: 'Many nurses have been working double shifts to care for patients.'",o:["يعمل كثير من الممرضين ورديات مزدوجة منذ فترة لرعاية المرضى.","عمل الممرضون وردية واحدة فقط.","المرضى يعملون مع الممرضين.","سيعمل الممرضون ورديات مزدوجة العام القادم."],a:0},
{t:"open",q:"Translate into English: «تم افتتاح عيادة جديدة في قريتنا.»",a:"A new clinic has been opened in our village.",m:1}]},
{id:"s5",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{t:"open",q:"Why was Edmond respected by the crew of the Pharaon after the captain's death?",a:"Because he took command bravely, guided the ship through storms, dealt well with traders and brought the ship and its cargo safely home.",m:1}]},
{id:"s6",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a blog post (120–150 words) about an experience in which you or someone you know helped a person in need. Use the present perfect at least three times.",a:"Model plan: friendly greeting → the story → feelings and lesson (present perfect) → question to readers.",m:4}]}]};
window.SCHOOL.sec3.units[1]={n:1,title:"Inside the World of Care",ar:"جوه عالم الرعاية",icon:"🩺",
 intro:"يوم في المستشفى، مكالمة طوارئ، الطاقم الطبي ومدوّنة دكتور شاب — مع المضارع التام البسيط والمستمر والمبني للمجهول، وكتابة بوست مدونة.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
