/* ================================================================
   teach-me — 25.12.2026: 📜 היסטוריה (אושר 17.11 + 20.11, ההורה ביקש 25.12: "תשלים").
   1. ⏳ ציר הזמן: 6 אירועים, לוחצים מהמוקדם למאוחר. השנה מתגלה רק אחרי שהאירוע במקום.
      החומר: mat.tl=[{n:1543,e:'האירוע',i:'📖',w:'משפט אחד'}] (n שלילי = לפנה״ס, y = כיתוב אחר לשנה). 6+ שנים שונות.
   2. ✍️ "ככה כותבים במבחן": תשובה מלאה אחרי כל תשובה, מ-q.full בחומר (moreHtml ב-index.html).
   שניהם מופיעים לבד רק כשהם כתובים בחומר. check-syntax.mjs חוסם בחינה בהיסטוריה בלי tl ובלי full.
   לא נכנס למוכנות. נספר ב-TM_USE ('tl').
   ================================================================ */
(function(){
  const $=id=>document.getElementById(id);
  const E=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const shuf=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const snd=ok=>{ try{ ok?playCorrectSound():playWrongSound(); }catch(e){} };
  const hit=d=>{ try{ window.TM_USE&&TM_USE.hit('tl',d); }catch(e){} };
  const pid=()=>{ try{ return PROFILE&&PROFILE.id!=='dad'?PROFILE.id:null; }catch(e){ return null; } };
  const exam=()=>{ try{ return CUR_EXAM||null; }catch(e){ return null; } };
  const N=6;

  /* החומר של זיו מנובמבר נשמר בענן בלי tl — האירועים מתוך אותו חומר */
  const OLD={'ziv-hist1':[
    {n:1543,i:'📖',e:'יוצא לאור הספר של קופרניקוס',w:'״מחזור המעגלים השמימיים״: השמש במרכז.'},
    {n:1616,i:'⛪',e:'הכנסייה הקתולית יוצאת נגד הרעיון של קופרניקוס',w:'73 שנים אחרי שהספר יצא לאור.'},
    {n:1632,i:'📘',e:'גלילאו מפרסם את ״הדיאלוג״',w:'הספר שבגללו הסתבך עם הכנסייה.'},
    {n:1633,i:'🏠',e:'גלילאו נידון למאסר בית',w:'שנה אחת אחרי ״הדיאלוג״.'},
    {n:1642,i:'🍎',e:'ניוטון נולד',w:'9 שנים אחרי שגלילאו נידון למאסר בית.'},
    {n:1665,i:'🦠',e:'המגפה בתקופה של ניוטון',w:'ניוטון היה אז בן 22 בערך.'},
    {n:1727,i:'🕯️',e:'ניוטון מת',w:'הוא חי 1642–1727.'},
    {n:1992,i:'⚖️',e:'הכנסייה מזכה את גלילאו',w:'יותר מ-350 שנה אחרי המשפט.'},
    {n:2010,i:'⚱️',e:'קופרניקוס נקבר מחדש',w:'יותר מ-450 שנה אחרי הספר שלו.'}
  ]};
  function events(p,x){
    const L=[]; try{ (TM_UP.ready(p,x)||[]).forEach(r=>{ const T=(r.mat&&r.mat.tl)||OLD[r.id]||[]; T.forEach(o=>{ if(o&&o.e&&isFinite(o.n)&&!L.some(z=>z.n===+o.n)) L.push(Object.assign({},o,{n:+o.n})); }); }); }catch(e){}
    return L.length>=N?L:[];
  }
  const year=o=>o.y||(o.n<0?Math.abs(o.n)+' לפנה״ס':String(o.n));

  const st=document.createElement('style'); st.textContent=
    '#tl25 .tl-l{list-style:none;margin:0;padding:0;position:relative}#tl25 .tl-l li{display:flex;gap:10px;align-items:flex-start;padding:7px 0;line-height:1.35;border-inline-start:4px solid var(--acc,#1F55B8);padding-inline-start:12px}'+
    '#tl25 .tl-l b{flex:none;min-width:4.6em;color:var(--acc-fg,#1F55B8);font-size:1.05rem}#tl25 .tl-l small{display:block;color:var(--muted,#6B6152);font-size:.95rem}#tl25 .tl-l li.new{background:var(--acc-soft,#E0EAFB);border-radius:0 0 0 0}'+
    '#tl25 .tl-q{font-weight:800;font-size:1.15rem;margin:4px 0 6px}#tl25 .op.no{animation:none}#tl25 .fb{min-height:1.5em;margin:8px 0 0;font-weight:700}';
  document.head.appendChild(st);

  function open(p,x){
    const all=events(p,x); if(!all.length) return;
    let o=$('tl25'); if(!o){ o=document.createElement('div'); o.id='tl25'; o.className='b25'; o.setAttribute('role','dialog'); o.setAttribute('aria-label','ציר הזמן'); document.body.appendChild(o); }
    o.innerHTML='<div class="b25-b"><button type="button" class="x" aria-label="סגירה">✕</button><span>⏳ ציר הזמן</span><span class="n"></span></div><div class="b25-m"></div>';
    const m=o.querySelector('.b25-m'), n=o.querySelector('.n'), close=()=>{ o.classList.remove('show'); o.innerHTML=''; };
    o.querySelector('.x').onclick=close; o.classList.add('show');
    let prev=[];
    const row=(e,nw,w)=>'<li'+(nw?' class="new"':'')+'><b>'+E(year(e))+'</b><span>'+(e.i?E(e.i)+' ':'')+E(e.e)+(w&&e.w?'<small>'+E(e.w)+'</small>':'')+'</span></li>';
    function start(){
      hit(); const fresh=shuf(all.filter(e=>prev.indexOf(e)<0)), S=fresh.concat(shuf(prev)).slice(0,N); prev=S;
      const ord=S.slice().sort((a,b)=>a.n-b.n), cards=shuf(S); let i=0, bad=0, first=0;
      function draw(msg){
        n.textContent=(i+1)+' מתוך '+N;
        m.innerHTML='<ol class="tl-l">'+ord.slice(0,i).map((e,k)=>row(e,k===i-1)).join('')+'</ol><p class="tl-q">'+(i?'מה קרה אחר כך?':'מה קרה ראשון?')+'</p>'+
          cards.filter(e=>ord.indexOf(e)>=i).map(e=>'<button type="button" class="op" data-n="'+e.n+'">'+(e.i?E(e.i)+' ':'')+E(e.e)+'</button>').join('')+'<div class="fb" aria-live="polite">'+(msg||'')+'</div>';
        m.querySelectorAll('.op').forEach(b=>b.onclick=()=>{
          const ok=+b.dataset.n===ord[i].n; snd(ok);
          if(!ok){ bad++; b.classList.add('no'); b.disabled=true; m.querySelector('.fb').textContent=bad===1?'כמעט! משהו אחר קרה לפני זה.':'רמז: זה קרה בשנת '+year(ord[i])+'.'; return; }
          if(!bad) first++; bad=0; i++; i<N?draw():end();
        });
      }
      function end(){
        hit(1); try{ tSess('tl',first,N); }catch(e){} n.textContent='';
        if(first>=N-1) try{ TM_PLAYX.confetti(); }catch(e){}
        m.innerHTML='<p class="tl-q">'+(first===N?'🏆 הכול בניסיון ראשון!':'👏 סידרת את הכול! '+first+' מתוך '+N+' בניסיון ראשון')+'</p><ol class="tl-l">'+ord.map(e=>row(e,0,1)).join('')+'</ol>'+
          '<button type="button" class="go" data-a>עוד סבב</button><button type="button" class="go sec" data-z>סיימתי</button>';
        m.scrollTop=0; m.querySelector('[data-a]').onclick=start; m.querySelector('[data-z]').onclick=close;
      }
      draw();
    }
    start();
  }

  function btn(){
    const up=$('upAll'), card=up&&up.closest('.tx-card'), p=pid(), x=exam(); let b=$('tlBtn');
    if(!card||!p||!x){ if(b) b.remove(); return; }
    const k=p+x.id; if(b&&b.isConnected&&b.dataset.tl===k) return; if(b) b.remove();
    if(!events(p,x.id).length) return;
    b=document.createElement('button'); b.type='button'; b.id='tlBtn'; b.className='mm-btn'; b.dataset.tl=k;
    b.innerHTML='<span class="mm-ic">⏳</span><span><b>ציר הזמן</b><small>מסדרים מהמוקדם למאוחר</small></span>';
    b.onclick=()=>open(p,x.id); card.after(b);
  }
  (window.TM_UPQ=window.TM_UPQ||[]).push(btn); setInterval(btn,900);
  window.TM_TL={open,events};
})();
