/* ☁️ סנכרון לענן של מה שנשמר רק בטלפון (11.12.2026, ביקש ההורה: "סנכרן לענן")
   מה עובר בין הטלפונים (לכל ילדה ולאבא):
   - כרטיסיות: יודעת (flash-known-), מה שכבר מופה (flash-map-), 🐢 לא שולטת (fc-slow-), מונה טעויות (mistake-counts-), מתגי ההקראה (fc-say-)
   - "להמשיך מאיפה שעצרתי": tm_resume_<ילדה>, tm_res_q_<ילדה>, tm_res_m_<ילדה>_<בחינה>
   איך: מסמך ls/<ילדה> בענן = {k:{מפתח:{v,t}}}. כל מפתח לפי "מי ששינה אחרון" (t).
   בפעם הראשונה בכל טלפון — מאחדים (רשימות = איחוד, מונה טעויות = המקסימום, "להמשיך" = החדש), כדי שלא יימחק כלום.
   לא דוחפים לענן ילדה שעוד לא נמשכה ממנו בהפעלה הזאת (כדי לא לדרוס טלפון אחר). */
(function(){
  'use strict';
  var DKEYS=['flash-known-','flash-known-en-','flash-map-','flash-map-en-','fc-slow-','mistake-counts-','fc-say-'];
  var MAXV=200000, TK='tm_lsync_t', SK='tm_lsync_v';
  function P(){ try{ return PROFILES; }catch(e){ return {}; } }
  function db(){ try{ return (typeof DB!=='undefined'&&DB&&CLOUD.state==='on')?DB:null; }catch(e){ return null; } }
  function cur(){ try{ return PROFILE&&PROFILE.id; }catch(e){ return null; } }
  function jget(k){ try{ return JSON.parse(localStorage.getItem(k)||'{}')||{}; }catch(e){ return {}; } }
  function jset(k,o){ try{ localStorage.setItem(k,JSON.stringify(o)); }catch(e){} }
  var T=jget(TK), V=jget(SK);          /* זמן השינוי האחרון של כל מפתח, והערך שראינו בפעם האחרונה */
  var REM={}, PULLED={}, BUSY={}, DIRTY={}, pushT=null;

  function pidOf(k){
    var PR=P();
    for(var pid in PR){
      var n=PR[pid]&&PR[pid].name; if(!n) continue;
      for(var i=0;i<DKEYS.length;i++) if(k===DKEYS[i]+n) return pid;
      if(k==='tm_kefel_hist_'+pid||k==='tm_kefel_miss_'+pid||k==='tm_kefel_know_'+pid||k==='tm_kefel_race_'+pid||k==='tm_hivur_hist_'+pid||k==='tm_hivur_miss_'+pid||k==='tm_vb_'+pid||k==='tm_resume_'+pid||k==='tm_res_q_'+pid||k.indexOf('tm_res_m_'+pid+'_')===0||k.indexOf('tm_myst_'+pid+'_')===0||k.indexOf('tm_esc_'+pid+'_')===0) return pid;
    }
    return null;
  }
  function localKeys(pid){
    var out=[];
    try{ for(var i=0;i<localStorage.length;i++){ var k=localStorage.key(i); if(k&&pidOf(k)===pid) out.push(k); } }catch(e){}
    return out;
  }
  function lget(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function lput(k,v){ try{ if(v==null) localStorage.removeItem(k); else localStorage.setItem(k,v); }catch(e){} }
  function save(){ jset(TK,T); jset(SK,V); }

  /* בפעם הראשונה: איחוד בלי לאבד */
  function merge(k,a,b){
    if(a==null) return b; if(b==null) return a; if(a===b) return a;
    var x,y; try{ x=JSON.parse(a); y=JSON.parse(b); }catch(e){ return b; }
    if(Array.isArray(x)&&Array.isArray(y)){ var u=x.slice(); y.forEach(function(w){ if(u.indexOf(w)<0) u.push(w); }); return JSON.stringify(u); }
    if(x&&y&&typeof x==='object'&&typeof y==='object'){
      if(k.indexOf('mistake-counts-')===0){ var o={}; [x,y].forEach(function(s){ for(var w in s){ var n=+s[w]||0; if(!(w in o)||n>o[w]) o[w]=n; } }); return JSON.stringify(o); }
      if('t' in x||'t' in y) return (+x.t||0)>=(+y.t||0)?a:b;
    }
    return b;
  }

  /* מה השתנה בטלפון הזה מאז הפעם הקודמת */
  function scan(){
    var now=Date.now(), ch=false;
    Object.keys(PULLED).forEach(function(pid){
      var ks=localKeys(pid), seen={};
      ks.forEach(function(k){ seen[k]=1; var v=lget(k); if(V[k]!==v){ V[k]=v; T[k]=now; DIRTY[pid]=1; ch=true; } });
      Object.keys(V).forEach(function(k){ if(!seen[k]&&V[k]!=null&&pidOf(k)===pid){ V[k]=null; T[k]=now; DIRTY[pid]=1; ch=true; } });
    });
    if(ch){ save(); clearTimeout(pushT); pushT=setTimeout(pushAll,4000); }
  }

  function pushAll(){ Object.keys(DIRTY).forEach(push); }
  function push(pid){
    var D=db(); if(!D||!PULLED[pid]||BUSY[pid]) return;
    var R=REM[pid]||{}, out={}, k;
    for(k in R) out[k]=R[k];
    Object.keys(V).forEach(function(kk){
      if(pidOf(kk)!==pid) return;
      var v=V[kk]; if(v!=null&&v.length>MAXV) return;
      if(!out[kk]||(T[kk]||0)>(out[kk].t||0)) out[kk]={v:v,t:T[kk]||Date.now()};
    });
    BUSY[pid]=1; delete DIRTY[pid];
    D.doc('ls/'+pid).set({pid:pid,v:1,k:out,up:Date.now()}).then(function(){ REM[pid]=out; },function(){ DIRTY[pid]=1; }).then(function(){ BUSY[pid]=0; });
  }

  function pull(pid){
    var D=db(); if(!D||!pid||BUSY[pid]) return Promise.resolve();
    BUSY[pid]=1;
    scan();   /* שינויים מקומיים שעוד לא נרשמו — קודם רושמים, כדי שלא יידרסו */
    return D.doc('ls/'+pid).get().then(function(snap){
      var doc=(snap&&snap.exists)?snap.data():null;
      var R=(doc&&doc.k&&typeof doc.k==='object')?doc.k:{}, first=!localStorage.getItem('tm_lsync_i_'+pid), now=Date.now(), mine=false, k;
      REM[pid]=R;
      var keys={}; localKeys(pid).forEach(function(x){ keys[x]=1; }); for(k in R) if(pidOf(k)===pid) keys[k]=1;
      for(k in keys){
        var r=R[k], lv=lget(k);
        if(first){
          var m=merge(k,lv,r?r.v:null);
          if(m!==lv) lput(k,m);
          V[k]=m; T[k]=now; if(!r||m!==r.v) mine=true;
        } else if(r&&(r.t||0)>(T[k]||0)){
          if(lv!==r.v) lput(k,r.v);
          V[k]=r.v; T[k]=r.t;
        } else if(lv!==V[k]){ V[k]=lv; T[k]=now; mine=true; }
        else if(!r&&lv!=null) mine=true;
      }
      if(first) try{ localStorage.setItem('tm_lsync_i_'+pid,'1'); }catch(e){}
      save(); PULLED[pid]=1;
      if(mine) DIRTY[pid]=1;
    },function(){}).then(function(){ BUSY[pid]=0; if(DIRTY[pid]) push(pid); });
  }

  /* מתי מושכים: כשנכנסים לילדה, וכשחוזרים לאפליקציה */
  var lastPid=null;
  function tick(){
    var pid=cur();
    if(pid&&db()&&(pid!==lastPid||!PULLED[pid])){ lastPid=pid; pull(pid); return; }
    scan();
  }
  setInterval(function(){ if(!document.hidden) tick(); },5000);
  window.addEventListener('storage',function(e){ if(e&&e.key&&pidOf(e.key)) setTimeout(scan,300); });
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){ scan(); pushAll(); }
    else { var pid=cur(); if(pid&&db()) pull(pid); }
  });
  window.addEventListener('pagehide',function(){ scan(); pushAll(); });
  setTimeout(tick,1500);
  window.TM_LSYNC={pull:pull,push:push,scan:scan,pidOf:pidOf};
})();
