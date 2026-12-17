/* ================================================================
   teach-me — 👥 ישיבת צוות 15.12.2026 לילה (ביקורת חיצונית, אושר ע״י ההורה)
   הכול נדלק מ-16.12.2026 14:00 — אחרי החשבון של אביב וההכתבה של רוני והילי.
   1. 👭 מסך האחיות במקום הפודיום ("בלי דירוג בכלל"): html.sis מסתיר את פס התחרות.
      👏 פרגון: מתחת למסך האחיות — כפתור לכל אחות. אחד ביום לכל אחות. נשמר ב-clap/<ילדה>_<שבוע>.
      (הפודיום עצמו — draw() ב-index.html. השוברים והתורות — tm-prize.js. הטקס — t3d.js)
   2. 🗣️ מבחן בעל-פה בשתי דקות: בטאב "מבחן" של בחינה מהצ׳אט. בוחרים נושא, מסבירים בקול,
      Azure מתמלל (חתיכות של 45 שנ׳), Claude (השרת של המורה) מחזיר: מה אמרת · מה חסר · מה לא מדויק.
      שום הקלטה לא נשמרת.
   3. 💡 הטיפ של זיו: זיו כותבת טריק זיכרון לנושא שאחות לומדת עכשיו. הטריק מופיע לאחות
      בהרחבה אחרי תשובה באותו נושא. נשמר ב-ztip/<id>. ההורים יכולים למחוק (אזור ההורים).
   4. 👨 בחני את אבא: בטאב "לתרגל". 10 שאלות מהחומר שלה. אבא עונה בטלפון שלה,
      והיא מחליטה אם אבא צדק — לפני שרואים את התשובה. היא "המורה".
   ================================================================ */
(function(){
  const $=id=>document.getElementById(id);
  const lg=k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } };
  const ls=(k,v)=>{ try{ if(v==null) localStorage.removeItem(k); else localStorage.setItem(k,v); }catch(e){} };
  const E=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const KIDS=['aviv','roni','hili','ziv'], NM={aviv:'אביב',roni:'רוני',hili:'הילי',ziv:'זיו'};
  const prof=()=>{ try{ return (typeof PROFILE!=='undefined'&&PROFILE)?PROFILE:null; }catch(e){ return null; } };
  const curPid=()=>{ const P=prof(); return P?P.id:null; };
  const exam=()=>{ try{ return (typeof CUR_EXAM!=='undefined'&&CUR_EXAM)?CUR_EXAM:null; }catch(e){ return null; } };
  const lockPid=()=>{ const l=lg('tm_lock')||window.TM_LOCK||null; return KIDS.indexOf(l)>=0?l:null; };
  const dbx=()=>{ try{ return (typeof DB!=='undefined'&&DB)?DB:null; }catch(e){ return null; } };
  const X=()=>window.TM_PLAYX||{};
  const toast=(h,ms)=>{ try{ X().toast(h,ms); }catch(e){} };
  const confetti=()=>{ try{ X().confetti(); }catch(e){} };
  const dk=t=>{ const d=new Date(t||Date.now()); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
  const wsOf=t=>{ const d=new Date(t); d.setHours(0,0,0,0); d.setDate(d.getDate()-d.getDay()); return d.getTime(); };
  const shuf=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const ON_AT=Date.parse('2026-12-16T14:00:00+02:00');
  const on=()=>Date.now()>=ON_AT;
  const right=()=>{ try{ playCorrectSound(); }catch(e){} }, wrong=()=>{ try{ playWrongSound(); }catch(e){} };

  /* החומר של בחינה מהצ׳אט: נושאים + שאלות סגורות */
  /* 📐 17.12.2026: סרטוט + ∢ABC משמאל לימין */
  function GB(t){ return window.TM_GEOBIDI?TM_GEOBIDI(E(t),t):E(t); }
  function mat(pid,exId){
    let B=[]; try{ B=(window.TM_UP&&TM_UP.ready)?TM_UP.ready(pid,exId)||[]:[]; }catch(e){ B=[]; }
    const T=[], Q=[];
    B.forEach(r=>((r.mat&&r.mat.topics)||[]).forEach(t=>{ if(!t||!t.t) return; T.push({t:t.t,ex:String(t.ex||''),tip:t.tip||''});
      (t.q||[]).forEach(q=>{ if(q&&Array.isArray(q.o)&&q.o[q.a]!=null&&q.o.length>=2) Q.push({q:q.q,o:q.o.slice(),c:q.o[q.a],tp:t.t,pic:q.pic||''}); }); }));
    return {T,Q};
  }

  const css=document.createElement('style');
  css.textContent=`
html.sis #wkStrip,html.sis #wkHubBtn{display:none!important;}
#sisClap{margin:10px 0 0;}
#sisClap .h{font-weight:800;font-size:.95rem;margin:0 0 8px;text-align:center;}
#sisClap .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));grid-auto-rows:1fr;gap:8px;}
#sisClap button{min-height:56px;border-radius:14px;border:2px solid #F2B8C6;background:#FFF0F4;color:#5A2234;font:800 .95rem 'Heebo',sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;}
#sisClap button small{font-weight:600;font-size:.78rem;opacity:.85;}
#sisClap button:disabled{opacity:.6;}
.t15-ov{position:fixed;inset:0;z-index:85;background:var(--bg,#FBF4E7);overflow:auto;-webkit-overflow-scrolling:touch;display:none;direction:rtl;font-family:'Heebo',sans-serif;color:var(--ink,#2B2118);}
.t15-ov.show{display:block;}
.t15-in{max-width:560px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top,0px)) 14px calc(24px + env(safe-area-inset-bottom,0px));}
.t15-bar{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-weight:800;font-size:1.1rem;}
.t15-x{width:48px;height:48px;border-radius:14px;border:2px solid var(--line,#E1D6BF);background:var(--surface,#fff);font-size:1.2rem;flex-shrink:0;}
.t15-card{background:var(--surface,#fff);border:2px solid var(--line,#E1D6BF);border-radius:20px;padding:16px;margin:0 0 12px;}
.t15-big{font-size:1.2rem;font-weight:800;line-height:1.45;margin:0 0 10px;}
.t15-note{font-size:.95rem;color:var(--muted,#6b5c48);margin:0 0 10px;}
.t15-g{display:grid;grid-template-columns:1fr;grid-auto-rows:1fr;gap:10px;}
.t15-g.two{grid-template-columns:1fr 1fr;}
.t15-b{min-height:60px;border-radius:16px;border:2px solid var(--line,#E1D6BF);background:var(--surface,#fff);color:inherit;font:700 1.02rem 'Heebo',sans-serif;padding:8px 12px;text-align:center;}
.t15-b.pri{background:var(--acc,#6E8C6A);border-color:var(--acc,#6E8C6A);color:var(--on-acc,#fff);font-weight:800;}
.t15-b.ok{background:var(--good-soft,#E3F4E8);border-color:var(--good,#2E9E62);}
.t15-b.no{background:var(--bad-soft,#FBE3E3);border-color:var(--bad,#C0392B);}
.t15-b:disabled{opacity:.85;}
.t15-mic{width:min(60vw,220px);aspect-ratio:1;border-radius:50%;border:none;margin:8px auto 10px;display:flex;align-items:center;justify-content:center;font-size:min(20vw,80px);background:radial-gradient(circle at 35% 30%,#fff,#FFD9C2 55%,#F59E6B);box-shadow:0 10px 30px rgba(200,100,40,.25);}
.t15-mic.rec{animation:t15p 1.1s ease-in-out infinite;background:radial-gradient(circle at 35% 30%,#fff,#C9F0D6 55%,#3FB56B);}
@keyframes t15p{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.t15-time{text-align:center;font-weight:800;font-size:1.3rem;font-variant-numeric:tabular-nums;}
.t15-r h4{margin:12px 0 6px;font-size:1.02rem;}
.t15-r ul{margin:0;padding:0 18px 0 0;line-height:1.55;}
.t15-tip{display:block;margin-top:8px;padding:8px 10px;border-radius:12px;background:#FFF6D6;border:1px solid #EBCB6B;font-weight:700;}
.t15-ta{width:100%;box-sizing:border-box;min-height:90px;border-radius:14px;border:2px solid var(--line,#E1D6BF);padding:10px;font:600 1rem 'Heebo',sans-serif;direction:rtl;}
#zTipCard{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:0 0 12px;padding:10px 14px;border-radius:16px;border:2px solid #EBCB6B;background:#FFF6D6;color:#4A3A10;font:800 1rem 'Heebo',sans-serif;text-align:start;}
#zTipCard .i{font-size:1.5rem;}#zTipCard small{display:block;font-weight:600;font-size:.85rem;opacity:.8;}
`;
  document.head.appendChild(css);

  /* מסך מלא קטן (משותף לבעל-פה, לטיפ ולבחני את אבא) */
  function ov(title){
    let o=$('t15Ov');
    if(!o){ o=document.createElement('div'); o.id='t15Ov'; o.className='t15-ov'; o.setAttribute('role','dialog'); document.body.appendChild(o); }
    o.innerHTML='<div class="t15-in"><div class="t15-bar"><button type="button" class="t15-x" aria-label="סגירה">✕</button><span>'+title+'</span></div><div id="t15B"></div></div>';
    o.querySelector('.t15-x').onclick=closeOv;
    o.classList.add('show'); o.scrollTop=0;
    return $('t15B');
  }
  let onClose=null;
  function closeOv(){ const o=$('t15Ov'); if(o) o.classList.remove('show'); const f=onClose; onClose=null; if(f) try{ f(); }catch(e){} }

  /* ======================= 1. 👭 האחיות + 👏 פרגון ======================= */
  const wk=()=>dk(wsOf(Date.now()));
  const CL={};   /* to -> {from:n} השבוע */
  (function sub(n){ const D=dbx(); if(!D){ if(n<120) setTimeout(()=>sub(n+1),1000); return; }
    try{ D.collection('clap').onSnapshot(s=>{ try{
      for(const k in CL) delete CL[k];
      (s.docs||[]).map(d=>d.data&&d.data()).filter(Boolean).forEach(o=>{ if(o.kind!=='clap'||o.wk!==wk()) return; const m=CL[o.to]=CL[o.to]||{}; Object.keys(o).forEach(k=>{ if(k.indexOf('f_')===0) m[k.slice(2)]=+o[k]||0; }); });
      paintClap(); meClapped(); }catch(e){} },()=>{}); }catch(e){} })(0);
  const total=pid=>Object.values(CL[pid]||{}).reduce((a,b)=>a+b,0);
  const me=()=>lockPid()||'parent';
  function clap(to){
    const from=me(), k='tm_clap_'+from+'_'+to+'_'+dk();
    if(lg(k)) return; ls(k,'1');
    const m=CL[to]=CL[to]||{}; m[from]=(m[from]||0)+1; paintClap();
    try{ confetti(); }catch(e){}
    toast('👏 פרגנת ל'+NM[to]+'!',2200);
    const D=dbx(); if(!D) return; const o={kind:'clap',to,wk:wk(),at:Date.now()}; o['f_'+from]=m[from];
    try{ D.doc('clap/'+to+'_'+wk()).set(o,{merge:true}).catch(()=>{}); }catch(e){}
  }
  function paintClap(){
    const card=$('pdCard'); if(!card) return;
    let el=$('sisClap');
    if(!on()||!card.classList.contains('pd-sis')){ if(el) el.remove(); return; }
    if(!el||el.parentNode!==card){ if(el) el.remove(); el=document.createElement('div'); el.id='sisClap'; const msg=$('pdMsg'); if(msg&&msg.parentNode===card) msg.after(el); else card.appendChild(el); }
    const L=lockPid(), list=KIDS.filter(p=>p!==L), from=me(), day=dk();
    const h='<div class="h">👏 לפרגן לאחות</div><div class="g">'+list.map(p=>'<button type="button" data-cl="'+p+'"'+(lg('tm_clap_'+from+'_'+p+'_'+day)?' disabled':'')+'>👏 '+NM[p]+'<small>'+(total(p)?total(p)+' השבוע':'עוד אין')+'</small></button>').join('')+'</div>';
    if(el._h!==h){ el._h=h; el.innerHTML=h; el.querySelectorAll('[data-cl]').forEach(b=>b.onclick=()=>clap(b.dataset.cl)); }
  }
  /* בטלפון של הילדה: "קיבלת פרגון" פעם אחת לכל פרגון חדש */
  function meClapped(){
    const L=lockPid(); if(!L||!on()) return;
    const m=CL[L]||{}, n=Object.values(m).reduce((a,b)=>a+b,0), k='tm_clap_seen_'+wk(), seen=+(lg(k)||0);
    if(n>seen){ ls(k,String(n)); const who=Object.keys(m).filter(x=>m[x]>0).map(x=>x==='parent'?'אבא ואמא':NM[x]).filter(Boolean);
      if(seen||n) toast('👏 קיבלת פרגון'+(who.length?' מ'+who.join(' ו'):'')+'!',3200); }
  }
  function sisTick(){ document.documentElement.classList.toggle('sis',on()); paintClap(); }
  addEventListener('tm-sis',()=>{ try{ paintClap(); }catch(e){} });
  setInterval(sisTick,30000); setTimeout(sisTick,800);

  /* ======================= 2. 🗣️ מבחן בעל-פה בשתי דקות ======================= */
  const ORAL_MS=120000, PART_MS=45000, RATE=16000;
  const WORKLET="class P extends AudioWorkletProcessor{constructor(o){super();this.t=o.processorOptions.t;this.r=sampleRate;}process(i){var x=i[0];if(x&&x[0]&&x[0].length){var d=x[0],n=Math.round(d.length*this.t/this.r),q=d.length/n,o=new Int16Array(n);for(var k=0;k<n;k++){var s=Math.max(-1,Math.min(1,d[Math.floor(k*q)]));o[k]=s<0?s*32768:s*32767;}this.port.postMessage(o);}return true;}}registerProcessor('tm-oral',P);";
  function wav(chunks){
    let n=0; chunks.forEach(c=>n+=c.length);
    const buf=new ArrayBuffer(44+n*2), v=new DataView(buf); let o=0;
    const ws=s=>{ for(let i=0;i<s.length;i++) v.setUint8(o++,s.charCodeAt(i)); };
    ws('RIFF'); v.setUint32(o,36+n*2,true); o+=4; ws('WAVEfmt '); v.setUint32(o,16,true); o+=4; v.setUint16(o,1,true); o+=2; v.setUint16(o,1,true); o+=2;
    v.setUint32(o,RATE,true); o+=4; v.setUint32(o,RATE*2,true); o+=4; v.setUint16(o,2,true); o+=2; v.setUint16(o,16,true); o+=2; ws('data'); v.setUint32(o,n*2,true); o+=4;
    chunks.forEach(c=>{ for(let i=0;i<c.length;i++){ v.setInt16(o,c[i],true); o+=2; } });
    return new Uint8Array(buf);
  }
  const cUrl=()=>{ try{ const c=window.TM_TUTOR&&TM_TUTOR.cfg(); let u=String((c&&c.cUrl)||'').trim().replace(/\/+$/,'').replace(/\/(chat|ping)$/,''); if(u&&!/^https:\/\//i.test(u)) u='https://'+u; return u; }catch(e){ return ''; } };
  function oralOk(pid,ex){ try{ return on()&&!!cUrl()&&window.TM_VOICE&&TM_VOICE.stt&&window.TM_TUTOR&&TM_TUTOR.can&&TM_TUTOR.can(pid,ex)&&mat(pid,ex.id).T.length>0; }catch(e){ return false; } }
  function oralBtn(){
    const all=$('upAll'); let b=$('t15Oral');
    const P=prof(), ex=exam(), ok=all&&P&&ex&&KIDS.indexOf(P.id)>=0&&oralOk(P.id,ex);
    if(!ok){ if(b) b.remove(); return; }
    const host=all.closest('.tx-card'); if(!host) return;
    if(b&&b.dataset.ex===ex.id&&b.isConnected) return;
    if(b) b.remove();
    b=document.createElement('button'); b.type='button'; b.id='t15Oral'; b.className='tx-next sec'; b.dataset.ex=ex.id;
    b.textContent='🗣️ מבחן בעל-פה (2 דק׳)'; b.onclick=()=>oralPick(P.id,ex);
    host.appendChild(b);
  }
  function oralPick(pid,ex){
    const {T}=mat(pid,ex.id);
    const B=ov('🗣️ מבחן בעל-פה');
    B.innerHTML='<div class="t15-card"><p class="t15-big">על מה לספר?</p><p class="t15-note">בוחרים נושא ומסבירים בקול, כמו למורה.</p><div class="t15-g">'+
      T.slice(0,10).map((t,i)=>'<button type="button" class="t15-b" data-i="'+i+'">'+E(t.t)+'</button>').join('')+'</div></div>';
    B.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>oralRec(pid,ex,T[+b.dataset.i]));
  }
  async function oralRec(pid,ex,t){
    const B=ov('🗣️ '+E(t.t));
    B.innerHTML='<div class="t15-card" style="text-align:center"><p class="t15-big">ספרי כל מה שאת יודעת</p><p class="t15-note">לוחצים, מדברים, ולוחצים שוב כשמסיימים.</p>'+
      '<button type="button" class="t15-mic" id="t15Mic" aria-label="להתחיל לדבר">🎤</button><div class="t15-time" id="t15T">2:00</div></div>';
    const R={chunks:[],parts:[],cur:[],curN:0,t0:0,done:false};
    const mic=$('t15Mic');
    let ctx=null, stream=null, node=null, src=null, iv=null;
    const stopAll=()=>{ try{ clearInterval(iv); }catch(e){} try{ node&&(node.port.onmessage=null); src&&src.disconnect(); }catch(e){} try{ stream&&stream.getTracks().forEach(x=>x.stop()); }catch(e){} try{ ctx&&ctx.close(); }catch(e){} };
    onClose=()=>{ R.done=true; stopAll(); };
    const cut=()=>{ if(R.cur.length){ R.parts.push(wav(R.cur)); R.cur=[]; R.curN=0; } };
    const finish=()=>{ if(R.done) return; R.done=true; stopAll(); onClose=null; cut(); oralCheck(pid,ex,t,R.parts); };
    mic.onclick=async()=>{
      if(R.t0){ finish(); return; }
      try{ ctx=new (window.AudioContext||window.webkitAudioContext)(); if(ctx.state==='suspended') await ctx.resume();
        stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
        const url=URL.createObjectURL(new Blob([WORKLET],{type:'application/javascript'})); await ctx.audioWorklet.addModule(url);
        src=ctx.createMediaStreamSource(stream); node=new AudioWorkletNode(ctx,'tm-oral',{processorOptions:{t:RATE}});
        node.port.onmessage=ev=>{ if(R.done) return; R.cur.push(ev.data); R.curN+=ev.data.length; if(R.curN>=RATE*PART_MS/1000) cut(); };
        src.connect(node);
      }catch(e){ stopAll(); B.querySelector('.t15-note').textContent='צריך לאשר את המיקרופון 🎤 ואז לנסות שוב'; return; }
      R.t0=Date.now(); mic.classList.add('rec'); mic.textContent='✋'; mic.setAttribute('aria-label','סיימתי');
      iv=setInterval(()=>{ const left=Math.max(0,ORAL_MS-(Date.now()-R.t0)), s=Math.ceil(left/1000); const el=$('t15T'); if(el) el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); if(left<=0) finish(); },250);
    };
  }
  async function oralCheck(pid,ex,t,parts){
    const B=ov('🗣️ '+E(t.t));
    B.innerHTML='<div class="t15-card" style="text-align:center"><p class="t15-big">רגע, אני מקשיבה למה שאמרת… 👂</p></div>';
    let said='';
    for(const p of parts){ try{ const x=await TM_VOICE.stt(p,cUrl()); if(x) said+=(said?' ':'')+x; }catch(e){} }
    if(!said.trim()){ B.innerHTML='<div class="t15-card"><p class="t15-big">לא שמעתי כלום 🙉</p><p class="t15-note">אולי המיקרופון היה רחוק. ננסה שוב?</p><div class="t15-g"><button type="button" class="t15-b pri" id="t15Re">🎤 לנסות שוב</button></div></div>'; $('t15Re').onclick=()=>oralRec(pid,ex,t); return; }
    const nm=NM[pid]||'';
    const sys='את בודקת מבחן בעל-פה של '+nm+', ילדה בבית ספר. מדברים איתה בלשון נקבה, בעברית פשוטה וחמה, משפטים קצרים. התמלול אוטומטי ולפעמים משבש מילים — תביני לפי ההקשר ואל תעני על שגיאות תמלול. בודקים רק מול החומר.\n'+
      'החזירי JSON בלבד, בלי שום טקסט מסביב: {"ok":["עד 4 דברים נכונים שהיא אמרה, במילים קצרות"],"miss":["עד 3 דברים חשובים מהחומר שהיא לא אמרה"],"bad":["עד 2 דברים לא מדויקים שאמרה, ומה נכון"],"tip":"משפט עידוד אחד קצר"}';
    const ask='הנושא: '+t.t+'\n\nהחומר:\n'+t.ex.slice(0,6000)+(t.tip?'\nטריק לזכור: '+t.tip:'')+'\n\nמה שהיא אמרה (תמלול):\n'+said.slice(0,4000);
    let J=null;
    try{ const r=await fetch(cUrl()+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sys,msgs:[{role:'user',text:ask}],stream:false,max:600})});
      const j=r.ok?await r.json():null, tx=j&&j.content&&j.content[0]&&j.content[0].text||''; const m=String(tx).match(/\{[\s\S]*\}/); J=m?JSON.parse(m[0]):null; }catch(e){ J=null; }
    if(!J){ B.innerHTML='<div class="t15-card"><p class="t15-big">לא הצלחתי לבדוק עכשיו 😕</p><p class="t15-note">נסי שוב עוד מעט.</p></div>'; return; }
    const li=a=>(Array.isArray(a)?a:[]).filter(Boolean).slice(0,4).map(x=>'<li>'+E(x)+'</li>').join('');
    const nOk=(J.ok||[]).length; nOk?right():null; if(nOk>=3) confetti();
    B.innerHTML='<div class="t15-card t15-r">'+
      (li(J.ok)?'<h4>✅ מה אמרת נכון</h4><ul>'+li(J.ok)+'</ul>':'')+
      (li(J.miss)?'<h4>➕ מה עוד חשוב להגיד</h4><ul>'+li(J.miss)+'</ul>':'')+
      (li(J.bad)?'<h4>⚠️ לבדוק שוב</h4><ul>'+li(J.bad)+'</ul>':'')+
      (J.tip?'<span class="t15-tip">💬 '+E(J.tip)+'</span>':'')+'</div>'+
      '<div class="t15-g two"><button type="button" class="t15-b pri" id="t15Re">🎤 עוד פעם</button><button type="button" class="t15-b" id="t15Ot">📚 נושא אחר</button></div>';
    $('t15Re').onclick=()=>oralRec(pid,ex,t); $('t15Ot').onclick=()=>oralPick(pid,ex);
    try{ if(typeof tSess==='function') tSess('oral',nOk,Math.max(nOk,nOk+(J.miss||[]).length)); }catch(e){}
  }

  /* ======================= 3. 💡 הטיפ של זיו ======================= */
  const ZT={};   /* id -> doc */
  (function sub(n){ const D=dbx(); if(!D){ if(n<120) setTimeout(()=>sub(n+1),1000); return; }
    try{ D.collection('ztip').onSnapshot(s=>{ try{ for(const k in ZT) delete ZT[k]; (s.docs||[]).map(d=>d.data&&d.data()).filter(Boolean).forEach(o=>{ if(o.kind==='ztip'&&o.id&&!o.del) ZT[o.id]=o; }); ztCard(); }catch(e){} },()=>{}); }catch(e){} })(0);
  const norm=t=>String(t||'').replace(/[֑-ׇ]/g,'').replace(/\s+/g,' ').trim();
  function tipFor(pid,tp){ const n=norm(tp); const L=Object.values(ZT).filter(o=>o.to===pid&&norm(o.tp)===n).sort((a,b)=>b.at-a.at); return L[0]||null; }
  /* אצל האחות: בהרחבה אחרי תשובה (moreHtml) — עוטפים את TM_UP.more */
  (function hook(n){ if(!window.TM_UP||!TM_UP.more){ if(n<60) setTimeout(()=>hook(n+1),500); return; }
    const _m=TM_UP.more;
    TM_UP.more=function(key){ const M=_m.apply(this,arguments)||{}; try{ const P=prof(); if(!on()||!P||P.id==='ziv') return M;
      const tp=(M&&M.tp)||tpOfKey(key); const z=tp&&tipFor(P.id,tp);
      if(z){ return Object.assign({},M,{tip:(M.tip?M.tip+' · ':'')+'💡 הטיפ של זיו: '+z.txt}); } }catch(e){} return M; };
  })(0);
  function tpOfKey(key){ try{ const m=String(key||'').match(/^up:([^:]+):(\d+):/); if(!m) return '';
    let r=(window.TM_UP_BUILTIN||[]).find(x=>x.id===m[1]);
    if(!r){ const P=prof(), ex=exam(); if(P&&ex&&window.TM_UP&&TM_UP.ready) r=(TM_UP.ready(P.id,ex.id)||[]).find(x=>x.id===m[1]); }
    const t=r&&r.mat&&r.mat.topics&&r.mat.topics[+m[2]]; return t?t.t:''; }catch(e){ return ''; } }
  /* אצל זיו: כרטיס בלשונית "לומדת" */
  function sisTopics(){
    const out=[];
    KIDS.filter(p=>p!=='ziv').forEach(p=>{ let L=[]; try{ L=(EXAMS[p]||[]).filter(x=>!(typeof isArch==='function'&&isArch(x))); }catch(e){}
      L.forEach(ex=>{ mat(p,ex.id).T.forEach(t=>{ if(!out.some(o=>o.to===p&&norm(o.tp)===norm(t.t))) out.push({to:p,ex:ex.id,tp:t.t}); }); }); });
    return out;
  }
  function ztCard(){
    const P=prof(), w=$('txTiles'); let el=$('zTipCard');
    if(!on()||!P||P.id!=='ziv'||!w){ if(el) el.remove(); return; }
    const n=sisTopics().length; if(!n){ if(el) el.remove(); return; }
    if(!el||el.parentNode!==w){ if(el) el.remove(); el=document.createElement('button'); el.type='button'; el.id='zTipCard'; el.onclick=ztOpen; w.appendChild(el); }
    const mine=Object.values(ZT).length;
    const h='<span class="i">💡</span><span>טיפ לאחיות<small>'+(mine?'כתבת '+mine+' טיפים. האחיות רואות אותם 💛':'את כבר למדת את זה. תני להן טריק!')+'</small></span>';
    if(el._h!==h){ el._h=h; el.innerHTML=h; }
  }
  (window.TM_HUBQ=window.TM_HUBQ||[]).push([72,ztCard]);
  function ztOpen(){
    const L=sisTopics();
    const B=ov('💡 טיפ לאחיות');
    B.innerHTML='<div class="t15-card"><p class="t15-big">על מה לתת טריק?</p><p class="t15-note">נושאים שהאחיות לומדות עכשיו.</p><div class="t15-g">'+
      L.slice(0,24).map((x,i)=>{ const z=tipFor(x.to,x.tp); return '<button type="button" class="t15-b" data-i="'+i+'">'+E(NM[x.to])+' · '+E(x.tp)+(z?' ✓':'')+'</button>'; }).join('')+'</div></div>';
    B.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>ztWrite(L[+b.dataset.i]));
  }
  function ztWrite(x){
    const z=tipFor(x.to,x.tp);
    const B=ov('💡 טיפ ל'+E(NM[x.to]));
    B.innerHTML='<div class="t15-card"><p class="t15-big">'+E(x.tp)+'</p><p class="t15-note">טריק קצר שעזר לך לזכור.</p>'+
      '<textarea class="t15-ta" id="t15Ta" maxlength="140" placeholder="למשל: ראשי תיבות, חרוז, דמיון…">'+E(z?z.txt:'')+'</textarea>'+
      '<div class="t15-g two" style="margin-top:10px"><button type="button" class="t15-b pri" id="t15Sv">💛 לשלוח</button><button type="button" class="t15-b" id="t15Bk">חזרה</button></div></div>';
    $('t15Bk').onclick=ztOpen;
    $('t15Sv').onclick=async()=>{ const txt=($('t15Ta').value||'').replace(/\s+/g,' ').trim().slice(0,140); if(txt.length<3) return;
      const id=(z&&z.id)||('z'+Date.now().toString(36)), o={kind:'ztip',id,from:'ziv',to:x.to,ex:x.ex,tp:x.tp,txt,at:Date.now()};
      ZT[id]=o; const D=dbx(); if(D) try{ await D.doc('ztip/'+id).set(o); }catch(e){}
      confetti(); toast('💡 '+E(NM[x.to])+' תראה את הטיפ שלך!',2600); ztOpen(); };
  }
  /* הורים: רשימת הטיפים + מחיקה (באזור ההורים) */
  (function parBtn(){
    if(typeof window.showDash!=='function'){ setTimeout(parBtn,800); return; }
    const _sd=window.showDash;
    window.showDash=function(){ const p=_sd.apply(this,arguments);
      const add=()=>{ const top=document.querySelector('#parentBox .dash-top'); if(top&&!$('dZt')&&Object.keys(ZT).length){ const b=document.createElement('button'); b.type='button'; b.id='dZt'; b.textContent='💡 הטיפים של זיו'; b.onclick=ztPar; top.appendChild(b); } };
      add(); setTimeout(add,1500); return p; };
  })();
  function ztPar(){
    const B=ov('💡 הטיפים של זיו');
    const L=Object.values(ZT).sort((a,b)=>b.at-a.at);
    B.innerHTML='<div class="t15-card">'+(L.length?L.map(o=>'<p style="margin:0 0 10px"><b>'+E(NM[o.to])+' · '+E(o.tp)+'</b><br>'+E(o.txt)+'<br><button type="button" class="t15-b" style="min-height:40px;margin-top:4px" data-del="'+E(o.id)+'">🗑️ למחוק</button></p>').join(''):'<p class="t15-note">עוד אין טיפים.</p>')+'</div>';
    B.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{ const o=ZT[b.dataset.del]; if(!o) return; delete ZT[o.id]; const D=dbx(); if(D) try{ await D.doc('ztip/'+o.id).set(Object.assign({},o,{del:true})); }catch(e){} ztPar(); });
  }

  /* ======================= 4. 👨 בחני את אבא ======================= */
  function dadBtn(){
    const all=$('upAll'); let b=$('t15Dad');
    const P=prof(), ex=exam(), ok=on()&&all&&P&&ex&&KIDS.indexOf(P.id)>=0&&mat(P.id,ex.id).Q.length>=5;
    if(!ok){ if(b) b.remove(); return; }
    const host=all.closest('.tx-card'); if(!host) return;
    if(b&&b.dataset.ex===ex.id&&b.isConnected) return;
    if(b) b.remove();
    b=document.createElement('button'); b.type='button'; b.id='t15Dad'; b.className='tx-next sec'; b.dataset.ex=ex.id;
    b.textContent='👨 לתרגל: לבחון את אבא'; b.onclick=()=>dadStart(P.id,ex);
    host.appendChild(b);
  }
  function dadStart(pid,ex){
    const Q=shuf(mat(pid,ex.id).Q).slice(0,10).map(q=>Object.assign({},q,{o:shuf(q.o)}));
    const S={i:0,dad:0,me:0};
    const B=ov('👨 בחני את אבא');
    B.innerHTML='<div class="t15-card" style="text-align:center"><p class="t15-big">היום את המורה! 👩‍🏫</p><p class="t15-note">תני לאבא את הטלפון. הוא עונה, ואת מחליטה אם הוא צדק.</p><div class="t15-g"><button type="button" class="t15-b pri" id="t15Go">להתחיל ←</button></div></div>';
    $('t15Go').onclick=()=>step();
    function step(){
      if(S.i>=Q.length) return end();
      const q=Q[S.i];
      B.innerHTML='<p class="t15-note">שאלה '+(S.i+1)+' מתוך '+Q.length+' · 👨 אבא עונה</p><div class="t15-card"><p class="t15-big">'+GB(q.q)+'</p>'+(q.pic?'<div class="tm-pic">'+q.pic+'</div>':'')+'<div class="t15-g">'+q.o.map((o,k)=>'<button type="button" class="t15-b" data-k="'+k+'">'+GB(o)+'</button>').join('')+'</div></div>';
      B.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>judge(q,q.o[+b.dataset.k],b));
    }
    function judge(q,ans,btn){
      B.querySelectorAll('[data-k]').forEach(b=>b.disabled=true); btn.style.outline='3px solid #2B4A8C';
      const dadOk=ans===q.c;
      const box=document.createElement('div'); box.className='t15-card';
      box.innerHTML='<p class="t15-big">👩‍🏫 אבא ענה: '+E(ans)+'</p><p class="t15-note">הוא צדק?</p><div class="t15-g two"><button type="button" class="t15-b" data-j="1">✅ צדק</button><button type="button" class="t15-b" data-j="0">❌ טעה</button></div>';
      B.appendChild(box); box.scrollIntoView({block:'nearest',behavior:'smooth'});
      box.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{
        box.querySelectorAll('[data-j]').forEach(x=>x.disabled=true);
        const said=b.dataset.j==='1', good=said===dadOk; if(dadOk) S.dad++; if(good){ S.me++; right(); } else wrong();
        b.classList.add(good?'ok':'no');
        B.querySelectorAll('[data-k]').forEach(x=>{ if(q.o[+x.dataset.k]===q.c) x.classList.add('ok'); });
        const r=document.createElement('div'); r.className='t15-card';
        r.innerHTML='<p class="t15-big">'+(good?'נכון! בדקת טוב 🌟':'אופס! בדקי שוב 🔍')+'</p><p>התשובה הנכונה: <b>'+E(q.c)+'</b></p>'+(dadOk?'':'<p class="t15-note">עכשיו תסבירי לאבא למה 💬</p>')+
          '<div class="t15-g"><button type="button" class="t15-b pri" id="t15Nx">'+(S.i+1<Q.length?'הבאה ←':'לסיום 🏁')+'</button></div>';
        B.appendChild(r); r.scrollIntoView({block:'nearest',behavior:'smooth'});
        $('t15Nx').onclick=()=>{ S.i++; step(); };
      });
    }
    function end(){
      if(S.me>=8) confetti();
      B.innerHTML='<div class="t15-card" style="text-align:center"><p class="t15-big">👨 אבא: '+S.dad+' מתוך '+Q.length+'</p><p class="t15-big">👩‍🏫 את בדקת נכון: '+S.me+' מתוך '+Q.length+'</p><p class="t15-note">'+(S.me>=8?'מורה מעולה! 🏆':'עוד סבב — ותהיי מורה מושלמת 💪')+'</p>'+
        '<div class="t15-g two"><button type="button" class="t15-b pri" id="t15Ag">🔄 עוד סבב</button><button type="button" class="t15-b" id="t15Bk">חזרה</button></div></div>';
      $('t15Ag').onclick=()=>dadStart(pid,ex); $('t15Bk').onclick=closeOv;
      try{ if(typeof tSess==='function') tSess('dadq',S.me,Q.length); }catch(e){}
    }
  }

  /* ======================= 5. 📏 ציר מספרים לשברים (בנוסף לפיצה) ======================= */
  /* בחיבור ובחיסור מספרים מעורבים: ברמז 💡 מופיע ציר — איפה מתחילים, וחץ של הקפיצה. בלי המספר של הסוף. */
  function nlPic(S,J,d){   /* S = נקודת ההתחלה בחלקים של 1/d, J = הקפיצה (+/−) */
    const E2=S+J, hi=Math.ceil(Math.max(S,E2)/d), lo=Math.floor(Math.min(S,E2)/d);
    if(hi-lo>6||d>12||hi-lo<1) return '';
    const W=300, x0=14, x1=W-14, n=(hi-lo)*d, X=u=>x0+(u-lo*d)/n*(x1-x0);   /* כמו בספר החשבון: 0 משמאל, גדל ימינה */
    let t='';
    for(let u=lo*d;u<=hi*d;u++){ const whole=u%d===0, x=X(u).toFixed(1);
      t+='<line x1="'+x+'" y1="'+(whole?30:35)+'" x2="'+x+'" y2="'+(whole?50:45)+'" stroke="#5A4A33" stroke-width="'+(whole?2:1)+'"/>';
      if(whole) t+='<text x="'+x+'" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#3A2E22">'+(u/d)+'</text>'; }
    const xs=X(S), xe=X(E2), mid=(xs+xe)/2;
    t+='<path d="M'+xs.toFixed(1)+' 34 Q'+mid.toFixed(1)+' '+(Math.abs(xe-xs)>60?2:14)+' '+xe.toFixed(1)+' 34" fill="none" stroke="#E8590C" stroke-width="2.4" stroke-dasharray="5 4"/>'+
       '<circle cx="'+xe.toFixed(1)+'" cy="40" r="5" fill="#fff" stroke="#E8590C" stroke-width="2.4"/>'+
       '<circle cx="'+xs.toFixed(1)+'" cy="40" r="6" fill="#2B6CB0"/>';
    return '<div class="nl-pic" style="margin:10px 0 2px"><div style="font-size:.92rem;margin:0 0 4px">📏 על הציר: הנקודה הכחולה היא המספר הראשון. כל קו קטן = חלק אחד. '+(J>=0?'קופצים קדימה':'קופצים אחורה')+' '+Math.abs(J)+' חלקים — איפה נוחתים?</div>'+
      '<svg viewBox="0 0 '+W+' 74" width="100%" style="max-width:420px;display:block;background:#F4F8FF;border:1px solid #CFE0F5;border-radius:12px" role="img" aria-label="ציר מספרים">'+
      '<line x1="'+x0+'" y1="40" x2="'+x1+'" y2="40" stroke="#5A4A33" stroke-width="2"/>'+t+'</svg></div>';
  }
  (function nl(n){
    let M=null; try{ M=(typeof MTY!=='undefined')?MTY:null; }catch(e){ M=null; }
    if(!M||!M.amA){ if(n<60) setTimeout(()=>nl(n+1),500); return; }
    [['amA',1],['amArrow',1],['smA',-1],['smB',-1],['smP',-1]].forEach(([k,sg])=>{ const T=M[k]; if(!T||typeof T.build!=='function'||T._nl) return;
      const b=T.build; T._nl=1;
      T.build=function(p){ const it=b.apply(this,arguments);
        try{ if(on()&&it&&it.hint&&p&&p.d){ const S0=(p.w1||0)*p.d+(p.a||0), J=sg*((p.w2||0)*p.d+(p.c||0)); const pic=nlPic(S0,J,p.d); if(pic) it.hint+=pic; } }catch(e){}
        return it; }; });
  })(0);

  /* במסך בחינה מהצ׳אט — באותו פריים כמו שאר הכפתורים (TM_UPQ, tm-side.js) */
  (window.TM_UPQ=window.TM_UPQ||[]).push(()=>{ try{ oralBtn(); }catch(e){} try{ dadBtn(); }catch(e){} });

  window.TM_1512={on,mat,tipFor,clap,oralPick,dadStart,ztOpen};
})();
