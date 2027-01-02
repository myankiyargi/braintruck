// Okul modu: okul koduyla açılan tek panel.
import { SUPABASE_URL as URL_, SUPABASE_KEY as KEY } from './config.js';

const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const el = (tag, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const button = (text, fn, cls = 'btn btn-secondary game-submit') => { const b = el('button', text, cls); b.type = 'button'; b.addEventListener('click', fn); return b; };
const input = (hint, max) => { const i = el('input', '', 'answer-input'); i.placeholder = hint; i.maxLength = max; i.style.cssText = 'width:100%;margin-bottom:8px'; return i; };
async function rpc(name, body) {
  const r = await fetch(`${URL_}/rest/v1/rpc/${name}`, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(r.status);
  return r.status === 204 ? null : r.json();
}
const player = () => { let id = read('braintruck.player'); if (!id) { id = crypto.randomUUID(); write('braintruck.player', id); } return id; };
const score = () => { const p = read('braintruck.profile.v2') || {}; return { p_total: p.score || 0, p_solved: p.solved || 0 }; };
async function sync() {
  const s = read('braintruck.school');
  if (s) try { await rpc('school_sync', { p_code: s.code, p_player: player(), ...score() }); } catch {}
}

function render(view) {
  const school = read('braintruck.school'), note = el('p');
  const back = button('← Menü', () => { view.hidden = true; document.getElementById('dashboard').hidden = false; }, 'tool-button');
  if (!school) {
    const code = input('Okul kodu', 20), nick = input('Takma ad (gerçek ad yazma)', 16), room = input('Sınıf (örn. 7-B)', 6);
    const join = button('Okuluma katıl', async () => {
      const body = { p_code: code.value.trim().toUpperCase(), p_player: player(), p_nick: nick.value.trim(), p_class: room.value.trim().toUpperCase(), ...score() };
      if (!/^[A-Za-z0-9ÇĞİÖŞÜçğıöşü ]{2,16}$/.test(body.p_nick) || !/^[0-9A-ZÇĞİÖŞÜ/-]{1,6}$/.test(body.p_class)) { note.textContent = 'Takma adı (2-16 harf ya da rakam) ve sınıfı yaz.'; return; }
      join.disabled = true;
      try {
        const [found] = await rpc('school_join', body);
        if (found) { write('braintruck.school', { code: body.p_code, name: found.name }); return render(view); }
        note.textContent = 'Kod geçersiz ya da süresi dolmuş.';
      } catch { note.textContent = 'Bağlanılamadı, tekrar dene.'; }
      join.disabled = false;
    }, 'btn btn-primary game-submit');
    view.replaceChildren(back, el('h2', 'Okul modu'), el('p', 'Okulunun verdiği kodu gir.'), code, nick, room, join, note);
    return;
  }
  const tabs = el('div', '', 'tabs'), list = el('ol', '', 'board'), summary = el('p');
  const show = async (days, i) => {
    [...tabs.children].forEach((t, j) => t.classList.toggle('on', i === j));
    list.replaceChildren(el('li', 'Yükleniyor…'));
    try {
      await sync();
      const [rows, [stats]] = await Promise.all([rpc('school_board', { p_code: school.code, p_days: days }), rpc('school_stats', { p_code: school.code })]);
      if (!stats) { list.replaceChildren(el('li', 'Okul üyeliğinin süresi dolmuş.')); return; }
      summary.textContent = `${stats.players} oyuncu · ${stats.solved} çözülen soru`;
      list.replaceChildren(...rows.map((r) => el('li', `${r.nick} · ${r.class} · ${r.points} puan`)));
      if (!rows.length) list.replaceChildren(el('li', 'Henüz puan yok. Bir tur oyna!'));
    } catch { list.replaceChildren(el('li', 'Tabloya ulaşılamadı.')); }
  };
  [['Bugün', 1], ['Son 7 gün', 7], ['Toplam', 0]].forEach(([label, days], i) => tabs.append(button(label, () => show(days, i), 'tool-button')));
  view.replaceChildren(back, el('h2', school.name), summary, tabs, list,
    button('Okuldan ayrıl', () => { try { localStorage.removeItem('braintruck.school'); } catch {} render(view); }, 'tool-button'));
  show(1, 0);
}

if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', () => {
  const dash = document.getElementById('dashboard');
  const name = read('braintruck.school')?.name;
  dash.querySelector('.section-heading').before(button(`🏫 ${name || 'Okul kodun var mı?'}`, () => {
    const view = document.getElementById('board-view');
    document.querySelectorAll('.view').forEach((v) => { v.hidden = v !== view; });
    render(view);
  }, 'btn btn-secondary daily-word'));
  sync();
  document.addEventListener('visibilitychange', () => { if (document.hidden) sync(); });
});
