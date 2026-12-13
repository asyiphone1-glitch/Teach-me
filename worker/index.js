/* teach-me — 🧠 המוח של המורה: Claude (13.12.2026, אושר ע״י ההורה: "תבנה עכשיו")
   שרת ביניים קטן ב-Cloudflare Workers (מסלול חינמי). למה צריך אותו: המאגר ציבורי,
   ולכן המפתח של Anthropic לא יכול לשבת בקוד של האפליקציה. הוא שמור כאן כסוד (ANTHROPIC_API_KEY).
   - מקבל רק בקשות מהכתובות של teach-me (ORIGINS).
   - POST /chat  {sys, msgs:[{role:'user'|'assistant',text}], stream?, max?} → תשובה בזרם (SSE של Anthropic) או JSON.
   - POST /stt?region=… (גוף: WAV, כותרת X-Azure-Key) → זיהוי דיבור בעברית של Azure.
   - GET  /ping  → {ok, key}  (בדיקה מאזור ההורים: השרת חי? יש מפתח?)
   - החומר של הבחינה (sys) נשמר במטמון של Claude (cache_control) — מהיר וזול יותר מהתשובה השנייה.
   הגנה על הכסף: התקרה החודשית שמגדירים ב-Anthropic Console. */
const ORIGINS = [
  'https://asyiphone1-glitch.github.io',
  'https://teach-me-cd228.web.app',
  'https://teach-me-cd228.firebaseapp.com',
];
const MODEL_DEFAULT = 'claude-haiku-5-5';

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Azure-Key',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}
function json(obj, status, origin) {
  return new Response(JSON.stringify(obj), { status: status || 200, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, cors(origin)) });
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const extra = String(env.EXTRA_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
    const okOrigin = ORIGINS.concat(extra).indexOf(origin) >= 0;
    const url = new URL(req.url);

    if (req.method === 'OPTIONS') return new Response(null, { status: okOrigin ? 204 : 403, headers: okOrigin ? cors(origin) : {} });
    /* 14.12: בדיקה פתוחה מכל מקום (גם מהדפדפן) — מראה אם השרת חי, אם יש מפתח, ואם הכתובת של האפליקציה ברשימה */
    if (url.pathname.endsWith('/ping')) return json({ ok: true, key: !!env.ANTHROPIC_API_KEY, model: env.MODEL || MODEL_DEFAULT, originOk: okOrigin, origin: origin }, 200, origin || '*');
    if (!okOrigin) return json({ error: 'origin', origin: origin }, 403, origin || '*');
    /* האוזניים: מעבירים את ההקלטה לזיהוי הדיבור של Azure (המפתח של ההורים מגיע מהאפליקציה, כמו בקול של הילה).
       עובר דרך כאן כדי שלא תהיה בעיית הרשאות (CORS) בדפדפן. */
    if (req.method === 'POST' && url.pathname.endsWith('/stt')) {
      const region = String(url.searchParams.get('region') || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      const key = req.headers.get('X-Azure-Key') || '';
      if (!region || !key) return json({ error: 'no azure' }, 400, origin);
      const audio = await req.arrayBuffer();
      if (audio.byteLength > 2500000) return json({ error: 'too big' }, 413, origin);
      const a = await fetch('https://' + region + '.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=he-IL&format=simple', {
        method: 'POST',
        headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'audio/wav; codecs=audio/pcm; samplerate=16000', 'Accept': 'application/json' },
        body: audio,
      });
      return new Response(a.body, { status: a.status, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, cors(origin)) });
    }
    if (req.method !== 'POST' || !url.pathname.endsWith('/chat')) return json({ error: 'not found' }, 404, origin);
    if (!env.ANTHROPIC_API_KEY) return json({ error: 'no key' }, 500, origin);

    const raw = await req.text();
    if (raw.length > 250000) return json({ error: 'too big' }, 413, origin);
    let b;
    try { b = JSON.parse(raw); } catch (e) { return json({ error: 'bad json' }, 400, origin); }

    const sys = String(b.sys || '').slice(0, 120000);
    let msgs = (Array.isArray(b.msgs) ? b.msgs : []).slice(-60)
      .map(m => ({ role: m && m.role === 'assistant' ? 'assistant' : 'user', content: String(m && m.text || '').slice(0, 20000) }))
      .filter(m => m.content);
    /* Claude דורש: מתחילים ב-user, ותורות לסירוגין — מאחדים תורות צמודות של אותו צד */
    const fixed = [];
    for (const m of msgs) {
      if (!fixed.length && m.role !== 'user') continue;
      const last = fixed[fixed.length - 1];
      if (last && last.role === m.role) last.content += '\n' + m.content; else fixed.push(m);
    }
    if (!fixed.length || fixed[fixed.length - 1].role !== 'user') return json({ error: 'bad msgs' }, 400, origin);

    const stream = b.stream !== false;
    const body = {
      model: env.MODEL || MODEL_DEFAULT,
      max_tokens: Math.max(50, Math.min(600, +b.max || 400)),
      temperature: 0.7,
      system: sys ? [{ type: 'text', text: sys, cache_control: { type: 'ephemeral' } }] : undefined,
      messages: fixed,
      stream,
    };
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify(body),
    });
    if (!r.ok) {
      const t = (await r.text()).slice(0, 400);
      return json({ error: 'anthropic ' + r.status, detail: t }, 502, origin);
    }
    const h = Object.assign({ 'Content-Type': stream ? 'text/event-stream; charset=utf-8' : 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, cors(origin));
    return new Response(r.body, { status: 200, headers: h });
  },
};
