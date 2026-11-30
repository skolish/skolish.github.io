/* Skolish — Translation training (original sentences). Grade 1 secondary. */
window.TRANS=window.TRANS||{};
window.TRANS[1]={
title:"Translation Lab",ar:"معمل الترجمة — من الصفر للاحتراف",
rules:[
 ["🧭","Read the whole sentence first","اقرأ الجملة كلها الأول وافهم معناها قبل ما تترجم كلمة كلمة."],
 ["⏳","Tense first","حدّد الزمن: ماضي ولا مضارع ولا مستقبل؟ ده أول حاجة بتفرق بين الاختيارات."],
 ["🚫","Negation","خد بالك من النفي: not / never / no / without — الاختيار اللي بيغيّر النفي غلط."],
 ["👤","Who does what?","مين الفاعل؟ الضمير (he / she / they) لازم يتطابق مع الترجمة."],
 ["🔄","Arabic word order","العربي بيبدأ غالبًا بالفعل: «The students visited the museum» = «زار الطلاب المتحف»."],
 ["📍","There is / There are","تُترجم «يوجد / توجد / هناك» — وفي العكس «يوجد» = There is / There are."],
 ["🧱","Passive voice","المبني للمجهول: «was built» = «بُني / تم بناؤه»."],
 ["🔗","Linking words","because = لأن • although = بالرغم من أن • so = لذلك • however = ومع ذلك."],
 ["🧩","Collocations, not word by word","pay attention = ينتبه • make a decision = يتخذ قرارًا • take care of = يعتني بـ."],
 ["✨","Exam trick","في الاختيارات: استبعد الاختيار اللي غيّر الزمن أو النفي أو الفاعل… الباقي غالبًا واحد بس صح."]
],
levels:[
{id:"t1",icon:"🌱",t:"Level 1 · Basics",ar:"المستوى الأول: الأساسيات (أزمنة ونفي وضمائر)",mcq:[
 {q:"\"My brother works in a hospital.\"",o:["يعمل أخي في مستشفى.","عمل أخي في مستشفى.","سيعمل أخي في مستشفى.","لا يعمل أخي في مستشفى."],a:0},
 {q:"\"We visited Luxor last summer.\"",o:["نزور الأقصر كل صيف.","زرنا الأقصر الصيف الماضي.","سنزور الأقصر الصيف القادم.","لم نزر الأقصر الصيف الماضي."],a:1},
 {q:"\"She will not travel tomorrow.\"",o:["سافرت أمس.","ستسافر غدًا.","لن تسافر غدًا.","لا تسافر أبدًا."],a:2},
 {q:"\"There are many old temples in Aswan.\"",o:["يوجد معبد قديم في أسوان.","توجد معابد قديمة كثيرة في أسوان.","بنى المصريون معابد في أسوان.","لا توجد معابد في أسوان."],a:1},
 {q:"«لا يحب أبي القهوة.»",o:["My father likes coffee.","My father doesn't like coffee.","My father didn't drink coffee.","My father won't drink coffee."],a:1},
 {q:"«كانت الطالبات يذاكرن عندما انقطعت الكهرباء.»",o:["The students study when the power goes off.","The students were studying when the power went off.","The students studied after the power went off.","The students will study when the power goes off."],a:1},
 {q:"\"They are playing football now.\"",o:["يلعبون كرة القدم الآن.","لعبوا كرة القدم أمس.","سيلعبون كرة القدم غدًا.","لا يلعبون كرة القدم."],a:0},
 {q:"«سوف نساعد جيراننا.»",o:["We helped our neighbours.","We will help our neighbours.","Our neighbours help us.","We don't help our neighbours."],a:1}],
 write:[
 {q:"My sister reads a story every night.",a:"تقرأ أختي قصة كل ليلة.",d:"en"},
 {q:"ذهبنا إلى المتحف المصري الكبير.",a:"We went to the Grand Egyptian Museum.",d:"ar"},
 {q:"There is a big park near our school.",a:"توجد حديقة كبيرة بالقرب من مدرستنا.",d:"en"},
 {q:"لم يحضر أحمد الاجتماع أمس.",a:"Ahmed didn't attend the meeting yesterday.",d:"ar"}]},
{id:"t2",icon:"📚",t:"Level 2 · Unit sentences",ar:"المستوى التاني: جمل على مواضيع الوحدات",mcq:[
 {q:"\"Egypt's heritage attracts millions of tourists every year.\"",o:["يجذب تراث مصر ملايين السائحين كل عام.","زار ملايين السائحين تراث مصر العام الماضي.","تراث مصر لا يجذب السائحين.","يجب أن نحافظ على تراث مصر."],a:0},
 {q:"«يجب أن نحافظ على آثارنا للأجيال القادمة.»",o:["We must protect our monuments for future generations.","Our monuments were protected by old generations.","We don't have to protect our monuments.","Future generations built our monuments."],a:0},
 {q:"\"Volunteering helps young people build their confidence.\"",o:["يساعد الشباب المتطوعين في بناء المنازل.","يساعد التطوع الشباب على بناء ثقتهم بأنفسهم.","لا يثق الشباب في التطوع.","تطوّع الشباب لبناء مدرسة."],a:1},
 {q:"«لا يجب عليك أن تدفع؛ هذه الخدمة مجانية.»",o:["You mustn't pay; this service is free.","You don't have to pay; this service is free.","You must pay for this service.","You paid for a free service."],a:1},
 {q:"\"If you share fake news, you will harm many people.\"",o:["إذا شاركت أخبارًا كاذبة، فستؤذي كثيرًا من الناس.","شارك الناس الأخبار الكاذبة فتأذّوا.","لو كنت شاركت أخبارًا كاذبة لأذيت الناس.","الأخبار الكاذبة لا تؤذي أحدًا."],a:0},
 {q:"«لو كنت مكانك، لتأكدت من المصدر أولًا.»",o:["If I am you, I will check the source first.","If I were you, I would check the source first.","I checked the source because I was you.","You should be me and check the source."],a:1},
 {q:"\"We decided to reduce plastic waste at school.\"",o:["قررنا تقليل النفايات البلاستيكية في المدرسة.","قرّرت المدرسة زيادة البلاستيك.","نقلل النفايات البلاستيكية في البيت.","لم نقرر شيئًا بشأن البلاستيك."],a:0},
 {q:"«أتطلع إلى زيارة محطة الطاقة الشمسية.»",o:["I look forward to visit the solar station.","I look forward to visiting the solar station.","I visited the solar station forward.","I am looking the solar station."],a:1},
 {q:"\"Technology has made learning languages easier.\"",o:["جعلت التكنولوجيا تعلم اللغات أسهل.","تعلم اللغات صعب بدون تكنولوجيا فقط.","ستجعل اللغات التكنولوجيا أسهل.","لم تساعد التكنولوجيا في تعلم اللغات."],a:0},
 {q:"«لدي قليل من الوقت، لذلك سأساعدك.»",o:["I have little time, so I can't help you.","I have a little time, so I will help you.","I have a few time to help you.","I had no time to help you."],a:1},
 {q:"\"She is an engineer in a big company.\"",o:["هي مهندسة في شركة كبيرة.","هي تريد أن تصبح مهندسة.","الشركة الكبيرة يملكها مهندس.","كانت مهندسة في شركة صغيرة."],a:0},
 {q:"«يجب أن تكون سيرتك الذاتية مختصرة وواضحة.»",o:["Your CV should be concise and clear.","Your CV was long and unclear.","You must write a long CV.","Clear CVs are never concise."],a:0}],
 write:[
 {q:"The Grand Egyptian Museum is one of the largest museums in the world.",a:"يُعد المتحف المصري الكبير واحدًا من أكبر المتاحف في العالم.",d:"en"},
 {q:"يجب علينا ألا نهدر المياه.",a:"We mustn't waste water.",d:"ar"},
 {q:"Unless you check the facts, you may believe rumours.",a:"ما لم تتأكد من الحقائق، فقد تصدق الشائعات.",d:"en"},
 {q:"تساعدنا التطبيقات التفاعلية على تحسين النطق.",a:"Interactive applications help us improve our pronunciation.",d:"ar"}]},
{id:"t3",icon:"🏆",t:"Level 3 · Exam level",ar:"المستوى التالت: مستوى الامتحان والاحتراف",mcq:[
 {q:"\"Although the old man was exhausted, he refused to give up.\"",o:["لأن الرجل العجوز كان مرهقًا، استسلم.","على الرغم من أن الرجل العجوز كان مرهقًا، فإنه رفض الاستسلام.","كان الرجل العجوز مرهقًا لذلك لم يرفض شيئًا.","رفض الرجل العجوز أن يكون مرهقًا."],a:1},
 {q:"\"The pyramids were built more than four thousand years ago.\"",o:["بنى المصريون الأهرامات منذ أربعمائة عام.","بُنيت الأهرامات منذ أكثر من أربعة آلاف عام.","ستُبنى الأهرامات بعد أربعة آلاف عام.","لم تُبنَ الأهرامات في مصر."],a:1},
 {q:"«لم يكن لدى الشركة خيار سوى تقليل استهلاك الكهرباء.»",o:["The company had no choice but to reduce its electricity consumption.","The company chose to increase its electricity consumption.","The company has many choices to save electricity.","Electricity consumption reduced the company."],a:0},
 {q:"\"A man can be destroyed but not defeated.\"",o:["يمكن تدمير الإنسان لكن لا يمكن هزيمته.","يستطيع الإنسان أن يدمر ويهزم.","لا يمكن تدمير الإنسان أبدًا.","هُزم الإنسان ودُمّر."],a:0},
 {q:"«كلما قرأت أكثر، زادت حصيلتك اللغوية.»",o:["The more you read, the richer your vocabulary becomes.","You read more because your vocabulary is rich.","Reading more is not useful for vocabulary.","The most you read, the most vocabulary."],a:0},
 {q:"\"Not only does recycling save energy, but it also reduces pollution.\"",o:["لا يوفر التدوير الطاقة ولا يقلل التلوث.","لا يوفر التدوير الطاقة فحسب، بل يقلل التلوث أيضًا.","يزيد التدوير التلوث ويوفر الطاقة.","التلوث يوفر الطاقة عند التدوير."],a:1},
 {q:"«لو كان قد تحقق من الرابط، لما خسر أمواله.»",o:["If he checks the link, he won't lose his money.","If he had checked the link, he wouldn't have lost his money.","He checked the link and lost his money.","If he checked the link, he would lose his money."],a:1},
 {q:"\"It is our responsibility to protect public property.\"",o:["حماية الممتلكات العامة مسؤوليتنا.","الممتلكات العامة تحمينا.","ليس من مسؤوليتنا حماية الممتلكات.","تم بيع الممتلكات العامة."],a:0}],
 write:[
 {q:"If we work together, we can make our neighbourhood cleaner and greener.",a:"إذا عملنا معًا، يمكننا أن نجعل حينا أنظف وأكثر خضرة.",d:"en"},
 {q:"على الرغم من صعوبة تعلم لغة جديدة، فإنه يفتح أمامنا أبوابًا كثيرة.",a:"Although learning a new language is difficult, it opens many doors for us.",d:"ar"},
 {q:"Santiago respected the marlin because it was strong and noble.",a:"احترم سانتياجو سمكة المارلين لأنها كانت قوية ونبيلة.",d:"en"},
 {q:"يجب على الشباب أن يتحققوا من الأخبار قبل نشرها على وسائل التواصل الاجتماعي.",a:"Young people should check news before sharing it on social media.",d:"ar"}]}
]};

/* ---------- view ---------- */
function trWrite(it,id){return `<div class="card pad trw" style="margin-top:10px">
 <div class="ar" style="font-size:13px;color:var(--mut);font-weight:700">${it.d==='en'?'ترجم إلى العربية':'Translate into English'}</div>
 <div style="font-weight:800;font-size:17px;margin:6px 0 8px;${it.d==='en'?'direction:ltr;text-align:left':'direction:rtl'}">${esc(it.q)}</div>
 <textarea class="essay" style="min-height:70px;direction:${it.d==='en'?'rtl':'ltr'}" id="tw-${id}" placeholder="${it.d==='en'?'اكتب ترجمتك هنا…':'Write your translation here…'}" oninput="const b=this.closest('.trw').querySelector('.mdlbtn');b.disabled=this.value.trim().split(/\\s+/).length<3"></textarea>
 <div class="row"><span class="ar" style="font-size:12px;color:var(--mut)">اكتب ترجمتك الأول، وبعدين قارن</span><span style="flex:1"></span><button class="btn b-soft mdlbtn" disabled onclick="this.closest('.trw').querySelector('.mdl').classList.remove('hide');this.remove();done(1,'tr')">👀 شوف الترجمة المقترحة</button></div>
 <div class="mdl hide fb" style="margin-top:8px;${it.d==='en'?'direction:rtl':'direction:ltr;text-align:left'}"><b>✔ ${it.d==='en'?'الترجمة المقترحة':'Model translation'}</b><p style="margin:6px 0">${esc(it.a)}</p></div></div>`;}
function vTranslation(g){g=g||1;CUR=1;const T=window.TRANS[g];if(!T)return go('home');Object.keys(S).forEach(k=>delete S[k]);
 page('🔤 '+T.title,T.ar,`<div class="sub">📏 Rules <small>قواعد الترجمة الذهبية</small></div>
 <div class="uses" style="grid-template-columns:repeat(2,1fr)">${T.rules.map(r=>`<div class="use"><div class="e">${r[0]}</div><b>${r[1]}</b><div class="ar">${r[2]}</div></div>`).join('')}</div>
 ${T.levels.map(L=>`<div class="sub" style="margin-top:22px">${L.icon} ${L.t} <small>${L.ar}</small></div>
  ${makeEx(L.id,L.icon,{type:'mcq',title:'Choose the correct translation',ar:'اختار الترجمة الصحيحة — زي سؤال الامتحان',items:L.mcq},L.id)}
  <div class="ar" style="margin:14px 2px 0;font-weight:800;color:var(--g7)">✍️ اكتب الترجمة بنفسك</div>
  ${L.write.map((it,i)=>trWrite(it,L.id+'w'+i)).join('')}`).join('')}`);}
