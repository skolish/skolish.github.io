/* Skolish · تالتة ثانوي · Term 1 · Unit 6 — original Skolish content */
(function(){
const W={
embarrassing:{e:"😳",pos:"adj",ar:"مُحرج",def:"making you feel ashamed or uncomfortable in front of others",ex:"Falling on stage was the most embarrassing moment of my life.",exAr:"وقعتي على المسرح كانت أكتر لحظة محرجة في حياتي."},
socializing:{e:"🗨️",pos:"n",ar:"التواصل الاجتماعي (مع الناس)",def:"spending time with other people for fun",ex:"Socializing with friends improves your mood.",exAr:"الخروج والقعدة مع الصحاب بتحسن مزاجك."},
hormone:{e:"🧪",pos:"n",ar:"هرمون",def:"a chemical in the body that controls how it grows and feels",ex:"Laughing releases happy hormones.",exAr:"الضحك بيطلّع هرمونات السعادة."},
strengthen:{e:"💪",pos:"v",ar:"يقوّي",def:"to make something stronger",ex:"Shared experiences strengthen friendships.",exAr:"التجارب المشتركة بتقوّي الصداقات.",ant:"weaken"},
maintain:{e:"🔧",pos:"v",ar:"يحافظ على",def:"to keep something in good condition or at the same level",ex:"It takes effort to maintain old friendships.",exAr:"الحفاظ على الصداقات القديمة محتاج مجهود."},
depression:{e:"🌧️",pos:"n",ar:"اكتئاب",def:"a medical condition of feeling very sad and hopeless for a long time",ex:"Loneliness can increase the risk of depression.",exAr:"الوحدة ممكن تزوّد خطر الاكتئاب."},
anxiety:{e:"😰",pos:"n",ar:"قلق",def:"a feeling of worry or nervousness",ex:"Talking to friends can reduce anxiety.",exAr:"الكلام مع الصحاب ممكن يقلل القلق."},
"well-being":{e:"🌿",pos:"n",ar:"الصحة النفسية والجسدية / الرفاهية",def:"the state of being healthy and happy",ex:"Good friends are important for our well-being.",exAr:"الصحاب الكويسين مهمين لصحتنا النفسية."},
superficially:{e:"🪞",pos:"adv",ar:"بشكل سطحي",def:"only on the surface, not deeply",ex:"Online friends sometimes know us only superficially.",exAr:"صحاب الأونلاين ساعات يعرفونا بشكل سطحي بس."},
interaction:{e:"🤝",pos:"n",ar:"تفاعل",def:"communication and activity between people",ex:"Face-to-face interaction builds trust.",exAr:"التفاعل وش لوش بيبني الثقة."},
compromise:{e:"⚖️",pos:"n/v",ar:"حل وسط / يتنازل",def:"an agreement in which each side gives up something",ex:"Good friends find a compromise when they disagree.",exAr:"الصحاب الكويسين بيلاقوا حل وسط لما يختلفوا."},
overwhelming:{e:"🌊",pos:"adj",ar:"طاغٍ / ساحق",def:"very strong and difficult to deal with",ex:"The noise at the party was overwhelming.",exAr:"الدوشة في الحفلة كانت طاغية."},
destructive:{e:"💥",pos:"adj",ar:"مدمّر",def:"causing great damage",ex:"Gossip can be destructive to friendships.",exAr:"النميمة ممكن تدمّر الصداقات.",ant:"constructive"},
invitation:{e:"💌",pos:"n",ar:"دعوة",def:"a request for someone to come to an event",ex:"I accepted her invitation to the picnic.",exAr:"قبلت دعوتها للرحلة."},
review:{e:"⭐",pos:"n",ar:"تقييم / مراجعة",def:"a written opinion about a film, book, restaurant, etc.",ex:"She wrote an online review of the new café.",exAr:"كتبت تقييم أونلاين للكافيه الجديد."},
packed:{e:"👥",pos:"adj",ar:"زحمة جدًا",def:"extremely crowded",ex:"The cinema was packed on Friday night.",exAr:"السينما كانت زحمة جدًا ليلة الجمعة.",syn:"crowded"}
};
const X={forgive:{e:"🕊️",ar:"يسامح",def:"to stop being angry with someone",ex:"She forgave her friend for being late."},
loneliness:{e:"🪑",ar:"وحدة",def:"the feeling of being alone and sad",ex:"Loneliness affects many teenagers."},
gossip:{e:"🤫",ar:"نميمة",def:"talk about other people's private lives",ex:"Avoid spreading gossip."},
"special effects":{e:"🎆",ar:"مؤثرات خاصة",def:"visual tricks used in films",ex:"The special effects were amazing."},
plot:{e:"🧩",ar:"حبكة",def:"the events of a story",ex:"The plot was full of surprises."},
recommend:{e:"👍",ar:"يرشّح / ينصح بـ",def:"to say that something is good",ex:"I recommend this film to everyone."},
blush:{e:"😊",ar:"يحمرّ وشه",def:"to become red in the face because of embarrassment",ex:"He blushed when everyone laughed."},
companion:{e:"🧑‍🤝‍🧑",ar:"رفيق",def:"a person you spend time with",ex:"My dog is my best companion."}};
const VOCAB=[
{t:"Lesson 1 · An Embarrassing Moment",ar:"لحظة محرجة",keys:["embarrassing","overwhelming","packed"]},
{t:"Lesson 2 · The Power of Socializing",ar:"قوة التواصل الاجتماعي",keys:["socializing","hormone","depression","anxiety","well-being"]},
{t:"Lesson 3–4 · Friendship & Why Hanging Out Matters",ar:"الصداقة وليه الخروج مهم",keys:["strengthen","maintain","superficially","interaction","compromise","destructive"]},
{t:"Lesson 5 · Tell the World What You Think",ar:"قول للعالم رأيك",keys:["invitation","review"]}
];
const READING=[
{id:"s3u6r1",kind:"read",title:"The Worst Speech Ever",ar:"أسوأ خطبة في التاريخ",g:"f",lines:[
["It was the school's graduation day, and the hall was packed with students and parents.","كان يوم حفلة التخرج في المدرسة، والقاعة كانت زحمة جدًا بالطلاب والأهالي."],
["Lina had practised her speech for weeks, and she felt confident.","لينا كانت بتتمرن على خطبتها بقالها أسابيع، وكانت حاسة بثقة."],
["As she walked to the microphone, her shoe caught on a cable, and she fell flat on the stage.","وهي ماشية للميكروفون، جزمتها اتشبكت في سلك، ووقعت على المسرح."],
["The room went silent, and then someone laughed.","القاعة سكتت، وبعدين حد ضحك."],
["Her face turned red; the embarrassment was overwhelming.","وشها احمر؛ الإحراج كان طاغي."],
["Then her best friend, Hana, stood up and started clapping loudly.","وبعدين صاحبتها الأنتيم هنا قامت وقفت وبدأت تسقف بصوت عالي."],
["Soon the whole hall was clapping, and Lina laughed too.","بسرعة القاعة كلها بقت بتسقف، ولينا ضحكت هي كمان."],
["She began her speech with, 'Well, at least you'll remember me!'","بدأت خطبتها بـ: «طب على الأقل هتفتكروني!»"],
["Today she says it was the most embarrassing — and most wonderful — moment of her life.","النهارده بتقول إنها كانت أكتر لحظة محرجة — وأجمل لحظة — في حياتها."]],
qs:[{q:"Where did the story happen?",o:["at a graduation ceremony","in a classroom","at a wedding","at a football match"],a:0},
{q:"Why did Lina fall?",o:["Her shoe caught on a cable.","She was pushed.","She felt ill.","The stage broke."],a:0},
{q:"'Packed' means ____ .",o:["crowded","empty","quiet","dark"],a:0},
{q:"How did Hana help her friend?",o:["She started clapping loudly.","She laughed.","She left the hall.","She gave the speech."],a:0},
{q:"How did Lina turn the moment around?",o:["She made a joke.","She cried.","She ran away.","She blamed the cable."],a:0},
{q:"The story's message is that ____ .",o:["true friends support us in difficult moments","speeches are dangerous","we shouldn't wear shoes","laughing at people is funny"],a:0}],
open:[{q:"How did Hana show true friendship? What does this teach us?",a:"She stood up and clapped to support Lina when others laughed, turning embarrassment into encouragement. It teaches us that real friends support us and help us feel confident when we feel weak."},
{q:"How would you have reacted if you were Lina?",a:"I would probably have felt embarrassed too, but I would try to laugh and continue, as Lina did, because showing confidence makes people respect you."}]},
{id:"s3u6r2",kind:"listen",title:"The Science of Friendship",ar:"علم الصداقة",g:"m",lines:[
["Welcome to our podcast. Today's question: is socializing good for your health?","أهلًا بيكم في البودكاست. سؤال النهارده: هل الخروج مع الناس مفيد لصحتك؟"],
["Scientists say that spending time with friends releases hormones that reduce stress.","العلماء بيقولوا إن قضاء وقت مع الصحاب بيطلّع هرمونات بتقلل التوتر."],
["People with strong friendships are less likely to suffer from anxiety and depression.","الناس اللي عندهم صداقات قوية أقل عرضة للقلق والاكتئاب."],
["However, chatting online is not always enough; face-to-face interaction matters most.","لكن الدردشة أونلاين مش دايمًا كفاية؛ التفاعل وش لوش هو الأهم."],
["So put your phone down this weekend and invite a friend for a walk!","فسيب موبايلك الويك إند ده واعزم صاحبك على تمشية!"]],
qs:[{q:"What is the podcast about?",o:["whether socializing is good for health","a new phone","a football match","school exams"],a:0},
{q:"What happens when we spend time with friends?",o:["Hormones that reduce stress are released.","We get tired.","Our marks drop.","We sleep less."],a:0},
{q:"People with strong friendships are less likely to suffer from ____ .",o:["anxiety and depression","colds","headaches","hunger"],a:0},
{q:"What matters most, according to the speaker?",o:["face-to-face interaction","online chatting","texting","social media likes"],a:0},
{q:"What does the speaker advise?",o:["invite a friend for a walk","stay at home","buy a new phone","study all weekend"],a:0}]},
{id:"s3u6r3",kind:"listen",title:"The Interview",ar:"المقابلة",g:"f",lines:[
["Yesterday a journalist interviewed our school's best volunteer, Omar.","امبارح صحفية عملت مقابلة مع أحسن متطوع في مدرستنا، عمر."],
["She asked him how long he had been volunteering.","سألته بقاله قد إيه بيتطوع."],
["Then she asked him whether he found it difficult to balance study and volunteering.","وبعدين سألته هل بيلاقي صعوبة يوازن بين المذاكرة والتطوع."],
["She also wanted to know what he enjoyed most about working with others.","وكمان كانت عاوزة تعرف إيه أكتر حاجة بيستمتع بيها في الشغل مع الناس."],
["Omar answered that friendship and teamwork made every effort worthwhile.","عمر جاوب إن الصداقة والعمل الجماعي بيخلوا أي مجهود يستاهل."]],
qs:[{q:"Who did the journalist interview?",o:["Omar, the best volunteer","the head teacher","a famous actor","a doctor"],a:0},
{q:"'She asked him how long he had been volunteering' is a ____ .",o:["reported question","direct question","command","conditional"],a:0},
{q:"Which reported question is a yes/no question?",o:["whether he found it difficult","how long he had been volunteering","what he enjoyed most","where he lived"],a:0},
{q:"What did Omar say made his effort worthwhile?",o:["friendship and teamwork","money","fame","grades"],a:0},
{q:"In reported questions, the word order is ____ .",o:["like a statement (subject + verb)","like a question (verb + subject)","random","verb first"],a:0}]},
{id:"s3u6r4",kind:"read",title:"Review: The Last Lighthouse",ar:"تقييم: آخر فنار",g:"m",lines:[
["Last Friday, my friends and I went to see 'The Last Lighthouse', and the cinema was packed.","الجمعة اللي فاتت، أنا وصحابي رحنا نشوف فيلم «آخر فنار»، والسينما كانت زحمة جدًا."],
["The film tells the story of two teenage friends who try to save an old lighthouse from being destroyed.","الفيلم بيحكي قصة صاحبين مراهقين بيحاولوا ينقذوا فنار قديم من الهدم."],
["The acting is excellent, especially the young actress who plays Nour; her performance is natural and moving.","التمثيل ممتاز، خصوصًا الممثلة الصغيرة اللي بتلعب دور نور؛ أداؤها طبيعي ومؤثر."],
["The special effects in the storm scene are breathtaking.","المؤثرات الخاصة في مشهد العاصفة مذهلة."],
["However, the middle part is a little slow, and some scenes could have been shorter.","لكن الجزء اللي في النص بطيء شوية، وفيه مشاهد كان ممكن تبقى أقصر."],
["Overall, it is a warm, funny film about friendship, compromise and courage.","بشكل عام، هو فيلم دافي ومضحك عن الصداقة والحل الوسط والشجاعة."],
["I would rate it four out of five stars and recommend it to teenagers and families.","هديله أربع نجوم من خمسة، وبرشحه للمراهقين والعائلات."]],
qs:[{q:"What is the film about?",o:["two friends trying to save a lighthouse","a football team","a robot","a trip to space"],a:0},
{q:"What does the writer praise most?",o:["the acting and special effects","the music only","the cinema seats","the ticket price"],a:0},
{q:"What is the film's weakness?",o:["The middle part is a little slow.","The acting is bad.","It's too short.","The effects are poor."],a:0},
{q:"How many stars does the writer give?",o:["four out of five","five out of five","two out of five","three out of five"],a:0},
{q:"Who is the film recommended to?",o:["teenagers and families","young children only","adults only","nobody"],a:0},
{q:"Which feature of a review appears in the last sentence?",o:["a rating and recommendation","a summary of the ending","a list of actors","a question"],a:0}],
open:[{q:"List the four main parts of a film review, using examples from the text.",a:"1) Introduction: when and where you saw it. 2) Summary of the plot without the ending (two friends saving a lighthouse). 3) Evaluation: strengths (acting, special effects) and weaknesses (slow middle). 4) Rating and recommendation (4/5, for teenagers and families)."},
{q:"Why doesn't the writer tell the ending of the film?",a:"So as not to spoil it for readers who haven't seen it yet; a review should encourage or advise, not reveal everything."}]}
];
const GRAMMAR=[
{id:"s3u6g1",title:"Reported Wh- Questions",ar:"نقل الأسئلة بأدوات الاستفهام",video:"u6g1",blocks:[
{type:"intro",en:"When we report a question, it becomes like a *statement*: no question mark, no *do/does/did*, and the subject comes *before* the verb. Tenses move back as in reported statements.",ar:"لما ننقل سؤال بيتحول لجملة خبرية: من غير علامة استفهام، ومن غير do/does/did، والفاعل قبل الفعل. والأزمنة بترجع خطوة."},
{type:"table",title:"Direct → Reported",head:["Direct","Reported","Note"],rows:[["'Where do you live?'","He asked me where I lived.","no 'did'"],["'What are you doing?'","She asked what I was doing.","subject + verb"],["'How long have you volunteered?'","She asked how long he had volunteered.","past perfect"],["'Why did you leave?'","He asked why I had left.","no question mark"]],neg:-1},
{type:"uses",title:"Reporting verbs · أفعال النقل",ar:"",items:[["❓","ask (+ object)","She asked me where…","سأل"],["🤔","wonder","I wondered why…","تساءل"],["🧐","want to know","He wanted to know what…","كان عاوز يعرف"],["🙋","inquire (formal)","They inquired when…","استفسر"]]},
{type:"tip",en:"No question word order: *He asked me where did I live* ✘ → *He asked me where I lived* ✔.",ar:"ترتيب الجملة الخبرية مش ترتيب السؤال."},
{type:"list",title:"Common mistakes · أخطاء شائعة",items:["✘ She asked what was I doing → ✔ what I was doing","✘ He asked me where I lived? → ✔ no question mark","✘ He said me why… → ✔ He asked me why…"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"'Where do you live?' → He asked me where ____ .",o:["I lived","did I live","do I live","I live?"],a:0},
{q:"'What are you watching?' → She asked me what ____ .",o:["I was watching","was I watching","am I watching","I am watching?"],a:0},
{q:"'Why did you leave early?' → He asked why I ____ early.",o:["had left","did leave","left?","have left"],a:0},
{q:"'How long have you been volunteering?' → She asked how long he ____ .",o:["had been volunteering","has been volunteering","was volunteer","had volunteering"],a:0},
{q:"She wanted to know what he ____ most.",o:["enjoyed","did enjoy","does enjoy","enjoys?"],a:0}]},
{type:"fill",title:"Report these questions",ar:"انقل الأسئلة",items:[
{q:"'When will the film start?' → She asked when the film ____ .",a:"would start"},
{q:"'Who is your best friend?' → He asked me who my best friend ____ .",a:"was"},
{q:"'What did you think of the café?' → They asked me what I ____ of the café.",a:"had thought"}]}]},
{id:"s3u6g2",title:"Reported Yes/No Questions",ar:"نقل أسئلة yes / no",video:"u6g2",blocks:[
{type:"intro",en:"For *yes/no* questions, we use *if* or *whether* after the reporting verb.",ar:"في أسئلة yes/no بنستخدم if أو whether."},
{type:"table",title:"Direct → Reported",head:["Direct","Reported"],rows:[["'Are you coming to the party?'","She asked if I was coming to the party."],["'Do you like the film?'","He asked whether I liked the film."],["'Have you met Hana?'","She asked if I had met Hana."],["'Can you help me?'","He asked if I could help him."]],neg:-1},
{type:"uses",title:"Invitations & requests · الدعوات والطلبات",ar:"",items:[["💌","invite sb to","She invited me to her party.","دعا"],["✅","accept","I accepted the invitation.","قبل"],["🙅","refuse / decline","He declined politely.","رفض"],["🙏","ask sb to","She asked me to come early.","طلب"]]},
{type:"tip",en:"*whether* is more formal than *if*, and we use *whether … or not*: *He asked whether or not I was free.*",ar:"whether أرسمي من if."},
{type:"list",title:"Common mistakes · أخطاء شائعة",items:["✘ She asked me do I like… → ✔ if I liked","✘ He asked if was I free → ✔ if I was free","✘ She asked that if… → ✔ She asked if…"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"'Are you free on Friday?' → She asked me ____ free on Friday.",o:["if I was","was I","if was I","that I am"],a:0},
{q:"'Do you enjoy socializing?' → He asked whether I ____ socializing.",o:["enjoyed","did enjoy","do enjoy","enjoying"],a:0},
{q:"'Have you seen the film?' → She asked if I ____ the film.",o:["had seen","have seen","saw","see"],a:0},
{q:"'Can you come?' → He asked if I ____ come.",o:["could","can","will","may can"],a:0},
{q:"She ____ me to her birthday party.",o:["invited","asked if","told whether","said"],a:0}]},
{type:"fill",title:"Report these questions",ar:"انقل الأسئلة",items:[
{q:"'Will you join us?' → They asked if I ____ them.",a:"would join"},
{q:"'Is the café expensive?' → I asked whether the café ____ expensive.",a:"was"},
{q:"'Did you like the review?' → She asked if I ____ the review.",a:"had liked"}]}]}
];
const VSTUDY={fam:[["embarrass","embarrassing (adj) · embarrassed (adj) · embarrassment (n)"],["social","socialize (v) · sociable (adj) · society (n)"],["strong","strengthen (v) · strength (n)"],["maintain","maintenance (n)"],["depress","depression (n) · depressed (adj) · depressing (adj)"],["anxious","anxiety (n) · anxiously (adv)"],["interact","interaction (n) · interactive (adj)"],["destroy","destructive (adj) · destruction (n)"],["invite","invitation (n)"],["overwhelm","overwhelming (adj) · overwhelmed (adj)"]],
preps:[["💌","invite sb to","She invited us to dinner."],["🤝","get along with","I get along with my classmates."],["🕊️","forgive sb for","He forgave me for forgetting."],["🗨️","spend time with","Spend time with real friends."],["😳","be embarrassed about","She was embarrassed about her mistake."],["⭐","recommend sth to sb","I recommend this film to you."]],
confuse:[["embarrassed / embarrassing","embarrassed = الشخص · embarrassing = الموقف"],["say / ask","said that … · asked if / what …"],["if / whether","whether أرسمي ومع or not"],["sociable / social","sociable = اجتماعي (شخص) · social = اجتماعي (متعلق بالمجتمع)"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"It was an ____ moment for everyone. (embarrass)",o:["embarrassing","embarrassed","embarrassment","embarrass"],a:0},
{q:"Good friendships ____ our mental health. (strong)",o:["strengthen","strength","strong","strongly"],a:0},
{q:"He is very ____ ; he loves meeting people. (social)",o:["sociable","society","socially","socialize"],a:0},
{q:"I really get along ____ my cousins.",o:["with","to","for","at"],a:0},
{q:"She invited me ____ her graduation party.",o:["to","for","at","on"],a:0},
{q:"Gossip can be very ____ . (destroy)",o:["destructive","destruction","destroy","destroyed"],a:0}]}]};
const WRITING={
narrative:{title:"An Online Review",ar:"تقييم أونلاين (فيلم / كافيه / كتاب)",type:"Review · 120–150 words",plan:[["🎬","Introduction","What, where, when, with whom","بداية"],["🧩","Summary","Short summary (no spoilers!)","ملخص من غير حرق"],["⚖️","Evaluation","Strengths and weaknesses","المميزات والعيوب"],["⭐","Rating & recommendation","Stars + who should go","التقييم والترشيح"]],
model:"Last weekend, my friends and I tried 'The Book Café', a new place in Heliopolis where you can read and relax with friends. The café is decorated like an old library, with wooden shelves full of English and Arabic books that customers can borrow.\nThe best thing about it is the atmosphere. The music is soft, the lighting is warm, and the staff are friendly and helpful. The fresh mango juice is delicious, and prices are reasonable for students.\nHowever, it gets packed on Friday evenings, so we had to wait twenty minutes for a table. The Wi-Fi was also quite slow.\nOverall, it's a perfect place to chat, study or enjoy a good book with friends. I'd give it four out of five stars and recommend visiting on a weekday afternoon."},
essay:{title:"Why Hanging Out with Friends Matters",ar:"ليه الخروج مع الصحاب مهم",type:"Opinion paragraph · 6–8 lines",plan:[["🎯","Opinion","Your view","رأيك"],["🧠","Health","Mental benefits","الصحة النفسية"],["🤝","Skills","Social skills","المهارات"],["⚖️","Balance","Real vs online","التوازن"]],
model:"In my opinion, spending time with friends is essential for teenagers' well-being. Socializing releases hormones that reduce stress, and people with close friendships are less likely to suffer from anxiety. Hanging out also teaches us how to listen, compromise and solve problems together. Although online chatting is convenient, it often connects us only superficially. Face-to-face interaction builds deeper trust. Therefore, we should balance study and screens with real time spent laughing with friends."},
english:{title:"Report an Interview",ar:"انقل مقابلة بالكلام المنقول",type:"Paragraph · 6–8 lines",plan:[["🎤","Situation","Who interviewed whom","مين مع مين"],["❓","Wh- questions","Report with what/how/why","الأسئلة"],["✅","Yes/No questions","Report with if/whether","أسئلة نعم/لا"],["💬","Answers","Report the answers","الإجابات"]],
model:"Last week, our school magazine interviewed the new art teacher, Ms. Salma. First, I asked her where she had studied, and she told me that she had graduated from the Faculty of Fine Arts. Then I asked her why she had chosen teaching. She said that she loved helping young people express themselves. My friend asked whether she had any hobbies, and she answered that she enjoyed painting the Nile at sunset. Finally, we asked if she would start an art club, and she promised that she would."},
orderParas:["Last weekend, my friends and I tried 'The Book Café', a new place in Heliopolis.","The best thing about it is the warm, friendly atmosphere.","However, it gets packed on Friday evenings, and the Wi-Fi is slow.","Overall, I'd give it four stars and recommend visiting on a weekday afternoon."],
theory:[{q:"A review should NOT ____ .",o:["reveal the ending of a film","include a rating","mention strengths","make a recommendation"],a:0},
{q:"Which sentence is an evaluation?",o:["The acting is natural and moving.","The film is 2 hours long.","I went on Friday.","It is in Arabic."],a:0},
{q:"Which is the best final sentence for a review?",o:["I'd give it four stars and recommend it to families.","The cinema had chairs.","Once upon a time…","In 1990, films were different."],a:0},
{q:"In a reported question, we use ____ word order.",o:["statement (subject + verb)","question (verb + subject)","random","verb at the end"],a:0},
{q:"Which word reports a yes/no question?",o:["whether","what","why","how"],a:0}]};
const GAMES={pairs:[["😳","embarrassing"],["🗨️","socializing"],["😰","anxiety"],["⚖️","compromise"],["💌","invitation"],["⭐","review"]],
spell:[["😳","embarrassing"],["🗨️","socializing"],["🧪","hormone"],["💪","strengthen"],["🔧","maintain"],["😰","anxiety"],["🤝","interaction"],["⚖️","compromise"],["💥","destructive"],["💌","invitation"],["⭐","review"],["👥","packed"],["🕊️","forgive"]],
speed:[["He asked me where I lived.",true],["He asked me where did I live.",false],["She asked if I was free.",true],["She asked if was I free.",false],["They asked what I was doing.",true],["They asked what was I doing?",false],["He asked whether I liked it.",true],["He asked me do I like it.",false],["She invited me to her party.",true],["She invited me for to her party.",false],["I'm embarrassed about it.",true],["It was an embarrassed moment.",false]]};
const TEST={title:"Unit 6 Test",minutes:50,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"Falling on stage was really ____ .",o:["embarrassing","embarrassed","packed","sociable"],a:0},
{q:"The cinema was ____ ; there were no empty seats.",o:["packed","superficial","destructive","overwhelming"],a:0},
{q:"Spending time with friends can reduce ____ .",o:["anxiety","interaction","invitation","compromise"],a:0},
{q:"Good friends find a ____ when they disagree.",o:["compromise","hormone","review","depression"],a:0},
{q:"Online friends sometimes know us only ____ .",o:["superficially","deeply","completely","closely"],a:0},
{q:"Gossip can be ____ to friendships.",o:["destructive","constructive","packed","sociable"],a:0},
{q:"'Where do you live?' → He asked me where ____ .",o:["I lived","did I live","do I live","I live?"],a:0},
{q:"'Are you coming?' → She asked ____ I was coming.",o:["if","that","what","did"],a:0},
{q:"'Have you seen the film?' → He asked whether I ____ the film.",o:["had seen","have seen","saw","did see"],a:0},
{q:"She wanted to know why I ____ the party early.",o:["had left","did leave","left?","have left"],a:0}]},
{id:"s2",icon:"🔤",title:"Word formation",ar:"كوّن الكلمة الصح",qs:[
{q:"She felt ____ when everyone laughed. (embarrass)",o:["embarrassed","embarrassing","embarrassment","embarrass"],a:0},
{q:"Teamwork can ____ friendships. (strong)",o:["strengthen","strength","strongly","strong"],a:0},
{q:"Thank you for the kind ____ . (invite)",o:["invitation","invite","invited","inviting"],a:0}]},
{id:"s3",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["A recent study of secondary school students found that those who spent at least three hours a week with friends face to face reported higher levels of happiness than those who mostly chatted online. Researchers asked the students how often they met their friends, whether they felt lonely and what activities they enjoyed together. Students who played sports, studied in groups or simply went for walks with friends said they felt less anxious before exams. However, the researchers warned that friendships also need effort: listening, forgiving and making compromises. 'Friendship is like a plant,' one researcher said. 'If you don't water it, it dies.'"],qs:[
{q:"Who reported higher happiness?",o:["students who met friends face to face","students who chatted online","students who studied alone","students who slept more"],a:0},
{q:"Which question did researchers ask?",o:["whether they felt lonely","what their marks were","where they lived","how much money they had"],a:0},
{q:"Which activity helped students feel less anxious?",o:["studying in groups","playing video games alone","watching TV","sleeping late"],a:0},
{q:"What does the researcher compare friendship to?",o:["a plant","a building","a book","a phone"],a:0},
{t:"open",q:"What do friendships need, according to the researchers?",a:"Effort: listening, forgiving and making compromises.",m:1}]},
{id:"s4",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct translation: «سألتني إن كنت أستمتع بقضاء الوقت مع أصدقائي.»",o:["She asked me if I enjoyed spending time with my friends.","She asked me did I enjoy my friends.","I asked her about her friends.","She enjoyed spending time with me."],a:0},
{t:"open",q:"Translate into Arabic: 'Face-to-face interaction builds deeper trust than online chatting.'",a:"التفاعل وجهًا لوجه يبني ثقة أعمق من الدردشة عبر الإنترنت.",m:1}]},
{id:"s5",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{t:"open",q:"How did Edmond escape from the Château d'If?",a:"After Abbé Faria died, Edmond put the body in his own bed and hid inside the sack meant for the dead. The guards threw the sack into the sea; Edmond cut it open with a piece of iron and swam to freedom.",m:1}]},
{id:"s6",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write an online review (120–150 words) of a film, book or café you have enjoyed. Include a short summary, strengths, one weakness, a rating and a recommendation.",a:"Model plan: introduction → summary (no spoilers) → strengths → weakness → rating + recommendation.",m:4}]}]};
window.SCHOOL.sec3.units[6]={n:6,title:"Let's Hang Out!",ar:"يلا نخرج!",icon:"🎉",
 intro:"لحظة محرجة، قوة الصداقة، العلاقات الحقيقية، وكتابة التقييمات — مع نقل الأسئلة (wh- و yes/no) وكتابة الـ Review.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
