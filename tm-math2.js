/* ================================================================
   🧮 חשבון — אביב · בחינה 16.12.2026 (נוסף 30.11.2026)
   לפי 5 דפי החזרה: חיבור מספרים מעורבים · חיסור מספרים מעורבים ·
   חיסור שבר ממספר שלם · חלק של כמות · כפל מספר שלם בשבר · בעיות מילוליות.
   משתמש במודול החשבון הקיים (mOpen/mSeq/mItem…). לכל בחינת חשבון יש
   "סט נושאים" משלה: בכניסה לבחינה התוכן של MT / M_EXAM / M_RACE מתחלף.
   ================================================================ */
(function(){
  if(typeof MT==='undefined'||typeof MTY!=='object') return;
  const EXID='aviv-math-mixed-1216';

  /* ---------- עזרים ---------- */
  const G=(a,b)=>mGcd(a,b);
  const ri=mri, pick=mpick;
  const F=mF, MX=mMX, W=mW, L=mL, OP=mOP, EQ=mEQ, BX=mBX;
  /* כתיבה הכי פשוטה של n/d: שלם / שבר מצומצם / מספר מעורב מצומצם */
  function nice(n,d){ const g=G(n,d); n/=g; d/=g; return mR(n,d,'mix'); }
  const RT=(w,a,d)=>(w?w+' ':'')+a+'/'+d;
  function niceTxt(n,d){ const g=G(n,d); n/=g; d/=g; const w=Math.floor(n/d), r=n%d; return r===0?String(w):(w?w+' '+r+'/'+d:r+'/'+d); }
  /* תיבות תשובה למספר מעורב: שלם + שבר (המכנה כבר כתוב, אפשר לשנות) */
  function ansMix(d,wOpt,fOpt){ return '<span class="mx">'+BX('w',null,wOpt)+'<span class="fr"><span class="nu">'+BX('a',null,fOpt)+'</span><span class="de">'+BX('b',d,fOpt)+'</span></span></span>'; }
  /* בדיקת מספר מעורב מול הערך N/D. מחזיר {ok, imp(=הערך נכון אבל השבר לא קטן מ-1), W,A,B} */
  function chkMix(v,N,D){
    const Wv=v.w===''||v.w==null?0:+v.w, A=v.a===''||v.a==null?0:+v.a, B=v.b===''||v.b==null?0:+v.b;
    if(A>0&&!(B>0)) return {ok:false,W:Wv,A,B};
    const same=A===0?Wv*D===N:(Wv*B+A)*D===N*B;
    if(!same) return {ok:false,W:Wv,A,B};
    if(A>=B&&A>0) return {ok:false,imp:true,W:Wv,A,B};
    return {ok:true,W:Wv,A,B};
  }
  function simpNote(r,N,D){ if(r.A>0&&G(r.A,r.B)>1) return 'נכון! ואפשר גם לצמצם: '+L(MX(r.W,r.A,r.B)+' = '+nice(N,D)); return ''; }
  const IMP_TIP=(A,B)=>'⚠️ <b>כמעט!</b> '+L(F(A,B))+' '+(A===B?'שווה לשלם אחד':'גדול מ-1')+' — הופכים אותו '+(A===B?'לשלם':'לשלם ועוד שבר')+' ומוסיפים לשלמים.<br>';

  /* ---------- סוגי תרגילים ---------- */
  /* ➕ חיבור מספרים מעורבים, אותו מכנה (עמוד 1, תרגיל 3) */
  function addBuild(p,arrow){
    const {w1,a,w2,c,d}=p, s=a+c, Wt=w1+w2, N=(w1*d+a)+(w2*d+c);
    const res=nice(N,d), whole=N%d===0;
    const left=arrow?(w1?MX(w1,a,d):F(a,d)):MX(w1,a,d), right=w2?MX(w2,c,d):F(c,d);
    const it={kind:'keypad',ins:arrow?'➡️ צעדי עם החץ: כמה יוצא?<small>שלם בתיבה הגדולה, שבר בתיבות הקטנות</small>':'פתרי<small>שלם בתיבה הגדולה, שבר בתיבות הקטנות</small>',
      q:RT(w1,a,d)+' + '+RT(w2,c,d)+' = ?',
      expr:left+OP('+')+right+EQ+ansMix(d,false,whole),
      show:L(left+' + '+right+' = '+res),
      hint:'1️⃣ מחברים שלמים: '+L(w1+' + '+w2)+'. 2️⃣ מחברים מונים: '+L(a+' + '+c)+'. המכנה נשאר '+d+'. 3️⃣ יצא שבר גדול מ-1 או שווה ל-1? הופכים אותו לשלם!'};
    const steps='1️⃣ שלמים: '+L(w1+' + '+w2+' = '+Wt)+'<br>2️⃣ שברים: '+L(F(a,d)+' + '+F(c,d)+' = '+F(s,d))+' (מחברים רק את המונים, המכנה נשאר '+d+')'+
      (s>=d?'<br>3️⃣ '+L(F(s,d))+(s===d?' = 1 שלם':' = '+MX(1,s-d,d))+' ← עוד שלם! '+L(Wt+' + 1 = '+(Wt+1)):'')+
      '<br>✅ התשובה: '+L(res)+(G(N,d)>1&&N%d?' (אחרי צמצום)':'');
    it.explain=steps;
    it.check=v=>{ const r=chkMix(v,N,d);
      if(r.imp){ it.explain=IMP_TIP(r.A,r.B)+steps; scafReset(); return false; }
      if(!r.ok&&r.W===Wt&&(r.A===a||r.A===c)&&(r.B===d)&&s!==a&&s!==c){ scafReset(); it.explain='⚠️ חיברת רק את השלמים. צריך לחבר <b>גם את המונים</b>: '+L(a+' + '+c+' = '+s)+'.<br>'+steps; return false; }
      if(r.ok) it.okNote=simpNote(r,N,d);
      return r.ok; };
    return it;
  }
  MTY.amA={gen(){ for(;;){ const d=pick([3,4,5,6,7,8,9,10,10,12,15]), a=ri(1,d-1), c=ri(1,d-1), w1=ri(1,5), w2=ri(1,4);
      const s=a+c; if(Math.random()<.7&&s<d) continue; return {w1,a,w2,c,d}; } }, build:p=>addBuild(p,false)};
  MTY.amArrow={gen(){ for(;;){ const d=pick([4,5,6,8,10]), a=ri(1,d-1), c=ri(1,d-1), w1=ri(2,7), w2=Math.random()<.6?0:ri(1,2); if(a+c<d&&Math.random()<.5) continue; return {w1,a,w2,c,d}; } }, build:p=>addBuild(p,true)};

  /* 🪜 "בשני צעדים" (ישיבת צוות 3.12.2026, אושר — ד״ר נועה ופרופ׳ אריאל)
     בדפים של אביב: חיברה רק שלמים, או השאירה שבר "שמן" (5 8/8). בתרגול (לא במבחן/במשחקי זמן)
     חיבור מספרים מעורבים מגיע בשני צעדים: קודם שלמים + שבר בנפרד, ואז "השבר גדול מ-1?".
     אחרי 3 נכונות ברצף בצעדים — מהסבב הבא בלי צעדים. אם אחת משתי הטעויות חוזרת — הצעדים חוזרים. */
  const SK=()=>'tm_am2_'+((typeof PROFILE==='object'&&PROFILE&&PROFILE.id)||'x');
  const scafN=()=>+(lsGet(SK())||0);
  const scafOn=()=>scafN()<3;
  function scafReset(){ try{ lsSet(SK(),'0'); }catch(e){} }
  function addSteps(p){
    const {w1,a,w2,c,d}=p, s=a+c, Wt=w1+w2, N=(w1*d+a)+(w2*d+c), res=nice(N,d), whole=N%d===0;
    const left=MX(w1,a,d), right=w2?MX(w2,c,d):F(c,d);
    const mid='<span style="display:inline-flex;align-items:center;white-space:nowrap"><span class="mx">'+BX('sw')+'</span>'+OP('+')+'<span class="fr"><span class="nu">'+BX('sa')+'</span><span class="de">'+d+'</span></span></span>';
    const it={kind:'keypad',ins:'🪜 בשני צעדים<small>1️⃣ שלמים לחוד, שברים לחוד · 2️⃣ השבר גדול מ-1? הופכים אותו לשלם</small>',
      q:RT(w1,a,d)+' + '+RT(w2,c,d)+' = ?',
      expr:left+OP('+')+right+EQ+mid+'<span style="display:inline-flex;align-items:center;white-space:nowrap">'+EQ+ansMix(d,false,whole)+'</span>',
      show:L(left+' + '+right+' = '+W(Wt)+' + '+F(s,d)+' = '+res),
      hint:'1️⃣ שלמים: '+L(w1+' + '+w2)+'. מונים: '+L(a+' + '+c)+'. 2️⃣ אם המונה גדול מהמכנה או שווה לו — יש עוד שלם!'};
    const steps='1️⃣ שלמים: '+L(w1+' + '+w2+' = '+Wt)+' · שברים: '+L(F(a,d)+' + '+F(c,d)+' = '+F(s,d))+
      (s>=d?'<br>2️⃣ '+L(F(s,d))+(s===d?' = 1 שלם':' = '+MX(1,s-d,d))+' ← עוד שלם! '+L(Wt+' + 1 = '+(Wt+1)):'<br>2️⃣ '+L(F(s,d))+' קטן מ-1, אז הוא נשאר כמו שהוא.')+
      '<br>✅ התשובה: '+L(res);
    it.explain=steps;
    it.check=v=>{
      const sw=+v.sw, sa=+v.sa;
      if(sw!==Wt){ it.explain='⚠️ צעד 1: מחברים את השלמים: '+L(w1+' + '+w2+' = '+Wt)+'.<br>'+steps; scafReset(); return false; }
      if(sa!==s){ it.explain='⚠️ צעד 1: מחברים <b>גם את המונים</b>: '+L(a+' + '+c+' = '+s)+'. המכנה נשאר '+d+'.<br>'+steps; scafReset(); return false; }
      const r=chkMix(v,N,d);
      if(r.imp){ it.explain=IMP_TIP(r.A,r.B)+steps; scafReset(); return false; }
      if(!r.ok){ scafReset(); return false; }
      try{ lsSet(SK(),String(scafN()+1)); }catch(e){}
      it.okNote=simpNote(r,N,d)||(scafN()>=3?'🎉 3 נכונות ברצף! מהסבב הבא בלי הצעדים — את כבר יודעת לבד.':'');
      return true; };
    it.onMount=host=>{
      const box=host.querySelector('.mbox[data-k="sa"]'), tip=document.createElement('div');
      tip.className='m-ins'; tip.style.cssText='font-size:15px;margin-top:6px;min-height:1.4em';
      const ex=host.querySelector('.mexp'); if(!box||!ex) return; ex.after(tip);
      const upd=()=>{ const t=box.textContent; if(!t){ tip.innerHTML=''; return; } const n=+t;
        if(n!==s||String(n).length<String(s).length){ tip.innerHTML=''; return; }
        tip.innerHTML=n>d?'🤔 '+L(F(n,d))+' גדול מ-1? כן! יש בו עוד שלם — הוסיפי אותו לשלמים.':(n===d?'🤔 '+L(F(n,d))+' = שלם אחד! הוסיפי אותו לשלמים.':'👍 '+L(F(n,d))+' קטן מ-1 — הוא נשאר כמו שהוא.'); };
      try{ new MutationObserver(upd).observe(box,{childList:true,characterData:true,subtree:true}); }catch(e){}
    };
    return it;
  }
  if(typeof mSeq==='function'){
    const _seq=mSeq;
    mSeq=function(o){
      try{ if(o&&o.mode==='practice'&&MS&&MS.ex&&MS.ex.id===EXID&&scafOn()&&Array.isArray(o.items))
        o.items=o.items.map(it=>{ if(!it||it.t!=='amA'||!it.spec||it.cm) return it; const n=addSteps(it.spec.p); n.t=it.t; n.spec=it.spec; n.tp=it.tp; if(it._rv) n._rv=it._rv; return n; });
      }catch(e){}
      return _seq.apply(this,arguments);
    };
  }

  /* 🤔 "מה שאלו?" (ישיבת צוות 8.12.2026, אושר)
     בדף 4 אביב ענתה על החלק שלקחו במקום על השאר. בתרגול, בבעיות "כמה נשאר" (wpRest):
     לפני המקלדת — "שאלו כמה לקחו או כמה נשאר?". המקלדת נפתחת רק אחרי "נשאר".
     3 נכונות ברצף (גם בבחירה וגם בתשובה) = מהסבב הבא בלי השלב. תשובה = החלק שלקחו → השלב חוזר. */
  const RK=()=>'tm_wr3_'+((typeof PROFILE==='object'&&PROFILE&&PROFILE.id)||'x');
  const restN=()=>+(lsGet(RK())||0);
  function restReset(){ try{ lsSet(RK(),'0'); }catch(e){} }
  function restWrap(it,p,gate){
    const k=p.k, N=p.n*p.k, chk=it.check, ex0=it.explain; let slip=false;
    it.check=(v,h)=>{
      const ok=chk(v,h);
      if(!ok){ restReset(); if(+v.x===k) it.explain='⚠️ '+k+' זה <b>החלק</b>. שאלו מה <b>נשאר</b>: '+L(N+' − '+k+' = '+(N-k))+'.<br>'+ex0; return false; }
      if(gate){ if(slip) restReset(); else { try{ lsSet(RK(),String(restN()+1)); }catch(e){}
        if(restN()>=3) it.okNote='🎉 3 נכונות ברצף! מהסבב הבא בלי השאלה "מה שאלו?" — את כבר שמה לב לבד.'; } }
      return true; };
    if(!gate) return it;
    const mount=it.onMount;
    it.onMount=host=>{
      if(mount) mount(host);
      const pad=host.querySelector('.mpad'); if(!pad) return;
      const g=document.createElement('div'); g.className='m-ins tm-wr';
      g.style.cssText='text-align:center;margin:8px 0';
      g.innerHTML='🤔 מה שאלו: על <b>החלק</b> או על <b>מה שנשאר</b>?<div style="display:flex;gap:10px;justify-content:center;margin-top:8px">'+
        '<button type="button" class="m-cb" data-w="take" style="flex:1;max-width:150px">החלק</button><button type="button" class="m-cb" data-w="rest" style="flex:1;max-width:150px">מה שנשאר</button></div><div class="tm-wr-tip" style="font-size:15px;font-weight:500;margin-top:6px;min-height:1.3em"></div>';
      pad.before(g); pad.style.display='none';
      const tip=g.querySelector('.tm-wr-tip');
      g.querySelector('[data-w="take"]').onclick=e=>{ slip=true; e.target.classList.add('wrong');
        tip.innerHTML='כמעט! קראי שוב את סוף השאלה — מה רוצים לדעת? 👀'; };
      g.querySelector('[data-w="rest"]').onclick=e=>{ e.target.classList.add('correct');
        tip.innerHTML='נכון! קודם מוצאים את החלק, ואז מורידים אותו מ-'+N+'.';
        g.querySelectorAll('button').forEach(b=>b.disabled=true); pad.style.display=''; };
    };
    return it;
  }
  if(typeof mSeq==='function'){
    const _seq2=mSeq;
    mSeq=function(o){
      try{ if(o&&o.mode==='practice'&&MS&&MS.ex&&MS.ex.id===EXID&&Array.isArray(o.items)){
        const gate=restN()<3;
        o.items=o.items.map(it=>{ if(!it||it.t!=='wpRest'||!it.spec||!it.spec.p) return it; return restWrap(it,it.spec.p,gate); });
      } }catch(e){}
      return _seq2.apply(this,arguments);
    };
  }

  /* ➖ חיסור מספרים מעורבים, אותו מכנה (עמוד 2) */
  function subBuild(p){
    const {w1,a,w2,c,d}=p, N=(w1*d+a)-(w2*d+c), Wt=w1-w2, r=a-c, res=nice(N,d);
    const right=w2?MX(w2,c,d):F(c,d);
    const it={kind:'keypad',ins:'פתרי<small>אם אפשר — לצמצם עד הסוף</small>',q:RT(w1,a,d)+' − '+RT(w2,c,d)+' = ?',
      expr:MX(w1,a,d)+OP('−')+right+EQ+ansMix(d,Wt===0,r===0),
      show:L(MX(w1,a,d)+' − '+right+' = '+res),
      explain:'1️⃣ שלמים: '+L(w1+' − '+w2+' = '+Wt)+'<br>2️⃣ שברים: '+L(F(a,d)+' − '+F(c,d)+' = '+F(r,d))+' (המכנה נשאר '+d+')'+(r&&G(r,d)>1?'<br>3️⃣ מצמצמים: '+L(F(r,d)+' = '+nice(r,d)):'')+'<br>✅ '+L(res),
      hint:'כמו בחיבור: שלם משלם, שבר משבר. המכנה לא משתנה.'};
    it.check=v=>{ const q=chkMix(v,N,d); if(q.imp) return false; if(q.ok) it.okNote=simpNote(q,N,d); return q.ok; };
    return it;
  }
  MTY.smA={gen(){ const d=pick([3,4,5,6,7,8,9,10]), c=ri(1,d-2), a=ri(c+1,d-1); return {w1:ri(1,7),a,w2:0,c,d}; }, build:subBuild};
  MTY.smB={gen(){ const d=pick([3,4,5,6,9,10,11,12]), c=ri(1,d-1), a=ri(c,d-1), w2=ri(1,4), w1=ri(w2+1,w2+5); return {w1,a,w2,c,d}; }, build:subBuild};

  /* 🔓 חיסור עם פריטה (הודעת המורה 11.12: "חיבור וחיסור … מכנה זהה כולל פריטות")
     השבר הראשון קטן מהשני → פורטים שלם אחד: 5 1/4 = 4 5/4, ואז שלם משלם ושבר משבר. */
  function brBuild(p){
    const {w1,a,w2,c,d}=p, N=(w1*d+a)-(w2*d+c), res=nice(N,d), right=w2?MX(w2,c,d):F(c,d);
    const Wt=w1-1-w2, r=a+d-c;
    const it={kind:'keypad',ins:'פתרי<small>אם אפשר — לצמצם עד הסוף</small>',q:RT(w1,a,d)+' − '+RT(w2,c,d)+' = ?',
      expr:MX(w1,a,d)+OP('−')+right+EQ+ansMix(d,Wt===0,r===0),
      show:L(MX(w1,a,d)+' − '+right+' = '+res),
      explain:'🔓 '+L(F(a,d))+' קטן מ-'+L(F(c,d))+', אז פורטים שלם אחד: '+L(MX(w1,a,d)+' = '+(w1-1?MX(w1-1,a+d,d):F(a+d,d)))+
        '<br>1️⃣ שלמים: '+L((w1-1)+' − '+w2+' = '+Wt)+'<br>2️⃣ שברים: '+L(F(a+d,d)+' − '+F(c,d)+' = '+F(r,d))+
        (G(r,d)>1?'<br>3️⃣ מצמצמים: '+L(F(r,d)+' = '+nice(r,d)):'')+'<br>✅ '+L(res),
      hint:'אי אפשר להוריד '+L(F(c,d))+' מ-'+L(F(a,d))+'. פורטים שלם אחד ל-'+L(F(d,d))+' ומוסיפים לשבר.'+brPic(w1,a,c,d),
      pic:brPic(w1,a,c,d)};
    it.check=v=>{ const q=chkMix(v,N,d); if(q.imp) return false; if(q.ok) it.okNote=simpNote(q,N,d); return q.ok; };
    return it;
  }
  /* 🍕 14.12.2026 (ישיבת צוות, אושר): פריטה בתמונה — 3 צעדים עם פיצות. מופיע ברמז 💡 ובהסבר אחרי טעות (לא בדף המודפס) */
  function brPie(d,full,cut,off){   /* full = כמה פרוסות מלאות, cut = לצייר קווי חיתוך, off = כמה פרוסות מורידים (מהסוף) */
    const cx=30,cy=30,r=26; let s='';
    if(!cut){ s='<circle cx="30" cy="30" r="26" fill="'+(full?'#F4A340':'#fff')+'" stroke="#7A4A10" stroke-width="1.6"/>'; }
    else for(let k=0;k<d;k++){
      const a0=(-90+360*k/d)*Math.PI/180, a1=(-90+360*(k+1)/d)*Math.PI/180, gone=k<full&&k>=full-off;
      s+='<path d="M30 30 L'+(cx+r*Math.cos(a0)).toFixed(2)+' '+(cy+r*Math.sin(a0)).toFixed(2)+' A26 26 0 0 1 '+(cx+r*Math.cos(a1)).toFixed(2)+' '+(cy+r*Math.sin(a1)).toFixed(2)+' Z" fill="'+(gone?'#E9E4DA':k<full?'#F4A340':'#fff')+'" stroke="#7A4A10" stroke-width="1.4"'+(gone?' stroke-dasharray="3 2"':'')+'/>';
      if(gone){ const m=(a0+a1)/2, x=cx+r*.6*Math.cos(m), y=cy+r*.6*Math.sin(m); s+='<text x="'+x.toFixed(1)+'" y="'+(y+4).toFixed(1)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#B42318">✕</text>'; }
    }
    return '<svg viewBox="0 0 60 60" width="56" height="56" aria-hidden="true">'+s+'</svg>';
  }
  function brPic(w1,a,c,d){
    if(d>10) return '';
    const rest=w1-1, more=rest>0?'<span class="br-more">+ עוד '+rest+' '+(rest===1?'שלם':'שלמים')+'</span>':'';
    /* מורידים קודם מהשבר הקטן (a), ואת השאר מהשלם שנפרט */
    const offA=Math.min(a,c), offW=c-offA;
    const row=(n,t,pies,eq)=>'<div class="br-step"><div class="br-t"><b>'+n+'</b> '+t+'</div><div class="br-p">'+pies+more+'</div>'+(eq?'<div class="br-eq">'+eq+'</div>':'')+'</div>';
    return '<div class="br-pic" role="img" aria-label="פריטה בציור: פורטים שלם אחד ל-'+d+' חלקים ואז מורידים">'+
      row('1️⃣','יש לנו שלם אחד ועוד '+L(F(a,d))+'. צריך להוריד '+L(F(c,d))+', וזה לא מספיק.', brPie(d,1,false,0)+brPie(d,a,true,0), '')+
      row('2️⃣','פורטים: חותכים את השלם ל-'+d+' פרוסות.', brPie(d,d,true,0)+brPie(d,a,true,0), L(MX(1,a,d)+' = '+F(a+d,d)))+
      row('3️⃣','עכשיו מורידים '+c+' פרוסות.', brPie(d,d,true,offW)+brPie(d,a,true,offA), L(F(a+d,d)+' − '+F(c,d)+' = '+F(a+d-c,d)))+
      '</div>';
  }
  (function(){ if(document.getElementById('brPicCss')) return; const st=document.createElement('style'); st.id='brPicCss';
    st.textContent='.br-pic{margin:10px 0 4px;display:flex;flex-direction:column;gap:8px}.br-step{background:#FFF8EC;border:1px solid #F3DDA8;border-radius:14px;padding:8px 10px}.br-t{font-size:.95rem;line-height:1.5}.br-p{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:4px}.br-more{font-weight:700;color:#7A4A10;font-size:.9rem}.br-eq{text-align:center;margin-top:2px}'+
      '@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .br-step{background:#3A3020;border-color:#6B5524;color:#F5EBD8}:root:not([data-theme="light"]) .br-more{color:#F4C27A}}:root[data-theme="dark"] .br-step{background:#3A3020;border-color:#6B5524;color:#F5EBD8}:root[data-theme="dark"] .br-more{color:#F4C27A}';
    document.head.appendChild(st); })();

  MTY.smP={gen(){ const d=pick([3,4,5,6,7,8,10]), a=ri(1,d-2), c=ri(a+1,d-1), w2=Math.random()<.3?0:ri(1,3); return {w1:ri(w2+1,w2+4),a,w2,c,d}; }, build:brBuild};

  /* 🍕 חיסור שבר ממספר שלם (עמוד 3) */
  function wfBuild(p){
    const {W0,w,a,d}=p, N=W0*d-(w*d+a), res=nice(N,d), take=w?MX(w,a,d):F(a,d);
    const Wr=Math.floor(N/d), r=N%d;
    const it={kind:'keypad',ins:'פתרי<small>שלם בתיבה הגדולה (אם יש), שבר בתיבות הקטנות</small>',q:W0+' − '+RT(w,a,d)+' = ?',
      expr:W(W0)+OP('−')+take+EQ+ansMix(d,Wr===0,r===0),
      show:L(W0+' − '+take+' = '+res),
      explain:'🍕 לוקחים שלם אחד ומחלקים אותו ל-'+d+' חלקים: '+L(W0+' = '+(W0-1?MX(W0-1,d,d):F(d,d)))+'<br>'+
        (w?'שלמים: '+L((W0-1)+' − '+w+' = '+(W0-1-w))+', שברים: ':'עכשיו: ')+L(F(d,d)+' − '+F(a,d)+' = '+F(d-a,d))+'<br>✅ '+L(res)+
        '<br>✔️ בדיקה: '+L(res+' + '+take+' = '+W0),
      hint:'שלם אחד = '+L(F(d,d))+'. כמה חסר ל-'+L(F(a,d))+' כדי להגיע לשלם?'};
    it.check=v=>{ const q=chkMix(v,N,d); if(q.ok) it.okNote=simpNote(q,N,d); return q.ok; };
    return it;
  }
  MTY.wf1={gen(){ const d=pick([2,3,4,5,6,7,8,10]); return {W0:ri(1,5),w:0,a:ri(1,d-1),d}; }, build:wfBuild};
  MTY.wf2={gen(){ const d=pick([2,3,4,5,6,8]), w=ri(1,3); return {W0:w+1+ri(0,2),w,a:ri(1,d-1),d}; }, build:wfBuild};
  /* כמה חסר עד שלם? (עמוד 3, תרגיל 1 — זוגות שמשלימים לשלם) */
  MTY.wfC={gen(){ const d=pick([3,4,5,6,7,8,9,10,12]); return {a:ri(1,d-1),d}; },
    build({a,d}){ return {kind:'keypad',ins:'כמה חסר כדי להגיע לשלם?',q:a+'/'+d+' + ?/'+d+' = 1',
      expr:F(a,d)+OP('+')+F(BX('n'),d)+EQ+W(1), check:v=>+v.n===d-a, show:L(F(a,d)+' + '+F(d-a,d)+' = 1'),
      explain:'שלם אחד = '+L(F(d,d))+'. חסרים '+L(d+' − '+a+' = '+(d-a))+' חלקים: '+L(F(d-a,d)),
      hint:'שלם = '+L(F(d,d))+'. כמה חסר ל-'+a+' כדי להגיע ל-'+d+'?'}; }};

  /* 🔢 חלק של כמות (עמוד 5, תרגילים 1–2) */
  MTY.fq={gen(){ const n=ri(2,11); return {n,k:ri(2,n<=5?20:12)}; },
    build({n,k}){ const N=n*k; return {kind:'keypad',maxD:3,ins:'כמה זה '+L(F(1,n))+' מ-'+N+'?',q:'1/'+n+' מ-'+N+' = ?',
      expr:F(1,n)+OP('×')+W(N)+EQ+BX('x'), check:v=>+v.x===k, show:L(F(1,n)+' × '+N+' = '+N+' : '+n+' = '+k),
      explain:L(F(1,n))+' = מחלקים ל-'+n+' חלקים שווים ולוקחים חלק אחד.<br>'+L(N+' : '+n+' = '+k)+'<br>✔️ בדיקה: '+L(k+' × '+n+' = '+N),
      hint:'מחלקים את '+N+' ל-'+n+'. איזה מספר כפול '+n+' נותן '+N+'?'}; }};
  MTY.fqDiv={gen(){ const n=ri(2,10); return {n,k:ri(2,12)}; },
    build({n,k}){ const N=n*k; return {kind:'keypad',maxD:3,ins:'השלימי את התרגיל<small>'+L(F(1,n))+' של '+N+' — צריך לחלק ל-?</small>',q:'1/'+n+' של '+N+' = '+N+' : ? = ?',
      expr:F(1,n)+OP('×')+W(N)+EQ+W(N)+OP(':')+BX('x')+EQ+BX('y'), check:v=>+v.x===n&&+v.y===k, show:L(N+' : '+n+' = '+k),
      explain:'במכנה כתוב לכמה לחלק: '+n+'.<br>⚠️ כותבים קודם את הכמות: '+L(N+' : '+n)+' (ולא '+L(n+' : '+N)+').<br>'+L(N+' : '+n+' = '+k),
      hint:'המכנה אומר לכמה לחלק. הכמות ('+N+') באה ראשונה בתרגיל.'}; }};

  /* ✖️ מספר שלם × שבר (עמוד 5, תרגיל 3) */
  MTY.wx={gen(){ for(;;){ const d=ri(3,16), a=ri(1,Math.min(5,d-1)), k=ri(2,7); if(k*a<d||(Math.random()<.2&&k*a<3*d)) return {k,a,d}; } },
    build({k,a,d}){ const n=k*a; return {kind:'keypad',ins:'פתרי',q:k+' × '+a+'/'+d+' = ?',
      expr:W(k)+OP('×')+F(a,d)+EQ+F(BX('n'),BX('d',d)),
      check(v){ const x=+v.n, y=+v.d; if(!(y>0)) return false; const ok=x*d===n*y; if(ok){ this.okNote=(G(x,y)>1?'אפשר גם לצמצם: '+L(F(x,y)+' = '+nice(n,d)):(x>y?'אפשר לכתוב גם כמספר מעורב: '+L(nice(n,d)):'')); } return ok; },
      show:L(k+' × '+F(a,d)+' = '+F(k+' × '+a,d)+' = '+F(n,d)+(n>=d||G(n,d)>1?' = '+nice(n,d):'')),
      explain:'כופלים <b>רק את המונה</b>: '+L(k+' × '+a+' = '+n)+'. המכנה נשאר '+d+'.<br>כמו לחבר '+k+' פעמים '+L(F(a,d))+'.',
      hint:'המספר השלם נכפל רק במונה. המכנה לא משתנה!'}; }};

  /* 📖 בעיות מילוליות (עמודים 2 ו-4) */
  const fr=n=>L(F(1,n));
  const WP1=[
    (N,n)=>['ליוסי '+N+' בולים. '+fr(n)+' מהם נתן לאחיו. כמה בולים נתן לאחיו?','בולים'],
    (N,n)=>['לחקלאי שטח של '+N+' דונמים. ב-'+fr(n)+' מהשטח הוא נטע עצי דובדבן. כמה דונמים נטע?','דונמים'],
    (N,n)=>['בקונדיטוריה אפו '+N+' עוגות. '+fr(n)+' מהן נקנו למסיבת חומש. כמה עוגות נקנו?','עוגות'],
    (N,n)=>['לספרייה הגיעו '+N+' ספרים. '+fr(n)+' מהם לכיתות ה׳. כמה ספרים לכיתות ה׳?','ספרים'],
    (N,n)=>['לאביב '+N+' מדבקות. היא נתנה לרוני '+fr(n)+' מהן. כמה מדבקות קיבלה רוני?','מדבקות'],
    (N,n)=>['בכיתה '+N+' תלמידות. '+fr(n)+' מהן הולכות לחוג ציור. כמה תלמידות הולכות לחוג?','תלמידות']
  ];
  const WPR=[
    (N,n)=>['שטח גינה הוא '+N+' מ״ר. ב-'+fr(n)+' מהשטח נבנה ארגז חול, ובשאר שתלו מדשאה. כמה מ״ר נשארו למדשאה?','מ״ר'],
    (N,n)=>['בקופסה '+N+' עפרונות. '+fr(n)+' מהם שבורים. כמה עפרונות <b>לא</b> שבורים?','עפרונות'],
    (N,n)=>['לזיו '+N+' ₪. '+fr(n)+' מהכסף היא הוציאה על ספר. כמה ₪ נשארו לה?','₪'],
    (N,n)=>['בשקית '+N+' סוכריות. הילי אכלה '+fr(n)+' מהן. כמה סוכריות נשארו?','סוכריות']
  ];
  const ans3=u=>BX('x')+' <span dir="rtl">'+u+'</span>';
  MTY.wpOne={gen(){ const n=ri(2,9); return {i:ri(0,WP1.length-1),n,k:ri(2,n<=4?30:15)}; },
    build({i,n,k}){ const N=n*k, [t,u]=WP1[i%WP1.length](N,n); return {kind:'keypad',maxD:3,ins:'📖 '+t,q:t.replace(/<[^>]+>/g,'').replace(/\s+/g,' '),
      expr:ans3(u), check:v=>+v.x===k, show:L(N+' : '+n+' = '+k)+' '+u,
      explain:'מחפשים '+fr(n)+' מ-'+N+' ← מחלקים ל-'+n+': '+L(N+' : '+n+' = '+k)+'.<br>💬 תשובה מלאה במילים: '+k+' '+u+'.',
      hint:fr(n)+' מ-'+N+' = '+L(N+' : '+n)}; }};
  MTY.wpRest={gen(){ const n=ri(3,9); return {i:ri(0,WPR.length-1),n,k:ri(2,n<=4?25:12)}; },
    build({i,n,k}){ const N=n*k, rest=N-k, [t,u]=WPR[i%WPR.length](N,n); return {kind:'keypad',maxD:3,ins:'📖 '+t,q:t.replace(/<[^>]+>/g,'').replace(/\s+/g,' '),
      expr:ans3(u), check:v=>+v.x===rest, show:L(N+' − '+k+' = '+rest)+' '+u,
      explain:'1️⃣ החלק: '+L(N+' : '+n+' = '+k)+'<br>2️⃣ ⚠️ שואלים מה <b>נשאר</b>! '+L(N+' − '+k+' = '+rest)+'<br>💬 '+rest+' '+u+'.',
      hint:'שני שלבים: קודם מוצאים את '+fr(n)+', ואז מורידים אותו מ-'+N+'.'}; }};
  MTY.wpTwo={gen(){ const n1=pick([3,4,5,6,9]), n2=pick([2,3,5,6]); return {n1,k1:ri(2,9),n2,k2:ri(2,9),i:ri(0,1)}; },
    build({n1,k1,n2,k2,i}){ const A=n1*k1, B=n2*k2, s=k1+k2;
      const t=i?'לרוני '+A+' שאלות בחשבון ו-'+B+' שאלות באנגלית. היא פתרה '+fr(n1)+' מהשאלות בחשבון ו-'+fr(n2)+' מהשאלות באנגלית. כמה שאלות פתרה בסך הכול?'
               :'בתשבץ '+A+' הגדרות במאוזן ו-'+B+' הגדרות במאונך. שמואל פתר '+fr(n1)+' מההגדרות במאוזן ו-'+fr(n2)+' מההגדרות במאונך. כמה הגדרות פתר שמואל?';
      const u=i?'שאלות':'הגדרות';
      return {kind:'keypad',maxD:3,ins:'📖 '+t,q:t.replace(/<[^>]+>/g,'').replace(/\s+/g,' '),expr:ans3(u),check:v=>+v.x===s,show:L(k1+' + '+k2+' = '+s)+' '+u,
        explain:'1️⃣ '+L(A+' : '+n1+' = '+k1)+'<br>2️⃣ '+L(B+' : '+n2+' = '+k2)+'<br>3️⃣ ביחד: '+L(k1+' + '+k2+' = '+s),
        hint:'שלושה שלבים: חלק ראשון, חלק שני, ואז מחברים.'}; }};
  MTY.wpCmp={gen(){ const eq=Math.random()<.35; const n1=pick([2,3,4,5,8]), k1=ri(3,9); let n2=pick([2,3,4,5,8]), k2;
      if(eq){ if(n2===n1) n2=n1===2?4:2; k2=k1; } else { k2=ri(3,9); if(k2===k1) k2=k1+1; }
      return {n1,k1,n2,k2,i:ri(0,1)}; },
    build({n1,k1,n2,k2,i}){ const A=n1*k1, B=n2*k2, P=i?['הילי','רוני']:['אברהם','יצחק'];
      const hs=i?'חסכה':'חסך', bz=i?'בזבזה':'בזבז';
      const t=P[0]+' '+hs+' '+A+' ₪ ו'+bz+' '+fr(n1)+' מהם. '+P[1]+' '+hs+' '+B+' ₪ ו'+bz+' '+fr(n2)+' מהם. מי '+(i?'בזבזה':'בזבז')+' יותר כסף?';
      const ans=k1>k2?'a':(k1<k2?'b':'e');
      return {kind:'choice',choices:[{v:'a',l:P[0]},{v:'b',l:P[1]},{v:'e',l:'שניהם אותו דבר'}],ans,ins:'📖 '+t,q:t.replace(/<[^>]+>/g,''),expr:'',
        show:ans==='e'?'שניהם בזבזו '+k1+' ₪':(ans==='a'?P[0]:P[1])+' ('+Math.max(k1,k2)+' ₪)',
        explain:P[0]+': '+L(A+' : '+n1+' = '+k1)+' ₪<br>'+P[1]+': '+L(B+' : '+n2+' = '+k2)+' ₪<br>'+(ans==='e'?'אותו דבר! לא מספיק להסתכל על הסכום או על השבר — צריך לחשב.':'מחשבים כל אחד, ואז משווים.'),
        hint:'חשבי כמה בזבז כל אחד, ואז השווי.'}; }};
  MTY.wp3={gen(){ const k=ri(2,8); return {N:12*k*pick([1,2]),i:ri(0,1)}; },
    build({N,i}){ const d1=N/3, d2=N/4, d3=N-d1-d2;
      const t=i?'בטיול שנתי עברו התלמידים '+N+' ק״מ. ביום הראשון עברו '+fr(3)+' מהדרך, ביום השני '+fr(4)+' מהדרך, ושאר הדרך ביום השלישי. כמה ק״מ עברו ביום השלישי?'
               :'בספר '+N+' עמודים. ביום ראשון אביב קראה '+fr(3)+' מהספר, ביום שני '+fr(4)+' מהספר, ואת השאר ביום שלישי. כמה עמודים קראה ביום שלישי?';
      const u=i?'ק״מ':'עמודים';
      return {kind:'keypad',maxD:3,ins:'📖 '+t,q:t.replace(/<[^>]+>/g,'').replace(/\s+/g,' '),expr:ans3(u),check:v=>+v.x===d3,show:L(N+' − '+d1+' − '+d2+' = '+d3)+' '+u,
        explain:'1️⃣ יום ראשון: '+L(N+' : 3 = '+d1)+'<br>2️⃣ יום שני: '+L(N+' : 4 = '+d2)+'<br>3️⃣ השאר: '+L(N+' − '+d1+' − '+d2+' = '+d3),
        hint:'מוצאים כמה ביום הראשון וכמה ביום השני, ומורידים את שניהם מ-'+N+'.'}; }};
  MTY.wpHalf={gen(){ return {N:8*ri(3,30)}; },
    build({N}){ const y=N/2, b=y/2;
      const t='שלמה נבחן על '+N+' דפי גמרא. יוסף נבחן על '+fr(2)+' ממספר הדפים של שלמה. בנימין נבחן על '+fr(2)+' ממספר הדפים של יוסף. על כמה דפים נבחן בנימין?';
      return {kind:'keypad',maxD:3,ins:'📖 '+t,q:t.replace(/<[^>]+>/g,'').replace(/\s+/g,' '),expr:ans3('דפים'),check:v=>+v.x===b,show:L(y+' : 2 = '+b)+' דפים',
        explain:'1️⃣ יוסף: '+L(N+' : 2 = '+y)+'<br>2️⃣ בנימין: חצי מ<b>יוסף</b> (לא משלמה!): '+L(y+' : 2 = '+b),
        hint:'קודם מוצאים כמה יוסף. בנימין = חצי ממה שיצא ליוסף.'}; }};
  MTY.wpMix={gen(){ const d=pick([4,8]), c=ri(1,d-1), a=ri(c,d-1); return {w1:ri(2,5),a,c,d,w2:ri(0,1)}; },
    build(p){ const {w1,a,w2,c,d}=p, base=subBuild({w1,a,w2,c,d}), take=w2?MX(w2,c,d):F(c,d);
      const t='בבוקר היו בתבנית '+L(MX(w1,a,d))+' ק״ג בוטנים. גדעון קנה '+L(take)+' ק״ג. כמה ק״ג בוטנים נשארו בתבנית?';
      return Object.assign(base,{ins:'📖 '+t+'<small>שלם בתיבה הגדולה, שבר בתיבות הקטנות</small>',q:'בוטנים: '+base.q}); }};

  /* ---------- נושאים, מבחן חזרה ומרוץ ---------- */
  const MT2=[
    {k:'amx',n:'חיבור מספרים מעורבים',pg:'דף 1 · "מכתב שכתב גד" + "צעדו עם החץ"',ic:'➕',ty:['amA','amA','amA','amArrow']},
    {k:'smx',n:'חיסור מספרים מעורבים',pg:'דף 2',ic:'➖',ty:['smA','smB','smP','smP']},
    {k:'wmf',n:'חיסור שבר ממספר שלם',pg:'דף 3',ic:'🍕',ty:['wf1','wf1','wf2','wfC']},
    {k:'fof',n:'חלק של כמות',pg:'דף 5 · תרגילים 1–2',ic:'🔢',ty:['fq','fq','fqDiv']},
    {k:'wxf',n:'מספר שלם × שבר',pg:'דף 5 · תרגיל 3',ic:'✖️',ty:['wx']},
    {k:'wrd',n:'בעיות מילוליות',pg:'דפים 2 ו-4',ic:'📖',ty:['wpOne','wpRest','wpTwo','wpCmp','wp3','wpHalf','wpMix']}
  ];
  const EXAM2=['amA','amA','amA','amArrow','smA','smB','smP','wf1','wf2','wfC','fq','fqDiv','wx','wx','wpOne','wpRest','wpTwo','wpCmp','wpMix','wp3'];
  const RACE2=['amA','amA','smA','smP','wf1','wfC','wfC','fq','fq','wx','wx'];
  Object.assign(MT_T,{amA:35,amArrow:25,smA:20,smB:30,smP:40,wf1:20,wf2:30,wfC:8,fq:10,fqDiv:15,wx:12,wpOne:30,wpRest:40,wpTwo:50,wpCmp:40,wp3:60,wpHalf:45,wpMix:40});
  if(typeof M_TYPE_NAMES==='object') Object.assign(M_TYPE_NAMES,{amA:'חיבור מספרים מעורבים',amArrow:'צעדו עם החץ',smA:'מספר מעורב פחות שבר',smB:'חיסור מספרים מעורבים',smP:'חיסור עם פריטה',wf1:'שלם פחות שבר',wf2:'שלם פחות מספר מעורב',wfC:'השלמה לשלם',fq:'חלק של כמות',fqDiv:'חלק של כמות — לכתוב תרגיל',wx:'מספר שלם × שבר',wpOne:'בעיה: חלק של כמות',wpRest:'בעיה: כמה נשאר',wpTwo:'בעיה: שני חלקים',wpCmp:'בעיה: מי יותר',wp3:'בעיה: שלושה ימים',wpHalf:'בעיה: חצי מחצי',wpMix:'בעיה: מספרים מעורבים'});

  const MT1=MT.slice(), EX1=M_EXAM.slice(), RC1=M_RACE.slice();
  const isNew=ex=>!!(ex&&(ex.mt==='mix2'||ex.id===EXID));
  window.TM_MTFOR=ex=>isNew(ex)?MT2:MT1;
  function use(ex){ const n=isNew(ex);
    MT.splice(0,MT.length,...(n?MT2:MT1)); M_EXAM.splice(0,M_EXAM.length,...(n?EXAM2:EX1)); M_RACE.splice(0,M_RACE.length,...(n?RACE2:RC1)); }
  window.TM_MTUSE=use;

  /* נושא ותווית לכל סוג — גם כשהסט הפעיל הוא הישן */
  const _top=mTopicOf; mTopicOf=function(t){ const T=MT2.find(x=>x.ty.includes(t)); return T?T.k:_top(t); };
  const _mb=mBuild; mBuild=function(spec){ const it=_mb(spec); const T=spec&&MT2.find(x=>x.ty.includes(spec.t)); if(T) it.tp='חשבון · '+T.n; return it; };

  /* ---------- הטעויות מהדפים של אביב (נכנסות ל"חזרה על טעויות") ---------- */
  const SHEET2=[
    ['amA',{w1:3,a:7,w2:1,c:7,d:10}],['amA',{w1:5,a:11,w2:2,c:11,d:15}],['amA',{w1:1,a:5,w2:4,c:5,d:6}],
    ['amA',{w1:1,a:7,w2:3,c:7,d:12}],['amA',{w1:1,a:3,w2:2,c:3,d:10}],['amA',{w1:4,a:5,w2:1,c:3,d:8}],
    ['amA',{w1:2,a:1,w2:2,c:3,d:4}],['amA',{w1:2,a:5,w2:3,c:7,d:9}],
    ['wpTwo',{n1:9,k1:5,n2:6,k2:5,i:0}],['wpRest',{i:0,n:9,k:3}]
  ].map(([t,p])=>({t,p,src:'sheet'}));
  const _open=mOpen;
  mOpen=function(ex){
    use(ex);
    try{ if(isNew(ex)&&!lsGet('rh_m_seed_'+ex.id)){ MS.ex=ex; MS.st=mLoad();
      SHEET2.slice().reverse().forEach(s=>{ const k=JSON.stringify(s); if(!MS.st.rev.some(r=>JSON.stringify(r.s)===k)) MS.st.rev.unshift({s,c:0,due:0}); });
      mSave(); lsSet('rh_m_seed_'+ex.id,'1'); } }catch(e){}
    return _open(ex);
  };

  /* ---------- 📘 הסברים קצרים ---------- */
  const _learn=mLearn;
  mLearn=function(){
    if(!isNew(MS.ex)) return _learn.apply(this,arguments);
    mStop(); MS.screen='sub-learn'; mSetTitle('📘 הסברים קצרים');
    const C=(k,t,h)=>'<div class="m-card m-learn"><h3>'+t+'</h3>'+h+'<button type="button" class="go" data-p="'+k+'">לתרגל את זה ←</button></div>';
    let h=C('amx','➕ חיבור מספרים מעורבים','<p><b>שלמים עם שלמים, שברים עם שברים.</b> המכנה לא משתנה.</p><div class="ex">'+L(MX(3,7,10)+' + '+MX(1,7,10))+'<br>1️⃣ שלמים: '+L('3 + 1 = 4')+'<br>2️⃣ מונים: '+L('7 + 7 = 14')+' ← '+L(F(14,10))+'<br>3️⃣'+L(F(14,10))+' גדול מ-1! '+L(F(14,10)+' = '+MX(1,4,10))+' ← עוד שלם<br>✅ '+L(MX(5,4,10)+' = '+MX(5,2,5))+'</div>'+
      '<p class="warn">⚠️ שתי טעויות שהיו בדף:<br>• לחבר רק את השלמים ולהעתיק את השבר ✗<br>• להשאיר '+L(MX(5,8,8))+' — אבל '+L(F(8,8))+' = 1, אז התשובה '+L('6')+' ✓</p><p>🧠 <b>טריק:</b> מונה גדול מהמכנה או שווה לו? <b>"שבר שמן" — מוציאים ממנו שלם!</b></p>')+
      C('smx','➖ חיסור מספרים מעורבים','<p>בדיוק כמו בחיבור: <b>שלם משלם, שבר משבר</b>, המכנה לא משתנה. ובסוף — לצמצם.</p><div class="ex">'+L(MX(4,5,9)+' − '+MX(2,2,9))+'<br>שלמים: '+L('4 − 2 = 2')+' · שברים: '+L(F(5,9)+' − '+F(2,9)+' = '+F(3,9))+'<br>✅ '+L(MX(2,3,9)+' = '+MX(2,1,3))+'</div><p>🧠 <b>לצמצם</b> = לחלק את המונה ואת המכנה באותו מספר. '+L(F(3,9))+': שניהם מתחלקים ב-3 ← '+L(F(1,3))+'</p><p>🔓 <b>פריטה:</b> השבר הראשון קטן מהשני? פורטים שלם אחד לחתיכות.</p><div class="ex">'+L(MX(5,1,4)+' − '+MX(2,3,4))+'<br>'+L(F(1,4))+' קטן מ-'+L(F(3,4))+' ← '+L(MX(5,1,4)+' = '+MX(4,5,4))+'<br>שלמים: '+L('4 − 2 = 2')+' · שברים: '+L(F(5,4)+' − '+F(3,4)+' = '+F(2,4))+'<br>✅ '+L(MX(2,2,4)+' = '+MX(2,1,2))+'</div>')+
      C('wmf','🍕 חיסור שבר ממספר שלם','<p>אין שבר לחסר ממנו? <b>"שוברים" שלם אחד לחתיכות</b> 🍕</p><div class="ex">'+L('3 − '+F(1,4))+'<br>'+L('3 = '+MX(2,4,4))+' (שלם אחד = '+L(F(4,4))+')<br>'+L(MX(2,4,4)+' − '+F(1,4)+' = '+MX(2,3,4))+'</div><p>🧠 <b>קיצור דרך:</b> השלם קטן ב-1, והשבר = מה שחסר עד שלם. '+L('3 − '+F(1,4))+' ← '+L('2')+' ו-'+L(F(3,4))+'</p><div class="ex">'+L('4 − '+MX(3,1,3)+' = '+F(2,3))+' (כי '+L(MX(3,1,3)+' + '+F(2,3)+' = 4')+')</div>')+
      C('fof','🔢 חלק של כמות','<p>'+L(F(1,5))+' מ-40 = מחלקים את 40 ל-<b>5</b> (המכנה!).</p><div class="ex">'+L(F(1,5)+' × 40 = 40 : 5 = 8')+'</div><p class="warn">⚠️ כותבים קודם את הכמות: '+L('56 : 8 = 7')+' ולא '+L('8 : 56')+'</p><p>🧠 <b>טריק:</b> "המכנה אומר לכמה חברים מחלקים".</p>')+
      C('wxf','✖️ מספר שלם × שבר','<p>כופלים <b>רק את המונה</b>. המכנה נשאר.</p><div class="ex">'+L('3 × '+F(2,11)+' = '+F('3 × 2',11)+' = '+F(6,11))+'</div><p>🧠 למה? '+L('3 × '+F(2,11))+' זה '+L(F(2,11)+' + '+F(2,11)+' + '+F(2,11))+' — מוסיפים חלקים, הגודל שלהם לא משתנה.</p>')+
      C('wrd','📖 בעיות מילוליות','<p>1️⃣ קוראים פעמיים. 2️⃣ מסמנים <b>מה שואלים</b>. 3️⃣ כותבים תרגיל. 4️⃣ עונים במשפט מלא.</p><div class="ex">"שטח 27 מ״ר, '+L(F(1,9))+' ארגז חול, <b>בשאר</b> מדשאה. כמה למדשאה?"<br>חול: '+L('27 : 9 = 3')+'<br>⚠️ שואלים על <b>השאר</b>: '+L('27 − 3 = 24')+' מ״ר</div><p class="warn">מילים שאומרות "עוד שלב": <b>השאר · נשארו · בסך הכול · ביחד · מי יותר</b></p>');
    const body=mEl('mBody'); body.innerHTML=h;
    body.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>mPractice(b.dataset.p));
    mTop();
  };

  /* ---------- ⏱️ משחקים: ספרינט, מרוץ, 🔐 המכתב הסודי ---------- */
  const _games=mGames;
  mGames=function(){
    if(!isNew(MS.ex)) return _games.apply(this,arguments);
    mStop(); MS.screen='sub-games'; mSetTitle('⏱️ משחקים'); const b=MS.st.best;
    const R=(k,ic,t,s,best)=>'<button type="button" class="m-row" data-g="'+k+'"><span class="ic">'+ic+'</span><span class="tx"><b>'+t+'</b><small>'+s+'</small></span>'+(best!=null?'<span class="pc">🏆 '+best+'</span>':'')+'</button>';
    const body=mEl('mBody');
    body.innerHTML='<div class="m-h">מהר יותר = יותר נקודות!</div>'+
      R('code','🔐','המכתב הסודי','כל תרגיל נכון חושף אות. מה כתוב במכתב?',b.code)+
      R('sprint','⚡','ספרינט 10','10 תרגילים. נכון ומהר = יותר נקודות',b.sprint)+
      R('race','🏁','מרוץ של דקה','כל תשובה נכונה = נקודה. מהר = עוד ⭐',b.race);
    body.querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>({code:mCode,sprint:mSprint,race:mRace})[x.dataset.g]());
    mTop();
  };
  const MSGS=['כל הכבוד אביב','את אלופה','שברים זה כיף','נפגש בגינה','אביב תותחית','הצלחה במבחן'];
  function mCode(){
    mStop(); MS.screen='game'; MS.back=mGames; mSetTitle('🔐 המכתב הסודי');
    const msg=pick(MSGS), letters=[...new Set(msg.replace(/\s/g,''))], open=new Set(), t0=Date.now();
    const pool=['amA','amA','smA','smB','smP','wf1','wf2','wfC','fq','wx','amArrow'], seen=new Set();
    let li=0, right=0, n=0;
    const body=mEl('mBody'); body.innerHTML='<div class="m-card"><div class="m-ins">כל תרגיל נכון חושף אות במכתב ✉️</div><div id="mCodeMsg" dir="rtl" style="font-size:1.55em;font-weight:800;letter-spacing:.08em;text-align:center;margin:6px 0;line-height:1.7"></div></div><div class="m-card m-q"></div>';
    const draw=()=>{ mEl('mCodeMsg').innerHTML=msg.split(' ').map(w=>[...w].map(ch=>open.has(ch)?'<span style="color:var(--acc-fg,#17794D)">'+ch+'</span>':'<span style="opacity:.45">_</span>').join('')).join('&nbsp;&nbsp;&nbsp;'); };
    const host=body.querySelector('.m-q');
    mI(()=>{ mEl('mTimer').textContent='⏱️ '+fmtClock(Date.now()-t0); },500);
    const q=()=>{
      draw();
      if(li>=letters.length){ const score=Math.max(10,right*10-Math.floor((n-right)*5)); mGameEnd('code',score,['✉️ המכתב: <b>'+msg+'</b>',right+' נכונות מתוך '+n+' · זמן: '+fmtClock(Date.now()-t0)],mCode); return; }
      const it=mMakeUnique(pick(pool),seen);
      mItem(host,it,{hint:false,onDone:good=>{ n++; mSound(good); mRecord('m_cd',it,good);
        if(good){ right++; open.add(letters[li]); li++; draw(); }
        mFeedback(host,it,good,'practice',q); }});
      mTop();
    };
    q();
  }
  if(typeof GAME_NAMES==='object') GAME_NAMES.m_cd='חשבון — המכתב הסודי';

  /* מבחן מוצלח במצב של בחינה זו — כמו הקיים (M_EXAM מוחלף ב-use) */

  /* 🔍 תפסי את הטעות — גרסת חשבון (אושר 15.12 לילה, נבנה 16.12 לילה בישיבת צוות):
     בסבב תרגול של 10+ תרגילים, 2 תרגילי חיבור/חיסור מספרים מעורבים (amA/smB/smP) מוחלפים
     ב"תלמידה אחרת פתרה" — פתרון בשלבים עם טעות אחת, והילדה לוחצת על השלב השגוי.
     לא 2 הראשונים, לא חזרות (_rv). בלי כפתור חדש. it.cm=1 (addSteps לא נוגע בו). */
  const CM_T={amA:1,smB:1,smP:1}, CM_N=['נועה','מאיה','שירה','טליה','יעל','הדס'];
  const nz=(W,n,d)=>{ while(n>=d){ W++; n-=d; } return nice(W*d+n,d); };
  function cmBuild(spec){
    const t=spec.t, p=spec.p, {w1,a,w2,c,d}=p, plus=t==='amA', br=t==='smP';
    const right=w2?MX(w2,c,d):F(c,d), op=plus?' + ':' − ';
    /* שלבים נכונים: [תווית, ערך] */
    let W, fn, fd=d, steps=[];
    if(br){ W=w1-1-w2; fn=a+d-c;
      steps.push({k:'br',ok:L(MX(w1,a,d)+' = '+(w1-1?MX(w1-1,a+d,d):F(a+d,d))),bad:L(MX(w1,a,d)+' = '+(w1-1?MX(w1-1,a+1,d):F(a+1,d)))}); }
    else { W=plus?w1+w2:w1-w2; fn=plus?a+c:a-c; }
    const W1=br?w1-1:w1, A1=br?a+d:a;
    const ws={k:'w',ok:L(W1+op+w2+' = '+W),bad:null}, fs={k:'f',ok:L(F(A1,d)+op+F(c,d)+' = '+F(fn,d)),bad:null};
    if(fn===0) return null;   /* שבר 0 — לא תרגיל טוב לזה */
    if(w2) steps.push(ws); steps.push(fs);   /* בלי שלם שני — אין שורת "שלמים" (6 − 0 = 6) */
    /* הטעות */
    let kinds=br?['br','w','f','end']:(plus&&fn>=d?['w','f','end','end']:['w','f','end']); if(!w2) kinds=kinds.filter(x=>x!=='w');
    const k=pick(kinds);
    let bW=W, bn=fn, bd=d, brokeEnd=false;
    if(k==='br'){ /* פרטה לא נכון: הוסיפה 1 במקום d למונה */ bn=a+1-c; if(bn<0){ return null; } }
    if(k==='w'){ bW=br?w1-w2:W+(Math.random()<.5?1:-1); if(bW<0) bW=W+1; ws.bad=L(W1+op+w2+' = '+bW); }
    if(k==='f'){
      if(plus&&Math.random()<.6){ bd=2*d; fs.bad=L(F(A1,d)+op+F(c,d)+' = '+F(fn,2*d)); }   /* חיברה גם את המכנים */
      else { bn=fn+(fn>0&&Math.random()<.5?-1:1); fs.bad=L(F(A1,d)+op+F(c,d)+' = '+F(bn,d)); }
    }
    let endOk=nice((W*d+fn),d), endBad;
    if(k==='end'){
      if(plus&&fn>=d){ brokeEnd=true; endBad=L(fn-d?MX(W,fn-d,d):String(W)); }  /* שכחה להעביר את השלם */
      else { endBad=L(nz(W+(W>0&&Math.random()<.5?-1:1),fn,d)); brokeEnd=true; }
    }
    if(k==='br'){ fs.bad=L(F(a+1,d)+op+F(c,d)+' = '+F(bn,d)); }
    /* התשובה הסופית של "התלמידה" — לפי השלבים שלה */
    const endStu=brokeEnd?endBad:L(bd===d?nz(bW,bn,d):nice(bW*bd+bn,bd));
    const lines=steps.map((s,i)=>({h:['1️⃣','2️⃣','3️⃣'][i]+' '+(s.k==='br'?'פורטים שלם: ':s.k==='w'?'שלמים: ':'שברים: ')+((s.k===k&&s.bad)?s.bad:s.ok),bad:s.k===k,fix:s.ok}));
    lines.push({h:'✅ התשובה: '+endStu,bad:k==='end',fix:'✅ '+L(endOk)});
    const nm=pick(CM_N), wi=lines.findIndex(x=>x.bad);
    const it={kind:'choice',cm:1,ins:'🔍 תפסי את הטעות<small>'+nm+' פתרה. באיזה שלב היא טעתה?</small>',
      expr:MX(w1,a,d)+OP(plus?'+':'−')+right+EQ+'?',
      choices:lines.map((x,i)=>({l:x.h,v:String(i)})), ans:String(wi),
      show:lines[wi].h.replace(/^✅ התשובה: /,'✅ '),
      explain:'הטעות של '+nm+' בשלב הזה. צריך להיות: '+lines[wi].fix+'<br><br>הפתרון הנכון:<br>'+lines.filter(x=>x.h.indexOf('✅')<0).map(x=>x.h.split(':')[0]+': '+x.fix).join('<br>')+'<br>✅ '+L(endOk),
      onMount(h){ const c2=h.querySelector('.m-ch'); if(c2){ c2.classList.remove('two'); c2.style.gridTemplateColumns='1fr'; c2.querySelectorAll('.m-cb').forEach(b=>{ b.style.textAlign='right'; b.style.direction='rtl'; }); } }};
    it.okNote='נכון, תפסת! צריך להיות: '+lines[wi].fix;
    it.t=t; it.spec=spec; it.tp='חשבון · 🔍 תפסי את הטעות';
    return it;
  }
  window.TM_MCM={build:cmBuild};
  if(typeof mSeq==='function'){
    const _seq3=mSeq;
    mSeq=function(o){
      try{
        if(o&&o.mode==='practice'&&Array.isArray(o.items)&&o.items.length>=10){
          const its=o.items, free=[];
          its.forEach((it,i)=>{ if(i>=2&&it&&!it._rv&&!it.cm&&CM_T[it.t]&&it.spec&&it.spec.p) free.push(i); });
          for(let j=0;j<2&&free.length;j++){
            const i=free.splice(Math.floor(Math.random()*free.length),1)[0];
            const n=cmBuild(its[i].spec); if(n) its[i]=n;
          }
        }
      }catch(e){ console.warn('mcm',e); }
      return _seq3.apply(this,arguments);
    };
  }
})();
