/* Skolish — sounds, taps, praise voice and Foxy animation */
(function(){
 const SND={on:(function(){try{return localStorage.getItem('sk_snd')!=='0'}catch(e){return true}})()};
 window.SND=SND;
 let ctx=null;const ac=()=>{if(!ctx){try{ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ctx&&ctx.state==='suspended')ctx.resume();return ctx;};
 function tone(freqs,dur,type,vol,gap){const c=ac();if(!c||!SND.on)return;let t=c.currentTime;(Array.isArray(freqs)?freqs:[freqs]).forEach(f=>{const o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||.08,t+.012);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.02);t+=gap||dur*.55;});}
 const FX={
  tap(){tone([660],.07,'triangle',.05)},
  open(){tone([523,784],.12,'sine',.07,.06)},
  good(){tone([659,880,1175],.16,'sine',.09,.08)},
  bad(){tone([330,247],.2,'triangle',.08,.12)},
  win(){tone([523,659,784,1047],.2,'sine',.09,.11)}
 };
 window.FX=FX;
 const cache={};function clip(n){if(!SND.on)return;try{let a=cache[n];if(!a){a=cache[n]=new Audio('audio/fx/'+n+'.mp3');a.preload='auto';}a.currentTime=0;a.volume=.9;const p=a.play();if(p&&p.catch)p.catch(()=>{});}catch(e){}}
 window.fxClip=clip;
 let lastPraise=0,lastSfx=0;
 function praise(ok){const now=Date.now();if(now-lastPraise<900)return;lastPraise=now;
  if(ok){FX.good();if(Math.random()<.7)setTimeout(()=>clip('ok'+(1+Math.floor(Math.random()*6))),260);}
  else{FX.bad();setTimeout(()=>clip('no'+(1+Math.floor(Math.random()*3))),200);}}
 window.praise=praise;
 // replace the old beep
 window.sfx=function(ok){const now=Date.now();if(now-lastSfx<250)return;lastSfx=now;praise(!!ok);};
 // every "correct" burst also plays praise
 const ob=window.burstAt;if(typeof ob==='function'){window.burstAt=function(el,e){try{if(/🎉|✅|🌟/.test(e||''))sfx(true);}catch(x){}return ob.apply(this,arguments);};}
 // taps on anything clickable
 document.addEventListener('pointerdown',ev=>{const t=ev.target.closest('a,button,.aicon,.ucard,[data-pi],[data-say],label,.opt');if(!t)return;
  if(t.matches('.aicon,.ucard,.ucard *'))FX.open();else FX.tap();
  const r=t.getBoundingClientRect();if(t.matches('.aicon,.ucard')){const s=document.createElement('i');s.className='tapring';s.style.left=(ev.clientX-r.left)+'px';s.style.top=(ev.clientY-r.top)+'px';t.style.position=t.style.position||'relative';t.appendChild(s);setTimeout(()=>s.remove(),520);}},{passive:true});
 // sound toggle
 window.toggleSnd=function(){SND.on=!SND.on;try{localStorage.setItem('sk_snd',SND.on?'1':'0')}catch(e){}document.querySelectorAll('.sndbtn').forEach(b=>b.textContent=SND.on?'🔊':'🔇');if(SND.on)FX.open();};
 // Foxy: animate + welcome once per session
 let greeted=false;try{greeted=sessionStorage.getItem('sk_hi')==='1'}catch(e){}
 function decorate(){
  document.querySelectorAll('img[src*="foxy-"]').forEach(im=>{if(!im.classList.contains('foxyanim')&&!im.closest('.vbox'))im.classList.add('foxyanim');});
  const top=document.querySelector('header.top .in');if(top&&!top.querySelector('.sndbtn')){const b=document.createElement('button');b.className='pill sndbtn';b.title='الصوت';b.textContent=SND.on?'🔊':'🔇';b.onclick=e=>{e.stopPropagation();toggleSnd();};const av=top.querySelector('.avatar');top.insertBefore(b,av||null);}
  const home=document.querySelector('img[src*="foxy-fun"]');
  if(home&&!greeted){greeted=true;try{sessionStorage.setItem('sk_hi','1')}catch(e){}
   home.classList.add('foxywave');
   const go=()=>{FX.win();setTimeout(()=>clip('hi'),450);};
   const c=ac();if(c&&c.state==='running')go();else{const once=()=>{document.removeEventListener('pointerdown',once,true);go();};document.addEventListener('pointerdown',once,true);}}
 }
 new MutationObserver(()=>decorate()).observe(document.documentElement,{childList:true,subtree:true});
 document.addEventListener('DOMContentLoaded',decorate);
 // ---- Foxy poses + encouragement ----
 const POSES=['foxy-thumb','foxy-cool','foxy-great','foxy-cando','foxy-book','foxy-think','foxy-head'];
 const CHEERS=[['🔥','3 صح ورا بعض! كمّل يا بطل','foxy-great'],['🌟','إنت ماشي صاروخ!','foxy-cool'],['💪','برافو! مستواك بيعلى','foxy-thumb'],['🏆','ممتاز! كده إنت جاهز للامتحان','foxy-cando'],['🚀','5 صح! مفيش حاجة توقفك','foxy-great']];
 const MOTIV=['كل تمرين بتحله بيقرّبك من الدرجة النهائية 💪','إنت أشطر مما تتخيل! 🌟','خطوة صغيرة كل يوم = نتيجة كبيرة 🚀','يلا نكسب نقاط النهارده ⭐','الغلط أول طريق الصح، كمّل 😉'];
 let streak=0;
 const _pr=praise;window.praise=function(ok){_pr(ok);if(ok){streak++;if(streak===3||streak===5||streak%8===0){const c=CHEERS[Math.floor(Math.random()*CHEERS.length)];cheer(c[0]+' '+c[1].replace(/^\d+/,streak),c[2]);}}else streak=0;};
 window.sfx=function(ok){const now=Date.now();if(now-lastSfx<250)return;lastSfx=now;window.praise(!!ok);};
 function cheer(t,pose){const d=document.createElement('div');d.className='cheer';d.innerHTML=`<img src="img/${pose}.png" alt="">${t}`;document.body.appendChild(d);setTimeout(()=>clip('ok5'),150);setTimeout(()=>d.remove(),1900);}
 window.cheer=cheer;
 function poses(){
  const uh=document.querySelector('.uhero img.ch');if(uh&&!uh.dataset.posed){const mm=(location.hash||'').match(/unit-(\d)/);const n=mm?+mm[1]:1;uh.src='img/'+POSES[(n-1)%POSES.length]+'.png';uh.dataset.posed=1;}
  const hero=null;if(hero){const m=document.createElement('div');m.className='motiv';m.textContent=MOTIV[Math.floor(Math.random()*MOTIV.length)];const t=hero.querySelector('h1');if(t&&t.parentNode)t.parentNode.insertBefore(m,t.nextSibling);}
 }
 new MutationObserver(()=>poses()).observe(document.documentElement,{childList:true,subtree:true});

})();
