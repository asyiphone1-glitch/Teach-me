/* ================================================================
   teach-me — 👥 ישיבת צוות 25.12.2026 לילה (2), "10 רעיונות ממחקר שוק" (אושר ע״י ההורה).
   1. 🔐 חדר בריחה וירטואלי: 5 חפצים × 4 שאלות מהבחינה. יוצאים רק כשעונים נכון על הכול. בלי שעון ובלי עונש.
      שאלה שטעו בה פעמיים חוזרת בסוף החפץ. חדר חדש = קודם שאלות שעוד לא היו. tm_esc_<ילדה>_<בחינה> (עובר בין טלפונים).
   2. 📱 10 החלקות: 5 עובדות + 5 שאלות, החלקה למעלה, ונגמר. נושאים חלשים קודם.
   3. 🏠 הבית הזוכר: 7 עובדות ב-7 מקומות בבית, ואז סיור שני: מה היה שם?
   4. 👭 שולחן לימוד: אחות לומדת עכשיו (טלפון נעול שלה) → 15 דקות יחד. table/<ילדה>.
   5. 💌 עצה מאחות: משפט אחד בלשונית "אחיות" → האחות רואה אותו עד 3 ימים לפני בחינה. advice/<ילדה>. הורים: #dAdv.
   6. ⏳ הודעה לעצמי: נכתבת אחרי "איך היה?" (tm-play.js) → מופיעה בבחינה הבאה באותו מקצוע.
   7. 📼 השנה שלי: 31.12–7.1. בטלפון של הורים מופיע כבר עכשיו. בלי דירוג ובלי השוואה.
   ('swp' ו-'hom' ב-NOMAP: התשובה הוצגה רגע לפני השאלה, אז זה לא נכנס למוכנות. 'esc' כן נכנס.)
   ================================================================ */
(function(){
  const $=id=>document.getElementById(id);
  const E=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const bare=t=>String(t==null?'':t).replace(/\*\*/g,'');
  const shuf=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const lg=k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } };
  const ls=(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} };
  const KIDS=['ziv','roni','hili','aviv'];
  const pid=()=>{ try{ return PROFILE&&KIDS.indexOf(PROFILE.id)>=0?PROFILE.id:null; }catch(e){ return null; } };
  const name=p=>{ try{ return PROFILES[p].name; }catch(e){ return ''; } };
  const exam=()=>{ try{ return CUR_EXAM||null; }catch(e){ return null; } };
  const db=()=>{ try{ return (typeof DB!=='undefined'&&DB&&CLOUD.state==='on')?DB:null; }catch(e){ return null; } };
  const snd=ok=>{ try{ ok?playCorrectSound():playWrongSound(); }catch(e){} };
  const hit=(t,d)=>{ try{ window.TM_USE&&TM_USE.hit(t,d); }catch(e){} };
  const boom=()=>{ try{ TM_PLAYX.confetti(); }catch(e){} };
  const face=p=>{ try{ return '<img src="'+TM_IMG(p,'av')+'" alt="">'; }catch(e){ return '🙂'; } };
  const pool=(p,x)=>{ try{ return TM_UP.pool(p,x,null)||[]; }catch(e){ return []; } };
  const onlyQ=L=>L.filter(z=>/:q\d+$/.test(z.c.key)&&z.opts.length>2);
  const topics=(p,x)=>{ const T=[]; try{ (TM_UP.ready(p,x)||[]).forEach(r=>(r.mat.topics||[]).forEach((t,i)=>T.push({id:r.id+':'+i,t}))); }catch(e){} return T; };
  const tipOf=key=>{ try{ return (TM_UP.more(key)||{}).tip||''; }catch(e){ return ''; } };
  function rec(game,it,ok,chosen){ try{ tRec(game,{q:it.c.q,tp:it.c.tp},ok,chosen,it.c.c,{rid:it.c.key,ex:it.c.ex}); }catch(e){} }
  /* כמה טוב היא יודעת כל נושא: 0 = חלש או חדש. בשביל "החלשים קודם" */
  function rate(p,x){ const M={}; try{ TM_SMART.cards(p).list.forEach(c=>{ const m=/^up:(.+:\d+):[qf]\d+$/.exec(c.key||''); if(!m||c.ex!==x) return; const z=M[m[1]]=M[m[1]]||[0,0]; z[0]+=c.ok; z[1]+=c.n; }); }catch(e){} return id=>{ const z=M[id]; return z&&z[1]?z[0]/z[1]:0; }; }

  const st=document.createElement('style'); st.textContent=
    '.b25{position:fixed;inset:0;z-index:90;display:none;flex-direction:column;background:var(--bg,#FBF7F0);color:var(--ink,#1b2330);direction:rtl;font-family:Heebo,sans-serif;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}.b25.show{display:flex}'+
    'html:has(.b25.show),html:has(.b25.show) body{overflow:hidden;overscroll-behavior:none}'+
    'html:has(.b25.show) #tmFlag{display:none!important}'+   /* כיסה תשובות */
    '.b25-b{display:flex;align-items:center;gap:10px;padding:10px 14px;font-weight:800;font-size:1.08rem;flex:none}.b25-b .x{width:44px;height:44px;border-radius:12px;border:2px solid var(--line,#E1D6BF);background:var(--surface,#fff);color:inherit;font-size:1.1rem;flex:none}.b25-b .n{margin-inline-start:auto;font-weight:700;font-size:.98rem;color:var(--muted,#6B6152)}'+
    '.b25-m{flex:1;min-height:0;overflow-y:auto;padding:4px 14px 18px;max-width:560px;width:100%;margin:0 auto;box-sizing:border-box}'+
    '.b25 .go{display:block;width:100%;min-height:52px;border:0;border-radius:14px;background:var(--acc,#1F55B8);color:var(--on-acc,#fff);font:800 1.08rem Heebo,sans-serif;padding:10px 14px;margin-top:10px}.b25 .go:disabled{opacity:.45}.b25 .sec{background:var(--surface,#fff);color:inherit;border:2px solid var(--line,#E1D6BF)}'+
    '.b25 .op{display:block;width:100%;min-height:52px;margin:8px 0 0;border:2px solid var(--line,#E1D6BF);border-radius:14px;background:var(--surface,#fff);color:inherit;font:600 1.06rem/1.35 Heebo,sans-serif;padding:8px 14px;text-align:right}.b25 .op.ok{background:#DDF3E4;border-color:#2F9E5B;color:#12402a}.b25 .op.no{background:#FBE3DC;border-color:#D9775A;color:#5a1e10}'+
    '.b25 .q{font-weight:800;font-size:1.2rem;line-height:1.4;margin:0}.b25 .q.hb{direction:rtl!important;text-align:right!important}.b25 .fb{margin-top:10px;line-height:1.5;font-size:1.02rem}.b25 .fb .tp{background:#FFF3C4;color:#3b2f00;border-radius:12px;padding:8px 12px;margin-top:8px}'+
    '.b25 textarea{width:100%;box-sizing:border-box;border:2px solid var(--line,#E1D6BF);border-radius:12px;padding:12px;font:500 1.05rem/1.5 Heebo,sans-serif;background:var(--surface,#fff);color:inherit;margin:10px 0 0}'+
    /* חדר בריחה */
    '.es-r{position:relative;width:100%;aspect-ratio:10/11;max-height:64vh;border-radius:20px;overflow:hidden;color:#fff}.es-r>svg{position:absolute;inset:0;width:100%;height:100%}'+
    '.es-o{position:absolute;width:28%;height:25%;border:2px solid rgba(255,255,255,.55);border-radius:18px;background:rgba(10,14,30,.42);color:#fff;font:700 .92rem/1.2 Heebo,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:4px}.es-o i{font-style:normal;font-size:2.1rem;line-height:1.1}.es-o .d{font-size:.8rem;letter-spacing:1px}.es-o.done{background:rgba(26,110,64,.85);border-color:#9BE7B8}'+
    '.es-d{position:absolute;left:33%;width:34%;top:9%;height:44%;border:0;border-radius:14px 14px 0 0;background:#8A4B22;box-shadow:inset 0 0 0 6px #6B3717;color:#fff;font:800 1rem Heebo,sans-serif;transform-origin:right center;transition:transform 1.1s ease}.es-d.open{transform:perspective(600px) rotateY(72deg)}.es-d .c{display:block;direction:ltr;letter-spacing:5px;font-size:1.15rem;margin-top:6px}.es-g{position:absolute;left:33%;width:34%;top:9%;height:44%;border-radius:14px 14px 0 0;background:radial-gradient(circle at 50% 70%,#fff,#FFE58A);display:flex;align-items:flex-end;justify-content:center}.es-g img{width:74%;border-radius:50%;margin-bottom:8%}'+
    '.es-h{text-align:center;font-weight:700;margin:12px 0 0;line-height:1.45}'+
    '.es-t{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-weight:700}.es-t i{font-style:normal;font-size:2rem}'+
    /* 10 החלקות */
    '#sw25 .b25-m{padding:0;overflow-y:scroll;scroll-snap-type:y mandatory;-webkit-overflow-scrolling:touch;max-width:none}.sw-c{height:100%;scroll-snap-align:start;scroll-snap-stop:always;box-sizing:border-box;padding:10px 20px 34px;display:flex;flex-direction:column;justify-content:center;max-width:560px;margin:0 auto;position:relative}'+
    '.sw-c .big{font-size:3.4rem;line-height:1.1;text-align:center}.sw-c .f{font-weight:800;font-size:1.5rem;line-height:1.45;text-align:center;margin:12px 0 0}.sw-c .f.long{font-size:1.22rem}.sw-c .tt{text-align:center;color:var(--muted,#6B6152);font-weight:700;margin:0 0 6px}.sw-c .up{position:absolute;bottom:8px;left:0;right:0;text-align:center;color:var(--muted,#6B6152);font-weight:700;font-size:.95rem}'+
    /* הבית הזוכר */
    '.hm-s{width:100%;max-height:31vh;display:block;border-radius:18px;background:#DDEBFA}.hm-c{margin-top:12px}.hm-c .w{font-weight:700;color:var(--muted,#6B6152);margin:0 0 4px}.hm-c .a{font-weight:800;font-size:1.25rem;color:var(--acc-fg,#1F55B8);margin:8px 0 0;line-height:1.4}'+
    /* השנה שלי */
    '#yr25o{background:linear-gradient(160deg,#2B1B66,#7A2E8E 55%,#D1495B);color:#fff}#yr25o .b25-b .x{color:#1b2330}#yr25o .b25-b .n{color:#fff}.yr-c{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px;padding:0 26px 20px}.yr-c .e{font-size:4.4rem;line-height:1.1}.yr-c .k{font-size:4.6rem;font-weight:900;line-height:1.05}.yr-c .l{font-size:1.3rem;font-weight:700;line-height:1.5;max-width:22em}.yr-c .s{font-size:1.05rem;line-height:1.5;opacity:.95;max-width:24em}.yr-c img{width:120px;height:120px;border-radius:50%;background:#fff}.yr-f{padding:0 20px 16px}.yr-f .go{background:#fff;color:#4A1E6B}'+
    /* כרטיסים קטנים */
    '.k25{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:0 0 12px;padding:10px 14px;min-height:60px;border-radius:16px;border:2px solid var(--acc,#1F55B8);background:var(--acc-soft,#E0EAFB);color:var(--ink,#1b2330);font:800 1rem/1.4 Heebo,sans-serif;text-align:start}.k25 .i{font-size:1.6rem;flex:none}.k25 img{width:42px;height:42px;border-radius:50%;flex:none}.k25 small{display:block;font-weight:600;font-size:.92rem}'+
    '#msg25{margin:12px 0 0;padding:10px 14px;border-radius:14px;background:#FFF3C4;color:#3b2f00;font:600 1rem/1.45 Heebo,sans-serif}';
  document.head.appendChild(st);

  function pane(id,title,onClose){
    let o=$(id); if(!o){ o=document.createElement('div'); o.id=id; o.className='b25'; o.setAttribute('role','dialog'); document.body.appendChild(o); }
    o.setAttribute('aria-label',title);
    o.innerHTML='<div class="b25-b"><button type="button" class="x" aria-label="סגירה">✕</button><span>'+E(title)+'</span><span class="n"></span></div><div class="b25-m"></div>';
    const close=()=>{ o.classList.remove('show'); o.innerHTML=''; if(onClose) onClose(); };
    o.querySelector('.x').onclick=close; o.classList.add('show');
    return {o,m:o.querySelector('.b25-m'),n:o.querySelector('.n'),close};
  }
  if(typeof window.showHub==='function'){ const _h=window.showHub; window.showHub=function(){ document.querySelectorAll('.b25.show').forEach(o=>{ o.classList.remove('show'); o.innerHTML=''; }); return _h.apply(this,arguments); }; }

  /* שאלה אחת עם שני ניסיונות. done(ok, first) — first = ידעה בניסיון ראשון */
  function ask(box,it,game,o,done){
    const O=it.opts.slice(); let bad=0; try{ tStart(); }catch(e){}
    box.innerHTML=(o.top||'')+'<p class="q'+(/[\u05D0-\u05EA]/.test(it.c.q)?' hb':'')+'">'+E(bare(it.c.q))+'</p>'+O.map((t,k)=>'<button type="button" class="op" dir="auto" data-k="'+k+'">'+E(bare(t))+'</button>').join('')+'<div class="fb" aria-live="polite"></div>';
    const fb=box.querySelector('.fb');
    box.querySelectorAll('.op').forEach(b=>b.onclick=()=>{
      const t=O[+b.dataset.k], ok=t===it.c.c; snd(ok); b.disabled=true;
      if(!bad) rec(game,it,ok,t);
      if(!ok&&++bad===1){ b.classList.add('no'); const tip=tipOf(it.c.key); fb.innerHTML='כיוון מעניין. נסי שוב 💪'+(tip&&!o.notip?'<div class="tp">🧠 '+E(bare(tip))+'</div>':''); return; }
      if(!ok) b.classList.add('no');
      box.querySelectorAll('.op').forEach(z=>{ z.disabled=true; if(O[+z.dataset.k]===it.c.c) z.classList.add('ok'); });
      fb.innerHTML=(ok?'<b>נכון!</b> ':'<b>התשובה מסומנת בירוק.</b> ')+E(bare(it.c.why||''))+(!ok&&o.again?'<br>השאלה הזאת תחזור עוד מעט.':'');
      done(ok,ok&&!bad,fb);
      try{ fb.scrollIntoView({block:'nearest',behavior:'smooth'}); }catch(e){}
    });
  }
  function next(fb,txt,fn){ const b=document.createElement('button'); b.type='button'; b.className='go'; b.textContent=txt; b.onclick=fn; fb.appendChild(b); }

  /* ======================= 1. 🔐 חדר בריחה ======================= */
  const NOBJ=5, PER=4;
  const ROOMS=[
    {n:'הספרייה הסודית',w:'#5B3A29',w2:'#6E4733',f:'#3B2418',o:[['📚','מדף'],['🕰️','שעון'],['🖼️','תמונה'],['🗺️','מפה'],['🧰','תיבה']]},
    {n:'המעבדה',w:'#1F5B66',w2:'#28707D',f:'#143C44',o:[['🔬','מיקרוסקופ'],['🧪','מבחנות'],['💻','מחשב'],['🧲','מגנט'],['🗄️','ארון']]},
    {n:'תחנת החלל',w:'#262A5E',w2:'#343A7C',f:'#171A3D',o:[['📡','אנטנה'],['🔋','סוללה'],['🛰️','לוויין'],['🎛️','לוח בקרה'],['🧳','מזוודה']]}
  ];
  const POS=[[2,12],[70,12],[2,68],[36,68],[70,68]];   /* שמאל, למעלה (%) */
  const EK=(p,x)=>'tm_esc_'+p+'_'+x;
  function eGet(p,x){ let s=null; try{ s=JSON.parse(lg(EK(p,x))||'null'); }catch(e){} s=s||{}; return {n:+s.n||0,seen:Array.isArray(s.seen)?s.seen:[],cur:s.cur||null,t:+s.t||0}; }
  function ePut(p,x,s){ s.t=Date.now(); ls(EK(p,x),JSON.stringify(s)); }
  function newRoom(p,x,s){
    const all=onlyQ(pool(p,x)), seen=new Set(s.seen); let fresh=shuf(all.filter(z=>!seen.has(z.c.key)));
    const need=Math.min(NOBJ*PER,all.length);
    if(fresh.length<need){ fresh=fresh.concat(shuf(all.filter(z=>seen.has(z.c.key)))); }
    const K=fresh.slice(0,need).map(z=>z.c.key), obj=[]; for(let i=0;i<NOBJ;i++) obj.push({q:[],c:Math.floor(Math.random()*10)}); K.forEach((k,i)=>obj[i%NOBJ].q.push(k));
    s.cur={r:s.n%ROOMS.length,o:obj,all:K,first:0,n:K.length}; ePut(p,x,s);
  }
  function openEsc(p,x){
    const byKey=new Map(onlyQ(pool(p,x)).map(z=>[z.c.key,z])); if(byKey.size<10) return;
    const P=pane('es25','🔐 חדר בריחה'); let S=eGet(p,x); hit('es');
    /* החומר השתנה מאז? שאלות שנמחקו יורדות מהחדר */
    if(S.cur) S.cur.o.forEach(o=>o.q=o.q.filter(k=>byKey.has(k)));
    if(!S.cur) newRoom(p,x,S);
    const left=()=>S.cur.o.reduce((a,o)=>a+o.q.length,0);
    function room(){
      const C=S.cur, R=ROOMS[C.r]||ROOMS[0], L=left(); P.n.textContent=L?'עוד '+L+' שאלות ליציאה':'הדלת מוכנה!';
      P.m.innerHTML='<div class="es-r"><svg viewBox="0 0 100 110" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="110" fill="'+R.w+'"/>'+[0,1,2,3,4].map(i=>'<rect x="'+(i*20)+'" width="10" height="62" fill="'+R.w2+'"/>').join('')+'<rect y="60" width="100" height="50" fill="'+R.f+'"/><rect y="58.5" width="100" height="2.5" fill="rgba(255,255,255,.35)"/><ellipse cx="50" cy="66" rx="24" ry="4" fill="rgba(0,0,0,.28)"/></svg>'+
        '<div class="es-g" hidden>'+face(p)+'</div><button type="button" class="es-d" aria-label="הדלת">'+(L?'🔒':'🔓')+'<span class="c">'+C.o.map(o=>o.q.length?'•':o.c).join('')+'</span></button>'+
        R.o.map((o,i)=>{ const q=C.o[i].q.length; return '<button type="button" class="es-o'+(q?'':' done')+'" data-o="'+i+'" style="left:'+POS[i][0]+'%;top:'+POS[i][1]+'%"><i>'+o[0]+'</i>'+o[1]+'<span class="d">'+(q?'🔒 '+q:'✓ '+C.o[i].c)+'</span></button>'; }).join('')+'</div>'+
        '<p class="es-h" aria-live="polite">'+(L===C.n?'ננעלת ב'+R.n.replace(/^ה/,'')+'! כל חפץ מסתיר ספרה. לחצי על חפץ.':L?'לחצי על חפץ נעול.':'יש לך את כל הספרות. לחצי על הדלת!')+'</p>';
      P.m.scrollTop=0;
      P.m.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{ if(C.o[+b.dataset.o].q.length) quest(+b.dataset.o); });
      P.m.querySelector('.es-d').onclick=()=>{ if(left()){ const h=P.m.querySelector('.es-h'); h.textContent='הדלת נעולה. חסרות עוד ספרות.'; return; } out(); };
    }
    function quest(i){
      const o=S.cur.o[i], R=ROOMS[S.cur.r]||ROOMS[0], k=o.q[0]; if(!k) return room();
      P.m.scrollTop=0; const it=byKey.get(k);
      ask(P.m,it,'esc',{top:'<div class="es-t"><i>'+R.o[i][0]+'</i><span>'+R.o[i][1]+': עוד '+o.q.length+(o.q.length===1?' ופתוח':' שאלות')+'</span></div>',again:1},(ok,first,fb)=>{
        o.q.shift(); const M=S.cur.miss=S.cur.miss||[]; if(!first&&M.indexOf(k)<0) M.push(k); if(!ok) o.q.push(k); else { if(M.indexOf(k)<0) S.cur.first++; if(S.seen.indexOf(k)<0) S.seen.push(k); } ePut(p,x,S);
        const L=left(); P.n.textContent=L?'עוד '+L+' שאלות ליציאה':'הדלת מוכנה!';
        if(o.q.length) next(fb,'השאלה הבאה ←',()=>quest(i));
        else { fb.insertAdjacentHTML('beforeend','<div class="tp" style="font-weight:800">🔓 נפתח! הספרה היא '+o.c+'</div>'); next(fb,'חזרה לחדר ←',room); }
      });
    }
    function out(){
      const C=S.cur, d=P.m.querySelector('.es-d'); P.m.querySelector('.es-g').hidden=false; d.disabled=true; void d.offsetWidth; d.classList.add('open'); snd(true); boom();
      const h=P.m.querySelector('.es-h'); S.n++; S.cur=null; const rest=[...byKey.keys()].filter(k=>S.seen.indexOf(k)<0).length; if(!rest) S.seen=[]; ePut(p,x,S);
      hit('es',1); try{ tSess('esc',C.first,C.n); }catch(e){}
      P.n.textContent=''; h.innerHTML='<b style="font-size:1.4rem">🎉 יצאת מהחדר!</b><br>ענית נכון על כל '+C.n+' השאלות. '+C.first+' מהן בניסיון ראשון.<br>'+(rest?'יש עוד '+rest+' שאלות שעוד לא היו בחדר.':'עברת בחדרים על כל השאלות של הבחינה!');
      const a=document.createElement('button'); a.type='button'; a.className='go'; a.textContent='🔐 לחדר הבא'; a.onclick=()=>{ newRoom(p,x,S); hit('es'); room(); };
      const b=document.createElement('button'); b.type='button'; b.className='go sec'; b.textContent='סיימתי להיום'; b.onclick=P.close; h.after(a,b);
    }
    room();
  }

  /* ======================= 2. 📱 10 החלקות ======================= */
  const lines=t=>bare(t.ex).split(/\n+/).map(s=>s.trim()).filter(s=>s.length>14&&s.length<170&&!/:$/.test(s));
  const EMO=/^[^\u05D0-\u05EAA-Za-z0-9"״'(]+/;
  function openSw(p,x){
    const R=rate(p,x), Q=onlyQ(pool(p,x)), T=shuf(topics(p,x)).filter(z=>lines(z.t).length||z.t.tip).sort((a,b)=>R(a.id)-R(b.id)); if(!T.length||Q.length<5) return;
    const P=pane('sw25','📱 10 החלקות'), C=[]; hit('sw');
    for(let i=0;i<5;i++){ const t=T[i%T.length], L=shuf(lines(t.t)); const tip=(i%2===1&&t.t.tip)||!L.length; const used=C.filter(c=>c.it).map(c=>c.it.c.key);
      const it=shuf(Q.filter(z=>z._tk===t.id&&used.indexOf(z.c.key)<0))[0]||shuf(Q.filter(z=>used.indexOf(z.c.key)<0))[0];
      C.push({t:t.t.t,f:tip?bare(t.t.tip):L[0],tip}); C.push({it}); }
    P.m.innerHTML=C.map((c,i)=>{ if(c.it) return '<section class="sw-c" data-i="'+i+'"><div class="body"></div><div class="up">👆 החליקי למעלה</div></section>';
      const e=(c.f.match(EMO)||[''])[0].trim(), f=c.tip?c.f:c.f.slice((c.f.match(EMO)||[''])[0].length)||c.f;
      return '<section class="sw-c" data-i="'+i+'"><p class="tt">'+E(bare(c.t))+'</p><div class="big">'+E(c.tip?'🧠':e||'💡')+'</div><p class="f'+(f.length>90?' long':'')+'">'+E(f)+'</p><div class="up">👆 החליקי למעלה</div></section>'; }).join('')+
      '<section class="sw-c" data-i="10"><div class="big">👏</div><p class="f">זהו, 10!</p><p class="tt" id="swR" style="margin-top:10px"></p><button type="button" class="go">סיימתי</button></section>';
    let good=0,n=0,end=false; P.n.textContent='1 מתוך 10';
    C.forEach((c,i)=>{ if(c.it) ask(P.m.querySelector('[data-i="'+i+'"] .body'),c.it,'swp',{notip:1},(ok,first)=>{ n++; if(first) good++; }); });
    P.m.querySelector('[data-i="10"] .go').onclick=P.close;
    P.m.onscroll=()=>{ const i=Math.round(P.m.scrollTop/Math.max(1,P.m.clientHeight)); P.n.textContent=i>9?'':(i+1)+' מתוך 10';
      if(i>9){ $('swR').textContent=n?'ידעת '+good+' מתוך '+n+' בניסיון ראשון':'קראת 5 דברים חשובים'; if(!end){ end=true; hit('sw',1); try{ tSess('swp',good,n); }catch(e){} if(n===5&&good>3) boom(); } } };
  }

  /* ======================= 3. 🏠 הבית הזוכר ======================= */
  const SPOT=[['🚪','ליד הדלת',20,96],['🛋️','על הספה',52,96],['📺','ליד הטלוויזיה',84,96],['🍽️','על שולחן האוכל',122,96],['🛁','באמבטיה',122,46],['🪞','מול המראה',80,46],['🛏️','על המיטה',34,46]];
  const house=(k,all)=>'<svg class="hm-s" viewBox="0 0 150 122" role="img" aria-label="הבית"><path d="M8 28 75 4l67 24z" fill="#C6573F"/><rect x="12" y="28" width="126" height="84" fill="#FFF7E6"/><rect x="12" y="28" width="52" height="40" fill="#E6DDF7"/><rect x="64" y="28" width="74" height="40" fill="#D5F0F0"/><rect x="12" y="70" width="90" height="42" fill="#FDE9C9"/><rect x="102" y="70" width="36" height="42" fill="#E3F2D6"/><path d="M12 69h126M64 28v40M102 70v42" stroke="#8A7A63" stroke-width="2"/><rect x="4" y="112" width="142" height="6" rx="3" fill="#7FB069"/>'+
    SPOT.map((s,i)=>'<g opacity="'+(all||i===k?1:.38)+'">'+(i===k?'<circle cx="'+s[2]+'" cy="'+s[3]+'" r="15" fill="#FFD84D" stroke="#E8A400" stroke-width="1.5"/>':'')+'<text x="'+s[2]+'" y="'+(s[3]+6)+'" font-size="'+(i===k?19:15)+'" text-anchor="middle">'+s[0]+'</text></g>').join('')+'</svg>';
  function openHm(p,x){
    const R=rate(p,x), Q=onlyQ(pool(p,x)).filter(z=>bare(z.c.c).length<=60), byT={}; Q.forEach(z=>(byT[z._tk]=byT[z._tk]||[]).push(z));
    const ids=shuf(Object.keys(byT)).sort((a,b)=>R(a)-R(b)), F=[]; for(let r=0;F.length<7&&r<7;r++) ids.forEach(id=>{ if(F.length<7){ const L=byT[id]=r?byT[id]:shuf(byT[id]); if(L[r]) F.push(L[r]); } });
    if(F.length<5) return; const P=pane('hm25','🏠 הבית הזוכר'); hit('hm');
    let i=0, good=0;
    function put(){ const f=F[i], s=SPOT[i]; P.n.textContent=(i+1)+' מתוך '+F.length;
      P.m.innerHTML=house(i)+'<div class="hm-c"><p class="w">'+s[1]+', דמייני את זה:</p><p class="q">'+E(bare(f.c.q))+'</p><p class="a">'+E(bare(f.c.c))+'</p></div>'; P.m.scrollTop=0;
      next(P.m,i+1<F.length?'למקום הבא ←':'🚶‍♀️ עכשיו סיור מהראש',()=>{ i++; if(i<F.length) put(); else { i=0; walk(); } }); }
    function walk(){ const f=F[i], s=SPOT[i]; P.n.textContent='סיור: '+(i+1)+' מתוך '+F.length;
      P.m.innerHTML=house(i)+'<div class="hm-c"></div>'; P.m.scrollTop=0;
      ask(P.m.querySelector('.hm-c'),f,'hom',{top:'<p class="w">מה היה '+s[1]+'?</p>',notip:1},(ok,first,fb)=>{ if(first) good++; next(fb,i+1<F.length?'למקום הבא ←':'לסיום ←',()=>{ i++; i<F.length?walk():end(); }); }); }
    function end(){ hit('hm',1); try{ tSess('hom',good,F.length); }catch(e){} P.n.textContent=''; if(good>=F.length-1) boom();
      P.m.innerHTML=house(-1,1)+'<div class="hm-c" style="text-align:center"><p class="q">🏠 זכרת '+good+' מתוך '+F.length+'</p><p class="w" style="margin-top:8px">במבחן, תעברי בראש בין החדרים.</p></div>'; next(P.m,'סיימתי',P.close); }
    put();
  }

  /* הכפתורים במסך הבחינה: שניים ב"לתרגל", אחד ב"ללמוד" */
  function btns(){
    const all=$('upAll'), p=pid(), x=exam(), card=all&&all.closest('.tx-card'); let a=$('prc25'), b=$('hom25');
    if(!card||!p||!x){ if(a) a.remove(); if(b) b.remove(); return; }
    const k=p+x.id; if(a&&a.isConnected&&a.dataset.x===k&&b&&b.isConnected) return; if(a) a.remove(); if(b) b.remove();
    if(onlyQ(pool(p,x.id)).length<10) return;
    const mk=(id,L)=>{ const w=document.createElement('div'); w.id=id; w.dataset.x=k; w.innerHTML=L.map(z=>'<button type="button" class="mm-btn"><span class="mm-ic">'+z[0]+'</span><span><b>'+z[1]+'</b><small>'+z[2]+'</small></span></button>').join(''); L.forEach((z,i)=>w.children[i].onclick=()=>z[3](p,x.id)); return w; };
    a=mk('prc25',[['🔐','חדר בריחה','עונים על הכול ויוצאים',openEsc],['📱','10 החלקות','קצר, וזה נגמר',openSw]]);
    b=mk('hom25',[['🏠','הבית הזוכר','7 דברים ב-7 מקומות',openHm]]);
    card.after(a,b);
  }
  (window.TM_UPQ=window.TM_UPQ||[]).push(btns,selfMsg); setInterval(()=>{ btns(); selfMsg(); },900);

  /* ======================= 4. 👭 שולחן לימוד ======================= */
  const TB={}, MIN15=15*60000; let me=null;   /* me={w:אחות, till} */
  const live=(col,fn)=>(function sub(n){ const D=db(); if(!D){ if(n<120) setTimeout(()=>sub(n+1),1000); return; } try{ D.collection(col).onSnapshot(s=>{ const L=[]; try{ s.forEach(d=>L.push(d.data())); }catch(e){ return; } fn(L.filter(Boolean)); },()=>{}); }catch(e){} })(0);
  live('table',L=>{ L.forEach(o=>{ if(o.kind==='table'&&o.pid) TB[o.pid]=o; }); table(); });
  const here=p=>{ try{ const s=TM_APP.status(p); return s.st==='on'&&s.p&&s.p.lk===1; }catch(e){ return false; } };
  const mine=()=>window.TM_LOCK&&window.TM_LOCK===pid();
  function table(){
    const p=pid(), w=$('txTiles'); let el=$('tbl25'); const off=()=>{ if(el) el.remove(); };
    if(!p||!mine()) return off(); const now=Date.now();
    if(me&&now>=me.till){ const s=me.w; me=null; hit('tb',1); try{ TM_PLAYX.toast('👭 15 דקות יחד עם '+E(name(s))+'! 👏',4000); }catch(e){} }
    const j=KIDS.filter(s=>s!==p&&TB[s]&&TB[s].w===p&&TB[s].till>now)[0];
    if(j&&!me){ me={w:j,till:TB[j].till}; try{ TM_PLAYX.toast('👋 '+E(name(j))+' התיישבה ללמוד איתך',4000); }catch(e){} }
    if(!w) return; const s=me?me.w:KIDS.filter(z=>z!==p&&here(z))[0]; if(!s) return off();
    if(!el||el.parentNode!==w){ off(); el=document.createElement('button'); el.type='button'; el.id='tbl25'; el.className='k25'; w.prepend(el);
      el.onclick=()=>{ const z=el.dataset.s, q=pid(); if(me||!z||!q) return; me={w:z,till:Date.now()+MIN15}; hit('tb'); const D=db(); if(D) D.doc('table/'+q).set({kind:'table',pid:q,w:z,till:me.till}).catch(()=>{}); table(); }; }
    const h=face(s)+(me?'<span>את ו'+E(name(s))+' לומדות יחד 👭<small>כל אחת בחומר שלה. עוד '+Math.max(1,Math.ceil((me.till-now)/60000))+' דקות</small></span>':'<span>'+E(name(s))+' לומדת עכשיו<small>לשבת ללמוד איתה 15 דקות?</small></span>');
    el.dataset.s=s; if(el._h!==h){ el._h=h; el.innerHTML=h; }
  }
  setInterval(table,15000); try{ TM_APP.onPaint.push(table); }catch(e){}

  /* ======================= 5. 💌 עצה מאחות ======================= */
  const AD={}; live('advice',L=>{ for(const k in AD) delete AD[k]; L.forEach(o=>{ if(o.kind==='advice'&&o.pid&&o.txt) AD[o.pid]=o; }); advice(); });
  function soon(p){ let b=null,m=9; try{ (EXAMS[p]||[]).forEach(x=>{ if(isArch(x)) return; const n=daysLeft(x.id); if(n!=null&&n>=0&&n<=3&&n<m){ m=n; b=x; } }); }catch(e){} return b; }
  function advice(){
    const p=pid(), w=$('txTiles'); let a=$('adv25'), s=$('advS25'); if(!p||!w){ if(a) a.remove(); if(s) s.remove(); return; }
    if(!a||a.parentNode!==w){ if(a) a.remove(); a=document.createElement('button'); a.type='button'; a.id='adv25'; a.className='k25'; a.onclick=openAdv; w.appendChild(a); }
    const h='<span class="i">💌</span><span>עצה לאחיות<small>'+(AD[p]?'כתבת: '+E(AD[p].txt):'מה עוזר לך להתחיל ללמוד?')+'</small></span>'; if(a._h!==h){ a._h=h; a.innerHTML=h; }
    const L=KIDS.filter(k=>k!==p&&AD[k]), z=soon(p)&&L.length?AD[L[Math.floor(Date.now()/864e5)%L.length]]:null; if(!z){ if(s) s.remove(); return; }
    if(!s||s.parentNode!==w){ if(s) s.remove(); s=document.createElement('div'); s.id='advS25'; s.className='k25'; w.prepend(s); }
    const g=face(z.pid)+'<span>💌 עצה מ'+E(name(z.pid))+'<small>'+E(z.txt)+'</small></span>'; if(s._h!==g){ s._h=g; s.innerHTML=g; }
  }
  function openAdv(){
    const p=pid(); if(!p) return; const P=pane('ad25','💌 עצה לאחיות'), old=(AD[p]||{}).txt||'';
    P.m.innerHTML='<p class="q">מה עוזר לך להתחיל ללמוד, כשאין כוח?</p><textarea rows="3" maxlength="120" placeholder="למשל: אני מתחילה רק ב-5 דקות">'+E(old)+'</textarea><button type="button" class="go">לשלוח לאחיות</button><div class="fb" aria-live="polite">האחיות יראו את זה לפני הבחינות שלהן. גם אבא ואמא רואים.</div>';
    const ta=P.m.querySelector('textarea'), go=P.m.querySelector('.go'), fb=P.m.querySelector('.fb'), up=()=>{ go.disabled=ta.value.trim().length<4; }; ta.oninput=up; up();
    go.onclick=()=>{ const o={kind:'advice',pid:p,txt:ta.value.replace(/\s+/g,' ').trim().slice(0,120),at:Date.now()}, D=db(); if(!D){ fb.textContent='אין אינטרנט. נסי שוב עוד מעט.'; return; }
      go.disabled=true; D.doc('advice/'+p).set(o).then(()=>{ AD[p]=o; hit('ad',1); advice(); fb.innerHTML='<b>נשלח 💛</b> מי שנותנת עצה, גם לה קל יותר להתחיל.'; },()=>{ go.disabled=false; fb.textContent='לא נשלח. נסי שוב.'; }); };
  }
  function parAdv(){ const P=pane('ad25','💌 העצות של הבנות'); const L=KIDS.filter(k=>AD[k]);
    P.m.innerHTML=L.map(k=>'<div class="k25">'+face(k)+'<span style="flex:1">'+E(name(k))+'<small>'+E(AD[k].txt)+'</small></span><button type="button" class="x" data-d="'+k+'" aria-label="למחוק את העצה של '+E(name(k))+'" style="width:44px;height:44px;border-radius:12px;border:2px solid var(--line,#E1D6BF);background:var(--surface,#fff)">🗑️</button></div>').join('')||'<p>עוד אין עצות.</p>';
    P.m.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{ const k=b.dataset.d, D=db(); if(!D) return; D.doc('advice/'+k).set({kind:'advice',pid:k,txt:'',at:Date.now()}).then(()=>{ delete AD[k]; parAdv(); },()=>{}); }); }
  if(typeof window.showDash==='function'){ const _d=window.showDash; window.showDash=function(){ const r=_d.apply(this,arguments);
    const add=()=>{ const t=document.querySelector('#parentBox .dash-top'); if(!t||$('dAdv')||!Object.keys(AD).length) return; const b=document.createElement('button'); b.type='button'; b.id='dAdv'; b.textContent='💌 העצות של הבנות'; b.onclick=parAdv; t.appendChild(b); };
    add(); const bx=$('parentBox'); if(bx){ const mo=new MutationObserver(add); mo.observe(bx,{childList:true}); setTimeout(()=>mo.disconnect(),20000); } return r; }; }

  /* ======================= 6. ⏳ הודעה לעצמי ======================= */
  const FC={}; let fT={};   /* מה שכתבה אחרי בחינות קודמות: ילדה → {בחינה:{m,s,t}} */
  function selfMsg(){
    const all=$('upAll'), p=pid(), x=exam(); let el=$('msg25'); const host=all&&all.closest('.tx-card');
    if(!host||!p||!x){ if(el) el.remove(); return; }
    if(!FC[p]&&db()&&!fT[p]){ fT[p]=1; db().doc('feel/'+p).get().then(s=>{ FC[p]=(s&&s.exists&&s.data().ex)||{}; },()=>{ FC[p]={}; }); }
    let L={}; try{ L=TM_FEEL.all()[p]||{}; }catch(e){} L=Object.assign({},FC[p]||{},L);
    const z=Object.keys(L).filter(k=>k!==x.id&&L[k]&&L[k].m&&L[k].s===x.subj).map(k=>L[k]).sort((a,b)=>b.t-a.t)[0];
    if(!z){ if(el) el.remove(); return; }
    if(!el||el.parentNode!==host){ if(el) el.remove(); el=document.createElement('p'); el.id='msg25'; host.appendChild(el); }
    const h='<b>⏳ כתבת לעצמך אחרי המבחן הקודם. עזר לי:</b> '+E(z.m); if(el._h!==h){ el._h=h; el.innerHTML=h; }
  }

  /* ======================= 7. 📼 השנה שלי ======================= */
  const Y=2026, Y0=new Date(2026,11,31).getTime(), Y1=new Date(2027,0,8).getTime();
  function year(p){
    let L=[]; try{ L=TM_SMART.allLog?TM_SMART.allLog(p):[]; }catch(e){} L=L.filter(e=>e&&e.t&&new Date(e.t).getFullYear()===Y&&e.g!=='song'&&e.g!=='explain');
    const days=new Set(), S={}, K=new Map();
    L.forEach(e=>{ days.add(dayKey(e.t)); let x=null; try{ const id=e.ex||examOf(p,e); x=(EXAMS[p]||[]).find(z=>z.id===id); }catch(z){}
      if(x&&SUBJ[x.subj]){ const s=S[x.subj]=S[x.subj]||{n:0,f:0,ok:0}; s.n++; if(e.f){ s.f++; if(e.ok) s.ok++; } }
      const k=e.rid||e.id; if(!k||e.ps||e.cm||!e.c) return; const c=K.get(k)||{bad:0}; if(!e.ok) c.bad=1; c.last=e; K.set(k,c); });
    const A=Object.keys(S).map(k=>Object.assign({k,nm:SUBJ[k].n,i:SUBJ[k].i},S[k])), most=A.filter(a=>a.n>=20).sort((a,b)=>b.n-a.n)[0];
    const best=A.filter(a=>a.f>=20&&(!most||a.k!==most.k||A.length===1)).sort((a,b)=>b.ok/b.f-a.ok/a.f)[0];
    const won=[...K.values()].filter(c=>c.bad&&c.last.ok), smp=shuf(won.map(c=>{ try{ return TM_UP.src(c.last.rid); }catch(e){ return null; } }).filter(q=>q&&!q.keep&&bare(q.q).length<90&&bare(q.c).length<60))[0];
    return {n:L.length,d:days.size,most,best,won:won.length,smp};
  }
  function openYr(p){
    const D=year(p), P=pane('yr25o','📼 השנה שלי'), C=[]; hit('yr');
    if(D.n) C.push('<div class="e">✏️</div><div class="k">'+D.n.toLocaleString('he-IL')+'</div><div class="l">שאלות פתרת ב-'+Y+'</div><div class="s">'+(D.d===1?'ביום אחד':'ב-'+D.d+' ימים שונים')+', מאז שהאפליקציה נולדה באוקטובר.</div>');
    if(D.most) C.push('<div class="e">'+E(D.most.i)+'</div><div class="l">המקצוע שהכי הרבה תרגלת:</div><div class="k" style="font-size:3rem">'+E(D.most.nm)+'</div><div class="s">'+D.most.n+' שאלות</div>');
    if(D.best) C.push('<div class="e">💪</div><div class="l">ופה הצלחת הכי הרבה מהניסיון הראשון:</div><div class="k" style="font-size:3rem">'+E(D.best.nm)+'</div>');
    if(D.won) C.push('<div class="e">🔓</div><div class="k">'+D.won+'</div><div class="l">'+(D.won===1?'דבר שטעית בו':'דברים שטעית בהם')+', והיום את יודעת</div>'+(D.smp?'<div class="s">למשל: '+E(bare(D.smp.q))+'<br><b>'+E(bare(D.smp.c))+'</b></div>':''));
    C.push(face(p)+'<div class="l">'+(D.n?E(name(p))+', כל זה את עשית.':E(name(p))+', השנה שלך רק מתחילה.')+'</div><div class="s">נתראה ב-'+(Y+1)+' ✨</div>');
    let i=0; P.m.outerHTML='<div class="yr-c"></div><div class="yr-f"><button type="button" class="go"></button></div>';
    const c=P.o.querySelector('.yr-c'), b=P.o.querySelector('.go');
    const show=()=>{ c.innerHTML=C[i]; P.n.textContent=C.length>1?(i+1)+' מתוך '+C.length:''; b.textContent=i+1<C.length?'הבא ←':'סגירה'; if(i===C.length-1&&D.n){ boom(); hit('yr',1); } };
    b.onclick=()=>{ if(++i<C.length) show(); else P.close(); }; show();
  }
  function yrCard(){
    const p=pid(), w=$('txTiles'), now=Date.now(); let el=$('yr25'); const par=!window.TM_LOCK;
    if(!p||!w||now>=Y1||(now<Y0&&!par)){ if(el) el.remove(); return; }
    if(!el||el.parentNode!==w){ if(el) el.remove(); el=document.createElement('button'); el.type='button'; el.id='yr25'; el.className='k25'; el.onclick=()=>openYr(pid()); w.prepend(el); }
    const h='<span class="i">📼</span><span>השנה שלי<small>'+(now<Y0?'הצצה להורים. אצל הבנות: ב-31.12':'מה הספקת ב-'+Y+'?')+'</small></span>'; if(el._h!==h){ el._h=h; el.innerHTML=h; }
  }
  (window.TM_HUBQ=window.TM_HUBQ||[]).push([74,advice],[75,yrCard],[76,table]);
  window.TM_25B={openEsc,openSw,openHm,openAdv,openYr,year,eGet,table};
})();
