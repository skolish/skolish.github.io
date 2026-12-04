/* Skolish · Level Up — easy / medium / hard practice per unit (vocabulary · grammar · reading) */
(function(){
const LVL=[['e','🟢','Easy','سهل','أسئلة مباشرة على الوحدة'],['m','🟡','Medium','متوسط','بنظام أسئلة الامتحان'],['h','🔴','Hard','صعب','تريكات الامتحان + شرح الفخ']];
const SKL=[['v','🔑','Vocabulary','الكلمات'],['g','📘','Grammar','القواعد'],['r','📖','Reading','القراءة']];
let SK='v',RUN=0,LVN=0,CURID=null,CURLV=null;
const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const Q=a=>({q:a[0],o:a[1].slice(),a:0,x:a[2]||''});
const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
window.XPL=s=>esc(String(s||'')).replace(/\[([^\]]+)\]/g,'<bdi dir="ltr" class="lt">$1</bdi>');
function bank(n){return (window.LV||{})[n]||{};}
function easyVocab(u){const W=u.W||{},ks=Object.keys(W).filter(k=>W[k]&&W[k].ar&&W[k].def);
 return sh(ks.slice()).slice(0,12).map((k,i)=>{const w=W[k];let pool=ks.filter(x=>x!==k&&W[x].pos===w.pos);if(pool.length<3)pool=ks.filter(x=>x!==k);const d=sh(pool.slice()).slice(0,3);
  const x=`[${k}] = ${w.ar}`;const re=new RegExp('\\b'+rx(k)+'\\b','i');
  if(i%3===1&&w.ex&&re.test(w.ex))return {q:w.ex.replace(re,'____'),o:[k,...d],a:0,x};
  if(i%3===2)return {q:`Which word means «${w.ar}»?`,o:[k,...d],a:0,x};
  return {q:`${w.def[0].toUpperCase()+w.def.slice(1)} = ____`,o:[k,...d],a:0,x};});}
function easyGrammar(u){const L=[];(u.GRAMMAR||[]).forEach(g=>(g.ex||[]).forEach(e=>{if(e.type==='mcq')(e.items||[]).forEach(it=>{if(Array.isArray(it.o)&&Number.isInteger(it.a))L.push({q:it.q,o:it.o.slice(),a:it.a,x:''});});}));return sh(L).slice(0,12);}
function pool(n,sk,lv){const B=bank(n),u=UNITS[n];
 if(sk==='v'&&lv==='e')return easyVocab(u);
 if(sk==='g'&&lv==='e')return easyGrammar(u);
 if(sk==='r')return ((B.r||{})[lv]||[]).map(Q);
 return ((B[sk]||{})[lv]||[]).map(Q);}
function count(n,sk,lv){if(sk==='v'&&lv==='e')return Math.min(12,Object.keys(UNITS[n].W||{}).length);if(sk==='g'&&lv==='e')return easyGrammar(UNITS[n]).length;return pool(n,sk,lv).length;}
function bestOf(n,sk,lv){const P=(PROFILE&&PROFILE.lv)||{};return (P[UK(n)]||{})[sk+lv];}
function stars(p){return p==null?'':p>=90?'⭐⭐⭐':p>=70?'⭐⭐':p>=50?'⭐':'';}
window.lvSection=function(n){if(!bank(n).v)return '';
 return `<section class="sec" id="s-levels">${secH('📶','Level Up','تدريب بالمستويات: سهل ← متوسط ← صعب — اتعوّد على كل أنواع أسئلة الامتحان','lv')}
 <div class="vtabs" id="lvtabs">${SKL.map((s,i)=>`<button class="${i?'':'on'}" data-lk="${s[0]}">${s[1]} ${s[2]} · <span class="ar">${s[3]}</span></button>`).join('')}</div>
 <div class="lvcards" id="lvcards"></div><div id="lvbox"></div></section>`;};
function cards(n){const el=$('#lvcards');if(!el)return;
 el.innerHTML=LVL.map(L=>{const c=count(n,SK,L[0]);const b=bestOf(n,SK,L[0]);
  return `<button class="lvc lv-${L[0]} ${CURLV===L[0]?'on':''}" data-lv="${L[0]}"><span class="lvi">${L[1]}</span><b>${L[2]} <span class="ar">· ${L[3]}</span></b><span class="lvd ar">${L[4]}</span><span class="lvm"><span>${c} سؤال</span>${b!=null?`<span class="lvb">🏅 ${b}% ${stars(b)}</span>`:'<span class="lvb nb">لسه ماحلّتش</span>'}</span></button>`;}).join('');
 $$('#lvcards .lvc').forEach(b=>b.onclick=()=>start(n,b.dataset.lv));}
function start(n,lv){CURLV=lv;RUN++;const id='lv'+SK+lv+RUN;CURID=id;const items=pool(n,SK,lv);const L=LVL.find(x=>x[0]===lv),S0=SKL.find(x=>x[0]===SK);const B=bank(n);
 let H='';
 if(SK==='r'&&B.r)H+=`<div class="card lvpass"><div class="row" style="padding:12px 14px 0"><b class="fred" style="font-size:19px;color:var(--g7)">📖 ${esc(B.r.t)}</b><span style="flex:1"></span><button class="spk sm" data-say="${esc(B.r.p)}" title="Listen">🔊</button></div><p class="lvp">${T(B.r.p)}</p></div>`;
 H+=makeEx(id,L[1],{type:'mcq',title:`${S0[2]} · ${L[2]}`,ar:`${S0[3]} — مستوى ${L[3]}${lv==='h'?' • بعد كل إجابة هيظهرلك شرح الفخ 💡':''}`,items},'lv');
 const nx=LVL[LVL.findIndex(x=>x[0]===lv)+1];
 H+=`<div class="lvres" id="lvres-${id}"></div><div class="row lvbtns"><button class="btn b-soft" onclick="lvStart('${lv}')">🔄 ${lv==='e'&&SK!=='r'?'أسئلة جديدة':'حل تاني بترتيب مختلف'}</button>${nx?`<button class="btn b-or" onclick="lvStart('${nx[0]}')">${nx[1]} المستوى اللي بعده: ${nx[3]} ←</button>`:''}</div>`;
 $('#lvbox').innerHTML=H;cards(n);const bx=$('#lvbox');if(bx)bx.scrollIntoView({behavior:'smooth',block:'start'});}
window.lvStart=lv=>start(CUR,lv);
window.lvInit=function(n){if(!$('#s-levels'))return;SK='v';CURLV=null;cards(n);
 $$('#lvtabs button').forEach(b=>b.onclick=()=>{$$('#lvtabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');SK=b.dataset.lk;CURLV=null;$('#lvbox').innerHTML='';cards(n);});};
document.addEventListener('click',e=>{const b=e.target.closest('.opt[data-ex]');if(!b)return;const id=b.dataset.ex;if(!id||id!==CURID)return;
 setTimeout(()=>{const s=S[id];if(!s||s.ans!==s.total||s._lv)return;s._lv=1;const pc=Math.round(s.got/s.total*100);
  PROFILE.lv=PROFILE.lv||{};const k=UK(CUR);PROFILE.lv[k]=PROFILE.lv[k]||{};const key=SK+CURLV;const prev=PROFILE.lv[k][key];PROFILE.lv[k][key]=Math.max(pc,prev||0);psave();
  const msg=pc>=90?'🌟 ممتاز! أنت جاهز للمستوى اللي بعده':pc>=70?'👏 كويس جدًا! راجع الشرح وجرّب تاني':pc>=50?'💪 بداية حلوة — اقرا الشرح وحل تاني':'📚 ارجع راجع درس الوحدة وبعدين جرّب تاني';
  const r=$('#lvres-'+id);if(r)r.innerHTML=`<div class="lvscore"><b>${s.got} / ${s.total}</b><span>${pc}% ${stars(pc)}</span><div class="ar">${msg}</div></div>`;
  cards(CUR);if(pc>=90&&r)burstAt(r,'🏆');},30);});
})();
