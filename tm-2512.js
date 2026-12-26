/* ================================================================
   teach-me — 25.12.2026 (ישיבת צוות, אושר ע״י ההורה): 📊 מה הבנות באמת פותחות.
   כל טלפון סופר כמה פעמים כל כלי נפתח וכמה פעמים הושלם, לפי יום. בלי ציונים ובלי תוכן.
   טלפון: tm_use_<ילדה> · ענן: use/<ילדה>_<טלפון> = {kind:'use',pid,lk,d:{יום:{כלי:[נפתח,הושלם]}}} — כל טלפון כותב רק את שלו.
   הורים: טבלה אחת #dUse באזור ההורים, 14 ימים. הבנות לא רואות כלום.
   כלי חדש: שורה ב-TOOLS + TM_USE.hit('<קוד>') בפתיחה ו-TM_USE.hit('<קוד>',1) בסיום (או סלקטור ב-CLICK).
   ================================================================ */
(function(){
  const $=id=>document.getElementById(id), DAYS=14;
  /* [קוד, שם, יש סיום?] */
  const TOOLS=[['up','✏️ תרגול',1],['ls','🎬 שיעור קצר',1],['tk','🎧 שיחה',1],['tu','🎓 המורה',1],['or','🗣️ מבחן בעל-פה',1],['mm','🗺️ מפת זיכרון'],['mq','❓ המפה שואלת',1],['tr','🧠 טריק לזכור'],['bk','🖨️ חוברת'],['nl','🎥 סרטון'],['du','⚔️ דו-קרב'],['dq','👨 בחני את אבא',1],['gm','🎲 משחקי החוברת'],['di','✍️ הכתבה'],['v3','🔤 פעלים V3',1],['rd','📖 קריאה',1],['kf','✖️ לוח הכפל',1],['hv','➕ חיבור וחיסור',1],['es','🔐 חדר בריחה',1],['sw','📱 10 החלקות',1],['hm','🏠 הבית הזוכר',1],['tl','⏳ ציר הזמן',1],['tb','👭 שולחן לימוד',1],['ad','💌 עצה לאחיות',1],['yr','📼 השנה שלי',1]];
  const CLICK=[['#tmTutorBtn','tu'],['#t15Oral','or'],['#t15Dad','dq'],['#upDuel','du'],['[data-mm],[data-upmm]','mm'],['[data-trick]','tr'],['[data-upsk]','bk'],['#bkWs,#bkPy','gm'],['#nl24 .v24-m>a','nl']];
  const KIDS=[['ziv','זיו'],['roni','רוני'],['hili','הילי'],['aviv','אביב']];
  const isKid=p=>KIDS.some(k=>k[0]===p);
  const cur=()=>{ try{ return PROFILE&&PROFILE.id; }catch(e){ return null; } };
  const db=()=>{ try{ return (typeof DB!=='undefined'&&DB&&CLOUD.state==='on')?DB:null; }catch(e){ return null; } };
  const key=t=>dayKey(t), from=()=>{ const d=new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()-DAYS+1); return key(d.getTime()); };
  const load=p=>{ try{ const o=JSON.parse(localStorage.getItem('tm_use_'+p)||'null'); if(o&&o.d) return o; }catch(e){} return {d:{}}; };
  const save=(p,o)=>{ try{ localStorage.setItem('tm_use_'+p,JSON.stringify(o)); }catch(e){} };

  const last={}; let T=0;
  function hit(tool,done){
    try{
      const p=cur(); if(!isKid(p)) return;
      const now=Date.now(), k=p+tool+(done?1:0); if(now-(last[k]||0)<1500) return; last[k]=now;   /* לחיצה כפולה = פעם אחת */
      const o=load(p), day=key(now), min=from(); Object.keys(o.d).forEach(z=>{ if(z<min) delete o.d[z]; });
      const D=o.d[day]=o.d[day]||{}, c=D[tool]=D[tool]||[0,0]; c[done?1:0]++; o.w=1; save(p,o);
      clearTimeout(T); T=setTimeout(flush,5000);
    }catch(e){}
  }
  /* o.w = מחכה לשליחה. בלי אינטרנט נשאר בטלפון ונשלח בפעם הבאה */
  function flush(){
    const d=db(); if(!d) return;
    KIDS.forEach(([p])=>{ const o=load(p); if(!o.w) return; const was=JSON.stringify(o.d);
      d.doc('use/'+p+'_'+devId()).set({kind:'use',pid:p,lk:window.TM_LOCK===p?1:0,d:o.d,up:Date.now()}).then(()=>{ const n=load(p); if(JSON.stringify(n.d)===was){ delete n.w; save(p,n); } },()=>{}); });
  }
  setInterval(flush,60000); setTimeout(flush,8000);
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) flush(); });
  document.addEventListener('click',e=>{ const t=e.target; if(!t||!t.closest) return; for(const c of CLICK) if(t.closest(c[0])){ hit(c[1]); return; } },true);
  addEventListener('message',e=>{ const t=e&&e.data&&e.data.tm, m={readDone:'rd',kefelDone:'kf',hivurDone:'hv',v3Done:'v3',v3CardEnd:'v3'}[t]; if(m) hit(m,1); });
  if(typeof window.tSess==='function'){ const _t=window.tSess; window.tSess=function(g){ if(g==='oral') hit('or',1); else if(g==='dadq') hit('dq',1); return _t.apply(this,arguments); }; }
  if(typeof window.openDict==='function'){ const _o=window.openDict; window.openDict=function(){ hit('di'); return _o.apply(this,arguments); }; }

  /* docs → {sum:{ילדה:{כלי:[נפתח,הושלם]}}, open:{ילדה:1}} — אם יש לילדה טלפון נעול, סופרים רק אותו (כשהורה מציץ בטלפון שלו זה לא נספר) */
  function sum(docs,min){
    const S={}, open={};
    KIDS.forEach(([p])=>{ let L=docs.filter(x=>x&&x.pid===p&&x.d); const lk=L.filter(x=>x.lk); if(lk.length) L=lk; else if(L.length) open[p]=1;
      const s=S[p]={}; L.forEach(x=>Object.keys(x.d).forEach(day=>{ if(day<min) return; Object.keys(x.d[day]).forEach(t=>{ const c=x.d[day][t]||[], z=s[t]=s[t]||[0,0]; z[0]+=+c[0]||0; z[1]+=+c[1]||0; }); })); });
    return {S,open};
  }
  function rows(S){
    const all=TOOLS.map(t=>{ const c=KIDS.map(([p])=>S[p][t[0]]||[0,0]); return {n:t[1],fin:!!t[2],c,tot:c.reduce((a,z)=>a+Math.max(z[0],z[1]),0)}; });
    return {on:all.filter(r=>r.tot).sort((a,b)=>b.tot-a.tot), off:all.filter(r=>!r.tot).map(r=>r.n)};
  }
  const cell=(r,z)=>!z[0]&&!z[1]?'–':r.fin?z[0]+' / '+z[1]:String(z[0]);
  async function card(c){
    let docs=[]; const d=db(); if(!d){ c.innerHTML='<b>📊 מה הבנות פותחות</b><br>אין חיבור לענן כרגע. נסו שוב עוד רגע.'; return; }
    try{ (await d.collection('use').get()).forEach(x=>docs.push(x.data())); }catch(e){ c.innerHTML='<b>📊 מה הבנות פותחות</b><br>לא הצלחנו לטעון. נסו שוב.'; return; }
    const {S,open}=sum(docs,from()), R=rows(S), star=p=>open[p]?'*':'';
    if(!R.on.length){ c.innerHTML='<b>📊 מה הבנות פותחות</b><br>הספירה התחילה ב-25.12. הטבלה תתמלא כשהבנות ישתמשו באפליקציה.'; return; }
    c.innerHTML='<b>📊 מה הבנות פותחות</b><br><small>14 הימים האחרונים (נספר מ-25.12). נפתח / הושלם</small>'+
      '<table class="us-t"><thead><tr><th>כלי</th>'+KIDS.map(k=>'<th>'+k[1]+star(k[0])+'</th>').join('')+'</tr></thead><tbody>'+
      R.on.map(r=>'<tr><th>'+r.n+'</th>'+r.c.map(z=>'<td><bdi>'+cell(r,z)+'</bdi></td>').join('')+'</tr>').join('')+'</tbody></table>'+
      (R.off.length?'<div><b>אף אחת לא פתחה:</b> '+R.off.join(' · ')+'</div>':'')+
      (Object.keys(open).length?'<small>* אין טלפון שנעול על הילדה, אז נספרו גם כניסות מטלפון של הורים.</small>':'')+
      '<button type="button" class="us-c">📋 להעתיק לצ׳אט</button>';
    const txt='מה הבנות פתחו ב-14 הימים האחרונים (נפתח / הושלם):\n'+R.on.map(r=>'- '+r.n+': '+KIDS.map((k,i)=>k[1]+star(k[0])+' '+cell(r,r.c[i])).join(', ')).join('\n')+(R.off.length?'\nלא נפתחו: '+R.off.join(', '):'')+(Object.keys(open).length?'\n* כולל טלפון של הורים':'');
    const b=c.querySelector('.us-c'); b.onclick=async()=>{ let ok=false; try{ await navigator.clipboard.writeText(txt); ok=true; }catch(e){ try{ const a=document.createElement('textarea'); a.value=txt; document.body.appendChild(a); a.select(); ok=document.execCommand('copy'); a.remove(); }catch(z){} } b.textContent=ok?'✅ הועתק':'😕 לא הצליח, נסו שוב'; };
  }
  const st=document.createElement('style'); st.textContent='.us-t{width:100%;border-collapse:collapse;margin:8px 0;font-size:.92rem}.us-t th,.us-t td{padding:7px 3px;border-bottom:1px solid var(--line,#E1D6BF);text-align:center;white-space:nowrap}.us-t tr>th:first-child{text-align:right;white-space:normal;font-weight:700}.us-c{display:block;width:100%;min-height:44px;margin-top:10px;border:2px solid var(--line,#E1D6BF);border-radius:12px;background:var(--surface,#fff);color:inherit;font:700 1rem Heebo,sans-serif}';
  document.head.appendChild(st);
  if(typeof window.showDash==='function'){
    const _s=window.showDash;
    window.showDash=function(){ const r=_s.apply(this,arguments);
      const add=()=>{ const top=document.querySelector('#parentBox .dash-top'); if(!top||$('dUse')) return; const c=document.createElement('div'); c.id='dUse'; c.className='d24'; c.textContent='📊 טוענים…'; top.parentElement.appendChild(c); card(c); };
      add(); const bx=$('parentBox'); if(bx){ const mo=new MutationObserver(add); mo.observe(bx,{childList:true}); setTimeout(()=>mo.disconnect(),20000); }
      return r; };
  }
  window.TM_USE={hit,flush,sum,rows,cell};
})();
