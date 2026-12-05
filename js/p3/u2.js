/* Skolish · تالتة إعدادي · Term 1 · Unit 2 — original Skolish content */
(function(){
const W={
communication:{e:"💬",pos:"n",ar:"تواصل",def:"sharing ideas, feelings and information with other people",ex:"Good communication makes families stronger.",exAr:"التواصل الكويس بيخلي العيلة أقوى."},
communicate:{e:"🗨️",pos:"v",ar:"يتواصل",def:"to share thoughts, feelings or ideas with someone",ex:"We communicate with our cousins abroad by video call.",exAr:"بنتواصل مع ولاد عمنا اللي برّه بمكالمات فيديو."},
connection:{e:"🔗",pos:"n",ar:"صلة / ارتباط",def:"a link or relationship between people or things",ex:"I feel a strong connection with my grandparents.",exAr:"حاسس بصلة قوية بيني وبين جدي وجدتي."},
siblings:{e:"👫",pos:"n",ar:"إخوات",def:"brothers and sisters",ex:"I have three siblings: two brothers and a sister.",exAr:"عندي تلات إخوات: ولدين وبنت."},
misunderstanding:{e:"❓",pos:"n",ar:"سوء تفاهم",def:"a failure to understand someone correctly",ex:"A short text message caused a big misunderstanding.",exAr:"رسالة قصيرة عملت سوء تفاهم كبير."},
respectful:{e:"🙇",pos:"adj",ar:"محترم / بيحترم غيره",def:"showing care and regard for other people",ex:"Be respectful when your parents are speaking.",exAr:"خليك محترم وانت أهلك بيتكلموا.",ant:"rude"},
supportive:{e:"🫂",pos:"adj",ar:"داعم / مساند",def:"giving help and encouragement",ex:"My older sister is always supportive when I have exams.",exAr:"أختي الكبيرة دايمًا بتساندني وقت الامتحانات."},
bond:{e:"🪢",pos:"n",ar:"رابط / علاقة قوية",def:"a strong connection between people",ex:"Playing football together built a strong bond between the brothers.",exAr:"لعب الكورة مع بعض عمل رابط قوي بين الإخوات."},
resolve:{e:"🧩",pos:"v",ar:"يحل (مشكلة / خلاف)",def:"to find a solution to a problem or an argument",ex:"They resolved the problem by talking calmly.",exAr:"حلّوا المشكلة بإنهم اتكلموا بهدوء.",syn:"solve"},
conflict:{e:"⚡",pos:"n",ar:"خلاف / صراع",def:"a serious disagreement or argument",ex:"Honest talk can stop a small conflict from growing.",exAr:"الكلام بصراحة ممكن يوقف خلاف صغير إنه يكبر."},
distant:{e:"🛰️",pos:"adj",ar:"بعيد / مش قريب (في العلاقة)",def:"not friendly or close in a relationship",ex:"Since he got a phone, he has become distant from his family.",exAr:"من ساعة ما جاب موبايل بقى بعيد عن عيلته.",ant:"close"},
awkward:{e:"😬",pos:"adj",ar:"محرج / غير مريح",def:"making you feel uncomfortable or embarrassed",ex:"There was an awkward silence after the argument.",exAr:"كان فيه سكوت محرج بعد الخناقة."},
distraction:{e:"📵",pos:"n",ar:"إلهاء / حاجة بتشتت",def:"something that stops you from paying attention",ex:"Phones are a big distraction at dinner.",exAr:"الموبايلات بتشتت جدًا على العشا."},
frustrated:{e:"😤",pos:"adj",ar:"محبط / متضايق",def:"feeling annoyed or upset because you can't do or change something",ex:"He felt frustrated when nobody listened to him.",exAr:"حس بإحباط لما محدش سمعه."},
gesture:{e:"👋",pos:"n",ar:"إيماءة / حركة",def:"a movement or action that shows a feeling",ex:"A hug is a simple gesture of love.",exAr:"الحضن حركة بسيطة بتعبّر عن الحب."},
meaningful:{e:"💖",pos:"adj",ar:"له معنى / مؤثر",def:"having a purpose or deep importance",ex:"We had a meaningful conversation about the future.",exAr:"اتكلمنا كلام له معنى عن المستقبل."},
reconnect:{e:"🔄",pos:"v",ar:"يرجع العلاقة / يتواصل تاني",def:"to build a relationship again after being distant",ex:"The family trip helped us reconnect.",exAr:"رحلة العيلة ساعدتنا نرجع قريبين من بعض."},
silence:{e:"🤫",pos:"n",ar:"صمت / سكوت",def:"a complete lack of sound or talk",ex:"The silence in the room made everyone nervous.",exAr:"السكوت اللي في الأوضة خلّى الكل متوتر."},
"face-to-face":{e:"👥",pos:"adj / adv",ar:"وجهًا لوجه",def:"meeting and talking with someone in person",ex:"Serious problems are better solved face-to-face.",exAr:"المشاكل الجد أحسن تتحل وجهًا لوجه."},
calm:{e:"😌",pos:"adj",ar:"هادي",def:"not angry, nervous or excited",ex:"Stay calm and listen before you answer.",exAr:"خليك هادي واسمع قبل ما ترد.",ant:"angry"},
courage:{e:"🦁",pos:"n",ar:"شجاعة",def:"the ability to do something difficult or frightening",ex:"It takes courage to say 'I'm sorry'.",exAr:"عاوزة شجاعة إنك تقول «أنا آسف»."},
determination:{e:"🔥",pos:"n",ar:"عزيمة / إصرار",def:"not giving up until you achieve something",ex:"With determination, she passed the exam.",exAr:"بالإصرار نجحت في الامتحان."}
};
const X={
proposal:{e:"📄",ar:"اقتراح مكتوب",def:"a plan or suggestion for others to consider",ex:"Zeina wrote a proposal for the garden."},
talent:{e:"🎨",ar:"موهبة",def:"a natural ability to do something well",ex:"Noha has a talent for painting."},
deserve:{e:"🎖️",ar:"يستحق",def:"to be worthy of something because of what you did",ex:"You deserve a rest after all that work."},
shared:{e:"🍰",ar:"مشترك",def:"used or owned by more than one person",ex:"The garden became a shared project."},
research:{e:"🔬",ar:"يبحث / بحث",def:"to look for information about something",ex:"She researched school gardens online."},
"text message":{e:"📩",ar:"رسالة نصية",def:"a short written message sent by phone",ex:"He sent me a text message after school."},
argue:{e:"🗯️",ar:"يتخانق / يتجادل",def:"to speak angrily to someone because you disagree",ex:"The twins argue about the remote control."},
forgive:{e:"🕊️",ar:"يسامح",def:"to stop being angry with someone",ex:"She forgave her friend after he apologised."}
};
const VOCAB=[
{t:"Lesson 1 · Stay Connected",ar:"خلّيك على تواصل",keys:["communication","communicate","connection","siblings","misunderstanding","respectful","supportive","bond","resolve"]},
{t:"Lesson 2 · Challenges and Solutions",ar:"تحديات وحلول",keys:["conflict","face-to-face","calm"]},
{t:"Lesson 3 · The Silent Dinner",ar:"العشا الساكت",keys:["distant","awkward","distraction","frustrated","gesture","meaningful","reconnect","silence"]},
{t:"Lesson 4 · Taking Initiative",ar:"المبادرة",keys:["courage","determination"]}
];
const READING=[
{id:"p3u2r1",kind:"read",title:"Talk, Listen, Connect",ar:"اتكلم، اسمع، اتواصل",g:"f",lines:[
["Strong relationships depend on good communication.","العلاقات القوية بتعتمد على التواصل الكويس."],
["Communication is not only words; it also includes your tone of voice, your face and your gestures.","التواصل مش كلام بس؛ ده كمان نبرة صوتك ووشك وحركاتك."],
["Today, many teenagers send dozens of messages a day, but they rarely have a real conversation.","النهارده مراهقين كتير بيبعتوا عشرات الرسايل في اليوم، بس نادرًا لما بيتكلموا كلام بجد."],
["A short text can easily cause a misunderstanding, because the reader can't hear your voice.","رسالة قصيرة ممكن بسهولة تعمل سوء تفاهم، لأن اللي بيقرا مش سامع صوتك."],
["When a conflict happens, the best way to resolve it is a calm, face-to-face talk.","لما يحصل خلاف، أحسن طريقة لحله كلام هادي وجهًا لوجه."],
["Listen carefully, try to understand the other person's point of view and be respectful.","اسمع كويس، وحاول تفهم وجهة نظر الطرف التاني، وخليك محترم."],
["Supportive words build trust and make the bond between people stronger.","الكلام اللي فيه مساندة بيبني الثقة وبيقوّي الرابط بين الناس."],
["In short, the more we listen, the closer we become.","باختصار، كل ما نسمع أكتر، كل ما نقرب أكتر."]],
qs:[{q:"According to the text, communication includes ____ .",o:["words, tone of voice, face and gestures","only words","only text messages","only listening"],a:0},
{q:"Why can a short text cause a misunderstanding?",o:["The reader can't hear your voice.","It is too long.","It is expensive.","It is written in English."],a:0},
{q:"What is the best way to resolve a conflict?",o:["a calm, face-to-face talk","a long text message","staying silent","shouting"],a:0},
{q:"What makes the bond between people stronger?",o:["supportive words","many messages","arguments","silence"],a:0},
{q:"The main idea of the text is that ____ .",o:["good communication builds strong relationships","phones are bad","teenagers don't like their parents","messages are better than talking"],a:0},
{q:"The opposite of 'respectful' is ____ .",o:["rude","kind","calm","supportive"],a:0}],
open:[{q:"Give two pieces of advice from the text for solving a conflict.",a:"Talk calmly face-to-face, listen carefully, try to understand the other person's point of view and be respectful."},
{q:"Why do you think teenagers rarely have real conversations today?",a:"Because they spend a lot of time sending messages on their phones instead of talking face-to-face."}]},
{id:"p3u2r2",kind:"listen",title:"Mariam's Podcast: Text or Talk?",ar:"بودكاست مريم: رسالة ولا كلام؟",g:"f",lines:[
["Hi everyone, I'm Mariam, and today's topic is texting versus talking.","أهلًا بيكم، أنا مريم، وموضوع النهارده الرسايل ولا الكلام."],
["Last month, my best friend and I had a misunderstanding because of a short message.","الشهر اللي فات، أنا وصاحبتي الأنتيم حصل بينا سوء تفاهم بسبب رسالة قصيرة."],
["I wrote 'OK.' and she thought I was angry with her.","كتبت «OK.» وهي افتكرت إني زعلانة منها."],
["If we had talked face-to-face, we wouldn't have stopped speaking for a week!","لو كنا اتكلمنا وجهًا لوجه، ماكناش هنبطّل كلام أسبوع!"],
["Now, when I have a serious problem, I always call or meet my friends.","دلوقتي، لما يبقى عندي مشكلة جد، دايمًا بكلّم صحابي أو بقابلهم."],
["With my parents, the best talks happen in the car or while we are cooking together.","مع أهلي، أحسن كلام بيحصل في العربية أو واحنا بنطبخ مع بعض."],
["My advice: listen more than you speak, be honest and stay calm.","نصيحتي: اسمع أكتر ما تتكلم، خليك صادق وخليك هادي."]],
qs:[{q:"What caused the misunderstanding with Mariam's friend?",o:["a short message","a phone call","a party","a school project"],a:0},
{q:"How long did they stop speaking?",o:["for a week","for a day","for a month","for a year"],a:0},
{q:"What does Mariam do now when she has a serious problem?",o:["She calls or meets her friends.","She sends a long text.","She says nothing.","She posts online."],a:0},
{q:"When does Mariam have the best talks with her parents?",o:["in the car or while cooking","at night on the phone","during exams","at school"],a:0},
{q:"Which is NOT part of Mariam's advice?",o:["Speak more than you listen.","Be honest.","Stay calm.","Listen more."],a:0}]},
{id:"p3u2r3",kind:"listen",title:"The Lost Phone",ar:"الموبايل الضايع",g:"m",lines:[
["Last Friday, Adham's younger brother, Ziad, borrowed his phone without asking.","الجمعة اللي فاتت، زياد أخو أدهم الصغير خد موبايله من غير ما يستأذن."],
["Ziad left it on the bus, and it was lost.","زياد نسيه في الأتوبيس، وضاع."],
["Adham was very frustrated and shouted at his brother.","أدهم كان متضايق جدًا وزعّق لأخوه."],
["For two days, the two siblings didn't say a word to each other.","يومين، الأخين ماقالوش لبعض ولا كلمة."],
["Then their father sat with them and asked each one to explain his feelings calmly.","بعدين أبوهم قعد معاهم وطلب من كل واحد يشرح مشاعره بهدوء."],
["Ziad apologised and offered to pay for a new phone from his pocket money.","زياد اعتذر وعرض يدفع تمن موبايل جديد من مصروفه."],
["Adham said, 'If I hadn't shouted, we would have solved this much faster.'","أدهم قال: «لو ماكنتش زعّقت، كنا حلّينا ده أسرع بكتير.»"]],
qs:[{q:"What did Ziad do?",o:["He borrowed Adham's phone without asking.","He broke Adham's laptop.","He lost his school bag.","He missed the bus."],a:0},
{q:"Where was the phone lost?",o:["on the bus","at school","at home","in the park"],a:0},
{q:"How did Adham react at first?",o:["He shouted at his brother.","He laughed.","He forgave him at once.","He called the police."],a:0},
{q:"Who helped the brothers solve the problem?",o:["their father","their teacher","a friend","their grandmother"],a:0},
{q:"What did Adham learn?",o:["Shouting made the problem take longer.","Phones are not important.","Brothers never argue.","Money solves everything."],a:0}]},
{id:"p3u2r4",kind:"read",title:"Tea on the Balcony",ar:"شاي في البلكونة",g:"m",lines:[
["Every evening, Salma's family used to drink tea together on the balcony.","كل يوم بالليل، عيلة سلمى كانت بتشرب الشاي مع بعض في البلكونة."],
["But this year everyone seemed busy: her father worked late, her brother played online games, and Salma studied for her exams.","بس السنة دي الكل بقى مشغول: أبوها بيرجع متأخر، وأخوها بيلعب أونلاين، وسلمى بتذاكر لامتحاناتها."],
["The family had become distant, and dinners were full of awkward silence.","العيلة بقت بعيدة عن بعض، والعشا بقى مليان سكوت محرج."],
["One evening, Salma made tea, carried the tray to the balcony and waited.","في يوم، سلمى عملت شاي، وشالت الصينية للبلكونة، واستنت."],
["Her mother joined her first, then her father put down his laptop.","مامتها جت الأول، وبعدين أبوها ساب اللابتوب."],
["Even her brother switched off his game when he heard them laughing.","حتى أخوها قفل اللعبة لما سمعهم بيضحكوا."],
["Nobody made a speech; that small gesture was enough to help them reconnect.","محدش قال خطبة؛ الحركة الصغيرة دي كانت كفاية علشان يرجعوا قريبين."],
["Since that night, the family has kept one tech-free hour every evening.","من الليلة دي، العيلة بقت عاملة ساعة من غير أجهزة كل يوم بالليل."]],
qs:[{q:"What did Salma's family use to do every evening?",o:["drink tea on the balcony","watch TV","play football","go shopping"],a:0},
{q:"Why had the family become distant?",o:["Everyone was busy.","They had moved house.","They had argued about money.","The balcony was closed."],a:0},
{q:"What was the first thing Salma did?",o:["She made tea and waited on the balcony.","She shouted at her brother.","She wrote a letter.","She switched off the internet."],a:0},
{q:"Who joined Salma first?",o:["her mother","her father","her brother","her friend"],a:0},
{q:"The word 'gesture' in the text means ____ .",o:["an action that shows a feeling","a speech","a game","a cup of tea"],a:0},
{q:"What has the family done since that night?",o:["kept a tech-free hour every evening","sold their laptops","stopped drinking tea","moved to a new flat"],a:0}],
open:[{q:"How did Salma help her family reconnect?",a:"She made tea, took it to the balcony and waited; this small gesture brought her family together again without any speech."},
{q:"What lesson does the story teach about communication?",a:"Small, simple actions and spending time together without distractions can rebuild family bonds."}]}
];
const GRAMMAR=[
{id:"p3u2g1",title:"The Third Conditional",ar:"الحالة الثالثة من جمل الشرط",video:"u2g1",blocks:[
{type:"intro",en:"We use the third conditional to imagine a *different past*: something that did NOT happen and its imaginary result. It often shows *regret*, *missed chances* or *excuses*.",ar:"الحالة التالتة بنتخيل بيها ماضي مختلف: حاجة ماحصلتش ونتيجتها اللي كانت هتحصل. بتعبّر عن الندم أو الفرصة اللي ضاعت أو الأعذار."},
{type:"table",title:"Form · التكوين",head:["If clause","Main clause"],rows:[["If + had + p.p.","would have + p.p."],["If I had studied,","I would have passed."],["If he hadn't been late,","he wouldn't have missed the bus."],["If we had left earlier,","we could / might have caught the train."]],neg:2},
{type:"uses",title:"Uses · الاستخدامات",ar:"",items:[["😔","Regret","If I had listened to my mum, I wouldn't have got lost.","ندم"],["🚌","Missed chance","If we had arrived on time, we would have seen the show.","فرصة ضاعت"],["🙋","Excuse","If he had told me, I would have helped.","عذر"],["🔁","Order","I would have helped if he had told me.","ممكن نبدأ بالنتيجة من غير فصلة"]]},
{type:"tip",en:"Never put *would* in the if-clause: *If I would have known* ✘ → *If I had known* ✔. The real situation is the opposite: *If I had known (but I didn't know).*",ar:"ممنوع would بعد if. والمعنى الحقيقي عكس الجملة: If I had studied = أنا ماذاكرتش."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["If she ______ (know) about the test, she would have studied. → had known","If he had driven carefully, he ______ the accident. → would have avoided","Correct: If I have studied hard, I'd have passed. → had studied","He didn't study, so he failed. → If he had studied, he wouldn't have failed."]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"If he had driven carefully, he ____ the accident.",o:["would have avoided","would avoid","had avoided","will avoid"],a:0},
{q:"If we had gone to the museum, we ____ the new exhibition.",o:["would have seen","would see","saw","see"],a:0},
{q:"If she ____ the instructions, she wouldn't have done it wrong.",o:["had read","has read","reads","would read"],a:0},
{q:"If I ____ more time, I would have finished earlier.",o:["had had","have","will have","would have"],a:0},
{q:"If he ____ his limits, he wouldn't have got injured.",o:["had known","knew","knows","has known"],a:0},
{q:"They would have won if they ____ more.",o:["had practised","practised","have practised","would practise"],a:0},
{q:"If you had asked me, I ____ you.",o:["would have helped","would help","helped","had helped"],a:0},
{q:"'If I had brought my umbrella, I wouldn't have got wet.' This means ____ .",o:["I didn't bring it and I got wet.","I brought it and I didn't get wet.","I will bring it tomorrow.","I always bring it."],a:0}]},
{type:"fill",title:"Correct form / correct the mistake",ar:"صحّح الفعل أو الغلط",items:[
{q:"If I had brought my umbrella, I ____ (not get) wet.",a:"wouldn't have got|would not have got|wouldn't have gotten|would not have gotten"},
{q:"If Ahmed ____ (study) more, he would have passed.",a:"had studied|'d studied"},
{q:"If she had left early, she would have ____ (catch) the train.",a:"caught"},
{q:"If we had brought the map, we ____ have got lost.",a:"wouldn't|would not"}]}]},
{id:"p3u2g2",title:"Third Conditional: Real Life & Rewriting",ar:"الحالة الثالثة: إعادة الصياغة",video:"u2g2",blocks:[
{type:"intro",en:"In exams you often rewrite a true past situation as a third conditional. Remember: the *meaning is reversed* — positive becomes negative and negative becomes positive.",ar:"في الامتحان بيطلب منك تحوّل موقف حقيقي في الماضي للحالة التالتة. افتكر: المعنى بيتعكس — المثبت يبقى منفي والمنفي يبقى مثبت."},
{type:"table",title:"Rewriting · إعادة الكتابة",head:["Fact (past)","Third conditional"],rows:[["I didn't study, so I failed.","If I had studied, I wouldn't have failed."],["He was ill, so he missed the trip.","If he hadn't been ill, he wouldn't have missed the trip."],["They forgot the map and got lost.","If they hadn't forgotten the map, they wouldn't have got lost."],["She practised a lot and won.","If she hadn't practised a lot, she wouldn't have won."]],neg:-1},
{type:"uses",title:"Other forms · صيغ تانية",ar:"",items:[["🤔","could have + p.p.","If I had trained, I could have joined the team.","كان ممكن (قدرة)"],["🎲","might have + p.p.","If we had asked, they might have agreed.","يمكن كان (احتمال)"],["🔀","Without if","Had I known, I would have come.","Had في الأول بدل If"],["💬","In conversation","If we had talked, we wouldn't have argued.","في الحوارات"]]},
{type:"tip",en:"*because / so* in the fact sentence disappear in the conditional. Don't write *If because …*.",ar:"because و so بيختفوا لما تحوّل للشرط."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Rewrite: We didn't leave early, so we missed the bus. → If we had left early, we wouldn't have missed the bus.","Complete: If she had listened to her parents, she ______ . → wouldn't have made that mistake","Had he told me, I ______ (help) him. → would have helped"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"I didn't study, so I failed. → If I had studied, I ____ .",o:["wouldn't have failed","would have failed","didn't fail","won't fail"],a:0},
{q:"He was late, so he missed the bus. → If he ____ late, he wouldn't have missed the bus.",o:["hadn't been","had been","wasn't","isn't"],a:0},
{q:"____ I known, I would have come.",o:["Had","If","Have","Would"],a:0},
{q:"If we had trained harder, we ____ the cup. (ability)",o:["could have won","can win","could win","had won"],a:0},
{q:"If Naglaa and Mona had communicated better, they ____ .",o:["wouldn't have argued","won't argue","didn't argue","don't argue"],a:0},
{q:"She took a map, so she didn't get lost. → If she hadn't taken a map, she ____ lost.",o:["would have got","wouldn't have got","will get","got"],a:0}]},
{type:"fill",title:"Complete",ar:"كمّل",items:[
{q:"I woke up late, so I missed the bus. → If I hadn't woken up late, I ____ (not miss) the bus.",a:"wouldn't have missed|would not have missed"},
{q:"If they had saved money, they ____ (buy) a new car.",a:"would have bought|could have bought|might have bought"},
{q:"Had she asked for help, we ____ (help) her.",a:"would have helped"}]}]}
];
const VSTUDY={fam:[["communicate","communication (n) · communicative (adj)"],["connect","connection (n) · reconnect (v)"],["understand","misunderstand (v) · misunderstanding (n)"],["respect","respectful (adj) · disrespectful (adj)"],["support","supportive (adj) · supporter (n)"],["solve","solution (n) · resolve (v)"],["distance","distant (adj)"],["distract","distraction (n) · distracted (adj)"],["frustrate","frustrated (adj) · frustration (n)"],["meaning","meaningful (adj) · meaningless (adj)"],["silent","silence (n) · silently (adv)"],["determine","determination (n) · determined (adj)"]],
preps:[["🔗","keep in touch with","I keep in touch with my old friends."],["📲","communicate with","We communicate with our cousins by video."],["🛰️","be distant from","He became distant from his family."],["😤","be frustrated with","She was frustrated with the slow internet."],["🙏","apologise for","He apologised for being late."],["👂","listen to","Listen to the other person carefully."]],
confuse:[["respectful / respectable","respectful = بيحترم غيره · respectable = محترم في نظر الناس"],["resolve / solve","الاتنين = يحل · resolve أكتر للخلافات"],["silence / silent","silence اسم · silent صفة"],["If I had … / If I would have …","بعد If دايمًا had + p.p. · would have في جملة النتيجة بس"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"Good ____ is the key to strong relationships. (communicate)",o:["communication","communicate","communicative","communicating"],a:0},
{q:"A short message caused a big ____ . (understand)",o:["misunderstanding","understand","understandable","understood"],a:0},
{q:"Phones are a big ____ during dinner. (distract)",o:["distraction","distract","distracted","distracting"],a:0},
{q:"She was frustrated ____ the slow internet.",o:["with","of","on","in"],a:0},
{q:"He apologised ____ breaking the vase.",o:["for","about","to","of"],a:0},
{q:"Being ____ means giving help and encouragement. (support)",o:["supportive","support","supporter","supported"],a:0}]}]};
const WRITING={
narrative:{title:"Opinion Paragraph: Learning from an Experience",ar:"فقرة رأي: اتعلمت من تجربة",type:"Opinion paragraph · about 110 words",plan:[["🎬","Introduction","What happened? (short)","حصل إيه"],["💭","Feelings","How you felt","حسيت بإيه"],["💡","Lesson learned","Use the third conditional","اتعلمت إيه"],["🏁","Closing","Why the experience is important","ليه مهمة"]],
model:"Last term, I had a misunderstanding with my best friend, Hazem, because of a short text message. I wrote 'Fine.' when he asked to borrow my notes, and he thought I was angry. For a whole week, we didn't speak, and I felt frustrated and lonely. In the end, I called him and we talked face-to-face. If I had explained my feelings clearly, we wouldn't have argued at all. If we had met earlier, we would have resolved the problem in five minutes. This experience has taught me that serious matters need calm, honest talk, not short messages. In my opinion, good communication is the secret of every strong friendship."},
essay:{title:"Paragraph: The Importance of Communication",ar:"فقرة: أهمية التواصل",type:"Paragraph · about 110 words",plan:[["🎯","Topic sentence","Communication is important because…","الفكرة الرئيسية"],["🧱","Reasons","Two or three reasons","أسباب"],["🔍","Example","A short real example","مثال"],["🏁","Ending","Advice or opinion","نصيحة"]],
model:"In my opinion, communication is the most important part of any relationship. Firstly, it helps us understand each other's feelings and points of view, so it prevents misunderstandings. Secondly, it builds trust; when family members are honest and supportive, the bond between them becomes stronger. Thirdly, calm communication helps us resolve conflicts quickly. For example, my sister and I used to argue about the computer every day, but when we sat together and made a timetable, the problem disappeared. If we hadn't talked, we would still be fighting! To sum up, we should put down our phones, listen carefully and speak respectfully. Kind words and active listening make our lives happier and more meaningful."},
english:{title:"Dialogue: Fixing a Misunderstanding",ar:"حوار: حل سوء تفاهم",type:"Dialogue · 8–10 lines",plan:[["👋","Opening","Start the talk politely","ابدأ بأدب"],["❓","The problem","Explain what happened","وضّح المشكلة"],["💬","Feelings","Use friendly phrases (I totally get that)","عبارات ودودة"],["🤝","Solution","Agree on a solution","اتفقوا على حل"]],
model:"Hana: Hi Nour, can we talk about yesterday?\nNour: Sure. Honestly, I was upset when you didn't answer my calls.\nHana: I totally get that. My phone was off because I was at my grandmother's.\nNour: Oh! I thought you were angry with me.\nHana: Not at all! If I had known you were worried, I would have texted you.\nNour: And if I had asked you calmly, I wouldn't have sent that rude message. Sorry.\nHana: That's OK. Let's always talk face-to-face when there's a problem, right?\nNour: Absolutely! Friends again?\nHana: For sure!"},
orderParas:["Last term, I had a misunderstanding with my best friend because of a short message.","For a whole week we didn't speak, and I felt frustrated and lonely.","If I had explained my feelings clearly, we wouldn't have argued at all.","This experience has taught me that serious matters need calm, face-to-face talk."],
theory:[{q:"In a 'learning from experience' paragraph, you should explain ____ .",o:["the lesson you learned","only the date","a recipe","a list of names"],a:0},
{q:"Which sentence expresses regret?",o:["If I had listened, I wouldn't have made that mistake.","I listen every day.","I will listen tomorrow.","Listening is easy."],a:0},
{q:"Which phrase is a friendly way to agree?",o:["Absolutely!","Dear Sir,","In conclusion,","Once upon a time,"],a:0},
{q:"An opinion paragraph usually starts with ____ .",o:["a clear topic sentence","a question for the teacher","the ending","a list of words"],a:0},
{q:"Which linking word introduces an example?",o:["For example,","However,","Because","Finally,"],a:0}]};
const GAMES={pairs:[["💬","communication"],["👫","siblings"],["🪢","bond"],["😬","awkward"],["👋","gesture"],["🤫","silence"]],
spell:[["🗨️","communicate"],["🔗","connection"],["👫","siblings"],["🙇","respectful"],["🫂","supportive"],["🪢","bond"],["🧩","resolve"],["⚡","conflict"],["🛰️","distant"],["😬","awkward"],["📵","distraction"],["😤","frustrated"],["👋","gesture"],["🔄","reconnect"],["🦁","courage"]],
speed:[["If I had studied, I would have passed.",true],["If I would have studied, I had passed.",false],["If she had left early, she would have caught the train.",true],["If she had left early, she would have catch the train.",false],["He wouldn't have got lost if he had taken a map.",true],["He won't have got lost if he had taken a map.",false],["Had I known, I would have helped.",true],["Have I known, I would have helped.",false],["If we had talked, we wouldn't have argued.",true],["If we talked, we wouldn't have argued.",false],["She was frustrated with the noise.",true],["She was frustrated of the noise.",false]]};
const TEST={title:"Unit 2 Test",minutes:45,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"Brothers and sisters are called ____ .",o:["siblings","cousins","neighbours","colleagues"],a:0},
{q:"A strong connection between people is a ____ .",o:["bond","gesture","silence","distraction"],a:0},
{q:"To find a solution to a problem means to ____ it.",o:["resolve","reconnect","communicate","argue"],a:0},
{q:"There was an ____ silence after the argument.",o:["awkward","supportive","meaningful","calm"],a:0},
{q:"Phones at the dinner table are a big ____ .",o:["distraction","connection","courage","bond"],a:0},
{q:"Showing care and regard for others means being ____ .",o:["respectful","frustrated","distant","awkward"],a:0},
{q:"If he had driven carefully, he ____ the accident.",o:["would have avoided","would avoid","had avoided","avoids"],a:0},
{q:"If I ____ more time, I would have finished the project.",o:["had had","have had","would have","will have"],a:0},
{q:"If they had practised more, they ____ the match.",o:["would have won","will win","won","would win"],a:0},
{q:"____ she known about the test, she would have studied harder.",o:["Had","Has","If","Would"],a:0}]},
{id:"s2",icon:"🔤",title:"Correct verb forms",ar:"الصيغة الصحيحة للفعل",qs:[
{q:"If I ____ (do) my homework, the teacher wouldn't have been angry.",o:["had done","have done","did","would do"],a:0},
{q:"If we had brought a map, we ____ (not get) lost.",o:["wouldn't have got","won't get","didn't get","hadn't got"],a:0},
{q:"Good ____ (communicate) creates strong relationships.",o:["communication","communicate","communicative","communicated"],a:0},
{q:"Many teenagers feel ____ (frustrate) when nobody listens to them.",o:["frustrated","frustrate","frustrating","frustration"],a:0}]},
{id:"s3",icon:"💬",title:"Complete the dialogue",ar:"كمّل الحوار",qs:[
{t:"open",q:"Naglaa: I had a misunderstanding with my cousin. — Mona: ________ ?",a:"Oh, that's tough. Did you solve the problem? / What happened?",m:1},
{t:"open",q:"Mona: ________ ? — Naglaa: Because she sent me a short message and I misunderstood it.",a:"Why did you argue? / Why did it happen?",m:1},
{t:"open",q:"Mona: What would you have done differently? — Naglaa: ________ .",a:"If I had called her, we wouldn't have argued.",m:1},
{t:"open",q:"Naglaa: We talked yesterday and everything is fine now. — Mona: ________ !",a:"That's good to hear! / I'm happy for you!",m:1}]},
{id:"s4",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["Hesham and his twin sister, Hala, used to be best friends. However, when they started preparatory school, they joined different classes and made different friends. Soon they hardly spoke at home, and every small thing became a conflict, from the TV remote to the last piece of cake. Their grandmother noticed the problem and asked them to help her plant flowers on the roof every Friday. At first, the twins worked in silence, but slowly they began to laugh and share stories again. After two months, the roof was full of colourful flowers, and the twins were close again. Hala later said, 'If Grandma hadn't asked us to help, we would have stayed distant.'"],qs:[
{q:"Why did the twins become distant?",o:["They joined different classes and made different friends.","They moved to a new house.","Their grandmother was ill.","They changed their school."],a:0},
{q:"What did they argue about?",o:["small things like the TV remote","their exam results","money","football"],a:0},
{q:"What did their grandmother ask them to do?",o:["plant flowers on the roof","clean the kitchen","visit her","stop watching TV"],a:0},
{q:"How did they work at first?",o:["in silence","happily","angrily","quickly"],a:0},
{t:"open",q:"What does Hala's last sentence show?",a:"It shows that their grandmother's idea brought them close again; without it, they would have stayed distant.",m:1}]},
{id:"s5",icon:"🌻",title:"The Story",ar:"القصة",qs:[
{q:"Where did Zeina present her garden idea?",o:["at the student council meeting","in the school library","at home","in the cafeteria"],a:0},
{q:"Which teacher liked Zeina's determination?",o:["Ms. Hoda","Ms. Rania","Mr. Adel","Ms. Hanan"],a:0},
{t:"open",q:"How did Zeina react when some students laughed at her?",a:"She felt hurt, but she ignored the comment and said that it was her school too and everyone deserved a nice place.",m:1}]},
{id:"s6",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write an opinion paragraph of about 110 words about the importance of communication with family and friends. Use the third conditional at least once.",a:"Model plan: Topic sentence (communication is the key) → Reasons (understanding, trust, solving conflicts) → Example + third conditional (If we had talked, we wouldn't have argued) → Closing advice.",m:4}]}]};
window.SCHOOL.prep3.units[2]={n:2,title:"Communication with Family and Friends",ar:"التواصل مع العيلة والصحاب",icon:"💬",
 intro:"إزاي نتواصل صح، نحل الخلافات، ونرجع قريبين من اللي بنحبهم — مع الحالة التالتة من جمل الشرط وفقرة الرأي والحوار.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
