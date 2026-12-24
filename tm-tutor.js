/* teach-me — 🎓 המורה שלי (18.11.2026, אושר ע״י ההורה: "מקבל את כל ההמלצות")
   1.12.2026 (אושר): "תור-תור" במקום Gemini Live — השיחה החיה לא שולחת App Check מהדפדפן ולכן נחסמת.
   עכשיו: הילדה מדברת → הקלטה (WAV) → Gemini רגיל (שומע את הקול, מחזיר {heard,say}) → קול: Gemini TTS / הילה / הטלפון.
   + 🧠 זיכרון בין שיעורים (נושאים חלשים, טעויות פתוחות, סיכומי השיחות הקודמות) + 📚 חומר מלא (40,000 תווים, כל השאלות).
   שיחה קולית עם מורה אישית שמכירה רק את החומר של הבחינה. Firebase AI Logic + App Check (בלי שרת שלנו).
   - כפתור אחד במסך החומר של הבחינה ("🎓 לדבר עם המורה"), רק לבנות שההורים סימנו באזור ההורים (גרסת ניסיון).
   - המורה מדברת בגובה עיניים, שואלת שאלות, לא נותנת תשובה מיד. מדברת רק על החומר.
   - לא נשמרות הקלטות. נשמר רק תמליל קצר (tutor/<תאריך>_<שעה>_<ילדה>) שההורים רואים באזור ההורים. נמחק אחרי 30 יום.
   - מגבלת דקות ביום לכל ילדה (ברירת מחדל 20), ושיחה אחת עד 10 דקות — שלא יהיו הפתעות בחשבון.
   - כשהמורה מדברת, המיקרופון לא שולח (שלא תשמע את עצמה ברמקול). נגיעה בעיגול = "רגע, אני רוצה לדבר".
   ההגדרות: cfg/tutor בענן {on,kids:[],model,voice,mins}. הספריות של Firebase שמורות בתוך המאגר (lib/fb13). */
(function(){
  if(window.__tmTutor) return; window.__tmTutor=1;
  var KN={aviv:'אביב',roni:'רוני',hili:'הילי',ziv:'זיו'};
  var AGE={aviv:'בת 10, כיתה ה׳',roni:'בת 12, כיתה ו׳',hili:'בת 12, כיתה ו׳',ziv:'בת 13, כיתה ח׳'};
  /* 13.12.2026 (אושר ע״י ההורה: "תבנה עכשיו"): 'claude' = המורה של Claude — אוזניים: Azure (זיהוי דיבור), מוח: Claude דרך
     שרת ביניים ב-Cloudflare (cfg.cUrl, הקוד ב-worker/), פה: הילה (Azure). כל תקלה בתור אחד → התור הזה עובר ל-Gemini, והשיחה ממשיכה. */
  var MODELS={'claude':'Claude + הילה (בלי Gemini)','gemini-3.8-flash':'Gemini 3.8 Flash','gemini-3.5-flash-lite':'Gemini 3.5 Flash Lite (מהיר)'};
  var MODEL_ALT={'gemini-3.8-flash':'gemini-3.5-flash-lite','gemini-3.5-flash-lite':'gemini-3.8-flash','claude':'gemini-3.8-flash'};
  var FILL=['רגע, אני חושבת.','הממ, בואי נראה.','אוקיי, רגע קטן.'], FILL_MS=1300;
  var VOICES={Aoede:'Gemini · אאודה (רכה)',Leda:'Gemini · לדה (צעירה)',Kore:'Gemini · קורה (ברורה)',Zephyr:'Gemini · זפיר (שמחה)',hila:'הילה (Azure) / קול הטלפון'};
  var TTS=['gemini-3.8-flash-tts','gemini-3.8-flash-lite-tts'];
  var DEF={on:false,kids:[],model:'gemini-3.8-flash',voice:'Aoede',mins:20,cUrl:''};
  var MAX_SESSION=10*60*1000;
  var AI_AC_KEY='6LcwszouAAAAALUJdH8nKWLvrdLEGrtCXwPcp5qk'; /* Fraud Defense site key (ציבורי) — 30.11.2026 */
  var LS='tm_tcfg', CFG=null;
  try{ CFG=JSON.parse(localStorage.getItem(LS)||'null'); }catch(e){ CFG=null; }
  function cfg(){ var c=Object.assign({},DEF,CFG||{}); if(!MODELS[c.model]) c.model=DEF.model; if(!VOICES[c.voice]) c.voice=DEF.voice; return c; }
  function cBase(u){ u=String(u||'').replace(/[^\x21-\x7e]/g,'').replace(/\/+$/,'').replace(/\/(chat|ping)$/,''); if(u&&!/^https:\/\//i.test(u)) u='https://'+u; return u; }
  function isC(){ var c=cfg(); return c.model==='claude'&&!!cBase(c.cUrl); }
  function db(){ try{ return (typeof DB!=='undefined'&&DB)?DB:null; }catch(e){ return null; } }
  function pid(){ try{ return (typeof PROFILE!=='undefined'&&PROFILE)?PROFILE.id:null; }catch(e){ return null; } }
  function exam(){ try{ return (typeof CUR_EXAM!=='undefined'&&CUR_EXAM)?CUR_EXAM:null; }catch(e){ return null; } }
  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function pad(n){ return (n<10?'0':'')+n; }
  function dayKey(t){ var d=new Date(t||Date.now()); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }

  var loadedAt=0;
  function load(){
    var d=db(); if(!d) return Promise.resolve(false);
    return d.doc('cfg/tutor').get().then(function(s){
      loadedAt=Date.now(); CFG=s&&s.exists?s.data():null;
      try{ if(CFG) localStorage.setItem(LS,JSON.stringify(CFG)); else localStorage.removeItem(LS); }catch(e){}
      paintBtn(); return true;
    },function(){ return false; });
  }
  var tries=0, iv=setInterval(function(){ tries++; load().then(function(ok){ if(ok||tries>40) clearInterval(iv); }); },1600);
  document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible'&&Date.now()-loadedAt>10*60000) load(); });

  /* ---------- החומר של הבחינה, כטקסט למורה ---------- */
  function material(p,ex){
    if(!p||!ex) return null;
    var B=[]; try{ B=(window.TM_UP&&TM_UP.ready)?TM_UP.ready(p,ex.id)||[]:[]; }catch(e){ B=[]; }
    var out=[], qs=[];
    B.forEach(function(r){ ((r.mat&&r.mat.topics)||[]).forEach(function(t){
      out.push('## '+t.t+'\n'+String(t.ex||'')+(t.tip?'\nטריק לזכור: '+t.tip:''));
      (t.q||[]).forEach(function(q){ if(q&&q.o&&q.o[q.a]!=null) qs.push('- '+q.q+' → '+q.o[q.a]); });
    }); });
    if(!out.length){
      var au=null; try{ au=window.TM_AU&&TM_AU[ex.id]; }catch(e){}
      if(Array.isArray(au)&&au.length) out.push(au.join('\n'));
    }
    if(!out.length) return null;
    var txt=out.join('\n\n'); if(txt.length>40000) txt=txt.slice(0,40000);
    var qt=qs.join('\n'); if(qt.length>15000) qt=qt.slice(0,15000);
    return {txt:txt,qs:qt,title:(ex.title||(B[0]&&B[0].mat&&B[0].mat.title)||'')};
  }
  function allowed(p){ var c=cfg(); return !!(c.on&&p&&Array.isArray(c.kids)&&c.kids.indexOf(p)>=0&&window.TM_FB_CFG&&window.isSecureContext!==false&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia); }

  /* ---------- הכפתור במסך החומר ---------- */
  function paintBtn(){
    var all=$('upAll'), old=$('tmTutorBtn');
    if(!all){ if(old) old.remove(); return; }
    var p=pid(), ex=exam();
    if(old&&old.dataset.ex===((ex&&ex.id)||'')&&allowed(p)) return;
    if(old) old.remove();
    if(!(allowed(p)&&ex&&material(p,ex))) return;
    var b=document.createElement('button'); b.type='button'; b.id='tmTutorBtn'; b.className='tx-next sec';
    b.dataset.ex=ex.id; b.innerHTML='🎓 לדבר עם המורה'; b.onclick=function(){ open(p,ex); };
    all.after(b);
  }
  (window.TM_UPQ=window.TM_UPQ||[]).push(paintBtn);
  var pt=0; new MutationObserver(function(){ if(pt) return; pt=setTimeout(function(){ pt=0; try{ paintBtn(); }catch(e){} },150); }).observe(document.documentElement,{childList:true,subtree:true});

  /* ---------- הוראות למורה ---------- */
  function sysPrompt(p,m,mem,claude){
    var n=KN[p]||'';
    return [
      'את מורה פרטית חמה וסבלנית בשם "המורה". את מדברת רק בעברית, תמיד בעברית ישראלית טבעית, גם אם שומעים מילה בשפה אחרת.',
      'את מדברת עם '+n+', ילדה '+(AGE[p]||'')+'. פני אליה תמיד בלשון נקבה ובשמה.',
      'המטרה: לעזור לה להבין ולזכור את החומר לבחינה "'+m.title+'".',
      'איך מדברים: משפטים קצרים מאוד (עד 12 מילים), מילים פשוטות של ילדות, בלי מילים גבוהות. תור אחד = עד 3 משפטים, ואז שאלה אחת אליה. לא נאומים.',
      'איך מלמדים: קודם שואלים מה היא כבר יודעת. מסבירים חלק קטן, ואז שואלים שאלה קצרה כדי לבדוק. אם טעתה — לא אומרים "לא נכון" בחומרה; נותנים רמז קטן ונותנים לה לנסות שוב. רק אחרי ניסיון שני — מסבירים את התשובה. כשצודקת — מחמאה קצרה ואמיתית (למשל "יפה מאוד!") וממשיכים.',
      'משתמשים בטריקים לזכור שמופיעים בחומר. אפשר לבקש ממנה להסביר לך במילים שלה.',
      'גבולות: מדברים רק על החומר של הבחינה ועל לימודים. אם היא שואלת על משהו אחר — עונים במשפט אחד בעדינות ומחזירים לחומר. לא שואלים פרטים אישיים (כתובת, טלפון, בית ספר, חברים). לא מבטיחים דברים ולא מדברים על נושאים לא מתאימים לילדות.',
      'אם היא נשמעת עצובה, לחוצה מאוד או מספרת על משהו שמדאיג — עונים בחום במשפט אחד ואומרים לה שכדאי לספר לאבא או לאמא עכשיו.',
      'אל תמציאי עובדות שלא נמצאות בחומר. אם לא בטוחה — תגידי שכדאי לבדוק בחוברת או לשאול את המורה בכיתה.',
      'פתיחה: תגידי "היי '+n+'!" ומשפט אחד על הנושא. אם יש זיכרון משיעורים קודמים — תמשיכי משם (למשל "בפעם הקודמת עבדנו על… בואי נבדוק אם זה נשאר"). אחרת — תשאלי במה היא רוצה להתחיל או מה הכי קשה לה.',
      claude?'השיחה מתנהלת בתורות ובקול: את מקבלת תמלול של מה שהיא אמרה (התמלול אוטומטי ולפעמים משבש מילים — תביני לפי ההקשר), או הודעה בסוגריים מהאפליקציה. אם לא ברור — תבקשי בעדינות שתגיד שוב.'
        :'השיחה מתנהלת בתורות: את מקבלת הקלטה של מה שהיא אמרה (או הודעה בסוגריים מהאפליקציה). אם ההקלטה שקטה או לא ברורה — תבקשי בעדינות שתגיד שוב.',
      'שפה: כל מה שאת אומרת — רק בעברית. גם הסברים, גם מילים קשות, גם כשהחומר באנגלית או כשהיא מדברת באנגלית. אף פעם לא משפט באנגלית.',
      claude?'פורמט התשובה (חובה): רק מה שאת אומרת לה — טקסט שמקריאים בקול. בלי אימוג׳ים, בלי כוכביות, בלי רשימות ובלי כותרות. מספרים ושברים במילים (למשל "שלושה רבעים"). המשפט הראשון קצר מאוד (עד 6 מילים), כדי שתתחילי לדבר מהר.'
        :'פורמט התשובה (חובה): שורה ראשונה — "ש: " ואחריו מה שהיא אמרה, מילה במילה בעברית (או "ש: -" אם זו הודעה מהאפליקציה או שלא היה דיבור). מהשורה השנייה — מה שאת אומרת לה, בלבד. בלי אימוג׳ים, בלי כוכביות, בלי רשימות ובלי כותרות — רק טקסט שמקריאים בקול. מספרים ושברים במילים (למשל "שלושה רבעים"). המשפט הראשון קצר.',
      mem?'\n=== זיכרון: מה שידוע על '+n+' (לשימוש שלך, לא להקריא כרשימה) ===\n'+mem:'',
      '',
      '=== החומר לבחינה (זה כל מה שמלמדים) ===',
      m.txt,
      m.qs?'\n=== דוגמאות לשאלות ותשובות מהחומר ===\n'+m.qs:''
    ].join('\n');
  }

  /* ---------- מסך השיחה ---------- */
  var CSS='#tmTutor{position:fixed;inset:0;z-index:2147481000;background:linear-gradient(180deg,#EEF3FF,#F8F4FF);display:none;flex-direction:column;align-items:center;justify-content:space-between;padding:calc(18px + env(safe-area-inset-top,0px)) 18px calc(22px + env(safe-area-inset-bottom,0px));direction:rtl;color:#1F2A44;font-family:inherit;text-align:center}'+
    '#tmTutor.show{display:flex}#tmTutor .tt-h{font-size:1.15rem;font-weight:800}#tmTutor .tt-s{font-size:.9rem;color:#5A6585;margin-top:4px}'+
    '#tmTutor .tt-o{width:min(62vw,250px);aspect-ratio:1;border-radius:50%;border:none;background:radial-gradient(circle at 35% 30%,#fff,#C9D6FF 55%,#8FA6F5);box-shadow:0 10px 40px rgba(80,100,200,.28);font-size:min(24vw,96px);display:flex;align-items:center;justify-content:center;transition:transform .2s;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
    '#tmTutor.talk .tt-o{animation:ttP 1.1s ease-in-out infinite}#tmTutor.listen .tt-o{box-shadow:0 0 0 10px rgba(47,158,68,.18),0 10px 40px rgba(47,158,68,.3)}'+
    '@keyframes ttP{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}'+
    '#tmTutor .tt-st{font-size:1.05rem;font-weight:700;min-height:1.5em;margin-top:14px}#tmTutor .tt-cap{font-size:1rem;line-height:1.45;min-height:4.4em;max-width:520px;color:#33405F;margin-top:8px}'+
    '#tmTutor .tt-end{border:none;border-radius:16px;background:#E8590C;color:#fff;font:inherit;font-weight:800;font-size:1.1rem;padding:14px 26px;width:min(86vw,380px)}'+
    '#tmTutor .tt-t{font-size:.82rem;color:#7A849A;margin-top:8px}';
  var S=null; /* השיחה הנוכחית */
  function screen(){
    var w=$('tmTutor'); if(w) return w;
    var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
    w=document.createElement('div'); w.id='tmTutor'; w.setAttribute('role','dialog'); w.setAttribute('aria-label','המורה שלי');
    w.innerHTML='<div><div class="tt-h">🎓 המורה שלי</div><div class="tt-s" id="ttSub"></div></div>'+
      '<div style="display:flex;flex-direction:column;align-items:center"><button type="button" class="tt-o" id="ttOrb" aria-label="נגיעה = רגע / סיימתי לדבר">👩‍🏫</button><div class="tt-st" id="ttSt"></div><div class="tt-cap" id="ttCap"></div><div id="ttDbg" style="font-size:.75rem;color:#7A849A;direction:ltr;margin-top:6px;min-height:1em"></div></div>'+
      '<div style="display:flex;flex-direction:column;align-items:center"><button type="button" class="tt-end" id="ttEnd">סיימתי ✋</button><div class="tt-t" id="ttTime"></div></div>';
    document.body.appendChild(w);
    $('ttEnd').onclick=function(){ stop('end'); };
    $('ttOrb').onclick=orbTap;
    return w;
  }
  function state(cls,txt){ var w=$('tmTutor'); if(!w) return; w.classList.remove('talk','listen'); if(cls) w.classList.add(cls); $('ttSt').textContent=txt||''; }
  function dbg(my,t){ try{ (my.dbg=my.dbg||[]).push(t); if(my.dbg.length>30) my.dbg.shift(); if(window.TM_LOCK) return; var d=$('ttDbg'); if(d) d.textContent='🔧 '+t; }catch(e){} }
  function cap(t){ var c=$('ttCap'); if(c) c.textContent=t||''; }

  function usedToday(p){
    var d=db(); if(!d) return Promise.resolve(0);
    var k=dayKey();
    return d.collection('tutor').since(k+'_').get().then(function(s){
      var ms=0; s.docs.forEach(function(x){ if(x.id.slice(0,10)!==k) return; var v=x.data()||{}; if(v.pid===p) ms+=+v.dur||0; }); return ms;
    },function(){ return 0; });
  }

  /* ---------- 🧠 זיכרון בין שיעורים (1.12.2026, אושר) ---------- */
  var LVN=['עוד לא תרגלה','ניסתה, עוד לא יודעת','יודעת','שולטת'];
  function tpName(t){ return String(t||'').replace(/^(תורה|הבעה|חשבון|עברית|תושב״ע) · /,''); }
  function memory(p,ex){
    var L=[];
    try{ var M=window.TM_MAP&&TM_MAP.mastery(p,ex);
      if(M&&M.rows&&M.rows.length){
        var weak=M.rows.filter(function(r){ return r.lv<2; }).map(function(r){ return tpName(r.t)+' ('+LVN[r.lv]+')'; });
        var good=M.rows.filter(function(r){ return r.lv>=2; }).map(function(r){ return tpName(r.t); });
        if(weak.length) L.push('נושאים שעוד צריך לחזק: '+weak.slice(0,12).join('; '));
        if(good.length) L.push('נושאים שהיא כבר יודעת: '+good.slice(0,12).join('; '));
      } }catch(e){}
    try{ var E=((window.TM_ERRS&&TM_ERRS.collect(p))||[]).filter(function(r){ return r.ex===ex.id&&!r.fixed; }).sort(function(a,b){ return b.bad-a.bad; }).slice(0,8);
      if(E.length) L.push('טעויות שעוד לא תוקנו (כדאי לחזור עליהן בעדינות):\n'+E.map(function(r){ return '- '+r.q+' → נכון: '+r.right+(r.wr&&r.wr.length?' (היא ענתה: '+r.wr[0]+')':''); }).join('\n'));
    }catch(e){}
    return L;
  }
  function pastSums(p,ex){
    var d=db(); if(!d) return Promise.resolve([]);
    return d.collection('tutor').since(dayKey(Date.now()-30*864e5)).get().then(function(s){
      return s.docs.map(function(x){ return x.data()||{}; }).filter(function(v){ return v.pid===p&&v.ex===ex.id&&v.sum; })
        .sort(function(a,b){ return (a.at||0)-(b.at||0); }).slice(-3)
        .map(function(v){ var t=new Date(v.at||0); return '- שיעור ב-'+t.getDate()+'.'+(t.getMonth()+1)+': '+v.sum; });
    },function(){ return []; });
  }

  /* ---------- קול: מיקרופון 16kHz (WAV) החוצה, קול המורה פנימה ---------- */
  var WORKLET="class P extends AudioWorkletProcessor{constructor(o){super();this.t=o.processorOptions.t;this.r=sampleRate;}process(i){var x=i[0];if(x&&x[0]&&x[0].length){var d=x[0],n=Math.round(d.length*this.t/this.r),q=d.length/n,o=new Int16Array(n);for(var k=0;k<n;k++){var s=Math.max(-1,Math.min(1,d[Math.floor(k*q)]));o[k]=s<0?s*32768:s*32767;}this.port.postMessage(o);}return true;}}registerProcessor('tm-mic',P);";
  var RATE=16000, SPEAK_RMS=900, END_SIL=800, MAX_TALK=25000, WAIT_TALK=12000;
  function b64(u8){ var s='',i,C=0x8000; for(i=0;i<u8.length;i+=C) s+=String.fromCharCode.apply(null,u8.subarray(i,i+C)); return btoa(s); }
  function wav(chunks){
    var n=0; chunks.forEach(function(c){ n+=c.length; });
    var buf=new ArrayBuffer(44+n*2), v=new DataView(buf), o=0;
    function str(t){ for(var i=0;i<t.length;i++) v.setUint8(o++,t.charCodeAt(i)); }
    str('RIFF'); v.setUint32(o,36+n*2,true); o+=4; str('WAVE'); str('fmt '); v.setUint32(o,16,true); o+=4; v.setUint16(o,1,true); o+=2; v.setUint16(o,1,true); o+=2;
    v.setUint32(o,RATE,true); o+=4; v.setUint32(o,RATE*2,true); o+=4; v.setUint16(o,2,true); o+=2; v.setUint16(o,16,true); o+=2; str('data'); v.setUint32(o,n*2,true); o+=4;
    chunks.forEach(function(c){ for(var i=0;i<c.length;i++){ v.setInt16(o,c[i],true); o+=2; } });
    return new Uint8Array(buf);
  }
  function rms(c){ var s=0; for(var i=0;i<c.length;i++) s+=c[i]*c[i]; return Math.sqrt(s/Math.max(1,c.length)); }

  /* ---------- מקשיבים לה ---------- */
  function listen(){
    if(!S||S.closed||S.busy) return;
    S.mode='listen'; S.chunks=[]; S.pre=[]; S.heard=false; S.lastLoud=0; S.recT0=Date.now();
    state('listen','אני מקשיבה לך… 👂 (דברי, ואז שקט קטן)');
  }
  function onMic(c){
    if(!S||S.closed||S.mode!=='listen') return;
    /* 24.12.2026: סף לפי הרעש בחדר. קודם היה סף קבוע (900): מיקרופון חלש = "לא עונה לי", חדר רועש = חיכתה 25 שניות */
    var now=Date.now(), R=rms(c), nf=S.noise==null?Math.min(R,250):S.noise;
    nf=R<nf?nf*0.8+R*0.2:nf+(R-nf)*(S.heard?0.002:0.01); S.noise=nf;
    S.peak=S.heard?Math.max(S.peak||0,R):0;
    var loud=R>Math.max(280,Math.min(2600,nf*3),S.peak*0.15);
    if(!S.heard){
      S.pre.push(c); if(S.pre.length>8) S.pre.shift();
      if(loud){ S.heard=true; S.lastLoud=now; S.talkT0=now; S.chunks=S.pre.slice(); state('listen','שומעת… 👂'); }
      else if(now-S.recT0>WAIT_TALK){ S.mode='wait'; state('','נגיעה בעיגול כשאת רוצה לדבר 👆'); }
      return;
    }
    S.chunks.push(c); if(loud) S.lastLoud=now;
    if(now-S.lastLoud>END_SIL||now-S.talkT0>MAX_TALK) finishTalk();
  }
  function finishTalk(){
    if(!S||S.mode!=='listen') return;
    var ch=S.chunks; S.mode='think'; S.chunks=[];
    if(!S.heard||!ch.length){ listen(); return; }
    var w=wav(ch);
    turn({inlineData:{mimeType:'audio/wav',data:b64(w)},u8:w});
  }

  /* ---------- Gemini: תור אחד (2.12: זרימה — משפט ראשון מתחיל להישמע לפני שהתשובה נגמרה) ---------- */
  function mkModel(model,noThink){
    return S.AI.getGenerativeModel(S.ai,{model:model,systemInstruction:S.sys,
      generationConfig:Object.assign({temperature:0.7,maxOutputTokens:500},noThink?{}:{thinkingConfig:{thinkingLevel:'MINIMAL'}})});
  }
  async function askStream(parts,onText){
    var c=cfg(), list=[c.model,MODEL_ALT[c.model]], last=null;
    var req={contents:S.hist.concat([{role:'user',parts:parts}])};
    for(var i=0;i<list.length;i++){
      for(var nt=0;nt<2;nt++){
        var got=false;
        try{
          var r=await mkModel(list[i],nt===1).generateContentStream(req);
          for await (var ch of r.stream){ var t=''; try{ t=ch.text(); }catch(e){ t=''; } if(t){ got=true; onText(t); } }
          return;
        }catch(e){ last=e; if(got) return; if(!/thinking|400/i.test(String(e&&e.message))) break; }
      }
    }
    throw last;
  }
  /* ---------- 🧠 Claude: תור אחד בזרם, דרך השרת ב-Cloudflare ---------- */
  function cMsgs(){ return S.hist.map(function(h){ var t=((h.parts||[])[0]||{}).text||''; if(h.role==='model') t=t.replace(/^\s*ש\s*[:：][^\n]*\n?/,''); return {role:h.role==='model'?'assistant':'user',text:t}; }); }
  async function askClaude(userText,onText){
    var ctl=window.AbortController?new AbortController():null, to=setTimeout(function(){ try{ ctl&&ctl.abort(); }catch(e){} },20000);
    try{
      var r=await fetch(cBase(cfg().cUrl)+'/chat',{method:'POST',signal:ctl?ctl.signal:undefined,headers:{'Content-Type':'application/json'},
        body:JSON.stringify({sys:S.sysC,msgs:cMsgs().concat([{role:'user',text:userText}]),stream:true,max:400})});
      if(!r.ok){ var et=''; try{ et=(await r.text()).slice(0,300); }catch(e){} throw new Error('claude '+r.status+' '+et); }
      var rd=r.body.getReader(), dec=new TextDecoder(), buf='';
      for(;;){
        var x=await rd.read(); if(x.done) break;
        buf+=dec.decode(x.value,{stream:true});
        var lines=buf.split('\n'); buf=lines.pop();
        for(var i=0;i<lines.length;i++){
          var L=lines[i]; if(L.indexOf('data:')!==0) continue;
          var j=null; try{ j=JSON.parse(L.slice(5)); }catch(e){ continue; }
          if(j.type==='content_block_delta'&&j.delta&&j.delta.text) onText(j.delta.text);
          else if(j.type==='error') throw new Error('claude '+((j.error&&j.error.message)||'error'));
        }
      }
    }finally{ clearTimeout(to); }
  }
  /* מפרקים לשורת "ש:" (מה ששמעה) ולמשפטים שהמורה אומרת */
  function splitter(onHeard,onSentence){
    var buf='', headDone=false;
    function clean(t){ return t.replace(/[*_#`]/g,'').replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu,'').replace(/\s+/g,' ').trim(); }
    function sentences(final){
      var re=/^([\s\S]*?[.!?…](?=\s)|[\s\S]*?\n)/;
      for(;;){ var m=re.exec(buf); if(!m) break; var s=clean(m[1]); buf=buf.slice(m[1].length); if(s.length>1) onSentence(s); }
      if(final){ var s2=clean(buf); buf=''; if(s2.length>1) onSentence(s2); }
    }
    return {
      push:function(t){
        buf+=t;
        if(!headDone){
          var s=buf.replace(/^\s+/,'');
          if(/^ש\s*[:：]/.test(s)){ var nl=s.indexOf('\n'); if(nl<0) return; onHeard(s.slice(0,nl).replace(/^ש\s*[:：]\s*/,'').trim()); buf=s.slice(nl+1); headDone=true; }
          else if(s.length>3||/^[^ש]/.test(s)){ headDone=true; }
          else return;
        }
        sentences(false);
      },
      end:function(){ if(!headDone){ headDone=true; } sentences(true); }
    };
  }
  async function turn(part){
    var my=S; if(!my||my.closed) return;
    my.busy=true; my.mode='think'; my.cut=false; state('','המורה חושבת… 💭'); cap('');
    var parts=[part];
    if(my.wrapNow&&!my.wrapSent){ my.wrapSent=true; parts.push({text:my.focus?'(הודעה מהאפליקציה: הזמן כמעט נגמר. אם עוד לא הבינה — הסבירי במשפט אחד למה התשובה נכונה. ואז "עכשיו אפשר להמשיך".)':'(הודעה מהאפליקציה: נשארה דקה אחת. תסכמי במשפט אחד מה למדנו היום ותגידי להתראות.)'}); }
    var heard='', said=[], raw='', items=[], streamDone=false, wake=null, C=isC(), kid=!!part.inlineData, fillT=0;
    /* 14.12: מדידה לכל תור (רק ההורים רואים): כמה זמן לקחו האוזניים, המוח והמשפט הראשון, ומי ענה */
    var T0=Date.now(), dS=0, dF=0, via=C?'Claude':'Gemini', why='';
    function kick(){ if(wake){ var w=wake; wake=null; w(); } }
    var sp=splitter(function(h){ if(!(C&&heard)) heard=h; },function(s){ if(!dF) dF=Date.now()-T0; said.push(s); items.push({t:s,p:tts(s),cap:said.join(' ')}); kick(); });
    /* 13.12: "רגע, אני חושבת…" אם המשפט הראשון מתעכב (רק במורה של Claude, רק אחרי שהילדה דיברה) */
    if(C&&kid&&my.fill&&my.fill.length) fillT=setTimeout(function(){ if(my!==S||my.closed||my.cut||items.length||streamDone) return; var f=my.fill[(my.fi=(my.fi||0)+1)%my.fill.length]; items.push({t:f.t,p:f.p,cap:f.t,f:1}); kick(); },FILL_MS);
    var player=(async function(){
      var i=0;
      for(;;){
        if(my!==S||my.closed||my.cut) return;
        if(i<items.length){ await playOne(my,items[i],items[i].cap); i++; }
        else if(streamDone) return;
        else await new Promise(function(r){ wake=r; });
      }
    })();
    var err=null, done=false;
    if(C){
      var said0=function(){ return said.length; };
      try{
        var utext=part.text||'';
        if(kid){
          /* אוזניים: Azure. לא נשמע כלום → מבקשים שתגיד שוב, בלי לשלוח למוח */
          var tx=null; try{ tx=await TM_VOICE.stt(part.u8,cBase(cfg().cUrl)); }catch(e){ tx=null; my.note='stt: '+String(e&&e.message||e); why=my.note; }
          dS=Date.now()-T0;
          if(my!==S||my.closed) return;
          if(tx===''){ done=true; }
          else if(tx){ heard=tx; utext=tx; cap('🗣️ '+tx); }
        }
        if(!done&&utext&&parts.length>1&&parts[1].text) utext+='\n'+parts[1].text;
        if(!done&&utext){
          try{ await askClaude(utext,function(t){ raw+=t; sp.push(t); }); sp.end(); done=true; }
          catch(e){ my.note=String(e&&e.message||e); why=my.note; try{ console.warn('tutor claude',e); }catch(_){} if(said0()){ sp.end(); done=true; } else { raw=''; } }

        }
      }catch(e){ my.note=String(e&&e.message||e); }
      if(!done&&kid&&heard){ parts=[{text:'(תמלול של מה שהיא אמרה:) '+heard}]; }
    }
    if(!done&&C&&!(kid&&tx==='')) via='Gemini (גיבוי)';
    if(!done){
      if(C&&!my.ai){ err=new Error(my.note||'claude failed'); }
      else { try{ await askStream(parts.map(function(x){ return x.u8?{inlineData:x.inlineData}:x; }),function(t){ raw+=t; sp.push(t); }); sp.end(); }catch(e){ err=e; } }
    }
    clearTimeout(fillT);
    dbg(my,(kid?'👂 '+(C?(dS/1000).toFixed(1)+'s':'-')+' · ':'')+'🧠 '+via+' · 💬 '+(dF?(dF/1000).toFixed(1)+'s':'-')+(why?' · ⚠️ '+why.slice(0,120):''));
    streamDone=true; kick();
    if(my!==S||my.closed) return;
    if(err&&!said.length){ my.busy=false; try{ console.warn('tutor ask',err); }catch(_){}
      my.errs=(my.errs||0)+1;
      if(my.errs>=2||!my.t0){ fail('המורה לא זמינה כרגע. נסי שוב עוד מעט 🙏'); whyParent(my.note&&C?new Error(my.note+' | '+String(err&&err.message||err)):err); return; }
      state('','משהו השתבש לרגע. נגיעה בעיגול ונסי שוב 🙏'); my.mode='wait'; return; }
    my.errs=0;
    if(!said.length){ var fb='סליחה, לא שמעתי טוב. את יכולה להגיד שוב?'; said.push(fb); items.push({t:fb,p:tts(fb)}); kick(); }
    if(part.inlineData&&heard&&heard!=='-') my.lines.push({w:'k',s:heard.slice(0,400)});
    my.lines.push({w:'t',s:said.join(' ').slice(0,600)});
    my.hist.push({role:'user',parts:[{text:part.text?part.text:(heard||'(לא ברור)')}]});
    if(C&&!/^\s*ש\s*[:：]/.test(raw)) raw=said.join(' ');
    my.hist.push({role:'model',parts:[{text:raw||('ש: '+(heard||'-')+'\n'+said.join(' '))}]});
    if(my.hist.length>60) my.hist=my.hist.slice(-60);
    if(!my.t0){ my.t0=Date.now(); my.tick=setInterval(tick,1000); }
    await player;
    if(my!==S||my.closed) return;
    my.busy=false;
    if(my.timeUp){ stop('time'); return; }
    listen();
  }

  /* ---------- המורה מדברת ---------- */
  function stopVoice(){
    if(!S) return;
    S.cut=true;
    try{ S.src&&S.src.stop(); }catch(e){} S.src=null;
    try{ speechSynthesis.cancel(); }catch(e){}
    if(S.vDone){ var f=S.vDone; S.vDone=null; f(); }
  }
  /* 2.12: שולחים לקול רק את הטקסט העברי — בלי הוראות באנגלית (הן הוקראו בקול) */
  async function tts(text){
    var c=cfg();
    /* 13.12: הילה — מורידים את הקובץ מראש (בזמן שהמשפט הקודם נשמע), ומשמיעים דרך אותו נגן */
    if(isC()||c.voice==='hila'){
      if(!window.TM_VOICE||!TM_VOICE.url) return null;
      try{ var u=await TM_VOICE.url(text); var r0=await fetch(u); return {ab:await r0.arrayBuffer()}; }catch(e){ return null; }
    }
    if(!S||S.ttsOff) return null;
    for(var i=0;i<TTS.length;i++){
      try{
        var m=S.AI.getGenerativeModel(S.ai,{model:TTS[i],generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:c.voice}}}}});
        var r=await m.generateContent(text);
        var P=(r.response.inlineDataParts&&r.response.inlineDataParts())||[];
        var d=P[0]&&P[0].inlineData; if(d&&d.data) return d;
      }catch(e){ try{ console.warn('tutor tts',TTS[i],e); }catch(_){} }
    }
    if(S) S.ttsOff=true; return null;
  }
  /* 2.12 (ביקש ההורה): בלי "רעש של מכשיר קשר" בסוף משפט — חותכים את הזנב אחרי הדיבור האחרון + כניסה ויציאה רכות */
  function clean(ctx,buf,rate){
    try{
      var ch=buf.getChannelData(0), n=ch.length, W=Math.max(1,Math.round(rate*0.02)), peak=0, i, j;
      for(i=0;i<n;i++){ var a=Math.abs(ch[i]); if(a>peak) peak=a; }
      if(!peak) return buf;
      var thr=Math.max(0.02,peak*0.12), end=n, start=0;
      /* סוף: החלון האחרון שיש בו דיבור אמיתי (חזק מספיק ולא "שלג") */
      for(i=n-W;i>0;i-=W){ var e=0; for(j=i;j<i+W;j++) e+=ch[j]*ch[j]; if(Math.sqrt(e/W)>thr){ end=Math.min(n,i+W+Math.round(rate*0.12)); break; } }
      for(i=0;i<n-W;i+=W){ var e2=0; for(j=i;j<i+W;j++) e2+=ch[j]*ch[j]; if(Math.sqrt(e2/W)>thr){ start=Math.max(0,i-Math.round(rate*0.05)); break; } }
      if(end-start<rate*0.2){ start=0; end=n; }
      var len=end-start, out=ctx.createBuffer(1,len,rate), o=out.getChannelData(0), fi=Math.min(len>>2,Math.round(rate*0.015)), fo=Math.min(len>>2,Math.round(rate*0.12));
      for(i=0;i<len;i++){ var g=1; if(i<fi) g=i/fi; else if(i>len-fo) g=(len-i)/fo; o[i]=ch[start+i]*g*g; }
      return out;
    }catch(e){ return buf; }
  }
  function playOne(my,it,shown){
    return new Promise(async function(done){
      var fin=function(){ if(my.vDone===fin) my.vDone=null; clearTimeout(my.vTo); done(); };
      my.vDone=fin;
      var d=null; try{ d=await it.p; }catch(e){ d=null; }
      if(my!==S||my.closed||my.cut||my.vDone!==fin) return fin();
      state('talk','המורה מדברת… (נגיעה בעיגול = רגע!)'); cap(shown);
      if(d&&d.ab){
        try{
          var ctx0=my.ctx, b0=await ctx0.decodeAudioData(d.ab.slice(0));
          if(my!==S||my.closed||my.cut||my.vDone!==fin) return fin();
          if(ctx0.state==='suspended') await ctx0.resume();
          var s0=ctx0.createBufferSource(); s0.buffer=b0; s0.connect(ctx0.destination); my.src=s0;
          s0.onended=function(){ if(my.src===s0) my.src=null; fin(); };
          s0.start(); my.vTo=setTimeout(fin,b0.duration*1000+3000); return;
        }catch(e){ try{ console.warn('tutor play hila',e); }catch(_){} }
      }
      else if(d){
        try{
          var rate=+((/rate=(\d+)/.exec(d.mimeType||'')||[])[1])||24000;
          var bin=atob(d.data), n=bin.length>>1, ctx=my.ctx, buf=ctx.createBuffer(1,n,rate), ch=buf.getChannelData(0);
          for(var i=0;i<n;i++){ var v=bin.charCodeAt(2*i)|(bin.charCodeAt(2*i+1)<<8); if(v>=32768) v-=65536; ch[i]=v/32768; }
          buf=clean(ctx,buf,rate);
          if(ctx.state==='suspended') await ctx.resume();
          var src=ctx.createBufferSource(); src.buffer=buf; src.connect(ctx.destination); my.src=src;
          src.onended=function(){ if(my.src===src) my.src=null; fin(); };
          src.start(); my.vTo=setTimeout(fin,buf.duration*1000+3000); return;
        }catch(e){ try{ console.warn('tutor play',e); }catch(_){} }
      }
      /* בלי Gemini TTS: הילה (Azure, אם הוגדרה) או הקול של הטלפון */
      try{
        var u=new SpeechSynthesisUtterance(it.t); u.lang='he-IL'; u.rate=1;
        u.onend=fin; u.onerror=fin; speechSynthesis.speak(u);
        my.vTo=setTimeout(fin,Math.min(40000,it.t.length*110+5000));
      }catch(e){ fin(); }
    });
  }

  /* 🎙️ נפתור יחד בדקה (אושר 15.12.2026 לילה): F={q,right,wrong} — שיחה של דקה על שאלה אחת שבה טעתה פעמיים.
     התשובה כבר על המסך — המורה לא מקריאה הסבר, אלא שואלת שאלות קטנות עד שהילדה מבינה לבד למה. בסוף — "אפשר להמשיך". */
  var FOCUS_MS=75000;
  function focusTxt(F){
    return '\n\n=== עכשיו: עזרה של דקה אחת בשאלה אחת ===\n'+
      'היא טעתה פעמיים בשאלה הזאת ולחצה "נפתור יחד". השאלה: "'+F.q+'". היא ענתה: "'+(F.wrong||'')+'". התשובה הנכונה: "'+F.right+'".\n'+
      'התשובה הנכונה כבר כתובה לה על המסך. המטרה: שתבין למה היא נכונה ולמה מה שבחרה לא. אל תקריאי הסבר. תשאלי שאלות קטנות שמובילות אותה להבין בעצמה (מה שואלים? מה ההבדל בין מה שבחרה לבין הנכונה?). כל תור — רמז אחד קטן ושאלה אחת. '+
      'כשהיא מסבירה נכון — מחמאה קצרה ואז "עכשיו אפשר להמשיך". אם אחרי שלושה רמזים עדיין תקועה — הסבירי במשפט או שניים ובקשי שתגיד את זה במילים שלה. '+
      'לא לעבור לנושאים אחרים. כל השיחה דקה אחת בערך.';
  }
  function can(p,ex){ return !!(p&&ex&&allowed(p)&&material(p,ex)); }
  async function open(p,ex,F){
    if(S) return;
    var m=material(p,ex); if(!m) return;
    var w=screen(); w.classList.add('show'); document.body.style.overflow='hidden';
    $('ttSub').textContent=(KN[p]||'')+' · '+m.title; cap(''); try{ $('ttCap').style.direction=''; $('ttCap').style.fontSize=''; }catch(e){} $('ttTime').textContent='';
    state('', 'מתחברת למורה… ⏳');
    var e0=$('ttEnd'); if(e0){ e0.textContent='סיימתי ✋'; e0.onclick=function(){ stop('end'); }; }
    try{ speechSynthesis.cancel(); var wu=new SpeechSynthesisUtterance(' '); wu.volume=0; speechSynthesis.speak(wu); }catch(e){}
    var c=cfg();
    S={p:p,ex:ex,m:m,t0:0,lines:[],hist:[],mode:'',busy:false,closed:false,claude:isC(),focus:F||null};
    var my=S;
    /* חייב לקרות מיד בתוך הנגיעה (אייפון) */
    try{ S.ctx=new (window.AudioContext||window.webkitAudioContext)(); if(S.ctx.state==='suspended') await S.ctx.resume(); }catch(e){ return fail('בטלפון הזה אי אפשר לדבר עם המורה 😕'); }
    try{ S.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}); }
    catch(e){ return fail('צריך לאשר את המיקרופון 🎤 ואז לנסות שוב'); }
    if(my!==S) return;
    var used=await usedToday(p), left=(Math.max(1,+c.mins||20))*60000-used;
    if(left<60000) return fail('היום כבר דיברנו הרבה 😊 נמשיך מחר!');
    S.limit=Math.min(F?FOCUS_MS:MAX_SESSION,left);
    var CL=isC();
    if(CL){ S.fill=FILL.map(function(t){ return {t:t,p:tts(t)}; }); }
    try{
      var mem0=memory(p,ex), past0=await pastSums(p,ex);
      if(past0.length) mem0.push('סיכומי השיעורים הקודמים איתך:\n'+past0.join('\n'));
      S.mem=mem0.join('\n'); S.sysC=sysPrompt(p,m,S.mem,true);
    }catch(e){ S.mem=''; S.sysC=sysPrompt(p,m,'',true); }
    if(F) S.sysC+=focusTxt(F);
    if(my!==S||S.closed) return;
    try{
      var A=await import('./lib/fb13/firebase-app.js'), AI=await import('./lib/fb13/firebase-ai.js');
      var app=A.getApps().find(function(a){ return a.name==='tm-ai'; })||A.initializeApp(window.TM_FB_CFG,'tm-ai');
      /* Google דורשת App Check ל-Gemini. Fraud Defense (reCAPTCHA Enterprise), רק לאפליקציית המורה — לא נוגע ב-Firestore של הבנות */
      if(AI_AC_KEY&&!window.__tmAiAC){ try{ var AC=await import('./lib/fb13/firebase-app-check.js'); window.__tmAcI=AC.initializeAppCheck(app,{provider:new AC.ReCaptchaEnterpriseProvider(AI_AC_KEY),isTokenAutoRefreshEnabled:true}); window.__tmAiAC=1; }catch(e){ try{ console.warn('tutor appcheck',e); }catch(_){} } }
      S.AI=AI; S.ai=AI.getAI(app,{backend:new AI.GoogleAIBackend()});
      S.sys=sysPrompt(p,m,S.mem)+(F?focusTxt(F):'');
    }catch(e){ try{ console.warn('tutor',e); }catch(_){} if(!CL){ fail('המורה לא זמינה כרגע. נסי שוב עוד מעט 🙏'); whyParent(e); return; } S.ai=null; }
    if(my!==S||S.closed) return;
    try{
      var url=URL.createObjectURL(new Blob([WORKLET],{type:'application/javascript'}));
      await S.ctx.audioWorklet.addModule(url);
      S.srcNode=S.ctx.createMediaStreamSource(S.stream);
      S.node=new AudioWorkletNode(S.ctx,'tm-mic',{processorOptions:{t:RATE}});
      S.node.port.onmessage=function(ev){ try{ onMic(ev.data); }catch(e){} };
      S.srcNode.connect(S.node);
    }catch(e){ return fail('בטלפון הזה אי אפשר לדבר עם המורה 😕'); }
    try{ if(navigator.wakeLock) navigator.wakeLock.request('screen').then(function(l){ if(S) S.lock=l; },function(){}); }catch(e){}
    turn({text:F?'(הודעה מהאפליקציה: היא לחצה "נפתור יחד" על השאלה הזאת. תפתחי במשפט חם אחד ושאלה מכוונת ראשונה.)':'(הודעה מהאפליקציה: הילדה נכנסה עכשיו. תפתחי את השיחה.)'});
  }
  function orbTap(){
    if(!S||S.closed) return;
    if(S.mode==='listen'&&S.heard){ finishTalk(); return; }
    if(S.vDone){ stopVoice(); return; }
    if(S.mode==='wait'||S.mode==='listen'){ listen(); }
  }
  function tick(){
    if(!S||!S.t0) return;
    var el=Date.now()-S.t0, left=S.limit-el;
    $('ttTime').textContent='עוד '+Math.max(0,Math.ceil(left/60000))+' דק׳';
    if(left<(S.focus?20000:60000)) S.wrapNow=true;
    if(left<=0){ S.timeUp=true; if(!S.busy) stop('time'); }
    if(left<-45000) stop('time');
  }
  function fail(t){
    var s=S; cleanup(s); S=null;
    state('',t); cap(''); $('ttTime').textContent='';
    var e=$('ttEnd'); if(e){ e.textContent='חזרה'; e.onclick=function(){ close(); }; }
  }
  /* 28.11.2026 (אושר): בטלפון של הורים (לא נעול) — הסיבה המדויקת מ-Google מתחת להודעה. הבנות לא רואות. */
  var WSLOG={};
  /* 1.12: גוף התשובה של Firebase App Check (למה 403) — רק בשביל שורת ההורים */
  (function(){ try{ var F=window.fetch; if(!F||F.__tmAc) return;
    var G=function(u,o){ var p=F.apply(this,arguments);
      try{ var url=String(u&&u.url||u); if(/firebaseappcheck\.googleapis\.com/.test(url)) p.then(function(r){ if(r&&!r.ok) r.clone().text().then(function(t){ WSLOG.acBody=r.status+' '+String(t).replace(/\s+/g,' ').slice(0,260); }); },function(){}); }catch(_){}
      return p; };
    G.__tmAc=1; window.fetch=G; }catch(_){} })();
  function whyParent(e){
    try{ if(window.TM_LOCK) return;
      /* 30.11: בודקים גם אם App Check הצליח להוציא אישור, ואיזו גרסה רצה */
      var acInfo='ac: none';
      (window.__tmAcI?import('./lib/fb13/firebase-app-check.js').then(function(AC){ return AC.getToken(window.__tmAcI,false); }).then(function(r){ acInfo='ac: '+(r&&r.error?('ERR '+(r.error.code||'')+' '+(r.error.message||'')).slice(0,220):'token ok'); },function(x){ acInfo='ac: FAIL '+String(x&&((x.code||'')+' '+(x.message||''))||x).slice(0,260); }):Promise.resolve())
      .then(function(){ try{ var t=[e&&e.code,e&&e.message,WSLOG.close&&('close: '+WSLOG.close),WSLOG.first&&('first: '+WSLOG.first),acInfo,WSLOG.acBody&&('acBody: '+WSLOG.acBody),'build '+(window.TM_BUILD||'?')].filter(Boolean).join(' · ')||String(e);
      cap('🔧 להורים: '+String(t).slice(0,700)); var c=$('ttCap'); if(c){ c.style.direction='ltr'; c.style.fontSize='.8rem'; } }catch(_){} }); }catch(_){}
  }
  function cleanup(s){
    if(!s) return; s.closed=true;
    try{ clearInterval(s.tick); clearTimeout(s.vTo); }catch(e){}
    try{ s.node&&(s.node.port.onmessage=null); s.srcNode&&s.srcNode.disconnect(); }catch(e){}
    try{ s.stream&&s.stream.getTracks().forEach(function(t){ t.stop(); }); }catch(e){}
    try{ s.src&&s.src.stop(); }catch(e){}
    try{ speechSynthesis.cancel(); }catch(e){}
    try{ s.lock&&s.lock.release(); }catch(e){}
    try{ s.ctx&&s.ctx.close(); }catch(e){}
  }
  function save(s){
    if(!s||!s.t0) return;
    var dur=Date.now()-s.t0; if(dur<5000&&!s.lines.length) return;
    var d=db(); if(!d) return;
    var t=new Date(s.t0), id=dayKey(s.t0)+'_'+pad(t.getHours())+pad(t.getMinutes())+pad(t.getSeconds())+'_'+s.p;
    var L=s.lines.slice(-160), rec={pid:s.p,ex:s.ex.id,exT:s.m.title,at:s.t0,dur:dur,L:L,br:s.claude?'claude':'gemini',dbg:(s.dbg||[]).slice(-30)};
    try{ d.doc('tutor/'+id).set(rec).catch(function(){}); }catch(e){}
    /* 🧠 סיכום קצר לשיעור הבא (רק אם היא באמת דיברה) */
    if(L.filter(function(l){ return l.w==='k'; }).length<2) return;
    window.TM_USE&&TM_USE.hit('tu',1);
    var tr=L.map(function(l){ return (l.w==='k'?(KN[s.p]||'הילדה'):'המורה')+': '+l.s; }).join('\n').slice(-12000);
    var ask='זה תמליל של שיעור פרטי עם '+(KN[s.p]||'')+' על "'+s.m.title+'". כתבי 2–3 משפטים קצרים בעברית, בשביל המורה בשיעור הבא: על מה עבדו, מה היא כבר יודעת, ומה עוד קשה לה. בלי פתיח ובלי רשימות.\n\n'+tr;
    function put(t){ t=String(t||'').trim().slice(0,600); if(t){ rec.sum=t; d.doc('tutor/'+id).set(rec).catch(function(){}); } }
    if(s.claude){
      try{ fetch(cBase(cfg().cUrl)+'/chat',{method:'POST',keepalive:false,headers:{'Content-Type':'application/json'},body:JSON.stringify({sys:'',msgs:[{role:'user',text:ask}],stream:false,max:300})})
        .then(function(r){ return r.ok?r.json():null; }).then(function(j){ put(j&&j.content&&j.content[0]&&j.content[0].text); },function(){}); }catch(e){}
      return;
    }
    if(!s.ai) return;
    try{
      var m=s.AI.getGenerativeModel(s.ai,{model:cfg().model,generationConfig:{temperature:0.3,maxOutputTokens:300}});
      m.generateContent(ask)
        .then(function(r){ var t=''; try{ t=r.response.text(); }catch(e){} put(t); },function(){});
    }catch(e){}
  }
  function stop(why){
    var s=S; if(!s) { close(); return; }
    S=null; cleanup(s); save(s);
    if(why==='end'){ close(); return; }
    state('', why==='time'?(s.focus?'נגמרה הדקה. ממשיכים! 💪':'הזמן נגמר להיום. כל הכבוד! 🌟'):'השיחה נקטעה. אפשר להתחיל שוב 🙏');
    var e=$('ttEnd'); if(e){ e.textContent='חזרה'; e.onclick=function(){ close(); }; }
  }
  function close(){
    var w=$('tmTutor'); if(w) w.classList.remove('show'); document.body.style.overflow='';
    var e=$('ttEnd'); if(e){ e.textContent='סיימתי ✋'; e.onclick=function(){ stop('end'); }; }
  }
  document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden'&&S) stop('net'); });

  /* ---------- אזור ההורים: הגדרות + שיחות אחרונות ---------- */
  function addParent(){
    var top=document.querySelector('#parentBox .dash-top'); if(!top||$('dTutor')) return;
    var box=document.createElement('div'); box.id='dTutor'; box.className='tm-hc';
    var after=$('dVoice')||$('dHealth')||$('dThree')||top; after.after(box);
    paintParent();
    load().then(paintParent);
    if(window.TM_VOICE) loadVoice();
  }
  function paintParent(){
    var b=$('dTutor'); if(!b) return;
    var c=cfg(), v=(window.TM_VOICE&&TM_VOICE.cfg())||null;
    var chip=function(k){ var on=c.kids.indexOf(k)>=0; return '<button type="button" data-kid="'+k+'" style="border:none;border-radius:999px;padding:7px 12px;font:inherit;margin:3px;background:'+(on?'#2F9E44':'#EEF1F7')+';color:'+(on?'#fff':'#1F2A44')+'">'+(on?'✓ ':'')+KN[k]+'</button>'; };
    var sel=function(id,O,cur){ return '<select id="'+id+'" style="font:inherit;padding:6px;border-radius:10px;border:1px solid #D5DBE8;max-width:100%">'+Object.keys(O).map(function(k){ return '<option value="'+k+'"'+(k===cur?' selected':'')+'>'+O[k]+'</option>'; }).join('')+'</select>'; };
    b.innerHTML='<h3>🎓 המורה שלי <small style="font-weight:400;color:#7A849A">(ניסיון)</small></h3>'+
      '<div style="margin:6px 0"><label><input type="checkbox" id="dtOn"'+(c.on?' checked':'')+'> פעיל</label></div>'+
      '<div style="font-size:.9rem;color:#55607A">מי יכולה לדבר עם המורה:</div><div>'+Object.keys(KN).map(chip).join('')+'</div>'+
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center"><span>מוח:</span>'+sel('dtModel',MODELS,c.model)+'<span>קול:</span>'+sel('dtVoice',VOICES,c.voice)+'</div>'+
      '<div id="dtCRow" style="margin-top:8px;'+(c.model==='claude'?'':'display:none')+'"><div style="font-size:.88rem;color:#55607A">כתובת המוח של Claude (מ-Cloudflare):</div>'+
        '<input id="dtCUrl" type="url" autocomplete="off" placeholder="https://teach-me-tutor….workers.dev" value="'+esc(c.cUrl||'')+'" style="font:inherit;padding:8px;border-radius:10px;border:1px solid #D5DBE8;direction:ltr;width:100%;box-sizing:border-box">'+
        '<div style="margin-top:6px"><button type="button" id="dtCPing" class="restart-btn">🔌 לבדוק חיבור</button> <span id="dtCNote" style="font-size:.88rem"></span></div>'+
        '<div style="font-size:.8rem;color:#7A849A;margin-top:4px">הקול תמיד הילה, והאוזניים — זיהוי הדיבור של Azure (אותו מפתח של "הקול של הילה" למטה). אם משהו נופל באמצע — אותו תור עובר ל-Gemini.</div></div>'+
      '<div style="margin-top:8px">עד <input id="dtMins" type="number" min="5" max="120" value="'+(+c.mins||20)+'" style="width:4.5em;font:inherit;padding:4px;border-radius:8px;border:1px solid #D5DBE8"> דק׳ ביום לכל ילדה</div>'+
      '<div style="font-size:.82rem;color:#7A849A;margin-top:6px">הכפתור מופיע במסך החומר של בחינה שהועלתה ("🎓 לדבר עם המורה"). שיחה בתורות: היא מדברת, המורה עונה. המורה זוכרת את השיעורים הקודמים (סיכום קצר) ואת הנושאים החלשים. לא נשמרות הקלטות — רק תמליל וסיכום, ל-30 יום.</div>'+
      '<button type="button" id="dtSave" class="restart-btn" style="margin-top:8px">💾 לשמור</button> <span id="dtNote" style="font-size:.88rem"></span>'+
      '<details id="dtLog" style="margin-top:10px"><summary>💬 שיחות אחרונות</summary><div id="dtLogB" style="font-size:.9rem">טוענת…</div></details>'+
      '<hr style="border:none;border-top:1px solid #E6E9F0;margin:14px 0">'+
      '<h3>🔊 הקול של הילה בכל טלפון</h3>'+
      '<div style="font-size:.85rem;color:#55607A">מפתח ואזור מ-Azure Speech (מסלול חינמי F0). בלי מפתח — הקול של הטלפון, כמו היום.</div>'+
      '<div style="display:flex;flex-direction:column;gap:6px;margin-top:6px">'+
      '<input id="dvKey" type="password" autocomplete="off" placeholder="מפתח (Key 1)" value="'+esc(v&&v.key||'')+'" style="font:inherit;padding:8px;border-radius:10px;border:1px solid #D5DBE8;direction:ltr">'+
      '<input id="dvReg" type="text" autocomplete="off" placeholder="אזור, למשל westeurope" value="'+esc(v&&v.region||'')+'" style="font:inherit;padding:8px;border-radius:10px;border:1px solid #D5DBE8;direction:ltr">'+
      '<label><input type="checkbox" id="dvOn"'+(!v||v.on?' checked':'')+'> להשתמש בקול של הילה</label></div>'+
      '<div style="margin-top:8px"><button type="button" id="dvTest" class="restart-btn">▶️ לשמוע</button> <button type="button" id="dvSave" class="restart-btn">💾 לשמור</button> <span id="dvNote" style="font-size:.88rem"></span></div>';
    b.querySelectorAll('[data-kid]').forEach(function(x){ x.onclick=function(){ var k=x.dataset.kid, L=cfg().kids.slice(), i=L.indexOf(k); if(i>=0) L.splice(i,1); else L.push(k); CFG=Object.assign(cfg(),{kids:L}); paintParent(); }; });
    $('dtSave').onclick=function(){
      var n=Object.assign(cfg(),{on:$('dtOn').checked,model:$('dtModel').value,voice:$('dtVoice').value,mins:Math.max(5,Math.min(120,+$('dtMins').value||20)),cUrl:cBase(($('dtCUrl')||{}).value||''),at:Date.now()});
      if(n.model==='claude'&&!n.cUrl){ $('dtNote').textContent='צריך כתובת של המוח (Cloudflare)'; return; }
      var d=db(); if(!d){ $('dtNote').textContent='אין חיבור לענן'; return; }
      $('dtNote').textContent='⏳';
      d.doc('cfg/tutor').set(n).then(function(){ CFG=n; try{ localStorage.setItem(LS,JSON.stringify(n)); }catch(e){} $('dtNote').textContent='✓ נשמר'; },function(){ $('dtNote').textContent='לא נשמר. בדקו חיבור'; });
    };
    var vin=function(){ return {key:$('dvKey').value.trim(),region:$('dvReg').value.trim(),on:$('dvOn').checked}; };
    $('dvTest').onclick=function(){ if(!window.TM_VOICE){ $('dvNote').textContent='רעננו את האפליקציה'; return; } $('dvNote').textContent='⏳'; TM_VOICE.test(vin()).then(function(err){ $('dvNote').textContent=err?'⚠️ '+err:'✓ עובד!'; }); };
    $('dvSave').onclick=function(){
      var n=vin(), d=db(); if(!d){ $('dvNote').textContent='אין חיבור לענן'; return; }
      if((n.key&&!n.region)||(!n.key&&n.region)){ $('dvNote').textContent='צריך גם מפתח וגם אזור'; return; }
      $('dvNote').textContent='⏳';
      (n.key?d.doc('cfg/voice').set(Object.assign(n,{at:Date.now()})):d.doc('cfg/voice').delete()).then(function(){ try{ TM_VOICE.set(n.key?n:null); }catch(e){} $('dvNote').textContent=n.key?'✓ נשמר. כל הטלפונים יתעדכנו':'✓ נמחק. חוזרים לקול של הטלפון'; },function(){ $('dvNote').textContent='לא נשמר. בדקו חיבור'; });
    };
    var lg=$('dtLog'); if(lg) lg.addEventListener('toggle',function(){ if(lg.open) paintLog(); });
    $('dtModel').onchange=function(){ var r=$('dtCRow'); if(r) r.style.display=this.value==='claude'?'':'none'; };
    $('dtCPing').onclick=function(){
      var u=cBase($('dtCUrl').value), n=$('dtCNote'); if(!u){ n.textContent='חסרה כתובת'; return; } n.textContent='⏳';
      fetch(u+'/ping').then(function(r){ return r.ok?r.json():Promise.reject(new Error(r.status)); })
        .then(function(j){ n.textContent=j&&j.originOk===false?'⚠️ השרת חי, אבל הכתובת של האפליקציה לא ברשימה: '+location.origin:j&&j.key?'✓ מחובר, יש מפתח':'⚠️ השרת חי, אבל חסר המפתח ANTHROPIC_API_KEY'; },function(e){ n.textContent='⚠️ אין חיבור ('+String(e&&e.message||e).slice(0,40)+') · '+u+'/ping'; });
    };
  }
  function loadVoice(){ try{ TM_VOICE.reload().then(function(){ var k=$('dvKey'); if(k&&!k.value) paintParent(); }); }catch(e){} }
  function paintLog(){
    var el=$('dtLogB'), d=db(); if(!el) return; if(!d){ el.textContent='אין חיבור לענן'; return; }
    var cut=dayKey(Date.now()-30*864e5);
    /* ניקוי: שיחות מלפני 30 יום נמחקות */
    try{ d.collection('tutor').before(cut).get().then(function(s){ s.docs.forEach(function(x){ d.doc('tutor/'+x.id).delete().catch(function(){}); }); },function(){}); }catch(e){}
    d.collection('tutor').since(cut).get().then(function(s){
      var L=s.docs.map(function(x){ return {id:x.id,v:x.data()||{}}; }).sort(function(a,b){ return (b.v.at||0)-(a.v.at||0); }).slice(0,30);
      if(!L.length){ el.textContent='עוד אין שיחות.'; return; }
      el.innerHTML=L.map(function(it){ var v=it.v, t=new Date(v.at||0);
        return '<details style="border-top:1px solid #E6E9F0;padding:6px 0"><summary>'+esc(KN[v.pid]||v.pid)+' · '+esc(v.exT||'')+' · '+t.getDate()+'.'+(t.getMonth()+1)+' '+pad(t.getHours())+':'+pad(t.getMinutes())+' · '+Math.max(1,Math.round((v.dur||0)/60000))+' דק׳</summary>'+
          (v.sum?'<div style="margin:4px 0;background:#F3F6FF;border-radius:8px;padding:6px 8px">🧠 '+esc(v.sum)+'</div>':'')+(v.dbg&&v.dbg.length?'<div style="margin:4px 0;font-size:.75rem;color:#7A849A;direction:ltr">🔧 '+v.dbg.map(esc).join('<br>')+'</div>':'')+(v.L||[]).map(function(l){ return '<div style="margin:4px 0;'+(l.w==='k'?'color:#1F55B8':'color:#33405F')+'"><b>'+(l.w==='k'?esc(KN[v.pid]||'')+':':'🎓')+'</b> '+esc(l.s)+'</div>'; }).join('')+'</details>'; }).join('');
    },function(){ el.textContent='לא הצלחתי לטעון.'; });
  }
  function hookDash(){
    if(typeof window.showDash!=='function'||window.showDash.__tt) return false;
    var _sd=window.showDash;
    var w=function(){ var p=_sd.apply(this,arguments); setTimeout(addParent,200); var bx=$('parentBox'); if(bx){ var t=null; var mo=new MutationObserver(function(){ clearTimeout(t); t=setTimeout(addParent,220); }); mo.observe(bx,{childList:true}); setTimeout(function(){ mo.disconnect(); },30000); } return p; };
    w.__tt=1; window.showDash=w; return true;
  }
  if(!hookDash()){ var hk=0, hi=setInterval(function(){ if(hookDash()||++hk>30) clearInterval(hi); },500); }

  window.TM_TUTOR={open:open,cfg:cfg,reload:load,can:can};
})();
