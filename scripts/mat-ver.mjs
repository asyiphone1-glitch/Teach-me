// teach-me — מעדכן את ה-v של mat/<ילדה>.js בתוך index.html (24.12.2026). מריצים אחרי כל שינוי בחומר.
// --check = רק בודק (רשת הביטחון). בלי זה הטלפונים ימשיכו עם החומר הישן מהזיכרון.
import fs from 'node:fs';
import crypto from 'node:crypto';
let s = fs.readFileSync('index.html', 'utf8'), bad = 0;
for (const p of ['aviv', 'roni', 'hili', 'ziv']) {
  const h = crypto.createHash('sha256').update(fs.readFileSync('mat/' + p + '.js')).digest('hex').slice(0, 10);
  const re = new RegExp('mat/' + p + '\\.js\\?v=([0-9a-f]+)');
  const m = re.exec(s);
  if (!m) { bad++; console.error('❌ index.html לא טוען את mat/' + p + '.js'); continue; }
  if (m[1] !== h) { if (process.argv.includes('--check')) { bad++; console.error('❌ mat/' + p + '.js השתנה — צריך להריץ node scripts/mat-ver.mjs'); } else s = s.replace(re, 'mat/' + p + '.js?v=' + h); }
}
if (!process.argv.includes('--check')) fs.writeFileSync('index.html', s);
process.exit(bad ? 1 : 0);
