/* ================================================================
   teach-me — 🎁 פרסי חוויה במקום כסף + 🎯 יעד אישי (אושר ע״י ההורה 13.12.2026, נבנה 14.12)
   - בתחרות השבועית אין כסף. מקום 1 בוחרת פרס משפחתי. מקומות 2–3 בוחרות פרס אישי.
   - יעד אישי: לכל ילדה יעד שבועי ≈20% מעל הממוצע שלה ב-4 השבועות שלפני. מי שעוברת אותו מקבלת שובר אישי,
     גם בלי פודיום. שובר אחד לילדה בשבוע (מקום 1 = משפחתי, אחרת אישי).
   - חלון בחירה (רק בטלפון נעול של הילדה): שישי 11:00, ואם לא בחרה — 13:00, 15:00 ובמוצ״ש 18:30. 4 תמונות, לוחצים על אחת.
     מקומות 2–3 והיעד מחכים שמקום 1 תבחר (או עד 13:00).
   - אחרי הבחירה: שובר בלשונית "אוצרות". "לממש" = ההורים מקבלים התראה (scripts/news.mjs) ופס במסך הפתיחה.
   - הענן: prize/menu (התפריט שההורים עורכים), prize/goal_<שבוע> (היעדים), prize/<ילדה>_<שבוע> (השובר).
   - מתחיל מהשבוע של 13.12.2026 (START). שבועות קודמים לא מקבלים שובר.
   ================================================================ */
(function(){
  const $=id=>document.getElementById(id);
  const lg=k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } };
  const ls=(k,v)=>{ try{ if(v==null) localStorage.removeItem(k); else localStorage.setItem(k,v); }catch(e){} };
  const E=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const KIDS=['aviv','roni','hili','ziv'], NM={aviv:'אביב',roni:'רוני',hili:'הילי',ziv:'זיו'};
  const prof=()=>{ try{ return (typeof PROFILE!=='undefined'&&PROFILE)?PROFILE:null; }catch(e){ return null; } };
  const curPid=()=>{ const P=prof(); return P?P.id:null; };
  const lockPid=()=>{ const l=lg('tm_lock')||window.TM_LOCK||null; return KIDS.indexOf(l)>=0?l:null; };
  const dbx=()=>{ try{ return (typeof DB!=='undefined'&&DB)?DB:null; }catch(e){ return null; } };
  const X=()=>window.TM_PLAYX||{};
  const toast=(h,ms)=>{ try{ X().toast(h,ms); }catch(e){} };
  const confetti=()=>{ try{ X().confetti(); }catch(e){} };
  const dk=t=>{ const d=new Date(t); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };

  const START=new Date(2026,11,13).getTime();   /* השבוע הראשון עם שוברים */
  /* 👭 16.12.2026 (אושר 15.12 לילה, "בלי דירוג בכלל"): מ-16.12 14:00 אין מקומות.
     כל מי שעברה את היעד = שובר אישי. פרס משפחתי אחד בשבוע — בתורות (turn) בין מי שעברו את היעד. */
  const SIS_FROM=Date.parse('2026-12-16T14:00:00+02:00');
  const sisOn=()=>Date.now()>=SIS_FROM;
  /* התור של השבוע: לפי מספר השבוע, ואם בעלת התור לא עברה את היעד — הבאה בתור שעברה */
  function turnOf(ws,passed){ if(!passed.length) return null; const k=Math.round((ws-START)/(7*864e5));
    for(let i=0;i<KIDS.length;i++){ const p=KIDS[((k+i)%KIDS.length+KIDS.length)%KIDS.length]; if(passed.indexOf(p)>=0) return p; } return null; }
  /* 🎯 26.12.2026 (אושר ע״י ההורה): מהשבוע של 27.12 היעד סופר עובדות שונות שידעה בניסיון ראשון (r.f), לא כל תשובה (r.n).
     אותה שאלה = פעם אחת בשבוע. נשמר במסמך נפרד (goalf_), כדי שטלפון עם גרסה ישנה לא ידרוס. התחרות והסרטון נשארו לפי n. */
  const F_FROM=new Date(2026,11,27).getTime(), isF=ws=>ws>=F_FROM, cntR=(ws,r)=>r?((isF(ws)?r.f:r.n)||0):0;
  const MIN_Q=10;                                /* כמו בתחרות: מקום רק למי שענתה על 10 שאלות לפחות */
  const DEF={
    fam:[{e:'🍦',n:'גלידה משפחתית'},{e:'🍕',n:'בוחרת ארוחת שישי'},{e:'🎳',n:'בוחרת פעילות למוצ״ש'},{e:'🎬',n:'ערב סרט בבית'}],
    per:[{e:'☕',n:'בוקר בבית קפה'},{e:'🚗',n:'מושב קדמי + DJ'},{e:'🌙',n:'חצי שעה מאוחר יותר'},{e:'🛏️',n:'חברה באה לישון'},{e:'🧁',n:'אפייה עם אמא'},{e:'🧹',n:'יום בלי מטלה'}]
  };

  /* ---------- זמנים ---------- */
  const wsOf=t=>{ const d=new Date(t); d.setHours(0,0,0,0); d.setDate(d.getDate()-d.getDay()); return d.getTime(); };
  const at=(ws,day,h,m)=>{ const d=new Date(ws); d.setDate(d.getDate()+day); d.setHours(h,m||0,0,0); return d.getTime(); };
  const relAt=ws=>at(ws,5,11);
  const slots=ws=>[at(ws,5,11),at(ws,5,13),at(ws,5,15),at(ws,6,18,30)];
  /* השבוע האחרון שהספירה שלו נגמרה */
  function lastWs(){ const now=Date.now(), w=wsOf(now); return now>=relAt(w)?w:wsOf(w-864e5); }
  const slotIdx=d=>{ const s=d.slots||slots(d.ws); let i=-1; s.forEach((t,k)=>{ if(Date.now()>=t) i=k; }); return i; };

  /* ---------- ענן ---------- */
  const PZ={menu:null,goals:{},gf:{},docs:{},ready:false};
  try{ const x=JSON.parse(lg('tm_pz')||'null'); if(x) Object.assign(PZ,x,{ready:false}); }catch(e){}
  const save=()=>ls('tm_pz',JSON.stringify({menu:PZ.menu,goals:PZ.goals,gf:PZ.gf,docs:PZ.docs}));
  async function put(path,o){ const D=dbx(); if(!D) return false; try{ await D.doc(path).set(o); return true; }catch(e){ return false; } }
  (function sub(n){ const D=dbx(); if(!D){ if(n<120) setTimeout(()=>sub(n+1),1000); return; }
    try{ D.collection('prize').onSnapshot(s=>{ try{
      (s.docs||[]).map(d=>d.data&&d.data()).filter(Boolean).forEach(o=>{
        if(o.kind==='menu') PZ.menu=o; else if(o.kind==='goal'&&o.wk) PZ.goals[o.wk]=o.g||{}; else if(o.kind==='goalf'&&o.wk) PZ.gf[o.wk]=o.g||{}; else if(o.kind==='pz'&&o.id) PZ.docs[o.id]=o; });
      PZ.ready=true; save(); refresh(); }catch(e){} },()=>{}); }catch(e){} })(0);
  const menu=g=>{ const L=PZ.menu&&Array.isArray(PZ.menu[g])&&PZ.menu[g].length?PZ.menu[g]:DEF[g]; return L.filter(x=>x&&x.n); };
  async function setDoc(d){ PZ.docs[d.id]=d; save(); refresh(); return put('prize/'+d.id,d); }

  /* ---------- 🎯 היעד ---------- */
  const st=(ws,cut)=>{ try{ return (window.TM_WK&&TM_WK.st)?TM_WK.st(ws,cut):[]; }catch(e){ return []; } };
  function calcGoals(ws){
    const g={};
    KIDS.forEach(pid=>{ let s=0; for(let k=1;k<=4;k++){ const w=wsOf(ws-k*7*864e5+36e5); const r=st(w).find(x=>x.pid===pid); s+=isF(ws)?(r?r.f||0:0):(r?r.n||0:0); }
      g[pid]=Math.max(isF(ws)?15:20,Math.round(s/4*1.2/5)*5); });
    return g;
  }
  function goalsOf(ws){
    const wk=dk(ws), F=isF(ws), S=F?PZ.gf:PZ.goals; if(S[wk]) return S[wk];
    if(ws<START||!PZ.ready) return null;
    const g=calcGoals(ws); S[wk]=g; save();
    put('prize/'+(F?'goalf_':'goal_')+wk,{kind:F?'goalf':'goal',wk,ws,g,at:Date.now()});
    return g;
  }

  /* ---------- 🎟️ השוברים של השבוע שנגמר ---------- */
  let mkT=0;
  function makeWeek(){
    const ws=lastWs(); if(ws<START||!PZ.ready||!window.TM_WK) return;
    const wk=dk(ws); if(KIDS.some(pid=>PZ.docs[pid+'_'+wk])) return;
    if(lg('tm_pz_mk_'+wk)) return;
    /* טלפון הורים — אחרי 15 שניות (כל הנתונים נטענו). טלפון של ילדה — רק אם אחרי דקה עדיין אין שוברים. */
    const wait=lockPid()?60000:15000;
    if(!mkT) mkT=Date.now(); if(Date.now()-mkT<wait) return;
    ls('tm_pz_mk_'+wk,'1');
    const G=goalsOf(ws)||calcGoals(ws), R=st(ws), S=slots(ws);
    if(sisOn()){
      const nOf=pid=>cntR(ws,R.find(x=>x.pid===pid));
      const passed=KIDS.filter(pid=>nOf(pid)>0&&nOf(pid)>=(G[pid]||1e9)), t=turnOf(ws,passed);
      passed.forEach(pid=>setDoc({kind:'pz',id:pid+'_'+wk,pid,ws,wk,place:0,pass:true,turn:pid===t,goal:G[pid]||0,n:nOf(pid),grp:pid===t?'fam':'per',slots:S,st:'wait',ch:null,at:Date.now()}));
      return;
    }
    let place=0;
    R.forEach(r=>{ if(!r.pid||(r.n||0)<MIN_Q) return; place++;
      const pass=(r.n||0)>=(G[r.pid]||1e9);
      if(place>3&&!pass) return;
      const id=r.pid+'_'+wk, grp=place===1?'fam':'per';
      setDoc({kind:'pz',id,pid:r.pid,ws,wk,place:place<=3?place:0,pass,goal:G[r.pid]||0,n:r.n||0,grp,slots:S,st:'wait',ch:null,at:Date.now()});
    });
    /* מי שלא קיבלה מקום (פחות מ-10 שאלות) אבל עברה את היעד */
    KIDS.forEach(pid=>{ const id=pid+'_'+wk; if(PZ.docs[id]) return; const r=R.find(x=>x.pid===pid); const n=r?(r.n||0):0;
      if(n>0&&n>=(G[pid]||1e9)) setDoc({kind:'pz',id,pid,ws,wk,place:0,pass:true,goal:G[pid],n,grp:'per',slots:S,st:'wait',ch:null,at:Date.now()}); });
  }
  const mine=pid=>Object.values(PZ.docs).filter(d=>d.pid===pid&&d.ws>=START&&Date.now()-d.ws<35*864e5).sort((a,b)=>b.ws-a.ws);
  const why=d=>d.turn?'👨‍👩‍👧‍👧 עברת את היעד, והשבוע התור שלך!':d.place===1?'🏆 מקום ראשון!':d.place===2?'🥈 מקום שני!':d.place===3?'🥉 מקום שלישי!':'🎯 עברת את היעד שלך!';
  /* 4 תמונות: בפרס האישי מתחלפות בין הבנות ובין השבועות */
  function four(d){ const L=menu(d.grp); if(L.length<=4) return L;
    let h=0; (d.pid+d.wk).split('').forEach(c=>h=(h*31+c.charCodeAt(0))>>>0); const s=h%L.length; return [0,1,2,3].map(i=>L[(s+i)%L.length]); }

  /* ---------- חלון הבחירה ---------- */
  function busy(){ return !!document.querySelector('.ov.show,.tx-ov.show,#dictOv.show,#tmStart.show,#tmCel,#tmChest,#tmSleep')||document.body.classList.contains('focus')||!$('hub')||$('hub').classList.contains('hide'); }
  function popCheck(){
    const pid=lockPid(); if(!pid||curPid()!==pid||$('pzOv')||busy()) return;
    const d=mine(pid).find(x=>x.st==='wait'); if(!d) return;
    const i=slotIdx(d); if(i<0) return;
    if(d.grp==='per'&&i<1){ const f=Object.values(PZ.docs).find(x=>x.wk===d.wk&&x.grp==='fam'); if(f&&f.st==='wait') return; }
    const k='tm_pz_seen_'+d.id; if(+(lg(k)??-1)>=i) return;
    ls(k,String(i)); openPick(d);
  }
  function openPick(d){
    let o=$('pzOv'); if(o) o.remove();
    o=document.createElement('div'); o.id='pzOv'; o.setAttribute('role','dialog'); o.setAttribute('aria-modal','true');
    o.innerHTML='<div class="pz-box"><button type="button" class="pz-x" aria-label="אחר כך">✕</button>'+
      '<h2>'+why(d)+'</h2><p>'+(d.grp==='fam'?'בחרי פרס לכל המשפחה 👨‍👩‍👧‍👧':'בחרי פרס 🎁')+'</p>'+
      '<div class="pz-g">'+four(d).map((x,i)=>'<button type="button" data-i="'+i+'"><span class="e">'+E(x.e)+'</span>'+E(x.n)+'</button>').join('')+'</div></div>';
    document.body.appendChild(o);
    const L=four(d);
    o.querySelector('.pz-x').onclick=()=>o.remove();
    o.querySelectorAll('[data-i]').forEach(b=>b.onclick=async()=>{ const x=L[+b.dataset.i]; if(!x) return;
      o.remove(); confetti(); toast('🎟️ '+E(x.e+' '+x.n)+'<br><small>השובר מחכה לך ב"אוצרות"</small>',4000);
      await setDoc(Object.assign({},d,{st:'chosen',ch:{e:x.e,n:x.n},atC:Date.now()})); });
  }

  /* ---------- כרטיסים במסך הבית ---------- */
  function goalCard(){
    const P=prof(), w=$('txTiles'); let el=$('pzGoal');
    const pid=P&&KIDS.indexOf(P.id)>=0?P.id:null, ws=wsOf(Date.now()), G=pid&&w?goalsOf(ws):null;
    if(!G||!G[pid]){ if(el) el.remove(); return; }
    if(!el||el.parentNode!==w){ if(el) el.remove(); el=document.createElement('div'); el.id='pzGoal'; el.className='tp-chip pz-goal'; w.appendChild(el); }
    const r=st(ws).find(x=>x.pid===pid), n=cntR(ws,r), g=G[pid], pct=Math.min(100,Math.round(n/g*100)), over=Date.now()>=relAt(ws);
    const sub=n>=g?'✅ עברת את היעד! '+(over?'השובר מחכה ב"אוצרות" 🎟️':'בשישי ב-11:00 בוחרים פרס 🎟️'):over?'השבוע נגמר. בשבוע הבא יש יעד חדש 💪':isF(ws)?'עוד '+(g-n)+' דברים חדשים שתדעי — ומגיע לך פרס 🎟️ כל שאלה נספרת פעם אחת':'עוד '+(g-n)+' שאלות — ומגיע לך פרס 🎟️';
    const h='<span class="i">🎯</span><span>היעד שלי השבוע · '+n+' מתוך '+g+'<span class="pz-bar"><i style="width:'+pct+'%"></i></span><small>'+sub+'</small></span>';
    if(el._h!==h){ el._h=h; el.innerHTML=h; }
  }
  function vchCard(){
    const P=prof(), w=$('txTiles'); let el=$('pzVch');
    const L=P&&w&&KIDS.indexOf(P.id)>=0?mine(P.id).filter(d=>d.st!=='used'||Date.now()-(d.atU||0)<7*864e5):[];
    if(!L.length){ if(el) el.remove(); return; }
    if(!el||el.parentNode!==w){ if(el) el.remove(); el=document.createElement('div'); el.id='pzVch'; el.className='tp-chip pz-vch'; w.appendChild(el); }
    const h='<span class="i">🎟️</span><span class="pz-l">השוברים שלי'+L.map(d=>{
      const nm=d.ch?E(d.ch.e+' '+d.ch.n):(d.grp==='fam'?'👨‍👩‍👧‍👧 פרס משפחתי':'🎁 פרס');
      const b=d.st==='wait'?'<button type="button" data-pzc="'+E(d.id)+'">לבחור</button>':d.st==='chosen'?'<button type="button" data-pzu="'+E(d.id)+'">לממש</button>':d.st==='ask'?'<em>⏳ אבא ואמא יודעים</em>':'<em>✅ מומש</em>';
      return '<span class="pz-r"><b>'+nm+'</b><small>'+why(d)+'</small>'+b+'</span>'; }).join('')+'</span>';
    if(el._h!==h){ el._h=h; el.innerHTML=h;
      el.querySelectorAll('[data-pzc]').forEach(b=>b.onclick=()=>{ const d=PZ.docs[b.dataset.pzc]; if(d) openPick(d); });
      el.querySelectorAll('[data-pzu]').forEach(b=>b.onclick=async()=>{ const d=PZ.docs[b.dataset.pzu]; if(!d) return;
        if(b.dataset.sure!=='1'){ b.dataset.sure='1'; b.textContent='בטוח? ✔'; return; }
        b.disabled=true; await setDoc(Object.assign({},d,{st:'ask',atA:Date.now()})); toast('🎟️ שלחנו לאבא ואמא!'); });
    }
  }

  /* ---------- אזור ההורים ---------- */
  function openPar(){
    let o=$('pzParOv');
    if(!o){ o=document.createElement('div'); o.className='ov'; o.id='pzParOv'; o.innerHTML='<div class="ov-box" id="pzPar"></div>'; o.addEventListener('click',e=>{ if(e.target===o) o.classList.remove('show'); }); document.body.appendChild(o); }
    o.classList.add('show');
    const B=$('pzPar'); if(B.contains(document.activeElement)&&document.activeElement.tagName==='INPUT') return;
    const ws=wsOf(Date.now()), G=goalsOf(ws)||{}, R=st(ws);
    const asks=Object.values(PZ.docs).filter(d=>d.st==='ask').sort((a,b)=>(a.atA||0)-(b.atA||0));
    const open=Object.values(PZ.docs).filter(d=>d.st==='wait'||d.st==='chosen').sort((a,b)=>b.ws-a.ws);
    const rows=g=>menu(g).map(x=>'<div class="sh-row"><input class="e" maxlength="4" value="'+E(x.e)+'" aria-label="סמל"><input class="n" maxlength="30" value="'+E(x.n)+'" aria-label="שם"><button type="button" data-del aria-label="מחיקה">🗑️</button></div>').join('');
    B.innerHTML='<h2>🎁 פרסי השבוע</h2>'+
      (asks.length?'<div class="rp-sec">🎟️ רוצות לממש</div>'+asks.map(d=>'<div class="sh-it"><span class="e">'+E(d.ch&&d.ch.e)+'</span><span class="b">'+E(NM[d.pid])+': '+E(d.ch&&d.ch.n)+'<small>'+why(d)+'</small></span><button type="button" data-used="'+E(d.id)+'">✅ מימשנו</button></div>').join(''):'')+
      '<div class="rp-sec">🎯 היעד של השבוע</div>'+(isF(ws)?'<p class="rp-note">סופר שאלות שונות שידעה בניסיון ראשון. כל שאלה פעם אחת בשבוע.</p>':'')+KIDS.map(pid=>{ const r=R.find(x=>x.pid===pid), n=cntR(ws,r), g=G[pid];
        return '<p class="rp-note">'+E(NM[pid])+': '+n+(g?' מתוך '+g+(n>=g?' ✅':''):'')+'</p>'; }).join('')+
      (open.length?'<div class="rp-sec">שוברים פתוחים</div>'+open.map(d=>'<p class="rp-note">'+E(NM[d.pid])+' · '+why(d)+' · '+(d.st==='wait'?'עוד לא בחרה':E(d.ch.e+' '+d.ch.n))+'</p>').join(''):'')+
      '<div class="rp-sec">👨‍👩‍👧‍👧 פרס משפחתי ('+(sisOn()?'בתורות, למי שעברה את היעד':'מקום 1')+')</div><div id="pzF">'+rows('fam')+'</div><div class="ov-row"><button type="button" data-add="pzF">➕ פרס</button></div>'+
      '<div class="rp-sec">🎟️ פרס אישי ('+(sisOn()?'כל מי שעברה את היעד':'מקומות 2–3 ומי שעברה את היעד')+')</div><div id="pzP">'+rows('per')+'</div><div class="ov-row"><button type="button" data-add="pzP">➕ פרס</button></div>'+
      '<p class="rp-note">בחלון הבחירה מופיעות 4 תמונות. כשיש יותר מ-4 פרסים אישיים — הם מתחלפים.</p>'+
      '<div class="ov-row"><button type="button" class="pri" id="pzSv">💾 שמירה</button><button type="button" id="pzClose">סגירה</button></div>';
    const wire=r=>{ const d=r.querySelector('[data-del]'); if(d) d.onclick=()=>r.remove(); };
    B.querySelectorAll('.sh-row').forEach(wire);
    B.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{ const d=document.createElement('div'); d.className='sh-row'; d.innerHTML='<input class="e" maxlength="4" value="🎁" aria-label="סמל"><input class="n" maxlength="30" placeholder="שם הפרס" aria-label="שם"><button type="button" data-del aria-label="מחיקה">🗑️</button>'; wire(d); $(b.dataset.add).appendChild(d); d.querySelector('input.n').focus(); });
    const read=id=>[...B.querySelectorAll('#'+id+' .sh-row')].map(r=>({e:r.querySelector('input.e').value.trim()||'🎁',n:r.querySelector('input.n').value.trim()})).filter(x=>x.n);
    $('pzSv').onclick=async()=>{ const m={kind:'menu',fam:read('pzF'),per:read('pzP'),at:Date.now()}; PZ.menu=m; save(); const ok=await put('prize/menu',m);
      toast(ok?'💾 נשמר':'💾 נשמר בטלפון — יעלה לענן כשיהיה חיבור'); if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); openPar(); };
    $('pzClose').onclick=()=>o.classList.remove('show');
    B.querySelectorAll('[data-used]').forEach(b=>b.onclick=async()=>{ const d=PZ.docs[b.dataset.used]; if(!d) return; await setDoc(Object.assign({},d,{st:'used',atU:Date.now()})); openPar(); });
  }
  function gateBar(){
    const gate=$('gate'); if(!gate||lockPid()) return;
    const asks=Object.values(PZ.docs).filter(d=>d.st==='ask');
    let b=$('gqPz'); if(!asks.length){ if(b) b.remove(); return; }
    if(!b){ b=document.createElement('button'); b.type='button'; b.id='gqPz'; b.className='gq-shop'; b.onclick=openPar; const row=gate.querySelector('.gate-row'); if(row) row.before(b); else return; }
    const t='🎟️ '+asks.map(d=>NM[d.pid]+' רוצה לממש: '+(d.ch?d.ch.e+' '+d.ch.n:'')).join(' · '); if(b.textContent!==t) b.textContent=t;
  }
  (function parBtn(){
    if(typeof window.showDash!=='function') return;
    const _sd=window.showDash;
    window.showDash=function(){ const p=_sd.apply(this,arguments);
      const add=()=>{ const top=document.querySelector('#parentBox .dash-top'); if(top&&!$('dPz')){ const b=document.createElement('button'); b.type='button'; b.id='dPz'; b.textContent='🎁 פרסי השבוע'; b.onclick=openPar; top.appendChild(b); } };
      add(); const bx=$('parentBox'); if(bx){ const mo=new MutationObserver(add); mo.observe(bx,{childList:true}); setTimeout(()=>mo.disconnect(),20000); }
      return p; };
  })();
  if(typeof window.renderGate==='function'){ const _rg=window.renderGate; window.renderGate=function(){ const r=_rg.apply(this,arguments); try{ gateBar(); }catch(e){} return r; }; }

  /* ---------- עיצוב ---------- */
  const css=document.createElement('style');
  css.textContent=
    '#pzGoal,#pzVch{display:flex;align-items:flex-start;gap:12px;width:100%;box-sizing:border-box;margin:0 0 12px;padding:10px 14px;border-radius:16px;border:2px solid #9BB7E6;background:#EEF4FF;font-family:\'Heebo\',sans-serif;color:#22304A;font-weight:800;font-size:1rem;line-height:1.35;text-align:start;}'+
    '#pzGoal .i,#pzVch .i{font-size:1.5rem;}#pzGoal small,#pzVch small{display:block;font-weight:600;font-size:.85rem;opacity:.8;}'+
    '.pz-bar{display:block;height:8px;border-radius:8px;background:rgba(34,48,74,.15);margin:6px 0 2px;overflow:hidden;}.pz-bar i{display:block;height:100%;background:#2E9E62;border-radius:8px;}'+
    '#pzVch{border-color:#E2B04A;background:#FFF8E6;}#pzVch .pz-l{flex:1;}'+
    '.pz-r{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;margin-top:8px;padding-top:8px;border-top:1px dashed rgba(34,48,74,.2);}.pz-r b{flex:1;}.pz-r small{flex-basis:100%;order:3;}'+
    '.pz-r button{min-height:40px;padding:6px 14px;border-radius:12px;border:none;background:#2B4A8C;color:#fff;font:800 .95rem \'Heebo\',sans-serif;}.pz-r em{font-style:normal;font-size:.85rem;}'+
    '#pzOv{position:fixed;inset:0;z-index:90;background:rgba(20,24,40,.6);display:flex;align-items:center;justify-content:center;padding:16px;}'+
    '.pz-box{position:relative;background:var(--surface,#fff);color:var(--ink,#222);border-radius:22px;max-width:420px;width:100%;padding:20px 16px 18px;text-align:center;font-family:\'Heebo\',sans-serif;}'+
    '.pz-box h2{margin:0 0 4px;font-size:1.4rem;}.pz-box p{margin:0 0 14px;font-weight:700;}'+
    '.pz-x{position:absolute;top:8px;left:8px;width:40px;height:40px;border-radius:50%;border:none;background:rgba(0,0,0,.06);font-size:1.1rem;}'+
    '.pz-g{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:10px;}'+
    '.pz-g button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:118px;padding:10px;border-radius:18px;border:2px solid #E2B04A;background:#FFF8E6;color:#22304A;font:800 1rem \'Heebo\',sans-serif;}'+
    '.pz-g .e{font-size:2.6rem;line-height:1;}';
  document.head.appendChild(css);

  /* ---------- חיבורים ---------- */
  function refresh(){ try{ goalCard(); vchCard(); }catch(e){} try{ gateBar(); }catch(e){} try{ if($('pzParOv')&&$('pzParOv').classList.contains('show')) openPar(); }catch(e){} }
  (window.TM_HUBQ=window.TM_HUBQ||[]).push([70,()=>{ goalCard(); vchCard(); }]);
  let wT=0;
  (function watch(){ const hb=$('hubBox'); if(!hb){ setTimeout(watch,800); return; }
    new MutationObserver(()=>{ if(!wT) wT=setTimeout(()=>{ wT=0; try{ goalCard(); vchCard(); }catch(e){} },160); }).observe(hb,{childList:true,subtree:true}); })();
  setInterval(()=>{ try{ makeWeek(); }catch(e){} try{ refresh(); }catch(e){} try{ popCheck(); }catch(e){} },20000);
  setTimeout(()=>{ try{ gateBar(); }catch(e){} },2500);
  window.TM_PZ={used:id=>{ const d=PZ.docs[id]; return d&&d.st!=='used'?setDoc(Object.assign({},d,{st:'used',atU:Date.now()})):Promise.resolve(false); },openPar,openPick,goals:goalsOf,cnt:(ws,pid)=>cntR(ws,st(ws).find(x=>x.pid===pid)),isF,docs:()=>PZ.docs,makeWeek,sisOn,turnOf,wsOf,START};
})();
