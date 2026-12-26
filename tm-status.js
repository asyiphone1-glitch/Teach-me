/* ================================================================
   teach-me — 📋 סטטוס שבועי להורים, לפני מסך הפתיחה (26.12.2026, ביקש ההורה)
   - רק בטלפון של הורים (לא נעול). נפתח בכל כניסה, ובחזרה לאפליקציה אחרי דקה ומעלה ברקע.
     הכפתור "📚 כניסה לאפליקציה" סוגר, ומתחת מחכה מסך הפתיחה הרגיל (פודיום פעם ביום / מסך הבנות).
   - לכל ילדה: שאלות, זמן, ימים, הצלחה, במה תרגלה, מבחנים בשבוע הזה, היעד והפרס שמגיע לה.
   - למעלה "🎟️ לממש": שוברים שביקשה (ask), פרסים מחנות ההורים שאושרו ועוד לא ניתנו, ואז שוברים שבחרה ועוד לא ביקשה.
     "✅ מימשנו" = לחיצה כפולה, כדי שלא ייסגר בטעות.
   - השבוע = ראשון עד שבת. היעד נספר כמו בתחרות (עד שישי 11:00). ביום ראשון נפתח "שבוע שעבר".
   - המסגרת (#tmWkSt) נוצרת ב-index.html ליד startOrGate, כדי שמסך הפתיחה לא יהבהב לפני הסטטוס.
   ================================================================ */
(function(){
  const $=id=>document.getElementById(id);
  const E=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const KS=['ziv','roni','hili','aviv'], NM={aviv:'אביב',roni:'רוני',hili:'הילי',ziv:'זיו'};
  const COL={aviv:'#3FB28F',roni:'#E8708A',hili:'#EE9440',ziv:'#7F9BE0'}, WD=['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'];
  const locked=()=>{ try{ return KS.indexOf(localStorage.getItem('tm_lock'))>=0; }catch(e){ return false; } };
  const addD=(t,n)=>{ const d=new Date(t); d.setDate(d.getDate()+n); return d.getTime(); };
  const dm=t=>{ const d=new Date(t); return d.getDate()+'.'+(d.getMonth()+1); };
  const qs=n=>n===1?'שאלה אחת':n+' שאלות';
  let prev=false, sure='', sureT=0;

  const curWs=()=>TM_WK.ws(Date.now());
  const wsNow=()=>prev?addD(curWs(),-7):curWs();
  const all=pid=>{ try{ return TM_WK.all(pid); }catch(e){ return []; } };
  const loaded=pid=>!!(window.TM_CLOUD_E&&TM_CLOUD_E[pid]);
  const sName=k=>{ if(k==='dict') return '✍️ הכתבה'; const s=(typeof SUBJ==='object'&&SUBJ[k]); return s?s.i+' '+s.n:'✏️ תרגול נוסף'; };
  function subjOf(pid,e){
    const g=e.g||''; if(/^d_/.test(g)) return 'dict';
    const x=e.ex&&((typeof EXAMS==='object'&&EXAMS[pid])||[]).find(z=>z.id===e.ex); if(x) return x.subj;
    if(/^(m_|kef|hiv)/.test(g)) return 'math'; if(/^[hk]_/.test(g)) return 'heb'; if(/^v3/.test(g)) return 'eng';
    return '';
  }
  function week(pid,ws){
    const we=addD(ws,7), r={n:0,ok:0,ms:0,days:new Set(),sb:{}};
    all(pid).forEach(e=>{ if(e.t<ws||e.t>=we||e.idle) return; r.n++; if(e.ok) r.ok++; r.ms+=Math.min(e.ms||0,90000); r.days.add(new Date(e.t).getDay()); const s=subjOf(pid,e); r.sb[s]=(r.sb[s]||0)+1; });
    return r;
  }
  function examsIn(pid,ws){
    const we=addD(ws,7), L=(typeof EXAMS==='object'&&EXAMS[pid])||[], D=(typeof DATES==='object'&&DATES)||{};
    return L.filter(x=>D[x.id]).map(x=>{ const p=D[x.id].split('-').map(Number); return {x,t:new Date(p[0],p[1]-1,p[2]).getTime()}; })
      .filter(o=>o.t>=ws&&o.t<we).sort((a,b)=>a.t-b.t);
  }

  /* ---------- 🎟️ מה צריך לממש ---------- */
  const vch=()=>{ try{ return Object.values(TM_PZ.docs()); }catch(e){ return []; } };
  const shop=()=>{ try{ return TM_PLAY.shopReqs(); }catch(e){ return []; } };
  function todo(){
    const L=[];
    vch().forEach(d=>{ if(!NM[d.pid]||!d.ch) return;
      if(d.st==='ask') L.push({k:'pz:'+d.id,pid:d.pid,c:d.ch,o:0,s:'ביקשה לממש'});
      else if(d.st==='chosen') L.push({k:'pz:'+d.id,pid:d.pid,c:d.ch,o:2,s:'בחרה, עוד לא ביקשה לממש'}); });
    shop().forEach(r=>{ if(!NM[r.pid]) return;
      if(r.st==='wait') L.push({k:'sh:'+r.id,pid:r.pid,c:r,o:0,s:'קנתה בחנות, מחכה לאישור שלכם',w:1});
      else if(r.st==='ok'&&!r.gv&&Date.now()-(r.at2||0)<14*864e5) L.push({k:'sh:'+r.id,pid:r.pid,c:r,o:1,s:'קנתה בחנות ואישרתם'}); });
    return L.sort((a,b)=>a.o-b.o||KS.indexOf(a.pid)-KS.indexOf(b.pid));
  }
  function todoHtml(){
    const L=todo();
    return '<section class="ws-c ws-do"><h3>🎟️ לממש השבוע</h3>'+(L.length?L.map(t=>
      '<div class="ws-r"><span class="e">'+E(t.c.e)+'</span><span class="b"><b>'+NM[t.pid]+':</b> '+E(t.c.n)+'<small>'+t.s+'</small></span>'+
      (t.w?'<button type="button" data-wshop>לאשר</button>':'<button type="button" data-wdone="'+E(t.k)+'">'+(sure===t.k?'בטוח? ✔':'✅ מימשנו')+'</button>')+'</div>').join('')
      :'<p class="ws-n">אין פרסים שמחכים לכם 👍</p>')+'</section>';
  }

  /* ---------- כרטיס לכל ילדה ---------- */
  function goalInfo(pid,ws){
    let G=null; try{ G=TM_PZ.goals(ws); }catch(e){}
    const g=G&&G[pid], r=TM_WK.st(ws).find(x=>x.pid===pid), n=TM_PZ.cnt?TM_PZ.cnt(ws,pid):r?(r.n||0):0;
    return {g:g||0,n,ok:!!g&&n>=g,over:Date.now()>=addD(ws,5)+11*36e5};
  }
  function prizeLine(pid,ws,G){
    const L=vch().filter(d=>d.pid===pid&&(d.st==='wait'||d.st==='chosen'||d.st==='ask')).sort((a,b)=>b.ws-a.ws);
    const out=L.map(d=>d.st==='wait'?(d.grp==='fam'?'פרס משפחתי':'פרס אישי')+' · עוד לא בחרה':E(d.ch.e+' '+d.ch.n)+(d.st==='ask'?' · ביקשה לממש':''));
    todo().forEach(t=>{ if(t.pid===pid&&t.k.slice(0,3)==='sh:') out.push(E(t.c.e+' '+t.c.n)+(t.w?' · מחכה לאישור שלכם':' · מהחנות')); });
    const has=vch().some(d=>d.pid===pid&&d.ws===ws);
    if(!has&&G.g&&loaded(pid)){ if(G.ok) out.push(G.over?'עברה את היעד, מגיע לה!':'עברה את היעד, בוחרת בשישי ב-11:00'); else if(!G.over) out.push('עוד '+(TM_PZ.isF&&TM_PZ.isF(ws)?(G.g-G.n)+' דברים שתדע':qs(G.g-G.n))+' ומגיע לה'); }
    return out.length?out.join('<br>'):'אין כרגע';
  }
  function kid(pid,ws){
    const w=week(pid,ws), G=goalInfo(pid,ws), ld=loaded(pid), im=NM[pid];
    const T=(v,t)=>'<span><b>'+v+'</b><small>'+t+'</small></span>';
    let h='<section class="ws-c" style="--kc:'+COL[pid]+'"><div class="ws-k"><img src="img/'+pid+'-av.webp" alt=""><h3>'+im+'</h3></div>';
    if(!ld&&!w.n) h+='<p class="ws-n">⏳ טוען…</p>';
    else if(!w.n) h+='<p class="ws-n">'+(prev?'לא תרגלה בשבוע הזה':'עוד לא תרגלה השבוע')+'</p>';
    else{
      const m=Math.round(w.ms/6e4);
      h+='<div class="ws-s">'+T(w.n,w.n===1?'שאלה':'שאלות')+T(m<1?'1>':m<60?m:Math.floor(m/60)+':'+String(m%60).padStart(2,'0'),m<60?'דקות':'שעות')+T(w.days.size,w.days.size===1?'יום':'ימים')+T(Math.round(w.ok/w.n*100)+'%','הצלחה')+'</div>';
      const sb=Object.entries(w.sb).sort((a,b)=>b[1]-a[1]);
      h+='<p class="ws-l"><b>תרגלה:</b> '+sb.slice(0,4).map(s=>E(sName(s[0]))+' ('+s[1]+')').join(' · ')+(sb.length>4?' ועוד':'')+'</p>';
    }
    const X=examsIn(pid,ws); if(X.length) h+='<p class="ws-l"><b>'+(X.length===1?'מבחן':'מבחנים')+':</b> '+X.map(o=>E(sName(o.x.subj))+', יום '+WD[new Date(o.t).getDay()]).join(' · ')+'</p>';
    if(G.g&&(ld||w.n)) h+='<p class="ws-l"><b>יעד:</b> '+G.n+' מתוך '+G.g+(TM_PZ.isF&&TM_PZ.isF(ws)?' דברים שונים שידעה':'')+(G.ok?' ✅':'')+'</p><div class="ws-bar"><i style="width:'+Math.min(100,Math.round(G.n/G.g*100))+'%"></i></div>';
    return h+'<p class="ws-p"><b>🎁 פרס:</b> '+prizeLine(pid,ws,G)+'</p></section>';
  }

  /* ---------- המסך ---------- */
  const isOpen=()=>{ const o=$('tmWkSt'); return !!(o&&o.classList.contains('show')); };
  function draw(){
    const o=$('tmWkSt'); if(!o||!isOpen()) return;
    const ws=wsNow();
    if(!o.querySelector('.ws-in')){ o.innerHTML='<div class="ws-in"></div><div class="ws-go"><button type="button" id="wsGo">📚 כניסה לאפליקציה</button></div>'; $('wsGo').onclick=close; }
    const B=o.querySelector('.ws-in');
    const h='<header><h2>📋 השבוע של הבנות</h2><p>'+dm(ws)+' עד '+dm(addD(ws,6))+'</p><div class="ws-t"><button type="button" data-wk="0" aria-pressed="'+(!prev)+'">השבוע</button><button type="button" data-wk="1" aria-pressed="'+prev+'">שבוע שעבר</button></div></header>'+
      todoHtml()+KS.map(p=>kid(p,ws)).join('');
    if(B._h===h) return; B._h=h; B.innerHTML=h;
  }
  async function done(k){
    if(sure!==k){ sure=k; clearTimeout(sureT); sureT=setTimeout(()=>{ sure=''; draw(); },4000); draw(); return; }
    sure=''; clearTimeout(sureT);
    const id=k.slice(3);
    try{ if(k.slice(0,3)==='pz:') await TM_PZ.used(id); else await TM_PLAY.shopGiven(id); }catch(e){}
    draw();
  }
  function onTap(e){
    const b=e.target.closest&&e.target.closest('button'); if(!b) return;
    if(b.dataset.wk!=null){ prev=b.dataset.wk==='1'; draw(); }
    else if(b.dataset.wdone) done(b.dataset.wdone);
    else if(b.dataset.wshop!=null){ try{ TM_PLAY.openShopPar(); }catch(x){} }
  }
  function open(){
    const o=$('tmWkSt'); if(!o||locked()||!window.TM_WK||!TM_WK.all) return;
    prev=new Date().getDay()===0; sure='';
    o.classList.add('show'); o.scrollTop=0; draw();
  }
  function close(){ const o=$('tmWkSt'); if(o) o.classList.remove('show'); window.scrollTo(0,0);
    /* תזכורות וסרטון אלופת השבוע חיכו שהסטטוס ייסגר */
    setTimeout(()=>{ try{ window.tmReminders&&tmReminders(); }catch(e){} try{ window.TM_WVAUTO&&TM_WVAUTO(); }catch(e){} },600); }

  const css=document.createElement('style');
  css.textContent=
    '#tmWkSt h2,#tmWkSt h3,#tmWkSt p{margin:0;}#tmWkSt .ws-in{max-width:560px;margin:0 auto;padding:calc(18px + env(safe-area-inset-top,0px)) 14px 20px;}'+
    '#tmWkSt header{text-align:center;margin-bottom:14px;}#tmWkSt header h2{font-size:1.45rem;}#tmWkSt header p{color:var(--muted,#6b5c48);font-weight:600;}'+
    '#tmWkSt .ws-t{display:inline-flex;gap:4px;margin-top:10px;padding:4px;border-radius:14px;background:var(--surface-2,#EFE7D8);}'+
    '#tmWkSt .ws-t button{min-height:44px;padding:0 18px;border:none;border-radius:11px;background:none;color:inherit;font:700 1rem \'Heebo\',sans-serif;}#tmWkSt .ws-t button[aria-pressed=true]{background:var(--surface,#fff);box-shadow:0 1px 4px rgba(0,0,0,.18);}'+
    '#tmWkSt .ws-c{margin:0 0 12px;padding:14px;border-radius:18px;background:var(--surface,#fff);border:1px solid var(--line,#E1D6BF);}#tmWkSt .ws-c h3{font-size:1.15rem;}'+
    '#tmWkSt .ws-do{border:2px solid #E2B04A;}#tmWkSt .ws-n{color:var(--muted,#6b5c48);font-weight:600;padding:6px 0;}'+
    '#tmWkSt .ws-r{display:flex;align-items:center;gap:10px;margin-top:10px;}#tmWkSt .ws-r .e{font-size:1.7rem;}#tmWkSt .ws-r .b{flex:1;line-height:1.35;}#tmWkSt .ws-r small{display:block;color:var(--muted,#6b5c48);font-size:.87rem;}'+
    '#tmWkSt .ws-r button{flex:none;min-width:104px;min-height:44px;border:none;border-radius:12px;background:#1F7A4A;color:#fff;font:700 .95rem \'Heebo\',sans-serif;}'+
    '#tmWkSt .ws-k{display:flex;align-items:center;gap:10px;}#tmWkSt .ws-k img{width:44px;height:44px;border-radius:50%;object-fit:cover;border:3px solid var(--kc);box-sizing:border-box;}'+
    '#tmWkSt .ws-s{display:grid;grid-template-columns:repeat(4,1fr);margin:10px 0 4px;text-align:center;}#tmWkSt .ws-s b{display:block;font-size:1.35rem;line-height:1.2;}#tmWkSt .ws-s small{color:var(--muted,#6b5c48);font-size:.85rem;}'+
    '#tmWkSt .ws-l{margin-top:6px;line-height:1.45;}#tmWkSt .ws-bar{height:8px;margin-top:5px;border-radius:8px;overflow:hidden;background:var(--surface-2,#EFE7D8);}#tmWkSt .ws-bar i{display:block;height:100%;border-radius:8px;background:var(--kc);}'+
    '#tmWkSt .ws-p{margin-top:10px;padding-top:9px;border-top:1px solid var(--line,#E1D6BF);line-height:1.5;}'+
    '#tmWkSt .ws-go{position:sticky;bottom:0;padding:10px 14px calc(12px + env(safe-area-inset-bottom,0px));background:var(--bg,#FBF4E7);border-top:1px solid var(--line,#E1D6BF);}'+
    '#wsGo{display:block;width:100%;max-width:532px;margin:0 auto;min-height:56px;border:none;border-radius:18px;background:var(--acc,#1F55B8);color:var(--on-acc,#fff);font:800 1.2rem \'Heebo\',sans-serif;}';
  document.head.appendChild(css);

  const o=$('tmWkSt'); if(o) o.addEventListener('click',onTap);
  if(window.TM_ST_BOOT){ window.TM_ST_BOOT=0; if(!window.TM_WK||!TM_WK.all||locked()) close(); else open(); }
  let t=0; const soon=()=>{ if(!isOpen()||t) return; t=setTimeout(()=>{ t=0; try{ draw(); }catch(e){} },250); };
  addEventListener('tm-live',soon); setInterval(soon,2500);

  /* אזור ההורים: לפתוח שוב בלי לצאת מהאפליקציה */
  if(typeof window.showDash==='function'){ const _sd=window.showDash;
    window.showDash=function(){ const p=_sd.apply(this,arguments);
      const add=()=>{ const top=document.querySelector('#parentBox .dash-top'); if(top&&!$('dWkSt')&&!locked()){ const b=document.createElement('button'); b.type='button'; b.id='dWkSt'; b.textContent='📋 השבוע של הבנות'; b.onclick=()=>{ const v=$('parentOv'); if(v) v.classList.remove('show'); open(); }; top.prepend(b); } };
      add(); const bx=$('parentBox'); if(bx){ const mo=new MutationObserver(add); mo.observe(bx,{childList:true}); setTimeout(()=>mo.disconnect(),20000); }
      return p; }; }
  window.TM_STATUS={open,close,isOpen};
})();
