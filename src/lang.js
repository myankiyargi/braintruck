// Dil seçeneği: İngilizcede ekrandaki Türkçe metinler burada çevrilir.
const get = () => { try { return localStorage.getItem('braintruck.lang'); } catch { return null; } };
export const EN = get() === 'en';
export const EN_ALPHABET = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
export const EN_BANK = `TREE BOOK FISH MILK STAR MOON BIRD DOOR ROAD SHIP LAMP RAIN SNOW WIND FIRE FROG LION BEAR KING SONG GAME DESK SHOE CAKE BLUE
APPLE BREAD CHAIR TABLE HOUSE WATER CLOUD RIVER TRAIN PLANE GRAPE LEMON TIGER HORSE MOUSE BEACH CLOCK PLANT STONE SMILE
ORANGE BANANA SCHOOL GARDEN WINDOW PENCIL FLOWER RABBIT MONKEY BRIDGE CASTLE FOREST ISLAND PLANET ROCKET SILVER SUMMER WINTER DOCTOR BOTTLE
BICYCLE KITCHEN LIBRARY RAINBOW DOLPHIN GIRAFFE PENGUIN BLANKET CAPTAIN DIAMOND JOURNEY MORNING PICTURE TEACHER VILLAGE WEATHER
ELEPHANT MOUNTAIN HOSPITAL SANDWICH UMBRELLA NOTEBOOK COMPUTER DINOSAUR KANGAROO PAINTING SHOULDER TREASURE AIRPLANE BIRTHDAY CHAMPION FOOTBALL`.split(/\s+/);

// ~ ile başlayanlar kalıp (regex), diğerleri düz metin.
const RULES = `~(\\d+) Ocak$|January $1
~(\\d+) Şubat$|February $1
~(\\d+) Mart$|March $1
~(\\d+) Nisan$|April $1
~(\\d+) Mayıs$|May $1
~(\\d+) Haziran$|June $1
~(\\d+) Temmuz$|July $1
~(\\d+) Ağustos$|August $1
~(\\d+) Eylül$|September $1
~(\\d+) Ekim$|October $1
~(\\d+) Kasım$|November $1
~(\\d+) Aralık$|December $1
~Anlamlı bir sözcüğün her harfi alfabede (\\d+) harf ileri kaydırıldı: (\\S+)\\. Sözcüğü bul\\.|Each letter of a word was shifted $1 forward in the alphabet: $2. Find the word.
~Anlamlı bir sözcüğün her harfi alfabede (\\d+) harf geri kaydırıldı: (\\S+)\\. Sözcüğü bul\\.|Each letter of a word was shifted $1 back in the alphabet: $2. Find the word.
~İlk harf (\\S)\\.|The first letter is $1.
~"(\\S+)" harflerinin tamamını birer kez kullanarak anlamlı Türkçe sözcüğü yaz\\.|Use all the letters of "$1" once to make an English word.
~(\\d+) harfli bir sözcük\\.|A $1-letter word.
~1–(\\d) sayılarını her satır ve sütunda birer kez kullan\\. Yatay < ve > işaretlerine uy\\.|Use 1–$1 once in every row and column. Obey the < and > signs.
~(Ali|Bora|Cem|Derya) doğrucudur\\.|$1 is a truth-teller.
~(Ali|Bora|Cem|Derya) yalancıdır\\.|$1 is a liar.
~(Ali|Bora|Cem|Derya) ile ben aynı türdeniz\\.|$1 and I are the same kind.
~(Ali|Bora|Cem|Derya) ile ben farklı türdeniz\\.|$1 and I are different kinds.
~Aramızda tam (\\d) doğrucu var\\.|Exactly $1 of us tell the truth.
~(\\S+) (doğrucu|yalancı)\\. Diğerlerini buna göre sına\\.|$1 is a $2. Test the others.
~(\\d+) basamaklı, rakamları birbirinden farklı bir sayı gir\\.|Enter a number with $1 different digits.
~1–9 arasındaki (\\d) farklı rakamdan oluşan gizli sayıyı bul\\.|Find the secret number made of $1 different digits (1–9).
~(\\d+) tahmin hakkın var\\.|You have $1 guesses.
~(\\d+)\\. satır (\\d+)\\. sütun|row $1 column $2
~Toplam (\\d+) bulmaca çöz\\.|Solve $1 puzzles.
~(\\d+) doğru cevabı art arda ver\\.|Get $1 right in a row.
~(\\d+) turu 3/3 bitir\\.|Finish $1 rounds 3/3.
~(\\d+) gün üst üste oyna\\.|Play $1 days in a row.
~(\\d+) sorudan (\\d+) doğru|$2 of $1 correct
~(\\d+) gün üst üste|$1-day streak
~(\\d+)/(\\d+) soru geçti|$1/$2 done
~(\\d) farklı rakam|$1 different digits
Sözcüğü tamamla:|Complete the word:
Eksik harflerden biri:|One missing letter:
Kaydırmayı ters yönde uygula. Alfabe:|Shift the other way. Alphabet:
(sona gelince başa dön).|(wraps around).
Harf Kaydırma|Letter Shift
Eksik Harfler|Missing Letters
Sayı Piramidi|Number Pyramid
Her kutudaki sayı, altındaki iki komşu kutunun toplamıdır. Eksik kutuları doldur.|Each box is the sum of the two boxes below it. Fill the gaps.
İki sayısını bildiğin bir üçlüden başla; üçüncüsünü toplayarak ya da çıkararak bul.|Start with a trio where you know two; add or subtract to find the third.
Sıradaki sayı:|Next number:
Sayı Bilmecesi|Number Riddle
Her adımda aynı sayı ekleniyor.|The same number is added each step.
Farklar birer birer büyüyor.|The differences grow by one.
Her sayı, öncekinin iki katından biraz fazla.|Each number is a bit more than double the last.
Son iki sayıya birlikte bak.|Look at the last two numbers together.
İki kural sırayla uygulanıyor: toplama ve ikiyle çarpma.|Two rules alternate: add, then double.
İşlemi tersinden yap.|Work backwards.
Sayı Eşitsizliği|Inequality Grid
Önce sabit sayıları, ardından satır ve sütunlarda eksik kalanları yerleştir.|Start from the given numbers, then fill rows and columns.
Doğru-Yalan|Truth or Lie
Bir adada herkes ya daima doğru ya da daima yalan söylüyor.|On an island everyone either always tells the truth or always lies.
Tutarlı rol dağılımını seç.|Pick the consistent roles.
Doğrucu|Truth-teller
Yalancı|Liar
doğrucu|truth-teller
yalancı|liar
Lambalar|Lights
Bir lambaya dokunduğunda kendisiyle yatay ve dikey komşuları durum değiştirir. Tüm lambaları yak.|Tapping a lamp flips it and its neighbours. Light them all.
Bir hamle beş hücreye kadar etki eder; kenarlarda daha az hücre değişir.|One move affects up to five cells; fewer at the edges.
Başlangıç tahtasında şu lambalara birer kez dokun:|From the start, tap these once:
Sayı Tahmini|Number Guess
Her rakamın altında: ✓ doğru yerde, ↔ sayıda var ama yeri yanlış, ✗ sayıda yok.|Per digit: ✓ right place, ↔ wrong place, ✗ not in the number.
Yalnızca kaç rakamın doğru, kaçının yanlış yerde olduğu söylenir.|You only learn how many are in the right and wrong places.
Uzman kuralı: yalnızca kaç rakamın doğru yerde, kaçının yanlış yerde olduğu söylenir.|You only learn how many are in the right and wrong places.
Örnek: 1 harf ileri kaydırılmış “LBŞ” için her harfi 1 geri al: KAR.|Example: DBU shifted by 1 is CAT.
Örnek: “TAAS” harfleri SAAT olur.|Example: “TAC” becomes CAT.
Boşluklara gelen harfleri ya da sözcüğün tamamını yaz.|Type the missing letters or the whole word.
Örnek: altta 2 ve 3 varsa üstlerindeki kutu 5 olur.|Example: 2 and 3 make 5 above.
? yerine gelen sayıyı yaz. Dizilerde farklara bak.|Type the missing number. In sequences, check differences.
Kutulara dokunup sayı yaz. 2 < 3 gibi işaretler doğru olmalı.|Tap boxes and type. Signs like 2 < 3 must hold.
Birini doğrucu varsay; çelişki çıkarsa yalancıdır.|Assume one tells the truth; a contradiction means they lie.
Bir lambaya dokun, komşularının da değiştiğini gör.|Tap a lamp and watch its neighbours.
Bir tahmin yaz, gelen işaretlere göre rakamları değiştir.|Guess, then adjust using the feedback.
Nasıl oynanır?|How to play
İlk Adım|First Step
İlk bulmacanı çöz.|Solve your first puzzle.
Isınma Turu|Warm-up
Çözücü|Solver
Seri Yakala|On a Roll
Durdurulamaz|Unstoppable
Efsane Seri|Legendary Streak
Kusursuz tur!|Perfect round!
Kusursuz|Flawless
Sadık|Loyal
~Bronz(?!e)|Bronze
Gümüş|Silver
Altın|Gold
Sözel Ustası|Verbal Master
10 sözel bulmaca çöz.|Solve 10 verbal puzzles.
Sayıların Dili|Number Sense
10 sayısal bulmaca çöz.|Solve 10 numeric puzzles.
Mantık Ustası|Logic Master
10 mantık bulmacası çöz.|Solve 10 logic puzzles.
5. seviyede bir bulmaca çöz.|Solve a level 5 puzzle.
İlk Atışta|First Try
İlk denemede 5 bulmaca çöz.|Solve 5 puzzles first time.
Şimşek|Lightning
Seviye 3+ bir soruyu 30 saniyede çöz.|Solve a level 3+ puzzle in 30 seconds.
Kendi Başına|On Your Own
20 soruyu ipucusuz çöz.|Solve 20 without hints.
Çok Yönlü|All-rounder
9 oyun türünün hepsini çöz.|Solve all 9 game types.
Kelime Avcısı|Word Hunter
Günün Kelimesi’ni en çok 2 tahminde bil.|Guess the daily word within 2 tries (Turkish mode).
Açıldı|Unlocked
Başarı açıldı:|Achievement:
GÜNÜN SEFERİ|DAILY RUN
Günün Seferi tamam|Daily Run complete
Günün Seferi|Daily Run
6 durak · tek hak · herkes aynı yolda|6 stops · one shot · same road for all
Liderlik tablosu henüz kurulmadı.|Leaderboard is not set up yet.
Liderlik tablosu|Leaderboard
Kullanıcı adın|Your username
2-16 harf ya da rakam. Gerçek ad soyad yazma.|2-16 letters or digits. Don’t use your real name.
Bu ad kullanılamaz (2-16 harf ya da rakam).|This name can’t be used.
Kaydedildi|Saved
Yükleniyor…|Loading…
Henüz skor yok. İlk sen ol!|No scores yet. Be the first!
Tabloya ulaşılamadı. Biraz sonra tekrar dene.|Can’t reach the board. Try again later.
Son 7 gün|Last 7 days
Bugün 5 bulmaca çöz.|Solve 5 puzzles today.
Bugün|Today
Yeni sefer yarın.|New run tomorrow.
Sonucu paylaş|Share result
Kopyalandı|Copied
Sıralamaya katıl|Join the ranking
Önce bir kullanıcı adı yaz.|Enter a username first.
Gönderilemedi, tekrar dene.|Could not send, try again.
Sözel, sayısal ve mantıksal bulmacalarla zihnini çalıştır.|Train your mind with word, number and logic puzzles.
Her gün biraz daha iyi düşün.|Think a little better every day.
ZEKA VAKFI OYUNLARINDAN ESİNLENİLDİ|INSPIRED BY ZEKA VAKFI PUZZLES
Zeka Vakfı Oyunlarından Esinlenilmiştir.|Inspired by Zeka Vakfı puzzles.
Hazırlayan:|Made
Günlük gelişim|Daily progress
5 seviye|5 levels
kategori|categories
Oyuna Başla|Start Playing
İlerlemen bu cihazda otomatik saklanır.|Progress is saved on this device.
TOPLAM PUAN|TOTAL SCORE
ÇÖZÜLEN|SOLVED
EN İYİ SERİ|BEST STREAK
BUGÜN NE YAPALIM?|WHAT’S TODAY?
Zihnini çalıştır.|Train your brain.
Günlük hedef tamamlandı. Harika iş!|Daily goal done. Great job!
Günlük hedef|Daily goal
OYUN MODLARI|GAME MODES
Kategori seç|Pick a category
Kelime ve şifreler|Words and ciphers
Sayılar ve örüntüler|Numbers and patterns
Akıl yürütme|Reasoning
Hepsinden biraz|A bit of everything
SÖZEL|VERBAL
SAYISAL|NUMERIC
MANTIK|LOGIC
KARIŞIK|MIXED
Sözel|Verbal
Sayısal|Numeric
Mantık|Logic
Karışık|Mixed
İstatistiklerim|My stats
Başarılar|Achievements
Kategorilere dön|Categories
YOLCULUĞUNU SEÇ|CHOOSE YOUR PATH
Kendine uygun zorluk seviyesini seç.|Choose a difficulty.
SEVİYE|LEVEL
Seviye|Level
Temel kavramlar ve kısa bulmacalar|Basics and short puzzles
Birden fazla adım ve dikkat|A few steps and focus
Örüntü ve çıkarım|Patterns and inference
Çok adımlı analiz|Multi-step analysis
Uzman düzeyinde düşünme|Expert thinking
Başlangıç|Beginner
Kolay|Easy
Orta|Medium
Zor|Hard
Uzman|Expert
Çaylak|Rookie
Meraklı|Curious
Araştırmacı|Explorer
Stratejist|Strategist
Zihin Ustası|Mind Master
Dahi|Genius
XP sonraki seviyeye|XP to next level
Bir sonraki seviyeye|To next level:
Tura devam et:|Resume:
SORU|QUESTION
PUAN|POINTS
Cevabını yaz...|Type your answer...
Sayı gir...|Enter a number...
Tabloyu kontrol et|Check the grid
Piramidi kontrol et|Check the pyramid
Kontrol et|Check
Baştan al|Restart
Hamle:|Moves:
Tahmin et|Guess
İpucu|Hint
Soruyu geç|Skip
Soruyu geçtin.|Skipped.
Çözümü göster|Show solution
Turu bitir|Finish round
Sonraki soru|Next question
Doğru cevap!|Correct!
(hız|(speed
Önce bir cevap gir.|Enter an answer first.
Bu cevap doğru görünmüyor. Bir kez daha düşün ve tekrar dene.|Not quite. Think again.
Eksik veya hatalı kutu var. Her kutunun altındaki iki komşunun toplamı olduğunu kontrol et.|Some boxes are missing or wrong.
Yerleşim henüz doğru değil.|Not right yet.
Her satır ve sütunda|Each row and column needs
sayıları birer kez bulunmalı.|once each.
Bazı lambalar hâlâ sönük. Hamlelerini yeniden değerlendir.|Some lamps are still off.
Yanlış seçim.|Wrong choice.
rakam doğru yerde|in the right place
rakam yanlış yerde|in the wrong place
doğru yerde|right place
yanlış yerde|wrong place
Yeni tahminini yap.|Guess again.
farklı rakamdan oluşan bir tahmin gir. 0 kullanma.|different digits, no zero.
Hakkın bitti.|Out of guesses.
Cevap doğruluğu|Accuracy
Cevap:|Answer:
Tur tamamlandı|Round complete
Yeni tur|New round
Başka seviye seç|Another level
Toplam puan|Total score
Çözülen bulmaca|Puzzles solved
En uzun seri|Longest streak
Kazanılan XP|XP earned
Ana sayfa|Home
GELİŞİMİN|YOUR PROGRESS
İstatistiklerin|Your stats
Kategori performansı|By category
KAZANDIKLARIN|EARNED
Her adım, gelişiminin bir parçası.|Every step counts.
İlerlemeyi sıfırla|Reset progress
Emin misin? Silmek için tekrar dokun|Sure? Tap again to erase
Ses açık|Sound on
Ses kapalı|Sound off
Meydan oku|Challenge a friend
Senin sıran:|Your rank:
Menü|Menu
puan|points
doğru|correct`.split('\n').map((l) => [l.slice(0, l.lastIndexOf('|')), l.slice(l.lastIndexOf('|') + 1)]);
const patterns = RULES.filter(([a]) => a[0] === '~').map(([a, b]) => [new RegExp(a.slice(1), 'g'), b]);
const phrases = RULES.filter(([a]) => a[0] !== '~').sort((x, y) => y[0].length - x[0].length);
export function translate(s) {
  for (const [a, b] of patterns) s = s.replace(a, b);
  for (const [a, b] of phrases) if (s.includes(a)) s = s.replaceAll(a, b);
  return s;
}
function apply(node) {
  if (node.nodeType === 3) { const t = translate(node.data); if (t !== node.data) node.data = t; return; }
  if (node.nodeType !== 1) return;
  if (node.placeholder) { const t = translate(node.placeholder); if (t !== node.placeholder) node.placeholder = t; }
  node.childNodes.forEach(apply);
}
if (typeof document !== 'undefined') {
  const toggle = (host) => {
    if (!host) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'tool-button lang-btn';
    b.textContent = EN ? '🌐 Türkçe' : '🌐 English';
    b.addEventListener('click', () => { try { localStorage.setItem('braintruck.lang', EN ? 'tr' : 'en'); } catch {} location.reload(); });
    host.append(b);
  };
  toggle(document.querySelector('.app-footer'));
  const set = (lang) => { try { localStorage.setItem('braintruck.lang', lang); } catch {} try { sessionStorage.setItem('braintruck.welcome', '1'); } catch {} location.reload(); };
  const welcome = document.getElementById('welcome-card'), app = document.getElementById('game-card');
  const picker = document.createElement('div'); picker.style.cssText = 'display:flex;gap:8px;margin-bottom:14px';
  [['tr', '🇹🇷 Türkçe'], ['en', '🇬🇧 English']].forEach(([lang, label]) => {
    const b = document.createElement('button'), on = (lang === 'en') === EN; b.type = 'button'; b.className = 'btn'; b.textContent = label;
    b.style.flex = '1'; b.setAttribute('aria-pressed', on);
    if (on) b.style.cssText += ';background:#f2b705;border-color:#f2b705;color:#17140a';
    b.addEventListener('click', () => { if (!on) set(lang); });
    picker.append(b);
  });
  document.getElementById('login-btn').before(picker);
  try { if (sessionStorage.getItem('braintruck.welcome')) { sessionStorage.removeItem('braintruck.welcome'); addEventListener('load', () => { app.hidden = true; welcome.hidden = false; }); } } catch {}
  // Üstteki logo karşılama ekranını açar.
  document.getElementById('home-btn').addEventListener('click', () => { app.hidden = true; welcome.hidden = false; scrollTo(0, 0); });
  if (EN) {
    document.documentElement.lang = 'en';
    const css = document.createElement('style'); css.textContent = '.daily-word.mode:has(.tiles){display:none!important}'; document.head.append(css);
    apply(document.body);
    new MutationObserver((list) => list.forEach((m) => { if (m.type === 'childList') m.addedNodes.forEach(apply); else apply(m.target); }))
      .observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['placeholder'] });
  }
}

// "Ana ekrana ekle" düğmesi. Uygulama olarak açıldıysa görünmez.
if (typeof document !== 'undefined' && !matchMedia('(display-mode: standalone)').matches && !navigator.standalone && !document.referrer.startsWith('android-app://')) {
  let prompt = null;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const help = ios
    ? (EN ? 'In Safari, tap Share, then “Add to Home Screen”.' : 'Safari’de Paylaş’a, sonra “Ana Ekrana Ekle”ye dokun.')
    : (EN ? 'Open the browser menu (⋮) and choose “Add to Home screen” or “Install app”.' : 'Tarayıcı menüsünü (⋮) aç, “Ana ekrana ekle” ya da “Uygulamayı yükle”yi seç.');
  const boxes = ['welcome-card', 'dashboard'].map((id) => {
    const host = document.getElementById(id);
    const box = document.createElement('div'), b = document.createElement('button'), note = document.createElement('p');
    box.style.marginTop = '12px'; b.type = 'button'; b.className = 'btn'; b.style.width = '100%';
    b.textContent = EN ? '📲 Add to home screen' : '📲 Ana ekrana ekle';
    note.hidden = true; note.textContent = help; note.style.cssText = 'font-size:13px;margin:8px 0 0';
    b.addEventListener('click', async () => {
      if (!prompt) { note.hidden = false; return; }
      prompt.prompt(); await prompt.userChoice; prompt = null;
    });
    box.append(b, note); host.append(box); return box;
  });
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); prompt = e; });
  addEventListener('appinstalled', () => boxes.forEach((box) => box.remove()));
}
