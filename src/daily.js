const AL = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
const RAW = `KALEM KİTAP DENİZ GÜNEŞ BULUT ORMAN BAHÇE DALGA MERAK ZAMAN ASLAN KOYUN TAVUK HOROZ ÖRDEK KARGA YUNUS YILAN TİLKİ GEYİK KİRAZ ÇİLEK KAVUN LİMON ARMUT ÜZÜM BADEM BİBER KABAK SOĞAN MARUL HAVUÇ NOHUT EKMEK ÇORBA BÖREK SİMİT REÇEL ŞEKER MEŞE KAVAK SÖĞÜT BAHAR AYRAN AYNA SEPET DOLAP YATAK PERDE KİLİM LAMBA TABAK ÇATAL KAŞIK BIÇAK ÇANTA MAKAS SİLGİ PİLOT TERZİ YAZAR GEMİ KAYIK ROKET CADDE PAZAR KÖPRÜ SOKAK ŞEHİR NEHİR VAPUR LİMAN FENER ROMAN MASAL RESİM MÜZİK OYUN SEVGİ SAYGI BARIŞ SABIR HUZUR BİLGİ HAYAL GİTAR KEMAN DAVUL ŞARKI OKUL SINIF TAHTA DEFTER ADRES AKŞAM SABAH HAFTA KAPAK KAPAN KAZAK KEMER ÇORAP CEKET ETEK ELBİSE BEBEK ÇOCUK DAYI HALA TEYZE AMCA YENGE TORUN GELİN DAMAT MİSAL MİRAS NİŞAN DÜĞÜN SOFRA TEPSİ KAZAN KEPÇE SÜZGEÇ HAMUR MAYA TUZLU KEBAP PİLAV KÖFTE HELVA LOKUM KURU SUCUK PASTA AŞURE MANTI PİDE SALÇA SİRKE BAHÇE KÜREK KAZMA ÇEKİÇ TESTİ ÇİVİ VİDA DEMİR BAKIR ÇELİK ALTIN GÜMÜŞ KÖMÜR TOPUZ MERMİ BETON TUĞLA KİREÇ MOZAİK KUMAŞ İPLİK YUMAK İLMEK DÜĞME ASTAR KADİFE PAMUK KETEN İPEK DERİ TAHIL BUĞDAY ARPA ÇAVDAR MISIR SUSAM KEKİK NANE DEFNE SUMAK KİMYON PEKMEZ TAHİN BAMYA ENGİN ENGEL ERZAK HURMA AYVA MERSİN ZEYTİN CEVİZ İNCİR VİŞNE KİVİ HAVLU SABUN TARAK FIRÇA KOLYE YÜZÜK KÜPE TOKA ŞAPKA BERE ATKI ÇİZME TERLİK KİLİT KAPI DUVAR TAVAN ZEMİN SALON ODUN SOBA OCAK BACA ÇATI SAÇAK KUYU HAVUZ ÇEŞME MEYDAN KULE SARAY KONAK ÇADIR AHIR AĞIL TARLA ÇAYIR YAYLA KAYA ÇAKIL TOPRAK YAĞIŞ AYAZ BUZUL SELVİ ÇINAR KAYIN LADİN ÇİÇEK YAPRAK FİDAN TOHUM FİLİZ GONCA DİKEN SAZAN PALET HAMSİ KÖPEK KEDİ EŞEK KATIR MANDA BUZAĞI KUZU OĞLAK TOKLU KARTAL ATMACA ŞAHİN DOĞAN SERÇE BÜLBÜL KUĞU HİNDİ KUMRU MARTI BALIK YENGE AKREP BÖCEK SİNEK KURT SAMUR PARS VAŞAK ZEBRA DEVE LAMA KALIP ÇİZGİ NOKTA KÜREK DAİRE ÜÇGEN KÖŞE KENAR SAYI RAKAM HARF HECE CÜMLE METİN ŞİİR DESTAN FIKRA DERGİ HABER MEKTUP ZARF POSTA KARGO BİLET DURAK HAMAL YOLCU SEFER TATİL GEZİ KAMP PLAJ KUMSAL ADALET HUKUK KANUN SAVCI ÇIRAK USTA KALFA KASAP MANAV BAKKAL AKTÖR ŞOFÖR BEKÇİ ASKER ÇOBAN AVCI HEKİM EBE HASTA İLAÇ MERHEM SARGI ÇİZİM NAKIŞ OYMA HEYKEL SAHNE PERİ DEVİR ÇAĞRI YANKI IŞIK GÖLGE ALEV ATEŞ DUMAN BUHAR KIVAM KOKU SESLİ TINI RİTİM EZGİ NOTA KAVAL ZURNA`;
export const WORDS = [...new Set(RAW.split(/\s+/))].filter(w => w.length === 5 && [...w].every(c => AL.includes(c)));
let seed = 1907; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let i = WORDS.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [WORDS[i], WORDS[j]] = [WORDS[j], WORDS[i]]; }

export function score(guess, answer) {
  const res = Array(5).fill('miss'), left = [...answer];
  for (let i = 0; i < 5; i++) if (guess[i] === answer[i]) { res[i] = 'hit'; left[i] = null; }
  for (let i = 0; i < 5; i++) { const k = left.indexOf(guess[i]); if (res[i] !== 'hit' && k >= 0) { res[i] = 'near'; left[k] = null; } }
  return res;
}

export function initDaily(showView) {
  const $ = id => document.getElementById(id);
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const dayNo = () => { const d = new Date(); return (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 11, 29)) / 864e5 + 1; };
  const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (text) e.textContent = text; return e; };
  let no, answer, rows = [], cur = '';
  const view = $('daily-view');
  const done = () => rows.at(-1) === answer || rows.length === 6;

  function open() {
    no = dayNo(); answer = WORDS[(((no - 1) % WORDS.length) + WORDS.length) % WORDS.length];
    const saved = read('braintruck.daily', {}); rows = saved.no === no ? saved.rows : []; cur = '';
    showView('daily-view'); paint('');
  }
  function paint(message) {
    const back = el('button', 'back-link', '← Menü'); back.addEventListener('click', () => showView('dashboard'));
    view.replaceChildren(back, el('h2', '', `Günün Kelimesi #${no}`), el('p', 'view-subtitle', '5 harf, 6 hak. Zor mod: açılan ipuçlarını sonraki tahminde kullanmalısın.'));
    const board = el('div', 'wboard'), keys = {};
    for (let r = 0; r < 6; r++) {
      const word = rows[r] ?? (r === rows.length ? cur : ''), marks = rows[r] ? score(rows[r], answer) : [];
      for (let i = 0; i < 5; i++) {
        board.append(el('span', `wcell ${marks[i] || ''}`, word[i]));
        if (marks[i] && keys[word[i]] !== 'hit') keys[word[i]] = marks[i] === 'miss' ? keys[word[i]] || 'miss' : marks[i];
      }
    }
    const note = el('p', 'wnote', message); note.setAttribute('aria-live', 'polite');
    view.append(board, note);
    if (done()) return finish();
    for (const line of ['ERTYUIOPĞÜ', 'ASDFGHJKLŞİ', '⏎ZCVBNMÖÇ⌫']) {
      const row = el('div', 'wrow');
      for (const k of line) { const b = el('button', `wkey ${keys[k] || ''}`, k); b.type = 'button'; b.addEventListener('click', () => press(k)); row.append(b); }
      view.append(row);
    }
  }
  function broken(guess) {
    for (const old of rows) {
      const m = score(old, answer);
      for (let i = 0; i < 5; i++) {
        if (m[i] === 'hit' && guess[i] !== old[i]) return `${i + 1}. harf ${old[i]} olmalı.`;
        if (m[i] === 'near' && !guess.includes(old[i])) return `${old[i]} harfini kullanmalısın.`;
      }
    }
  }
  function press(k) {
    if (done()) return;
    let message = '';
    if (k === '⌫') cur = cur.slice(0, -1);
    else if (k === '⏎') {
      if (cur.length < 5) message = '5 harf yaz.';
      else if (!/[AEIİOÖUÜ]/.test(cur) || /[AEIİOÖUÜ]{3}|[^AEIİOÖUÜ]{4}|(.)\1\1/.test(cur)) message = 'Anlamlı bir sözcük yaz.';
      else if (!(message = broken(cur) || '')) {
        rows.push(cur); cur = ''; write('braintruck.daily', { no, rows });
        if (done()) {
          const s = read('braintruck.dstats', { played: 0, won: 0, streak: 0, last: 0 }), won = rows.at(-1) === answer;
          s.played++; if (won) { s.won++; s.streak = s.last === no - 1 ? s.streak + 1 : 1; s.last = no; } else s.streak = 0;
          write('braintruck.dstats', s);
          if (won && rows.length <= 2) write('braintruck.wordbest', 1);
        }
      }
    } else if (cur.length < 5) cur += k;
    paint(message);
  }
  function shareText() {
    const icons = { hit: '🟩', near: '🟨', miss: '⬛' };
    return `BrainTruck Günün Kelimesi #${no} ${rows.at(-1) === answer ? rows.length : 'X'}/6 (zor mod)\n` +
      rows.map(r => score(r, answer).map(m => icons[m]).join('')).join('\n') + `\n${location.origin}${location.pathname}`;
  }
  function finish() {
    const s = read('braintruck.dstats', { played: 0, won: 0, streak: 0 });
    view.append(el('h3', '', rows.at(-1) === answer ? 'Bildin!' : `Cevap: ${answer}`),
      el('p', '', `Oynanan ${s.played} · Başarı %${s.played ? Math.round(s.won / s.played * 100) : 0} · Seri ${s.streak}. Yeni kelime yarın.`));
    const b = el('button', 'btn btn-primary game-submit', 'Sonucu paylaş');
    b.addEventListener('click', async () => {
      const text = shareText();
      try { if (navigator.share) return await navigator.share({ text }); await navigator.clipboard.writeText(text); b.textContent = 'Kopyalandı'; }
      catch (e) { if (e.name === 'AbortError') return; const box = el('textarea', 'wshare'); box.value = text; b.after(box); box.select(); }
    });
    view.append(b);
  }
  const card = el('button', 'daily-word mode'); card.innerHTML = '<b>Günün Kelimesi</b><span class="tiles" aria-hidden="true"><i>?</i><i>?</i><i>?</i><i>?</i><i>?</i></span><small>Gizli kelime 5 harf · 6 hakkın var</small>'; card.addEventListener('click', open); $('dashboard').prepend(card);
  $('home-btn').setAttribute('title', 'Ana sayfa');
  document.addEventListener('keydown', e => {
    if (view.hidden || $('game-card').hidden || e.ctrlKey || e.metaKey) return;
    const k = e.key === 'Enter' ? '⏎' : e.key === 'Backspace' ? '⌫' : e.key.toLocaleUpperCase('tr-TR');
    if (k === '⏎' || k === '⌫' || (k.length === 1 && AL.includes(k))) { e.preventDefault(); press(k); }
  });
}
