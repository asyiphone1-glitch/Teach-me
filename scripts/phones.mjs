// teach-me — 📱 ניקוי רשימת הטלפונים (25.12.2026, ביקש ההורה: "לא נכנס מעל חודש — להוריד ולחסום").
// הכניסה האחרונה נלקחת מ-Firebase Auth (lastRefreshAt/lastLoginAt), אז זה עובד גם ל-yaya ובלי שינוי בטלפונים.
// 1. כותב seen לכל רישום ב-dev/ (מוצג ברשימת הטלפונים).  2. מעל 30 יום בלי כניסה = נמחק מ-dev/.
// אחרי שהכללים (firestore.rules) מפורסמים, מכשיר שנמחק וחוזר רואה "מחכה לאישור".
// לא נוגעים בשרתים, ותמיד נשאר לפחות מכשיר הורים מאושר אחד. ה-log ציבורי: רק מספרים.
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';

const PROJECT = 'teach-me-cd228', DAY = 864e5, MAX = 30;

/* L = [{id, who, kind, ok, at, seen}] → מי יורד מהרשימה */
export function stale(L, now) {
  const last = d => Math.max(d.at || 0, d.okAt || 0, d.seen || 0);
  const server = d => d.who === 'server' || /^שרת/.test(d.kind || '');
  let out = L.filter(d => !server(d) && last(d) > 0 && now - last(d) > MAX * DAY);
  const par = L.filter(d => d.who === 'parent' && d.ok === true);
  if (par.length && par.every(d => out.includes(d))) {
    const keep = par.slice().sort((a, b) => last(b) - last(a))[0];
    out = out.filter(d => d !== keep);
  }
  return out;
}

async function token(sa) {
  const now = Math.floor(Date.now() / 1000), b = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const h = b({ alg: 'RS256', typ: 'JWT' }) + '.' + b({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/cloud-platform', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 });
  const sig = crypto.createSign('RSA-SHA256').update(h).sign(sa.private_key, 'base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: 'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=' + h + '.' + sig });
  const j = await r.json(); if (!j.access_token) throw new Error('SA signIn failed'); return j.access_token;
}

async function main() {
  if (!process.env.FIREBASE_SA) { console.log('phones: no FIREBASE_SA'); return; }
  const H = { authorization: 'Bearer ' + await token(JSON.parse(process.env.FIREBASE_SA)), 'content-type': 'application/json' };
  const ROOT = 'https://firestore.googleapis.com/v1/projects/' + PROJECT + '/databases/(default)/documents/dev';
  const L = []; let page = '';
  do {
    const r = await fetch(ROOT + '?pageSize=300' + (page ? '&pageToken=' + encodeURIComponent(page) : ''), { headers: H });
    if (!r.ok) throw new Error('list ' + r.status);
    const j = await r.json();
    for (const d of j.documents || []) {
      const f = d.fields || {}, n = k => +((f[k] && (f[k].integerValue || f[k].doubleValue)) || 0), s = k => (f[k] && f[k].stringValue) || '';
      L.push({ id: d.name.split('/').pop(), upd: d.updateTime, who: s('who'), kind: s('kind'), ok: !!(f.ok && f.ok.booleanValue), at: n('at'), okAt: n('okAt'), seen: n('seen') });
    }
    page = j.nextPageToken || '';
  } while (page);

  const U = {}, noRef = new Set(); let refs = 0;
  for (let i = 0; i < L.length; i += 100) {
    const r = await fetch('https://identitytoolkit.googleapis.com/v1/projects/' + PROJECT + '/accounts:lookup', { method: 'POST', headers: H, body: JSON.stringify({ localId: L.slice(i, i + 100).map(d => d.id) }) });
    if (!r.ok) throw new Error('auth lookup ' + r.status);          // בלי נתוני כניסה — לא מוחקים כלום
    for (const u of (await r.json()).users || []) { if (u.lastRefreshAt) refs++; else noRef.add(u.localId); U[u.localId] = Math.max(+u.lastLoginAt || 0, Date.parse(u.lastRefreshAt || '') || 0, +u.createdAt || 0); }
  }
  if (L.length && !refs) throw new Error('no lastRefreshAt');     // בלי זה רואים רק את יום הרישום, ואסור למחוק לפיו

  let wrote = 0, del = 0, bad = 0;
  for (const d of L) {
    const t = U[d.id] || 0;
    if (t > d.seen + 36e5) {
      const r = await fetch(ROOT + '/' + d.id + '?updateMask.fieldPaths=seen&currentDocument.exists=true', { method: 'PATCH', headers: H, body: JSON.stringify({ fields: { seen: { integerValue: String(t) } } }) });
      if (r.ok) { wrote++; d.upd = (await r.json()).updateTime; } else bad++;
      d.seen = t;
    }
  }
  for (const d of stale(L, Date.now())) {
    if (noRef.has(d.id)) continue;
    const r = await fetch(ROOT + '/' + d.id + '?currentDocument.updateTime=' + encodeURIComponent(d.upd), { method: 'DELETE', headers: H });
    if (r.ok) del++; else bad++;
  }
  console.log('phones: total', L.length, '· known', Object.keys(U).length, '· seen updated', wrote, '· removed', del, '· errors', bad);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch(e => { console.log('phones failed:', e.message); process.exitCode = 1; });
