/* teach-me — 🧭 טאבים בתוך מקצוע (8.12.2026, אושר ע״י ההורה בישיבת צוות)
   9.12.2026 (ביקש ההורה): הטאבים עברו מהצד ללמטה — סרגל שני מעל הסרגל הראשי. תפריטים רק למטה.
   בכל מקצוע: סרגל צר לאורך הצד הימני, בחצי התחתון (איפה שהאגודל מגיע): ללמוד · לתרגל · מבחן · המורה.
   הסרגל התחתון (לומדת / בחינות / אוצרות / מתחרים) נשאר גם בתוך המקצוע — "גם וגם".
   15.12.2026 לילה (אושר): מ-16.12 14:00 — בתוך מקצוע רק הסרגל של המקצוע (html.sd1). #sdNav נבנה אבל מוסתר.
   לא מוחקים כפתורים: כל כפתור/כרטיס במסך מקבל data-sd, ו-CSS מסתיר את מה שלא בטאב שנבחר.
   טאב שאין בו כלום לא מופיע (למשל "המורה" כשאין מורה לבחינה הזאת).
   הטאב האחרון נשמר לכל בחינה (tm_sd_<בחינה>). בפעם הראשונה: "לתרגל".
   - בחינות שהועלו בצ׳אט: המסך של #upAll (בתוך #txIn).
   - חשבון ו"שיעורים" (mBody/bBody/hBody): האריחים שקיבלו data-tmg מהמודול "3 כפתורים בכל בחינה". */
(function(){
  const $=id=>document.getElementById(id);
  const TABS=[
    {k:'learn',n:'ללמוד',ic:'📖'},
    {k:'practice',n:'לתרגל',ic:'✏️'},
    {k:'exam',n:'מבחן',ic:'📝'},
    {k:'teacher',n:'המורה',ic:'🎓'}
  ];
  const st=document.createElement('style');
  st.textContent=
    '#sdRail{display:none;}'+
    'body.sdOn #sdRail{display:flex;flex-direction:row;gap:4px;position:fixed;left:0;right:0;z-index:60;'+
      'bottom:var(--sdNavH,calc(71px + env(safe-area-inset-bottom,0px)));padding:5px 8px;background:var(--surface,#fff);'+
      'border-top:1px solid var(--line,#E1D6BF);box-shadow:0 -3px 12px rgba(0,0,0,.08);direction:rtl;}'+
    '#sdRail button{flex:1 1 0;min-width:0;min-height:50px;border:none;border-radius:14px;background:transparent;color:var(--muted,#6b5c48);'+
      'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:3px 0;'+
      'font-family:"Heebo",sans-serif;font-weight:800;font-size:.8rem;cursor:pointer;-webkit-tap-highlight-color:transparent;}'+
    '#sdRail button[hidden]{display:none;}'+
    '#sdRail button .i{font-size:1.3rem;line-height:1;}'+
    '#sdRail button[aria-current="page"]{background:var(--acc,#6E8C6A);color:var(--on-acc,#fff);}'+
    '.sd-host{padding-bottom:calc(150px + env(safe-area-inset-bottom,0px))!important;box-sizing:border-box;}'+
    '.sd-host[data-sdt="learn"] [data-sd]:not([data-sd="learn"]),'+
    '.sd-host[data-sdt="practice"] [data-sd]:not([data-sd="practice"]),'+
    '.sd-host[data-sdt="exam"] [data-sd]:not([data-sd="exam"]),'+
    '.sd-host[data-sdt="teacher"] [data-sd]:not([data-sd="teacher"]){display:none!important;}'+
    '.sd-host .m-tiles{grid-template-columns:1fr!important;}'+
    /* 10.12.2026 (ביקש ההורה): כל הכפתורים בתוך מקצוע באותו גודל ובאותו מבנה — אייקון בצד, טקסט לידו */
    '.sd-host{--sdh:84px;}'+
    '.sd-host .m-tiles{gap:12px!important;}'+
    '.sd-host .m-tiles .m-tile,.sd-host .sk-btn,.sd-host .mm-btn{min-height:var(--sdh)!important;box-sizing:border-box;padding:10px 16px!important;border-radius:18px!important;margin-top:0!important;margin-bottom:0!important;}'+
    '.sd-host .sk-btn,.sd-host .mm-btn{margin-bottom:12px!important;}'+
    '.sd-host .m-tiles .m-tile{display:grid;grid-template-columns:38px 1fr;column-gap:12px;row-gap:2px;align-content:center;align-items:center;}'+
    '.sd-host .m-tiles .m-tile .ic{grid-row:1/span 2;font-size:1.8rem;text-align:center;}'+
    '.sd-host .m-tiles .m-tile b{grid-column:2;align-self:end;}'+
    '.sd-host .m-tiles .m-tile b+span{grid-column:2;align-self:start;}'+
    '.sd-host .sd-empty{display:none!important;}'+
    '.sd-h{font-size:1.2rem;font-weight:800;margin:2px 0 10px;color:var(--acc-fg,var(--ink));}'+
    'body.sdOn #tmTower,body.sdOn #tmCombo{bottom:calc(146px + env(safe-area-inset-bottom,0px))!important;}'+
    '#sdNav{display:none;}'+
    'body.sdOn #sdNav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));position:fixed;left:0;right:0;bottom:0;z-index:60;'+
      'background:#111a2b;border-top:1px solid #24314a;padding:6px 6px calc(8px + env(safe-area-inset-bottom,0px));direction:rtl;}'+
    '#sdNav button{background:transparent;border:none;color:#9aa3b2;display:flex;flex-direction:column;align-items:center;gap:3px;'+
      'min-height:56px;padding:6px 0;font-family:"Heebo",sans-serif;font-weight:700;font-size:.9rem;cursor:pointer;-webkit-tap-highlight-color:transparent;}'+
    '#sdNav button svg{width:26px;height:26px;}'+
    /* 🧭 15.12.2026 לילה (אושר ע״י ההורה): בתוך מקצוע — פס תחתון אחד בלבד. הסרגל הראשי נעלם,
       הטאבים של המקצוע יורדים לתחתית. כפתור הבית שבראש המסך מחזיר החוצה. פעיל מ-16.12 14:00. */
    'html.sd1 body.sdOn #sdNav{display:none!important;}'+
    'html.sd1 body.sdOn #sdRail{bottom:0;padding:6px 8px calc(8px + env(safe-area-inset-bottom,0px));}'+
    'html.sd1 body.sdOn #sdRail button{min-height:56px;font-size:.88rem;}'+
    'html.sd1 .sd-host{padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))!important;}'+
    'html.sd1 body.sdOn #tmTower,html.sd1 body.sdOn #tmCombo{bottom:calc(84px + env(safe-area-inset-bottom,0px))!important;}';
  document.head.appendChild(st);
  (function(){ const ON=Date.parse('2026-12-16T14:00:00+02:00');
    const chk=()=>{ if(Date.now()>=ON){ document.documentElement.classList.add('sd1'); return true; } return false; };
    if(!chk()){ const t=setInterval(()=>{ if(chk()) clearInterval(t); },60000); } })();
  /* 13.12.2026: הסרגל של המקצוע יושב בדיוק על הסרגל הראשי — לפי הגובה האמיתי שלו (באנדרואיד הוא גבוה יותר ב-4px) */
  (function(){ let last=-1;
    const fit=()=>{ const n=document.getElementById('sdNav'); if(!n) return; const h=Math.round(n.getBoundingClientRect().height);
      if(h>0&&h!==last){ last=h; document.documentElement.style.setProperty('--sdNavH',h+'px'); } };
    const hook=()=>{ const n=document.getElementById('sdNav'); if(!n){ setTimeout(hook,500); return; }
      try{ new ResizeObserver(fit).observe(n); }catch(e){} fit(); };
    hook(); addEventListener('resize',fit); addEventListener('orientationchange',()=>setTimeout(fit,300));
  })();

  const vis=el=>{ if(!el) return false; const r=el.getBoundingClientRect(); return r.width>0&&r.height>0; };
  const prof=()=>{ try{ return (typeof PROFILE==='object'&&PROFILE)||null; }catch(e){ return null; } };
  const exId=()=>{ try{ return (typeof CUR_EXAM==='object'&&CUR_EXAM&&CUR_EXAM.id)||''; }catch(e){ return ''; } };
  const lsG=k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } };
  const lsS=(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} };

  /* ---------- מה שייך לאיזה טאב ---------- */
  const T_LEARN=/מפת זיכרון|חוברת|טריק לזכור|NotebookLM|סרטון|להקשיב|לשמוע|סיכום|הדפים שצילמתי|להוסיף עוד חומר/;
  const T_EXAM=/מבחן|הטעויות|כמו במבחן|שאלה פתוחה|מוכנה|מוכנות/;
  const T_PRAC=/חדר בריחה|החלקות|לתרגל|דו־קרב|דו-קרב|משחק|להמשיך|לסדר|תפזורת|פירמידה|מגדל|מסע/;
  function kind(el){
    if(el.id==='tmTutorBtn'||el.querySelector('#tmTutorBtn')) return 'teacher';
    if(el.id==='upAll'||el.id==='upDuel') return 'practice';
    /* 9.12: כפתור כוכבי הלכת לבד (בלי קבוצה) — יש לו class של mm-btn, אז בודקים אותו לפני "ללמוד" */
    if(el.matches('[data-tmpl],[data-tl]')||(el.querySelector('[data-tmpl]')&&el.querySelectorAll('button').length===1)) return 'practice';
    if(el.querySelector('.up-tp,.mm-btn,.sk-btn')||el.matches('.mm-btn,.sk-btn,#upPh,#upMore')) return 'learn';
    const t=(el.textContent||'').replace(/\s+/g,' ');
    if(T_LEARN.test(t)) return 'learn';
    if(T_EXAM.test(t)) return 'exam';
    if(T_PRAC.test(t)) return 'practice';
    return 'learn';
  }
  function kindBtn(b){
    if(b.id==='tmTutorBtn') return 'teacher';
    const t=(b.textContent||'').replace(/\s+/g,' ');
    if(T_LEARN.test(t)) return 'learn';
    if(T_EXAM.test(t)) return 'exam';
    if(T_PRAC.test(t)||b.matches('[data-tmpl],[data-tl]')) return 'practice';
    return 'learn';
  }
  const setK=(el,k)=>{ if(el.dataset.sd!==k) el.dataset.sd=k; };

  /* בחינה שהועלתה בצ׳אט: הכרטיס הראשון (כותרת + "לתרגל הכול") נשאר, הכפתורים בתוכו מתחלקים */
  function tagUp(host){
    const all=$('upAll'); const head=all.closest('.tx-card');
    [...host.children].forEach((c,i)=>{
      if(c===head){ [...c.querySelectorAll(':scope > button, :scope > a')].forEach(b=>setK(b,kind(b))); return; }
      if(i===0&&!c.classList.contains('tx-card')) return; /* הפס העליון */
      if(c.tagName==='STYLE'||c.tagName==='SCRIPT') return;
      /* כמה כפתורים יחד (מפה, חוברת, טריק, כוכבי הלכת…) — כל כפתור לטאב שלו */
      const bs=c.querySelector('.up-tp')?[]:[...c.querySelectorAll('button')];
      if(bs.length>1){ if(c.dataset.sd) delete c.dataset.sd; bs.forEach(b=>setK(b,kindBtn(b))); return; }
      setK(c,kind(c));
    });
  }
  /* חשבון / שיעורים: האריחים כבר מסומנים לפי קבוצה (data-tmg) */
  function tagTiles(host,tiles){
    tiles.querySelectorAll('.m-tile').forEach(t=>setK(t,t.dataset.tmg==='learn'||t.dataset.tmg==='exam'?t.dataset.tmg:'practice'));
    [...host.children].forEach(c=>{
      if(c===tiles||c.dataset.sdh) return;
      if(c.matches('.sk-btn,#mmCore')||c.querySelector('.sk-btn,.mm-btn')) setK(c,'learn');
      else if(c.id==='tmTutorBtn') setK(c,'teacher');
    });
  }

  function find(){
    /* 9.12: בודקים שהמסך (host) גלוי — לא הכפתור עצמו. כשהטאב "ללמוד" מסתיר את "לתרגל הכול"/את האריחים,
       הבדיקה הישנה חשבה שיצאנו מהמקצוע, כיבתה והדליקה שוב בלולאה — וזה היה המסך שמרצד. */
    const all=$('upAll');
    if(all){ const card=all.closest('.tx-card'); const host=card&&card.parentElement; if(host&&vis(host)) return {host,up:true}; }
    const tl=[...document.querySelectorAll('.m-tiles[data-sdh]')].find(t=>t.parentElement&&vis(t.parentElement));
    if(tl&&tl.parentElement) return {host:tl.parentElement,tiles:tl};
    return null;
  }

  /* ---------- הסרגל בצד ---------- */
  function rail(){
    let r=$('sdRail');
    if(!r){ r=document.createElement('nav'); r.id='sdRail'; r.setAttribute('aria-label','בתוך המקצוע');
      r.innerHTML=TABS.map(T=>'<button type="button" data-k="'+T.k+'"><span class="i" aria-hidden="true">'+T.ic+'</span>'+T.n+'</button>').join('');
      r.querySelectorAll('button').forEach(b=>b.onclick=()=>pick(b.dataset.k));
      document.body.appendChild(r); }
    return r;
  }
  /* ---------- הסרגל התחתון גם בתוך המקצוע ---------- */
  function bottom(){
    let n=$('sdNav');
    if(!n){ const src=$('ttNav'); if(!src) return null;
      n=document.createElement('nav'); n.id='sdNav'; n.setAttribute('aria-label','לשוניות');
      n.innerHTML=src.innerHTML; n.querySelectorAll('[aria-current]').forEach(b=>b.removeAttribute('aria-current'));
      n.querySelectorAll('button').forEach(b=>b.onclick=()=>goHub(b.dataset.k));
      document.body.appendChild(n); }
    return n;
  }
  function goHub(k){
    /* לוחצים על כפתור הבית של המסך הפתוח — כל מסך יודע לסגור את עצמו */
    /* 14.12: רק כפתור בית שבאמת למעלה (לא מוסתר מתחת לחלון של הבחינה) — #focusHome מתחת ל-#txOv לא סוגר אותו */
    const top=e=>{ const r=e.getBoundingClientRect(), t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2); return !!t&&(t===e||e.contains(t)); };
    const all=[...document.querySelectorAll('[aria-label="למסך הבית"],#focusHome')].filter(vis);
    const h=all.find(top)||all[0];
    try{ if(h) h.click(); else if(typeof showHub==='function') showHub(); }catch(e){}
    try{ if(window.TM_TABS) TM_TABS.set(k); }catch(e){}
    off();
  }

  let CUR=null;
  function keyOf(){ return 'tm_sd_'+((prof()&&prof().id)||'x')+'_'+(exId()||'x'); }
  function pick(k){
    if(!CUR) return; lsS(keyOf(),k); apply(CUR,k);
    try{ (CUR.host.closest('.mapp,.tx-ov')||document.scrollingElement).scrollTo(0,0); }catch(e){}
  }
  function apply(c,want){
    const has={}; c.host.querySelectorAll('[data-sd]').forEach(e=>has[e.dataset.sd]=1);
    let k=want||lsG(keyOf())||'practice'; if(!has[k]) k=has.practice?'practice':(TABS.find(T=>has[T.k])||{k:'learn'}).k;
    if(c.host.dataset.sdt!==k) c.host.dataset.sdt=k;
    /* 10.12: כרטיס שכל הכפתורים שלו בטאב אחר — לא מציגים מסגרת ריקה */
    if(c.up) [...c.host.children].forEach(x=>{ if(!x.classList.contains('tx-card')) return;
      const ch=[...x.children].filter(y=>y.tagName!=='STYLE'&&y.tagName!=='SCRIPT'&&(y.children.length||y.textContent.trim())), e=ch.length>0&&!x.dataset.sd&&ch.every(y=>y.dataset.sd&&y.dataset.sd!==k);
      if(x.classList.contains('sd-empty')!==e) x.classList.toggle('sd-empty',e); });
    const r=rail();
    r.querySelectorAll('button').forEach(b=>{ const hd=!has[b.dataset.k]; if(b.hidden!==hd) b.hidden=hd; if(b.dataset.k===k){ if(b.getAttribute('aria-current')!=='page') b.setAttribute('aria-current','page'); } else b.removeAttribute('aria-current'); });
    /* כותרת קטנה מעל האריחים (חשבון/שיעורים) */
    if(c.tiles){ let h=c.host.querySelector(':scope > .sd-h'); const first=[...c.host.children].find(x=>x.dataset.sd||x===c.tiles);
      if(!h){ h=document.createElement('div'); h.className='sd-h'; }
      if(first&&h.nextElementSibling!==first) first.before(h);
      const T=TABS.find(x=>x.k===k); const tx=T.ic+' '+T.n; if(h.textContent!==tx) h.textContent=tx; }
  }
  function off(){
    document.body.classList.remove('sdOn');
    document.querySelectorAll('.sd-host').forEach(h=>h.classList.remove('sd-host'));
    CUR=null;
  }
  let busy=false;
  function scan(){
    if(busy) return; busy=true;
    try{
      /* 10.12: הכפתורים שמצטרפים למסך (מפה, חוברת, טריק, כוכבי הלכת…) נכנסים מיד, לפני החלוקה לטאבים */
      if($('upAll')) (window.TM_UPQ||[]).forEach(f=>{ try{ f(); }catch(e){} });
      const P=prof(); const c=(P&&P.id!=='dad')?find():null;
      if(!c){ if(CUR||document.body.classList.contains('sdOn')) off(); return; }
      if(c.up){ tagUp(c.host); try{ window.TM_2612&&TM_2612.learn(); }catch(e){} } else tagTiles(c.host,c.tiles);
      if(!c.host.classList.contains('sd-host')) c.host.classList.add('sd-host');
      CUR=c; apply(c);
      bottom();
      if(!document.body.classList.contains('sdOn')) document.body.classList.add('sdOn');
    }catch(e){ try{ console.warn('tm-side',e); }catch(_){} }
    finally{ busy=false; }
  }
  let q=0; /* 10.12.2026: באותו פריים, לפני שהמסך מצויר — קודם הכול הופיע לרגע ואז חצי מהכפתורים נעלמו */
  const later=()=>{ if(busy||q) return; const go=()=>{ q=0; scan(); }; if(document.hidden) q=setTimeout(go,60); else q=requestAnimationFrame(go); };
  function start(){
    new MutationObserver(later).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});
    scan();
  }
  if(document.body) start(); else addEventListener('DOMContentLoaded',start,{once:true});
  window.TM_SIDE={scan,pick,get:()=>CUR&&CUR.host.dataset.sdt};
})();
