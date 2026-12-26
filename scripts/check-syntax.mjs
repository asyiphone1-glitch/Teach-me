// teach-me — 🛡️ רשת ביטחון, שלב 1: בדיקת תחביר (15.11.2026, אושר בישיבת צוות)
// בודק כל קטע <script> בכל קובץ html, וכל קובץ js. שגיאה אחת = העדכון לא מגיע לבנות.
import fs from 'node:fs';
import vm from 'node:vm';

const HTML = ['index.html', 'dictation.html', 'kefel.html', 'hivur.html', 'verbs.html', 'reading.html', 'import.html'];
const JS = ['sw.js', 'firebase-bridge.js', 't3d.js', 'tm-err.js', 'tm-voice.js', 'tm-tips.js', 'tm-tutor.js', 'tm-play.js', 'tm-book.js', 'tm-errs.js', 'tm-tabs.js', 'tm-side.js', 'tm-0512.js', 'tm-sync.js', 'tm-girls.js', 'tm-prize.js', 'tm-1512.js', 'tm-2212.js', 'tm-2412.js', 'tm-2512.js', 'tm-2512b.js', 'tm-hist.js', 'tm-status.js', 'tm-2612.js', 'tm-math2.js', 'mat/aviv.js', 'mat/roni.js', 'mat/hili.js', 'mat/ziv.js'];
const MJS = ['scripts/remind.mjs'];
let bad = 0, n = 0;

function check(code, where) {
  n++;
  try {
    new vm.Script(code, { filename: where });
  } catch (e) {
    bad++;
    console.error('❌ ' + where + ': ' + e.message);
  }
}

for (const f of HTML) {
  if (!fs.existsSync(f)) continue;
  const s = fs.readFileSync(f, 'utf8');
  const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi;
  let m, k = 0;
  while ((m = re.exec(s))) {
    const attrs = m[1] || '';
    if (/\bsrc\s*=/.test(attrs)) continue;
    if (/type\s*=\s*["']?(application\/(ld\+)?json|text\/template|module)/i.test(attrs)) continue;
    k++;
    const line = s.slice(0, m.index).split('\n').length;
    check(m[2], f + ' (קטע ' + k + ', שורה ' + line + ')');
  }
}
for (const f of JS) if (fs.existsSync(f)) check(fs.readFileSync(f, 'utf8'), f);

// קבצי JSON ו-manifest
for (const f of fs.readdirSync('.').filter(x => /\.(json|webmanifest)$/.test(x))) {
  n++;
  try { JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { bad++; console.error('❌ ' + f + ': ' + e.message); }
}

// קבצים שהאפליקציה צריכה
for (const f of ['index.html', 'sw.js', 'tm-err.js', 'firebase-bridge.js', 'dictation.html', 'kefel.html', 'hivur.html', 'verbs.html', 't3d.js', 'lib/three-r128.min.js', 'reading.html', 'recs.json', 'manifest.webmanifest', 'icon-192.png']) {
  n++;
  if (!fs.existsSync(f)) { bad++; console.error('❌ חסר קובץ: ' + f); }
}

// 🎯 שאלות (21.12.2026, ביקש ההורה): 3+ תשובות שונות, ובלי "נכון / לא נכון" כתשובה בשאלה רגילה
{
  const w = {};
  for (const p of ['aviv', 'roni', 'hili', 'ziv']) for (const l of fs.readFileSync('mat/' + p + '.js', 'utf8').split('\n')) if (l.startsWith('window.TM_UP_BUILTIN=')) vm.runInNewContext(l, { window: w });
  n++; if ((w.TM_UP_BUILTIN || []).length < 10) { bad++; console.error('❌ חומר הלימוד לא נטען מ-mat/'); }
  for (const r of w.TM_UP_BUILTIN || []) r.mat.topics.forEach((t, ti) => (t.q || []).forEach((q, qi) => {
    n++;
    const o = q.o || [], c = String(o[q.a] ?? ''), P = [];
    if (o.length < 3 || !c) P.push('חסרות תשובות');
    if (new Set(o.map(x => String(x).trim())).size !== o.length) P.push('שתי תשובות זהות');
    if (o.some(x => /^(נכון|לא נכון)\s*[✓✗.]*$/.test(x)) && !/סלנג/.test(q.q)) P.push('"נכון/לא נכון" בשאלה רגילה');
    const m = /^מה (?:זה|זו|הם|הן) ([^?"]+)\?$/.exec(q.q); if (m && m[1].trim() === c.trim()) P.push('התשובה היא המילה שבשאלה');
    if (P.length) { bad++; console.error('❌ שאלה ' + r.id + ' ' + ti + '.' + qi + ' "' + q.q + '": ' + P.join(', ')); }
  }));
}

// 🛡️ שומר תשובות (25.12.2026, אושר בישיבת צוות): חומר חדש שבו התשובה הנכונה היא הארוכה ביותר ביותר מ-35% מהשאלות — לא עולה.
// LONG_OLD = בחינות שכבר עברו ונכתבו לפני הכלל. לא מוסיפים לכאן חומר חדש. בחינה ישנה שחוזרת: מתקנים אותה ומוחקים מהרשימה.
{
  const MAX = 0.35, MIN_Q = 10, LONG_OLD = ['aviv-torah1', 'aviv-sci1', 'roni-torah1', 'roni-sci1', 'hili-torah1', 'hili-sci1', 'hili-heb1', 'ziv-torah1'];
  const w = {}, len = x => String(x).replace(/\*\*/g, '').trim().length;
  for (const p of ['aviv', 'roni', 'hili', 'ziv']) for (const l of fs.readFileSync('mat/' + p + '.js', 'utf8').split('\n')) if (l.startsWith('window.TM_UP_BUILTIN=')) vm.runInNewContext(l, { window: w });
  for (const r of w.TM_UP_BUILTIN || []) {
    if (LONG_OLD.includes(r.id)) continue;
    n++;
    const long = [], all = r.mat.topics.flatMap(t => t.q || []).filter(q => q.o && q.o[q.a] != null);
    for (const q of all) if (q.o.every((x, i) => i === q.a || len(x) < len(q.o[q.a]))) long.push(q.q);
    if (all.length >= MIN_Q && long.length / all.length > MAX) {
      bad++;
      console.error('❌ ' + r.id + ': התשובה הנכונה היא הארוכה ביותר ב-' + long.length + ' מתוך ' + all.length + ' שאלות (' + Math.round(100 * long.length / all.length) + '%, מותר עד 35%). להאריך מסיחים או לקצר את הנכונה:');
      long.slice(0, 12).forEach(q => console.error('   · ' + q));
    }
  }
}

// 📜 היסטוריה (25.12.2026): חומר חדש חייב ציר זמן (tl, 6+ שנים שונות) ותשובה מלאה (full) לכל שאלת למה/איך/הסבר, ולפחות 8.
{
  const w = {};
  for (const p of ['aviv', 'roni', 'hili', 'ziv']) for (const l of fs.readFileSync('mat/' + p + '.js', 'utf8').split('\n')) if (l.startsWith('window.TM_UP_BUILTIN=')) vm.runInNewContext(l, { window: w });
  for (const r of w.TM_UP_BUILTIN || []) {
    if (r.subj !== 'hist') continue;
    n++;
    const Q = r.mat.topics.flatMap(t => t.q || []), tl = r.mat.tl || [], err = [];
    if (new Set(tl.filter(o => o && o.e && Number.isFinite(o.n)).map(o => o.n)).size < 6) err.push('חסר ציר זמן: mat.tl עם 6 שנים שונות לפחות');
    const no = Q.filter(q => /^(למה|מדוע|איך|כיצד|הסבירי)/.test(q.q) && !q.full);
    if (no.length) err.push('חסרה תשובה מלאה (full) ב-' + no.length + ' שאלות: ' + no.slice(0, 5).map(q => q.q).join(' · '));
    if (Q.filter(q => q.full).length < Math.min(8, Q.length)) err.push('צריך full ב-8 שאלות לפחות');
    if (err.length) { bad++; console.error('❌ ' + r.id + ' (היסטוריה):\n   · ' + err.join('\n   · ')); }
  }
}

console.log((bad ? '❌' : '✅') + ' תחביר: ' + n + ' בדיקות, ' + bad + ' שגיאות');
for (const f of MJS) if (fs.existsSync(f)) console.log('   (' + f + ' נבדק בנפרד עם node --check)');
process.exit(bad ? 1 : 0);
