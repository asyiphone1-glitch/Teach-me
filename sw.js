/* 18.11.2026: המטמון tm-tts (קבצי הקול של הילה) לא נמחק בעדכון. */
/* teach-me — תמיד הגרסה החדשה (14.11.2026, אושר).
   קבצי האפליקציה (html/js): קודם מהרשת — כך כל חומר חדש מגיע מיד. אם אין אינטרנט, או שהרשת איטית מ-4 שניות —
   מהזיכרון של הטלפון (והגרסה החדשה ממשיכה לרדת ברקע). תמונות, אייקונים וגופנים: מהזיכרון, ומתעדכנים ברקע. */
const C='tm-v145', CM='tm-mat';
const CORE=['./','index.html','tm-err.js','firebase-bridge.js','tm-voice.js','tm-tips.js','tm-tutor.js','tm-play.js','tm-book.js','tm-errs.js','tm-tabs.js','tm-side.js','tm-0512.js','tm-sync.js','tm-girls.js','tm-prize.js','tm-1512.js','tm-2212.js','tm-2412.js','tm-2512.js','tm-2512b.js','tm-hist.js','tm-status.js','tm-2612.js','tm-math2.js','manifest.webmanifest','icon-192.png','dictation.html','kefel.html','hivur.html','verbs.html','reading.html','t3d.js','lib/three-r128.min.js'];
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(Promise.all([caches.open(C).then(c=>c.addAll(CORE).catch(()=>{})),matAll()])); });
/* 📚 24.12.2026 (אושר): חומר הלימוד בקובץ לכל ילדה — mat/<ילדה>.js?v=<גרסה>. יורד רק כשה-v השתנה, ונשאר בזיכרון בין עדכונים */
const matKeep=t=>{ const L=[...new Set(String(t).match(/mat\/[a-z]+\.js\?v=[0-9a-f]+/g)||[])].map(x=>new URL(x,self.registration.scope).href); if(L.length<4) return Promise.resolve();
  return caches.open(CM).then(c=>Promise.all(L.map(u=>c.match(u).then(h=>h||fetch(u,{cache:'no-cache'}).then(r=>r.ok?c.put(u,r):0)))).then(()=>c.keys()).then(ks=>Promise.all(ks.filter(k=>L.indexOf(k.url)<0).map(k=>c.delete(k))))).catch(()=>{}); };
const matAll=()=>fetch('index.html',{cache:'no-cache'}).then(r=>r.text()).then(matKeep).catch(()=>{});
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==CM&&k!=='tm-tts').map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url);
  const mine=u.origin===location.origin, cdn=/gstatic\.com\/firebasejs|fonts\.(googleapis|gstatic)\.com/.test(u.href);
  if(!mine&&!cdn) return;
  /* 16.12.2026: סרטוני הזוכה (mp4) ישר מהרשת — אייפון צריך בקשות חלקיות (Range) לווידאו */
  if(mine&&/\.mp4$/.test(u.pathname)) return;
  if(mine&&/\/mat\/[a-z]+\.js$/.test(u.pathname)&&u.search){
    e.respondWith(caches.open(CM).then(c=>c.match(r.url).then(h=>h||fetch(r.url,{cache:'no-cache'}).then(res=>{ if(res&&res.ok) c.put(r.url,res.clone()).catch(()=>{}); return res; }).catch(()=>c.keys().then(ks=>{ const o=ks.find(k=>new URL(k.url).pathname===u.pathname); return o?c.match(o):Response.error(); })))));
    return;
  }
  const key=mine?new Request(u.origin+u.pathname):r;   /* בלי #קוד-ילדה ובלי ?פרמטרים — אותו קובץ */
  const fresh=mine&&(r.mode==='navigate'||/(\/|\.html|\.js|\.json|\.webmanifest)$/.test(u.pathname));
  e.respondWith(caches.open(C).then(c=>{
    const net=fetch(r,mine?{cache:'no-cache'}:undefined).then(res=>{ if(res&&(res.ok||res.type==='opaque')) c.put(key,res.clone()).catch(()=>{}); return res; });
    if(fresh){
      /* קודם רשת; אם נכשלה או איטית — מהזיכרון */
      return new Promise(done=>{
        let over=false; const fin=x=>{ if(!over){ over=true; done(x); } };
        const fromCache=()=>c.match(key).then(h=>h||c.match('index.html')).then(h=>{ if(h) fin(h); else net.then(fin,()=>fin(Response.error())); });
        const t=setTimeout(fromCache,4000);
        net.then(res=>{ clearTimeout(t); if(res&&res.ok) fin(res); else fromCache(); },()=>{ clearTimeout(t); fromCache(); });
        e.waitUntil(net.catch(()=>{}));
      });
    }
    return c.match(key).then(hit=>{
      if(hit){ e.waitUntil(net.catch(()=>{})); return hit; }
      return net.catch(()=>c.match('index.html'));
    });
  }));
});

/* 🔔 תזכורות לבחינות גם כשהאפליקציה סגורה (10.11.2026) */
self.addEventListener('push',e=>{
  let p={}; try{ p=e.data?e.data.json():{}; }catch(x){ p={body:e.data?e.data.text():''}; }
  const n=p.notification||p;
  e.waitUntil(self.registration.showNotification(n.title||'teach-me',{
    body:n.body||'', icon:n.icon||'icon-192.png', badge:'icon-192.png', lang:'he', dir:'rtl',
    tag:n.tag||'tm', data:{url:n.url||'./'}
  }));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||'./';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{
    /* 13.12.2026: התראה עם ?go= (כרטיסיות) — גם כשהאפליקציה פתוחה, עוברים לכתובת */
    for(const c of L){ if('focus' in c){ if(/[?&]go=/.test(url)&&'navigate' in c) return c.navigate(url).then(w=>(w||c).focus()).catch(()=>c.focus()); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
