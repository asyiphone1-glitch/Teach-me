/* ================================================================
   teach-me — 👥 ישיבת צוות 21.12.2026 לילה (אושר ע״י ההורה). הכול נדלק מ-22.12.2026 14:00 — אחרי המדעים של אביב.
   1. 🔐 תעלומה בהמשכים: בסוף כל סבב מלא (15+ שאלות) נפתח רמז. 5 רמזים = הפתרון. בלי טיימר, בלי עונש, בלי כפתור:
      שורה אחת בטאב "לתרגל" + כרטיס במסך סוף הסבב. התוכן ב-MYST[<בחינה>]. נשמר ב-tm_myst_<ילדה>_<בחינה> (עובר בין טלפונים ב-tm-sync.js).
   2. 🎧 שניים מדברים על המבחן: הילה שואלת וטועה, אברי מסביר, עם עצירה לשאלה אחת. התוכן ב-TALK[<בחינה>].
      קטע ['h'|'a', טקסט, …]: מחרוזת = עברית (קול Azure), {en:'…'} = אנגלית (הקול האנגלי של הטלפון).
   ================================================================ */
(function(){
  const $=id=>document.getElementById(id);
  const lg=k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } };
  const ls=(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} };
  const E=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const KIDS=['aviv','roni','hili','ziv'];
  const curPid=()=>{ try{ return PROFILE&&KIDS.indexOf(PROFILE.id)>=0?PROFILE.id:null; }catch(e){ return null; } };
  const exId=()=>{ try{ return (CUR_EXAM&&CUR_EXAM.id)||''; }catch(e){ return ''; } };
  const shuf=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const right=()=>{ try{ playCorrectSound(); }catch(e){} }, wrong=()=>{ try{ playWrongSound(); }catch(e){} };
  const confetti=()=>{ try{ TM_PLAYX.confetti(); }catch(e){} };
  const ON_AT=Date.parse('2026-12-22T14:00:00+02:00');
  const on=()=>Date.now()>=ON_AT;

  /* ======================= התוכן ======================= */
  const TROPHY={
    name:'מי לקח את הגביע?',
    intro:'הגביע של מופע הכישרונות נעלם ב-17:00! יש 6 חשודים. רק אחד לקח אותו.',
    who:[
      {id:'dana',e:'🎹',n:'Dana',f:['She plays the piano.','She has a cat.','She walks.']},
      {id:'lia', e:'🏊',n:'Lia', f:['She swims.','She has a dog.','She walks.']},
      {id:'tom', e:'🪄',n:'Tom', f:['He does magic.','He has a dog.','He rides a bike.']},
      {id:'noa', e:'🎤',n:'Noa', f:['She sings.','She has a dog.','She walks.']},
      {id:'adam',e:'🎨',n:'Adam',f:['He paints.','He has a dog.','He walks.']},
      {id:'ben', e:'🎸',n:'Ben', f:['He plays the guitar.','He has a dog.','He walks.']}
    ],
    clues:[
      {out:'dana',w:'🐾 ליד המדף של הגביע',en:'There is dog hair on the floor. The person has a dog.',he:'יש שערות של כלב על הרצפה. לאדם הזה יש כלב.',why:'לדנה יש חתול, לא כלב: She has a cat.'},
      {out:'lia', w:'📸 תמונה מ-17:00, בדיוק כשהגביע נעלם',en:'Look! Lia is swimming in the pool.',he:'תראו! ליה שוחה בבריכה.',why:'is swimming = קורה ממש באותו רגע. אז ליה הייתה בבריכה.'},
      {out:'tom', w:'👮 מה שהשומר סיפר',en:"The person walks to school. He or she doesn't ride a bike.",he:'האדם הזה הולך לבית הספר ברגל. הוא לא רוכב על אופניים.',why:'טום בא באופניים: He rides a bike.'},
      {out:'noa', w:'📝 פתק שנשאר על המדף',en:"I don't sing, but I love the show!",he:'אני לא שר, אבל אני אוהב את המופע!',why:'נועה שרה: She sings. אז הפתק לא שלה.'},
      {out:'ben', w:'💙 כתם על הרצפה',en:'There is blue paint on the floor. Ben never paints.',he:'יש צבע כחול על הרצפה. בן אף פעם לא מצייר.',why:'never = אף פעם. אז הצבע לא של בן.'}
    ],
    end:{id:'adam',en:"Adam is painting the winner's name on the trophy right now!",he:'אדם לא גנב כלום. הוא לקח את הגביע כדי לצייר עליו את השם של המנצחת. זו הייתה הפתעה! 🏆'}
  };
  const MYST={'up-roni-eng2':TROPHY,'up-hili-eng2':TROPHY};

  const e=t=>({en:t});
  const T_ENG={title:'אנגלית Unit 2',L:[
    ['h','היי אברי! אני מוכנה למבחן באנגלית. תשאל אותי הכול!'],
    ['a','יופי. איך אומרים: היא משחקת כדורגל כל יום?'],
    ['h','קל!',e('She play soccer every day.')],
    ['a','כמעט! עם',e('he, she, it'),'מוסיפים',e('S'),'לפועל.',e('She plays soccer every day.')],
    ['h','אה, זה כמו מועדון סודי. מי שנכנס למועדון מקבל',e('S'),'במתנה.'],
    ['a','בדיוק! ושימי לב לכתיב. במילה',e('study'),'האות',e('Y'),'יוצאת, ובמקומה באות שלוש אותיות:',e('I, E, S.')],
    ['h','הבנתי. עכשיו אני אגיד שהיא לא משחקת.',e("She doesn't plays.")],
    ['a','אופס, נפלת במלכודת. האות',e('S'),'כבר קפצה לתוך',e("doesn't."),'אז הפועל חוזר להיות רגיל:',e("She doesn't play.")],
    ['h','כלומר, מקבלים אחת בלבד. לא להיות חמדנית.'],
    ['a','נכון. ומתי משתמשים בהווה מתמשך?'],
    ['h','כשמשהו קורה ממש עכשיו. למשל:',e('I am talking to you.')],
    ['a','מעולה! ואיזה מילים מגלות לנו את זה?'],
    ['h',e('Now, right now, at the moment.'),'וגם כשמישהו צועק:',e('Look!')],
    {quiz:{q:'Look! Katie ___ in the pool.',o:['is swimming','are swimming','swims','swim'],a:0,why:'Look! = קורה עכשיו. Katie = she, ולכן is + swimming.'}},
    ['h','גם אני עניתי נכון! טוב, כמעט. שכחתי את',e('is.')],
    ['a','זו טעות נפוצה. תמיד צריך שני חלקים:',e('am, is'),'או',e('are,'),'ואחריהם פועל עם',e('I, N, G.')],
    ['h','כמו גרביים. אחת לבד לא מספיקה.'],
    ['a','בול. ועוד קצת כתיב:',e('smile'),'מאבדת את האות האחרונה:',e('smiling.'),'והמילה',e('swim'),'מכפילה את האות האחרונה:',e('swimming.')],
    ['h','ומה עם',e('see?')],
    ['a','היא לא מאבדת כלום:',e('seeing.')],
    ['h','עכשיו הקטעים! מתחילים בגלישת שלג.'],
    ['a',e('Chloe Kim!'),'בגיל שלוש עשרה היא זכתה במדליית כסף. ולפני גיל שש עשרה כבר היו לה שלוש מדליות זהב.'],
    ['h','בגיל שלוש עשרה אני זכיתי בתחרות אכילת פיצה.'],
    ['a','גם זה הישג.',e('Katie Ledecky'),'שוחה מרחקים ארוכים, אוכלת אוכל בריא ומתאמנת שעות.'],
    ['h','אז פיצה היא לא הסוד שלה.'],
    ['a',e('Mia Hamm'),'התחילה לשחק כדורגל בגיל חמש עשרה. בגיל תשע עשרה היא עזרה לקבוצה שלה לזכות בגביע העולם.'],
    ['h','ואחרונה,',e('Simone Biles,'),'המתעמלת. הגובה שלה מטר ארבעים ושתיים, ושום דבר לא עוצר אותה!'],
    ['a','והרעיון של כל הקטע?',e('You can do it!'),'הגיל והגובה לא קובעים. צריך מטרה, אימון ומאמץ.'],
    ['h','ובקטע השני, תוכנית הכישרונות.',e('Simon Cowell'),'הפיק אותה בבריטניה בשנת אלפיים ושבע.'],
    ['a','נכון, ויש בה שני שלבים. קודם אודישן מול ארבעה שופטים. אחר כך הופעה מול קהל, ואנשים מתקשרים מהבית ובוחרים.'],
    ['h','ויעל דנון! האודישן שלה היה באלפיים ושמונה עשרה, ושופט אחד אפילו עמד על השולחן.'],
    ['a','ובאלפיים ותשע עשרה היא ניצחה, בגיל שלוש עשרה.'],
    ['h','בוא נסכם. דבר שקורה כל יום: מוסיפים',e('S'),'אחרי',e('he, she, it.')],
    ['a','דבר שקורה עכשיו:',e('am, is, are,'),'ופועל עם',e('I, N, G.')],
    ['h','ואם שוכחים, נזכרים במועדון הסודי ובגרביים.'],
    ['a','בהצלחה!',e('You can do it!')]
  ]};
  const T_NAVI={title:'יהושע פרק ו׳',L:[
    ['h','אברי, למדתי את יהושע פרק ו׳! בני ישראל באים ליריחו, נלחמים חזק ומנצחים.'],
    ['a','רגע, רגע. כמעט אין שם קרב. העיר סגורה ומסוגרת, אין יוצא ואין בא. וה׳ מבטיח ליהושע מראש שהוא נותן בידו את יריחו.'],
    ['h','אז מה עושים?'],
    ['a','הולכים. שישה ימים מקיפים את העיר, פעם אחת בכל יום.'],
    ['h','ומה העם צועק בזמן ההליכה?'],
    ['a','שום דבר! יהושע מצווה על העם לשתוק. רק הכהנים תוקעים בשופרות.'],
    ['h','שישה ימים בשקט? אני לא מחזיקה שש דקות.'],
    ['a','שמתי לב. עכשיו סדר ההליכה. מי הולך ראשון?'],
    ['h','הארון?'],
    ['a','כמעט. בראש הולך החלוץ, אלה הלוחמים. אחריו שבעה כהנים עם שבעה שופרות. אחריהם הארון, ובסוף המאסף.'],
    ['h','חלוץ, כהנים, ארון, מאסף. ראשי התיבות יוצאים: חָכָם!'],
    ['a','זה באמת חכם. ומה קורה ביום השביעי?'],
    ['h','מקיפים שוב פעם אחת?'],
    ['a','לא. ביום השביעי מקיפים את העיר שבע פעמים.'],
    {quiz:{q:'כמה הקפות היו בסך הכול?',o:['13 הקפות','12 הקפות','14 הקפות','7 הקפות'],a:0,why:'6 ימים, הקפה אחת בכל יום = 6. ועוד 7 ביום השביעי = 13.'}},
    ['h','שש ועוד שבע, שלוש עשרה. גם בחשבון אני משתפרת!'],
    ['a','בהקפה השביעית הכהנים תוקעים, ויהושע אומר לעם: הריעו!'],
    ['h','ואז סוף סוף מותר לצעוק.'],
    ['a','כן. העם מריע תרועה גדולה, והחומה נופלת במקום שבו עמדה. כל אחד עולה לעיר ישר קדימה.'],
    ['h','ולמה ככה, ולא בקרב רגיל?'],
    ['a','כדי שכולם יבינו שהניצחון בא מה׳, ולא מכוח הצבא.'],
    ['h','ואחרי שנכנסים לעיר, אפשר לקחת מזכרת?'],
    ['a','ממש לא. העיר היא חרם. כסף, זהב, נחושת וברזל הולכים לאוצר בית ה׳, וכל השאר נשרף.'],
    ['h','ומי שבכל זאת לוקח?'],
    ['a','מביא צרה על כל העם. זה קורה בפרק ז׳, עם עכן.'],
    ['h','ומה עם רחב? היא עזרה למרגלים.'],
    ['a','נכון. היא החביאה אותם, והם נשבעו להציל אותה. לכן רחב וכל המשפחה שלה ניצלו.'],
    ['h','הבטיחו וקיימו. אהבתי.'],
    ['a','ובסוף הפרק יש שבועה. מי שיבנה מחדש את יריחו, הבן הבכור שלו ימות כשיניח את היסודות, והבן הצעיר כשיציב את הדלתות.'],
    ['h','בכור בהתחלה, צעיר בסוף. וזה באמת קרה?'],
    ['a','כן. בימי המלך אחאב, חיאל בנה את יריחו, ושני הבנים שלו מתו: אבירם ושגוב.'],
    ['h','בוא נסכם. שישה ימים בשקט. ביום השביעי שבע הקפות, תרועה, והחומה נופלת.'],
    ['a','רחב ניצלת, ומהחרם לא לוקחים כלום. בהצלחה במבחן!']
  ]};
  const TALK={'up-roni-eng2':T_ENG,'up-hili-eng2':T_ENG,'up-roni-navi1':T_NAVI};

  const css=document.createElement('style');
  css.textContent=`
#mySt{margin:12px 0 0;padding:10px 14px;border-radius:14px;background:#EFEAFB;color:#33265C;font:700 1rem/1.4 'Heebo',sans-serif;text-align:center;}
#txIn .tx-end .my-c p{color:inherit;}
.my-c{margin:14px 0;padding:14px 0;border-top:2px dashed #B9A8E6;border-bottom:2px dashed #B9A8E6;color:var(--ink,#2B2118);font-family:'Heebo',sans-serif;text-align:center;}
.my-c h3{margin:0 0 6px;font-size:1.25rem;}
.my-c p{margin:0 0 10px;line-height:1.5;}
.my-dots{font-size:1.2rem;letter-spacing:4px;margin:0 0 10px;}
.my-cl{background:#EFEAFB;color:#33265C;border-radius:16px;padding:12px 14px;margin:0 0 10px;}
.my-cl b{display:block;direction:ltr;font-size:1.15rem;line-height:1.45;margin-top:4px;}
.my-cl.old{padding:8px 12px;opacity:.85;} .my-cl.old b{font-size:.98rem;margin:0;}
.my-cl .tr{margin:8px 0 0;}
.my-g{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:8px;margin:0 0 10px;}
.my-w{min-height:112px;border-radius:16px;border:2px solid var(--line,#E1D6BF);background:var(--surface,#fff);color:var(--ink,#2B2118);font:600 .86rem/1.4 'Heebo',sans-serif;padding:8px 6px;}
.my-w .n{display:block;font-weight:800;font-size:1.05rem;direction:ltr;} .my-w .f{display:block;direction:ltr;}
.my-w.out{opacity:.45;text-decoration:line-through;}
.my-w.win{border-color:#2E9E62;background:#E3F4E8;color:#1E4D33;}
.my-m{min-height:1.5em;font-weight:800;}
#tkTalk{position:fixed;inset:0;z-index:86;display:none;flex-direction:column;background:var(--bg,#FBF4E7);color:var(--ink,#2B2118);direction:rtl;font-family:'Heebo',sans-serif;}
#tkTalk.show{display:flex;}
.tk-b{display:flex;align-items:center;gap:10px;padding:calc(12px + env(safe-area-inset-top,0px)) 14px 10px;font-weight:800;font-size:1.1rem;}
.tk-b button{width:48px;height:48px;border-radius:14px;border:2px solid var(--line,#E1D6BF);background:var(--surface,#fff);color:inherit;font-size:1.2rem;flex-shrink:0;}
.tk-l2{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:4px 14px 20px;}
.tk-m{display:flex;gap:8px;align-items:flex-end;margin:0 0 12px;max-width:600px;margin-inline:auto;}
.tk-m .p{flex-shrink:0;width:52px;text-align:center;font-size:1.9rem;line-height:1.1;} .tk-m .p small{display:block;font-size:.78rem;font-weight:700;}
.tk-m .t{padding:10px 14px;border-radius:18px;font-size:1.08rem;line-height:1.55;background:#FFE9EF;color:#4B1F30;}
.tk-m.a{flex-direction:row-reverse;} .tk-m.a .t{background:#E2EEFF;color:#1B335C;}
.tk-m .t bdi{font-weight:800;}
.tk-m.now .t{outline:3px solid #F3B634;}
.tk-f{padding:10px 14px calc(14px + env(safe-area-inset-bottom,0px));}
.tk-f button:not([hidden]){display:block;} .tk-f button{width:100%;max-width:600px;margin:0 auto;}
`;
  document.head.appendChild(css);

  /* ======================= 1. 🔐 תעלומה ======================= */
  const KEY=(p,x)=>'tm_myst_'+p+'_'+x;
  function st(p,x){ let s=null; try{ s=JSON.parse(lg(KEY(p,x))||'null'); }catch(z){} s=s||{}; return {n:Math.min(5,+s.n||0),out:Array.isArray(s.out)?s.out:[],done:!!s.done,t:+s.t||0}; }
  function put(p,x,s){ s.t=Date.now(); ls(KEY(p,x),JSON.stringify(s)); }

  function strip(){
    const all=$('upAll'), p=curPid(), x=exId(), M=on()&&MYST[x]; let el=$('mySt');
    if(!all||!p||!M){ if(el) el.remove(); return; }
    const host=all.closest('.tx-card'); if(!host) return;
    if(!el||el.parentNode!==host){ if(el) el.remove(); el=document.createElement('p'); el.id='mySt'; el.dataset.sd='practice'; host.appendChild(el); }
    const s=st(p,x), h=s.done?'🔐 התעלומה נפתרה! 🎉':'🔐 '+M.name+'<br>'+(s.n<5?'רמז '+(s.n+1)+' מתוך 5 מחכה בסוף הסבב':'נשאר לגלות מי זה, בסוף הסבב');
    if(el._h!==h){ el._h=h; el.innerHTML=h; }
  }
  (window.TM_UPQ=window.TM_UPQ||[]).push(strip); setInterval(strip,900);

  function endCard(el){
    const p=curPid(), x=exId(), M=on()&&MYST[x]; if(!p||!M||!el.querySelector('#upAgain')) return;
    const m=/(\d+)\s*מתוך\s*(\d+)/.exec((el.querySelector('h3')||{}).textContent||''); if(!m||+m[2]<15) return;   /* תרגול נושא אחד = עד 12 */
    const s=st(p,x); if(s.done) return;
    if(s.n<5){ s.n++; put(p,x,s); }
    const c=document.createElement('div'); c.className='my-c'; c.id='myCard';
    const a=el.querySelector(':scope > .tm-oq')||el.querySelector('#upAgain'); a.before(c); paint(c,p,x,M,s,{bad:0,msg:''});
  }
  function paint(c,p,x,M,s,u){
    if(s.done){
      const w=M.who.find(z=>z.id===M.end.id);
      c.innerHTML='<h3>🎉 פתרת את התעלומה!</h3><div class="my-g" style="grid-template-columns:1fr"><div class="my-w win"><span style="font-size:2.4rem">'+w.e+'</span><span class="n">'+E(w.n)+'</span></div></div>'+
        '<div class="my-cl"><b dir="ltr">'+E(M.end.en)+'</b></div><p>'+E(M.end.he)+'</p>'; return;
    }
    const cl=M.clues[s.n-1], pend=M.clues.slice(0,s.n).filter(z=>s.out.indexOf(z.out)<0);
    c.innerHTML='<h3>🔐 '+E(M.name)+'</h3><div class="my-dots" aria-label="רמז '+s.n+' מתוך 5">'+[0,1,2,3,4].map(i=>i<s.n?'🔓':'🔒').join('')+'</div>'+
      (s.n===1?'<p>'+E(M.intro)+'</p>':'')+
      M.clues.slice(0,s.n-1).filter(z=>pend.indexOf(z)>=0).map(z=>'<div class="my-cl old"><b dir="ltr">'+E(z.en)+'</b></div>').join('')+
      '<div class="my-cl">'+E(cl.w)+'<b dir="ltr">'+E(cl.en)+'</b>'+(u.bad>1?'<p class="tr">'+E(cl.he)+'</p>':'')+'</div>'+
      '<p class="my-m" aria-live="polite">'+(u.msg||(pend.length?'מי לא יכול להיות? לחצי עליו':''))+'</p>'+
      '<div class="my-g">'+M.who.map(w=>{ const o=s.out.indexOf(w.id)>=0; return '<button type="button" class="my-w'+(o?' out':'')+'" data-w="'+w.id+'"'+(o||!pend.length?' disabled':'')+'><span style="font-size:1.7rem">'+w.e+'</span><span class="n">'+E(w.n)+'</span>'+w.f.map(f=>'<span class="f" dir="ltr">'+E(f)+'</span>').join('')+'</button>'; }).join('')+'</div>';
    c.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{
      const hit=pend.find(z=>z.out===b.dataset.w);
      if(!hit){ wrong(); u.bad++; u.msg=u.bad>1?'הנה התרגום. נסי שוב 💪':'כמעט! קראי שוב את הרמז'; return paint(c,p,x,M,s,u); }
      right(); s.out.push(hit.out); u.bad=0;
      if(s.out.length>=5){ s.done=true; put(p,x,s); confetti(); return paint(c,p,x,M,s,u); }
      put(p,x,s);
      u.msg='✅ '+E(hit.why)+(pend.length>1?'<br>ומי עוד לא יכול להיות?':'<br>הרמז הבא: בסוף הסבב הבא 🔍'); paint(c,p,x,M,s,u);
    });
  }
  let eT=0;
  new MutationObserver(()=>{ if(!eT) eT=setTimeout(()=>{ eT=0; document.querySelectorAll('#txIn .tx-end').forEach(el=>{ if(el.dataset.my||el.offsetParent===null) return; el.dataset.my='1'; try{ endCard(el); }catch(z){} }); },200); })
    .observe(document.body,{childList:true,subtree:true});

  /* ======================= 2. 🎧 שניים מדברים ======================= */
  const P={on:false,i:0,tok:0,T:null};
  const NAME={h:['👩','הילה'],a:['👨','אברי']};
  const heb=t=>t.replace(/ה׳/g,'השם').replace(/[׳״]/g,'');
  const azure=()=>{ try{ return !!(window.TM_VOICE&&TM_VOICE.live()); }catch(z){ return false; } };
  function enVoice(){ try{ const v=speechSynthesis.getVoices(); return v.find(z=>/^en[-_]US/i.test(z.lang)&&/natural|google|samantha/i.test(z.name))||v.find(z=>/^en/i.test(z.lang))||null; }catch(z){ return null; } }
  function heVoice(){ try{ if(typeof lsPickVoice==='function'&&!LP.voice) lsPickVoice(); return LP.voice||null; }catch(z){ return null; } }
  function speak(seg,who,tok,next){
    let dn=false, w=0; const go=()=>{ if(dn) return; dn=true; clearTimeout(w); if(P.on&&tok===P.tok) next(); };
    const en=typeof seg!=='string', t=en?seg.en:heb(seg);
    try{
      const u=new SpeechSynthesisUtterance(t); u.lang=en?'en-US':'he-IL';
      const v=en?enVoice():heVoice(); if(v) u.voice=v;
      if(!en){ u.tmWho=who==='a'?'m':'f'; if(!azure()) u.pitch=who==='a'?0.75:1.1; }
      u.rate=en?0.9:1; u.onend=go; u.onerror=go;
      w=setTimeout(()=>{ if(!dn){ try{ speechSynthesis.cancel(); }catch(z){} go(); } },9000+t.length*160);   /* הטלפון לא ענה — ממשיכים */
      speechSynthesis.speak(u);
    }catch(z){ setTimeout(go,900); }
  }
  function warm(i){ if(!azure()) return; for(let k=i;k<Math.min(i+2,P.T.L.length);k++){ const l=P.T.L[k]; if(Array.isArray(l)) l.slice(1).forEach(s=>{ if(typeof s==='string') TM_VOICE.url(heb(s),l[0]==='a'?'m':'f').catch(()=>{}); }); } }
  function bub(l,i){
    const d=document.createElement('div'); d.className='tk-m '+l[0]; d.dataset.i=i;
    d.innerHTML='<div class="p">'+NAME[l[0]][0]+'<small>'+NAME[l[0]][1]+'</small></div><div class="t" dir="rtl">'+l.slice(1).map(s=>typeof s==='string'?E(s):'<bdi dir="ltr">'+E(s.en)+'</bdi>').join(' ')+'</div>'; return d;
  }
  const show=el=>{ try{ el.scrollIntoView({block:'end',behavior:'smooth'}); }catch(z){} };
  function btn(){ const b=$('tkGo'); if(!b) return; const L=P.T.L; b.hidden=!!P.quiz; b.textContent=P.on?'⏸ לעצור':P.i>=L.length?'🔁 לשמוע שוב':P.i?'▶️ להמשיך':'▶️ להתחיל'; }
  function halt(){ P.on=false; P.tok++; try{ speechSynthesis.cancel(); }catch(z){} btn(); }
  function line(){
    const box=$('tkL'); if(!P.on||!box) return; const l=P.T.L[P.i];
    if(!l){ P.on=false; P.tok++; btn(); P.cnt=0; window.TM_USE&&TM_USE.hit('tk',1); return; }
    if(l.quiz) return quiz(l.quiz);
    const tok=++P.tok; box.querySelectorAll('.now').forEach(z=>z.classList.remove('now'));
    let b=box.querySelector('[data-i="'+P.i+'"]'); if(!b){ b=bub(l,P.i); box.appendChild(b); } b.classList.add('now'); show(b);
    warm(P.i+1);
    let k=1; (function seg(){ if(k>=l.length){ setTimeout(()=>{ if(P.on&&tok===P.tok){ P.i++; line(); } },260); return; } speak(l[k++],l[0],tok,seg); })();
  }
  function quiz(q){
    P.on=false; P.tok++; P.quiz=true; btn();
    const c=document.createElement('div'), O=shuf(q.o), ltr=/^[A-Za-z]/.test(q.q); c.className='t15-card'; c.style.cssText='max-width:600px;margin:0 auto 12px';
    c.innerHTML='<p class="t15-note">✋ רגע, שאלה בשבילך</p><p class="t15-big" dir="'+(ltr?'ltr':'rtl')+'">'+E(q.q)+'</p><div class="t15-g">'+O.map((o,k)=>'<button type="button" class="t15-b" data-k="'+k+'">'+E(o)+'</button>').join('')+'</div><p class="my-m" aria-live="polite" style="margin:10px 0 0"></p>';
    $('tkL').appendChild(c); show(c); let bad=0;
    c.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{
      const ok=O[+b.dataset.k]===q.o[q.a], m=c.querySelector('.my-m'); b.disabled=true;
      if(!ok&&!bad){ bad=1; wrong(); b.classList.add('no'); m.textContent='כמעט! נסי עוד פעם'; return; }
      if(ok) right(); else { wrong(); b.classList.add('no'); }
      c.querySelectorAll('[data-k]').forEach(z=>{ z.disabled=true; if(O[+z.dataset.k]===q.o[q.a]) z.classList.add('ok'); });
      m.innerHTML=(ok?'נכון! 🌟 ':'')+E(q.why); P.quiz=false; P.i++; btn(); show(c);   /* ממשיכים בלחיצה — יש זמן לקרוא */
    });
  }
  function close(){ halt(); P.quiz=false; const o=$('tkTalk'); if(o) o.classList.remove('show'); }
  function openTalk(x){
    const T=TALK[x]; if(!T) return; try{ speechSynthesis.cancel(); }catch(z){}
    let o=$('tkTalk'); if(!o){ o=document.createElement('div'); o.id='tkTalk'; o.setAttribute('role','dialog'); o.setAttribute('aria-label','שיחה על המבחן'); document.body.appendChild(o); }
    P.T=T; P.i=0; P.cnt=0; P.on=false; P.quiz=false; P.tok++;
    o.innerHTML='<div class="tk-b"><button type="button" id="tkX" aria-label="סגירה">✕</button><span>🎧 '+E(T.title)+'</span></div><div class="tk-l2" id="tkL"></div><div class="tk-f"><button type="button" class="t15-b pri" id="tkGo"></button></div>';
    $('tkX').onclick=close;
    $('tkGo').onclick=()=>{ if(P.on) return halt(); if(P.i>=T.L.length){ P.i=0; $('tkL').innerHTML=''; } if(!P.cnt){ P.cnt=1; window.TM_USE&&TM_USE.hit('tk'); } P.on=true; btn(); line(); };
    btn(); o.classList.add('show'); warm(0);
  }
  document.addEventListener('visibilitychange',()=>{ if(document.hidden&&P.on) halt(); });
  if(typeof window.showHub==='function'){ const _sh=window.showHub; window.showHub=function(){ close(); return _sh.apply(this,arguments); }; }

  function talkBtn(){
    const all=$('upAll'), p=curPid(), x=exId(); let w=$('tkBtnW');
    if(!all||!p||!on()||!TALK[x]){ if(w) w.remove(); return; }
    if(w&&w.dataset.x===x&&w.isConnected) return; if(w) w.remove();
    const card=all.closest('.tx-card'); if(!card) return;
    w=document.createElement('div'); w.id='tkBtnW'; w.dataset.x=x; w.dataset.sd='learn'; w.style.margin='0 0 12px';
    w.innerHTML='<button type="button" class="mm-btn"><span class="mm-ic">🎧</span><span><b>להקשיב לשיחה</b><small>הילה ואברי, בערך 2 דקות</small></span></button>';
    w.firstChild.onclick=()=>openTalk(x); card.after(w);
  }
  window.TM_UPQ.push(talkBtn); setInterval(talkBtn,900);

  window.TM_2212={MYST,TALK,st,openTalk,state:()=>Object.assign({},P,{T:null})};
})();
