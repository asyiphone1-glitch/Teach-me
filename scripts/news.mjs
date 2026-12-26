// teach-me — 🔔 "יש לך חומר חדש!" (17.11.2026, אושר בישיבת צוות, עומר)
// כשנכנס חומר חדש לבחינה של ילדה — רק היא מקבלת התראה לטלפון (לא האחיות, לא ההורים).
// בודק: חומר שבתוך הקוד (TM_UP_BUILTIN ב-index.html) + חומר בענן (uploads/).
// זוכר מה כבר נשלח ב-meta/newsSent. בריצה הראשונה רק זוכר, לא שולח.
// לא שולח בין 21:00 ל-07:00 (שעון ישראל) — מחכה לבוקר. חומר ישן מ-3 ימים — רק נזכר, בלי התראה.
import webpush from 'web-push';
import { anonSignIn } from './auth.mjs';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { isShabbat } from './shabbat.mjs';

const API_KEY='AIzaSyAkpMP6QkJZS67fOvVwP3yeuz-gMu1150Q';
const PROJECT='teach-me-cd228';
const VAPID_PUB='BAir7yGUBVlVC1zIl4vAuEKWfqRUzGUB85vECJYelmTey4F-zq8DifRc7Py_KSpz6fnOfD5MJfAG4bTe3u99pGU';
const VAPID_PRIV=(process.env.VAPID_PRIVATE||'').trim().replace(/^["']+|["']+$/g,'');
const APP='https://asyiphone1-glitch.github.io/Teach-me/';
const NM={aviv:'אביב',roni:'רוני',hili:'הילי',ziv:'זיו'};
const SUBJ={math:'חשבון',torah:'תורה',oral:'תושב״ע',lit:'ספרות',eng:'אנגלית',heb:'עברית',hist:'היסטוריה',geo:'גיאוגרפיה',sci:'מדעים',dict:'אנגלית',navi:'נביא',bio:'ביולוגיה'};
if(!VAPID_PRIV){ console.log('אין VAPID_PRIVATE'); process.exit(0); }
webpush.setVapidDetails(APP,VAPID_PUB,VAPID_PRIV);

const BASE='https://firestore.googleapis.com/v1/projects/'+PROJECT+'/databases/(default)/documents/';
let TOKEN=null;
async function signInSA(sa){
  const now=Math.floor(Date.now()/1000);
  const b=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
  const head=b({alg:'RS256',typ:'JWT'}), body=b({iss:sa.client_email,scope:'https://www.googleapis.com/auth/datastore',aud:'https://oauth2.googleapis.com/token',iat:now,exp:now+3600});
  const sig=crypto.createSign('RSA-SHA256').update(head+'.'+body).sign(sa.private_key,'base64url');
  const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion='+head+'.'+body+'.'+sig});
  const j=await r.json(); if(!j.access_token) throw new Error('SA signIn failed'); TOKEN=j.access_token;
}
async function signIn(){
  if(process.env.FIREBASE_SA){ try{ await signInSA(JSON.parse(process.env.FIREBASE_SA)); return; }catch(e){ console.log('SA failed:',e.message); } }
  TOKEN=await anonSignIn(API_KEY,PROJECT);
}
const H=()=>({authorization:'Bearer '+TOKEN});
const val=d=>{ try{ return JSON.parse(d.fields.j.stringValue); }catch(e){ return null; } };
async function getDoc(path){ const r=await fetch(BASE+path,{headers:H()}); if(r.status===404) return undefined; const j=await r.json(); return val(j); }
async function putDoc(path,o){
  const r=await fetch(BASE+path,{method:'PATCH',headers:{...H(),'content-type':'application/json'},body:JSON.stringify({fields:{j:{stringValue:JSON.stringify(o)},t:{integerValue:String(Date.now())}}})});
  if(!r.ok) throw new Error('write '+path+' '+r.status);
}
async function listCol(path){
  const out=[]; let page='';
  do{ const r=await fetch(BASE+path+'?pageSize=300'+(page?'&pageToken='+page:''),{headers:H()}); const j=await r.json();
    (j.documents||[]).forEach(d=>out.push(val(d))); page=j.nextPageToken||''; }while(page);
  return out.filter(Boolean);
}
function builtin(){
  const out=[]; let src='';
  /* 24.12.2026: החומר עבר מ-index.html לקובץ לכל ילדה */
  for(const p of ['aviv','roni','hili','ziv']) try{ src+=fs.readFileSync(new URL('../mat/'+p+'.js',import.meta.url),'utf8')+'\n'; }catch(e){}
  const pre='window.TM_UP_BUILTIN=(window.TM_UP_BUILTIN||[]).concat(';
  for(const line of src.split('\n')){
    const i=line.indexOf(pre); if(i<0) continue;
    let s=line.slice(i+pre.length).trim(); s=s.replace(/\);\s*$/,'');
    try{ JSON.parse(s).forEach(x=>out.push(x)); }catch(e){ console.log('builtin parse failed'); }
  }
  return out;
}
// 🧮 3.12.2026 (ישיבת צוות, עומר): גם בחינות שנכתבות בקוד (EXAMS.<ילדה>.push — למשל חשבון של אביב) שולחות התראה.
// נבחנות רק שורות עם added מ-3 הימים האחרונים, כדי לא לשלוח על בחינות ישנות.
function codeExams(){
  const out=[]; let src='';
  try{ src=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'); }catch(e){ return out; }
  const re=/EXAMS\.(aviv|roni|hili|ziv)\.push\(\{id:'([^']+)',subj:'([^']+)'[^\n]*?title:'([^']*)'[^\n]*?added:'(\d{4}-\d{2}-\d{2})'/g;
  let m; while((m=re.exec(src))){
    const line=src.slice(m.index,src.indexOf('\n',m.index));
    if(/archived:true|hide:true/.test(line)) continue;
    const at=Date.parse(m[5]+'T08:00:00+02:00');
    out.push({id:'code-'+m[2],pid:m[1],subj:m[3],st:'ready',at,mat:{title:m[4],topics:[1]}});
  }
  return out;
}
const hourIL=()=>+new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jerusalem',hour:'2-digit',hour12:false}).format(new Date());

/* 🕯️ שקט בשבת (ישיבת צוות 5.12.2026, אושר): בשבת לא שולחים כלום. מה שמחכה יישלח בריצה הראשונה אחרי צאת שבת. */
if(isShabbat()){ console.log('🕯️ שבת — מחכים לצאת שבת'); process.exit(0); }
await signIn();
// 💝 חנות ההורים (24.11.2026, אושר): ילדה קנתה פרס → התראה לטלפון של ההורים (לא בין 21:00 ל-07:00). זוכר ב-meta/shopSent.
try{
  const reqs=(await listCol('shop')).filter(r=>r.kind==='req'&&r.st==='wait'&&NM[r.pid]);
  const ps=await getDoc('meta/shopSent'), ss=(ps&&ps.sent)||{};
  const nw=reqs.filter(r=>!ss[r.id]), h0=hourIL();
  if(nw.length&&h0>=7&&h0<21){
    const par=(await listCol('push')).filter(s=>s.sub&&s.sub.endpoint&&s.who==='parent');
    for(const r of nw){
      ss[r.id]=1;
      for(const s of par){
        try{ await webpush.sendNotification(s.sub,JSON.stringify({title:'💝 '+NM[r.pid]+' קנתה בחנות ההורים',body:((r.e||'')+' '+(r.n||'')).trim()+' · '+r.c+' 💎 — לאשר באפליקציה',url:APP,tag:'tm-shop-'+r.id})); }
        catch(e){ console.log('shop send error',e.statusCode||e.message); }
      }
    }
    await putDoc('meta/shopSent',{sent:ss});
    console.log('shop requests notified',nw.length);
  }
}catch(e){ console.log('shop check failed',e.message); }
// 🙋 "לא הבנתי" (ישיבת צוות 5.12.2026, אושר — פרופ׳ אריאל): ילדה לחצה אחרי טעות → התראה לטלפון של ההורים
// עם השאלה ומה שהיא ענתה (לא בין 21:00 ל-07:00). זוכר ב-meta/helpSent.
try{
  const hs=(await listCol('help')).filter(r=>r.kind==='help'&&r.st==='wait'&&NM[r.pid]&&r.id);
  const ph=await getDoc('meta/helpSent'), hsent=(ph&&ph.sent)||{};
  const nw=hs.filter(r=>!hsent[r.id]&&Date.now()-(+r.at||0)<3*864e5), h0=hourIL();
  if(nw.length&&h0>=7&&h0<21){
    const par=(await listCol('push')).filter(s=>s.sub&&s.sub.endpoint&&s.who==='parent');
    const cut=(t,n)=>{ t=String(t||'').replace(/\s+/g,' ').trim(); return t.length>n?t.slice(0,n-1)+'…':t; };
    for(const r of nw){
      hsent[r.id]=1;
      const body=cut(r.x,90)+(r.a?' · ענתה: '+cut(r.a,30):'')+(r.c?' · נכון: '+cut(r.c,30):'');
      for(const s of par){
        try{ await webpush.sendNotification(s.sub,JSON.stringify({title:'🙋 '+NM[r.pid]+' לא הבינה שאלה',body,url:APP,tag:'tm-help-'+r.id})); }
        catch(e){ console.log('help send error',e.statusCode||e.message); }
      }
    }
    await putDoc('meta/helpSent',{sent:hsent});
    console.log('help requests notified',nw.length);
  }
}catch(e){ console.log('help check failed',e.message); }
// 🎁 פרסי חוויה (אושר 13.12.2026, נבנה 14.12 — tm-prize.js): prize/<ילדה>_<שבוע>.
// • עוד לא בחרה: התראה לילדה בכל זמן בחירה (שישי 11:00/13:00/15:00, מוצ״ש 18:30) — פעם אחת לכל זמן.
// • 2 שעות אחרי הזמן האחרון ועדיין לא בחרה: התראה אחת להורים.
// • בחרה פרס: התראה אחת להורים, עד 48 שעות מהבחירה (אושר 26.12.2026). אם כבר לחצה "לממש" — רק ההתראה הבאה.
// • לחצה "לממש": התראה אחת להורים. זוכר ב-meta/prizeSent. לא בין 21:00 ל-07:00.
try{
  const pz=(await listCol('prize')).filter(d=>d.kind==='pz'&&d.id&&NM[d.pid]);
  const pp=await getDoc('meta/prizeSent'), psent=(pp&&pp.sent)||{}, h0=hourIL(), now=Date.now();
  if(pz.length&&h0>=7&&h0<21){
    const all=(await listCol('push')).filter(s=>s.sub&&s.sub.endpoint);
    const par=all.filter(s=>s.who==='parent');
    const send=async(list,o)=>{ for(const s of list){ try{ await webpush.sendNotification(s.sub,JSON.stringify(Object.assign({url:APP},o))); }catch(e){ console.log('prize send error',e.statusCode||e.message); } } };
    let n=0;
    for(const d of pz){
      const S=Array.isArray(d.slots)?d.slots:[];
      if(d.st==='wait'){
        let i=-1; S.forEach((t,k)=>{ if(now>=t) i=k; });
        const k=d.id+'#'+i;
        if(i>=0&&!psent[k]&&now-S[i]<6*36e5){ psent[k]=1; n++;
          await send(all.filter(s=>s.who===d.pid),{title:'🎁 '+NM[d.pid]+', מגיע לך פרס!',body:d.grp==='fam'?(d.turn?'השבוע התור שלך! בחרי פרס לכל המשפחה 👨‍👩‍👧‍👧':'מקום ראשון! בחרי פרס לכל המשפחה 🏆'):'עברת את היעד! בחרי את הפרס שלך 🎟️',tag:'tm-pz-'+d.id}); }
        const last=S[S.length-1];
        if(last&&now>=last+2*36e5&&!psent[d.id+'#late']){ psent[d.id+'#late']=1; n++;
          await send(par,{title:'🎁 '+NM[d.pid]+' עוד לא בחרה פרס',body:'השובר מחכה לה ב"אוצרות"',tag:'tm-pzl-'+d.id}); }
      }else if(d.st==='ask'&&!psent[d.id+'#ask']){ psent[d.id+'#ask']=1; n++;
        await send(par,{title:'🎟️ '+NM[d.pid]+' רוצה לממש פרס',body:((d.ch&&(d.ch.e+' '+d.ch.n))||'')+' — אחרי שמימשתם: ✅ באפליקציה',tag:'tm-pza-'+d.id}); }
      else if(d.st==='chosen'&&d.ch&&!psent[d.id+'#ch']&&now-(+d.atC||0)<48*36e5){ psent[d.id+'#ch']=1; n++;
        await send(par,{title:'🎁 '+NM[d.pid]+' בחרה פרס',body:d.ch.e+' '+d.ch.n,tag:'tm-pzc-'+d.id}); }
    }
    if(n){ await putDoc('meta/prizeSent',{sent:psent}); console.log('prize notified',n); }
  }
}catch(e){ console.log('prize check failed',e.message); }
const recs=new Map();
for(const r of [...await listCol('uploads'),...builtin(),...codeExams()]){
  if(!r||!r.id||!NM[r.pid]||r.st!=='ready'||r.hide) continue;
  if(!r.mat||!(r.mat.topics||[]).length) continue;
  if(!recs.has(r.id)) recs.set(r.id,r);
}
const prev=await getDoc('meta/newsSent');
const sent=(prev&&prev.sent)||{};
if(prev===undefined){
  recs.forEach((r,id)=>sent[id]=1); await putDoc('meta/newsSent',{sent});
  console.log('first run — remembered',recs.size,'no messages'); process.exit(0);
}
const fresh=[...recs.values()].filter(r=>!sent[r.id]);
console.log('materials',recs.size,'new',fresh.length);
if(!fresh.length) process.exit(0);
const h=hourIL(); if(h<7||h>=21){ console.log('quiet hours',h,'— waiting'); process.exit(0); }

const subs=(await listCol('push')).filter(s=>s.sub&&s.sub.endpoint&&NM[s.who]);
let n=0;
for(const r of fresh){
  sent[r.id]=1;
  if(r.at&&Date.now()-r.at>3*864e5) continue;
  const sn=(r.newExam&&r.newExam.sn)||SUBJ[r.subj]||'';
  const title='📚 '+NM[r.pid]+', יש לך חומר חדש!';
  const body=(sn?'ב'+sn+': ':'')+((r.newExam&&r.newExam.title)||(r.mat&&r.mat.title)||'חומר לבחינה')+'. בואי נתחיל 💪';
  for(const s of subs.filter(s=>s.who===r.pid)){
    try{ await webpush.sendNotification(s.sub,JSON.stringify({title,body,url:APP,tag:'tm-news-'+r.id})); n++; }
    catch(e){ console.log('send error',e.statusCode||e.message); }
  }
}
await putDoc('meta/newsSent',{sent});
console.log('sent',n);
