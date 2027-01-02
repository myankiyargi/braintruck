import './okul.js';
import { POOLS, seeded, shuffle } from './generators.js';
import { EN } from './lang.js';
import { SUPABASE_URL as URL_, SUPABASE_KEY as KEY } from './config.js';

export const LEVELS = [1,2,2,3,3,4];
const STATE = 'braintruck.gunturu';
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
export const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
export function load() { const s = read(STATE); return s?.day === today() ? s : { day: today(), i: 0, ok: 0, points: 0, secs: 0, marks: [] }; }
export const saveDay = (s) => write(STATE, s);
export function makeTour(day) {
  const seed = [...day].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  return seeded(seed, () => shuffle(Object.values(POOLS).flat()).slice(0, 6).map((f, i) => f(LEVELS[i])));
}
const el = (tag, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const button = (text, fn, cls = 'btn btn-secondary game-submit') => { const b = el('button', text, cls); b.type = 'button'; b.addEventListener('click', fn); return b; };
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const BAD = /(amk|aq|sik|piç|orospu|yarrak|göt|ibne|fuck|shit)/i;
const validNick = (n) => /^[A-Za-z0-9ÇĞİÖŞÜçğıöşü ]{2,16}$/.test(n) && !BAD.test(n.replaceAll(' ', ''));
export function nameField() {
  const box = el('div'), input = el('input', '', 'answer-input'), note = el('p', '2-16 harf ya da rakam. Gerçek ad soyad yazma.');
  input.placeholder = 'Kullanıcı adın'; input.maxLength = 16; input.value = read('braintruck.nick') || ''; input.style.width = '100%';
  input.addEventListener('input', () => {
    const n = input.value.trim(), ok = validNick(n);
    write('braintruck.nick', ok ? n : ''); note.textContent = ok ? 'Kaydedildi ✓' : 'Bu ad kullanılamaz (2-16 harf ya da rakam).';
  });
  box.append(el('h3', 'Kullanıcı adın'), input, note); return box;
}
async function rpc(name, body) {
  const r = await fetch(`${URL_}/rest/v1/rpc/${name}`, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(r.status);
  return r.status === 204 ? null : r.json();
}
// Ana ekrandaki toplam puanı sunucuya yollar (kullanıcı adı varsa).
export async function syncTotal() {
  const p = read('braintruck.profile.v2'), nick = read('braintruck.nick');
  if (!URL_ || !KEY || !nick || !p?.score) return;
  let id = read('braintruck.player'); if (!id) { id = crypto.randomUUID(); write('braintruck.player', id); }
  try { await rpc('submit_total', { p_player: id, p_nick: nick, p_total: p.score, p_solved: p.solved }); } catch {}
}
syncTotal();
document.addEventListener('visibilitychange', () => { if (document.hidden) syncTotal(); });
function shareBtn(message) {
  const b = button('Meydan oku', async () => {
    const text = `${message()}\n${location.origin}${location.pathname}`;
    try { if (navigator.share) return await navigator.share({ text }); await navigator.clipboard.writeText(text); b.textContent = 'Kopyalandı'; } catch {}
  }, 'btn btn-primary game-submit');
  return b;
}
export function challenge(tour, level) {
  return shareBtn(() => EN ? `🚛🧠 I scored ${tour.points} points on BrainTruck level ${level} (${tour.ok}/3). Can you beat me?`
    : `🚛🧠 BrainTruck ${level}. seviyede ${tour.points} puan yaptım (${tour.ok}/3). Beni geçebilir misin?`);
}
export function board() {
  const box = el('div'), list = el('ol', '', 'board'), mine = el('p');
  const show = async (days) => {
    list.replaceChildren(el('li', 'Yükleniyor…')); mine.textContent = '';
    try {
      if (!days) await syncTotal();
      const rows = days ? await rpc('leaderboard', { p_days: days }) : await rpc('leaderboard_total', {});
      list.replaceChildren(...rows.map(r => el('li', days ? `${r.nick} · ${r.total} puan · ${r.correct} doğru · ${clock(Number(r.secs))}` : `${r.nick} · ${r.total} puan`)));
      if (!rows.length) list.replaceChildren(el('li', 'Henüz skor yok. İlk sen ol!'));
      const id = read('braintruck.player');
      if (id) rpc('my_rank', { p_player: id, p_days: days }).then(([me]) => {
        if (!me) return;
        mine.textContent = `Senin sıran: ${me.pos}. · ${me.total} puan`;
        const row = list.children[me.pos - 1]; if (row) row.style.outline = '2px solid #4bd5c5';
      }).catch(() => {});
    } catch { list.replaceChildren(el('li', 'Tabloya ulaşılamadı. Biraz sonra tekrar dene.')); }
  };
  box.append(el('h3', 'Liderlik tablosu'));
  if (!URL_ || !KEY) { box.append(el('p', 'Liderlik tablosu henüz kurulmadı.')); return box; }
  const tabs = el('div', '', 'tabs');
  const pick = (days, i) => { [...tabs.children].forEach((t, j) => t.classList.toggle('on', i === j)); show(days); };
  tabs.append(button('Bugün', () => pick(1, 0), 'tool-button'), button('Son 7 gün', () => pick(7, 1), 'tool-button'), button('Toplam puan', () => pick(0, 2), 'tool-button'));
  box.append(tabs, list, mine);
  pick(1, 0); return box;
}
export function result(st) {
  const box = el('div'), squares = LEVELS.map((_, i) => st.marks[i] ? '🟩' : '⬛').join('');
  box.append(el('p', squares, 'squares'), el('p', `${st.ok}/6 doğru · ${st.points} puan · ${clock(st.secs)}. Yeni sefer yarın.`));
  const share = button('Sonucu paylaş', async () => {
    const text = `BrainTruck ${EN ? 'Daily Run' : 'Günün Seferi'} ${st.day}\n${squares} ${st.points} ${EN ? 'points' : 'puan'} · ${clock(st.secs)}\n${location.origin}${location.pathname}`;
    try { if (navigator.share) return await navigator.share({ text }); await navigator.clipboard.writeText(text); share.textContent = 'Kopyalandı'; } catch {}
  }, 'btn btn-primary game-submit');
  box.append(share);
  const table = el('div');
  if (URL_ && KEY && !st.sent && st.day === today()) {
    const field = nameField(), note = el('p');
    const send = button('Sıralamaya katıl', async () => {
      const nick = read('braintruck.nick');
      if (!nick) { note.textContent = 'Önce bir kullanıcı adı yaz.'; return; }
      send.disabled = true;
      let id = read('braintruck.player'); if (!id) { id = crypto.randomUUID(); write('braintruck.player', id); }
      try {
        await rpc('submit_score', { p_day: st.day, p_player: id, p_nick: nick, p_score: st.points, p_correct: st.ok, p_secs: st.secs });
        st.sent = true; saveDay(st);
        field.remove(); send.remove(); note.remove(); table.replaceChildren(board());
      } catch { send.disabled = false; note.textContent = 'Gönderilemedi, tekrar dene.'; }
    }, 'btn btn-primary game-submit');
    box.append(field, send, note);
  }
  table.append(board()); box.append(table);
  return box;
}
