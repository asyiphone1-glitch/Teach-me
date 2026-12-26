/* ================================================================
   teach-me — ישיבת צוות 26.12.2026 (אושר ע״י ההורה)
   1. 🧹 "ללמוד" עם 3 כלים: שיעור קצר, מפת זיכרון, חוברת (ורשימת הנושאים). כל השאר מאחורי "עוד". רק בבחינות מהצ׳אט.
      כלי חדש ב"ללמוד" נכנס לבד ל"עוד". CORE = מה שנשאר בחוץ.
   2. 🗺️ המפה שואלת: במקום "להסתיר ולגלות". כל כרטיס שואל שאלה אחת מהנושא, ונפתח אחרי התשובה. רק בחירה, בלי הקלדה.
   (🗂️ מה ההבדל? — vsQ/markVs ב-index.html · 🎯 היעד — tm-prize.js · 🪜 דוגמה שנעלמת — hivur.html)
   ================================================================ */
(function(){
  const $=id=>document.getElementById(id);
  const E=t=>String(t==null?'':t).replace(/\*\*/g,'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const st=document.createElement('style'); st.textContent=
    '.sd-host[data-sdt="learn"]:not(.ln-all) [data-ln="1"]{display:none!important;}'+
    '.sd-host[data-sdt="learn"].ln-all [data-ln="0"]{display:none!important;}'+
    '#lnMore .mm-ic{transition:transform .2s;}.ln-all #lnMore .mm-ic{transform:rotate(180deg);}'+
    '.um-qb{margin:4px 0 0;}.um-qb p{margin:0 0 8px;font-weight:700;color:#1F2430;line-height:1.4;}'+
    '.um-qb button{display:block;width:100%;box-sizing:border-box;min-height:46px;margin:6px 0 0;padding:6px 12px;border:2px solid #E1D6BF;border-radius:12px;background:#fff;color:#1F2430;font:600 1rem/1.35 Heebo,sans-serif;text-align:start;}'+
    '.um-qb button.no{background:#FBE3DC;border-color:#D9775A;color:#5a1e10;}'+
    '.um-res{margin:0 0 6px;font-weight:800;color:#1F2430;}'+
    '#umSum{text-align:center;font-weight:800;color:#1F2430;background:#FFF3C4;border-radius:14px;padding:12px;margin:0 0 12px;}';
  document.head.appendChild(st);

  /* ---------- 1. 🧹 3 כלים ב"ללמוד" ---------- */
  const isCore=b=>!!(b.matches('[data-upmm],[data-mm],[data-upsk]')||/^\s*🎬?\s*שיעור קצר/.test(b.textContent||''));
  function learn(){
    const all=$('upAll'), card=all&&all.closest('.tx-card'), host=card&&card.parentElement; let m=$('lnMore');
    if(!host){ if(m) m.remove(); return; }
    const B=[...host.querySelectorAll('.mm-btn,.sk-btn')].filter(b=>b.id!=='lnMoreB'&&(b.closest('[data-sd]')||b).dataset.sd==='learn'&&!b.closest('.up-tp'));
    const core=B.filter(isCore), ex=B.filter(b=>!isCore(b));
    /* פחות משניים נוספים, או שאין כלי ראשי — אין מה לקפל */
    const on=core.length>0&&ex.length>1;
    B.forEach(b=>{ const v=on&&!isCore(b)?'1':null; if((b.dataset.ln||null)!==v){ if(v) b.dataset.ln=v; else delete b.dataset.ln; } });
    if(!on){ if(m) m.remove(); return; }
    if(m&&m.parentElement!==host){ m.remove(); m=null; }
    if(!m){ m=document.createElement('div'); m.id='lnMore'; m.dataset.sd='learn'; m.style.margin='0 0 12px';
      m.innerHTML='<button type="button" class="mm-btn" id="lnMoreB" aria-expanded="false"><span class="mm-ic">🔽</span><span><b>עוד</b><small>עוד דרכים ללמוד</small></span></button>';
      m.firstChild.onclick=()=>{ const o=host.classList.toggle('ln-all'); m.firstChild.setAttribute('aria-expanded',o?'true':'false'); m.querySelector('b').textContent=o?'פחות':'עוד'; };
      host.classList.remove('ln-all'); host.appendChild(m); }
    else if(host.lastElementChild!==m) host.appendChild(m);
  }
  /* נקרא מ-tm-side.js מיד אחרי החלוקה לטאבים, באותו פריים — בלי הבהוב */

  /* ---------- 2. 🗺️ המפה שואלת ---------- */
  const shuf=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const hit=d=>{ try{ window.TM_USE&&TM_USE.hit('mq',d); }catch(e){} };
  try{ if(typeof GAME_NAMES==='object') GAME_NAMES.mapq='מפת זיכרון — שאלות'; }catch(e){}
  function quiz(o,D,exId){
    const H=$('umH'), cards=[...o.querySelectorAll('.um-c')];
    const clean=()=>{ o.classList.remove('hid'); cards.forEach(c=>{ c.classList.remove('um-q'); c.querySelectorAll('.um-qb,.um-res').forEach(x=>x.remove()); }); const s=$('umSum'); if(s) s.remove(); H.textContent='❓ לבחון אותי'; H.setAttribute('aria-pressed','false'); };
    if(o.classList.contains('hid')){ clean(); return; }
    let pool=[]; try{ pool=TM_UP.pool(D.pid,exId,null)||[]; }catch(e){}
    clean(); o.classList.add('hid'); H.textContent='👀 להראות הכול'; H.setAttribute('aria-pressed','true');
    const by={}; pool.forEach(it=>{ if(/:q\d+$/.test(it.c.key)&&it.opts&&it.opts.length>2) (by[it.c.tp]=by[it.c.tp]||[]).push(it); });
    let left=0, good=0, n=0;
    const done=()=>{ if(--left) return; hit(1); const s=document.createElement('div'); s.id='umSum'; s.textContent=good+' מתוך '+n+' בניסיון ראשון '+(good>=n*.8?'🏆':'💪'); o.querySelector('.um-grid').before(s); H.textContent='🔄 עוד פעם'; o.classList.remove('hid'); try{ s.scrollIntoView({block:'center',behavior:'smooth'}); }catch(e){} };
    cards.forEach((c,i)=>{
      const t=D.T[i]&&D.T[i].t, k=Object.keys(by).find(x=>x===t||x.endsWith('📸 '+t)), L=k?by[k]:null; if(!L||!L.length) return;
      const it=shuf(L)[0], O=it.opts.slice(), b=document.createElement('div'); let bad=0, dn=false; left++; n++;
      b.className='um-qb'; b.innerHTML='<p>'+E(it.c.q)+'</p>'+O.map((x,j)=>'<button type="button" dir="auto" data-j="'+j+'">'+E(x)+'</button>').join('');
      c.classList.add('um-q'); c.appendChild(b);
      const open=(msg)=>{ dn=true; b.remove(); c.classList.remove('um-q'); const r=document.createElement('div'); r.className='um-res'; r.innerHTML=msg+' <bdi>'+E(it.c.c)+'</bdi>'; c.querySelector('h3').after(r); done(); };
      b.querySelectorAll('button').forEach(z=>z.onclick=ev=>{ ev.stopPropagation(); if(dn||z.disabled) return;
        const v=O[+z.dataset.j], ok=v===it.c.c; try{ ok?playCorrectSound():playWrongSound(); }catch(e){}
        if(!bad){ try{ tRec('mapq',{q:it.c.q,tp:it.c.tp},ok,v,it.c.c,{rid:it.c.key,ex:exId}); }catch(e){} if(ok) good++; try{ tStart(); }catch(e){} }
        z.disabled=true;
        if(ok){ open(bad?'✅ עכשיו כן:':'✅ נכון!'); return; }
        z.classList.add('no'); if(++bad>1) open('🔁 התשובה:'); });
    });
    if(!left){ clean(); return; }
    hit();
    try{ tStart(); }catch(e){}
    o.scrollTop=0;
  }
  window.TM_2612={quiz,learn};
})();
