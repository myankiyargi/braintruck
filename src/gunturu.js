import { POOLS, seeded, shuffle } from './generators.js';
import { SUPABASE_URL as URL_, SUPABASE_KEY as KEY } from './config.js';

export const LEVELS = [1,2,2,3,3,4];
const STATE = 'braintruck.gunturu';
const ADJ = ['Hızlı','Meraklı','Sakin','Neşeli','Cesur','Dikkatli','Parlak','Sabırlı'];
const ANIMAL = ['Baykuş','Yunus','Sincap','Kartal','Tilki','Penguen','Kirpi','Ceylan'];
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
const randomNick = () => `${ADJ[Math.random() * 8 | 0]} ${ANIMAL[Math.random() * 8 | 0]} ${10 + (Math.random() * 90 | 0)}`;
async function rpc(name, body) {
  const r = await fetch(`${URL_}/rest/v1/rpc/${name}`, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(r.status);
  return r.status === 204 ? null : r.json();
}
export function board() {
  const box = el('div'), list = el('ol', '', 'board');
  const show = async (days) => {
    list.replaceChildren(el('li', 'Yükleniyor…'));
    try {
      const rows = await rpc('leaderboard', { p_days: days });
      list.replaceChildren(...rows.map(r => el('li', `${r.nick} · ${r.total} puan · ${r.correct} doğru · ${clock(Number(r.secs))}`)));
      if (!rows.length) list.replaceChildren(el('li', 'Henüz skor yok. İlk sen ol!'));
    } catch { list.replaceChildren(el('li', 'Tabloya ulaşılamadı. Biraz sonra tekrar dene.')); }
  };
  box.append(el('h3', 'Liderlik tablosu'));
  if (!URL_ || !KEY) { box.append(el('p', 'Liderlik tablosu henüz kurulmadı.')); return box; }
  box.append(button('Bugün', () => show(1), 'tool-button'), button('Son 7 gün', () => show(7), 'tool-button'), list);
  show(1); return box;
}
export function result(st) {
  const box = el('div'), squares = LEVELS.map((_, i) => st.marks[i] ? '🟩' : '⬛').join('');
  box.append(el('p', squares, 'squares'), el('p', `${st.ok}/6 doğru · ${st.points} puan · ${clock(st.secs)}. Yeni tur yarın.`));
  const share = button('Sonucu paylaş', async () => {
    const text = `BrainTruck Günün Turu ${st.day}\n${squares} ${st.points} puan · ${clock(st.secs)}\n${location.origin}${location.pathname}`;
    try { if (navigator.share) return await navigator.share({ text }); await navigator.clipboard.writeText(text); share.textContent = 'Kopyalandı'; } catch {}
  }, 'btn btn-primary game-submit');
  box.append(share);
  const table = el('div');
  if (URL_ && KEY && !st.sent && st.day === today()) {
    let nick = read('braintruck.nick') || randomNick();
    const name = el('p', `Takma adın: ${nick}`), note = el('p');
    const other = button('Başka isim', () => { nick = randomNick(); name.textContent = `Takma adın: ${nick}`; });
    const send = button('Sıralamaya katıl', async () => {
      send.disabled = true;
      let id = read('braintruck.player'); if (!id) { id = crypto.randomUUID(); write('braintruck.player', id); }
      try {
        await rpc('submit_score', { p_day: st.day, p_player: id, p_nick: nick, p_score: st.points, p_correct: st.ok, p_secs: st.secs });
        st.sent = true; saveDay(st); write('braintruck.nick', nick);
        name.remove(); other.remove(); send.remove(); note.remove(); table.replaceChildren(board());
      } catch { send.disabled = false; note.textContent = 'Gönderilemedi, tekrar dene.'; }
    }, 'btn btn-primary game-submit');
    box.append(name, other, send, note);
  }
  table.append(board()); box.append(table);
  return box;
}
