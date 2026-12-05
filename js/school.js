/* ===== Skolish · app (grades → units → sections) ===== */
const DG=[2,3,4,9].includes(window.SKG)?window.SKG:1;const LVL={1:'sec1',2:'sec2',3:'sec3',4:'bac2',9:'prep3'}[DG];const G=window.SCHOOL[LVL]||{units:{},soon:[],all:[]}, UNITS={};const UK=n=>({1:'u',2:'s2u',3:'s3u',4:'b4u',9:'p3u'}[DG])+n;const DB={1:'',2:'s2/',3:'s3/',4:'b4/',9:'p3/'}[DG];const DGOF=g=>[2,3,4,9].includes(g)?g:1;
Object.keys(G.units).forEach(n=>UNITS[n]=G.units[n]);
let CUR=1;const UNIT_LIST=Object.keys(UNITS).map(Number);const SPR=n=>DG!==1&&n>0&&n<8?DG*10+n:n;
const PK=()=>({ch:'img/foxy-head.png'}),LV=()=>({chn:'Foxy'});
const DISCLAIMER=`<div class="disc"><div class="dh"><img src="img/icon-192.png" alt=""><b>قبل ما نبدأ 📌</b></div>
<p><b>Skolish</b> أداة مساعدة للتدريب، بتساعدك تحفظ كلمات المنهج، وتتقن الجرامر، وتتدرب على القراءة والكتابة والترجمة بطريقة ممتعة وسهلة.</p>
<ul><li>التطبيق <b>لا يغني</b> عن كتاب المدرسة ولا عن الكتب والملخصات والامتحانات المعتمدة؛ اعتمد عليها في مذاكرتك الأساسية واستخدم Skolish للتمرين والإتقان.</li>
<li>Skolish تطبيق <b>مستقل</b>، ومش تابع لأي جهة رسمية أو تعليمية أو دار نشر، ومش معتمد من أي جهة.</li>
<li>كل النصوص والأسئلة والمحادثات والفيديوهات في التطبيق <b>من إعداد فريق Skolish</b>، مستوحاة من موضوعات المنهج.</li></ul>
<p class="en">Skolish is an independent practice tool. It does not replace your school book or any approved study materials, and it is not affiliated with any official body.</p></div>`;

const VP=()=>DB+(CUR===1&&DG===1?'':'u'+CUR+'-');const VIDEO={get convo(){return 'video/'+DB+'u'+CUR+'-convo.mp4'},w:i=>`video/${VP()}w${i}.mp4`,get wx(){return `video/${VP()}wx.mp4`},g:id=>`video/${DB}${id}.mp4`};
const CV=()=>(window.CONVOS&&CONVOS[CUR])||CONVO;
const WIMG=k=>'img/w/'+encodeURIComponent(k.replace(/ /g,'-'))+'.webp';
const img=(k,cls)=>`<img class="${cls||''}" src="${WIMG(k)}" alt="" loading="lazy">`;
/* ---------- local profile ---------- */
const PKEY='lps_profile_v2';let PROFILE=null;
try{PROFILE=JSON.parse(localStorage.getItem(PKEY)||'null');}catch(e){}
function psave(){try{localStorage.setItem(PKEY,JSON.stringify(PROFILE));}catch(e){}try{CLOUD.saveProg(PROFILE);}catch(e){}}
const API={saveProg:psave};
function prog(n){PROFILE.prog=PROFILE.prog||{};PROFILE.prog[UK(n)]=PROFILE.prog[UK(n)]||{};return PROFILE.prog[UK(n)];}
function unitActs(n){const u=UNITS[n];const a=['cv','cvq','cvf','voc','wp','xw','xp','vs'];u.READING.forEach(r=>a.push(r.id));u.GRAMMAR.forEach(g=>a.push(g.id));a.push('wr','game','test');return a;}
function done(n,a){if(!PROFILE||!a)return;const p=prog(n);a.split(',').forEach(x=>{if(!p[x]){p[x]=1;addXP(5);}});psave();updateProg(n);}
function pct(n){const p=prog(n);const A=unitActs(n);return Math.round(A.filter(a=>p[a]).length/A.length*100);}
function updateProg(n){$$('[data-prog]').forEach(b=>{const k=+b.dataset.prog;b.style.width=pct(k)+'%';});$$('[data-progt]').forEach(b=>{const k=b.dataset.progt;b.textContent=(k==='all'?pct(1):pct(+k))+'%';});
 $$('.sec-h .done').forEach(d=>{const acts=d.dataset.act.split(',');const ok=acts.every(a=>prog(CUR)[a]);d.textContent=ok?'✅':'⬜';d.classList.toggle('on',ok);});}
function addXP(n){PROFILE.xp=(PROFILE.xp||0)+n;const t=new Date().toDateString();if(PROFILE.last!==t){const y=new Date(Date.now()-864e5).toDateString();PROFILE.streak=PROFILE.last===y?(PROFILE.streak||0)+1:1;PROFILE.last=t;}psave();}
function vocabSeen(){done(CUR,'voc');}
function mistake(q,ok){PROFILE.mist=PROFILE.mist||[];const id=q.q+'|'+(q.o||[]).slice().sort().join();PROFILE.mist=PROFILE.mist.filter(m=>m.id!==id);if(!ok)PROFILE.mist.push({id,q});if(PROFILE.mist.length>120)PROFILE.mist.shift();psave();}
const CHEER=['🔥 Excellent!','🌟 Perfect!','💪 Great job!','🎉 Brilliant!','👏 Well done!','🚀 Amazing!'];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
/* ---------- router ---------- */
addEventListener('hashchange',render);
function go(v){if(location.hash==='#'+v)render();else location.hash=v;}
function render(){stopAll();hidePop();closeModal();loadSprite(0);const v=(location.hash||'').slice(1);
 if(CLOUD.ok){if(!CLOUD.user)return vWelcome();if(!CLOUD.doc&&!CLOUD.isOwner())return vRegister();if(!CLOUD.anyGranted())return vWait();
   const nm=(CLOUD.doc&&CLOUD.doc.name)||(CLOUD.user.displayName||'Student');if(!PROFILE||PROFILE.uid!==CLOUD.user.uid){const old=PROFILE&&!PROFILE.uid?PROFILE:{};PROFILE=Object.assign({xp:0,streak:1,last:new Date().toDateString(),prog:{},tests:{},mist:[]},old,CLOUD.doc&&CLOUD.doc.prog?{prog:CLOUD.doc.prog,tests:CLOUD.doc.tests||{},xp:CLOUD.doc.xp||0,streak:CLOUD.doc.streak||1}:{},{uid:CLOUD.user.uid,name:nm,grade:'sec'+((CLOUD.doc&&CLOUD.doc.grade)||1)});psave();}}
 else if(!PROFILE)return vWelcome();
 if(v&&!['home','me','about'].includes(v)&&termLocked()){if(location.hash!=='#home')history.replaceState(null,'','#home');return vHome();}
 {const m=v.match(/^unit-(\d)(?:\/(\w+))?$/);if(m&&UNITS[+m[1]])return vUnit(+m[1],m[2]||'');}
 if(v==='translation')return vTranslation(DG);
 if(v==='novel')return vNovel();
 if(v==='novel-test')return vNovelTest();
 {const nm=v.match(/^novel-(\d)$/);if(nm)return vNovelCh(+nm[1]);}
 if(v==='writing')return vWriting();
 if(v==='mistakes')return vMistakes();
 if(v==='me')return vMe();
 if(v==='exams')return vExams();
 if(v==='about')return page('📌 About Skolish','تنويه وعن التطبيق',DISCLAIMER+'<div class="duo" style="margin-top:14px"><img src="img/foxy-thumb.png" alt="Foxy"></div>');
 return vHome();}
function topBar(back){const ini=(PROFILE?PROFILE.name:'?').trim().charAt(0).toUpperCase();
 return `<header class="top"><div class="in">${back?`<button class="pill p-mint" onclick="go('home')">← الرئيسية</button>`:''}
  <a class="logo" href="#home"><span class="sklogo" aria-label="Skolish">${'Skolish'.split('').map((c,i)=>`<i style="--i:${i}">${c}</i>`).join('')}</span></a><span class="sp"></span>
  ${CLOUD.ok&&(CLOUD.isOwner()||CLOUD.staff)?`<a class="pill admbtn" href="admin.html" title="لوحة التحكم">🛡️ <span>الأدمن</span></a>`:''}<span class="pill p-or">🔥 ${PROFILE.streak||0}</span><span class="pill p-g">⭐ ${PROFILE.xp||0}</span><button class="avatar" title="حسابي" onclick="go('me')">${esc(ini)}</button></div></header>`;}
/* ---------- welcome ---------- */
function vWelcome(){
 if(!CLOUD.ok){app.innerHTML=`<div class="auth"><div class="box"><div class="duo"><img src="img/foxy-think.png" alt="Foxy"></div><span class="sklogo big" aria-label="Skolish">${'Skolish'.split('').map((c,i)=>`<i style="--i:${i}">${c}</i>`).join('')}</span><p class="ar" style="font-weight:800;margin:14px 0">⚠️ مش قادرين نوصل للسيرفر. اتأكد إن النت شغال وجرّب تاني.</p><button class="btn b-g" style="width:100%;justify-content:center" onclick="location.reload()">🔄 حاول تاني</button></div></div>`;return;}
 app.innerHTML=`<div class="auth"><div class="box"><div class="duo"><img src="img/foxy-fun.png" alt="Foxy"></div>
 <span class="sklogo big" aria-label="Skolish">${'Skolish'.split('').map((c,i)=>`<i style="--i:${i}">${c}</i>`).join('')}</span><div class="en" style="font-weight:700;color:var(--mut);margin:2px 0 8px;letter-spacing:.3px">Learn · Practice · Play · Improve</div><div class="ar" style="font-weight:800;color:var(--mut);margin-bottom:14px">أنا فوكسي 🦊 — هذاكر معاك إنجليزي الثانوية العامة خطوة بخطوة!</div>
 ${DISCLAIMER}<label class="agree ar"><input type="checkbox" id="ok"> قرأت التنويه وفهمته</label>
 <button class="btn gbtn" id="go"><img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="">سجّل دخول بحساب جوجل (Gmail)</button></div></div>`;
 $('#go').onclick=async()=>{if(!$('#ok').checked){toast('📌 اقرا التنويه وعلّم على «فهمته»');return;}await CLOUD.google();};}
function vRegister(){const u=CLOUD.user;
 app.innerHTML=`<div class="auth"><div class="box"><div class="duo"><img src="img/foxy-cando.png" alt="Foxy"></div><span class="sklogo big" aria-label="Skolish">${'Skolish'.split('').map((c,i)=>`<i style="--i:${i}">${c}</i>`).join('')}</span>
 <h2 class="ar" style="margin:10px 0 4px">خطوة أخيرة 👋</h2><p class="ar" style="color:var(--mut);font-weight:700;margin-bottom:12px">اكتب بياناتك علشان الأدمن يفعّلك</p>
 <label class="fld"><span>الجيميل</span><input value="${esc(u.email)}" disabled dir="ltr"></label>
 <label class="fld"><span>اسمك بالكامل</span><input id="nm" placeholder="اكتب اسمك" maxlength="40" value="${esc(u.displayName||'')}"></label>
 <label class="fld"><span>سنتك</span><select id="gr" class="inp"><option value="9">تالتة إعدادي</option><option value="1" selected>أولى ثانوي</option><option value="2">تانية ثانوي عام</option><option value="4">تانية بكالوريا</option><option value="3">تالتة ثانوي عام</option></select></label>
 <label class="fld"><span>الترم</span><select id="tm" class="inp"><option value="1">الترم الأول</option><option value="2">الترم التاني</option></select></label>
 <label class="fld"><span>رقم الموبايل / واتساب (اختياري)</span><input id="ph" placeholder="01xxxxxxxxx" maxlength="15" dir="ltr" inputmode="tel"></label>
 <button class="btn b-g" style="width:100%;justify-content:center;font-size:17px" id="go">ابعت طلب التفعيل ✅</button>
 <button class="btn b-soft" style="width:100%;justify-content:center;margin-top:8px" onclick="CLOUD.logout()">↩️ حساب تاني</button></div></div>`;
 $('#go').onclick=async()=>{const n=$('#nm').value.trim();if(n.length<3){toast('✍️ اكتب اسمك بالكامل');return;}$('#go').disabled=true;try{await CLOUD.register(n,$('#gr').value,$('#ph').value.trim(),$('#tm').value);render();}catch(e){toast('⚠️ حصلت مشكلة ('+(e.code||e.message||'')+')، جرّب تاني');$('#go').disabled=false;console.warn(e);}};}
function vWait(){const d=CLOUD.doc||{},rej=d.status==='rejected';const wa=WAN();const gn=({9:'تالتة إعدادي',1:'أولى ثانوي',2:'تانية ثانوي عام',4:'تانية بكالوريا',3:'تالتة ثانوي عام'}[d.grade||1]||'أولى ثانوي')+' – '+(d.term===2?'الترم التاني':'الترم الأول');
 app.innerHTML=`<div class="auth"><div class="box"><div class="duo"><img src="img/${rej?'foxy-think':'foxy-book'}.png" alt="Foxy"></div><span class="sklogo big" aria-label="Skolish">${'Skolish'.split('').map((c,i)=>`<i style="--i:${i}">${c}</i>`).join('')}</span>
 <h2 class="ar" style="margin:12px 0 6px">${rej?'طلبك محتاج مراجعة ⚠️':'طلبك وصل ✅'}</h2>
 <p class="ar" style="font-weight:700;color:var(--mut);line-height:1.8">أهلاً <b>${esc(d.name||'')}</b>! ${rej?'كلّم الأدمنز علشان نراجع طلبك.':`طلب تفعيل <b>${gn}</b> مستني موافقة الأدمن. لو حابب تشترك وتفعّل حسابك، كلّم الأدمنز وابعتلهم الجيميل بتاعك.`}</p>
 <div class="card" style="padding:12px;margin:12px 0;direction:ltr;font-weight:800">${esc(CLOUD.user.email)}</div>
 ${wa.map(n=>`<a class="btn b-g" style="width:100%;justify-content:center;margin-top:8px;background:#25D366!important;box-shadow:0 3px 0 #1a9e4b!important" target="_blank" href="https://wa.me/${waNum(n)}?text=${encodeURIComponent('عايز أفعّل Skolish ('+gn+') — '+CLOUD.user.email)}">💬 واتساب ${esc(n)}</a>`).join('')}
 <button class="btn b-soft" style="width:100%;justify-content:center;margin-top:10px" id="rf">🔄 اتفعّلت؟ اضغط هنا</button>
 <button class="btn b-soft" style="width:100%;justify-content:center;margin-top:8px" onclick="CLOUD.logout()">↩️ تسجيل خروج</button></div></div>`;
 $('#rf').onclick=async()=>{await CLOUD.refresh();if(CLOUD.anyGranted())render();else toast('لسه مستني الموافقة ⏳');};}
/* ---------- years & terms ---------- */
const ADMIN_WA=['01080402572'];function WAN(){const l=((CLOUD.pub&&CLOUD.pub.whatsapp)||[]).filter(Boolean);return l.length?l:ADMIN_WA;}function waNum(n){n=String(n).replace(/\D/g,'');return n.startsWith('0')?'2'+n:n;}
const YEARS=[[9,'تالتة إعدادي','📒'],[1,'أولى ثانوي','📘'],[2,'تانية ثانوي عام','📗'],[4,'تانية بكالوريا','📙'],[3,'تالتة ثانوي عام','📕']];
const READY={'1_1':true,'4_1':!!(window.SCHOOL&&window.SCHOOL.bac2&&window.SCHOOL.bac2.ready),'3_1':!!(window.SCHOOL&&window.SCHOOL.sec3&&window.SCHOOL.sec3.ready),'9_1':!!(window.SCHOOL&&window.SCHOOL.prep3&&window.SCHOOL.prep3.ready),'2_1':!!(window.SCHOOL&&window.SCHOOL.sec2&&window.SCHOOL.sec2.ready)};/* محتوى منشور */
function RDY(k){return !!(READY[k]||(((k==='4_1'&&window.SCHOOL.bac2)||(k==='3_1'&&window.SCHOOL.sec3)||(k==='9_1'&&window.SCHOOL.prep3)||(k==='2_1'&&window.SCHOOL.sec2))&&CLOUD.ok&&CLOUD.user&&(CLOUD.isOwner()||CLOUD.staff)));}
const YN=g=>(YEARS.find(y=>y[0]===g)||YEARS[0])[1],TN=t=>t===2?'الترم التاني':'الترم الأول';
function acc(g,t){return !CLOUD.ok||CLOUD.granted(g,t);}
function getSel(){let s=null;try{s=JSON.parse(localStorage.getItem('sk_sel')||'null')}catch(e){}
 if(!s||!YEARS.some(y=>y[0]===s.g)){const d=CLOUD.doc||{};let g=d.grade||1,t=d.term||1;
  for(const y of YEARS)for(const tt of [1,2])if(acc(y[0],tt)&&RDY(y[0]+'_'+tt)){g=y[0];t=tt;break;}
  s={g,t};if(DGOF(g)!==DG){try{localStorage.setItem('sk_sel',JSON.stringify(s))}catch(e){}location.reload();}}
 return s;}
function setSel(g,t){try{localStorage.setItem('sk_sel',JSON.stringify({g,t}))}catch(e){}if(DGOF(g)!==DG){location.hash='home';location.reload();return;}render();}
function termLocked(){const s=getSel();return DGOF(s.g)!==DG||!(RDY(s.g+'_'+s.t)&&acc(s.g,s.t));}
function yearTermUI(s){return `<div class="yrs">${YEARS.map(y=>`<button class="yr ${s.g===y[0]?'on':''}" onclick="setSel(${y[0]},1)">${y[2]} ${y[1]}</button>`).join('')}</div>
 <div class="terms">${[1,2].map(t=>{const a=acc(s.g,t),r=RDY(s.g+'_'+t);const st=!r?'⏳ قريبًا':a?'✅ مشترك':'🔒 مش مشترك';
  return `<button class="term ${s.t===t?'on':''} ${r&&a?'ok':''}" onclick="setSel(${s.g},${t})"><span class="ti">${t===1?'1️⃣':'2️⃣'}</span><b>${TN(t)}</b><small>${st}</small></button>`;}).join('')}</div>`;}
function lockedPanel(s){const r=RDY(s.g+'_'+s.t),a=acc(s.g,s.t);const wa=WAN();
 return `<div class="card pad lockp"><img src="img/${r?'foxy-think':'foxy-book'}.png" alt=""><h3 class="fred">${YN(s.g)} · ${TN(s.t)}</h3>
 <p class="ar">${!r?(a?'إنت مشترك ✅ — المحتوى بيتجهّز وهينزل قريب جدًا 🚀':'المحتوى ده بيتجهّز وهينزل قريب جدًا 🚀 — والترم ده اشتراكه لوحده، تقدر تحجزه من دلوقتي: كلّم الأدمن على واتساب.'):'الترم ده محتاج اشتراك لوحده. كلّم الأدمن على واتساب وابعتله الجيميل بتاعك علشان يفعّله.'}</p>
 ${!a?wa.map(n=>`<a class="btn b-g" style="background:#25D366!important;box-shadow:0 3px 0 #1a9e4b!important" target="_blank" href="https://wa.me/${waNum(n)}?text=${encodeURIComponent('عايز أشترك في Skolish ('+YN(s.g)+' – '+TN(s.t)+') — '+((CLOUD.user&&CLOUD.user.email)||''))}">💬 واتساب ${esc(n)}</a>`).join(' '):''}</div>`;}
/* ---------- home ---------- */
function vHome(){const first=PROFILE.name.split(' ')[0];const tb=(PROFILE.tests||{})[UK(1)];const SEL=getSel(),LOCK=termLocked();
 app.innerHTML=topBar()+`<main class="wrapc">${yearTermUI(SEL)}
 <section class="hero"><div class="tx"><span class="lv">${YN(SEL.g)} · ${TN(SEL.t)}</span><h1>Hi, <span>${esc(first)}</span>! 👋</h1>
  <p class="ar">${rnd(['النهارده درس واحد يقربك من الدرجة النهائية 🎯','كمّل السلسلة 🔥 وما تكسرهاش!','كل تمرين بتحله = نقطة أقرب للـ 100% 💪'])}</p>
  <div class="stats3"><div class="stat"><b data-progt="all">0%</b><small>تقدّم الترم</small></div><div class="stat"><b>${tb?tb.best+'%':'—'}</b><small>امتحان الوحدة ١</small></div><div class="stat"><b>${(PROFILE.mist||[]).length}</b><small>بنك الأخطاء</small></div></div></div>
  <div class="bubble">Hi! I'm <b>Foxy</b> 🦊<br>Let's make studying fun!</div><img class="ch" src="img/foxy-fun.png" alt="Foxy" data-say="Hi! I'm Foxy. Let's make studying fun!"></section>
 ${LOCK?lockedPanel(SEL):`
 <h2 class="fred" style="color:var(--g7);margin:20px 0 4px">📚 Units <span class="ar" style="font-size:15px;color:var(--mut)">· وحدات الترم الأول</span></h2>
 <div class="ugrid">${(G.all||[1,2,3,4,5,6]).map(n=>{const u=UNITS[n],s=G.soon.find(x=>x[0]===n)||[n,'Coming soon','قريبًا','⏳'];const open=!!u;const t=open?u.title:s[1],ar=open?u.ar:s[2],ic=open?u.icon:s[3];
  return `<${open?'a':'div'} class="ucard ${open?'open':'lock'}" ${open?`href="#unit-${n}"`:`onclick="toast('🚀 الوحدة ${n} جاية قريب جدًا')"`}><div class="ucov" style="background-image:url(img/${DB}u${n}.jpg)"><span>${ic}</span></div><div class="num">UNIT ${n}</div><h3>${t}</h3><div class="ar">${ar}</div>${open?`<div class="bar"><i data-prog="${n}" style="width:${pct(n)}%"></i></div><div class="pc">${pct(n)}% done${tb?` · 📝 ${tb.best}%`:''}</div>`:'<div class="pc">🔒 قريبًا</div>'}</${open?'a':'div'}>`;}).join('')}</div>
 <div class="bigcards">
  <div class="bc bc-trans"><h3>🔤 Translation Lab</h3><p class="ar">الترجمة من الصفر للاحتراف: قواعد + جمل بنفس شكل أسئلة التقييمات والامتحان + اكتب ترجمتك وقارنها بالمقترحة.</p><a class="btn b-g" href="#translation">▶ ابدأ التدريب</a></div>
  <div class="bc bc-novel"><h3>📕 ${NOVEL.title}</h3><p class="ar">القصة المقررة: ${NOVEL.CH.length} فصول بفيديوهات تعيشك أجواء القصة + ملخص + كلمات + أسئلة بنظام الامتحان.</p><a class="btn b-g" href="#novel">▶ افتح القصة</a></div>
  <div class="bc bc-exam"><h3>📝 Full Exams</h3><p class="ar">٨ امتحانات كاملة على المنهج بنفس مواصفات الورقة الرسمية (٣٠ درجة) — بتفتح مع اكتمال الوحدات.</p><a class="btn b-lime" href="#exams">▶ الامتحانات</a><div class="em">🎯</div></div>
  <div class="bc bc-game"><h3>✍️ Writing Lab</h3><p class="ar">من الجملة للمقال والإيميل والترجمة — خطوة بخطوة.</p><a class="btn b-lime" href="#writing">ادخل المعمل</a><div class="em">🖊️</div></div>
  <div class="bc bc-me"><h3>🧩 Mistakes Bank</h3><p class="ar">كل سؤال غلطت فيه بيتسجل هنا لحد ما تحله صح.</p><a class="btn b-lime" href="#mistakes">راجع أخطاءك</a><div class="em">🧠</div></div>
  <div class="bc bc-cert"><h3>📈 My Progress</h3><p class="ar">نقطك، سلسلة أيامك، ونتايج امتحاناتك — وتقرير لولي الأمر.</p><a class="btn b-w" href="#me">حسابي</a><div class="em">🏅</div></div></div>`}
 <div class="foot"><span class="sklogo" aria-label="Skolish">${'Skolish'.split('').map((c,i)=>`<i style="--i:${i}">${c}</i>`).join('')}</span>Learn. Practice. Play. Improve.<br><a href="#about" class="ar">تنويه وعن التطبيق</a></div></main>`;updateProg();}
/* ---------- extra exercise types: two-of-five, spelling, open answers ---------- */
const OPN={};
function twoInner(id,d){return d.items.map((it,i)=>`<div class="it"><span class="qn">${i+1}.</span><span class="qt">${T(it.q)}</span><span class="opts">${it.o.map((o,k)=>`<button class="opt" data-two="${id}" data-i="${i}" data-k="${k}">${esc(o)}</button>`).join('')}</span><span class="mark" id="mk-${id}-${i}"></span></div>`).join('')+`<div class="ex-foot"><span class="ar" style="color:var(--mut);font-size:13px;margin-inline-end:auto">✌️ اختار إجابتين</span><button class="btn b-soft" onclick="resetEx('${id}')">↻ Try again</button></div>`;}
function spellInner(id,d){return d.items.map((it,i)=>`<div class="it"><span class="qn">${i+1}.</span><span class="pic">${img(it.w,'sp-img')}</span><button class="spk" data-say="${esc(it.w)}">🔊</button><span class="qt"><input class="fillin" data-sp="${id}" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="spell it…"></span><span class="mark" id="mk-${id}-${i}"></span></div>`).join('')+`<div class="ex-foot"><button class="btn b-g" onclick="checkSpell('${id}')">✔ Check</button><button class="btn b-soft" onclick="resetEx('${id}')">↻</button></div>`;}
function openInner(id,d){return d.items.map((it,i)=>`<div class="it" style="flex-wrap:wrap"><span class="qn">${i+1}.</span><span class="qt" style="flex:1 1 70%">${T(it.q)}</span><textarea class="essay" style="min-height:80px;margin:8px 0" id="op-${id}-${i}" placeholder="${/Arabic/.test(it.q)?'اكتب الترجمة…':'Write a full answer…'}"></textarea><div style="width:100%"><button class="btn b-soft" onclick="if(($('#op-${id}-${i}').value.trim().split(/\\s+/).filter(Boolean).length)<3){toast('✍️ جاوب الأول، وبعدين شوف الإجابة المقترحة');return;}showModel('${id}',${i})">👀 شوف الإجابة المقترحة</button><div id="md-${id}-${i}"></div></div></div>`).join('');}
const _innerOf=innerOf;innerOf=function(id,d){return d.type==='two'?twoInner(id,d):d.type==='spell'?spellInner(id,d):d.type==='open'?openInner(id,d):_innerOf(id,d);};
function checkSpell(id){const d=EXD[id];if(S[id].ans)return;$$(`[data-sp="${id}"]`).forEach(inp=>{const i=+inp.dataset.i,it=d.items[i];const ok=norm(inp.value.trim())===norm(it.w);inp.classList.add(ok?'ok':'bad');inp.disabled=true;if(!ok)inp.value=(inp.value?inp.value+' → ':'')+it.w;$(`#mk-${id}-${i}`).textContent=ok?'✅':'❌';scoreIt(id,ok);});}
function showModel(id,i){const it=EXD[id].items[i];const v=($('#op-'+id+'-'+i).value||'').toLowerCase();const hit=(it.keys||[]).filter(k=>new RegExp(k,'i').test(v)).length;const ar=/[؀-ۿ]/.test(it.model);
 $('#md-'+id+'-'+i).innerHTML=`<div class="fb" style="margin-top:8px"><b>✔ Model answer:</b><div ${ar?'class="ar"':''} style="margin:6px 0">${ar?esc(it.model):T(it.model)}</div>${it.keys?`<div class="ar" style="font-size:13px;color:var(--mut)">🔎 إجابتك فيها ${hit} من ${it.keys.length} نقط أساسية</div>`:''}<div class="row" style="margin-top:8px"><button class="btn b-g" onclick="selfMark('${id}',${i},1,this)">✔ إجابتي صح</button><button class="btn b-soft" onclick="selfMark('${id}',${i},0,this)">✖ محتاج أراجع</button></div></div>`;}
function selfMark(id,i,ok,b){if(b.parentElement.dataset.done)return;b.parentElement.dataset.done=1;b.parentElement.innerHTML=ok?'<b style="color:var(--ok)">'+rnd(CHEER)+'</b>':'<b class="ar" style="color:var(--bad)">ولا يهمك، ارجع للدرس وهتبقى تمام 💪</b>';scoreIt(id,!!ok);}
document.addEventListener('click',e=>{const b=e.target.closest('.opt[data-two]');if(!b)return;const id=b.dataset.two,i=+b.dataset.i,it=EXD[id].items[i];const btns=$$(`.opt[data-two="${id}"][data-i="${i}"]`);if(btns[0].disabled)return;
 b.classList.toggle('pick');const picked=btns.filter(x=>x.classList.contains('pick'));if(picked.length<2)return;btns.forEach(x=>x.disabled=true);
 const ks=picked.map(x=>+x.dataset.k);const ok=it.a.every(k=>ks.includes(k));picked.forEach(x=>x.classList.add(it.a.includes(+x.dataset.k)?'ok':'bad'));it.a.forEach(k=>{if(!ks.includes(k))btns[k].classList.add('show');});
 $(`#mk-${id}-${i}`).textContent=ok?'✅':'❌';if(ok)burstAt(b,'🎉');else sfx(false);mistake({q:it.q,o:it.o,a:it.a,t:'two'},ok);scoreIt(id,ok);},true);
/* record MCQ mistakes */
document.addEventListener('click',e=>{const b=e.target.closest('.opt[data-ex]');if(!b||b.disabled)return;const id=b.dataset.ex,it=EXD[id]&&EXD[id].items[+b.dataset.i];if(it&&it.q&&it.o)setTimeout(()=>mistake(it,+b.dataset.k===it.a),0);},true);
/* ---------- builders ---------- */
function wordDrills(keys,src,tag){const pool=keys.map(k=>Object.assign({w:k},src[k]));const sd=n=>seeded(pool.map((_,i)=>i),n);const out=[];
 out.push({type:'mcq',title:'Which word matches the definition?',ar:'اختار الكلمة المناسبة للتعريف',items:pool.map((w,i)=>{const others=sd(i*11+7).map(j=>pool[j]).filter(x=>x.w!==w.w).slice(0,3).map(x=>x.w);return {q:w.def.charAt(0).toUpperCase()+w.def.slice(1)+'.',o:[w.w,...others],a:0};})});
 const fl=pool.filter(w=>!w.w.includes(' ')&&new RegExp('\\b'+w.w+'\\b','i').test(w.ex));
 if(fl.length>=3)out.push({type:'mcq',speak:true,title:'Complete the sentence',ar:'أكمل الجملة بالكلمة المناسبة',items:fl.map((w,i)=>{const others=sd(i*5+3).map(j=>pool[j]).filter(x=>x.w!==w.w&&!x.w.includes(' ')).slice(0,3).map(x=>x.w);return {q:w.ex.replace(new RegExp('\\b'+w.w+'\\b','i'),'_____'),o:[w.w,...others],a:0};})});
 const sa=[];pool.forEach((w,i)=>{[['syn','synonyms'],['ant','antonyms']].forEach(([f,lab])=>{if(!w[f])return;const r=w[f].split(',').map(s=>s.trim()).filter(Boolean);if(r.length<2)return;
   const opp=(f==='syn'?w.ant:w.syn);const dis=(opp?opp.split(',').map(s=>s.trim()):[]).concat(['journey','modern','careless','tiny','borrow','silent','temporary','noisy']).filter(x=>!r.includes(x)).slice(0,3);
   const o=seeded([r[0],r[1],...dis],i*3+lab.length);sa.push({q:`The ${lab} of "${w.w}" are …… and …… .`,o,a:[o.indexOf(r[0]),o.indexOf(r[1])]});});});
 if(sa.length)out.push({type:'two',title:'Choose the TWO correct answers',ar:'مرادفات ومتضادات — زي السؤال الأول في الامتحان',items:sa});
 const sp=pool.filter(w=>!w.w.includes(' '));out.push({type:'spell',title:'Listen and spell',ar:'اسمع الكلمة واكتبها صح',items:sp.map(w=>({w:w.w}))});
 out.push({type:'ord',title:'Put the words in order',ar:'رتّب الكلمات وكوّن الجملة',items:pool.filter(w=>w.ex.split(' ').length<=9).slice(0,4).map(w=>{const c=w.ex.replace(/[.!?]$/,'').split(' ');return {c,a:c.map((_,k)=>k)};})});
 return out;}
function exList(prefix,list,act){mixAll(list);return list.map((x,i)=>makeEx(prefix+i,i+1,x,act)).join('');}
function mixAll(root){const seen=new Set();
 const isQ=x=>x&&typeof x==='object'&&!Array.isArray(x)&&Array.isArray(x.o)&&Number.isInteger(x.a)&&x.o.length>1&&!(x.o[0]==='True'&&x.o[1]==='False');
 const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const place=(x,p)=>{const right=x.o[x.a];const rest=shuf(x.o.filter((_,i)=>i!==x.a));rest.splice(p,0,right);x.o=rest;x.a=p;x._m=1;};
 const mix=x=>{if(!x||typeof x!=='object'||seen.has(x))return;seen.add(x);
  if(Array.isArray(x)){let last=-1;const bags={};
   x.forEach(it=>{if(isQ(it)&&!it._m){const L=it.o.length;let b=bags[L];if(!b||!b.length){b=bags[L]=shuf([...Array(L).keys()]);}
     let i=0;if(b[0]===last&&b.length>1)i=1;const p=b.splice(i,1)[0];place(it,p);last=p;}});
   x.forEach(mix);return;}
  if(isQ(x)&&!x._m)place(x,Math.floor(Math.random()*x.o.length));
  Object.keys(x).forEach(k=>mix(x[k]));};
 mix(root);return root;}
function vcard(k,w){return `<div class="vc" data-w="${esc(k)}" data-s="${esc(w.ex)}"><div class="pic">${img(k)}</div><div class="b"><b class="w" data-w="${esc(k)}" data-ar="${esc(w.ar)}">${esc(k)}</b><div class="ar">${esc(w.ar)}</div><div class="s" style="text-align:left">${esc(w.def)}</div></div></div>`;}
/* ---------- unit page ---------- */
const TILES=[['convo','💬','Conversation','المحادثة'],['vocab','🔑','Key Words','كلمات الوحدة'],['wpractice','✏️','Practice','تدريب الكلمات'],['extra','📚','Extra Words','كلمات إضافية'],['synant','⚖️','Synonyms','مرادف وعكس'],['vstudy','🧠','Word Study','دراسة الكلمات'],['reading','📖','Reading','القراءة'],['listening','🎧','Listening','الاستماع'],['grammar','📘','Grammar','الجرامر'],['writing','✍️','Writing','الكتابة'],['games','🎮','Games','الألعاب'],['mywords','📒','My Words','كلماتي'],['mymist','🎯','My Mistakes','أخطائي'],['levels','📶','Level Up','تدريب بالمستويات'],['test','📝','Unit Test','امتحان الوحدة']];
function vUnit(n,SEC){CUR=n;SEC=SEC||'';loadSprite(0);loadSprite(n);const u=UNITS[n];Object.keys(S).forEach(k=>delete S[k]);
 const NAV=[['convo','🎬 Conversation'],['vocab','🔑 Key Words'],['wpractice','✏️ Word Practice'],['extra','➕ Extra Words'],['vstudy','🔤 Vocabulary Study'],['reading','📖 Reading'],['listening','🎧 Listening'],['grammar','📘 Grammar'],['writing','✍️ Writing'],['games','🎮 Games'],['test','📝 Unit Test']];
 let H=topBar(true)+`<main class="wrapc"><section class="uhero"><div class="tx"><span class="k"><bdi>UNIT ${n}</bdi> &nbsp;|&nbsp; ${YN(DG)}</span><h1>${u.title} ${u.icon}</h1>
  <div class="ar" style="margin-top:8px;font-weight:700;color:#E3EFFF">${u.intro}</div><div class="uprog"><div class="bar"><i data-prog="${n}"></i></div><b data-progt="${n}">0%</b></div></div><img class="ch" src="img/foxy-thumb.png" alt="Foxy" data-say="Welcome to unit ${n}! Tap any word to hear it."></section>
  ${SEC?`<div class="secbar"><button class="pill p-mint" onclick="go('unit-${n}')">← Unit ${n} · ${u.title}</button></div>`:`<div class="aicons">${TILES.map(t=>`<a class="aicon" href="${t[0]==='mymist'?'#mistakes':'#unit-'+n+'/'+t[0]}"><span class="ai"><img src="img/t/${t[0]}.webp" alt="" data-noemo><i class="tdone" data-tile="${t[0]}"></i></span><b>${t[2]}</b><span class="ar">${t[3]}</span></a>`).join('')}</div>`}`;
 /* conversation */
 const C=CV();H+=`<section class="sec" id="s-convo">${secH('🎬','Conversation: '+C.title,'فيديو محادثة فيه كل كلمات الوحدة — شاهد واقرأ وحل','cv,cvq,cvf')}${videoPlayer(VIDEO.convo,VIDEO.convo.replace('.mp4','.jpg'),'cv')}
  <div class="card trans-card"><div class="row" style="padding:10px 12px"><button class="btn b-g" onclick="playLines('cv')">▶ Listen line by line</button><button class="btn b-soft" onclick="stopAll()">■</button><button class="btn b-soft" onclick="this.closest('.trans-card').classList.toggle('noar')">ع Translation</button></div>
  <div class="trans-l" id="tr-cv">${C.lines.map((L,i)=>lineHTML(C,L,i)).join('')}</div></div>
  ${makeEx('cvq','?',{type:'mcq',title:'Did you understand?',ar:'هل فهمت المحادثة؟',items:C.quiz},'cvq')}${makeEx('cvf','✎',fillFrom(Object.assign({},C,{lines:C.lines.map(l=>[l[0],l[1].replace(/\*/g,''),l[2]])})),'cvf')}
  ${tip('Watch the video twice: first for the story, then for the key words.','شوف الفيديو مرتين: مرة للقصة، ومرة ركّز في الكلمات الملوّنة.')}</section>`;
 /* key words */
 H+=`<section class="sec" id="s-vocab">${secH('🔑','Key Words','كلمات الوحدة بالصور والفيديو — اضغط على الكارت تسمع الكلمة والجملة','voc')}<div class="vtabs" id="vtabs">${u.VOCAB.map((g,i)=>`<button class="${i?'':'on'}" data-vt="${i}">${g.t} · <span class="ar">${g.ar}</span></button>`).join('')}</div><div id="vgrid"></div></section>`;
 /* word practice */
 H+=`<section class="sec" id="s-wpractice">${secH('✏️','Word Practice','تدريبات الكلمات بالإنجليزي — نفس شكل أسئلة الامتحان','wp')}<div class="vtabs" id="wtabs">${u.VOCAB.map((g,i)=>`<button class="${i?'':'on'}" data-wt="${i}">${g.t}</button>`).join('')}</div><div id="wpbox"></div></section>`;
 /* extra words */
 const XK=Object.keys(u.X);H+=`<section class="sec" id="s-extra">${secH('➕','Extra Words','كلمات إضافية بتيجي في الامتحانات — بالصور والترجمة','xw,xp')}<div class="sub">🎬 Extra words video</div>${videoPlayer(VIDEO.wx,VIDEO.wx.replace('.mp4','.jpg'),'xw')}
  <div class="vgrid" style="margin-top:12px">${XK.map(k=>vcard(k,u.X[k])).join('')}</div><div class="sub">✏️ Practice <small>تدريبات</small></div>${exList('xp',wordDrills(XK,u.X).filter(x=>x.type!=='two'),'xp')}</section>`;
 /* vocabulary study */
 const V=u.VSTUDY;H+=`<section class="sec" id="s-vstudy">${secH('🔤','Vocabulary Study','عائلة الكلمة • حروف الجر • كلمات بتلخبط','vs')}
  <div class="sub">👨‍👩‍👧 Word families <small>عائلة الكلمة</small></div><div class="tscroll"><table class="forms"><tr><th>Word</th><th>Family</th><th></th></tr>${V.fam.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${T(r[1])}</td><td><button class="spk sm" data-say="${esc(r[0]+'. '+r[1].replace(/\(.*?\)/g,''))}">🔊</button></td></tr>`).join('')}</table></div>
  ${tip('After "the / a / my" use a noun. Before a noun use an adjective. To describe a verb use an adverb.','بعد the / a / my ← اسم • قبل الاسم ← صفة • يوصف الفعل ← ظرف (ly)')}
  <div class="sub">🧷 Verbs + prepositions <small>أفعال وحروف جر</small></div><div class="preps">${V.preps.map(x=>`<div class="prep" data-say="${esc(x[2])}"><div class="e">${x[0]}</div><b>${x[1]}</b><div class="s">${T(x[2])}</div></div>`).join('')}</div>
  <div class="sub">⚠️ Clear the confusion <small>كلمات بتلخبط</small></div><div class="idg">${V.confuse.map(x=>`<div class="idc"><b class="idn">${esc(x[0])}</b><div class="ide"><button class="mini" data-say="${esc(x[1])}">🔊</button> ${T(x[1])}</div></div>`).join('')}</div>
  ${exList('vs',V.ex,'vs')}</section>`;
 /* reading */
 H+=`<section class="sec" id="s-reading">${secH('📖','Reading','قطع القراءة بالصوت والترجمة وأسئلة بنظام الامتحان',u.READING.filter(r=>r.kind==='read').map(r=>r.id).join(','))}${u.READING.filter(r=>r.kind==='read').map(r=>readBox(r)).join('')}</section>`;
 H+=`<section class="sec" id="s-listening">${secH('🎧','Listening','اسمع الأول من غير ما تقرا، وبعدين جاوب',u.READING.filter(r=>r.kind==='listen').map(r=>r.id).join(','))}${u.READING.filter(r=>r.kind==='listen').map(r=>listenBox(r)).join('')}</section>`;
 /* grammar */
 H+=`<section class="sec" id="s-grammar">${secH('📘','Grammar','شرح القواعد بالفيديو والصور + تدريبات',u.GRAMMAR.map(g=>g.id).join(','))}<div class="vtabs" id="gtabs">${u.GRAMMAR.map((g,i)=>`<button class="${i?'':'on'}" data-gt="${i}">${g.title.split(':')[0]}</button>`).join('')}</div><div id="gbox"></div></section>`;
 /* writing */
 const WR=u.WRITING;H+=`<section class="sec" id="s-writing">${secH('✍️','Writing Skills','الفقرة السردية والمقال — خطة، نموذج، واكتب بنفسك','wr')}
  ${makeEx('wth','📐',{type:'mcq',title:'Essay structure',ar:'تركيب المقال — أسئلة الكتابة في الامتحان',items:WR.theory},'wr')}
  <div class="ex" id="paraEx"><div class="ex-h"><span class="n">🧩</span><div><b>Put the paragraphs in order</b><div class="ar">رتّب الفقرات: مقدمة ← عرض ← خاتمة</div></div></div><div id="paraBox"></div></div>
  ${writeTask(WR.narrative,'nar')}${writeTask(WR.essay,'ess')}${writeTask(WR.english,'eng')}${((window.ESSAYS||{})[CUR]||[]).length?`<div class="sub" style="margin-top:22px">🏋️ More essay practice <small>مقالات إضافية — اكتب الأول وبعدين شوف الإجابة المقترحة</small></div>${ESSAYS[CUR].map((t,i)=>writeTask(t,'x'+i)).join('')}`:''}
  <div class="row" style="justify-content:center;margin-top:10px"><a class="btn b-or" href="#writing">✍️ Writing Lab — من الصفر للاحتراف</a></div></section>`;
 /* games */
 /* synonyms & antonyms */
 const SA=(window.SYNANT||{})[n]||[];H+=`<section class="sec" id="s-synant">${secH('🔁','Synonyms & Antonyms','المرادف والعكس لكلمات الوحدة — السؤال الأول في الامتحان','sa')}
  <div class="sagrid">${SA.map(r=>`<div class="sac"><div class="sah"><b class="w" data-w="${esc(r[0])}" data-ar="${esc(r[3])}">${esc(r[0])}</b><button class="mini" data-say="${esc(r[0])}">🔊</button><span class="ar">${esc(r[3])}</span></div><div class="sar"><span class="lb s">=</span>${r[1].split(',').map(x=>`<span class="chip cs">${esc(x.trim())}</span>`).join('')}</div>${r[2]!=='—'?`<div class="sar"><span class="lb a">≠</span>${r[2].split(',').map(x=>`<span class="chip ca">${esc(x.trim())}</span>`).join('')}</div>`:''}</div>`).join('')}</div>
  <div class="sub">✏️ Practice <small>تدريبات</small></div>${(()=>{const sy=SA.filter(r=>r[1]),an=SA.filter(r=>r[2]!=='—');const pick=(arr,i,f)=>arr.filter((_,j)=>j!==i).slice((i*3)%Math.max(1,arr.length-3),(i*3)%Math.max(1,arr.length-3)+3).map(f);
   const q1={type:'mcq',title:'Choose the synonym',ar:'اختار المرادف',items:sy.slice(0,10).map((r,i)=>({q:'The synonym of "'+r[0]+'" is ......',o:[r[1].split(',')[0].trim(),...pick(sy,i,x=>x[1].split(',')[0].trim())],a:0}))};
   const q2={type:'mcq',title:'Choose the antonym',ar:'اختار العكس',items:an.slice(0,10).map((r,i)=>({q:'The opposite of "'+r[0]+'" is ......',o:[r[2].split(',')[0].trim(),...pick(an,i,x=>x[2].split(',')[0].trim())],a:0}))};
   return exList('sa',[q1,q2],'sa');})()}</section>`;
 /* my words */
 const MW=[...Object.keys(u.W).map(k=>[k,u.W[k].ar,'key']),...Object.keys(u.X).map(k=>[k,u.X[k].ar,'extra'])];
 H+=`<section class="sec" id="s-mywords">${secH('📒','My Words','كل كلمات الوحدة في مكان واحد — دوّر واسمع وعلّم على اللي حفظته','mw')}
  <div class="mwtools"><input id="mwq" placeholder="🔍 دوّر على كلمة..." oninput="mwFilter()"><div class="mwf"><button class="on" data-mf="all" onclick="mwSet(this)">All · ${MW.length}</button><button data-mf="key" onclick="mwSet(this)">Key</button><button data-mf="extra" onclick="mwSet(this)">Extra</button><button data-mf="todo" onclick="mwSet(this)">لسه بحفظ</button></div></div>
  <div class="mwlist">${MW.map(r=>`<div class="mwr" data-k="${r[2]}" data-q="${esc((r[0]+' '+r[1]).toLowerCase())}" data-w="${esc(r[0])}"><button class="mini" data-say="${esc(r[0])}">🔊</button><b>${esc(r[0])}</b><span class="ar">${esc(r[1])}</span><button class="mwk" onclick="mwKnow(this)" title="حفظتها">✓</button></div>`).join('')}</div></section>`;
 H+=`<section class="sec" id="s-games">${secH('🎮','Games & Challenges','العب وكسّر الرقم القياسي بتاعك','game')}
  <div class="ggrid"><div class="gcard gc1"><div class="em">🧠</div><h3>Memory Challenge</h3><p class="ar">وصّل كل كلمة بصورتها بأقل محاولات.</p><div class="best" id="best-memory"></div><button class="btn b-lime" onclick="gMemory()">▶ Play</button></div>
  <div class="gcard gc2"><div class="em">🔤</div><h3>Spelling Bee</h3><p class="ar">اسمع الكلمة ورتّب حروفها.</p><div class="best" id="best-spell"></div><button class="btn b-w" onclick="gSpell()">▶ Play</button></div>
  <div class="gcard gc3"><div class="em">⚡</div><h3>Speed Challenge</h3><p class="ar">٤٥ ثانية: الجملة صح ولا غلط؟ (كلمات وقواعد)</p><div class="best" id="best-speed"></div><button class="btn b-w" onclick="gSpeed()">▶ Play</button></div></div></section>`;
 /* level up */
 H+=window.lvSection?lvSection(n):'';
 /* test */
 H+=`<section class="sec" id="s-test">${secH('📝','Unit '+n+' Test','امتحان الوحدة بمواصفات الورقة الرسمية — ٣٠ درجة','test')}<div id="testArea"></div></section><div class="foot"><span class="sklogo" aria-label="Skolish">${'Skolish'.split('').map((c,i)=>`<i style="--i:${i}">${c}</i>`).join('')}</span></div></main>`;
 app.innerHTML=H;scrollTo(0,0);
 renderVocab(0);renderWP(0);renderGram(0);renderParas();renderBests();testStart();updateProg(n);
 $$('.sec').forEach(x=>x.classList.toggle('hide',!SEC||x.id!=='s-'+SEC));if(SEC){const h=$('.uhero');if(h)h.classList.add('hide');}mwInit();if(window.lvInit)lvInit(n);tileMarks(n);
 const tabs=(sel,attr,fn)=>$$(sel+' button').forEach(b=>b.onclick=()=>{$$(sel+' button').forEach(x=>x.classList.remove('on'));b.classList.add('on');fn(+b.dataset[attr]);});
 tabs('#vtabs','vt',renderVocab);tabs('#wtabs','wt',renderWP);tabs('#gtabs','gt',renderGram);
 wireVideos();$$('.essay[data-wc]').forEach(wireEssay);}
function wireVideos(){$$('video[data-vact]').forEach(v=>{if(v._w)return;v._w=1;v.addEventListener('timeupdate',()=>{if(v.duration&&v.currentTime/v.duration>.85)done(CUR,v.dataset.vact);});});
 $$('video').forEach(v=>{if(v._p)return;v._p=1;v.addEventListener('play',()=>{stopAll();$$('video').forEach(o=>{if(o!==v)o.pause();});});});}
function renderVocab(g){const u=UNITS[CUR],grp=u.VOCAB[g];
 $('#vgrid').innerHTML=`<div class="sub">🎬 ${grp.t} — key words video <small>فيديو كلمات ${grp.ar}</small></div>${videoPlayer(VIDEO.w(g+1),VIDEO.w(g+1).replace('.mp4','.jpg'),'voc')}<div class="vgrid" style="margin-top:12px">${grp.keys.map(k=>vcard(k,u.W[k])).join('')}</div>`;
 $$('#vgrid .vc').forEach(c=>c.onclick=e=>{if(e.target.closest('.w'))return;stopAll();const tok=playTok;say(c.dataset.w,{onend:()=>{if(tok===playTok)setTimeout(()=>say(c.dataset.s),250);}});vocabSeen();burstAt(c,'⭐');});wireVideos();}
function renderWP(g){const u=UNITS[CUR];const L=wordDrills(u.VOCAB[g].keys,u.W);$('#wpbox').innerHTML=exList('wp'+g+'_',L,'wp');}
function renderGram(i){const g=UNITS[CUR].GRAMMAR[i];$('#gbox').innerHTML=`<div class="sub">🎬 ${g.title} <small>${g.ar} — فيديو شرح</small></div>${videoPlayer(VIDEO.g(g.video),`video/${DB}${g.video}.jpg`)}${gramBlocks(g.blocks)}<div class="sub">✍️ Practice <small>تدريبات</small></div>${exList(g.id+'_',g.ex,g.id)}`;wireVideos();}
function readBox(r){const id=r.id;return `<div class="sub">📄 ${r.title} <small>${r.ar}</small></div><div class="card pad"><div class="row" style="margin-bottom:8px"><button class="btn b-g" onclick="readLines('${id}')">▶ Read to me</button><button class="btn b-soft" onclick="stopAll()">■</button><button class="btn b-soft" onclick="$('#rd-${id}').classList.toggle('tr')">ع Translation</button></div>
 <div class="read" id="rd-${id}">${r.lines.map((l,i)=>`<p id="rl-${id}-${i}"><button class="mini" data-say="${esc(l[0])}" data-g="${r.g}">🔊</button><span class="tx">${T(l[0])}</span><span class="ar">${l[1]}</span></p>`).join('')}</div></div>
 ${makeEx(id,'?',{type:'mcq',title:'Reading questions',ar:'٧ أسئلة اختيار — زي السؤال التالت في الامتحان',items:r.qs},id)}${r.open?makeEx(id+'o','✎',{type:'open',title:'Answer in full sentences',ar:'جاوب بجمل كاملة وقارن بالإجابة النموذجية',items:r.open},id):''}`;}
function listenBox(r){const id=r.id;return `<div class="sub">🎧 ${r.title} <small>${r.ar}</small></div><div class="card pad"><audio controls preload="none" src="audio/${id}.mp3" style="width:100%"></audio>
 <details style="margin-top:10px"><summary class="ar" style="cursor:pointer;font-weight:800">📜 اعرض النص بعد ما تسمع</summary><div class="read" id="rd-${id}" style="margin-top:8px">${r.lines.map((l,i)=>`<p id="rl-${id}-${i}"><button class="mini" data-say="${esc(l[0])}" data-g="${r.g}">🔊</button><span class="tx">${T(l[0])}</span><span class="ar">${l[1]}</span></p>`).join('')}</div></details></div>
 ${makeEx(id,'🎧',{type:'mcq',title:'Listening questions',ar:'أسئلة الاستماع',items:r.qs.concat((r.tf||[]).map(t=>({q:t[0],o:['True','False'],a:t[1]?0:1})))},id)}`;}
function readLines(id){const r=UNITS[CUR].READING.find(x=>x.id===id)||(window.NREAD||{})[id];stopAll();const tok=playTok;let i=0;const next=()=>{$$('.read p.now').forEach(p=>p.classList.remove('now'));if(tok!==playTok||i>=r.lines.length)return;const p=$(`#rl-${id}-${i}`);p.classList.add('now');p.scrollIntoView({block:'nearest',behavior:'smooth'});say(r.lines[i][0],{g:r.g,onend:()=>{i++;setTimeout(next,300);}});};next();}
function playLines(){const v=CV();stopAll();$$('video').forEach(o=>o.pause());const tok=playTok;let i=0;const next=()=>{$$('#tr-cv .tline').forEach(t=>t.classList.remove('now'));if(tok!==playTok||i>=v.lines.length)return;const el=$(`#tr-cv [data-li="${i}"]`);el.classList.add('now');el.scrollIntoView({block:'nearest',behavior:'smooth'});const L=v.lines[i];say(L[1],{g:v.sp[L[0]].g,onend:()=>{i++;setTimeout(next,350);}});};next();}
function writeTask(t,id){return `<div class="card pad" style="margin-top:14px"><div class="sub" style="margin-top:0">📝 ${t.title} <small>${t.ar} · ${t.type||''}</small></div>
 ${t.plan?`<div class="uses" style="grid-template-columns:repeat(4,1fr)">${t.plan.map(p=>`<div class="use"><div class="e">${p[0]}</div><b>${p[1]}</b>${T(p[2])}<div class="ar">${p[3]}</div></div>`).join('')}</div>`:''}
 <textarea class="essay" data-wc="${id}" id="es-${id}" placeholder="Write your answer here… (الإجابة المقترحة هتظهر بعد ما تكتب ٤٠ كلمة)" spellcheck="false"></textarea><div class="row"><span class="wc" id="wc-${id}">0 words</span><span style="flex:1"></span><button class="btn b-g mdlbtn" disabled title="اكتب إجابتك الأول" onclick="this.closest('.card').querySelector('.mdl').classList.remove('hide');this.remove()">👀 شوف الإجابة المقترحة</button></div>
 <div class="mdl hide fb" style="margin-top:8px"><b>✔ Model</b>${t.model.split('\n').map(p=>`<p style="margin:8px 0">${T(p)}</p>`).join('')}<div class="row"><button class="btn b-g" data-say="${esc(t.model)}">🔊 Listen</button></div></div></div>`;}
function wireEssay(ta){ta.addEventListener('input',()=>{const c=(ta.value.match(/[A-Za-z']+/g)||[]).length;const mb=ta.closest('.card')&&ta.closest('.card').querySelector('.mdlbtn');if(mb)mb.disabled=c<40;const w=$('#wc-'+ta.dataset.wc);w.textContent=c+' words'+(c>=([2,4].includes(DG)?150:DG===9?100:120)?' ✅':([2,4].includes(DG)?' (الهدف ١٥٠–١٨٠)':DG===9?' (الهدف ١٠٠–١٢٠)':' (الهدف ١٢٠–١٥٠)'));w.classList.toggle('okk',c>=([2,4].includes(DG)?150:DG===9?100:120));if(c>=60)done(CUR,'wr');});}
function renderParas(){const P=UNITS[CUR].WRITING.orderParas;const box=$('#paraBox');if(!box)return;const order=seeded(P.map((_,i)=>i),17);const seq=[];
 const draw=()=>{box.innerHTML=`<div class="ar" style="color:var(--mut);margin:8px 0">اضغط على الفقرات بالترتيب الصح</div>${order.map(i=>`<button class="tline" style="width:100%;text-align:left;border:0;cursor:pointer;${seq.includes(i)?'background:var(--mint)':''}" data-pi="${i}"><span class="who-av">${seq.includes(i)?seq.indexOf(i)+1:'?'}</span><div style="flex:1">${esc(P[i])}</div></button>`).join('')}<div class="ex-foot"><button class="btn b-soft" id="prs">↻</button></div>`;
  $$('[data-pi]').forEach(b=>b.onclick=()=>{const i=+b.dataset.pi;if(seq.includes(i)||seq.length===P.length)return;seq.push(i);draw();if(seq.length===P.length){const ok=seq.every((v,k)=>v===k);toast(ok?'🌟 Perfect order!':'❌ الترتيب الصح: Introduction → To begin with → In addition → To sum up');ok?sfx(true):sfx(false);}});
  $('#prs').onclick=()=>{seq.length=0;draw();};};draw();}
function renderBests(){const B=PROFILE.best||{};['memory','spell','speed'].forEach(g=>{const el=$('#best-'+g);if(el)el.innerHTML=B[g]?`🏆 Your best: ${B[g]}`:'🏆 No record yet';});}
async function endGame(game,score,msg){PROFILE.best=PROFILE.best||{};const nb=score>(PROFILE.best[game]||0);if(nb)PROFILE.best[game]=score;done(CUR,'game');addXP(Math.min(40,Math.round(score/25)));psave();renderBests();
 $('#mbody').innerHTML=`<div style="text-align:center"><img src="img/foxy-great.png" style="width:130px;margin:0 auto" alt=""><h2 class="fred" style="color:var(--g7);margin:6px 0">${msg}</h2><div class="fred" style="font-size:56px;color:var(--g5);line-height:1">${score}</div><div style="font-weight:800;color:var(--mut)">${nb?'🏆 رقم قياسي جديد!':'أعلى رقم ليك: '+PROFILE.best[game]}</div>
  <div class="row" style="justify-content:center;margin-top:14px"><button class="btn b-g" onclick="closeModal();${game==='memory'?'gMemory':game==='spell'?'gSpell':'gSpeed'}()">↻ Play again</button><button class="btn b-soft" onclick="closeModal()">✖</button></div></div>`;speakNow(score>0?'Great job!':'Try again!');}
/* ---------- exam-style test (30 marks) ---------- */
let TT=null;
function testStart(){const T0=UNITS[CUR].TEST,tb=(PROFILE.tests||{})[UK(CUR)];
 $('#testArea').innerHTML=`<div class="test-start"><h2 class="fred" style="margin:0;font-size:28px">Ready for the Unit ${CUR} test? 🎯</h2><div class="ar" style="color:#d6f0c6;font-weight:700;margin-top:4px">نفس مواصفات الورقة الامتحانية: ${T0.sections.length} أسئلة – ٣٠ درجة – ${T0.minutes} دقيقة. النتيجة وتحليل مستواك بيظهروا في الآخر.</div>
 <ul>${T0.sections.map(s=>`<li>${s.icon} ${s.title}</li>`).join('')}</ul>${tb?`<div style="font-weight:900;margin-bottom:10px">🏅 Best score: ${tb.best}%</div>`:''}<button class="btn b-lime" style="font-size:17px" onclick="testRender()">▶ Start the test</button><img class="ch" src="img/foxy-cando.png" alt=""></div>`;}
const mk=q=>q.m||(q.t==='essay'?3:1);
function testRender(target,T0,key){T0=T0||UNITS[CUR].TEST;target=target||'#testArea';TT={T0,A:{},key:key||UK(CUR),target,t0:Date.now(),left:T0.minutes*60};let q=0;
 $(target).innerHTML=`<div class="card pad row" style="position:sticky;top:64px;z-index:5;justify-content:space-between"><b class="fred" style="color:var(--g7)">⏱ <span id="tmr">${T0.minutes}:00</span></b><span class="ar" style="font-weight:800">${esc(T0.title)} · 30 درجة</span></div>`+T0.sections.map(s=>`<div class="tsec"><div class="tsec-h"><span class="e">${s.icon}</span><div><b>${s.title}</b> <span class="ar" style="color:var(--mut)">· ${s.ar}</span></div></div><div class="tsec-b">
 ${s.passage?`<div class="passage">${s.passage.map(p=>`<p style="margin:0 0 8px">${T(p)}</p>`).join('')}</div>`:''}
 ${s.qs.map((it,i)=>{q++;const k=s.id+'-'+i;const tp=it.t||'mcq';
  if(tp==='mcq'||tp==='two')return `<div class="it"><span class="qn">${q}.</span><span class="qt">${/[؀-ۿ]/.test(it.q)?esc(it.q):T(it.q).replace(/_{2,}/g,'<span class="blank">&nbsp;</span>')}${tp==='two'?' <i class="ar" style="color:var(--mut)">(اختار ٢)</i>':''}</span><span class="opts">${it.o.map((o,j)=>`<button class="opt" data-tq="${k}" data-k="${j}" data-tt="${tp==='two'?1:''}" ${/[؀-ۿ]/.test(o)?'dir="rtl" style="font-family:Cairo"':''}>${esc(o)}</button>`).join('')}</span></div>`;
  return `<div class="it" style="flex-wrap:wrap"><span class="qn">${q}.</span><span class="qt" style="flex:1 1 70%">${T(it.q)}</span><textarea class="essay" data-tk="${k}" style="min-height:${tp==='essay'?220:70}px" placeholder="${tp==='rw'?'Rewrite the sentence…':'Write your answer…'}"></textarea>${tp==='essay'?`<span class="wc" id="twc">0 words</span>`:''}</div>`;}).join('')}</div></div>`).join('')+`<div class="row" style="justify-content:center;margin:18px 0"><button class="btn b-or" style="font-size:18px;padding:14px 26px" onclick="testSubmit()">✔ Finish & see my result</button></div><div id="testRes"></div>`;
 $$('.opt[data-tq]').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.tq;if(b.disabled)return;if(b.dataset.tt){b.classList.toggle('pick');const p=$$(`.opt[data-tq="${k}"].pick`);if(p.length>2){p[0].classList.remove('pick');}TT.A[k]=$$(`.opt[data-tq="${k}"].pick`).map(x=>+x.dataset.k);}else{$$(`.opt[data-tq="${k}"]`).forEach(x=>x.classList.remove('pick'));b.classList.add('pick');TT.A[k]=+b.dataset.k;}});
 $$('textarea[data-tk]').forEach(t=>t.addEventListener('input',()=>{TT.A[t.dataset.tk]=t.value;const w=$('#twc');if(w&&t.style.minHeight==='220px')w.textContent=(t.value.match(/[A-Za-z']+/g)||[]).length+' words';}));
 clearInterval(TT.iv);TT.iv=setInterval(()=>{TT.left--;const e=$('#tmr');if(!e){clearInterval(TT.iv);return;}e.textContent=Math.floor(TT.left/60)+':'+String(TT.left%60).padStart(2,'0');if(TT.left<=0){clearInterval(TT.iv);toast('⏰ الوقت خلص');testSubmit(true);}},1000);
 $(target).scrollIntoView({behavior:'smooth'});}
const nrm=s=>String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/n't/g,' not').replace(/'m\b/g,' am').replace(/'re\b/g,' are').replace(/'d\b/g,' would').replace(/[.!?,;:"]+/g,' ').replace(/\s+/g,' ').trim();
function testSubmit(force){const {T0,A}=TT;const all=T0.sections.flatMap(s=>s.qs.map((q,i)=>({s,q,k:s.id+'-'+i})));const miss=all.filter(x=>A[x.k]===undefined||A[x.k]===''||(Array.isArray(A[x.k])&&A[x.k].length<2)).length;
 if(miss&&!force&&!testSubmit.w){testSubmit.w=1;toast(`⚠️ فاضل ${miss} سؤال — اضغط تاني للتسليم`);return;}testSubmit.w=0;clearInterval(TT.iv);
 const R=all.map(x=>{const q=x.q,a=A[x.k],m=mk(q),tp=q.t||'mcq';let pts=0,self=false;
  if(tp==='mcq'){pts=a===q.a?m:0;mistake(q,a===q.a);}else if(tp==='two'){pts=(Array.isArray(a)?a.filter(k=>q.a.includes(k)).length:0)*0.5;mistake({q:q.q,o:q.o,a:q.a,t:'two'},pts===1);}
  else if(tp==='rw'){if(a&&q.a.some(v=>nrm(v)===nrm(a)))pts=m;else self=!!(a&&a.trim());}else self=!!(a&&a.trim());
  return Object.assign(x,{a,m,pts,self,tp});});
 $$('.opt[data-tq]').forEach(b=>{const x=R.find(r=>r.k===b.dataset.tq);b.disabled=true;const right=x.tp==='two'?x.q.a.includes(+b.dataset.k):+b.dataset.k===x.q.a;if(right)b.classList.add(b.classList.contains('pick')?'ok':'show');else if(b.classList.contains('pick'))b.classList.add('bad');});
 $$('textarea[data-tk]').forEach(t=>t.disabled=true);
 const draw=()=>{const got=R.reduce((s,x)=>s+x.pts,0),tot=R.reduce((s,x)=>s+x.m,0);const pc=Math.round(got/tot*100);const bySec=T0.sections.map(s=>{const r=R.filter(x=>x.s===s);return {s,g:r.reduce((a,x)=>a+x.pts,0),t:r.reduce((a,x)=>a+x.m,0)};});
  $('#testRes').innerHTML=`<div class="result"><div class="res-top"><img class="ch" src="img/foxy-great.png" alt=""><div class="pc">${got} / ${tot}</div><div class="st">${pc>=90?'⭐⭐⭐':pc>=75?'⭐⭐☆':pc>=50?'⭐☆☆':'☆☆☆'}</div><div class="pass ${pc>=50?'y':'n'}">${pc}% · ${pc>=90?'مستوى الدرجة النهائية 🏆':pc>=75?'ممتاز 🔥':pc>=50?'كويس 👍':'محتاج مراجعة 💪'}</div></div>
  <div class="res-b">${bySec.map(x=>`<div class="rrow"><span class="e">${x.s.icon}</span><b>${x.s.title}</b><div class="bar"><i style="width:${x.t?x.g/x.t*100:0}%"></i></div><span class="s">${x.g}/${x.t}</span></div>`).join('')}
  ${R.filter(x=>x.self).map(x=>`<div class="fb"><h4>✍️ ${T(x.q.q)}</h4><div class="ar" style="font-size:13px">إجابتك:</div><div style="white-space:pre-line">${esc(x.a||'')}</div><div class="ar" style="font-size:13px;margin-top:6px">✔ الإجابة النموذجية:</div><div style="white-space:pre-line">${T(x.q.model||(x.q.a&&x.q.a[0])||'')}</div><div class="row" style="margin-top:8px">${(x.tp==='essay'?[3,2.5,2,1.5,1,.5,0]:[x.m,x.m/2,0]).map(v=>`<button class="btn ${x.pts===v?'b-g':'b-soft'}" data-sm="${x.k}" data-v="${v}">${v}</button>`).join('')}<span class="ar" style="font-size:13px;color:var(--mut)">قيّم نفسك بأمانة</span></div></div>`).join('')}
  ${R.filter(x=>!x.self&&x.pts<x.m&&x.tp!=='essay').length?`<div class="fb"><h4>🔁 Review your mistakes · راجع أخطاءك</h4>${R.filter(x=>!x.self&&x.pts<x.m).map(x=>`<div class="rev">${esc(x.q.q)}<br><span class="hl">✔ ${esc(x.tp==='two'?x.q.a.map(k=>x.q.o[k]).join(' / '):x.tp==='rw'?x.q.a[0]:x.tp==='mcq'?x.q.o[x.q.a]:(x.q.model||''))}</span></div>`).join('')}</div>`:''}
  <div class="row" style="justify-content:center;margin-top:14px"><button class="btn b-g" onclick="saveTest()">💾 Save my score</button><button class="btn b-soft" onclick="testRender(TT.target,TT.T0,TT.key)">↻ Retake</button></div></div></div>`;
  $$('[data-sm]').forEach(b=>b.onclick=()=>{R.find(r=>r.k===b.dataset.sm).pts=+b.dataset.v;draw();});TT.pc=pc;TT.bySec=bySec;};
 draw();$('#testRes').scrollIntoView({behavior:'smooth'});speakNow('Well done! Here is your result.');}
function saveTest(){PROFILE.tests=PROFILE.tests||{};const k=TT.key,prev=PROFILE.tests[k];PROFILE.tests[k]={best:Math.max(TT.pc,prev?prev.best:0),last:TT.pc,date:Date.now(),secs:TT.bySec.map(x=>[x.s.title,x.g,x.t])};if(k===UK(CUR))done(CUR,'test');addXP(Math.round(TT.pc/2));psave();toast('💾 '+rnd(CHEER));if(TT.pc>=80)burstAt($('#testRes'),'🏆');}
/* ---------- other pages ---------- */
function page(title,ar,body){app.innerHTML=topBar(true)+`<main class="wrapc"><div class="sec"><div class="sec-h"><div class="ic">${title.split(' ')[0]}</div><div><h2>${title.split(' ').slice(1).join(' ')}</h2><div class="ar">${ar}</div></div></div>${body}</div></main>`;scrollTo(0,0);}
function vWriting(){CUR=1;const u=UNITS[1],WR=u.WRITING;Object.keys(S).forEach(k=>delete S[k]);
 const steps=[["🧱","The sentence","الجملة: فاعل + فعل + مفعول • Capital ونقطة • and / but / so / because"],["📌","The paragraph","الباراجراف: جملة رئيسية + ٣–٥ جمل تفاصيل + جملة ختام"],["🔎","Defining a word","التعريف: A … is a person / place / thing that / who …"],["💬","Open questions","جاوب بجملة كاملة واستخدم كلمات السؤال + because"],["📖","Narrative paragraph","قصة: was/were + ing للخلفية + ماضي بسيط للأحداث"],["🏛️","The essay","Hook + Thesis ← فقرتين عرض ← خاتمة • ١٥٠ كلمة"],["📧","Emails","Formal / Informal: To • From • Subject • تحية • ختام"],["🔤","Translation","ركّز على الزمن والنفي والضمير قبل ما تختار"]];
 page('✍️ Writing Lab','معمل الكتابة — من الصفر للاحتراف',`<div class="uses" style="grid-template-columns:repeat(4,1fr)">${steps.map((s,i)=>`<div class="use"><div class="e">${s[0]}</div><b>${i+1}. ${s[1]}</b><div class="ar">${s[2]}</div></div>`).join('')}</div>
  ${tip('Plan for 2 minutes, write for 15, then check tenses, capitals and full stops.','خطّط دقيقتين، اكتب ربع ساعة، وبعدين راجع الأزمنة والـ Capital والنقط.')}
  ${makeEx('wl1','📐',{type:'mcq',title:'Essay structure',ar:'أسئلة الكتابة في الامتحان',items:WR.theory},'wr')}${writeTask(WR.narrative,'lnar')}${writeTask(WR.essay,'less')}${writeTask(WR.english,'leng')}`);$$('.essay[data-wc]').forEach(wireEssay);}
function vMistakes(){CUR=1;Object.keys(S).forEach(k=>delete S[k]);const M=(PROFILE.mist||[]).slice(-20);
 const mc=M.filter(m=>m.q.t!=='two'&&Number.isInteger(m.q.a)),tw=M.filter(m=>m.q.t==='two');
 page('🧩 Mistakes Bank','كل سؤال غلطت فيه — لما تحله صح بيخرج من البنك',M.length?(mc.length?makeEx('mm','🧩',{type:'mcq',title:'Fix your mistakes',ar:'حل أخطاءك تاني',items:mc.map(m=>m.q)},''):'')+(tw.length?makeEx('mt','✌️',{type:'two',title:'Two correct answers',ar:'اختار إجابتين',items:tw.map(m=>m.q)},''):''):`<div class="card pad ar" style="text-align:center"><img src="img/foxy-cando.png" style="width:120px;margin:0 auto"><h3 class="fred">البنك فاضي 🎉</h3>كمّل حل التدريبات، وأي غلطة هتتسجل هنا علشان ترجعلها.</div>`);}
function vExams(){const tb=(PROFILE.tests||{})[UK(1)];
 page('🎯 Full Exams','امتحانات كاملة بمواصفات الورقة الرسمية (٣٠ درجة)',`<div class="card pad"><div class="row"><b class="fred" style="font-size:20px;color:var(--g7)">📝 Unit 1 Exam</b><span style="flex:1"></span>${tb?`<span class="pill p-g">🏅 ${tb.best}%</span>`:''}<a class="btn b-or" href="#unit-1" onclick="setTimeout(()=>jump('test'),400)">▶ ابدأ</a></div><div class="ar" style="color:var(--mut)">٧ أسئلة • ٣٠ درجة • ٤٥ دقيقة</div></div>
 <div class="ugrid" style="margin-top:14px">${[1,2,3,4,5,6,7,8].map(i=>`<div class="ucard lock" onclick="toast('🔒 الامتحانات الكاملة بتفتح لما وحدات الترم تكمل')"><div class="num">EXAM ${i}</div><h3>Full Exam ${i}</h3><div class="ar">المنهج كله • ٣٠ درجة • ساعتين</div><div class="pc">🔒 قريبًا</div></div>`).join('')}</div>
 ${tip('Each full exam covers all six units, the novel and writing.','كل امتحان كامل هيغطي الست وحدات والقصة والكتابة بنفس توزيع الدرجات.')}`);}
function vMe(){const P=PROFILE,tb=(P.tests||{})[UK(1)];const lv=[[0,'Beginner'],[100,'Explorer'],[300,'Achiever'],[700,'Pro'],[1200,'Master'],[2000,'Legend']].filter(l=>(P.xp||0)>=l[0]).pop()[1];
 const rep=`تقرير متابعة — Skolish\nالطالب: ${P.name}\nالمستوى: ${lv} • ${P.xp||0} XP • 🔥 ${P.streak||0} يوم\nالوحدة الأولى: ${pct(1)}% من الأنشطة\nامتحان الوحدة: ${tb?tb.best+'% (آخر محاولة '+tb.last+'%)':'لم يُحل بعد'}\n${tb&&tb.secs?tb.secs.map(s=>'- '+s[0]+': '+s[1]+'/'+s[2]).join('\n'):''}\nأخطاء تنتظر المراجعة: ${(P.mist||[]).length}`;
 page('📈 My Progress','تقدّمك وتقرير ولي الأمر',`<div class="stats3 lt"><div class="stat" style="background:var(--mint)"><b>${P.xp||0}</b><small>XP · ${lv}</small></div><div class="stat" style="background:var(--mint)"><b>${P.streak||0} 🔥</b><small>أيام ورا بعض</small></div><div class="stat" style="background:var(--mint)"><b>${pct(1)}%</b><small>الوحدة ١</small></div></div>
  <div class="card pad" style="margin-top:14px"><h3 class="fred" style="color:var(--g7)">📄 Parent report · تقرير ولي الأمر</h3><pre class="ar" style="white-space:pre-wrap;font-family:Cairo">${esc(rep)}</pre><button class="btn b-g" id="cpy">📋 انسخ التقرير وابعته</button></div>
  ${CLOUD.ok&&CLOUD.isOwner()?`<a class="btn b-g" style="width:100%;justify-content:center;margin-top:14px;text-decoration:none" href="admin.html">🛡️ لوحة التحكم (قبول الطلاب)</a>`:''}<div class="row" style="margin-top:14px"><button class="btn b-soft" onclick="CLOUD.ok&&CLOUD.logout().then(()=>{location.hash='';location.reload()})">↩️ تسجيل خروج</button><button class="btn b-soft" onclick="if(confirmReset.w){localStorage.removeItem(PKEY);location.hash='';location.reload();}else{confirmReset.w=1;toast('اضغط تاني لمسح البيانات')}">🗑 بداية جديدة</button></div>`);
 $('#cpy').onclick=()=>{try{navigator.clipboard.writeText(rep).then(()=>toast('✅ اتنسخ'),()=>toast('حدد النص وانسخه'));}catch(e){toast('حدد النص وانسخه');}};}
function confirmReset(){}
/* games data */
Object.values(UNITS).forEach(U=>{U.games={pairs:U.GAMES.pairs.map(p=>[img(p[1]),p[1]]),spell:U.GAMES.spell.map(p=>[img(p[1]),p[1]]),speed:U.GAMES.speed};});
mixAll(UNITS);if(window.CONVO)mixAll(CONVO);if(window.CONVOS)mixAll(CONVOS);
CLOUD.init(render);
/* swap emoji glyphs for 3D Fluent images in cards */
(function(){const E=window.EMOJI||{};const sw=root=>{(root||document).querySelectorAll('.use .e,.prep .e,.sec-h .ic,.ggrid .em,.bc .em').forEach(el=>{if(el.dataset.img)return;const t=el.textContent.trim();const f=E[t]||E[t.replace(/️/g,'')];if(f){el.dataset.img=1;el.innerHTML=`<img src="img/e/${f}" alt="${t}" style="width:1.25em;height:1.25em;object-fit:contain;vertical-align:middle">`;}});};
 new MutationObserver(()=>sw()).observe(document.getElementById('app'),{childList:true,subtree:true});sw();})();

function mwKey(){return 'mw_known';}
function mwInit(){const K=(PROFILE.known||[]);$$('.mwr').forEach(r=>r.classList.toggle('known',K.includes(r.dataset.w)));}
function mwKnow(b){const r=b.closest('.mwr'),w=r.dataset.w;PROFILE.known=PROFILE.known||[];const i=PROFILE.known.indexOf(w);if(i<0){PROFILE.known.push(w);burstAt(b,'⭐');}else PROFILE.known.splice(i,1);psave();mwInit();done(CUR,'mw');}
function mwSet(b){$$('.mwf button').forEach(x=>x.classList.remove('on'));b.classList.add('on');mwFilter();}
function mwFilter(){const q=($('#mwq').value||'').toLowerCase().trim(),f=($('.mwf .on')||{}).dataset.mf||'all';$$('.mwr').forEach(r=>{const ok=(!q||r.dataset.q.includes(q))&&(f==='all'||r.dataset.k===f||(f==='todo'&&!r.classList.contains('known')));r.classList.toggle('hide',!ok);});}
function tileMarks(n){const D=prog(n);const map={convo:['cv'],vocab:['voc'],wpractice:['wp'],extra:['xp','xw'],synant:['sa'],vstudy:['vs'],reading:UNITS[n].READING.filter(r=>r.kind==='read').map(r=>r.id),listening:UNITS[n].READING.filter(r=>r.kind==='listen').map(r=>r.id),grammar:UNITS[n].GRAMMAR.map(g=>g.id),writing:['wr'],games:['game'],mywords:['mw'],levels:['lv'],test:['test']};$$('[data-tile]').forEach(t=>{const ks=map[t.dataset.tile]||[];t.classList.toggle('ok',ks.length&&ks.some(k=>D[k]));});}
