const ALPHABET = [
  "A","B","C","Ç","D","E","F","G","Ğ","H","I","İ","J","K","L","M",
  "N","O","Ö","P","R","S","Ş","T","U","Ü","V","Y","Z"
];

const WORD_BANK = [
  "KALEM","DEFTER","ORMAN","BULUT","DENİZ","YILDIZ","KÖPRÜ","GÜNEŞ",
  "ÇİÇEK","KITAP","BAHÇE","RÜZGAR","DALGA","KARTOPU","MERAK","ZAMAN"
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function shiftText(text, shift) {
  return [...text].map((ch) => {
    const idx = ALPHABET.indexOf(ch);
    if (idx === -1) return ch;
    const next = (idx + shift + ALPHABET.length * 10) % ALPHABET.length;
    return ALPHABET[next];
  }).join("");
}

function multisetKey(str) {
  return [...str].sort().join("");
}

export function genCipherWord(level) {
  const shift = level <= 2 ? 1 : level <= 4 ? 2 : 3;
  const word = pick(WORD_BANK);
  const cipher = shiftText(word, shift);
  return {
    id: `cipher-${level}-${cipher}-${shift}`,
    category: "sozel",
    type: "Şifreli Sözcük",
    level,
    prompt: `Her harf alfabede ${shift} adım ileri kaydırılarak şifrelendi. Şifreli sözcüğü çöz: ${cipher}`,
    hint: `Alfabede ${shift} adım geri git.`,
    kind: "text",
    verify: (val) => val.trim().toLocaleUpperCase("tr-TR") === word,
    solutionText: `${word} (kaydırma: -${shift})`
  };
}

export function genAnagram(level) {
  const word = pick(WORD_BANK.filter((w) => w.length >= (level >= 4 ? 6 : 5)));
  const chars = [...word];
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  const scrambled = chars.join("");
  const targetKey = multisetKey(word);
  return {
    id: `anagram-${level}-${scrambled}`,
    category: "sozel",
    type: "Anagram",
    level,
    prompt: `"${scrambled}" harflerinin tamamını birer kez kullanarak anlamlı bir Türkçe sözcük yaz.`,
    hint: `${word.length} harfli bir sözcük.`,
    kind: "text",
    verify: (val) => {
      const clean = val.trim().toLocaleUpperCase("tr-TR");
      return clean.length === word.length && multisetKey(clean) === targetKey && clean !== scrambled;
    },
    solutionText: word
  };
}

export function genDeletedLetters(level) {
  const word = pick(WORD_BANK.filter((w) => w.length >= 6));
  const dropCount = level <= 2 ? 1 : 2;
  const indices = [...Array(word.length).keys()];
  const dropped = [];
  for (let k = 0; k < dropCount; k++) {
    const pos = randInt(0, indices.length - 1);
    const idx = indices.splice(pos, 1)[0];
    dropped.push(word[idx]);
  }
  const remainingSorted = [...word]
    .filter((_, i) => !indices.includes(i))
    .sort((a, b) => a.localeCompare(b, "tr-TR"))
    .join("");
  const droppedKey = multisetKey(dropped.join(""));
  return {
    id: `deleted-${level}-${remainingSorted}-${dropCount}`,
    category: "sozel",
    type: "Silinen Harfler",
    level,
    prompt: `Bir sözcükten ${dropCount} harf silinip kalanlar alfabetik sıralandı: ${remainingSorted}. Silinen harf(ler)i yaz (örn: E veya EK).`,
    hint: `Sözcük toplam ${word.length} harfli.`,
    kind: "text",
    verify: (val) => {
      const clean = val.trim().toLocaleUpperCase("tr-TR").replace(/[^A-ZÇĞİÖŞÜ]/g, "");
      return multisetKey(clean) === droppedKey;
    },
    solutionText: `${dropped.sort((a, b) => a.localeCompare(b, "tr-TR")).join(", ")} (örnek sözcük: ${word})`
  };
}

export function genPyramid(level) {
  const rows = level <= 2 ? 3 : 4;
  const base = Array.from({ length: rows }, () => randInt(1, 6));
  const pyr = [base];
  for (let r = 1; r < rows; r++) {
    const prev = pyr[r - 1];
    const curr = [];
    for (let c = 0; c < prev.length - 1; c++) {
      curr.push(prev[c] + prev[c + 1]);
    }
    pyr.push(curr);
  }
  const top = pyr[rows - 1][0];
  const pyramidRows = [...pyr].reverse();
  const maskSet = new Set();
  const maskCount = level <= 2 ? 2 : 3;
  while (maskSet.size < maskCount) {
    const r = randInt(0, rows - 1);
    const c = randInt(0, pyramidRows[r].length - 1);
    if (r === 0 && c === 0) continue;
    maskSet.add(`${r}:${c}`);
  }
  return {
    id: `pyramid-${level}-${top}-${[...maskSet].join("-")}`,
    category: "sayisal",
    type: "Piramit",
    level,
    prompt: "Her kutudaki sayı, altındaki iki komşu kutunun toplamına eşittir. Eksik kutuları doldur.",
    hint: "En alttaki satırdan başlayarak toplama kuralını kontrol et.",
    kind: "pyramid",
    rows: pyramidRows.map((row, r) =>
      row.map((val, c) => ({ val, hidden: maskSet.has(`${r}:${c}`) }))
    ),
    verify: (answers) =>
      pyramidRows.every((row, r) =>
        row.every((val, c) => !maskSet.has(`${r}:${c}`) || Number(answers[`${r}:${c}`]) === val)
      ),
    solutionText: `Tepe değeri ${top} olacak şekilde tüm satırlar alt toplamlarla sağlanır.`
  };
}

export function genNumberPuzzle(level) {
  const a = randInt(2, 9);
  const b = randInt(2, 6);
  const c = randInt(1, 9);
  const multFirst = level >= 3;
  const target = multFirst ? a * b + c : a + b;
  return {
    id: `num-${level}-${a}-${b}-${c}-${multFirst}`,
    category: "sayisal",
    type: "Sayı Bilmecesi",
    level,
    prompt: multFirst
      ? `İşlem önceliğini koruyarak ? değerini bul: ${a} × ${b} + ? = ${target + c}`
      : `Eşitliği sağlayan ? değerini bul: ${a} + ? = ${target + c}`,
    hint: "Çarpma/bölme toplama/çıkarmadan önce yapılır.",
    kind: "number",
    verify: (val) => Number(val) === c,
    solutionText: String(c)
  };
}

export function genInequality(level) {
  const n = level <= 2 ? 3 : 4;
  const base = Array.from({ length: n }, (_, i) => i + 1);
  const grid = Array.from({ length: n }, (_, r) =>
    base.map((_, c) => base[(r + c) % n])
  );
  const hOps = Array.from({ length: n }, (_, r) =>
    Array.from({ length: n - 1 }, (_, c) => (grid[r][c] < grid[r][c + 1] ? "<" : ">"))
  );
  const fixed = new Set();
  for (let i = 0; i < n; i++) fixed.add(`${i}:${i}`);
  return {
    id: `ineq-${level}-${n}-${hOps.flat().join("")}`,
    category: "sayisal",
    type: "Eşitsizlik",
    level,
    prompt: `1–${n} sayılarını her satır ve sütunda birer kez olacak ve < / > işaretlerini sağlayacak biçimde yerleştir.`,
    hint: "Sabitlenen çapraz hücrelerden yola çıkarak satır/sütun eksiklerini tamamla.",
    kind: "inequality",
    n,
    grid,
    hOps,
    fixed,
    verify: (answers) => {
      const board = Array.from({ length: n }, (_, r) =>
        Array.from({ length: n }, (_, c) =>
          fixed.has(`${r}:${c}`) ? grid[r][c] : Number(answers[`${r}:${c}`])
        )
      );
      for (let r = 0; r < n; r++) {
        const seen = new Set(board[r]);
        if (seen.size !== n || [...seen].some((v) => !(v >= 1 && v <= n))) return false;
        for (let c = 0; c < n - 1; c++) {
          if (hOps[r][c] === "<" && !(board[r][c] < board[r][c + 1])) return false;
          if (hOps[r][c] === ">" && !(board[r][c] > board[r][c + 1])) return false;
        }
      }
      for (let c = 0; c < n; c++) {
        const seen = new Set(board.map((row) => row[c]));
        if (seen.size !== n) return false;
      }
      return true;
    },
    solutionText: grid.map((r) => r.join(" ")).join(" / ")
  };
}

export function genTruthLiar(level) {
  const scenarios = [
    {
      statements: [
        "Ali: Ben yalancıyım.",
        "Bora: Ali doğru söylüyor."
      ],
      options: ["Ali: Yalancı, Bora: Yalancı", "Ali: Doğrucu, Bora: Yalancı", "Ali: Yalancı, Bora: Doğrucu"],
      answer: "Ali: Yalancı, Bora: Yalancı",
      explanation: "Yalancı 'yalancıyım' diyemez; bu yüzden Ali yalancıdır ve Bora'nın iddiası da yalandır."
    },
    {
      statements: [
        "Can: Derya yalancıdır.",
        "Derya: İkimiz farklı gruptayız."
      ],
      options: ["Can: Doğrucu, Derya: Yalancı", "Can: Yalancı, Derya: Doğrucu", "İkisi de Doğrucu"],
      answer: "Can: Doğrucu, Derya: Yalancı",
      explanation: "Can doğruysa Derya yalancıdır; Derya yalancıysa 'farklı gruptayız' ifadesi de yalanlanır ve tutarlılık sağlanır."
    },
    {
      statements: [
        "Ece: Aramızda tam 1 doğrucu var.",
        "Fuat: Ece belirsiz değil, yalancıdır.",
        "Gaye: Fuat doğru söylüyor."
      ],
      options: ["Ece: Doğrucu, Fuat: Yalancı, Gaye: Yalancı", "Ece: Yalancı, Fuat: Doğrucu, Gaye: Doğrucu", "Ece: Belirsiz, Fuat: Doğrucu, Gaye: Yalancı"],
      answer: "Ece: Doğrucu, Fuat: Yalancı, Gaye: Yalancı",
      explanation: "Ece doğruysa tam 1 doğrucu vardır; Fuat ve Gaye yalancı olur."
    }
  ];
  const s = level <= 2 ? scenarios[0] : level <= 4 ? scenarios[1] : scenarios[2];
  return {
    id: `tl-${level}-${s.statements.length}`,
    category: "mantik",
    type: "Doğru-Yalan",
    level,
    prompt: `${s.statements.join(" | ")} — Tutarlı rol dağılımını seç.`,
    hint: "Çelişki doğuran varsayımı ele.",
    kind: "choice",
    options: s.options,
    verify: (val) => val === s.answer,
    solutionText: `${s.answer} (${s.explanation})`
  };
}

export function genLights(level) {
  const size = level <= 3 ? 3 : 4;
  const target = Array.from({ length: size * size }, () => true);
  const state = [...target];
  const moves = level <= 2 ? 2 : 3;
  const toggle = (arr, idx) => {
    const r = Math.floor(idx / size);
    const c = idx % size;
    [[r, c], [r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(([nr, nc]) => {
      if (nr >= 0 && nr < size && nc >= 0 && nc < size) {
        const i = nr * size + nc;
        arr[i] = !arr[i];
      }
    });
  };
  for (let m = 0; m < moves; m++) toggle(state, randInt(0, size * size - 1));
  return {
    id: `lights-${level}-${size}-${state.map((x) => (x ? 1 : 0)).join("")}`,
    category: "mantik",
    type: "Lambalar",
    level,
    prompt: `Bir lambaya bastığında kendisi ve yatay/dikey komşuları durum değiştirir. Tüm lambaları yak (sarı yap).`,
    hint: "Köşe ve kenar dokunuşları komşu sayısını sınırlar.",
    kind: "lights",
    size,
    initialState: state,
    toggle,
    verify: (arr) => arr.every(Boolean),
    solutionText: "Tüm hücreler sarı (yanık) olmalıdır."
  };
}

export function genNumberGuess(level) {
  const digits = level <= 2 ? 3 : 4;
  const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const secret = [];
  while (secret.length < digits) {
    const idx = randInt(0, pool.length - 1);
    secret.push(pool.splice(idx, 1)[0]);
  }
  const secretStr = secret.join("");
  const sampleGuess = [...secretStr].reverse().join("");
  let plus = 0;
  let minus = 0;
  for (let i = 0; i < digits; i++) {
    if (sampleGuess[i] === secretStr[i]) plus++;
    else if (secretStr.includes(sampleGuess[i])) minus++;
  }
  return {
    id: `guess-${level}-${secretStr}`,
    category: "mantik",
    type: "Sayı Tahmini (+/-)",
    level,
    prompt: `${digits} farklı rakamdan oluşan gizli sayıyı bul. İpucu: "${sampleGuess}" tahmini için ${plus}+ / ${minus}- (toplam rakam kümesi aynıdır).`,
    hint: "Rakamları yer değiştirerek doğru konumu yakala.",
    kind: "text",
    verify: (val) => val.trim() === secretStr,
    solutionText: secretStr
  };
}

export const POOLS = {
  sozel: [genCipherWord, genAnagram, genDeletedLetters],
  sayisal: [genPyramid, genNumberPuzzle, genInequality],
  mantik: [genTruthLiar, genLights, genNumberGuess]
};

export function generateQuestion(category, level, seenIds) {
  const cats = category === "karisik" ? ["sozel", "sayisal", "mantik"] : [category];
  for (let attempt = 0; attempt < 40; attempt++) {
    const cat = cats[attempt % cats.length];
    const pool = POOLS[cat];
    const fn = pool[randInt(0, pool.length - 1)];
    const q = fn(level);
    if (!seenIds.has(q.id)) return q;
  }
  return genNumberPuzzle(level);
}
