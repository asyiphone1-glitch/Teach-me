/* ================================================================
   teach-me — 24.12.2026 (אושר ע״י ההורה: "תשלים הכול"). השלמת מה שאושר ולא נבנה, ומה שכתוב בהוראות הפרויקט.
   1. 🎬 שיעור קצר: לכל נושא בבחינה מהצ׳אט. שורה אחרי שורה עם קול, ועצירות לשאלה. טעות = "לחזור להסבר" בשורה המתאימה.
   2. 🎥 סרטון NotebookLM: הוראות + קובץ חומר לשיתוף, והקישור לסרטון המוכן נשמר ב-nlm/<בחינה>.
   3. 📘 חוברת לפי התקן (סעיף 8): מפת מבחן, תוכנית חזרות, עמודי קורנל, דף נתונים, מבחן ניסיון ותשובות. window.TM_BOOK8.
   4. 🔔 פס "להפעיל את הסיכום השבועי" · ✖️ לוח הכפל של אביב · 📋 המלצות לאישור (recs.json) — הכול באזור ההורים.
   ================================================================ */
(function(){
  const $=id=>document.getElementById(id);
  const E=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const B=t=>E(t).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
  const bare=t=>String(t==null?'':t).replace(/\*\*/g,'');
  const shuf=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const prof=()=>{ try{ return PROFILE||null; }catch(e){ return null; } };
  const exam=()=>{ try{ return CUR_EXAM||null; }catch(e){ return null; } };
  const db=()=>{ try{ return (typeof DB!=='undefined'&&DB&&CLOUD.state==='on')?DB:null; }catch(e){ return null; } };
  const snd=ok=>{ try{ ok?playCorrectSound():playWrongSound(); }catch(e){} };
  const recsOf=(p,x)=>{ try{ return TM_UP.ready(p,x)||[]; }catch(e){ return []; } };
  const topics=(p,x)=>{ const T=[]; recsOf(p,x).forEach(r=>((r.mat&&r.mat.topics)||[]).forEach(t=>T.push(t))); return T; };
  const linesOf=t=>bare(t.ex).split(/\n+/).map(s=>s.trim()).filter(s=>s.length>1);
  const EMO=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]/gu;

  const st=document.createElement('style'); st.textContent=
    '.v24{position:fixed;inset:0;z-index:2147480000;background:var(--paper,#FBF7F0);color:var(--ink,#1b2330);display:none;flex-direction:column;direction:rtl;font-family:Heebo,sans-serif;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}.v24.show{display:flex}'+
    '.v24-b{display:flex;align-items:center;gap:10px;padding:10px 14px;font-weight:800;font-size:1.08rem;border-bottom:1px solid var(--line,#E1D6BF)}.v24-b button{width:44px;height:44px;border-radius:12px;border:2px solid var(--line,#E1D6BF);background:var(--surface,#fff);color:inherit;font-size:1.1rem;flex:none}'+
    '.v24-m{flex:1;overflow-y:auto;padding:14px;max-width:640px;width:100%;margin:0 auto;box-sizing:border-box}.v24-f{padding:10px 14px;display:flex;gap:10px;max-width:640px;width:100%;margin:0 auto;box-sizing:border-box}'+
    '.v24 .go{flex:1;min-height:52px;border:0;border-radius:14px;background:var(--acc-fg,#1F55B8);color:#fff;font:800 1.08rem Heebo,sans-serif;padding:10px 14px}.v24 .sec{flex:1;min-height:52px;border:2px solid var(--line,#E1D6BF);border-radius:14px;background:var(--surface,#fff);color:inherit;font:700 1.02rem Heebo,sans-serif;padding:10px 14px}'+
    '.v24-c{background:var(--surface,#fff);border:2px solid var(--line,#E1D6BF);border-radius:16px;padding:14px;margin:0 0 10px;line-height:1.55;font-size:1.1rem}.v24-c small,.v24 .mut{color:var(--muted,#6B6152);font-size:.95rem}'+
    '.ls-t{display:flex;align-items:center;gap:12px;width:100%;text-align:right;font:700 1.05rem Heebo,sans-serif;color:inherit}.ls-t i{font-style:normal;font-size:1.6rem}'+
    '.ls-r{display:flex;gap:12px;align-items:flex-start;transition:opacity .25s,border-color .25s;opacity:.62}.ls-r.now{opacity:1;border-color:var(--acc-fg,#1F55B8);box-shadow:0 4px 16px rgba(31,85,184,.14)}.ls-r .i{font-size:1.9rem;line-height:1.2;flex:none;min-width:1.3em;text-align:center}.ls-r.tip{background:#FFF3C4;color:#3b2f00;border-color:#E8B400}'+
    '.v24 .op{display:block;width:100%;min-height:50px;margin:8px 0 0;border:2px solid var(--line,#E1D6BF);border-radius:12px;background:var(--surface,#fff);color:inherit;font:600 1.05rem Heebo,sans-serif;padding:8px 12px;text-align:right}.v24 .op.ok{background:#DDF3E4;border-color:#2F9E5B;color:#12402a}.v24 .op.no{background:#FBE3DC;border-color:#D9775A;color:#5a1e10}'+
    '.v24 input,.v24 textarea{width:100%;box-sizing:border-box;border:2px solid var(--line,#E1D6BF);border-radius:12px;padding:12px;font:400 1rem Heebo,sans-serif;background:var(--surface,#fff);color:inherit;margin:8px 0}'+
    '.d24{background:var(--surface,#fff);color:var(--ink,#1b2330);border:1.5px solid var(--line,#E1D6BF);border-radius:12px;padding:10px 12px;margin:10px 0;direction:rtl;font-size:.95rem;line-height:1.55}.d24 b.g{color:#1F7A45}'+
    '#dWkBan{display:block;width:100%;min-height:52px;text-align:right;background:#FFF3C4;color:#3b2f00;border:2px solid #E8B400;border-radius:12px;padding:10px 12px;margin:0 0 10px;font:700 1rem Heebo,sans-serif}';
  document.head.appendChild(st);
  function pane(id,title,onClose){
    let o=$(id); if(!o){ o=document.createElement('div'); o.id=id; o.className='v24'; o.setAttribute('role','dialog'); document.body.appendChild(o); }
    o.setAttribute('aria-label',bare(title));
    o.innerHTML='<div class="v24-b"><button type="button" class="x" aria-label="סגירה">✕</button><span>'+E(title)+'</span></div><div class="v24-m"></div><div class="v24-f"></div>';
    const close=()=>{ o.classList.remove('show'); o.innerHTML=''; if(onClose) onClose(); };
    o.querySelector('.x').onclick=close; o.classList.add('show');
    return {o,m:o.querySelector('.v24-m'),f:o.querySelector('.v24-f'),close};
  }

  /* ======================= 1. 🎬 שיעור קצר ======================= */
  const L={on:false,tok:0};
  const voice=re=>{ try{ return speechSynthesis.getVoices().find(v=>re.test(v.lang))||null; }catch(e){ return null; } };
  function say(text,done){   /* עברית בקול של הילה, קטעים באנגלית בקול האנגלי של הטלפון */
    const tok=L.tok, seg=[]; const t=bare(text).replace(EMO,' ').replace(/[•]/g,' ').replace(/[✓✗]/g,', ').replace(/_{2,}/g,' ');
    t.split(/([A-Za-z][A-Za-z'’\- ,]*[A-Za-z]|[A-Za-z])/).forEach((s,i)=>{ if(/[\u05D0-\u05EA\dA-Za-z]/.test(s)) seg.push({en:i%2===1,s:s.trim()}); });
    let i=0; (function next(){
      if(tok!==L.tok) return; const g=seg[i++]; if(!g) return done();
      let d=false, w=0; const go=()=>{ if(d) return; d=true; clearTimeout(w); next(); };
      try{ const u=new SpeechSynthesisUtterance(g.s); u.lang=g.en?'en-US':'he-IL'; const v=voice(g.en?/^en/i:/^(he|iw)/i); if(v) u.voice=v; if(!g.en) u.tmWho='f'; u.rate=g.en?.85:.95; u.onend=go; u.onerror=go;
        w=setTimeout(()=>{ if(!d){ try{ speechSynthesis.cancel(); }catch(e){} go(); } },7000+g.s.length*150); speechSynthesis.speak(u);
      }catch(e){ setTimeout(go,600); }
    })();
  }
  const hush=()=>{ L.on=false; L.tok++; try{ speechSynthesis.cancel(); }catch(e){} };
  const words=s=>(bare(s).match(/[\u05D0-\u05EAA-Za-z0-9]{2,}/g)||[]).map(w=>w.toLowerCase());
  /* השורה בהסבר שהכי קרובה לשאלה — לשם חוזרים אחרי טעות */
  function lineFor(R,q){ const A=new Set(words(q.o[q.a])), Q=new Set(words(q.q)); let b=0,bs=-1; R.forEach((r,i)=>{ if(r.tip) return; let s=0; words(r.t).forEach(w=>{ if(A.has(w)) s+=3; if(Q.has(w)) s+=1; }); if(s>bs){ bs=s; b=i; } }); return b; }
  function icon(t){ try{ const x=exam(), l=x&&TM_ICON.list(x.id), c=l&&TM_ICON.iconFor(t,l); return c&&c.ic||''; }catch(e){ return ''; } }
  function openLesson(p,x){
    const T=topics(p,x); if(!T.length) return; const P=pane('ls24','🎬 שיעור קצר',hush);
    const seen=k=>{ try{ return JSON.parse(localStorage.getItem('tm_ls24_'+p+'_'+x)||'[]').indexOf(k)>=0; }catch(e){ return false; } };
    const mark=k=>{ try{ const K='tm_ls24_'+p+'_'+x, a=JSON.parse(localStorage.getItem(K)||'[]'); if(a.indexOf(k)<0){ a.push(k); localStorage.setItem(K,JSON.stringify(a)); } }catch(e){} };
    function list(){
      hush(); P.f.innerHTML='';
      P.m.innerHTML='<p class="mut" style="margin:0 0 10px">על מה השיעור?</p>'+T.map((t,i)=>'<button type="button" class="v24-c ls-t" data-i="'+i+'"><i>'+(seen(t.t)?'✅':icon(t.t)||'▶️')+'</i><span>'+E(bare(t.t))+'</span></button>').join('');
      P.m.scrollTop=0; P.m.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>play(+b.dataset.i));
    }
    function play(ti){
      const t=T[ti], R=linesOf(t).map(s=>({t:s})); if(t.tip) R.push({t:t.tip,tip:1});
      const qs=shuf((t.q||[]).filter(q=>q&&q.o&&q.o.length>2&&q.o[q.a]!=null)).map(q=>({q,at:lineFor(R,q)}));
      /* עצירה באמצע (רק על מה שכבר הוסבר) ועצירה בסוף */
      let half=R.length>=7?Math.ceil(R.length/2)-1:-1; while(half>0&&/:$/.test(R[half].t)&&half<R.length-2) half++; const mid=half>0?qs.find(z=>z.at<=half):null, last=qs.find(z=>z!==mid);
      const stops={}; if(mid) stops[half]=mid; if(last) stops[R.length-1]=last;
      let i=0, asked={};
      P.m.innerHTML='<h2 style="margin:0 0 10px;font-size:1.3rem">'+E(bare(t.t))+'</h2><div id="lsL"></div>'; P.m.scrollTop=0;
      P.f.innerHTML='<button type="button" class="go" id="lsGo">⏸ לעצור</button><button type="button" class="sec" id="lsTop">כל הנושאים</button>';
      const box=$('lsL'), go=$('lsGo'); $('lsTop').onclick=list;
      const paint=()=>{ go.textContent=L.on?'⏸ לעצור':i>=R.length?'🔁 שוב':'▶️ להמשיך'; };
      go.onclick=()=>{ if(L.on){ hush(); paint(); return; } if(go.dataset.q) return; if(i>=R.length){ i=0; asked={}; box.innerHTML=''; window.TM_USE&&TM_USE.hit('ls'); } L.on=true; L.tok++; paint(); step(); };
      function row(k){ let r=box.querySelector('[data-r="'+k+'"]'); if(r) return r; const z=R[k], em=(z.t.match(/^[^\u05D0-\u05EAA-Za-z0-9"״(]+/)||[''])[0].trim();
        r=document.createElement('div'); r.className='v24-c ls-r'+(z.tip?' tip':''); r.dataset.r=k; r.innerHTML='<span class="i">'+E(z.tip?'🧠':(em.match(EMO)||[]).join('')||icon(z.t)||'•')+'</span><span>'+E(em&&!z.tip?z.t.slice(z.t.indexOf(em)+em.length).trim():z.t)+'</span>'; box.appendChild(r); return r; }
      function step(){
        if(!L.on||!box.isConnected) return;
        if(i>=R.length){ L.on=false; mark(t.t); window.TM_USE&&TM_USE.hit('ls',1); paint(); return end(); }
        box.querySelectorAll('.now').forEach(z=>z.classList.remove('now')); const r=row(i), tok=L.tok; r.classList.add('now'); try{ r.scrollIntoView({block:'center',behavior:'smooth'}); }catch(e){}
        say((R[i].tip?'טריק לזכור. ':'')+R[i].t,()=>setTimeout(()=>{ if(!L.on||tok!==L.tok) return; const s=stops[i]; if(s&&!asked[i]){ asked[i]=1; return ask(s); } i++; step(); },450));
      }
      function ask(s){
        const q=s.q, at=i, O=shuf(q.o); hush(); go.dataset.q=1; go.textContent='✋ קודם השאלה'; const c=document.createElement('div'); c.className='v24-c'; let bad=0;
        c.innerHTML='<small>✋ רגע, שאלה</small><div style="font-weight:800">'+B(q.q)+'</div>'+O.map((o,k)=>'<button type="button" class="op" data-k="'+k+'">'+B(o)+'</button>').join('')+'<div class="fb" aria-live="polite" style="margin-top:8px"></div>';
        box.appendChild(c); try{ c.scrollIntoView({block:'center',behavior:'smooth'}); }catch(e){}
        const on=n=>{ c.remove(); delete go.dataset.q; i=n; L.on=true; L.tok++; paint(); step(); };
        c.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{
          const ok=O[+b.dataset.k]===q.o[q.a], fb=c.querySelector('.fb'); snd(ok); b.disabled=true;
          if(!ok){ bad++; b.classList.add('no'); if(bad===1){ fb.innerHTML='כיוון מעניין. אפשר לנסות שוב, או:<button type="button" class="op bk">🔁 לחזור להסבר</button>'; fb.querySelector('.bk').onclick=()=>{ asked[at]=0; on(s.at); }; return; } }
          c.querySelectorAll('[data-k]').forEach(z=>{ z.disabled=true; if(O[+z.dataset.k]===q.o[q.a]) z.classList.add('ok'); });
          fb.innerHTML=(ok?'<b>נכון!</b> ':'')+B(q.why||'')+'<button type="button" class="go" style="width:100%;margin-top:10px">ממשיכים ←</button>'; fb.querySelector('.go').onclick=()=>on(at+1); try{ fb.scrollIntoView({block:'nearest'}); }catch(e){}
        });
      }
      function end(){ const c=document.createElement('div'); c.className='v24-c'; c.innerHTML='<b>🎉 סיימת את השיעור!</b><br><small>עכשיו תגידי בקול, במילים שלך, מה למדת.</small>'+(T[ti+1]?'<button type="button" class="op">לנושא הבא: '+E(bare(T[ti+1].t))+' ←</button>':''); box.appendChild(c); const b=c.querySelector('.op'); if(b) b.onclick=()=>play(ti+1); try{ c.scrollIntoView({block:'center',behavior:'smooth'}); }catch(e){} }
      try{ tStart(); }catch(e){}
      window.TM_USE&&TM_USE.hit('ls');
      hush(); L.on=true; paint(); step();
    }
    list();
  }
  document.addEventListener('visibilitychange',()=>{ if(document.hidden&&L.on){ hush(); const g=$('lsGo'); if(g) g.textContent='▶️ להמשיך'; } });

  /* ======================= 2. 🎥 NotebookLM ======================= */
  const NT={};   /* 25.12.2026 (אושר): סרטון של דקה לכל נושא — בחינה → {מספר נושא: כתובת}. באותו מסמך nlm/<בחינה>, שדה t */
  const NL={};   /* הקישורים שכבר נטענו: בחינה → כתובת ('' = אין) */
  const okUrl=u=>/^https:\/\/[^\s"'<>]+$/i.test(u);
  function nlLoad(x){ if(NL[x]!==undefined) return; const d=db(); if(!d) return; NL[x]=''; d.doc('nlm/'+x).get().then(s=>{ const v=s&&s.exists&&s.data(); if(v){ NL[x]=okUrl(v.url||'')?v.url:''; NT[x]=v.t||{}; learnBtns(); } },()=>{ delete NL[x]; }); }
  function prompt(p,D){ const age={aviv:12,roni:12,hili:12,ziv:14}[p]||12;
    return 'סרטון לילדה בת '+age+', לפני מבחן: '+D.title+'. הכול בעברית פשוטה, בגובה העיניים, כמו אחות גדולה ומצחיקה שמסבירה. הומור קל על הדוגמאות בלבד. בחומר של תורה, נביא, משנה והלכה לא צוחקים על הדמויות ועל הדברים הקדושים. לעבור לפי סדר הנושאים במקור. בסוף כל נושא: "מה לזכור למבחן" במשפט אחד, בגדול על המסך. להשתמש בטריקים שבמקור. לסיים בחידון של 5 שאלות, עם הפסקה לפני כל תשובה. לא להוסיף מידע שלא מופיע במקור. אורך: 2 עד 4 דקות.'; }
  function prompt1(p,D){ const age={aviv:12,roni:12,hili:12,ziv:14}[p]||12;
    return 'סרטון קצר של דקה, לאורך (כמו בטלפון), לילדה בת '+age+'. רק על הנושא: '+bare(D.T[0].t)+'. הכול בעברית פשוטה, בגובה העיניים. רעיון אחד בלבד: מתחילים בשאלה מסקרנת, מסבירים עם דוגמה אחת, ומסיימים ב"מה לזכור" במשפט אחד בגדול על המסך. בחומר של תורה, נביא, משנה והלכה לא צוחקים על הדמויות ועל הדברים הקדושים. לא להוסיף מידע שלא מופיע במקור.'; }
  function matText(D){ return D.title+'\n'+'='.repeat(30)+'\n\n'+D.T.map((t,i)=>(i+1)+'. '+bare(t.t)+'\n'+bare(t.ex)+(t.tip?'\nטריק לזכור: '+t.tip:'')+'\nשאלות ותשובות:\n'+(t.q||[]).slice(0,6).filter(q=>q&&q.o).map(q=>'- '+bare(q.q)+' תשובה: '+bare(q.o[q.a])).join('\n')).join('\n\n')+'\n'; }
  async function copy(t){ try{ await navigator.clipboard.writeText(t); return true; }catch(e){ try{ const a=document.createElement('textarea'); a.value=t; document.body.appendChild(a); a.select(); const r=document.execCommand('copy'); a.remove(); return r; }catch(z){ return false; } } }
  /* ti = מספר הנושא לסרטון של דקה, או -1 = סרטון על כל הבחינה */
  function openNL(p,ex,ti){
    const A=topics(p,ex.id), B0=recsOf(p,ex.id)[0]; if(!A.length) return; if(ti==null) ti=0; const one=ti>=0, title=bare((B0&&B0.mat.title)||ex.title||'הבחינה');
    const D={T:one?[A[ti]]:A,title:one?title+' - '+bare(A[ti].t):title}, V=NT[ex.id]||{}, url=one?V[ti]||'':NL[ex.id];
    const P=pane('nl24','🎥 סרטון על החומר');
    const link=(u,t)=>'<a class="v24-c" style="display:block;font-weight:800;text-decoration:none;color:inherit" href="'+E(u)+'" target="_blank" rel="noopener">▶️ '+E(t)+'</a>';
    const have=(NL[ex.id]?link(NL[ex.id],'כל הבחינה'):'')+A.map((t,i)=>okUrl(V[i]||'')?link(V[i],bare(t.t)):'').join('');
    P.m.innerHTML=have+(have?'<p class="mut" style="margin:14px 0 8px">להכין עוד סרטון:</p>':'')+
      '<div class="v24-c"><b>1.</b> על מה הסרטון?<select id="nlT" aria-label="על מה הסרטון" style="width:100%;min-height:50px;margin-top:8px;border:2px solid var(--line,#E1D6BF);border-radius:12px;background:var(--surface,#fff);color:inherit;font:600 1.02rem Heebo,sans-serif;padding:8px">'+A.map((t,i)=>'<option value="'+i+'"'+(i===ti?' selected':'')+'>דקה על: '+E(bare(t.t))+(V[i]?' ✓':'')+'</option>').join('')+'<option value="-1"'+(one?'':' selected')+'>כל הבחינה (2 עד 4 דקות)</option></select></div>'+
      '<div class="v24-c"><b>2.</b> מעתיקים את ההוראות לסרטון<button type="button" class="op" id="nlC">📋 להעתיק</button></div>'+
      '<div class="v24-c"><b>3.</b> שולחים את החומר ל-NotebookLM<button type="button" class="op" id="nlS">📤 לשלוח את החומר</button></div>'+
      '<div class="v24-c"><b>4.</b> שם בוחרים סרטון (Video Overview)'+(one?', סוג <bdi dir="ltr">Short</bdi>':'')+', מדביקים את ההוראות ובוחרים עברית<br><a href="https://notebooklm.google.com/" target="_blank" rel="noopener">לפתוח את NotebookLM</a><br><small>השם החדש שלו: Gemini Notebook</small></div>'+
      '<div class="v24-c"><b>5.</b> הסרטון מוכן? מדביקים כאן את הקישור שלו<input type="url" id="nlU" dir="ltr" inputmode="url" placeholder="https://" value="'+E(url||'')+'"><button type="button" class="op" id="nlV">💾 לשמור</button><small id="nlM" aria-live="polite"></small></div>';
    $('nlT').onchange=e=>openNL(p,ex,+e.target.value);
    $('nlC').onclick=async e=>{ e.target.textContent=await copy(one?prompt1(p,D):prompt(p,D))?'✅ הועתק':'😕 לא הצליח, נסו שוב'; };
    $('nlS').onclick=async e=>{ const n=('חומר לסרטון - '+D.title).replace(/[\\/:*?"<>|׳״']/g,' ').replace(/\s+/g,' ').slice(0,70).trim()+'.txt', f=new File([matText(D)],n,{type:'text/plain'});
      try{ if(navigator.canShare&&navigator.canShare({files:[f]})){ await navigator.share({files:[f],title:D.title}); return; } }catch(z){ if(z&&z.name==='AbortError') return; }
      const a=document.createElement('a'); a.href=URL.createObjectURL(f); a.download=n; document.body.appendChild(a); a.click(); a.remove(); e.target.textContent='✅ הקובץ ירד'; };
    $('nlV').onclick=()=>{ const u=$('nlU').value.trim(), m=$('nlM'), d=db(); if(u&&!okUrl(u)){ m.textContent='הקישור צריך להתחיל ב-https://'; return; } if(!d){ m.textContent='אין אינטרנט. נסו שוב'; return; }
      /* קוראים קודם מהענן, כדי לא למחוק סרטון ששמרו מטלפון אחר */
      d.doc('nlm/'+ex.id).get().then(s=>{ const v=(s&&s.exists&&s.data())||{}, t=Object.assign({},v.t||{}); let all=okUrl(v.url||'')?v.url:''; if(one){ if(u) t[ti]=u; else delete t[ti]; } else all=u;
        return d.doc('nlm/'+ex.id).set({url:all,t,pid:p,at:Date.now()}).then(()=>{ NL[ex.id]=all; NT[ex.id]=t; learnBtns(); if(m.isConnected) m.textContent=u?'✅ נשמר. הסרטון מופיע עכשיו ב"ללמוד"':'✅ הקישור נמחק'; }); }).catch(()=>{ m.textContent='לא נשמר. נסו שוב'; }); };
  }
  /* שני הכפתורים בטאב "ללמוד" */
  function learnBtns(){
    const all=$('upAll'), p=prof(), x=exam(); let w=$('lrn24'); const card=all&&all.closest('.tx-card');
    if(!card||!p||!x||!topics(p.id,x.id).length){ if(w) w.remove(); return; }
    nlLoad(x.id); const has=!!NL[x.id]||Object.values(NT[x.id]||{}).some(okUrl), k=x.id+(has?'1':'0'); if(w&&w.isConnected&&w.dataset.x===k) return; if(w) w.remove();
    w=document.createElement('div'); w.id='lrn24'; w.dataset.x=k; w.style.margin='0 0 12px';
    w.innerHTML='<button type="button" class="mm-btn"><span class="mm-ic">🎬</span><span><b>שיעור קצר</b><small>רואים, שומעים ועונים</small></span></button><button type="button" class="mm-btn"><span class="mm-ic">🎥</span><span><b>'+(has?'סרטון על החומר':'להכין סרטון')+'</b><small>'+(has?'מוכן לצפייה':'דקה לכל נושא')+'</small></span></button>';
    w.children[0].onclick=()=>openLesson(p.id,x.id); w.children[1].onclick=()=>openNL(p.id,x); card.after(w);
  }
  (window.TM_UPQ=window.TM_UPQ||[]).push(learnBtns); setInterval(learnBtns,900);
  if(typeof window.showHub==='function'){ const _sh=window.showHub; window.showHub=function(){ hush(); ['ls24','nl24'].forEach(i=>{ const o=$(i); if(o) o.classList.remove('show'); }); return _sh.apply(this,arguments); }; }

  /* ======================= 3. 📘 חוברת לפי התקן ======================= */
  const W=1240,H=1754,M=80,FN="Heebo,'Arial Hebrew',Arial,sans-serif",COL=['#0F7C77','#C42B66','#B4540C','#2A63CC','#6B4FB8','#3E8E2F','#A3262F','#8A6D00'];
  const DAY=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'];
  function plan(date,n){   /* → [{d:Date|null, t:[מספרי נושאים], last}] — כל נושא 3 פעמים בימים שונים, אחרון = מבחן ניסיון */
    const days=[]; let short=false;
    if(date){ const e=new Date(date+'T12:00:00'), t=new Date(); if(t.getHours()>=20) t.setDate(t.getDate()+1); t.setHours(12,0,0,0); for(let d=new Date(e.getTime()-864e5);d>=t&&days.length<12;d=new Date(d.getTime()-864e5)) if(d.getDay()!==6) days.unshift(d); }
    if(!days.length){ if(date) short=true; for(let i=0;i<7;i++) days.push(null); }
    const S=days.slice(0,-1), k=S.length, out=S.map(d=>({d,t:[]})); if(date&&k<3) short=true;
    if(k){ const ps=Math.min(3,k); for(let q=0;q<ps;q++){ const a=Math.floor(q*k/ps), b=Math.floor((q+1)*k/ps); for(let i=0;i<n;i++) out[a+Math.floor(i*(b-a)/n)].t.push(i+1); } }
    out.push({d:days[days.length-1],t:[],last:1}); return {out,short};
  }
  function book(D){
    const T=D.T, n=T.length, pages=[], open=(recsOf(D.pid,D.ex.id).map(r=>r.mat&&r.mat.open).find(Boolean))||null;
    /* ★ — לפי t.star (מה שהמורה הדגישה), ובלי זה לפי כמות השאלות על הנושא באפליקציה */
    const byQ=T.map((t,i)=>[(t.q||[]).length,i]).sort((a,b)=>b[0]-a[0]).map(z=>z[1]), star=T.map((t,i)=>t.star||(n<=6?(byQ.indexOf(i)<n/3?3:2):byQ.indexOf(i)<n/3?3:byQ.indexOf(i)<n*2/3?2:1));
    let c,y; const S=k=>'★'.repeat(k);
    const page=()=>{ const cv=document.createElement('canvas'); cv.width=W; cv.height=H; c=cv.getContext('2d'); c.fillStyle='#fff'; c.fillRect(0,0,W,H); c.textBaseline='top'; pages.push(cv); y=M; };
    const font=(s,w)=>{ c.font=(w||400)+' '+s+'px '+FN; };
    function wrap(t,w){ const out=[]; bare(t).split('\n').forEach(p=>{ let l=''; p.split(/\s+/).filter(Boolean).forEach(x=>{ const z=l?l+' '+x:x; if(!l||c.measureText(z).width<=w) l=z; else { out.push(l); l=x; } }); out.push(l); }); return out; }
    /* טקסט: x = הקצה הימני. מחזיר את הגובה. dry = רק מדידה */
    function tx(t,x,w,s,wt,col,yy,dry){ font(s,wt); const L=wrap(t,w), lh=Math.round(s*1.42); if(!dry){ c.fillStyle=col||'#1d1d1d'; L.forEach((l,i)=>{ const ltr=/[A-Za-z]/.test(l)&&!/[\u05D0-\u05EA]/.test(l); c.direction=ltr?'ltr':'rtl'; c.textAlign='right'; c.fillText(l,x,yy+i*lh); }); } return L.length*lh; }
    const fit1=(t,w,s)=>{ font(s,400); if(c.measureText(t).width<=w) return t; const a=t.split(' '); while(a.length>1&&c.measureText(a.join(' ')+'…').width>w) a.pop(); return a.join(' ').replace(/[\s,…]+$/,'')+'…'; };
    const para=(t,s,wt,col,gap)=>{ y+=tx(t,W-M,W-2*M,s,wt,col,y)+(gap||8); };
    const room=h=>{ if(y+h>H-M-50){ page(); return true; } return false; };
    const rect=(x,yy,w,h,f,s,lw)=>{ c.beginPath(); if(c.roundRect) c.roundRect(x,yy,w,h,14); else c.rect(x,yy,w,h); if(f){ c.fillStyle=f; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=lw||3; c.stroke(); } };
    /* תיבה עם כותרת. שורות שלא נכנסות עוברות לעמוד הבא */
    function boxed(title,rows,f,s,sz){ let left=rows.slice(), first=true; sz=sz||26;
      while(left.length){ const w=W-2*M-44; let h=first?52:20, k=0; while(k<left.length){ const r=tx(left[k],0,w,sz,400,'',0,1)+6; if(y+h+r+14>H-M-50) break; h+=r; k++; }
        if(!k){ if(y<=M+4) k=1; else { page(); continue; } }
        h+=14; rect(M,y,W-2*M,h,f,s); let yy=y+14; if(first){ tx(title,W-M-22,w,28,800,'#1d1d1d',yy); yy+=42; }
        for(let i=0;i<k;i++) yy+=tx(left[i],W-M-22,w,sz,400,'#222',yy)+6; y+=h+16; left=left.slice(k); first=false; } }
    const one=t=>{ const s=linesOf(t).map(z=>z.replace(EMO,'').replace(/^[•\s\-–]+/,'').trim()).find(z=>z.length>8&&!/:$/.test(z))||bare(t.t); const w=s.split(/\s+/); return w.length>15?w.slice(0,14).join(' ')+'…':s; };
    const date=(()=>{ try{ return DATES[D.ex.id]||''; }catch(e){ return ''; } })(), fd=date?date.split('-').reverse().map(Number).join('.'):'__________';

    /* עמוד 1 — מפת המבחן */
    page(); para('🗺️ מפת המבחן',50,800,'',2); para(bare(D.title),32,700,'#333',4); para(D.name+' · תאריך המבחן: '+fd,27,400,'#555',14);
    const rowH=Math.min(150,Math.floor((H-y-M-150)/n)), small=rowH<92; const pageOf={}, mapRows=[];
    T.forEach((t,i)=>{ const col=COL[i%COL.length]; mapRows.push(y); c.fillStyle=col; c.fillRect(W-M-8,y+4,8,rowH-14); tx((i+1)+'. '+bare(t.t),W-M-24,W-2*M-330,small?25:29,800,'#1d1d1d',y); if(!small) tx(fit1(one(t),W-2*M-330,25),W-M-24,W-2*M-330,25,400,'#444',y+42);
      tx(S(star[i]),M+290,110,28,700,'#8a6d00',y+4); ['לא','בערך','כן'].forEach((z,k)=>{ const x=M+150-k*62; c.strokeStyle=['#C0392B','#C98A00','#2F9E5B'][k]; c.lineWidth=4; c.beginPath(); c.arc(x,y+18,15,0,7); c.stroke(); if(!small) { font(20,600); c.fillStyle='#444'; c.textAlign='center'; c.direction='rtl'; c.fillText(z,x,y+38); } }); y+=rowH; });
    y=Math.max(y,H-M-160); para('הרמזור: אני יודעת? לא (אדום), בערך (צהוב), כן (ירוק). מסמנות בעיפרון ומעדכנות בכל חזרה.',25,400,'#444',4);
    para((T.some(t=>t.star)?'':'הכוכבים לפי מספר השאלות באפליקציה. ')+'המורה הדגישה משהו? הוסיפי לו כוכב.',25,400,'#444',0);

    /* עמוד 2 — תוכנית חזרות */
    page(); const PL=plan(date,n); para('📅 תוכנית החזרות',46,800,'',6); para('בכל יום: מקפלות, עונות מהראש, פותחות ובודקות. בסוף היום מסמנות ✓',27,400,'#444',PL.short?6:18);
    if(PL.short) para('נשארו מעט ימים, אז אין זמן ל-3 חזרות על כל נושא. מתחילות מהנושאים עם הכי הרבה כוכבים.',26,700,'#A3262F',16);
    PL.out.forEach((r,i)=>{ const tt=r.last?'רק מבחן הניסיון ודף הנתונים. ואז לישון טוב 😴':r.t.map(k=>k+'. '+bare(T[k-1].t)).join('  ·  '); const h=Math.max(84,tx(tt,0,W-2*M-340,25,400,'',0,1)+34); room(h+12); rect(M,y,W-2*M,h,r.last?'#FFF3C4':'#fff','#bbb',2);
      tx(r.d?'יום '+DAY[r.d.getDay()]+' '+r.d.getDate()+'.'+(r.d.getMonth()+1):'יום '+(i+1)+' ('+'____)',W-M-18,220,26,800,'#1d1d1d',y+18); tx(tt,W-M-240,W-2*M-340,25,400,'#222',y+18); c.strokeStyle='#444'; c.lineWidth=3; c.strokeRect(M+22,y+h/2-20,40,40); y+=h+12; });

    /* עמודי הנושאים — קורנל. יותר מ-8 נושאים: 8 עם הכי הרבה כוכבים מקבלים עמוד, והשאר בקצרה אחריהם (שום עובדה לא יורדת) */
    const full=new Set(T.map((t,i)=>i).sort((a,b)=>star[b]-star[a]||a-b).slice(0,8));
    T.forEach((t,i)=>{
      if(!full.has(i)) return; page(); pageOf[i]=pages.length; const col=COL[i%COL.length];
      c.fillStyle=col; c.fillRect(M,y,W-2*M,8); y+=22; para((i+1)+'. '+bare(t.t)+'  '+S(star[i]),38,800,'#1d1d1d',2); para(one(t),27,700,'#444',10);
      const qs=[], used={}; (t.q||[]).filter(q=>q&&q.o&&q.o[q.a]!=null).sort((a,b)=>(/^(למה|מה ההבדל|מי|איך)/.test(b.q)?1:0)-(/^(למה|מה ההבדל|מי|איך)/.test(a.q)?1:0)).forEach(q=>{ const a=bare(q.o[q.a]); if(qs.length<5&&!used[a]){ used[a]=1; qs.push(q); } });
      para('קפלי על הקו ✂️ ← עני מהראש ← פתחי ובדקי',25,600,'#555',8);
      const cw=Math.round((W-2*M)*.34), fx=W-M-cw, aw=W-2*M-cw-44, y0=y; 
      qs.forEach(q=>{ const h=Math.max(tx(q.q,0,cw-34,26,700,'',0,1),tx(q.o[q.a],0,aw,26,800,'',0,1)+(q.why?tx(q.why,0,aw,25,400,'',0,1):0))+20; if(y+h>H-M-60) return; tx(q.q,W-M-12,cw-34,26,700,'#1d1d1d',y+8); const h1=tx(q.o[q.a],fx-22,aw,26,800,'#1d1d1d',y+8); if(q.why) tx(q.why,fx-22,aw,25,400,'#444',y+8+h1); y+=h; c.fillStyle='#ddd'; c.fillRect(M,y-4,W-2*M,2); });
      c.save(); c.setLineDash([14,10]); c.strokeStyle='#777'; c.lineWidth=3; c.beginPath(); c.moveTo(fx,y0); c.lineTo(fx,y); c.stroke(); c.restore(); y+=16;
      boxed('📌 חובה לזכור',linesOf(t),'#fff',col);
      if(t.tip) boxed('💡 העוגן',[t.tip],'#FFF3C4','#E8B400');
      const bad=(t.tf||[]).filter(f=>f&&!f.ok&&f.why).slice(0,2); if(bad.length) boxed('⚠️ מלכודת',bad.map(f=>'לא נכון: '+f.s+' ← '+f.why),'#FDECEA','#C0392B');
      const say='סגרי את הדף ותגידי בקול: מה למדתי על "'+bare(t.t)+'"?', hs=tx(say,0,W-2*M,28,800,'',0,1); room(hs+10); para(say,28,800,'#1d1d1d',0);
    });

    if(full.size<n){ page(); para('📎 עוד נושאים, בקצרה',46,800,'',14); T.forEach((t,i)=>{ if(full.has(i)) return; room(170); pageOf[i]=pages.length; boxed((i+1)+'. '+bare(t.t)+'  '+S(star[i]),linesOf(t).concat(t.tip?['💡 '+t.tip]:[]),'#fff',COL[i%COL.length],25); }); }

    /* דף הנתונים */
    page(); para('📌 דף הנתונים',46,800,'',4); para('זה הדף היחיד שעוברים עליו בבוקר של המבחן.',27,400,'#444',14);
    T.forEach((t,i)=>{ const f=linesOf(t).map(z=>z.replace(EMO,'').replace(/^[•\s]+/,'').trim()).filter(z=>/\d|=|—|:/.test(z)).slice(0,n>6?2:3).join('\n')||one(t), w1=230,w2=500,w3=W-2*M-w1-w2-40; const h=Math.max(tx(t.t,0,w1,25,800,'',0,1),tx(f,0,w2,25,400,'',0,1),tx(t.tip||'',0,w3,25,600,'',0,1))+22; room(h); 
      tx(t.t,W-M,w1,25,800,COL[i%COL.length],y+8); tx(f,W-M-w1-20,w2,25,400,'#222',y+8); if(t.tip) tx(t.tip,W-M-w1-w2-40,w3,25,600,'#6b5200',y+8); y+=h; c.fillStyle='#ccc'; c.fillRect(M,y-2,W-2*M,2); });

    /* מבחן ניסיון: בחירה, השלמה מהראש, נכון/לא נכון, ושאלה פתוחה */
    const pool=[]; T.forEach((t,i)=>shuf((t.q||[]).filter(q=>q&&q.o&&q.o.length>2&&q.o[q.a]!=null)).forEach((q,k)=>pool.push({k,r:Math.random(),i,q}))); pool.sort((a,b)=>a.k-b.k||a.r-b.r);
    const X=[]; const take=(m,fn,f)=>{ for(let j=0;j<pool.length&&m>0;j++) if(pool[j]&&(!f||f(pool[j].q))){ X.push(fn(pool[j])); pool.splice(j--,1); m--; } };
    take(3,z=>({i:z.i,q:z.q.q,open:2,a:bare(z.q.o[z.q.a]),w:z.q.why}),q=>/^(למה|איך|מה ההבדל|מי)/.test(q.q)&&!/מהמשפטים|מהבאים|איזה/.test(q.q));
    take(10,z=>{ const O=shuf(z.q.o); return {i:z.i,q:z.q.q2||z.q.q,o:O,a:'('+'אבגדהו'[O.indexOf(z.q.o[z.q.a])]+') '+bare(z.q.o[z.q.a]),w:z.q.why}; });
    shuf(T.map((t,i)=>({i,f:shuf(t.tf||[])[0]})).filter(z=>z.f&&z.f.why)).slice(0,3).forEach(z=>X.push({i:z.i,q:'נכון או לא נכון? הסבירי. '+z.f.s,open:1,a:z.f.ok?'נכון':'לא נכון',w:bare(z.f.why).replace(/^(לא!|נכון|לא נכון)[\s,.:—–-]*/,'').replace(EMO,'').trim().replace(/^\.$/,'')}));
    const E1=shuf(X); if(open&&open.q) E1.push({i:-1,q:open.q,open:5,a:open.a,w:''});
    page(); para('✏️ מבחן ניסיון',46,800,'',4); para('בלי לפתוח את החוברת. התשובות בסוף.',27,400,'#444',16);
    E1.forEach((z,j)=>{ const w=W-2*M, os=(z.o||[]).map((o,k)=>'('+'אבגדהו'[k]+') '+bare(o)); font(26,400); const two=os.length&&os.every(o=>c.measureText(o).width<w/2-60); let h=tx((j+1)+'. '+z.q,0,w,27,700,'',0,1)+8; if(two) h+=Math.ceil(os.length/2)*40; else os.forEach(o=>h+=tx(o,0,w-40,26,400,'',0,1)+2); h+=(z.open||0)*50+16; room(h);
      y+=tx((j+1)+'. '+z.q,W-M,w,27,700,'#1d1d1d',y)+8; if(two){ os.forEach((o,k)=>tx(o,W-M-40-(k%2)*(w/2-20),w/2-40,26,400,'#222',y+(k>>1)*40)); y+=Math.ceil(os.length/2)*40; } else os.forEach(o=>{ y+=tx(o,W-M-40,w-40,26,400,'#222',y)+2; }); for(let k=0;k<(z.open||0);k++){ y+=50; c.fillStyle='#bbb'; c.fillRect(M,y-6,w-40,2); } y+=16; });
    page(); para('✅ התשובות',46,800,'',14);
    E1.forEach((z,j)=>{ const t=(j+1)+'. '+z.a+(z.w?'. '+bare(z.w):'')+(z.i>=0?' (חזרי לעמוד '+(pageOf[z.i]||1)+')':''); const h=tx(t,0,W-2*M,26,400,'',0,1)+10; room(h); para(t,26,400,'#222',10); });

    pages.forEach((p,i)=>{ const x=p.getContext('2d'); x.font='400 21px '+FN; x.fillStyle='#666'; x.textAlign='center'; x.textBaseline='alphabetic'; x.direction='rtl'; x.fillText(bare(D.title)+' · עמוד '+(i+1)+' מתוך '+pages.length,W/2,H-40); });
    return pages;
  }
  window.TM_BOOK8=async function(D,btn){
    const box=TM_PDF.msgBox(btn); btn.disabled=true; box.textContent='מכינה את החוברת… ⏳';
    try{ try{ await Promise.race([Promise.all([400,700,800].map(w=>document.fonts.load(w+' 27px Heebo'))),new Promise(r=>setTimeout(r,2500))]); }catch(e){}
      await new Promise(r=>setTimeout(r,30)); TM_PDF.offer(btn,TM_PDF.pdf(book(D)),('חוברת '+D.name+' - '+bare(D.title)).replace(/[\\/:*?"<>|׳״']/g,' ').replace(/\s+/g,' ').slice(0,80).trim()+'.pdf');
    }catch(e){ box.textContent='משהו לא הצליח בהכנת החוברת 😕 נסי שוב'; try{ console.warn('book8',e); }catch(z){} }
    finally{ btn.disabled=false; }
  };
  window.TM_BOOK8.pages=book; window.TM_BOOK8.plan=plan;

  /* ======================= 4. אזור ההורים ======================= */
  const DEC={}; let RECS=null;
  const loadRecs=()=>RECS?Promise.resolve(RECS):fetch('recs.json').then(r=>r.ok?r.json():{list:[]}).then(j=>RECS=(j.list||[]),()=>[]);
  function openRecs(btn){
    const P=pane('rc24','📋 המלצות הצוות'), NM={ok:'✅ לאשר',no:'❌ לא לאשר',ask:'💬 יש לי שאלה'};
    P.m.innerHTML=RECS.map(r=>'<div class="v24-c" data-r="'+E(r.id)+'"><small>'+E(r.area)+'</small><div style="font-weight:800;font-size:1.15rem">'+E(r.title)+'</div><p><b>למה:</b> '+E(r.problem)+'</p><p><b>מה משתנה:</b> '+E(r.change)+'</p><p><b>מה זה נותן לבנות:</b> '+E(r.value)+'</p><small>מאיה: '+E(r.maya)+' · עידו: מאמץ '+E(r.ido)+'</small>'+Object.keys(NM).map(k=>'<button type="button" class="op" data-v="'+k+'">'+NM[k]+'</button>').join('')+'<textarea rows="2" hidden placeholder="מה לשאול או להוסיף?"></textarea></div>').join('');
    P.f.innerHTML='<button type="button" class="go">📋 להעתיק את ההחלטות לצ׳אט</button>'; const out=P.f.firstChild;
    const save=()=>{ const d=db(); if(d) d.doc('recs/dec').set({d:DEC,up:Date.now()}).catch(()=>{}); if(btn) label(btn); };
    P.m.querySelectorAll('[data-r]').forEach(c=>{ const id=c.dataset.r, ta=c.querySelector('textarea'); const paint=()=>{ const v=DEC[id]||{}; c.querySelectorAll('[data-v]').forEach(b=>b.classList.toggle('ok',b.dataset.v===v.v)); ta.hidden=!v.v; if(ta.value!==(v.n||'')) ta.value=v.n||''; }; paint();
      c.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{ DEC[id]=Object.assign({},DEC[id],{v:b.dataset.v,at:Date.now()}); paint(); save(); }); ta.onchange=()=>{ DEC[id]=Object.assign({},DEC[id],{n:ta.value.slice(0,500)}); save(); }; });
    out.onclick=async()=>{ const L=RECS.filter(r=>DEC[r.id]&&DEC[r.id].v).map(r=>'- '+r.title+': '+NM[DEC[r.id].v]+(DEC[r.id].n?' ('+DEC[r.id].n+')':'')); if(!L.length){ out.textContent='קודם בוחרים בהמלצה'; return; } out.textContent=await copy('ההחלטות שלי על ההמלצות:\n'+L.join('\n'))?'✅ הועתק. עכשיו מדביקים בצ׳אט עם Claude':'😕 לא הצליח, נסו שוב'; };
  }
  function label(b){ const n=RECS.filter(r=>!(DEC[r.id]&&DEC[r.id].v)).length; const t='📋 המלצות'+(n?' ('+n+')':' ✓'); if(b.textContent!==t) b.textContent=t; }
  async function kefCard(c){
    let K={}; const d=db(); try{ if(d){ const s=await d.doc('ls/aviv').get(); K=(s&&s.exists&&s.data().k)||{}; } }catch(e){}
    const g=(k,z)=>{ try{ const v=K[k]&&K[k].v!=null?K[k].v:localStorage.getItem(k); return JSON.parse(v)||z; }catch(e){ return z; } }, at=(a,b)=>(a.at||0)-(b.at||0);
    const Hs=g('tm_kefel_hist_aviv',[]).slice().sort(at), R=g('tm_kefel_race_aviv',[]), N=g('tm_kefel_know_aviv',{}), I=g('tm_hivur_hist_aviv',[]).slice().sort(at);
    let gr=0; const hard=[]; Object.keys(N).forEach(k=>{ const p=k.split('x'); if(N[k]===2) gr+=p[0]===p[1]?1:2; else if(N[k]===0) hard.push(p.join(' × ')); });
    c.innerHTML='<b>✖️ לוח הכפל של אביב</b><br>'+(Hs.length||R.length?(Hs.length?'ציונים אחרונים: <b>'+Hs.slice(-5).map(h=>h.g).join(' · ')+'</b><br>':'')+(R.length?'שיא במרוץ של דקה: <b>'+Math.max.apply(null,R.map(x=>x.p||0))+'</b> נקודות<br>':'')+'בטבלה: <b class="g">'+gr+'</b> מתוך 100 ירוקים'+(hard.length?'<br>כדאי לתרגל: <bdi dir="ltr">'+E(hard.slice(0,6).join(' , '))+'</bdi>':''):'עוד אין ציונים בענן. הם יופיעו אחרי שאביב תיכנס לאפליקציה בטלפון שלה.')+(I.length?'<br><b>➕ חיבור וחיסור:</b> '+I.slice(-5).map(h=>h.g).join(' · '):'');
  }
  if(typeof window.showDash==='function'){
    const _sd=window.showDash;
    window.showDash=function(){ const p=_sd.apply(this,arguments);
      const add=()=>{ const top=document.querySelector('#parentBox .dash-top'); if(!top) return;
        const pb=$('dPush'); let w=$('dWkBan'); const need=pb&&!/✓/.test(pb.textContent)&&!window.TM_LOCK;
        if(!need){ if(w) w.remove(); } else if(!w){ w=document.createElement('button'); w.type='button'; w.id='dWkBan'; w.textContent='🔔 להפעיל את הסיכום השבועי: כמה כל אחת למדה, בכל שישי ב-13:00'; w.onclick=()=>{ const b=$('dPush'); if(!b) return; b.click(); let k=0; const iv=setInterval(()=>{ const t=(($('dPush')||{}).textContent||''); if(/✓/.test(t)){ clearInterval(iv); w.textContent='✅ הסיכום השבועי פועל בטלפון הזה'; setTimeout(()=>w.remove(),2500); } else if(/🔕|📲|אינטרנט/.test(t)){ w.textContent=t; clearInterval(iv); } else if(++k>60) clearInterval(iv); },500); }; top.after(w); }
        if(!$('dKef')){ const c=document.createElement('div'); c.id='dKef'; c.className='d24'; c.textContent='✖️ טוענים את לוח הכפל…'; top.parentElement.appendChild(c); kefCard(c); }
        if(RECS&&RECS.length&&!$('dRecs')){ const b=document.createElement('button'); b.type='button'; b.id='dRecs'; label(b); b.onclick=()=>openRecs(b); top.appendChild(b); } };
      add(); const d=db(); Promise.all([loadRecs(),d?d.doc('recs/dec').get().then(s=>{ if(s&&s.exists) Object.assign(DEC,s.data().d||{}); },()=>{}):0]).then(add,()=>{});
      const bx=$('parentBox'); if(bx){ const mo=new MutationObserver(add); mo.observe(bx,{childList:true}); setTimeout(()=>mo.disconnect(),20000); }
      return p; };
  }
  window.TM_2412={openLesson,openNL,openRecs,lineFor};
})();
