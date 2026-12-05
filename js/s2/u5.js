/* Skolish · تانية ثانوي عام · Term 1 · Unit 5 — original Skolish content */
(function(){
const W={
misinformation:{e:"🗞️",pos:"n",ar:"معلومات مضللة / غلط",def:"false or inaccurate information, often spread without checking",ex:"Misinformation spreads faster than true news online.",exAr:"المعلومات الغلط بتنتشر أسرع من الأخبار الحقيقية أونلاين."},
distinguish:{e:"🔍",pos:"v",ar:"يميّز / يفرّق",def:"to see the difference between two or more things",ex:"Can you distinguish real news from fake news?",exAr:"تقدر تفرّق بين الأخبار الحقيقية والمزيفة؟",syn:"tell apart"},
sensational:{e:"💥",pos:"adj",ar:"مثير / بيدوّر على الإثارة",def:"causing great excitement, often by exaggerating",ex:"Sensational headlines attract more clicks.",exAr:"العناوين المثيرة بتجيب كليكات أكتر."},
trigger:{e:"🔫",pos:"v",ar:"يثير / يسبب",def:"to cause something to start or happen",ex:"Fake stories often trigger strong emotions.",exAr:"القصص المزيفة غالبًا بتثير مشاعر قوية."},
misleading:{e:"🧭",pos:"adj",ar:"مضلل",def:"giving the wrong idea or impression",ex:"The cropped photo was completely misleading.",exAr:"الصورة المتقصوصة كانت مضللة تمامًا.",syn:"deceptive"},
misprint:{e:"🖨️",pos:"n",ar:"خطأ مطبعي",def:"a mistake in printed or written text",ex:"Real news sites correct misprints quickly.",exAr:"المواقع الإخبارية الحقيقية بتصلّح الأخطاء المطبعية بسرعة."},
algorithm:{e:"🧮",pos:"n",ar:"خوارزمية",def:"a set of rules a computer follows to solve a problem or choose content",ex:"The app's algorithm shows you posts you already agree with.",exAr:"خوارزمية التطبيق بتوريك البوستات اللي انت أصلًا موافق عليها."},
"echo chamber":{e:"🔊",pos:"n",ar:"غرفة الصدى",def:"a situation where you only hear opinions that agree with your own",ex:"Social media can trap us in an echo chamber.",exAr:"السوشيال ميديا ممكن تحبسنا في غرفة صدى."},
regulation:{e:"📜",pos:"n",ar:"تنظيم / لوائح",def:"official rules that control an activity",ex:"Some experts call for stronger regulation of social media.",exAr:"خبرا بيطالبوا بتنظيم أقوى للسوشيال ميديا."},
removal:{e:"🗑️",pos:"n",ar:"حذف / إزالة",def:"the act of taking something away",ex:"The removal of harmful posts must be fair.",exAr:"حذف البوستات الضارة لازم يبقى عادل."},
restriction:{e:"⛔",pos:"n",ar:"قيد / تقييد",def:"a limit or control on something",ex:"Too many restrictions may threaten free speech.",exAr:"القيود الكتير ممكن تهدد حرية التعبير."},
verify:{e:"✅",pos:"v",ar:"يتحقق من",def:"to make sure that something is true or correct",ex:"Always verify a story before you share it.",exAr:"دايمًا اتحقق من الخبر قبل ما تشيّره.",syn:"check"},
deception:{e:"🎭",pos:"n",ar:"خداع",def:"tricking someone into believing something that is not true",ex:"Fake accounts use deception to gain followers.",exAr:"الحسابات المزيفة بتستخدم الخداع علشان تكسب متابعين."},
censorship:{e:"🤐",pos:"n",ar:"رقابة",def:"stopping people from publishing or saying certain things",ex:"Some people fear that strict rules could lead to censorship.",exAr:"فيه ناس خايفة إن القواعد الصارمة توصل لرقابة."},
"media literacy":{e:"🧠",pos:"n",ar:"الوعي الإعلامي",def:"the ability to understand and judge media messages critically",ex:"Media literacy should be taught in every school.",exAr:"الوعي الإعلامي لازم يتدرّس في كل مدرسة."},
outlet:{e:"📺",pos:"n",ar:"منفذ / وسيلة إعلامية",def:"a newspaper, TV channel or website that publishes news",ex:"Media outlets choose which stories to show.",exAr:"الوسائل الإعلامية بتختار أنهي أخبار تعرضها."},
subtle:{e:"🪶",pos:"adj",ar:"خفي / دقيق",def:"not obvious; difficult to notice",ex:"Advertisers use subtle techniques to influence us.",exAr:"المعلنين بيستخدموا أساليب خفية علشان يأثروا علينا.",ant:"obvious"},
manipulation:{e:"🪢",pos:"n",ar:"تلاعب",def:"controlling or influencing people in a clever, unfair way",ex:"Emotional manipulation keeps users scrolling.",exAr:"التلاعب بالمشاعر بيخلي المستخدمين يفضلوا يقلّبوا."},
tactic:{e:"♟️",pos:"n",ar:"تكتيك / أسلوب",def:"a planned method used to achieve something",ex:"Fear is a common tactic in fake news.",exAr:"التخويف أسلوب منتشر في الأخبار المزيفة."},
trending:{e:"📈",pos:"adj",ar:"رائج / ترند",def:"very popular online at the moment",ex:"The video was trending for three days.",exAr:"الفيديو كان ترند تلات أيام."},
reflection:{e:"🪞",pos:"n",ar:"تأمل / تفكير عميق",def:"careful thought about something",ex:"A moment of reflection can stop you sharing a lie.",exAr:"لحظة تفكير ممكن توقفك قبل ما تشيّر كدبة."}
};
const X={
headline:{e:"📰",ar:"عنوان (خبر)",def:"the title of a news story",ex:"The headline was shocking but false."},
source:{e:"🔗",ar:"مصدر",def:"the place where information comes from",ex:"Check more than one source."},
"fact-check":{e:"☑️",ar:"تحقق من الحقائق",def:"to check whether information is true",ex:"Journalists fact-check every number."},
bias:{e:"⚖️",ar:"تحيّز",def:"unfairly supporting one side",ex:"The report showed clear bias."},
viral:{e:"🦠",ar:"منتشر جدًا (فيروسي)",def:"spreading very quickly online",ex:"The fake video went viral."},
"clickbait":{e:"🎣",ar:"طُعم النقرات",def:"content designed to make people click",ex:"Clickbait headlines exaggerate the truth."},
cropped:{e:"✂️",ar:"متقصوص (صورة)",def:"cut to show only part of a picture",ex:"A cropped photo can hide the full story."},
"free speech":{e:"🗣️",ar:"حرية التعبير",def:"the right to say what you think",ex:"Rules must protect free speech."}
};
const VOCAB=[
{t:"Lesson 1 · The Anatomy of Fake News",ar:"تشريح الأخبار المزيفة",keys:["misinformation","distinguish","sensational","trigger","misleading","misprint","algorithm","echo chamber"]},
{t:"Lesson 2 · Radio Debate",ar:"مناظرة إذاعية",keys:["regulation","removal","restriction","verify","deception","censorship","media literacy"]},
{t:"Lesson 3 · Media Contexts",ar:"سياقات الإعلام",keys:["outlet"]},
{t:"Lesson 4 · The Puppet Masters",ar:"محرّكو العرائس",keys:["subtle","manipulation","tactic","trending","reflection"]}
];
const READING=[
{id:"s2u5r1",kind:"read",title:"How Fake News Travels",ar:"الأخبار المزيفة بتنتشر إزاي",g:"m",lines:[
["In today's digital world, misinformation spreads faster than wildfire.","في العالم الرقمي النهارده، المعلومات الغلط بتنتشر أسرع من النار في الهشيم."],
["Studies show that false stories are shared far more often than true ones, mainly because they are sensational and trigger strong emotions such as fear or anger.","دراسات بتوضح إن القصص الكدب بتتشيّر أكتر بكتير من الحقيقية، غالبًا لأنها مثيرة وبتثير مشاعر قوية زي الخوف أو الغضب."],
["Algorithms make the problem worse: they show us more of what we already like, so we end up in echo chambers where everyone seems to agree with us.","الخوارزميات بتخلي المشكلة أوحش: بتورينا أكتر من اللي احنا بنحبه أصلًا، فنلاقي نفسنا في غرف صدى الكل فيها شكله موافقنا."],
["Fake news usually has clear warning signs: shocking headlines, no named sources, misprints and cropped or old photos.","الأخبار المزيفة عادةً ليها علامات تحذير واضحة: عناوين صادمة، مفيش مصادر بأسماء، أخطاء مطبعية، وصور متقصوصة أو قديمة."],
["Reliable journalism, in contrast, names its sources, presents more than one side and corrects its mistakes openly.","الصحافة الموثوقة على العكس، بتذكر مصادرها، وبتعرض أكتر من رأي، وبتصلّح أخطاءها علنًا."],
["Experts give simple advice: don't believe suspicious stories immediately, verify them with more than one source and look for information from official bodies.","الخبرا بيدّوا نصيحة بسيطة: ماتصدقش القصص المريبة على طول، اتحقق منها من أكتر من مصدر، ودوّر على معلومات من جهات رسمية."],
["Above all, be careful with stories that sound too good, or too bad, to be true.","وفوق كل ده، خلي بالك من القصص اللي تبان أحلى أو أوحش من إنها تكون حقيقية."]],
qs:[{q:"Why are false stories shared more often than true ones?",o:["They are sensational and trigger strong emotions.","They are always longer.","They come from official sources.","They have no pictures."],a:0},
{q:"How do algorithms make the problem worse?",o:["They show us more of what we already like.","They delete all news.","They check every fact.","They show opposite opinions."],a:0},
{q:"Which is a warning sign of fake news?",o:["no named sources","several named sources","balanced views","corrected mistakes"],a:0},
{q:"Reliable journalism ____ .",o:["names its sources and corrects mistakes openly","uses shocking headlines","hides its sources","uses cropped photos"],a:0},
{q:"The word 'verify' means ____ .",o:["check that something is true","share quickly","delete","ignore"],a:0},
{q:"Which paragraph idea matches 'Practical advice for readers'?",o:["don't believe suspicious stories immediately and verify them","fake news spreads faster than wildfire","algorithms create echo chambers","reliable journalism names sources"],a:0}],
open:[{q:"What is an 'echo chamber', and why is it dangerous?",a:"It is a situation where we only see opinions that agree with ours; it is dangerous because we stop questioning information and believe misinformation easily."},
{q:"Give two pieces of advice to a friend who shares news without checking it.",a:"Check more than one reliable source, and be careful with shocking stories that sound too good or too bad to be true."}]},
{id:"s2u5r2",kind:"listen",title:"Radio Debate: Should Governments Control Social Media?",ar:"مناظرة إذاعية: الحكومات تتحكم في السوشيال ميديا؟",g:"f",lines:[
["Tonight, two experts are debating social media regulation.","الليلة دي خبيرين بيتناقشوا في تنظيم السوشيال ميديا."],
["Professor Chen argues that we already regulate TV and radio, so digital platforms shouldn't be treated differently.","البروفيسور تشن بيقول إننا أصلًا بننظّم التلفزيون والراديو، فالمنصات الرقمية مش المفروض تتعامل بشكل مختلف."],
["He believes self-regulation by social media companies has failed, because harmful posts often stay online for days.","وبيعتقد إن تنظيم الشركات لنفسها فشل، لأن البوستات الضارة غالبًا بتفضل أونلاين أيام."],
["Dr. Park disagrees. She warns that mass removal of content could threaten free speech and lead to censorship.","الدكتورة بارك مش موافقة. بتحذّر إن الحذف الجماعي للمحتوى ممكن يهدد حرية التعبير ويوصل لرقابة."],
["She also points out that the AI tools used to flag content can reflect programmers' bias.","وبتشير كمان إن أدوات الذكاء الاصطناعي اللي بتعلّم على المحتوى ممكن تعكس تحيّز المبرمجين."],
["Instead, she supports improving media literacy, so people can think critically and verify information themselves.","وبدل كده، بتدعم تحسين الوعي الإعلامي، علشان الناس تفكر بشكل نقدي وتتحقق من المعلومات بنفسها."]],
qs:[{q:"What are the experts debating?",o:["social media regulation","school uniforms","climate change","football"],a:0},
{q:"Professor Chen compares social media regulation to ____ .",o:["existing rules for TV and radio","rules for cars","school rules","sports rules"],a:0},
{q:"Does Professor Chen think self-regulation has succeeded?",o:["No, it has failed.","Yes, completely.","He doesn't mention it.","He isn't sure."],a:0},
{q:"Dr. Park warns that mass removal of content could ____ .",o:["threaten free speech and lead to censorship","stop all fake news","make platforms cheaper","help algorithms"],a:0},
{q:"What does Dr. Park support?",o:["improving media literacy","using AI to remove all suspicious content","closing social media","more advertising"],a:0}]},
{id:"s2u5r3",kind:"listen",title:"One Photo, Two Stories",ar:"صورة واحدة وحكايتين",g:"m",lines:[
["Media outlets often choose which stories to show, don't they?","الوسائل الإعلامية غالبًا بتختار أنهي أخبار تعرضها، مش كده؟"],
["A cropped photo can make someone look guilty, can't it?","صورة متقصوصة ممكن تخلي حد يبان مذنب، مش كده؟"],
["Last year, a photo of a man shouting at a policeman went viral.","السنة اللي فاتت، صورة لراجل بيزعّق لظابط انتشرت جدًا."],
["When the full picture appeared, people saw that he was warning the policeman about a falling sign.","لما الصورة الكاملة ظهرت، الناس شافت إنه كان بيحذّر الظابط من لافتة بتقع."],
["Nobody had checked the original photo, had they?","محدش كان اتحقق من الصورة الأصلية، صح؟"],
["Context matters, doesn't it?","السياق مهم، مش كده؟"]],
qs:[{q:"What can a cropped photo do?",o:["make someone look guilty","show the full story","improve the news","stop fake news"],a:0},
{q:"What went viral last year?",o:["a photo of a man shouting at a policeman","a video of a cat","a news report about rain","a football goal"],a:0},
{q:"What was the man really doing?",o:["warning the policeman about a falling sign","attacking the policeman","asking for directions","selling something"],a:0},
{q:"The correct tag for 'Media outlets often choose which stories to show' is ____ .",o:["don't they?","do they?","isn't it?","won't they?"],a:0},
{q:"The main message is that ____ .",o:["context matters","photos never lie","all news is fake","policemen are dangerous"],a:0}]},
{id:"s2u5r4",kind:"read",title:"Who Is Pulling the Strings?",ar:"مين اللي بيحرّك الخيوط؟",g:"f",lines:[
["Every day, millions of people consume media without realising how deeply it shapes their thoughts and choices.","كل يوم ملايين الناس بيستهلكوا إعلام من غير ما ياخدوا بالهم إزاي بيشكّل أفكارهم واختياراتهم بعمق."],
["Modern media uses subtle psychological techniques to influence behaviour.","الإعلام الحديث بيستخدم أساليب نفسية خفية علشان يأثر على السلوك."],
["One powerful tactic is emotional manipulation: headlines and videos are designed to make us angry, afraid or excited, because strong emotions keep us scrolling and sharing.","من أقوى الأساليب التلاعب بالمشاعر: العناوين والفيديوهات متصممة علشان تخلينا نتعصب أو نخاف أو نتحمس، لأن المشاعر القوية بتخلينا نفضل نقلّب ونشيّر."],
["Another tactic is the endless loop: there is always one more trending video, so we lose track of time.","وأسلوب تاني هو الدايرة اللي مابتخلصش: دايمًا فيه فيديو ترند كمان، فبننسى الوقت."],
["In the digital age, our attention has become the most valuable resource, because companies earn money from every minute we spend on their apps.","في العصر الرقمي، انتباهنا بقى أغلى مورد، لأن الشركات بتكسب فلوس من كل دقيقة بنقضيها على تطبيقاتها."],
["However, we are not helpless puppets. Once you recognise these patterns, you gain control.","لكن احنا مش عرايس من غير حيلة. أول ما تعرف الأنماط دي، بتاخد التحكم."],
["A moment of reflection before you click or share can protect you, and your friends, from manipulation.","لحظة تفكير قبل ما تدوس أو تشيّر ممكن تحميك وتحمي صحابك من التلاعب."]],
qs:[{q:"The main idea of the text is that ____ .",o:["media subtly shapes thoughts and behaviour using psychological techniques","social media is the best way to stay informed","people should stop using the internet","scientists create online content"],a:0},
{q:"Why do headlines try to make us angry or afraid?",o:["Strong emotions keep us scrolling and sharing.","They want us to sleep.","They want to teach us.","They are written by children."],a:0},
{q:"What is the 'endless loop'?",o:["always one more trending video","a TV programme","a game","a news website"],a:0},
{q:"Why is attention described as the most valuable resource?",o:["Companies earn money from every minute we spend on their apps.","Internet speed is limited.","Schools use more technology.","People need more sleep."],a:0},
{q:"'Once you recognise these patterns, you gain control' means ____ .",o:["awareness helps you make more thoughtful choices","you can delete all your apps","you should stop trusting scientists","you can become famous"],a:0},
{q:"The word 'subtle' is the opposite of ____ .",o:["obvious","hidden","clever","quiet"],a:0}],
open:[{q:"Explain one tactic that media uses to manipulate people.",a:"Emotional manipulation: headlines and videos are designed to make us angry, afraid or excited, so we keep scrolling and sharing without thinking."},
{q:"How can a moment of reflection protect you?",a:"It gives you time to question the content, check whether it is true and avoid sharing misinformation or being manipulated."}]}
];
const GRAMMAR=[
{id:"s2u5g1",title:"Tag Questions",ar:"أسئلة التذييل",video:"u5g1",blocks:[
{type:"intro",en:"A tag question is a short question at the end of a statement. We use it to check information or ask for agreement. A *positive* statement takes a *negative* tag, and a *negative* statement takes a *positive* tag.",ar:"سؤال التذييل سؤال قصير في آخر الجملة للتأكيد أو طلب الموافقة. الجملة المثبتة ليها تذييل منفي، والمنفية ليها تذييل مثبت."},
{type:"table",title:"Use the same auxiliary · نفس الفعل المساعد",head:["Statement","Tag"],rows:[["She lives in London,","doesn't she?"],["They aren't coming,","are they?"],["You have finished,","haven't you?"],["He can swim,","can't he?"],["It rained yesterday,","didn't it?"],["We should do our best,","shouldn't we?"],["Mariam hasn't gone shopping,","has she?"]],neg:-1},
{type:"uses",title:"Steps · الخطوات",ar:"",items:[["1️⃣","Find the auxiliary","is / do / have / can / will…","الفعل المساعد"],["2️⃣","No auxiliary?","present → do / does · past → did","مفيش؟ استخدم do"],["3️⃣","Reverse","positive ↔ negative","اعكس"],["4️⃣","Pronoun","Ahmed → he · the news → it","ضمير"]]},
{type:"tip",en:"Intonation matters: a *falling* tone means you expect agreement; a *rising* tone means you are really asking.",ar:"نغمة نازلة = متأكد ومستني موافقة · نغمة طالعة = بتسأل بجد."},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["Media outlets often choose which stories to show, ______? → don't they","A cropped photo can make someone look guilty, ______? → can't it","You don't have a pen, ______? → do you","You look over the moon, ______? → don't you"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"Media outlets often choose which stories to show, ____ ?",o:["don't they","do they","isn't it","won't they"],a:0},
{q:"A cropped photo can make someone look guilty, ____ ?",o:["can't it","can it","won't it","doesn't it"],a:0},
{q:"She lives in London, ____ ?",o:["doesn't she","isn't she","does she","didn't she"],a:0},
{q:"They aren't coming to the party, ____ ?",o:["are they","aren't they","do they","will they"],a:0},
{q:"It's raining, ____ ?",o:["isn't it","doesn't it","is it","wasn't it"],a:0},
{q:"Mariam hasn't gone shopping, ____ ?",o:["has she","hasn't she","did she","is she"],a:0},
{q:"You watched the match, ____ ?",o:["didn't you","did you","don't you","haven't you"],a:0},
{q:"We should check our sources, ____ ?",o:["shouldn't we","should we","don't we","won't we"],a:0}]},
{type:"fill",title:"Add the tag",ar:"حط التذييل",items:[
{q:"You like chocolate, ____ ?",a:"don't you"},
{q:"He doesn't play football, ____ ?",a:"does he"},
{q:"We don't have homework today, ____ ?",a:"do we"}]}]},
{id:"s2u5g2",title:"Tag Questions: Special Cases",ar:"أسئلة التذييل: حالات خاصة",video:"u5g2",blocks:[
{type:"intro",en:"Some statements follow special rules. Learn these well: they are favourite exam tricks.",ar:"فيه جمل ليها قواعد خاصة — دي تريكات الامتحان المفضلة."},
{type:"table",title:"Special cases · حالات خاصة",head:["Statement","Tag"],rows:[["I am right,","aren't I?"],["Let's verify the story,","shall we?"],["Close the door, (imperative)","will you? / won't you?"],["Don't share it, (negative imperative)","will you?"],["Nobody believed it, (nobody / never / hardly / no one)","did they?"],["Everyone agrees, (everyone / everybody / someone)","don't they?"],["There is a problem,","isn't there?"],["Nothing happened,","did it?"]],neg:-1},
{type:"uses",title:"Remember · افتكر",ar:"",items:[["🚫","never, hardly, seldom, rarely, no, nobody, nothing","make the statement negative → positive tag","كلمات النفي ← تذييل مثبت"],["👥","everyone / nobody → they","Everyone was there, weren't they?","ضمير they"],["📦","everything / nothing → it","Everything is ready, isn't it?","ضمير it"],["🏠","there is / there are","There aren't any seats, are there?","there في التذييل"]]},
{type:"tip",en:"*I am* → *aren't I?* (not *amn't I*). But *I'm not* → *am I?*",ar:"I am ← aren't I? · I'm not ← am I?"},
{type:"list",title:"Exam patterns · أشكال الامتحان",items:["He never reads the news, ______? → does he","Let's check the source, ______? → shall we","Nobody verified the photo, ______? → did they","I'm late, ______? → aren't I"]}],
ex:[{type:"mcq",title:"Choose the correct answer",ar:"اختار الإجابة الصح",items:[
{q:"I'm right, ____ ?",o:["aren't I","amn't I","am I","don't I"],a:0},
{q:"Let's check the source first, ____ ?",o:["shall we","will we","don't we","let we"],a:0},
{q:"He never reads the news, ____ ?",o:["does he","doesn't he","is he","did he"],a:0},
{q:"Nobody verified the photo, ____ ?",o:["did they","didn't they","did he","does it"],a:0},
{q:"There is a mistake in this article, ____ ?",o:["isn't there","isn't it","is there","doesn't it"],a:0},
{q:"Don't share fake news, ____ ?",o:["will you","do you","don't you","shall we"],a:0},
{q:"Everyone enjoyed the debate, ____ ?",o:["didn't they","did they","didn't he","doesn't it"],a:0},
{q:"Nothing was changed in the photo, ____ ?",o:["was it","wasn't it","were they","did it"],a:0}]},
{type:"fill",title:"Add the tag",ar:"حط التذييل",items:[
{q:"She hardly ever checks her sources, ____ ?",a:"does she"},
{q:"Open the window, ____ ?",a:"will you|won't you|would you|can you|could you"},
{q:"There aren't any reliable sources here, ____ ?",a:"are there"}]}]}
];
const VSTUDY={fam:[["inform","misinformation (n) · information (n) · informative (adj)"],["distinct","distinguish (v) · distinction (n)"],["sense","sensational (adj) · sensation (n)"],["lead","misleading (adj) · mislead (v)"],["regulate","regulation (n) · regulator (n)"],["remove","removal (n)"],["restrict","restriction (n) · restricted (adj)"],["verify","verification (n) · verifiable (adj)"],["deceive","deception (n) · deceptive (adj)"],["censor","censorship (n)"],["manipulate","manipulation (n) · manipulative (adj)"],["reflect","reflection (n)"]],
preps:[["🔍","distinguish between … and …","Distinguish between facts and opinions."],["✅","rely on","Don't rely on one source."],["🧠","be aware of","Be aware of fake accounts."],["📢","spread … to","Lies spread to millions."],["🎯","focus on","Focus on the facts."],["🛡️","protect … from","Media literacy protects us from lies."]],
confuse:[["misleading / misled","misleading = الحاجة المضللة · misled = الشخص اللي اتضلل"],["fact / opinion","fact = حقيقة تتثبت · opinion = رأي"],["I am …, aren't I?","مش amn't I"],["nobody … ?","الجملة منفية في المعنى ← التذييل مثبت + they"]],
ex:[{type:"mcq",title:"Word forms and prepositions",ar:"صيغ الكلمات وحروف الجر",items:[
{q:"The headline was completely ____ . (lead)",o:["misleading","misled","mislead","leader"],a:0},
{q:"Fake accounts use ____ to gain followers. (deceive)",o:["deception","deceive","deceptive","deceiver"],a:0},
{q:"Strict ____ of news could lead to censorship. (restrict)",o:["restriction","restrict","restricted","restrictive"],a:0},
{q:"It's hard to distinguish ____ facts and opinions online.",o:["between","from among","with","of"],a:0},
{q:"Don't rely ____ a single source.",o:["on","in","at","to"],a:0},
{q:"Be aware ____ fake accounts.",o:["of","about of","with","to"],a:0}]}]};
const WRITING={
narrative:{title:"Opinion Essay: Should Students Use Mobile Phones at School?",ar:"مقال رأي: الطلاب يستخدموا الموبايل في المدرسة؟",type:"Opinion essay · 150–180 words",plan:[["🪝","Introduction","Hook + background + thesis","افتتاحية + خلفية + رأيك"],["1️⃣","Reason 1","Main argument + evidence","السبب الأول"],["2️⃣","Reason 2","Second argument + evidence","السبب التاني"],["⚖️","Counter-argument + conclusion","Opposing view + final opinion","رأي معارض + خاتمة"]],
model:"Nowadays, almost every secondary student owns a smartphone, and many schools are wondering whether to allow them in class. In my opinion, phones should be allowed, but only under clear rules.\n\nFirst of all, phones can be powerful learning tools. Students can check online dictionaries, watch short science videos and use educational apps. For example, our physics teacher often asks us to measure sound levels with a free app.\n\nSecondly, phones help students develop media literacy. If teachers show us how to verify news and recognise misleading headlines, we will become more responsible users outside school too.\n\nOn the other hand, some people argue that phones are a huge distraction and can be used to cheat. This is a fair point; however, banning phones completely does not teach self-control.\n\nIn conclusion, I believe phones should be switched off during lessons unless the teacher asks us to use them. With sensible rules, the advantages clearly outweigh the risks."},
essay:{title:"Opinion Essay: Is Social Media Doing More Harm Than Good?",ar:"مقال رأي: السوشيال ميديا ضررها أكتر من نفعها؟",type:"Opinion essay · 150–180 words",plan:[["🪝","Introduction","Hook + thesis","افتتاحية"],["⚠️","Harm","misinformation, addiction, comparison","الضرر"],["👍","Good","connection, learning, voice","النفع"],["🏁","Conclusion","Your balanced opinion","رأيك"]],
model:"Every minute, millions of posts, videos and messages are shared online. Social media has changed the way we live, but does it do more harm than good? I believe its effect depends on how we use it.\n\nOn the one hand, social media can be harmful. Misinformation spreads faster than true news, and algorithms trap users in echo chambers. Moreover, endless scrolling can lead to addiction and make teenagers compare themselves with others, which damages their confidence.\n\nOn the other hand, social media brings important benefits. It keeps families connected across countries, gives young people a voice and offers free educational content. During emergencies, it can even spread life-saving information quickly.\n\nCritics say that the dangers are too great to control. Although the risks are real, banning social media is neither possible nor wise.\n\nIn conclusion, social media is a tool, not an enemy. If we verify information, limit our screen time and think before we share, it can do far more good than harm."},
english:{title:"Debate Speech: Teach Media Literacy in Schools",ar:"كلمة مناظرة: تدريس الوعي الإعلامي في المدارس",type:"Speech · 150–180 words",plan:[["👋","Opening","Address the audience + your position","افتتاحية وموقفك"],["📊","Argument 1","The problem","المشكلة"],["🛠️","Argument 2","What lessons would teach","الحل"],["🙏","Closing","Persuasive ending","ختام مقنع"]],
model:"Good morning, judges, teachers and fellow students.\nToday I strongly support the motion that media literacy should be taught in every secondary school.\nLet me start with a question: how many times this week have you seen a shocking headline? Probably more than you can count, haven't you? Studies show that false stories spread much faster than true ones, and young people are often the first to share them.\nThe problem is not that teenagers are careless; it is that nobody has taught them how to check information. Media literacy lessons would teach us to distinguish facts from opinions, recognise cropped photos and verify sources before we click 'share'.\nSome may argue that schools already have too many subjects. However, a single lesson a week could protect students from manipulation for the rest of their lives.\nIn a world full of noise, the ability to think critically is not a luxury; it is a necessity.\nThank you."},
orderParas:["Nowadays, almost every student owns a smartphone. In my opinion, phones should be allowed under clear rules.","First of all, phones can be powerful learning tools, such as online dictionaries.","On the other hand, some people argue that phones are a distraction.","In conclusion, with sensible rules, the advantages clearly outweigh the risks."],
theory:[{q:"An opinion essay introduction includes ____ .",o:["a hook, background and thesis statement","only the conclusion","a list of references","a greeting"],a:0},
{q:"The counter-argument presents ____ .",o:["the opposing view","your strongest reason","the title","a summary only"],a:0},
{q:"Which phrase gives an opinion?",o:["In my opinion,","For example,","Dear Sir,","Best regards,"],a:0},
{q:"Which phrase introduces evidence?",o:["For example,","In conclusion,","Hi everyone,","Thank you."],a:0},
{q:"The conclusion of an opinion essay should include ____ .",o:["a summary and your final opinion","a new argument","a joke","nothing new or old"],a:0}]};
const GAMES={pairs:[["🗞️","misinformation"],["🧮","algorithm"],["✅","verify"],["🤐","censorship"],["🪢","manipulation"],["📈","trending"]],
spell:[["🗞️","misinformation"],["🔍","distinguish"],["💥","sensational"],["🔫","trigger"],["🧭","misleading"],["🖨️","misprint"],["🧮","algorithm"],["📜","regulation"],["⛔","restriction"],["✅","verify"],["🎭","deception"],["🤐","censorship"],["🪶","subtle"],["♟️","tactic"],["🪞","reflection"]],
speed:[["She lives in Cairo, doesn't she?",true],["She lives in Cairo, isn't she?",false],["I'm right, aren't I?",true],["I'm right, amn't I?",false],["Let's go, shall we?",true],["Let's go, will we?",false],["Nobody came, did they?",true],["Nobody came, didn't they?",false],["There is a problem, isn't there?",true],["There is a problem, isn't it?",false],["He never lies, does he?",true],["He never lies, doesn't he?",false]]};
const TEST={title:"Unit 5 Test",minutes:50,sections:[
{id:"s1",icon:"✌️",title:"Choose TWO correct answers",ar:"اختار إجابتين صح",qs:[
{t:"two",q:"Always verify a story before you share it. The synonyms of \"verify\" are ____ .",o:["check","confirm","ignore","invent","delete"],a:[0,1]},
{t:"two",q:"Advertisers use subtle techniques. The antonyms of \"subtle\" are ____ .",o:["obvious","clear","hidden","delicate","indirect"],a:[0,1]}]},
{id:"s2",icon:"✅",title:"Choose the correct answer",ar:"اختار الإجابة الصحيحة (كلمات وقواعد)",qs:[
{q:"False or inaccurate information is called ____ .",o:["misinformation","regulation","reflection","algorithm"],a:0},
{q:"A set of rules a computer follows to choose content is an ____ .",o:["algorithm","outlet","echo chamber","misprint"],a:0},
{q:"The cropped photo gave a ____ impression of what happened.",o:["misleading","verified","trending","sincere"],a:0},
{q:"Stopping people from publishing certain things is ____ .",o:["censorship","media literacy","reflection","algorithm"],a:0},
{q:"Fear is a common ____ used in fake news.",o:["tactic","misprint","outlet","regulation"],a:0},
{q:"The video was ____ for three days; everyone was talking about it.",o:["trending","subtle","verified","restricted"],a:0},
{q:"She lives in London, ____ ?",o:["doesn't she","isn't she","does she","didn't she"],a:0},
{q:"I'm late, ____ ?",o:["aren't I","amn't I","am I","don't I"],a:0},
{q:"Nobody checked the source, ____ ?",o:["did they","didn't they","did he","does it"],a:0},
{q:"Let's verify the story, ____ ?",o:["shall we","will we","don't we","let's we"],a:0}]},
{id:"s3",icon:"🔄",title:"Grammar: choose the best tag for the situation",ar:"قواعد: أنسب تذييل للموقف",qs:[
{q:"You're not sure if your friend watched the match. You say: ____",o:["You watched the match, didn't you?","You watched the match, did you?","You didn't watch the match, didn't you?","You watched the match, haven't you?"],a:0},
{q:"You want to confirm that your classmate doesn't have a pen: ____",o:["You don't have a pen, do you?","You have a pen, don't you?","You don't have a pen, don't you?","You don't have a pen, haven't you?"],a:0},
{q:"There aren't any reliable sources, ____ ?",o:["are there","aren't there","are they","is it"],a:0}]},
{id:"s4",icon:"📖",title:"Reading",ar:"اقرا وجاوب",passage:["Last month, a message spread quickly on a school WhatsApp group: 'Exams postponed for two weeks because of a new virus!' Within an hour, hundreds of students had stopped studying. Nour, a second-year student, felt suspicious. The message had no official logo, contained two misprints and did not mention any source. She checked the official education website and the school's official page, but she found nothing. Then she called her class teacher, who confirmed that the message was fake. Nour posted the truth in the group and explained how she had verified it. 'If I had believed it, I would have lost two weeks of revision,' she said. Her teacher later asked her to give a short talk about media literacy to the whole school."],qs:[
{q:"What did the fake message claim?",o:["Exams were postponed for two weeks.","School was closed forever.","Exams were cancelled.","A new teacher had arrived."],a:0},
{q:"Which of these is NOT mentioned as a warning sign in the message?",o:["a strange phone number","no source","two misprints","no official logo"],a:0},
{q:"Where did Nour check first?",o:["the official education website and the school's page","a TV channel","her friends","a newspaper"],a:0},
{q:"Who confirmed that the message was fake?",o:["her class teacher","her mother","the headmaster","a journalist"],a:0},
{t:"open",q:"What does Nour's story teach us?",a:"We should not believe or share messages immediately; we should look for warning signs and verify information from official sources first.",m:1}]},
{id:"s5",icon:"🌐",title:"Translation",ar:"الترجمة",qs:[
{q:"Choose the correct Arabic translation: 'Misinformation spreads faster than true news on social media.'",o:["تنتشر المعلومات المضللة أسرع من الأخبار الحقيقية على وسائل التواصل الاجتماعي.","تنتشر الأخبار الحقيقية أسرع من المعلومات المضللة.","لا توجد معلومات مضللة على وسائل التواصل.","يصحح الإعلام الأخبار بسرعة."],a:0},
{q:"Choose the correct English translation: «تحقق من الخبر من أكثر من مصدر قبل أن تنشره.»",o:["Verify the news from more than one source before you share it.","Share the news from one source after you verify it.","Don't share news from any source.","The news verified more than one source."],a:0},
{t:"open",q:"Translate into Arabic: 'Media literacy helps young people think critically.'",a:"يساعد الوعي الإعلامي الشباب على التفكير النقدي.",m:1}]},
{id:"s6",icon:"📕",title:"The Novel",ar:"القصة",qs:[
{q:"Where did the Mongolia stop to take on coal?",o:["at Aden","at Suez","at Brindisi","at Calcutta"],a:0},
{q:"Why was Passepartout driven out of the temple in Bombay?",o:["He went in without taking off his shoes.","He was singing loudly.","He was following Fix.","He had no ticket."],a:0},
{t:"open",q:"What lesson did Passepartout learn in Bombay?",a:"After he entered a temple with his shoes on and was driven out by the angry priests, he learned that travelling the world means respecting other people's traditions, not only seeing new things.",m:1}]},
{id:"s7",icon:"✍️",title:"Writing",ar:"الكتابة",qs:[
{t:"essay",q:"Write an opinion essay (150–180 words) on: 'Should Students Use Mobile Phones at School?' Include an introduction with a thesis, two reasons with evidence, a counter-argument and a conclusion.",a:"Model plan: Hook + background + thesis → Reason 1 + example → Reason 2 + example → Counter-argument + response → Conclusion (summary + final opinion).",m:4}]}]};
window.SCHOOL.sec2.units[5]={n:5,title:"Media Manipulation",ar:"التلاعب الإعلامي",icon:"📺",
 intro:"إزاي الأخبار المزيفة بتنتشر، تنظيم السوشيال ميديا، وأساليب التلاعب بالعقول — مع أسئلة التذييل وحالاتها الخاصة ومقال الرأي.",
 W,X,VOCAB,READING,GRAMMAR,VSTUDY,WRITING,GAMES,TEST};
})();
