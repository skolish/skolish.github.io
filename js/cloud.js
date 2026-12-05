/* Skolish — Google sign-in + approval gate (Firebase project shared with Lingo Planet, separate sk_* collections) */
window.SK_CFG={
  owner:'diaamagdy4112000@gmail.com',
  firebase:{apiKey:"AIzaSyCtuI4ID7jVpBCGsRij4b-T8vaniSTL8h0",authDomain:(/github\.io$/.test(location.hostname)?location.hostname:"lingo-planet.firebaseapp.com"),projectId:"lingo-planet",storageBucket:"lingo-planet.firebasestorage.app",messagingSenderId:"480687769420",appId:"1:480687769420:web:6e3087fb7e998e968071e9"}
};
const CLOUD={ok:false,user:null,doc:null,pub:null,auth:null,db:null,
  async init(cb){
    if(!window.firebase){CLOUD.ok=false;return cb();}
    try{firebase.initializeApp(SK_CFG.firebase);}catch(e){}
    CLOUD.auth=firebase.auth();CLOUD.db=firebase.firestore();CLOUD.ok=true;
    try{await CLOUD.auth.getRedirectResult();}catch(e){console.warn(e);}
    CLOUD.auth.onAuthStateChanged(async u=>{CLOUD.user=u;CLOUD.doc=null;
      if(u){try{const d=await CLOUD.db.collection('sk_students').doc(u.uid).get();CLOUD.doc=d.exists?d.data():null;}catch(e){console.warn(e);}
        try{const p=await CLOUD.db.collection('config').doc('sk_public').get();CLOUD.pub=p.exists?p.data():null;}catch(e){}
        await CLOUD.checkStaff();}
      cb();});
  },
  isOwner(){return CLOUD.user&&(CLOUD.user.email||'').toLowerCase()===SK_CFG.owner;},
  async google(){const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
    const mob=/Android|iPhone|iPad/i.test(navigator.userAgent)||matchMedia('(display-mode: standalone)').matches;try{if(mob)await CLOUD.auth.signInWithRedirect(p);else await CLOUD.auth.signInWithPopup(p);}catch(e){if(/popup|operation-not-supported|web-storage|cancelled/i.test(e.code||''))await CLOUD.auth.signInWithRedirect(p);else toast('⚠️ '+(e.code||e.message||e));}},
  async register(name,grade,phone,term){const u=CLOUD.user;
    const doc={name,email:u.email,grade:+grade,term:+(term||1),phone:phone||'',status:'pending',created:Date.now()};
    await CLOUD.db.collection('sk_students').doc(u.uid).set(doc);CLOUD.doc=doc;},
  async refresh(){if(!CLOUD.user)return;const d=await CLOUD.db.collection('sk_students').doc(CLOUD.user.uid).get();CLOUD.doc=d.exists?d.data():null;},
  async logout(){await CLOUD.auth.signOut();},
  /* access key per year+term: "1_1" = أولى ثانوي الترم الأول. Old key "1" (before terms) = الترم الأول فقط */
  granted(g,t){t=t||1;if(CLOUD.isOwner()||CLOUD.staff)return true;const d=CLOUD.doc;if(!(d&&d.status==='approved'&&d.grades))return false;return !!(d.grades[g+'_'+t]||(t===1&&d.grades[g]===true));},
  anyGranted(){return [9,1,2,4,3].some(g=>CLOUD.granted(g,1)||CLOUD.granted(g,2));},
  staff:false,
  async checkStaff(){CLOUD.staff=false;if(!CLOUD.user)return;try{const s=await CLOUD.db.collection('config').doc('sk_staff').get();const a=(s.exists&&s.data().admins)||[];CLOUD.staff=a.includes((CLOUD.user.email||'').toLowerCase());}catch(e){}},
  _t:null,saveProg(p){if(!CLOUD.ok||!CLOUD.user||!CLOUD.doc)return;clearTimeout(CLOUD._t);CLOUD._t=setTimeout(()=>{CLOUD.db.collection('sk_students').doc(CLOUD.user.uid).set({xp:p.xp||0,streak:p.streak||0,prog:p.prog||{},tests:p.tests||{},last:Date.now()},{merge:true}).catch(e=>console.warn(e));},2500);}
};
