/* ================================================================
   👭 מסך "מי לומדת עכשיו?" — לשונית לכל ילדה (13.12.2026, אושר ע״י ההורה)
   - במקום ארבעה רבעים צפופים: סרגל לשוניות (תמונה + שם), ומתחתיו פירוט מסודר של הילדה שנבחרה:
     כותרת (רצף, זמן באפליקציה היום), "הבחינה הקרובה" עם ספירה לאחור ופס מוכנות, וטבלה של כל הבחינות
     (מקצוע ותאריך · מוכנה · זמן · פעילה), וכפתור כניסה אחד.
   - רק בטלפון הורים (לא נעול). בטלפון נעול של ילדה — בלי שינוי.
   - לא מוחקים את הרבעים: הכרטיס המקורי של כל ילדה נשאר מוסתר, והמתגים / התאריכים / "קריאה" בטבלה
     לוחצים על הכפתורים המקוריים שלו — כך כל ההתנהגות (אישור "בטוח שהיא נגמרה?", חלון התאריך, הענן) לא משתנה.
   - הלשונית שנבחרה נשמרת ב-tm_gt_sel.
   ================================================================ */
(function(){
  function locked(){ try{ return !!localStorage.getItem('tm_lock'); }catch(e){ return false; } }
  if(locked()) return;
  const COL={aviv:'#3FB28F',roni:'#E8708A',hili:'#EE9440',ziv:'#7F9BE0',dad:'#E86A6A'};
  const KS=['aviv','roni','hili','ziv'];
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const short=v=>{ if(!v) return ''; const p=v.split('-'); return (+p[2])+'.'+(+p[1]); };
  let sel=null; try{ sel=localStorage.getItem('tm_gt_sel'); }catch(e){}

  function card(pid){ if(pid==='dad') return document.getElementById('dadRow'); const g=document.getElementById('gate'); return g&&g.querySelector('.gate-btn[data-p="'+pid+'"]'); }
  /* 17.12.2026 (ביקש ההורה): אבא גם בסרגל הלשוניות — לשונית חמישית, אחרי ארבע הבנות */
  const TABS=()=>card('dad')?KS.concat('dad'):KS;
  function stats(pid){ try{ return (typeof GSTATS!=='undefined'&&GSTATS[pid])||statsFor(pid,localE(pid)); }catch(e){ return {}; } }
  function exOf(pid,id){ return ((typeof EXAMS==='object'&&EXAMS[pid])||[]).find(x=>x.id===id)||null; }
  function ready(pid,x){ try{ return window.TM_READY&&x?TM_READY.pct(pid,x):null; }catch(e){ return null; } }
  function nx(pid){ try{ return nextExam(pid); }catch(e){ return null; } }
  function alertFor(pid){ const n=nx(pid); if(!n) return null; const S=stats(pid); try{ return alertOf(n.d,S[n.x.id]||emptyStat()); }catch(e){ return null; } }
  function defSel(){
    let best=null, bd=1e9;
    KS.forEach(p=>{ const n=nx(p); if(n&&n.d!=null&&n.d>=0&&n.d<bd){ bd=n.d; best=p; } });
    return best||KS[0];
  }
  function subjTxt(x,id,pid,sh){
    if(x&&x.subj!=='dict'){ const S=(typeof SUBJ==='object'&&SUBJ[x.subj])||{i:'📝',n:''}; return S.i+' '+S.n; }
    let n=null; try{ const d=window.tmDictOn&&tmDictOn(pid); if(d&&d.ex&&d.ex.id===id) n=d.n; }catch(e){}
    return '✍️ הכתבה'+(n&&!sh?' · '+n+' מילים':'');
  }

  function tabs(){
    return '<div id="gtTabs" class="gt-tabs" role="tablist" aria-label="מי לומד">'+TABS().map(p=>{
      const c=card(p); if(!c) return '';
      const img=c.querySelector(p==='dad'?'.tm-av':'.gq-n img'), P=p==='dad'?{name:'אבא'}:(typeof PROFILES==='object'&&PROFILES[p])||{name:p};
      const a=p==='dad'?null:alertFor(p), red=a&&a.c==='al-red';
      /* 14.12.2026: הבחירה לא נכנסת ל-HTML — היא מסומנת ב-mark() בלי לבנות את הסרגל מחדש (בנייה מחדש באמצע מגע "בלעה" את הלחיצה) */
      return '<button type="button" role="tab" class="gt-tab" data-gt="'+p+'" aria-selected="false" style="--gc:'+COL[p]+'">'+
        (img?'<img src="'+esc(img.getAttribute('src'))+'" alt="">':'')+'<span>'+esc(P.name)+'</span>'+(red?'<i class="gt-dot" title="צריך לתרגל"></i>':'')+'</button>';
    }).join('')+'</div>';
  }

  function paneDad(c){
    const col=COL.dad, img=c.querySelector('.tm-av'), ds=c.querySelector('.ds'), dt=c.querySelector('.dt');
    let h='<div class="gt-head">'+(img?'<img src="'+esc(img.getAttribute('src'))+'" alt="">':'')+
      '<div class="gt-hd"><div class="gt-nm"><b style="color:'+col+'">אבא</b></div></div></div>';
    h+='<h3 class="gt-h3">מה אבא לומד</h3><table class="gt-t"><tbody><tr><th scope="row"><button type="button" class="gt-open gt-rn" data-gin="dad">'+esc(ds?ds.textContent:'🔤 אוצר מילים באנגלית')+' <span aria-hidden="true">‹</span></button>'+
      (dt?'<span class="gt-wn">'+esc(dt.textContent)+'</span>':'')+'</th><td style="width:60px"><button type="button" class="gt-go" data-gin="dad" aria-label="להיכנס לאוצר המילים">←</button></td></tr></tbody></table>';
    h+='<button type="button" class="gt-enter" data-gin="dad" style="background:'+col+'">להיכנס כמו אבא</button>';
    return h;
  }
  function pane(pid){
    const c=card(pid); if(!c) return '';
    if(pid==='dad') return paneDad(c);
    const P=(typeof PROFILES==='object'&&PROFILES[pid])||{name:pid}, S=stats(pid), col=COL[pid];
    const img=c.querySelector('.gq-n img'), fl=c.querySelector('.gq-n .tm-fl'), ol=c.querySelector('.gq-ol .ol-chip');
    const tdy=[...c.querySelectorAll('.gq-ol .gq-st')].map(e=>e.textContent).find(t=>/באפליקציה היום/.test(t));
    let h='<div class="gt-head">'+(img?'<img src="'+esc(img.getAttribute('src'))+'" alt="">':'')+
      '<div class="gt-hd"><div class="gt-nm"><b style="color:'+col+'">'+esc(P.name)+'</b>'+(fl?'<span class="gt-fl">'+esc(fl.textContent)+'</span>':'')+(ol?ol.outerHTML:'')+'</div>'+
      (tdy?'<span class="gt-sub">'+esc(tdy.replace(/^⏱\s*/,''))+'</span>':'')+'</div></div>';
    /* ❌ כרטיס "הבחינה הקרובה" הוסר (16.12.2026, ביקש ההורה) — הטבלה למטה מציגה את כל הבחינות */
    /* טבלת כל הבחינות — לפי המתגים שבכרטיס המקורי (אותן בחינות, באותו סדר) */
    const ids=[]; c.querySelectorAll('.gq-tg[data-id]').forEach(t=>{ if(ids.indexOf(t.dataset.id)<0) ids.push(t.dataset.id); });
    const rd=c.querySelector('.gq-rd');
    if(ids.length||rd){
      h+='<h3 class="gt-h3">כל הבחינות של '+esc(P.name)+'</h3><table class="gt-t"><thead><tr><th scope="col">מקצוע ותאריך</th><th scope="col">מוכנה</th><th scope="col">זמן</th><th scope="col">פעילה</th></tr></thead><tbody>'+
        ids.map(id=>{
          const x=exOf(pid,id), tg=c.querySelector('.gq-tg[data-id="'+id+'"]'), off=tg&&tg.classList.contains('off');
          const dict=!x||x.subj==='dict', s=dict?(S._dict||{ms:0}):(S[id]||{ms:0}), r=dict?null:ready(pid,x);
          const dv=(typeof DATES==='object'&&DATES[id])||'', dl=dv?daysLeft(id):null;
          const dt=off?'הסתיימה':dv?short(dv)+(dl!=null&&dl>=0?' · '+cdText(dl).replace(/\s*🍀/,''):''):'📅 חסר תאריך';
          let wn=null; if(dict){ try{ const d=window.tmDictOn&&tmDictOn(pid); if(d&&d.ex&&d.ex.id===id) wn=d.n; }catch(e){} }
          return '<tr class="'+(off?'off':'')+'"><th scope="row"><button type="button" class="gt-open gt-rn" data-gex="'+esc(id)+'">'+esc(subjTxt(x,id,pid,1))+' <span aria-hidden="true">‹</span></button>'+(wn?'<span class="gt-wn">'+wn+' מילים</span>':'')+
            '<button type="button" class="gt-dt'+(dv?'':' none')+'" data-gdt="'+esc(id)+'" aria-label="'+(dv||off?'תאריך הבחינה':'חסר תאריך, לבחור תאריך')+'">'+esc(dt)+'</button></th>'+
            '<td><b>'+(r==null?'—':r+'%')+'</b><div class="gt-tr sm"><i style="width:'+(r||0)+'%;background:'+col+'"></i></div></td>'+
            '<td class="gt-tm">'+esc(s.ms?minTxt(s.ms):'—')+'</td>'+
            '<td><button type="button" class="gt-sw'+(off?' off':'')+'" data-gtg="'+esc(id)+'" role="switch" aria-checked="'+(!off)+'" aria-label="'+(off?'הסתיימה':'פעילה')+'"><i></i></button></td></tr>';
        }).join('')+
        (rd?'<tr><th scope="row"><button type="button" class="gt-open gt-rn" data-grd="1">📖 קריאה <span aria-hidden="true">‹</span></button><span class="gt-dt none">לימוד קבוע</span></th><td>—</td><td class="gt-tm">—</td><td><button type="button" class="gt-go" data-grd="1" aria-label="לקריאה">←</button></td></tr>':'')+
        '</tbody></table>';
    }
    /* שורות נוספות שמודולים אחרים מוסיפים לכרטיס (למשל 💬 איך היה) */
    const info=c.querySelector('.gq-info');
    if(info){ const ex=[...info.children].filter(e=>!e.matches('.gq-ol,.gq-ex,.gq-more,.gq-al,.gq-st')&&e.textContent.trim());
      if(ex.length) h+='<div class="gt-extra">'+ex.map(e=>'<div>'+esc(e.textContent.trim())+'</div>').join('')+'</div>'; }
    h+='<button type="button" class="gt-enter" data-gin="'+pid+'" style="background:'+col+'">להיכנס כמו '+esc(P.name)+'</button>';
    return h;
  }

  function draw(){
    const g=document.getElementById('gate'); if(!g||locked()) return;
    const row=g.querySelector('.gate-row'); if(!row||!card(KS[0])) return;
    if(!sel||!card(sel)) sel=defSel();
    g.classList.add('gt-on');
    let tb=document.getElementById('gtTabs');
    const th=tabs();
    if(!tb){ row.insertAdjacentHTML('beforebegin',th); tb=document.getElementById('gtTabs'); tb._h=th; }
    else if(tb._h!==th){ tb.outerHTML=th; tb=document.getElementById('gtTabs'); tb._h=th; }
    mark(tb);
    KS.forEach(p=>{ const c=card(p); if(c) c.classList.toggle('gt-sel',p===sel); });
    let pn=document.getElementById('gtPane');
    if(!pn){ pn=document.createElement('div'); pn.id='gtPane'; pn.className='gt-pane'; pn.setAttribute('role','tabpanel'); }
    if(pn.parentNode!==row||row.firstChild!==pn) row.insertBefore(pn,row.firstChild);
    pn.style.setProperty('--gc',COL[sel]);
    const ph=pane(sel); if(pn._h!==ph){ pn.innerHTML=ph; pn._h=ph; }
  }

  /* מסמנים את הלשונית שנבחרה — רק class, בלי לגעת בשאר הסרגל */
  function mark(tb){
    if(!tb) return;
    tb.querySelectorAll('.gt-tab').forEach(b=>{ const on=b.dataset.gt===sel;
      if(b.classList.contains('on')!==on) b.classList.toggle('on',on);
      if(b.getAttribute('aria-selected')!==String(on)) b.setAttribute('aria-selected',String(on)); });
  }
  /* 14.12.2026 תיקון: בחזרה מילדה המסך נשאר גלול למטה והלשוניות היו מחוץ למסך — כל פתיחה של המסך מתחילה מלמעלה */
  function toTop(){ const g=document.getElementById('gate'); if(g){ try{ g.scrollTop=0; }catch(e){} } }
  (function watch(){
    const g=document.getElementById('gate'); if(!g){ setTimeout(watch,300); return; }
    let was=g.classList.contains('hide');
    new MutationObserver(()=>{ const h=g.classList.contains('hide'); if(was&&!h) toTop(); was=h; }).observe(g,{attributes:true,attributeFilter:['class']});
  })();

  /* לחיצות — מעבירים לכפתורים המקוריים בכרטיס המוסתר */
  document.addEventListener('click',e=>{
    const t=e.target&&e.target.closest&&e.target.closest('[data-gt],[data-gtg],[data-gdt],[data-grd],[data-gin],[data-gex]'); if(!t||!t.closest('#gate')) return;
    e.preventDefault(); e.stopPropagation();
    if(t.dataset.gt){ sel=t.dataset.gt; try{ localStorage.setItem('tm_gt_sel',sel); }catch(x){} draw(); toTop(); return; }
    const c=card(sel); if(!c) return;
    if(t.dataset.gtg){ const o=c.querySelector('.gq-tg[data-id="'+t.dataset.gtg+'"]'); if(o) o.click(); setTimeout(draw,60); return; }
    if(t.dataset.gdt){ const o=c.querySelector('.gq-dt[data-dt="'+t.dataset.gdt+'"]'); if(o) o.click(); return; }
    if(t.dataset.grd){ const o=c.querySelector('.gq-rd'); if(o) o.click(); return; }
    if(t.dataset.gin){ c.click(); return; }
    if(t.dataset.gex){ /* לחיצה על שם המקצוע = נכנסים לילדה וישר לבחינה הזאת */
      const id=t.dataset.gex, x=exOf(sel,id);
      try{ setProfile(sel); }catch(er){ c.click(); }
      setTimeout(()=>{ try{ if(!x||x.subj==='dict') openDict(); else enterExam(id); }catch(er){} },80);
    }
  });

  const st=document.createElement('style');
  st.textContent=
  '#gate.gt-on .gate-row{display:flex;flex-direction:column;gap:12px;}'+
  '#gate.gt-on .gate-btn[data-p],#gate.gt-on #dadRow{display:none!important;}'+
  '.gt-tabs{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:5px;padding:6px;margin:0 0 12px;border-radius:20px;background:var(--surface-2,#EDF0F7);}'+
  '.gt-tab{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;min-height:76px;padding:7px 2px 6px;border:0;border-radius:14px;background:transparent;color:var(--ink,#1C2233);font-family:Heebo,sans-serif;font-weight:800;font-size:.95rem;cursor:pointer;-webkit-tap-highlight-color:transparent;}'+
  '.gt-tab img{width:44px;height:44px;border-radius:50%;object-fit:cover;}'+
  '.gt-tab.on{background:var(--gc);color:#10141C;box-shadow:0 2px 8px rgba(0,0,0,.18);}'+
  '.gt-dot{position:absolute;top:6px;left:12px;width:10px;height:10px;border-radius:50%;background:#E5483A;border:2px solid var(--surface,#fff);}'+
  '.gt-pane{display:flex;flex-direction:column;gap:12px;text-align:right;font-family:Heebo,sans-serif;color:var(--ink,#1C2233);}'+
  '.gt-head{display:flex;align-items:center;gap:14px;}'+
  '.gt-head>img{width:64px;height:64px;border-radius:50%;object-fit:cover;flex:none;}'+
  '.gt-hd{display:flex;flex-direction:column;gap:3px;min-width:0;}'+
  '.gt-nm{display:flex;align-items:center;gap:8px;flex-wrap:wrap;} .gt-nm b{font-size:1.7rem;font-weight:800;line-height:1.1;}'+
  '.gt-fl{font-size:.85rem;font-weight:800;padding:2px 10px;border-radius:999px;background:#FFE9C7;color:#8A4B00;}'+
  '.gt-sub{font-size:.95rem;color:var(--muted,#586079);}'+
  '.gt-hero{display:flex;flex-direction:column;gap:9px;padding:14px 16px;border-radius:20px;background:var(--surface,#fff);border:2px solid var(--gc);}'+
  '.gt-lbl{font-size:.85rem;font-weight:600;color:var(--muted,#586079);}'+
  '.gt-hrow{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;}'+
  '.gt-open{border:0;background:none;padding:2px 0;margin:0;font-family:Heebo,sans-serif;color:inherit;cursor:pointer;text-align:right;min-height:36px;}'+
  '.gt-open span{color:var(--gc);font-weight:800;}'+
  '.gt-rn{display:block;font-size:1rem;font-weight:800;}'+
  '.gt-subj{font-size:1.35rem;font-weight:800;} .gt-date{font-size:.95rem;color:var(--muted,#586079);}'+
  '.gt-cd{flex:none;font-size:1.05rem;font-weight:800;color:#10141C;padding:7px 14px;border-radius:14px;}'+
  '.gt-bar{display:flex;align-items:center;gap:10px;} .gt-bar span{font-weight:800;font-size:.95rem;white-space:nowrap;}'+
  '.gt-tr{flex:1;height:10px;border-radius:999px;background:var(--surface-2,#E4E8F0);overflow:hidden;} .gt-tr i{display:block;height:100%;border-radius:999px;}'+
  '.gt-tr.sm{height:5px;margin-top:4px;}'+
  '.gt-mini{font-size:.85rem;color:var(--muted,#586079);}'+
  '.gt-hero .gq-al{align-self:flex-start;}'+
  '.gt-h3{margin:4px 0 0;font-size:1.05rem;font-weight:800;}'+
  '.gt-t{width:100%;border-collapse:separate;border-spacing:0;overflow:clip;border-radius:16px;background:var(--surface,#fff);font-size:.95rem;}'+
  '.gt-t th,.gt-t td{padding:10px 6px;border-bottom:1px solid var(--surface-2,#E4E8F0);text-align:center;vertical-align:middle;}'+
  '.gt-t thead th{font-size:.78rem;font-weight:600;color:var(--muted,#586079);padding:9px 6px;}'+
  '.gt-t th[scope=row],.gt-t thead th:first-child{text-align:right;padding-right:12px;width:46%;}'+
  '.gt-t tbody tr:last-child th,.gt-t tbody tr:last-child td{border-bottom:none;}'+
  '.gt-t th[scope=row] b{display:block;font-size:1rem;font-weight:800;}'+
  '.gt-t tr.off .gt-rn,.gt-t tr.off th b,.gt-t tr.off td>b,.gt-t tr.off .gt-tm{opacity:.45;}'+
  '.gt-wn{display:block;font-size:.8rem;color:var(--muted,#586079);}'+
  '.gt-tm{color:var(--muted,#586079);white-space:nowrap;}'+
  '.gt-dt{display:inline-block;margin-top:2px;padding:4px 0;min-height:32px;border:0;background:none;font-family:Heebo,sans-serif;font-size:.8rem;font-weight:600;color:var(--muted,#586079);cursor:pointer;text-align:right;}'+
  '.gt-dt.none{font-weight:800;}'+
  'tr:not(.off) .gt-dt.none{margin-top:4px;padding:4px 10px;border-radius:999px;background:#FFE7C7;color:#8A4B00;}'+
  '.gt-sw{position:relative;width:46px;height:28px;border-radius:999px;border:0;background:#2E8B57;cursor:pointer;padding:0;}'+
  '.gt-sw i{position:absolute;top:4px;left:4px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .15s,right .15s;}'+
  '.gt-sw.off{background:#9A9DA6;} .gt-sw.off i{left:auto;right:4px;}'+
  '.gt-go{width:46px;height:36px;border-radius:12px;border:2px solid var(--gc);background:none;color:var(--gc);font-weight:800;font-size:1.1rem;cursor:pointer;}'+
  '.gt-extra{display:flex;flex-direction:column;gap:4px;font-size:.9rem;color:var(--muted,#586079);}'+
  '.gt-enter{min-height:54px;border:0;border-radius:16px;font-family:Heebo,sans-serif;font-size:1.1rem;font-weight:800;color:#10141C;cursor:pointer;}'+
  '.gt-enter:active,.gt-tab:active,.gt-sw:active{transform:scale(.97);}';
  document.head.appendChild(st);

  try{ const _rg=renderGate; renderGate=function(){ const r=_rg.apply(this,arguments); try{ draw(); }catch(e){} return r; }; }catch(e){}
  setInterval(()=>{ try{ const g=document.getElementById('gate'); if(g&&!g.classList.contains('hide')) draw(); }catch(e){} },3000);
  draw(); setTimeout(draw,800); setTimeout(draw,2500);
  window.TM_GT={draw,pick:p=>{ sel=p; draw(); }};

  /* 📅 תזכורת שבועית "בחינות בלי תאריך" (אושר 15.12, נבנה 16.12 לילה):
     טלפון ההורים כותב לענן meta/noDate את רשימת הבחינות הפעילות בלי תאריך (אותו כלל כמו התג "📅 חסר תאריך").
     השרת (scripts/weekly.mjs, MODE=nodate) שולח בראשון 19:00 רק להורים. הכתבה לא נספרת. */
  function noDateList(){
    const out=[];
    KS.forEach(pid=>{ const c=card(pid); if(!c) return;
      c.querySelectorAll('.gq-tg[data-id]').forEach(t=>{ const id=t.dataset.id; if(t.classList.contains('off')||out.some(o=>o.id===id)) return;
        const x=exOf(pid,id); if(!x||x.subj==='dict'||x.archived) return;
        if(typeof DATES==='object'&&DATES[id]) return;
        out.push({pid,id,n:subjTxt(x,id,pid,1)}); }); });
    return out;
  }
  async function pushNoDate(){
    try{
      const D=(typeof DB!=='undefined'&&DB)?DB:null; if(!D||!card('aviv')) return;
      const list=noDateList(), j=JSON.stringify(list), k='tm_nodate_j';
      let old=null; try{ old=localStorage.getItem(k); }catch(e){}
      const day=new Date().toDateString(); if(old===j+day) return;
      await D.doc('meta/noDate').set({list,up:Date.now()});
      try{ localStorage.setItem(k,j+day); }catch(e){}
    }catch(e){}
  }
  setTimeout(pushNoDate,12000); setInterval(pushNoDate,10*60000);
  /* לחיצה על ההתראה (?go=dates) — מסך הבנות, הלשונית של הראשונה שחסר לה תאריך */
  (function(){
    let go=''; try{ go=new URLSearchParams(location.search).get('go')||''; }catch(e){}
    if(go!=='dates') return;
    try{ history.replaceState(null,'',location.pathname+location.hash); }catch(e){}
    let n=0; (function t(){
      try{ const s=document.getElementById('tmStart'), g=document.getElementById('tmStGo'); if(s&&s.classList.contains('show')&&g) g.click(); }catch(e){}
      const L=noDateList(); if(L.length){ sel=L[0].pid; try{ localStorage.setItem('tm_gt_sel',sel); }catch(e){} draw(); return; }
      if(++n<30) setTimeout(t,400);
    })();
  })();
})();
