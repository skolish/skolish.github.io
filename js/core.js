/* Skolish — engine core */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const app=$("#app");
/* ================= helpers ================= */
function toast(m){const t=$('#toast');t.innerHTML=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2200);}
function burst(x,y,ch){const b=document.createElement('div');b.className='burst';b.textContent=ch;b.style.left=x+'px';b.style.top=y+'px';document.body.appendChild(b);setTimeout(()=>b.remove(),900);}
function burstAt(el,ch){const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top,ch);}
function seeded(arr,seed){const a=arr.slice();let s=seed;for(let i=a.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]];}if(a.join()===arr.join()&&a.length>1)a.push(a.shift());return a;}
const ONES=["","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
const TENS=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
const NUM_AR={1:"واحد",2:"اثنان",3:"ثلاثة",4:"أربعة",5:"خمسة",6:"ستة",7:"سبعة",8:"ثمانية",9:"تسعة",10:"عشرة",11:"أحد عشر",12:"اثنا عشر",13:"ثلاثة عشر",14:"أربعة عشر",15:"خمسة عشر",16:"ستة عشر",17:"سبعة عشر",18:"ثمانية عشر",19:"تسعة عشر",20:"عشرون",30:"ثلاثون",40:"أربعون",50:"خمسون",60:"ستون",70:"سبعون",80:"ثمانون",90:"تسعون",100:"مائة"};
function nWord(n){if(n===100)return"one hundred";if(n<20)return ONES[n];const t=Math.floor(n/10),o=n%10;return TENS[t]+(o?"-"+ONES[o]:"");}
function nAr(n){if(NUM_AR[n])return NUM_AR[n];return NUM_AR[n%10]+" و"+NUM_AR[Math.floor(n/10)*10];}
const norm=w=>String(w).toLowerCase().replace(/’/g,"'");
function lookup(w){
  w=norm(w).replace(/^'+|'+$/g,''); if(AR[w]) return AR[w];
  if(/^\d+$/.test(w)){const n=+w;if(n>0&&n<=100)return nAr(n)+" — "+nWord(n);}
  if(NAMES.includes(w)) return 'اسم علم';
  w=w.replace(/'s$/,'')||w;if(AR[w])return AR[w];if(NAMES.includes(w))return 'اسم علم';for(const suf of ["'s","ies","es","s","ed","ing","d"]) if(w.endsWith(suf)){const b=w.slice(0,-suf.length);if(AR[b])return AR[b];if(suf==='ies'&&AR[b+'y'])return AR[b+'y'];if((suf==='ing'||suf==='ed')&&AR[b+'e'])return AR[b+'e'];}
  return null;
}
/* every English word becomes tappable; *x* is highlighted */
function T(s){
  return String(s).split(/(\*[^*]+\*)/).map(part=>{
    const hi=/^\*[^*]+\*$/.test(part); const p=hi?part.slice(1,-1):part;
    const h=p.replace(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’]*|\d+/g,m=>`<span class="w" data-w="${m}">${m}</span>`);
    return hi?`<b class="hl">${h}</b>`:h;
  }).join('');
}
const plain=s=>String(s).replace(/\*/g,'');

/* ================= VOICE: recorded natural voices (Kokoro AI), browser voice as fallback ================= */
const VOICE={f:'f',m:'m',m2:'m2',f2:'f2'};
function fnv(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return h.toString(16).padStart(8,'0');}
function speechText(t){return plain(t).replace(/_{2,}/g,' blank ').replace(/\s+/g,' ').trim();}
function audioKey(t,v){return fnv(norm(speechText(t))+'|'+(v||'f'));}
const AUDMAP=window.AUDMAP||{};const BUF={},LOADING={};let ACX=null;
function actx(){if(!ACX){try{ACX=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}return ACX;}
function loadSprite(u){if(BUF[u]||LOADING[u]||!AUDMAP[u])return;LOADING[u]=1;const c=actx();if(!c)return;
  fetch('audio/s'+u+'.mp3').then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>c.decodeAudioData(b,ok,no))).then(buf=>{BUF[u]=buf;}).catch(e=>{console.warn('audio',u,e);LOADING[u]=0;});}
let voices=[];
function loadV(){try{voices=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));}catch(e){}}
if('speechSynthesis' in window){loadV();speechSynthesis.onvoiceschanged=loadV;}
function pickVoice(g){if(!voices.length)loadV();let P=voices.filter(v=>/en[-_]US/i.test(v.lang));if(!P.length)P=voices;if(!P.length)return null;const nat=P.filter(v=>/natural|online|neural/i.test(v.name));if(nat.length)P=nat;
  if(g&&g[0]==='m')return P.find(v=>/guy|andrew|brian|christopher|eric|davis|david|male/i.test(v.name)&&!/female/i.test(v.name))||P[0];
  return P.find(v=>/aria|jenny|ava|emma|samantha|zira|google us english|female/i.test(v.name))||P[0];}
let curSrc=null, playTok=0;
function findClip(k){for(const u of [SPR(CUR),0,SPR(8),...UNIT_LIST.map(SPR)]){const m=AUDMAP[u];if(m&&m[k]&&BUF[u])return [u,m[k]];}return null;}
function say(text,o={}){
  const st=speechText(text); if(!st){o.onend&&o.onend();return;}
  const v=VOICE[o.g]||'f'; const hit=findClip(audioKey(st,v))||findClip(audioKey(st,'f'));
  const c=actx();
  if(hit&&c){try{if(c.state==='suspended')c.resume();const src=c.createBufferSource();src.buffer=BUF[hit[0]];src.playbackRate.value=o.slow?0.75:1;src.connect(c.destination);
      src.onended=()=>{if(curSrc===src)curSrc=null;o.onend&&o.onend();};src.start(0,hit[1][0],hit[1][1]);curSrc=src;return;}catch(e){console.warn(e);}}
  tts(st,o);
}
function tts(st,o){
  if(!('speechSynthesis' in window)){o.onend&&o.onend();return;}
  const u=new SpeechSynthesisUtterance(st);u.lang='en-US';const vv=pickVoice(o.g);if(vv)u.voice=vv;u.rate=o.slow?0.6:0.92;
  if(o.onend){let d=false;const f=()=>{if(!d){d=true;o.onend();}};u.onend=f;u.onerror=f;}
  speechSynthesis.speak(u);
}
function stopAll(){playTok++;try{speechSynthesis.cancel();}catch(e){}if(curSrc){const x=curSrc;curSrc=null;x.onended=null;try{x.stop();}catch(e){}}$$('.now').forEach(e=>e.classList.remove('now'));}
function speakNow(t,o){stopAll();say(t,o||{});}

/* ================= word popup ================= */
let selEl=null;
function showPop(el){
  const w=el.dataset.w, ar=el.dataset.ar||lookup(w), sw=el.dataset.sayw||w;
  if(selEl) selEl.classList.remove('sel'); selEl=el; el.classList.add('sel');
  $('#popW').textContent=w;
  const a=$('#popA'); if(ar){a.textContent=ar;a.classList.remove('none');}else{a.textContent='استمع للنطق 🔊';a.classList.add('none');}
  $('#popS').onclick=e=>{e.stopPropagation();speakNow(sw);};
  $('#popSl').onclick=e=>{e.stopPropagation();speakNow(sw,{slow:true});};
  const p=$('#pop');p.classList.add('on');
  const r=el.getBoundingClientRect(),pw=p.offsetWidth,ph=p.offsetHeight;
  let left=r.left+r.width/2-pw/2+scrollX;left=Math.max(8+scrollX,Math.min(left,scrollX+innerWidth-pw-8));
  let top=r.bottom+8+scrollY;if(r.bottom+ph+16>innerHeight)top=r.top-ph-8+scrollY;
  p.style.left=left+'px';p.style.top=top+'px';speakNow(sw);
}
function hidePop(){$('#pop').classList.remove('on');if(selEl){selEl.classList.remove('sel');selEl=null;}}
document.addEventListener('click',e=>{
  const w=e.target.closest('.w'); if(w){e.stopPropagation();e.preventDefault();showPop(w);const vc=w.closest('.vc');if(vc)vocabSeen(vc.dataset.w);return;}
  const s=e.target.closest('[data-say]'); if(s){speakNow(s.dataset.say,{g:s.dataset.g});return;}
  if(!e.target.closest('#pop')) hidePop();
});
/* ================= EXERCISE ENGINE ================= */
const S={},EXD={};
function reg(id,total,act){S[id]={total,got:0,ans:0,act};}
function scoreIt(id,ok){const s=S[id];s.ans++;if(ok)s.got++;const sc=$('#sc-'+id);if(sc){sc.textContent=`${s.got} / ${s.total}`;sc.classList.toggle('full',s.ans===s.total);}
  if(s.ans===s.total){done(CUR,s.act);toast(s.got===s.total?'🌟 Perfect! '+s.got+'/'+s.total:'👏 '+s.got+' / '+s.total);}}
function exWrap(id,num,d,inner){return `<div class="ex" id="ex-${id}"><div class="ex-h"><span class="n">${num}</span><div><b>${d.title}</b><div class="ar">${d.ar||''}</div></div><span class="sc" id="sc-${id}">0 / ${S[id].total}</span></div><div id="in-${id}">${inner}</div></div>`;}
function mcqInner(id,d){
  return d.items.map((it,i)=>{
    let bk=0;const q=it.q!==undefined?T(it.q).replace(/_{2,}/g,()=>`<span class="blank" data-bl="${id}|${i}" data-bk="${bk++}">&nbsp;</span>`):'';
    const sayT=it.say||(it.sayNum?nWord(it.sayNum):(it.q||''));
    return `<div class="it"><span class="qn">${i+1}.</span>${it.pic?`<span class="pic">${it.pic}</span>`:''}<button class="spk sm" data-say="${esc(plain(sayT))}" title="Listen">🔊</button><span class="qt">${q||'<i style="color:var(--mut)">Listen 🎧</i>'}</span><span class="opts">${it.o.map((o,k)=>`<button class="opt" data-ex="${id}" data-i="${i}" data-k="${k}">${esc(o)}</button>`).join('')}</span><span class="mark" id="mk-${id}-${i}"></span></div>`;
  }).join('')+`<div class="ex-foot"><button class="btn b-soft" onclick="resetEx('${id}')">↻ Try again</button></div>`;
}
function ordInner(id,d){return d.items.map((it,i)=>{const sh=seeded(it.c.map((c,k)=>k),i*7+3);
  return `<div class="it ord" id="o-${id}-${i}"><span class="qn">${i+1}.</span><div class="line" id="ol-${id}-${i}"></div><div class="tiles" id="ot-${id}-${i}">${sh.map(k=>`<button class="tile" data-ord="${id}" data-i="${i}" data-k="${k}">${esc(it.c[k])}</button>`).join('')}</div></div>`;}).join('')+`<div class="ex-foot"><button class="btn b-soft" onclick="resetEx('${id}')">↻ Try again</button></div>`;}
function fillParts(it){if(it.before!==undefined)return {parts:[it.before||'',it.after||''],ans:it.ans,full:it.full,bank:1};const q=String(it.q||'');return {parts:q.split(/_{2,}/),ans:String(it.a==null?'':it.a),full:q.replace(/_{2,}/,String(it.a||'').split('|')[0].split(' / ')[0]).replace(/\s*\(.*?\)/g,''),bank:0};}
const fexp=w=>String(w).toLowerCase().replace(/[’‘`]/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ').trim().replace(/\bcan't\b/g,'cannot').replace(/\bwon't\b/g,'will not').replace(/\bshan't\b/g,'shall not').replace(/n't\b/g,' not').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/'re\b/g,' are').replace(/'d\b/g,' would').replace(/\bi'm\b/g,'i am').replace(/\bcan not\b/g,'cannot').replace(/\s+/g,' ').trim();
function fillOk(v,ans){return String(ans).split('|').some(a=>fexp(a)===fexp(v));}
function fillInner(id,d){const bank=d.items.some(it=>it.before!==undefined);return d.items.map((it,i)=>{const F=fillParts(it);return `<div class="it"><span class="qn">${i+1}.</span><button class="spk sm" data-say="${esc(F.full||'')}" data-g="${it.g||''}">🔊</button><span class="qt">${it.who?`<b style="color:var(--g5)">${it.who}:</b> `:''}${F.parts.map((pt,k)=>T(pt)+(k<F.parts.length-1?` <input class="fillin" data-fill="${id}" data-i="${i}" data-k="${k}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="?"> `:'')).join('')}</span><span class="mark" id="mk-${id}-${i}"></span></div>`;}).join('')
  +`<div class="ex-foot">${bank?`<span class="ar" style="color:var(--mut);font-size:13px;margin-inline-end:auto">💡 ${d.items.map(x=>x.ans).sort().join(' · ')}</span>`:'<span style="margin-inline-end:auto"></span>'}<button class="btn b-g" onclick="checkFill('${id}')">✔ Check</button><button class="btn b-soft" onclick="resetEx('${id}')">↻</button></div>`;}
function innerOf(id,d){return d.type==='ord'?ordInner(id,d):d.type==='fill'?fillInner(id,d):mcqInner(id,d);}
function fillBlanks(sel,ans){const bs=$$(sel);if(!bs.length)return;const parts=String(ans).split(/\s+\/\s+/);bs.forEach((b,j)=>{b.textContent=parts.length===bs.length?parts[j]:(j===0?ans:'');b.classList.add('ok');});}
function makeEx(id,num,d,act){if(window.mixAll&&d&&d.items)mixAll(d.items);EXD[id]=d;reg(id,d.items.length,act);return exWrap(id,num,d,innerOf(id,d));}
function resetEx(id){const d=EXD[id];S[id].got=0;S[id].ans=0;$('#in-'+id).innerHTML=innerOf(id,d);const sc=$('#sc-'+id);sc.textContent=`0 / ${S[id].total}`;sc.classList.remove('full');}
document.addEventListener('click',e=>{
  const b=e.target.closest('.opt[data-ex]'); if(b){
    const id=b.dataset.ex,i=+b.dataset.i,k=+b.dataset.k,it=EXD[id].items[i];const btns=$$(`.opt[data-ex="${id}"][data-i="${i}"]`);if(btns[0].disabled)return;
    btns.forEach(x=>x.disabled=true);const ok=k===it.a;b.classList.add(ok?'ok':'bad');if(!ok)btns[it.a].classList.add('show');
    $(`#mk-${id}-${i}`).textContent=ok?'✅':'❌';fillBlanks(`.blank[data-bl="${id}|${i}"]`,it.o[it.a]);
    if(ok){burstAt(b,'🎉');if(it.q&&EXD[id].speak&&/_{2,}/.test(it.q))speakNow(plain(it.q.replace(/_{2,}/,it.o[it.a]).replace(/ \(.*\)$/,'').replace(/ — .*$/,'')));} else sfx(false);
    if(it.x){const row=b.closest('.it');if(row&&!(row.nextElementSibling&&row.nextElementSibling.classList.contains('xpl')))row.insertAdjacentHTML('afterend',`<div class="xpl ${ok?'xok':'xbad'}" dir="rtl"><b>${ok?'✅ صح!':'💡 الفخ هنا:'}</b> ${window.XPL?XPL(it.x):esc(it.x)}</div>`);}
    scoreIt(id,ok);return;}
  const t=e.target.closest('.tile[data-ord]'); if(t){
    const id=t.dataset.ord,i=+t.dataset.i;const line=$(`#ol-${id}-${i}`),tiles=$(`#ot-${id}-${i}`);if(line.dataset.done)return;
    if(t.parentElement===tiles){line.appendChild(t);t.classList.add('in');}else{tiles.appendChild(t);t.classList.remove('in');}
    if(!tiles.children.length){const it=EXD[id].items[i];const ok=[...line.children].map(x=>+x.dataset.k).join()===it.a.join();line.dataset.done=1;line.classList.add(ok?'ok':'bad');
      const S2=ordSentence(it);line.insertAdjacentHTML('beforeend',`<span class="mark">${ok?'✅':'❌'}</span>`);
      if(!ok)$(`#o-${id}-${i}`).insertAdjacentHTML('beforeend',`<div class="fix">✔ ${esc(S2)}</div>`);else burstAt(line,'🎉');speakNow(S2);scoreIt(id,ok);}}
});
function ordSentence(it){const s=it.a.map(k=>it.c[k]).join(' ');return s.charAt(0).toUpperCase()+s.slice(1)+(/[.!?]$/.test(s)?'':'.');}
function checkFill(id){const d=EXD[id];if(S[id].ans)return;
  d.items.forEach((it,i)=>{const F=fillParts(it);const ins=$$(`.fillin[data-fill="${id}"][data-i="${i}"]`);if(!ins.length)return;const parts=ins.length>1?F.ans.split(/\s+\/\s+/):[F.ans];let ok=true;
   ins.forEach((inp,j)=>{const a=parts[j]!==undefined?parts[j]:'';const good=fillOk(inp.value.trim(),a);if(!good)ok=false;inp.classList.add(good?'ok':'bad');inp.disabled=true;if(!good){const show=a.split('|')[0];inp.value=inp.value?`${inp.value} → ${show}`:show;}});
   $(`#mk-${id}-${i}`).textContent=ok?'✅':'❌';scoreIt(id,ok);});}
let AC=null;function sfx(ok){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=ok?880:200;g.gain.value=.06;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+.25);o.stop(AC.currentTime+.26);}catch(e){}}

/* ================= SECTION BUILDERS ================= */
function secH(ic,title,ar,acts){return `<div class="sec-h"><div class="ic">${ic}</div><div><h2>${title}</h2><div class="ar">${ar}</div></div>${acts?`<span class="done" data-act="${acts}">⬜</span>`:''}</div>`;}
function tip(en,ar){return `<div class="tip"><img src="${PK().ch}" alt=""><div><b>${LV(LVL).chn}'s tip:</b> ${T(en)}<div class="ar">${ar}</div></div></div>`;}
let SECMODE='all';
function jump(id){
  SECMODE=id; stopAll(); $$('video').forEach(v=>v.pause());
  $$('.sec').forEach(sec=>sec.classList.toggle('hide',id!=='all'&&sec.id!=='s-'+id));
  $$('.tip-top').forEach(t=>t.classList.toggle('hide',id!=='all'));
  $$('#secnav [data-jump]').forEach(b=>{const on=b.dataset.jump===id;b.classList.toggle('on',on);if(on){const n=$('#secnav');n.scrollTo({left:b.offsetLeft-n.clientWidth/2+b.clientWidth/2,behavior:'smooth'});}});
  const nav=$('#secnav'),el=document.getElementById('s-'+id);
  const top=id==='all'||!el?0:(el.getBoundingClientRect().top+scrollY-64-nav.offsetHeight-6);
  window.scrollTo({top:Math.max(0,top),behavior:'instant'});
}
function videoPlayer(src,poster,act){return `<div class="vbox">${poster?`<img src="${poster}" alt="" style="display:none" onerror="this.parentNode.innerHTML='<div class=vsoon>🎬 الفيديو بيتجهّز وهينزل قريب جدًا</div>'">`:''}<video src="${src}" poster="${poster||''}" controls playsinline preload="none" ${act?`data-vact="${act}"`:''}></video></div>`;}
function lineHTML(v,L,i){const p=v.sp[L[0]];return `<div class="tline" data-li="${i}"><span class="who-av ${p.g[0]==='f'?'f':'m'}">${p.n.charAt(0)}</span><div style="flex:1"><b>${p.n}</b>${T(L[1])}<div class="ar">${L[2]}</div></div><button class="spk sm" data-say="${esc(L[1])}" data-g="${p.g}">🔊</button></div>`;}
function fillFrom(v){return {type:'fill',title:'Complete the conversation',ar:'أكمل المحادثة من الفيديو',items:v.fill.map(([li,word])=>{const L=v.lines[li];const t=L[1];const k=t.toLowerCase().indexOf(word.toLowerCase());const p=v.sp[L[0]];return {who:p.n,g:p.g,full:t,before:t.slice(0,k),after:t.slice(k+word.length),ans:t.substr(k,word.length)};})};}
function gramBlocks(blocks){return blocks.map(b=>{
  if(b.type==='intro') return `<div class="gintro">${T(b.en)}<div class="ar">${b.ar}</div></div>`;
  if(b.type==='big'){const lg=b.items.some(x=>x.v.length>10); return `<div class="gbig" style="grid-template-columns:${lg?'1fr':`repeat(${b.items.length},1fr)`}">${b.items.map(x=>`<div class="gb gb${x.c}"><div class="v"${lg?' style="font-size:28px;line-height:1.2"':''}>${x.v}</div><span class="p">${x.p}</span>${x.eg.map(e=>`<div class="eg" data-say="${esc(e)}">🔊 ${esc(e)}</div>`).join('')}</div>`).join('')}</div>`;}
  if(b.type==='uses') return `<div class="sub">${b.title} <small>${b.ar||''}</small></div><div class="uses" style="grid-template-columns:repeat(${Math.min(4,b.items.length)},1fr)">${b.items.map(x=>`<div class="use" data-say="${esc(x[2])}"><div class="e">${x[0]}</div><b>${x[1]}</b>${T(x[2])}<div class="ar">${x[3]||''}</div></div>`).join('')}</div>`;
  if(b.type==='table') return `<div class="sub">${b.title}</div><div class="tscroll"><table class="forms"><tr>${b.head.map(h=>`<th>${h}</th>`).join('')}<th></th></tr>${b.rows.map(r=>`<tr>${r.map((c,i)=>`<td class="${b.neg===i?'neg':''}">${T(c)}</td>`).join('')}<td><button class="spk sm" data-say="${esc(r.filter(c=>/[a-z]{2}/i.test(c)).join('. '))}">🔊</button></td></tr>`).join('')}</table></div>`;
  if(b.type==='list') return `<div class="sub">${b.title}</div><div class="chips">${b.items.map(s=>`<button class="chip" data-say="${esc(s)}">🔊 ${esc(s)}</button>`).join('')}</div>`;
  if(b.type==='parts') return `<div class="sub">${b.title} <small>${b.ar}</small></div><div class="parts">${b.parts.map((p,i)=>`<div class="part pc${i}"><b>${p[0]}</b><span>${p[1]}</span><small class="ar">${p[2]}</small></div>`).join('')}</div>`;
  if(b.type==='preps') return `<div class="preps">${b.items.map(x=>`<div class="prep" data-say="${esc(x[2])}"><div class="e">${x[0]}</div><b>${x[1]}</b><div class="s">${T(x[2])}</div><div class="ar">${x[3]}</div></div>`).join('')}</div>`;
  if(b.type==='clocks') return `<div class="clocks">${b.items.map(x=>`<div class="clock" data-say="${esc(x[1])}">${clockSVG(x[0])}<b>${x[0]}</b><span>${esc(x[1])}</span></div>`).join('')}</div>`;
  if(b.type==='tip') return tip(b.en,b.ar);
  return '';}).join('');}
function clockSVG(t){const [h,m]=t.split(':').map(Number);const ma=m*6,ha=(h%12)*30+m/2;
  return `<svg viewBox="0 0 100 100" width="84" height="84"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#0C6115" stroke-width="5"/>${[...Array(12)].map((_,i)=>{const a=i*30*Math.PI/180;return `<circle cx="${50+38*Math.sin(a)}" cy="${50-38*Math.cos(a)}" r="${i%3?1.6:3}" fill="#0A2116"/>`;}).join('')}<line x1="50" y1="50" x2="${50+24*Math.sin(ha*Math.PI/180)}" y2="${50-24*Math.cos(ha*Math.PI/180)}" stroke="#0A2116" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="${50+34*Math.sin(ma*Math.PI/180)}" y2="${50-34*Math.cos(ma*Math.PI/180)}" stroke="#FBA204" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#0C6115"/></svg>`;}
function gMemory(){const P=UNITS[CUR].games.pairs;
  const cards=seeded([...P.map((p,i)=>({k:i,t:'e',v:p[0]})),...P.map((p,i)=>({k:i,t:'w',v:p[1]}))],Date.now()%9973);let open=[],got=0,moves=0,t0=Date.now(),lock=false;
  openModal(`<h2 class="fred" style="margin:0;color:var(--g7)">🧠 Memory Challenge</h2><div class="hud"><span>Moves: <b id="mm">0</b></span><span>⏱ <b id="mt">0</b>s</span></div><div class="mem">${cards.map((c,i)=>`<button class="mc" data-i="${i}"><span class="q">?</span></button>`).join('')}</div>`,()=>clearInterval(tm));
  const tm=setInterval(()=>{const e=$('#mt');if(e)e.textContent=Math.round((Date.now()-t0)/1000);},1000);
  $$('.mc').forEach(b=>b.onclick=()=>{if(lock)return;const c=cards[+b.dataset.i];if(b.classList.contains('up')||b.classList.contains('got'))return;
    b.classList.add('up');b.innerHTML=c.t==='e'?`<span class="e">${c.v}</span>`:c.v;if(c.t==='w')say(c.v);open.push([b,c]);
    if(open.length===2){moves++;$('#mm').textContent=moves;const [[b1,c1],[b2,c2]]=open;open=[];
      if(c1.k===c2.k&&c1.t!==c2.t){b1.classList.add('got');b2.classList.add('got');got++;burstAt(b2,'🎉');sfx(true);
        if(got===P.length){clearInterval(tm);const secs=Math.round((Date.now()-t0)/1000);setTimeout(()=>endGame('memory',Math.max(50,1000-moves*25-secs*5),'🎉 You did it!'),600);}}
      else{lock=true;setTimeout(()=>{[b1,b2].forEach(x=>{x.classList.remove('up');x.innerHTML='<span class="q">?</span>';});lock=false;},800);}}});}
function gSpell(){const words=seeded(UNITS[CUR].games.spell,Date.now()%7919).slice(0,6);let qi=0,score=0,typed=[];
  openModal(`<h2 class="fred" style="margin:0;color:var(--g7)">🔤 Spelling Bee</h2><div class="hud"><span>Word <b id="sq">1</b>/6</span><span>⭐ <b id="ss">0</b></span></div><div id="sgame"></div>`);
  const show=()=>{const [e,w0]=words[qi];const w=w0.toLowerCase().replace(/[^a-z]/g,'');typed=[];const Lt=seeded(w.split(''),qi*13+w.length);
    $('#sgame').innerHTML=`<div class="big-e">${e}</div><div style="text-align:center"><button class="btn b-g" data-say="${esc(w0)}">🔊 Listen</button></div><div class="slots">${w.split('').map(()=>'<span></span>').join('')}</div><div class="letters">${Lt.map(c=>`<button data-c="${c}">${c}</button>`).join('')}</div><div style="text-align:center"><button class="btn b-soft" id="sundo">⌫ Undo</button></div>`;
    say(w0);
    $$('.letters button').forEach(b=>b.onclick=()=>{b.disabled=true;typed.push(b);const sl=$$('.slots span');sl[typed.length-1].textContent=b.dataset.c;
      if(typed.length===w.length){const ok=typed.map(x=>x.dataset.c).join('')===w;if(ok){score+=100;burstAt(sl[sl.length-1],'🎉');sfx(true);}else{sfx(false);sl.forEach((s,i)=>{s.textContent=w[i];s.style.color='var(--bad)';});}
        say(w0);$('#ss').textContent=score;setTimeout(()=>{qi++;if(qi<words.length){$('#sq').textContent=qi+1;show();}else endGame('spell',score,score>=500?'🐝 Spelling star!':'👏 Good try!');},1400);}});
    $('#sundo').onclick=()=>{const b=typed.pop();if(!b)return;b.disabled=false;$$('.slots span')[typed.length].textContent='';};};show();}
function gSpeed(){const Q=seeded(UNITS[CUR].games.speed,Date.now()%6007);let qi=0,score=0,left=45;
  openModal(`<h2 class="fred" style="margin:0;color:var(--g7)">⚡ Speed Challenge</h2><div class="hud"><span>⭐ <b id="ps">0</b></span><span>⏱ <b id="pt">45</b>s</span></div><div class="timer"><i id="pbar" style="width:100%"></i></div><div class="speedq" id="pq" style="margin-top:12px"></div><div class="tf"><button class="t" id="pT">✔ Correct</button><button class="f" id="pF">✖ Wrong</button></div>`,()=>clearInterval(tm));
  const show=()=>{$('#pq').textContent=Q[qi%Q.length][0];};
  const ans=v=>{const ok=Q[qi%Q.length][1]===v;score=Math.max(0,score+(ok?10:-5));$('#ps').textContent=score;burstAt($(v?'#pT':'#pF'),ok?'✅':'❌');sfx(ok);qi++;show();};
  $('#pT').onclick=()=>ans(true);$('#pF').onclick=()=>ans(false);show();
  const tm=setInterval(()=>{left--;const t=$('#pt');if(!t){clearInterval(tm);return;}t.textContent=left;$('#pbar').style.width=(left/45*100)+'%';if(left<=0){clearInterval(tm);endGame('speed',score,score>=100?'⚡ Super fast!':'👏 Nice!');}},1000);}
function openModal(html,onClose){const m=$('#modal');$('#mbody').innerHTML=html;m.classList.add('on');m._close=onClose;}
function closeModal(){const m=$('#modal');if(!m||!m.classList.contains('on'))return;m.classList.remove('on');if(m._close){const f=m._close;m._close=null;f();}}
