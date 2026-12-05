/* Skolish · تالتة إعدادي · Term 1 · Unit 6 — original Skolish content */
(function(){
const W={
moral:{e:"🦉",pos:"n / adj",ar:"مغزى / أخلاقي",def:"(n) the lesson that a story teaches; (adj) about what is right or wrong",ex:"The moral of the story is: honesty is the best policy.",exAr:"مغزى القصة: الأمانة أحسن سياسة."},
"point of view":{e:"👓",pos:"n",ar:"وجهة نظر",def:"the way a person thinks about something",ex:"Stories show us different points of view.",exAr:"القصص بتورينا وجهات نظر مختلفة."},
empathy:{e:"💞",pos:"n",ar:"التعاطف",def:"the ability to understand and share someone else's feelings",ex:"Reading about refugees gave me more empathy.",exAr:"القراية عن اللاجئين خلتني أحس بيهم أكتر."},
conflict:{e:"⚔️",pos:"n",ar:"صراع / مشكلة القصة",def:"the problem or struggle in a story",ex:"The conflict starts when the fox sees the cheese.",exAr:"الصراع بيبدأ لما التعلب يشوف الجبنة."},
critically:{e:"🔎",pos:"adv",ar:"بشكل نقدي",def:"in a careful way, not just accepting things as they are",ex:"Good readers think critically about the characters' choices.",exAr:"القارئ الشاطر بيفكر بشكل نقدي في اختيارات الشخصيات."},
spark:{e:"✨",pos:"v",ar:"يشعل / يثير",def:"to start or cause something",ex:"The story sparked my interest in history.",exAr:"القصة أثارت اهتمامي بالتاريخ."},
aware:{e:"🧠",pos:"adj",ar:"واعي / مدرك",def:"knowing or noticing something",ex:"Young people should be aware of their responsibilities.",exAr:"الشباب لازم يكونوا واعيين بمسؤولياتهم.",ant:"unaware"},
various:{e:"🎨",pos:"adj",ar:"متنوع / مختلف",def:"many different kinds",ex:"The library has stories from various countries.",exAr:"المكتبة فيها قصص من بلاد مختلفة.",syn:"different"},
respond:{e:"↩️",pos:"v",ar:"يرد / يستجيب",def:"to answer or react to something",ex:"How did the crow respond to the fox?",exAr:"الغراب رد على التعلب إزاي؟"},
debate:{e:"🎤",pos:"n",ar:"مناظرة / نقاش",def:"a formal discussion where people give different opinions",ex:"Ali stayed calm during the class debate.",exAr:"علي فضل هادي في مناظرة الفصل."},
unfair:{e:"🙅",pos:"adj",ar:"ظالم / مش عادل",def:"not right or not equal",ex:"It's unfair to blame him for your mistake.",exAr:"مش عدل تلومه على غلطتك.",ant:"fair"},
stuck:{e:"🪤",pos:"adj",ar:"محبوس / مش عارف يتصرف",def:"unable to move or to continue",ex:"I got stuck on the last question.",exAr:"وقفت عند آخر سؤال ومش عارف أكمّل."},
setting:{e:"🏞️",pos:"n",ar:"مكان وزمان القصة",def:"where and when a story happens",ex:"The setting of the story is a forest long ago.",exAr:"مكان وزمان القصة غابة من زمان."},
characters:{e:"🎭",pos:"n",ar:"شخصيات",def:"the people or animals in a story",ex:"The main characters are a fox and a crow.",exAr:"الشخصيات الرئيسية تعلب وغراب."},
fable:{e:"🦊",pos:"n",ar:"حكاية رمزية (على لسان الحيوانات)",def:"a short story, often with talking animals, that teaches a moral",ex:"'The Fox and the Crow' is a famous fable.",exAr:"«التعلب والغراب» حكاية رمزية مشهورة."},
imagination:{e:"🌈",pos:"n",ar:"خيال",def:"the ability to make pictures or ideas in your mind",ex:"Stories spark our imagination.",exAr:"القصص بتشعل خيالنا."},
ambition:{e:"🏔️",pos:"n",ar:"طموح",def:"a strong wish to achieve something big",ex:"Zeina's ambition was bigger than a garden.",exAr:"طموح زينة كان أكبر من جنينة."},
symbol:{e:"🕊️",pos:"n",ar:"رمز",def:"a sign or thing that represents an idea",ex:"The dove is a symbol of peace.",exAr:"الحمامة رمز للسلام."},
special:{e:"⭐",pos:"adj",ar:"مميز",def:"different and better or more important than usual",ex:"Everyone has something special to offer.",exAr:"كل واحد عنده حاجة مميزة يقدّمها."},
courage:{e:"🦁",pos:"n",ar:"شجاعة",def:"bravery to do something new or frightening",ex:"It takes courage to try something new.",exAr:"عاوزة شجاعة إنك تجرب حاجة جديدة."}
};
const X={
fiction:{e:"🐉",ar:"قصص خيالية",def:"stories about imaginary people and events",ex:"Dragons only exist in fiction."},
"non-fiction":{e:"📰",ar:"قصص واقعية",def:"true stories based on real events and people",ex:"A biography is non-fiction."},
"folk story":{e:"🧓",ar:"حكاية شعبية",def:"a traditional story passed from parents to children",ex:"My grandma told me a folk story about Goha."},
climax:{e:"🎢",ar:"ذروة الأحداث",def:"the most exciting part of a story",ex:"The climax comes when the hero faces the monster."},
greedy:{e:"🤑",ar:"طمّاع",def:"wanting more than you need",ex:"The greedy dog lost his bone."},
shadow:{e:"👤",ar:"ظل / خيال",def:"a dark shape made when something blocks the light",ex:"The dog saw his shadow in the water."},
"once upon a time":{e:"📜",ar:"كان يا ما كان",def:"a phrase used to begin a traditional story",ex:"Once upon a time, there lived a clever fox."},
recommendation:{e:"👍",ar:"ترشيح / نصيحة",def:"a suggestion that something is good",ex:"Can you give me a book recommendation?"}
};
const VOCAB=[
{t:"Lesson 1 · The Power of Stories",ar:"قوة القصص",keys:["moral","point of view","empathy","conflict","critically","spark","aware","various","imagination"]},
{t:"Lesson 2 · The Story That Helped Me",ar:"القصة اللي ساعدتني",keys:["respond","debate","unfair","stuck"]},
{t:"Lesson 3 · Elements of a Story",ar:"عناصر القصة",keys:["setting","characters","fable"]},
{t:"Lesson 4 · Looking Forward",ar:"نبص لقدّام",keys:["ambition","symbol","special","courage"]}
];
const READING=[
{id:"p3u6r1",kind:"read",title:"Why Stories Make Us Wiser",ar:"ليه القصص بتخلينا أحكم",g:"f",lines:[
["When we read a story, we step into the life of another person.","لما بنقرا قصة، بندخل حياة شخص تاني."],
["We feel their fear, share their happiness and face their problems without leaving our chairs.","بنحس بخوفهم، ونشاركهم فرحتهم، ونواجه مشاكلهم من غير ما نقوم من على كراسينا."],
["Stories show us various cultures and different points of view.","القصص بتورينا ثقافات متنوعة ووجهات نظر مختلفة."],
["As a result, we develop empathy and understand that a problem can have more than one solution.","ونتيجة لكده، بنكتسب التعاطف ونفهم إن المشكلة ممكن يكون ليها أكتر من حل."],
["When we see how characters solve conflicts, we start to think critically about our own choices.","لما نشوف الشخصيات بتحل الصراعات إزاي، بنبدأ نفكر بشكل نقدي في اختياراتنا."],
["Stories also spark our imagination, and we remember lessons better when they are part of a story.","القصص كمان بتشعل خيالنا، وبنفتكر الدروس أحسن لما تكون جزء من قصة."],
["That is why grandparents have always taught children through stories.","علشان كده الأجداد دايمًا كانوا بيعلّموا الأطفال بالحكايات."],
["Reading stories is not just fun; it makes us wiser and more aware of the world.","قراية القصص مش مجرد تسلية؛ دي بتخلينا أحكم وأوعى بالعالم."]],
qs:[{q:"According to the text, what happens when we read a story?",o:["We step into another person's life.","We leave our homes.","We forget our problems forever.","We stop thinking."],a:0},
{q:"Stories show us ____ .",o:["various cultures and points of view","only one culture","only funny events","math problems"],a:0},
{q:"What do we develop when we read stories?",o:["empathy","laziness","fear","anger"],a:0},
{q:"Why do we remember lessons better in stories?",o:["Stories spark our imagination.","Stories are short.","Stories are written in English.","Stories have pictures."],a:0},
{q:"Who has always taught children through stories?",o:["grandparents","robots","doctors","engineers"],a:0},
{q:"The main idea of the text is that ____ .",o:["stories make us wiser and more aware","stories are only for children","reading is boring","stories have no lessons"],a:0}],
open:[{q:"How do stories help us think critically?",a:"When we see how characters solve conflicts and make decisions, we start to think carefully about our own choices."},
{q:"In your opinion, what is the most valuable lesson you have learned from a story?",a:"(Personal answer) e.g. From 'The Fox and the Crow' I learned not to trust people who flatter me too much."}]},
{id:"p3u6r2",kind:"listen",title:"The Story That Kept Ali Calm",ar:"القصة اللي خلّت علي هادي",g:"m",lines:[
["Omar: Ali, you looked really calm during the class debate today.","عمر: يا علي، كنت هادي جدًا في مناظرة الفصل النهارده."],
["Ali: Honestly, I was nervous at the beginning. Someone strongly disagreed with me, and I felt it was unfair.","علي: بصراحة كنت متوتر في الأول. واحد عارضني جامد، وحسيت إن ده ظلم."],
["Omar: So why didn't you get angry?","عمر: طب ليه ماتعصبتش؟"],
["Ali: Last week I read a story about a wise old man who never shouted to win an argument.","علي: الأسبوع اللي فات قريت قصة عن راجل عجوز حكيم عمره ما زعّق علشان يكسب نقاش."],
["Ali: He listened, asked questions and responded calmly, and people respected him.","علي: كان بيسمع، ويسأل، ويرد بهدوء، والناس كانت بتحترمه."],
["Omar: That's smart. So reading that story helped you in real life!","عمر: ده ذكي. يعني القصة دي ساعدتك في الحياة بجد!"],
["Omar: I guess I need to read more. Can you give me some recommendations?","عمر: شكلي محتاج أقرا أكتر. ممكن ترشّحلي كام كتاب؟"]],
qs:[{q:"How did Ali feel at the beginning of the debate?",o:["nervous","bored","sleepy","excited"],a:0},
{q:"What helped Ali stay calm?",o:["a story he read","his teacher's advice","a friend's support","a song"],a:0},
{q:"The old man in the story ____ .",o:["never shouted to win an argument","always shouted","never listened","hated questions"],a:0},
{q:"What lesson did Ali learn?",o:["to stay calm and respectful","to ignore others","to avoid speaking","to shout louder"],a:0},
{q:"What does Omar ask for at the end?",o:["book recommendations","a pen","help with homework","a game"],a:0}]},
{id:"p3u6r3",kind:"listen",title:"What My Grandmother Said",ar:"اللي قالته جدتي",g:"f",lines:[
["Yesterday, I visited my grandmother in Beni Suef.","امبارح زرت جدتي في بني سويف."],
["She said that she had a story for me.","قالت إن عندها قصة ليا."],
["She told me that when she was young, she wanted to be a teacher, but her village had no secondary school.","قالتلي إنها وهي صغيرة كانت عاوزة تبقى مدرّسة، بس قريتها ماكانش فيها مدرسة ثانوي."],
["She said that she had travelled every day to the city by train for three years.","قالت إنها كانت بتسافر كل يوم للمدينة بالقطر لمدة تلات سنين."],
["Then she told me that she had taught Arabic for thirty-five years.","وبعدين قالتلي إنها درّست عربي خمسة وتلاتين سنة."],
["Finally, she said, 'Never let anyone tell you that a dream is too big.'","وفي الآخر قالت: «أوعي تخلي حد يقولك إن حلمك كبير أوي.»"]],
qs:[{q:"Where does the speaker's grandmother live?",o:["Beni Suef","Cairo","Aswan","Port Said"],a:0},
{q:"What did the grandmother want to be?",o:["a teacher","a doctor","a nurse","an engineer"],a:0},
{q:"How did she get to school?",o:["by train","by bus","on foot","by boat"],a:0},
{q:"How long did she teach Arabic?",o:["thirty-five years","three years","ten years","fifty years"],a:0},
{q:"'She told me that she had taught Arabic' is an example of ____ .",o:["reported speech","direct speech","the passive","a question"],a:0}]},
{id:"p3u6r4",kind:"read",title:"The Hare Who Wanted Everything",ar:"الأرنب اللي كان عاوز كل حاجة",g:"m",lines:[
["Once upon a time, in a green valley by the Nile, there lived a hare who was very greedy.","كان يا ما كان، في وادي أخضر جنب النيل، كان فيه أرنب طمّاع جدًا."],
["One morning, he found a big carrot in a farmer's field and carried it proudly in his mouth.","في يوم الصبح لقى جزرة كبيرة في غيط فلاح وشالها في بقه بفخر."],
["On his way home, he saw a second carrot near the river.","وهو راجع البيت، شاف جزرة تانية جنب النهر."],
["'Why have one when I can have two?' he thought, and he put down the first carrot to pick up the second.","قال في نفسه: «ليه آخد واحدة لما ممكن آخد اتنين؟» وساب الجزرة الأولى علشان ياخد التانية."],
["At that moment, a crow flew down and took the first carrot.","في اللحظة دي، غراب نزل وخد الجزرة الأولى."],
["The hare turned back angrily, and while he was shouting at the crow, a goat ate the second one!","الأرنب لف بغضب، وهو بيزعق للغراب، معزة أكلت التانية!"],
["The hare went home with nothing, hungry and sad.","الأرنب رجع البيت من غير حاجة، جعان وزعلان."],
["Moral: If you want everything, you may end up with nothing.","المغزى: اللي عاوز كل حاجة ممكن يخسر كل حاجة."]],
qs:[{q:"What is the setting of the story?",o:["a green valley by the Nile","a big city","a desert","a school"],a:0},
{q:"Who are the characters?",o:["a hare, a crow and a goat","a fox and a crow","a dog and a cat","a farmer and his son"],a:0},
{q:"What was the conflict?",o:["The greedy hare wanted two carrots.","The farmer chased the hare.","The river flooded.","The crow was hungry."],a:0},
{q:"What happened to the second carrot?",o:["A goat ate it.","The crow took it.","The hare ate it.","It fell into the river."],a:0},
{q:"What type of story is this?",o:["a fable","non-fiction","a historical story","a news report"],a:0},
{q:"The moral of the story is ____ .",o:["If you want everything, you may end up with nothing.","Hares are clever.","Crows are kind.","Always eat carrots."],a:0}],
open:[{q:"Identify the setting, characters, conflict and solution of the story.",a:"Setting: a green valley by the Nile. Characters: a hare, a crow and a goat. Conflict: the greedy hare wanted two carrots. Solution/ending: he lost both and went home hungry."},
{q:"Retell the story in three sentences using sequence words.",a:"First, a greedy hare found a carrot. Then, he dropped it to take a second one, and a crow took the first. Finally, a goat ate the second carrot, so he went home with nothing."}]}
];
const GRAMMAR=[
{id:"p3u6g1",title:"Reported Statements",ar:"الكلام المنقول (الجمل الخبرية)",video:"u6g1",blocks:[
{type:"intro",en:"We use reported speech to tell someone what another person said, without quoting the exact words. We usually *move the tense one step back* and change pronouns and time words.",ar:"الكلام المنقول بننقل بيه كلام حد من غير ما نكرر كلامه بالظبط. عادةً بنرجّع الزمن خطوة للماضي ونغيّر الضماير وكلمات الوقت."},
{type:"table",title:"Tense changes · تغيير الأزمنة",head:["Direct","Reported"],rows:[["present simple: 'I play tennis.'","past simple: He said (that) he played tennis."],["present continuous: 'I am reading.'","past continuous: She said she was reading."],["past simple / present perfect: 'I saw it.' / 'I have seen it.'","past perfect: He said he had seen it."],["will: 'I will visit her.'","would: She said she would visit her."],["can: 'I can swim.'","could: He said he could swim."]],neg:-1},
{type:"table",title:"Time & place words · الوقت والمكان",head:["Direct","Reported"],rows:[["today / tonight","that day / that night"],["yesterday","the day before / the previous day"],["tomorrow","the following day / the next day"],["now","then"],["here / this","there / that"],["ago","before"]],neg:-1},
{type:"tip",en:"*said* has no person after it: *She said that…*; *told* needs a person: *She told me that…* ✔ — *She said me* ✘ — *She told that* ✘.",ar:"said من غير شخص بعدها · told لازم بعدها شخص."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Sara said, 'I will visit my grandmother tomorrow.' → Sara said that she would visit her grandmother the following day.","Sama ______ Rody helped her understand. → told / said that","'I can help you, Mom,' said Ahmed. → Ahmed told his mother that he could help her.","Correct: Hana said that she is studying science then. → was studying"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"Sama ____ Rody that she had helped her.",o:["told","said","says","asked"],a:0},
{q:"Abdulrahman said his father would buy a bike for ____ .",o:["him","he","his","himself"],a:0},
{q:"'I love reading stories,' she said. → She said that she ____ reading stories.",o:["loved","loves","has loved","love"],a:0},
{q:"'I will call you tomorrow.' → He said he would call me ____ .",o:["the following day","tomorrow","yesterday","the day before"],a:0},
{q:"'I am studying now.' → She said she was studying ____ .",o:["then","now","today","here"],a:0},
{q:"'I saw the film yesterday.' → He said he ____ the film the day before.",o:["had seen","has seen","sees","was seen"],a:0},
{q:"'I can swim,' said Mona. → Mona said she ____ swim.",o:["could","can","will","must"],a:0},
{q:"'We live here.' → They said they lived ____ .",o:["there","here","this","these"],a:0}]},
{type:"fill",title:"Correct the verb / the mistake",ar:"صحّح الفعل أو الغلط",items:[
{q:"Omar said that you ____ (look) really calm during the debate that day.",a:"looked|had looked"},
{q:"Ayman said Rodayna she could go shopping. → Ayman ____ Rodayna she could go shopping.",a:"told"},
{q:"Hana said that she is studying science then. → She said that she ____ studying science then.",a:"was"},
{q:"The students said they will go on a journey to Dahab. → They said they ____ go on a journey.",a:"would"}]}]},
{id:"p3u6g2",title:"Past Simple for Storytelling",ar:"الماضي البسيط في الحكي",video:"u6g2",blocks:[
{type:"intro",en:"Stories are usually told in the *past simple*. Regular verbs add *-ed*; irregular verbs have special forms. We use *sequence words* to move the story forward.",ar:"القصص غالبًا بتتحكي بالماضي البسيط. الأفعال المنتظمة بنزود عليها ed، والشاذة ليها تصريف خاص. وبنستخدم كلمات الترتيب علشان نمشي الأحداث."},
{type:"table",title:"Regular & irregular · منتظم وشاذ",head:["Base","Past","Example"],rows:[["check","checked","Every night, he checked the castle walls."],["be","was / were","Once upon a time, there was a brave knight."],["see","saw","One day, he saw a dragon."],["find","found","The dog found a tasty bone."],["fall","fell","The cheese fell down."],["run","ran","The fox caught it and ran away."]],neg:-1},
{type:"uses",title:"Story structure · بناء القصة",ar:"",items:[["🌅","Beginning","Once upon a time, there was / lived …","البداية: المكان والشخصيات"],["⚡","Middle","One day, … Suddenly, … Then, …","المشكلة والأحداث"],["🎢","Climax","At that moment, …","الذروة"],["🏁","Ending","Finally, … In the end, … Moral: …","النهاية والمغزى"]]},
{type:"tip",en:"Negative and questions use *did + base verb*: *He didn't see* ✔ — *He didn't saw* ✘. *Did she find it?* ✔.",ar:"النفي والسؤال بـ did + المصدر — مش التصريف التاني."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Once upon a time, there ______ (be) a brave knight. → was","Every night, he ______ (check) the castle walls. → checked","One day, he ______ (see) a dragon. → saw","The crow ______ (not / notice) the trick. → didn't notice"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"Once upon a time, there ____ a brave knight.",o:["was","were","is","be"],a:0},
{q:"Every night, he ____ the castle walls.",o:["checked","checks","check","checking"],a:0},
{q:"One day, he ____ a dragon flying over the hills.",o:["saw","seed","seen","sees"],a:0},
{q:"As soon as the crow opened her beak, the cheese ____ down.",o:["fell","falled","falls","fallen"],a:0},
{q:"The fox ____ want to share the cheese.",o:["didn't","doesn't","don't","wasn't"],a:0},
{q:"____ the dog find another bone?",o:["Did","Does","Was","Has"],a:0}]},
{type:"fill",title:"Complete the fable",ar:"كمّل الحكاية",items:[
{q:"A hungry dog ____ (find) a tasty bone.",a:"found"},
{q:"He ____ (carry) it proudly in his mouth.",a:"carried"},
{q:"He ____ (bark) to frighten the other dog, and the bone fell into the stream.",a:"barked"}]}]}
];
const VSTUDY={fam:[["moral","morally (adv) · morality (n)"],["empathy","empathize (v) · empathetic (adj)"],["critic","critical (adj) · critically (adv) · criticize (v)"],["imagine","imagination (n) · imaginary (adj)"],["aware","awareness (n) · unaware (adj)"],["vary","various (adj) · variety (n)"],["respond","response (n)"],["fair","unfair (adj) · fairly (adv)"],["recommend","recommendation (n)"],["ambition","ambitious (adj)"],["symbol","symbolize (v) · symbolic (adj)"],["courage","courageous (adj) · encourage (v)"]],
preps:[["↩️","respond to","She responded to my message quickly."],["🧠","be aware of","Be aware of the dangers online."],["💬","tell + person","He told me a story."],["🗣️","say (that)","He said that he was tired."],["💞","have empathy for","We should have empathy for others."],["⚔️","conflict with","He avoided conflicts with his classmates."]],
confuse:[["say / tell","said (that) … · told + someone (that) …"],["moral / morale","moral = مغزى القصة · morale = الروح المعنوية"],["imaginary / imaginative","imaginary = خيالي (مش حقيقي) · imaginative = مبدع وعنده خيال"],["fiction / non-fiction","fiction = خيالي · non-fiction = واقعي"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"Stories spark our ____ . (imagine)",o:["imagination","imaginary","imagine","imagined"],a:0},
{q:"The library has a wide ____ of books. (vary)",o:["variety","various","vary","varied"],a:0},
{q:"Young people should be aware ____ the importance of technology.",o:["of","to","with","at"],a:0},
{q:"I called Salma, but she ____ nervously. (respond)",o:["responded","response","responsive","respond"],a:0},
{q:"Zeina is a very ____ girl; she wants to change the world. (ambition)",o:["ambitious","ambition","ambitiously","ambitions"],a:0},
{q:"He ____ me that he was tired.",o:["told","said","spoke","talked"],a:0}]}]};
const WRITING={
narrative:{title:"Story: My Own Fable",ar:"قصة: حكايتي الرمزية",type:"Story · about 110 words",plan:[["📜","Title & beginning","Once upon a time… setting + characters","العنوان والبداية"],["⚡","Middle","One day… the problem","المشكلة"],["🎢","Climax & ending","Finally… how it ended","الذروة والنهاية"],["🦉","Moral","What we learn","المغزى"]],
model:"The Proud Peacock\nOnce upon a time, in a beautiful garden near the Nile, there lived a proud peacock. Every morning, he showed his colourful feathers and laughed at the plain little sparrow. 'You are so ugly!' he said.\nOne day, a cat crept quietly into the garden. The sparrow saw it first and quickly flew up to a high branch. The peacock tried to fly, too, but his long, heavy tail stopped him. Suddenly, the cat jumped! At that moment, the sparrow called loudly, and the gardener ran out and chased the cat away.\nFinally, the peacock thanked the sparrow and said he was sorry.\nMoral: Never judge others by their looks."},
essay:{title:"Paragraph: Why I Love Reading Stories",ar:"فقرة: ليه بحب أقرا قصص",type:"Paragraph · about 110 words",plan:[["🎯","Topic sentence","Stories are more than fun","الفكرة"],["💞","Reason 1","empathy & points of view","التعاطف"],["🧠","Reason 2","thinking critically, imagination","التفكير والخيال"],["🏁","Ending","Your recommendation","ترشيحك"]],
model:"In my opinion, reading stories is one of the best ways to grow mentally and emotionally. Firstly, stories let me see the world from various points of view. When I read about characters from different countries and cultures, I develop empathy for people who are different from me. Secondly, stories make me think critically. I ask myself what I would do in the character's place and whether the character's choices were fair. Thirdly, stories spark my imagination and help me remember lessons. My English teacher once said that a good story stays with us for life. That is why I recommend reading at least one story every month."},
english:{title:"Report: What People Said About Stories",ar:"تقرير: الناس قالوا إيه عن القصص",type:"Short report · 6–8 sentences",plan:[["🎤","Who?","People you asked","سألت مين"],["💬","What they said","Use said / told + past tense","قالوا إيه (كلام منقول)"],["🔗","Link","also / however","ربط"],["🏁","Conclusion","What you learned","استنتاجك"]],
model:"Last week, I asked some people why they enjoyed stories.\nMy teacher said that stories helped us see the world from different points of view.\nMy older brother told me that every good story had a conflict and a clear solution.\nMy friend Hana said that she had read three novels that month.\nMy grandfather told me that he had learned honesty from the stories his mother told him.\nHowever, my cousin said that he preferred films to books.\nIn the end, I realized that stories, in any form, teach us important lessons."},
orderParas:["Once upon a time, in a garden near the Nile, there lived a proud peacock.","Every morning, he laughed at the plain little sparrow.","One day, a cat crept into the garden, and the sparrow called for help.","Finally, the peacock said he was sorry. Moral: Never judge others by their looks."],
theory:[{q:"A story usually begins by introducing ____ .",o:["the setting and the characters","the moral","the ending","the climax"],a:0},
{q:"The problem in a story is called the ____ .",o:["conflict","setting","title","moral"],a:0},
{q:"Which phrase is a good way to start a story?",o:["Once upon a time, …","Dear Sir, …","In conclusion, …","Best wishes, …"],a:0},
{q:"Which tense do we usually use to tell a story?",o:["past simple","future simple","present perfect passive","imperative"],a:0},
{q:"A fable often ends with ____ .",o:["a moral","an email address","a list of rules","a question for the teacher"],a:0}]};
const GAMES={pairs:[["🦉","moral"],["💞","empathy"],["⚔️","conflict"],["🏞️","setting"],["🦊","fable"],["🕊️","symbol"]],
spell:[["🦉","moral"],["💞","empathy"],["⚔️","conflict"],["🔎","critically"],["✨","spark"],["🧠","aware"],["🎨","various"],["↩️","respond"],["🎤","debate"],["🙅","unfair"],["🏞️","setting"],["🦊","fable"],["🏔️","ambition"],["🕊️","symbol"],["🦁","courage"]],
speed:[["She said that she was tired.",true],["She said me that she was tired.",false],["He told me that he had finished.",true],["He told that he had finished.",false],["They said they would come the next day.",true],["They said they will come tomorrow.",false],["Once upon a time, there was a king.",true],["Once upon a time, there is a king.",false],["The cheese fell down.",true],["The cheese falled down.",false],["He didn't see the dragon.",true],["He didn't saw the dragon.",false]]};
const TEST={title:"Unit 6 Test",minutes:45,sections:[
{id:"s1",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"The story ____ his interest in studying history.",o:["sparked","stuck","responded","blamed"],a:0},
{q:"Young people should be ____ of how important technology is.",o:["aware","unfair","stuck","various"],a:0},
{q:"The ability to understand and share someone's feelings is ____ .",o:["empathy","conflict","setting","debate"],a:0},
{q:"Where and when a story happens is called the ____ .",o:["setting","moral","climax","conflict"],a:0},
{q:"A short story with talking animals that teaches a lesson is a ____ .",o:["fable","biography","news report","recipe"],a:0},
{q:"My dad advised me to avoid ____ with my classmates.",o:["conflicts","morals","symbols","fables"],a:0},
{q:"Sama ____ Rody that the lesson was easy.",o:["told","said","says","talked"],a:0},
{q:"'I will visit you tomorrow.' → She said she ____ visit me the following day.",o:["would","will","can","must"],a:0},
{q:"'I can help you, Mom,' said Ahmed. → Ahmed told his mother that he could help ____ .",o:["her","she","him","me"],a:0},
{q:"Once upon a time, there ____ a brave knight.",o:["was","is","were","has been"],a:0}]},
{id:"s2",icon:"🔤",title:"Correct verb forms",ar:"الصيغة الصحيحة للفعل",qs:[
{q:"Every night, he ____ (check) the castle walls.",o:["checked","checks","check","has checked"],a:0},
{q:"One day, he ____ (see) a dragon flying over the hills.",o:["saw","seen","seed","sees"],a:0},
{q:"Hana said that she ____ (study) science then.",o:["was studying","is studying","studies","will study"],a:0},
{q:"Stories spark our ____ (imagine).",o:["imagination","imaginary","imagine","imagined"],a:0}]},
{id:"s3",icon:"💬",title:"Complete the dialogue",ar:"كمّل الحوار",qs:[
{t:"open",q:"Omar: Hi Laila! ________ ? — Laila: Yes, I love it! Stories are fun and useful.",a:"Do you like reading stories?",m:1},
{t:"open",q:"Omar: ________ ? — Laila: First, they teach us important morals like honesty and courage.",a:"What are the benefits of reading stories?",m:1},
{t:"open",q:"Laila: Can you tell me a benefit of reading stories? — Omar: ________ .",a:"They help us understand different points of view / they spark our imagination.",m:1},
{t:"open",q:"Omar: So reading stories helps us become better people. — Laila: ________ !",a:"Exactly! / Absolutely!",m:1}]},
{id:"s4",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["Long ago, two neighbours in a village in Upper Egypt shared a palm tree that grew between their houses. Every year, they argued about who owned the dates. One summer, the argument became so bad that they stopped speaking to each other. Then a storm came and the tree almost fell onto both houses. The two men had to work together all night to tie it with ropes. While they were working, they began to talk and even laugh. In the morning, the tree was safe, and so was their friendship. The older neighbour said that the storm had taught them a lesson. From then on, they shared the dates equally and drank tea together under the tree every evening."],qs:[
{q:"What did the two neighbours share?",o:["a palm tree","a car","a shop","a farm animal"],a:0},
{q:"What was the conflict?",o:["who owned the dates","who had the bigger house","a lost animal","noise at night"],a:0},
{q:"What made them work together?",o:["a storm","a wedding","their wives","the village leader"],a:0},
{q:"What happened while they were working?",o:["They began to talk and laugh.","They argued more.","They cut the tree.","They left the village."],a:0},
{t:"open",q:"What do you think the moral of the story is?",a:"Working together and talking can solve conflicts and save friendships. / Difficult times can bring people together.",m:1}]},
{id:"s5",icon:"🌻",title:"The Story",ar:"القصة",qs:[
{q:"What was Zeina chosen the next year?",o:["president of the student council","head of the art club","football captain","class monitor"],a:0},
{q:"What did the garden become?",o:["a symbol of what students could do together","a car park","a football pitch","a shop"],a:0},
{t:"open",q:"What did Zeina learn about real leadership?",a:"That leadership doesn't mean doing everything alone; it means helping others and being honest when things are hard.",m:1}]},
{id:"s6",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write a story of about 110 words. Give it a title, a clear beginning, middle and end, use sequence words and the past simple, and end with a moral.",a:"Model plan: Title → Once upon a time (setting + characters) → One day (conflict) → Then / At that moment (climax) → Finally (ending) → Moral.",m:4}]}]};
window.SCHOOL.prep3.units[6]={n:6,title:"Why Do We Like Stories?",ar:"ليه بنحب القصص؟",icon:"📚",
 intro:"قوة القصص، عناصر القصة، والحكايات الرمزية — مع الكلام المنقول والماضي البسيط في الحكي وكتابة قصة كاملة.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
