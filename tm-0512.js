/* ================================================================
   teach-me — 👥 ישיבת צוות 5.12.2026 (אושר ע״י ההורה ב-8.12, הכול)
   1. 🕎 חנוכייה במקום הרצף (שירה): בחנוכה, לילדה עם בחינה ב-14 הימים הקרובים.
      כל יום עם 5 שאלות לפחות = נר. 8 נרות (או נר ביום האחרון של החג) = 🎁 תיבת הפתעה.
      בלי כפתור חדש. אחרי החג נעלמת לבד.
   2. 📝 מבחן חזרה מודפס לאביב (ד״ר נועה): באזור ההורים. 20 תרגילים כמו בדפי החזרה,
      שברים כמו במחברת, ודף תשובות נפרד להורים. PDF דרך TM_PDF.
   3. 🙋 "לא הבנתי" (פרופ׳ אריאל): כפתור קטן ליד "הבאה" אחרי תשובה שגויה, רק בטלפון של הילדה.
      נשמר ב-help/<id>. ההורים: פס במסך הפתיחה + התראה לטלפון (scripts/news.mjs).
   4. 🕯️ שקט בשבת — בשרתים בלבד (scripts/shabbat.mjs).
   ================================================================ */
(function(){
  const $=id=>document.getElementById(id);
  const lg=k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } };
  const ls=(k,v)=>{ try{ if(v==null) localStorage.removeItem(k); else localStorage.setItem(k,v); }catch(e){} };
  const E=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const KIDS=['aviv','roni','hili','ziv'], NM={aviv:'אביב',roni:'רוני',hili:'הילי',ziv:'זיו'};
  const prof=()=>{ try{ return (typeof PROFILE!=='undefined'&&PROFILE)?PROFILE:null; }catch(e){ return null; } };
  const curPid=()=>{ const P=prof(); return P?P.id:null; };
  const lockPid=()=>{ const l=lg('tm_lock'); return KIDS.indexOf(l)>=0?l:null; };
  const dk=t=>{ const d=new Date(t||Date.now()); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
  const addDk=(s,n)=>{ const [y,m,d]=s.split('-').map(Number); return dk(new Date(y,m-1,d+n,12).getTime()); };
  const X=()=>window.TM_PLAYX||{};
  const toast=(h,ms)=>{ try{ X().toast(h,ms); }catch(e){} };
  const confetti=()=>{ try{ X().confetti(); }catch(e){} };
  const dbx=()=>{ try{ return (typeof DB!=='undefined'&&DB)?DB:null; }catch(e){ return null; } };
  const ended=()=>{ try{ return JSON.parse(lg('tm_ended')||'{}')||{}; }catch(e){ return {}; } };
  function actEx(pid){ try{ const END=ended(); return (EXAMS[pid]||[]).filter(x=>!isArch(x)&&!END[x.id]); }catch(e){ return []; } }
  const dateOf=id=>{ try{ return DATES[id]||null; }catch(e){ return null; } };

  const css=document.createElement('style');
  css.textContent=`
#tmChag{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:0 0 12px;padding:10px 14px;border-radius:16px;border:2px solid #9BB7E6;background:#EEF4FF;font-family:'Heebo',sans-serif;color:#22304A;text-align:start;}
#tmChag .hk{display:flex;align-items:flex-end;gap:3px;flex-shrink:0;direction:ltr;padding-bottom:4px;border-bottom:3px solid #C9A227;}
#tmChag .cn{width:6px;height:20px;border-radius:2px;background:#C9D6EE;position:relative;}
#tmChag .cn.sh{height:28px;}
#tmChag .cn.on{background:#F4F0E6;box-shadow:0 0 0 1px #E2D7BF;}
#tmChag .cn.on::before{content:'';position:absolute;left:50%;top:-11px;width:8px;height:11px;margin-left:-4px;border-radius:50% 50% 45% 45%;background:radial-gradient(circle at 50% 70%,#FFE27A,#FF9A1F 70%);animation:chFl 1.4s ease-in-out infinite;}
#tmChag .tx{font-weight:800;font-size:1rem;line-height:1.35;}
#tmChag .tx small{display:block;font-weight:600;font-size:.85rem;opacity:.8;}
@keyframes chFl{50%{transform:scale(1.12,.92);}}
@media (prefers-reduced-motion: reduce){#tmChag .cn.on::before{animation:none;}}
.tm-help{display:block;margin:8px auto 0;padding:6px 14px;border-radius:999px;border:1.5px solid #B9A6E6;background:#F5F0FF;color:#4B3A8C;font:700 .92rem 'Heebo',sans-serif;cursor:pointer;touch-action:manipulation;}
.tm-help[disabled]{opacity:.8;cursor:default;}
.gq-help{display:block;width:100%;margin:0 0 10px;padding:10px 14px;border-radius:14px;border:2px solid #8E7CD6;background:#F3EFFF;color:#2B2B33;font:800 1rem 'Heebo',sans-serif;text-align:start;cursor:pointer;}
#tmHelpOv{position:fixed;inset:0;z-index:92;background:rgba(20,14,40,.55);display:flex;align-items:flex-end;justify-content:center;font-family:'Heebo',sans-serif;}
#tmHelpOv .bx{background:#fff;width:100%;max-width:520px;max-height:82vh;overflow:auto;border-radius:20px 20px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px));box-sizing:border-box;color:#2B2B33;}
#tmHelpOv h3{margin:0 0 10px;font-size:1.2rem;}
#tmHelpOv .it{border:1.5px solid #E4DDF5;border-radius:14px;padding:10px 12px;margin:0 0 10px;}
#tmHelpOv .it p{margin:0 0 4px;line-height:1.45;}
#tmHelpOv .it small{color:#666;}
#tmHelpOv .it button,#tmHelpOv .cl{font:700 .95rem 'Heebo',sans-serif;padding:8px 14px;border-radius:999px;border:0;background:#6B4FB8;color:#fff;cursor:pointer;margin-top:4px;}
#tmHelpOv .cl{background:#EEE;color:#333;display:block;width:100%;margin-top:6px;}
`;
  document.head.appendChild(css);

  /* =========================================================
     1. 🕎 חנוכייה במקום הרצף
     ========================================================= */
  const CH0='2026-12-04', CH1='2026-12-12', NEED=5, MAXN=8;
  const chagOn=()=>{ const t=dk(); return t>=CH0&&t<=CH1; };
  function soonEx(pid){
    const t=dk(), lim=addDk(t,14);
    return actEx(pid).filter(x=>{ const d=dateOf(x.id); return d&&d>=t&&d<=lim; }).sort((a,b)=>dateOf(a.id)<dateOf(b.id)?-1:1)[0]||null;
  }
  function info(pid){
    if(KIDS.indexOf(pid)<0||!chagOn()||!soonEx(pid)) return null;
    const M=new Map(); let L=[];
    try{ L=window.TM_SMART&&TM_SMART.allLog?TM_SMART.allLog(pid):[]; }catch(e){}
    L.forEach(e=>{ if(!e||(e.g==='explain'&&!e.ok)) return; const d=dk(e.t); if(d<CH0||d>CH1) return; M.set(d,(M.get(d)||0)+1); });
    let n=0; M.forEach(v=>{ if(v>=NEED) n++; });
    const today=M.get(dk())||0;
    return {n:Math.min(MAXN,n),today,lit:today>=NEED,last:dk()===CH1};
  }
  function candles(n){
    let h='';
    for(let i=0;i<9;i++){ if(i===4){ h+='<i class="cn sh on"></i>'; continue; } const k=i<4?i:i-1; h+='<i class="cn'+((MAXN-1-k)<n?' on':'')+'"></i>'; }
    return '<span class="hk" aria-hidden="true">'+h+'</span>';
  }
  function chagCard(){
    const P=prof(), w=$('txTiles'); let el=$('tmChag');
    const I=P&&w?info(P.id):null;
    if(!I){ if(el) el.remove(); return; }
    if(!el||el.parentNode!==w){ if(el) el.remove(); el=document.createElement('div'); el.id='tmChag'; el.className='tp-chip chag'; const a=$('tmPlay')||w.querySelector('.st-bar'); if(a) a.after(el); else w.prepend(el); }
    const sub=I.lit?'הנר של היום דולק! 🔥':'עוד '+(NEED-I.today)+' שאלות — והנר של היום נדלק';
    const h=candles(I.n)+'<span class="tx">🕎 החנוכייה שלי · '+I.n+' מתוך 8 🎁<small>'+sub+'</small></span>';
    if(el._h!==h){ el._h=h; el.innerHTML=h; }
    chagPrize(P.id,I);
  }
  function chagPrize(pid,I){
    if(lockPid()&&lockPid()!==pid) return;
    const kn='tm_chag_n_'+pid, was=+(lg(kn)||0);
    if(I.n>was){ ls(kn,String(I.n)); if(was||I.lit){ confetti(); toast('🕯️ הדלקת נר!<br><small>'+I.n+' נרות בחנוכייה שלך</small>',3500); } }
    const kg='tm_chag_gift_'+pid+'_'+CH1;
    if(lg(kg)||!(I.n>=MAXN||(I.last&&I.lit))) return;
    ls(kg,'1');
    let tries=0; (function wait(){ if(++tries>60) return; if($('tmCel')||$('tmChest')||$('tmSleep')||tries<4){ setTimeout(wait,500); return; } if(curPid()!==pid) return;
      try{ X().chest(pid,Math.max(16,I.today)); }catch(e){} })();
  }
  window.TM_CHAG={info,gate(pid){ const I=info(pid); return I&&I.n?'🕎'+I.n:''; }};
  let chT=0;
  (window.TM_HUBQ=window.TM_HUBQ||[]).push([60,()=>chagCard()]);
  (function watch(){ const hb=$('hubBox'); if(!hb){ setTimeout(watch,800); return; }
    new MutationObserver(()=>{ if(!chT) chT=setTimeout(()=>{ chT=0; try{ chagCard(); }catch(e){} },160); }).observe(hb,{childList:true,subtree:true}); })();
  setInterval(()=>{ try{ chagCard(); }catch(e){} },30000);

  /* =========================================================
     3. 🙋 "לא הבנתי" — אחרי תשובה שגויה, רק בטלפון של הילדה
     ========================================================= */
  const HELP_MAX=6;
  const helpLeft=pid=>HELP_MAX-(+(lg('tm_help_'+pid+'_'+dk())||0));
  let last=null;
  const _tr=window.tRec;
  if(typeof _tr==='function') window.tRec=function(game,it,ok){
    const r=_tr.apply(this,arguments);
    try{
      last=null;
      const pid=curPid();
      if(!ok&&game!=='pre'&&KIDS.indexOf(pid)>=0&&lockPid()===pid){
        let e=null; try{ const L=stLoad(pid).log; e=L[L.length-1]; }catch(_){}
        if(e&&e.x){ last={pid,e}; setTimeout(placeHelp,380); }
      }
    }catch(e){}
    return r;
  };
  function placeHelp(){
    if(!last) return; const {pid,e}=last;
    if(helpLeft(pid)<=0) return;
    const nb=[...document.querySelectorAll('#txNext,.m-fb.bad .m-next,#nextBtn')].find(b=>b.offsetParent!==null);
    if(!nb||(nb.previousElementSibling&&nb.previousElementSibling.classList.contains('tm-help'))) return;
    const b=document.createElement('button'); b.type='button'; b.className='tm-help'; b.textContent='🙋 לא הבנתי, תסבירו לי';
    nb.before(b);
    b.onclick=async()=>{
      if(b.disabled) return; b.disabled=true;
      ls('tm_help_'+pid+'_'+dk(),String(HELP_MAX-helpLeft(pid)+1));
      const r={kind:'help',id:pid+'_'+Date.now().toString(36),pid,x:String(e.x||'').slice(0,170),a:e.a||'',c:e.c||'',tp:e.tp||'',ex:e.ex||'',at:Date.now(),st:'wait'};
      HL[r.id]=r; hlSave();
      let ok=false; const D=dbx(); if(D){ try{ await D.doc('help/'+r.id).set(r); ok=true; }catch(_){} }
      b.textContent=ok?'✅ שלחתי לאבא ואמא. הם יסבירו לך 💜':'✅ נשמר — יישלח כשיהיה אינטרנט';
    };
  }

  /* ---------- 🙋 אצל ההורים: פס במסך הפתיחה + רשימה ---------- */
  let HL={}; try{ HL=JSON.parse(lg('tm_help')||'{}')||{}; }catch(e){}
  const hlSave=()=>ls('tm_help',JSON.stringify(HL));
  (function sub(n){ const D=dbx(); if(!D){ if(n<120) setTimeout(()=>sub(n+1),1000); return; }
    try{ D.collection('help').onSnapshot(s=>{ try{
      (s.docs||[]).map(d=>d.data&&d.data()).filter(Boolean).forEach(o=>{ if(o.kind==='help'&&o.id) HL[o.id]=o; });
      hlSave(); helpGate(); if($('tmHelpOv')) openHelp(); }catch(e){} },()=>{}); }catch(e){} })(0);
  const waiting=()=>Object.values(HL).filter(r=>r.st==='wait'&&Date.now()-(+r.at||0)<7*864e5).sort((a,b)=>b.at-a.at);
  function helpGate(){
    const gate=$('gate'); if(!gate||lockPid()) return;
    const W=waiting(); let b=$('gqHelp');
    if(!W.length){ if(b) b.remove(); return; }
    if(!b){ b=document.createElement('button'); b.type='button'; b.id='gqHelp'; b.className='gq-help'; b.onclick=openHelp; const row=gate.querySelector('.gate-row'); if(row) row.before(b); else return; }
    const who=[...new Set(W.map(r=>NM[r.pid]))].join(' ו');
    const t='🙋 '+who+' לא '+(new Set(W.map(r=>r.pid)).size>1?'הבינו':'הבינה')+' '+(W.length===1?'שאלה':W.length+' שאלות')+' — לראות';
    if(b.textContent!==t) b.textContent=t;
  }
  function openHelp(){
    let o=$('tmHelpOv'); if(!o){ o=document.createElement('div'); o.id='tmHelpOv'; o.setAttribute('role','dialog'); o.setAttribute('aria-modal','true'); document.body.appendChild(o);
      o.addEventListener('click',ev=>{ if(ev.target===o) o.remove(); }); }
    const W=waiting();
    const t=at=>{ const d=new Date(at); return d.getDate()+'.'+(d.getMonth()+1)+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); };
    o.innerHTML='<div class="bx"><h3>🙋 שאלות שלא הבינו</h3>'+(W.length?W.map(r=>'<div class="it"><p><b>'+E(NM[r.pid])+'</b> <small>· '+t(r.at)+(r.tp?' · '+E(r.tp):'')+'</small></p><p>'+E(r.x)+'</p>'+
      (r.a?'<p>✗ ענתה: <b>'+E(r.a)+'</b></p>':'')+(r.c?'<p>✓ הנכון: <b>'+E(r.c)+'</b></p>':'')+'<button type="button" data-done="'+E(r.id)+'">✔ הסברתי לה</button></div>').join(''):'<p>אין שאלות שמחכות 👍</p>')+
      '<button type="button" class="cl">סגירה</button></div>';
    o.querySelector('.cl').onclick=()=>o.remove();
    o.querySelectorAll('[data-done]').forEach(b=>b.onclick=async()=>{
      const r=HL[b.dataset.done]; if(!r) return; const nr=Object.assign({},r,{st:'done',at2:Date.now()}); HL[r.id]=nr; hlSave();
      const D=dbx(); if(D){ try{ await D.doc('help/'+r.id).set(nr); }catch(e){} }
      helpGate(); openHelp();
    });
  }
  if(typeof window.renderGate==='function'){ const _rg=window.renderGate; window.renderGate=function(){ const r=_rg.apply(this,arguments); try{ helpGate(); }catch(e){} return r; }; }
  setTimeout(helpGate,2200);

  /* =========================================================
     2. 📝 מבחן חזרה מודפס לאביב — חשבון 16.12
     ========================================================= */
  const MEX='aviv-math-mixed-1216';
  const LIST=['amA','amA','amA','amArrow','smA','smB','smP','wf1','wf2','wfC','fq','fqDiv','wx','wx','wpOne','wpRest','wpTwo','wpCmp','wpMix','wp3'];
  const PW=1240,PH=1754,MG=96,FONT="'Heebo','Arial Hebrew',Arial,sans-serif";
  const heb=s=>/[֐-׿]/.test(s);
  /* HTML של תרגיל → רצף: טקסט / תיבה / שבר / קבוצה (משמאל לימין) */
  function parse(html){
    const box=document.createElement('div'); box.innerHTML=html;
    const walk=node=>{ const out=[];
      node.childNodes.forEach(c=>{
        if(c.nodeType===3){ const s=c.textContent.replace(/\s+/g,' '); if(s.trim()) out.push({k:'t',s}); return; }
        if(c.nodeType!==1) return; const cl=c.classList;
        if(cl.contains('fr')){ const nu=c.querySelector(':scope>.nu'), de=c.querySelector(':scope>.de'); out.push({k:'fr',n:nu?walk(nu):[],d:de?walk(de):[]}); return; }
        if(cl.contains('mbox')){ const s=c.textContent.trim(); out.push(s?{k:'t',s}:{k:'box'}); return; }
        if(cl.contains('mx')||cl.contains('ml')||c.tagName==='BDI'){ out.push({k:'g',q:walk(c)}); return; }
        if(c.tagName==='BR'||c.tagName==='SMALL') return;
        walk(c).forEach(x=>out.push(x));
      });
      return out; };
    return walk(box);
  }
  function mw(ctx,q,fs){ let w=0; q.forEach(x=>{ w+=iw(ctx,x,fs); }); return w; }
  function iw(ctx,x,fs){
    if(x.k==='t'){ ctx.font='500 '+fs+'px '+FONT; return ctx.measureText(x.s.trim()).width+fs*.36; }
    if(x.k==='box') return fs*1.0+10;
    if(x.k==='fr'){ const f=Math.round(fs*.82); return Math.max(mw(ctx,x.n,f),mw(ctx,x.d,f),fs*.7)+fs*.5; }
    if(x.k==='g') return mw(ctx,x.q,fs);
    return 0;
  }
  function mdraw(ctx,q,x,y,fs){ /* x = שמאל, y = אמצע השורה */
    q.forEach(it=>{ const w=iw(ctx,it,fs);
      if(it.k==='t'){ ctx.font='500 '+fs+'px '+FONT; ctx.textAlign='left'; try{ ctx.direction=(heb(it.s)||(it.p&&/[():.,?!]/.test(it.s)))?'rtl':'ltr'; }catch(e){} ctx.textBaseline='middle'; ctx.fillStyle='#1d1d1d'; ctx.fillText(it.s.trim(),x+fs*.18,y); try{ ctx.direction='ltr'; }catch(e){} }
      else if(it.k==='box'){ ctx.strokeStyle='#888'; ctx.lineWidth=2.5; ctx.strokeRect(x+5,y-fs*.5,fs*1.0,fs*1.0); }
      else if(it.k==='fr'){ const f=Math.round(fs*.82), nw=mw(ctx,it.n,f), dw=mw(ctx,it.d,f);
        ctx.fillStyle='#1d1d1d'; ctx.fillRect(x+fs*.15,y-1.5,w-fs*.3,3);
        mdraw(ctx,it.n,x+(w-nw)/2,y-f*.75,f); mdraw(ctx,it.d,x+(w-dw)/2,y+f*.78,f); }
      else if(it.k==='g') mdraw(ctx,it.q,x,y,fs);
      x+=w; });
  }
  const hasFr=q=>q.some(x=>x.k==='fr'||(x.k==='g'&&hasFr(x.q)));
  /* פסקה בעברית עם שברים: מילים מימין לשמאל, שבר / מספר מעורב כיחידה אחת */
  function para(ctx,q,yTop,fs,width){
    const toks=[]; q.forEach(x=>{ if(x.k==='t') x.s.split(' ').filter(Boolean).forEach(s=>toks.push({k:'t',s,p:1})); else toks.push(x); });
    const lh=Math.round(fs*(hasFr(q)?2.2:1.6)), R=PW-MG-60; let xr=R, y=yTop+lh/2;
    toks.forEach(t=>{ const w=iw(ctx,t,fs); if(xr-w<R-width){ xr=R; y+=lh; } mdraw(ctx,[t],xr-w,y,fs); xr-=w; });
    return y+lh/2;
  }
  function makeExam(){
    const ex=(EXAMS.aviv||[]).find(x=>x.id===MEX); if(!ex||typeof MTY!=='object') return null;
    const T=(window.TM_MTFOR?TM_MTFOR(ex):[])||[];
    const items=[]; LIST.forEach(t=>{ try{ const it=MTY[t].build(MTY[t].gen()); it._t=t; items.push(it); }catch(e){} });
    const grp=T.map(g=>({g,its:items.filter(it=>g.ty.includes(it._t))})).filter(x=>x.its.length);
    const pages=[]; let c,ctx,y;
    const page=()=>{ c=document.createElement('canvas'); c.width=PW; c.height=PH; ctx=c.getContext('2d'); ctx.fillStyle='#fff'; ctx.fillRect(0,0,PW,PH); pages.push(c); y=MG; };
    const txt=(s,fs,wt,col,al)=>{ ctx.font=wt+' '+fs+'px '+FONT; ctx.fillStyle=col||'#1d1d1d'; ctx.textAlign=al||'right'; ctx.textBaseline='top'; try{ ctx.direction='rtl'; }catch(e){} ctx.fillText(s,al==='center'?PW/2:PW-MG,y); };
    page();
    txt('📝 מבחן חזרה בחשבון',52,800); y+=72;
    txt('מספרים מעורבים · חלק של כמות · כפל שבר במספר',28,400,'#555'); y+=46;
    txt('שם: ______________      תאריך: ________      20 תרגילים · כותבים את הדרך ליד התרגיל',26,400,'#444'); y+=54;
    let n=0; const ans=[];
    grp.forEach(({g,its})=>{
      if(y>PH-MG-(its.some(i=>/^wp/.test(i._t))?380:260)) page();
      y+=14; txt(g.ic+' '+g.n,34,800); y+=50; ctx.fillStyle='#bbb'; ctx.fillRect(MG,y,PW-2*MG,2); y+=18;
      its.forEach(it=>{
        n++; const word=/^wp/.test(it._t);
        const qq=word?parse(String(it.ins||'').replace(/📖\s*/,'')):parse(it.expr||'');
        const fs=word?30:40, need=word?250:(hasFr(qq)?140:110);
        if(y+need>PH-MG-40) page();
        ctx.font='800 32px '+FONT; ctx.fillStyle='#1d1d1d'; ctx.textAlign='right'; ctx.textBaseline='top'; try{ ctx.direction='rtl'; }catch(e){} ctx.fillText(n+'.',PW-MG,y+6);
        if(word){
          const yb=para(ctx,qq,y,fs,PW-2*MG-60);
          y=yb+16; ctx.strokeStyle='#ccc'; ctx.lineWidth=2;
          for(let i=0;i<3;i++){ ctx.beginPath(); ctx.moveTo(MG,y+40); ctx.lineTo(PW-MG-60,y+40); ctx.stroke(); y+=48; }
          ctx.font='600 26px '+FONT; ctx.fillStyle='#555'; ctx.textAlign='right'; ctx.textBaseline='top'; ctx.fillText('תשובה: ____________________',PW-MG-60,y+12); y+=64;
        }else{
          const w=mw(ctx,qq,fs), mid=y+(hasFr(qq)?52:32);
          mdraw(ctx,qq,PW-MG-70-w,mid,fs); y+=need;
        }
        ans.push({n,q:parse(it.show||'')});
      });
    });
    pages.forEach((p,i)=>{ const x=p.getContext('2d'); x.font='400 20px '+FONT; x.fillStyle='#888'; x.textAlign='center'; x.textBaseline='alphabetic'; x.fillText('מבחן חזרה · אביב · עמוד '+(i+1),PW/2,PH-46); });
    /* דף התשובות — להורים */
    page();
    txt('✅ דף תשובות — להורים',46,800); y+=66;
    txt('לא לתת לאביב לפני שסיימה 🙂',26,400,'#555'); y+=50;
    ans.forEach(a=>{
      const fs=28, h=hasFr(a.q)?74:52;
      if(y+h>PH-MG-30) page();
      ctx.font='800 28px '+FONT; ctx.fillStyle='#1d1d1d'; ctx.textAlign='right'; ctx.textBaseline='middle'; try{ ctx.direction='rtl'; }catch(e){} ctx.fillText(a.n+'.',PW-MG,y+h/2);
      const w=mw(ctx,a.q,fs); mdraw(ctx,a.q,Math.max(MG,PW-MG-60-w),y+h/2,fs); y+=h;
    });
    y+=20; if(y+150>PH-MG-20) page(); ctx.fillStyle='#FFF3C4'; ctx.fillRect(MG,y,PW-2*MG,150); y+=20;
    const tip=['🔍 מה לבדוק (הטעויות מהדפים שלה):','• בחיבור: חיברה גם את המונים — לא רק את השלמים?','• שבר "שמן" (כמו 8/8 או 12/9) — הפכה לשלם?'];
    tip.forEach(s=>{ ctx.font='600 26px '+FONT; ctx.fillStyle='#3b2f00'; ctx.textAlign='right'; ctx.textBaseline='top'; try{ ctx.direction='rtl'; }catch(e){} ctx.fillText(s,PW-MG-20,y); y+=40; });
    return pages;
  }
  async function printExam(btn){
    if(!window.TM_PDF) return;
    const box=TM_PDF.msgBox(btn); btn.disabled=true; box.textContent='מכינה את המבחן… ⏳';
    try{
      try{ if(document.fonts&&document.fonts.load) await Promise.race([document.fonts.load('800 40px Heebo'),new Promise(r=>setTimeout(r,2500))]); }catch(e){}
      await new Promise(r=>setTimeout(r,30));
      const pages=makeExam(); if(!pages) throw new Error('no exam');
      TM_PDF.offer(btn,TM_PDF.pdf(pages),'מבחן חזרה בחשבון - אביב.pdf');
      const b=box.firstChild; if(b&&b.nodeType===3) b.textContent='✅ המבחן מוכן! כל פעם מספרים חדשים.';
    }catch(e){ box.textContent='משהו לא הצליח 😕 נסו שוב'; }
    finally{ btn.disabled=false; }
  }
  const examOn=()=>{ const x=actEx('aviv').find(e=>e.id===MEX); const d=x&&dateOf(MEX); return !!x&&(!d||d>=dk()); };
  (function parBtn(){
    if(typeof window.showDash!=='function') return;
    const _sd=window.showDash;
    window.showDash=function(){ const p=_sd.apply(this,arguments);
      const add=()=>{ const top=document.querySelector('#parentBox .dash-top'); if(top&&!$('dMock')&&examOn()){ const b=document.createElement('button'); b.type='button'; b.id='dMock'; b.textContent='📝 מבחן לאביב על דף'; b.onclick=()=>printExam(b); top.appendChild(b); } };
      add(); const bx=$('parentBox'); if(bx){ const mo=new MutationObserver(add); mo.observe(bx,{childList:true}); setTimeout(()=>mo.disconnect(),20000); }
      return p; };
  })();

  /* =========================================================
     3. 📄 דף חזרה מודפס לאביב — חשבון 16.12 (ביקש ההורה 11.12)
     לפי נושא: "לזכור" + דוגמה פתורה + תרגילים. נושא שהיא חלשה בו = עוד 2 תרגילים.
     דף תשובות נפרד להורים. כל לחיצה = מספרים חדשים.
     ========================================================= */
  const RV_RULE={
    amx:['שלמים + שלמים, שברים + שברים. <b>המכנה לא משתנה.</b>','יצא שבר "שמן" (המונה גדול מהמכנה או שווה לו)? מוציאים ממנו שלם ומוסיפים לשלמים.'],
    smx:['שלם משלם, שבר משבר. בסוף — אם אפשר, מצמצמים.','השבר הראשון קטן מהשני? <b>פורטים שלם:</b> <bdi>'+mMX(5,1,4)+' = '+mMX(4,5,4)+'</bdi>'],
    wmf:['שוברים שלם אחד לחתיכות: <bdi>3 = '+mMX(2,4,4)+'</bdi>','קיצור דרך: השלם קטן ב-1, והשבר הוא מה שחסר עד שלם.'],
    fof:['המכנה אומר לכמה לחלק.',mF(1,5)+' מתוך 40: <bdi>40 : 5 = 8</bdi>'],
    wxf:['כופלים <b>רק את המונה.</b> המכנה נשאר.','<bdi>3 × '+mF(2,11)+' = '+mF(6,11)+'</bdi>'],
    wrd:['מחפשים מילים: <b>השאר, נשארו, בסך הכול, ביחד</b> — יש עוד שלב.','כותבים תרגיל, ותשובה עם מילה (עמודים, ק״ג…).']
  };
  const RV_N={amx:4,smx:3,wmf:3,fof:3,wxf:2,wrd:4};
  let RV_WK=[];
  function rvWeak(){ try{ if(typeof loadAll!=='function'||!window.TM_WEAK) return Promise.resolve();
    return Promise.race([Promise.resolve(loadAll('aviv')).then(A=>{ RV_WK=window.TM_WEAK.weak((A&&A.E)||[]).filter(m=>m.sc<90&&MTY[m.mt]&&!/^g[A-Z]/.test(m.mt)).slice(0,3).map(m=>m.mt); }),new Promise(r=>setTimeout(r,2500))]).catch(()=>{});
  }catch(e){ return Promise.resolve(); } }
  function rvGen(t,seen){ for(let i=0;i<12;i++){ try{ const it=MTY[t].build(MTY[t].gen()); const k=String(it.expr||'')+'|'+String(it.ins||''); if(seen.has(k)&&i<11) continue; seen.add(k); it._t=t; return it; }catch(e){ return null; } } return null; }
  function makeReview(){
    const ex=(EXAMS.aviv||[]).find(x=>x.id===MEX); if(!ex||typeof MTY!=='object') return null;
    const T=((window.TM_MTFOR?TM_MTFOR(ex):[])||[]).filter(g=>RV_N[g.k]);
    const pages=[]; let c,ctx,y;
    const page=()=>{ c=document.createElement('canvas'); c.width=PW; c.height=PH; ctx=c.getContext('2d'); ctx.fillStyle='#fff'; ctx.fillRect(0,0,PW,PH); pages.push(c); y=MG; };
    const txt=(s,fs,wt,col)=>{ ctx.font=wt+' '+fs+'px '+FONT; ctx.fillStyle=col||'#1d1d1d'; ctx.textAlign='right'; ctx.textBaseline='top'; try{ ctx.direction='rtl'; }catch(e){} ctx.fillText(s,PW-MG,y); };
    const frame=(y0,y1,col)=>{ ctx.strokeStyle=col; ctx.lineWidth=2.5; ctx.strokeRect(MG,y0,PW-2*MG,y1-y0); ctx.fillStyle=col; ctx.fillRect(PW-MG-8,y0,8,y1-y0); };
    page();
    txt('📄 דף חזרה בחשבון',52,800); y+=72;
    txt('מספרים מעורבים · חלק של כמות · כפל שבר במספר',28,400,'#555'); y+=46;
    txt('שם: ______________      תאריך: ________      קודם קוראים "לזכור" ואת הדוגמה, ואז פותרים',26,400,'#444'); y+=60;
    let n=0; const ans=[]; const seen=new Set();
    T.forEach(g=>{
      const more=g.ty.some(t=>RV_WK.includes(t)), cnt=RV_N[g.k]+(more?2:0);
      /* סוגים: קודם החלשים, ואז מחזור על כל הסוגים של הנושא */
      const tys=[]; const wk=g.ty.filter(t=>RV_WK.includes(t)); let i=0;
      while(tys.length<cnt){ tys.push(wk.length&&tys.length<4&&i%2===0?wk[(i/2|0)%wk.length]:g.ty[i%g.ty.length]); i++; }
      const its=tys.map(t=>rvGen(t,seen)).filter(Boolean); const exm=rvGen(g.ty[0],seen);
      if(y>PH-MG-(g.k==='wrd'?640:330)) page();
      y+=10; txt(g.ic+' '+g.n,36,800); y+=52;
      if(more){ txt('⭐ כאן נתרגל קצת יותר',24,600,'#a05a00'); y+=36; }
      ctx.fillStyle='#bbb'; ctx.fillRect(MG,y,PW-2*MG,2); y+=16;
      /* 🧠 לזכור */
      let y0=y; y+=14; txt('🧠 לזכור',28,800,'#7a5b00'); y+=40;
      (RV_RULE[g.k]||[]).forEach(r=>{ y=para(ctx,parse('• '+r),y,30,PW-2*MG-90)+4; });
      y+=10; frame(y0,y,'#E8B400'); y+=16;
      /* 👀 דוגמה פתורה */
      if(exm){
        if(y>PH-MG-380) page();
        y0=y; y+=14; txt('👀 דוגמה פתורה',28,800,'#1f5fa8'); y+=44;
        const word=/^wp/.test(exm._t);
        if(word){ y=para(ctx,parse(String(exm.ins||'').replace(/📖\s*/,'').replace(/<small>[\s\S]*?<\/small>/,'')),y,28,PW-2*MG-90)+6; }
        else{ const qq=parse(exm.expr||''), w=mw(ctx,qq,34), mid=y+(hasFr(qq)?44:26); mdraw(ctx,qq,PW-MG-60-w,mid,34); y+=hasFr(qq)?92:56; }
        const steps=String(exm.explain||'').split(/<br\s*\/?>/i).map(s=>s.trim()).filter(Boolean);
        (steps.length?steps:['✔ '+String(exm.show||'')]).slice(0,4).forEach(s=>{ y=para(ctx,parse(s),y,28,PW-2*MG-90)+2; });
        if(steps.length&&exm.show&&!steps.some(s=>/✅|תשובה/.test(s))){ y=para(ctx,parse('✔ תשובה: '+exm.show),y,28,PW-2*MG-90)+2; }
        y+=10; frame(y0,y,'#4A8FE0'); y+=24;
      }
      /* ✏️ תרגילים */
      if(y>PH-MG-(/^wp/.test(g.ty[0])?330:200)) page();
      txt('✏️ עכשיו את:',28,800); y+=46;
      const half=(PW-2*MG)/2; let col=0, rowH=0;
      const flush=()=>{ if(col){ y+=rowH; col=0; rowH=0; } };
      its.forEach(it=>{
        n++; const word=/^wp/.test(it._t);
        const qq=word?parse(String(it.ins||'').replace(/📖\s*/,'')):parse(it.expr||'');
        if(word){
          flush(); if(y+250>PH-MG-40) page();
          ctx.font='800 30px '+FONT; ctx.fillStyle='#1d1d1d'; ctx.textAlign='right'; ctx.textBaseline='top'; try{ ctx.direction='rtl'; }catch(e){} ctx.fillText(n+'.',PW-MG,y+6);
          y=para(ctx,qq,y,30,PW-2*MG-60)+16; ctx.strokeStyle='#ccc'; ctx.lineWidth=2;
          for(let k=0;k<3;k++){ ctx.beginPath(); ctx.moveTo(MG,y+40); ctx.lineTo(PW-MG-60,y+40); ctx.stroke(); y+=48; }
          ctx.font='600 26px '+FONT; ctx.fillStyle='#555'; ctx.textAlign='right'; ctx.textBaseline='top'; ctx.fillText('תשובה: ____________________',PW-MG-60,y+12); y+=64;
        }else{
          const fs=38, w=mw(ctx,qq,fs), h=hasFr(qq)?140:110, wide=w>half-90;
          if(wide) flush();
          if(y+h>PH-MG-40){ flush(); page(); }
          const right=PW-MG-(col?half:0);
          ctx.font='800 30px '+FONT; ctx.fillStyle='#1d1d1d'; ctx.textAlign='right'; ctx.textBaseline='middle'; try{ ctx.direction='rtl'; }catch(e){} ctx.fillText(n+'.',right,y+h/2-8);
          mdraw(ctx,qq,Math.max(MG,right-60-w),y+h/2-8,fs);
          if(wide){ y+=h; } else { rowH=Math.max(rowH,h); if(col){ y+=rowH; col=0; rowH=0; } else col=1; }
        }
        ans.push({n,q:parse(it.show||'')});
      });
      flush(); y+=24;
    });
    if(y+90<PH-MG-30){ y+=10; txt('סיימת? כל הכבוד! 💪 עכשיו בודקים עם אבא או אמא.',28,700,'#2e7d32'); }
    pages.forEach((p,i)=>{ const x=p.getContext('2d'); x.font='400 20px '+FONT; x.fillStyle='#888'; x.textAlign='center'; x.textBaseline='alphabetic'; x.fillText('דף חזרה · אביב · עמוד '+(i+1),PW/2,PH-46); });
    /* דף התשובות — להורים */
    page();
    txt('✅ דף תשובות — להורים',46,800); y+=66;
    txt('לא לתת לאביב לפני שסיימה 🙂',26,400,'#555'); y+=50;
    ans.forEach(a=>{
      const fs=28, h=hasFr(a.q)?74:52;
      if(y+h>PH-MG-30) page();
      ctx.font='800 28px '+FONT; ctx.fillStyle='#1d1d1d'; ctx.textAlign='right'; ctx.textBaseline='middle'; try{ ctx.direction='rtl'; }catch(e){} ctx.fillText(a.n+'.',PW-MG,y+h/2);
      const w=mw(ctx,a.q,fs); mdraw(ctx,a.q,Math.max(MG,PW-MG-60-w),y+h/2,fs); y+=h;
    });
    if(RV_WK.length){ y+=20; if(y+60>PH-MG-20) page(); txt('⭐ נושאים עם תרגילים נוספים: '+RV_WK.map(t=>(typeof M_TYPE_NAMES==='object'&&M_TYPE_NAMES[t])||t).join(' · '),24,600,'#a05a00'); }
    return pages;
  }
  async function printReview(btn){
    if(!window.TM_PDF) return;
    const box=TM_PDF.msgBox(btn); btn.disabled=true; box.textContent='מכינה את דף החזרה… ⏳';
    try{
      try{ if(document.fonts&&document.fonts.load) await Promise.race([document.fonts.load('800 40px Heebo'),new Promise(r=>setTimeout(r,2500))]); }catch(e){}
      await rvWeak(); await new Promise(r=>setTimeout(r,30));
      const pages=makeReview(); if(!pages) throw new Error('no review');
      TM_PDF.offer(btn,TM_PDF.pdf(pages),'דף חזרה בחשבון - אביב.pdf');
      const b=box.firstChild; if(b&&b.nodeType===3) b.textContent='✅ דף החזרה מוכן! כל פעם מספרים חדשים.';
    }catch(e){ box.textContent='משהו לא הצליח 😕 נסו שוב'; }
    finally{ btn.disabled=false; }
  }
  (function revBtn(){
    if(typeof window.showDash!=='function') return;
    const _sd=window.showDash;
    window.showDash=function(){ const p=_sd.apply(this,arguments);
      const add=()=>{ const top=document.querySelector('#parentBox .dash-top'); if(top&&!$('dRev')&&examOn()){ const b=document.createElement('button'); b.type='button'; b.id='dRev'; b.textContent='📄 דף חזרה לאביב'; b.onclick=()=>printReview(b); const m=$('dMock'); if(m&&m.parentNode===top) top.insertBefore(b,m); else top.appendChild(b); } };
      add(); const bx=$('parentBox'); if(bx){ const mo=new MutationObserver(add); mo.observe(bx,{childList:true}); setTimeout(()=>mo.disconnect(),20000); }
      return p; };
  })();
  window.TM_0512={makeExam,printExam,makeReview,printReview,openHelp,chagCard};
})();

/* 🎯 ישיבת צוות 9.12 (אושר): 3 הנושאים הכי חלשים של אביב בחשבון — באזור ההורים, צפייה בלבד */
(function(){
  const EX='aviv-math-mixed-1216', FROM=new Date('2026-11-30T00:00:00').getTime();
  const $=id=>document.getElementById(id);
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function on(){ try{ const x=(EXAMS.aviv||[]).find(e=>e.id===EX); if(!x||x.archived) return false;
    const d=(typeof DATES==='object'&&DATES[EX])||'2026-12-16'; const t=new Date(); const k=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0'); return d>=k; }catch(e){ return false; } }
  function weak(E){
    const T={};
    E.forEach(e=>{ if(e.t<FROM||!e.mt||e.g==='m_bd'||e.g==='open') return; if(e.ex&&e.ex!==EX) return; if(!e.ex&&!(typeof M_TYPE_NAMES==='object'&&M_TYPE_NAMES[e.mt])) return;
      const m=T[e.mt]||(T[e.mt]={mt:e.mt,n:0,ok:0,last:[]}); m.n++; m.ok+=e.ok?1:0; m.last.push(e.ok?1:0); });
    return Object.values(T).filter(m=>m.n>=3).map(m=>{ const L=m.last.slice(-8); m.acc=Math.round(100*m.ok/m.n); m.rec=Math.round(100*L.reduce((a,b)=>a+b,0)/L.length);
      m.name=(typeof M_TYPE_NAMES==='object'&&M_TYPE_NAMES[m.mt])||m.mt; m.sc=m.rec*0.6+m.acc*0.4; return m; })
      .sort((a,b)=>a.sc-b.sc||b.n-a.n);
  }
  function draw(box,L){
    const bad=L.filter(m=>m.sc<90).slice(0,3);
    let h='<div style="font-weight:800;margin-bottom:6px">🎯 3 הנושאים הכי חלשים של אביב בחשבון</div>';
    if(!L.length) h+='<div style="font-size:.85rem">עוד אין מספיק תרגול כדי לדעת. כדאי שתתרגל קצת, ואז זה יופיע כאן.</div>';
    else if(!bad.length) h+='<div style="font-size:.85rem">💪 אין נושא חלש. בכל הנושאים היא מצליחה 90% ומעלה.</div>';
    else { h+=bad.map((m,i)=>{ const col=m.sc<65?'var(--bad,#C0392B)':'var(--warn,#C98A00)';
        return '<div style="display:flex;gap:8px;align-items:center;padding:6px 0;border-top:'+(i?'1px solid rgba(127,127,127,.2)':'0')+'">'+
          '<b style="min-width:1.2em">'+(i+1)+'.</b><div style="flex:1"><div style="font-weight:700">'+esc(m.name)+'</div>'+
          '<div style="font-size:.8rem;opacity:.8">'+m.ok+' נכונות מתוך '+m.n+' · בפעמים האחרונות: <b style="color:'+col+'">'+m.rec+'%</b></div></div></div>'; }).join('');
      if(bad.length<3&&L.length<3) h+='<div style="font-size:.8rem;opacity:.75;margin-top:4px">בשאר הנושאים עוד אין מספיק תרגול.</div>';
      h+='<div style="font-size:.8rem;opacity:.8;margin-top:6px">כדאי לעבור איתה על אלה ב-14 וב-15.12, לפני המבחן המודפס.</div>'; }
    box.innerHTML=h;
  }
  async function fill(box){
    box.textContent='🎯 בודקים את הנושאים של אביב…';
    try{ const A=await loadAll('aviv'); draw(box,weak(A.E||[])); }
    catch(e){ box.textContent='🎯 לא הצלחנו לטעון את הנתונים 😕 נסו שוב מאוחר יותר.'; }
  }
  if(typeof window.showDash!=='function') return;
  const _sd=window.showDash;
  window.showDash=function(){ const p=_sd.apply(this,arguments);
    const add=()=>{ const top=document.querySelector('#parentBox .dash-top'); if(!top||!on()) return;
      /* 13.12.2026: הכרטיס תמיד מיד מתחת לכפתורים העליונים (3 דברים/טלפונים/קול נכנסים אחרי top ודחפו אותו למטה) */
      const w=$('dWeak'); if(w){ if(top.nextElementSibling!==w) top.insertAdjacentElement('afterend',w); return; }
      const b=document.createElement('div'); b.id='dWeak';
      b.style.cssText='background:var(--surface,#fff);color:var(--ink,#1b2330);border:1.5px solid var(--acc-fg,#1F55B8);border-radius:12px;padding:10px 12px;margin:0 0 10px;direction:rtl;font-size:.92rem;';
      top.insertAdjacentElement('afterend',b); fill(b); };
    add(); const bx=$('parentBox'); if(bx){ const mo=new MutationObserver(add); mo.observe(bx,{childList:true}); setTimeout(()=>mo.disconnect(),20000); }
    return p; };
  window.TM_WEAK={weak};
})();

/* 🎯 ישיבת צוות 11.12 (אושר): בתרגול החשבון של אביב — רבע מהסבב מהנושאים הכי חלשים שלה (עד 5), עד יום הבחינה.
   בלי כפתור ובלי הודעה. השאלות מפוזרות בתוך הסבב (לא בהתחלה), כדי שתישאר בערך ב-85% הצלחה.
   תרגול לפי נושא: רק סוגים חלשים מאותו נושא. תרגול מעורב: מכל הנושאים. לא נוגע בחזרות (_rv), בצעדים המודרכים ובהמשך מאיפה שעצרה. */
(function(){
  const EX='aviv-math-mixed-1216';
  if(typeof mSeq!=='function'||typeof MTY!=='object'||!window.TM_WEAK) return;
  let WK=[], at=0, busy=false;
  const pid=()=>{ try{ return (typeof PROFILE==='object'&&PROFILE&&PROFILE.id)||''; }catch(e){ return ''; } };
  const today=()=>{ const t=new Date(); return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0'); };
  const on=()=>{ try{ const x=(EXAMS.aviv||[]).find(e=>e.id===EX); if(!x||x.archived) return false; return ((typeof DATES==='object'&&DATES[EX])||'2026-12-16')>=today(); }catch(e){ return false; } };
  function refresh(){
    if(busy||Date.now()-at<5*60e3||pid()!=='aviv'||!on()) return; busy=true;
    Promise.resolve(loadAll('aviv')).then(A=>{ WK=window.TM_WEAK.weak((A&&A.E)||[]).filter(m=>m.sc<90&&MTY[m.mt]&&!/^g[A-Z]/.test(m.mt)).slice(0,3).map(m=>m.mt); at=Date.now(); })
      .catch(()=>{}).finally(()=>{ busy=false; });
  }
  setInterval(refresh,60e3); setTimeout(refresh,4000);
  const _seq=mSeq;
  mSeq=function(o){
    try{
      refresh();
      if(o&&o.mode==='practice'&&!o.resume&&pid()==='aviv'&&on()&&MS&&MS.ex&&MS.ex.id===EX&&Array.isArray(o.items)&&WK.length){
        const its=o.items, free=[];
        its.forEach((it,i)=>{ if(i>0&&it&&it.t&&!it._rv&&MTY[it.t]&&it.t!=='colorHalf'&&!/^g[A-Z]/.test(it.t)) free.push(i); });
        const tops=new Set(free.map(i=>mTopicOf(its[i].t)));
        const pool=tops.size===1?WK.filter(t=>mTopicOf(t)===[...tops][0]):WK;
        const n=Math.min(5,Math.round(its.length/4),free.length);
        if(pool.length&&n>0){
          const seen=new Set(its.map(it=>JSON.stringify(it&&it.spec)));
          for(let j=0;j<n;j++){
            const i=free[Math.floor((j+.5)*free.length/n)];
            const it=mMakeUnique(pool[j%pool.length],seen); it._wk=1; its[i]=it;
          }
        }
      }
    }catch(e){}
    return _seq.apply(this,arguments);
  };
  window.TM_WEAKQ={get:()=>WK.slice()};
})();
