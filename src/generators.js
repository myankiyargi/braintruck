const ALPHABET = ["A","B","C","Ç","D","E","F","G","Ğ","H","I","İ","J","K","L","M","N","O","Ö","P","R","S","Ş","T","U","Ü","V","Y","Z"];
const WORD_BANK = "KALEM DEFTER ORMAN BULUT DENİZ YILDIZ KÖPRÜ GÜNEŞ ÇİÇEK KİTAP BAHÇE RÜZGAR DALGA KARTOPU MERAK ZAMAN EMLAK KELAM MASA KAPI PENCERE OKUL SINIF ÖĞRETMEN ARKADAŞ YAPRAK TOPRAK NEHİR VAPUR KÖRFEZ SOKAK ŞEHİR MEYVE SEBZE PORTAKAL KARPUZ ÇİLEK KİRAZ BALIK SERÇE KARTAL TAVŞAN SİNCAP MERCAN YAĞMUR FIRTINA ŞİMŞEK GEZEGEN SANDAL LİMAN FENER HARİTA PUSULA BİSİKLET UÇURTMA OYUNCAK MÜZİK RESİM HEYKEL ROMAN MASAL ELMA ARMUT ERİK ÜZÜM İNCİR KAYISI ŞEFTALİ KAVUN LİMON AYVA CEVİZ FINDIK BADEM DOMATES BİBER PATLICAN KABAK SOĞAN MARUL HAVUÇ TURP ISPANAK PIRASA FASULYE NOHUT BUĞDAY PİRİNÇ EKMEK PEYNİR ZEYTİN YOĞURT ÇORBA BÖREK SİMİT REÇEL ŞEKER ASLAN KAPLAN ZÜRAFA MAYMUN KOYUN KEÇİ İNEK TAVUK HOROZ ÖRDEK LEYLEK KARGA GÜVERCİN BAYKUŞ PENGUEN YUNUS BALİNA AHTAPOT YENGEÇ KURBAĞA YILAN TİMSAH KİRPİ GEYİK CEYLAN TİLKİ KELEBEK KARINCA ÇEKİRGE TEPE VADİ IRMAK KIYI KAYA ÇAKIL FİDAN ÇINAR MEŞE KAVAK SÖĞÜT ZAMBAK LALE PAPATYA MENEKŞE KARANFİL SÜMBÜL NERGİS BAHAR SONBAHAR MEVSİM GÖKYÜZÜ TOPAÇ DOLU KIRAĞI AYAZ SANDALYE MASAÜSTÜ DOLAP YATAK YASTIK YORGAN PERDE HALI KİLİM AYNA SAAT LAMBA TABAK ÇATAL KAŞIK BIÇAK BARDAK SÜRAHİ TENCERE TAVA ANAHTAR ÇANTA CÜZDAN ŞEMSİYE GÖZLÜK MAKAS SİLGİ CETVEL PERGEL BOYA SÖZLÜK TAHTA TEBEŞİR DOKTOR HEMŞİRE MÜHENDİS MİMAR AVUKAT PİLOT KAPTAN TERZİ BERBER FIRINCI ÇİFTÇİ MARANGOZ RESSAM YAZAR ŞAİR AŞÇI UÇAK TREN GEMİ KAYIK OTOBÜS KAMYON TRAKTÖR ROKET KASABA CADDE MEYDAN PAZAR MARKET MÜZE TİYATRO SİNEMA HASTANE ECZANE BELEDİYE SEVGİ SAYGI DOSTLUK BARIŞ UMUT CESARET SABIR NEŞE HUZUR BİLGİ AKIL HAYAL OYUN BULMACA SATRANÇ FUTBOL YÜZME KOŞU GİTAR KEMAN DAVUL FLÜT ŞARKI DANS".split(" ");
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const normalizeTR = (value) => String(value ?? "").normalize("NFC").trim().toLocaleUpperCase("tr-TR").replace(/\s+/g, " ");
const multisetKey = (str) => [...str].sort((a, b) => a.localeCompare(b, "tr-TR")).join("");
function shiftText(text, shift) {
  return [...text].map((ch) => { const idx = ALPHABET.indexOf(ch); return idx < 0 ? ch : ALPHABET[(idx + shift + ALPHABET.length) % ALPHABET.length]; }).join("");
}

function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=randInt(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}

const HISTORY_KEY="braintruck.words";
let recent=[]; try{recent=JSON.parse(localStorage.getItem(HISTORY_KEY))||[];}catch{}
function pickWord(filter=()=>true){
  const all=WORD_BANK.filter(filter), fresh=all.filter(w=>!recent.includes(w));
  const word=pick(fresh.length?fresh:all);
  recent=[...recent.filter(w=>w!==word),word].slice(-250);
  try{localStorage.setItem(HISTORY_KEY,JSON.stringify(recent));}catch{}
  return word;
}

const TOPICS=[
  ["Meyve","ELMA ARMUT ERİK ÜZÜM İNCİR KAYISI ŞEFTALİ KAVUN LİMON ÇİLEK"],
  ["Sebze","DOMATES BİBER PATLICAN KABAK SOĞAN MARUL HAVUÇ TURP ISPANAK PIRASA"],
  ["Yiyecek","EKMEK PEYNİR ZEYTİN YOĞURT ÇORBA BÖREK SİMİT REÇEL ŞEKER PİRİNÇ"],
  ["Hayvan","ASLAN KAPLAN ZÜRAFA MAYMUN KOYUN TAVUK HOROZ YUNUS KİRPİ TİLKİ"],
  ["Doğa","TEPE VADİ IRMAK KAYA ÇINAR LALE PAPATYA BAHAR GÖKYÜZÜ AYAZ"],
  ["Eşya","SANDALYE DOLAP YATAK YASTIK PERDE AYNA SAAT TABAK ÇATAL KAŞIK"],
  ["Meslek","DOKTOR HEMŞİRE MÜHENDİS MİMAR AVUKAT PİLOT KAPTAN TERZİ BERBER AŞÇI"],
  ["Taşıt","UÇAK TREN GEMİ KAYIK OTOBÜS KAMYON TRAKTÖR ROKET VAPUR BİSİKLET"],
  ["Yer","KASABA CADDE MEYDAN PAZAR MARKET MÜZE SİNEMA HASTANE ECZANE BELEDİYE"]
].map(([name,list])=>[name,list.split(" ")]);
function topicOf(word){const t=TOPICS.find(([,list])=>list.includes(word));return t?` Konu: ${t[0]}.`:"";}

export function genCipherWord(level) {
  const shift=randInt(1,level<=2?2:level<=4?4:5), dir=pick([1,-1]);
  const word=pickWord(w=>w.length<=level+4);
  const way=dir>0?"ileri":"geri";
  const cipher=shiftText(word,shift*dir);
  const prompt=`Anlamlı bir sözcüğün her harfi alfabede ${shift} harf ${way} kaydırıldı: ${cipher}. Sözcüğü bul.`;
  return { id:`cipher-${level}-${word}-${shift*dir}`, category:"sozel", type:"Harf Kaydırma", level, prompt,
    hint:`İlk harf ${word[0]}. Kaydırmayı ters yönde uygula. Alfabe: ${ALPHABET.join(" ")} (sona gelince başa dön).`,
    kind:"text", verify:(v)=>normalizeTR(v)===word, solutionText:`${word} (${shift} harf)` };
}

export function genAnagram(level) {
  const word = pickWord(w => level >= 4 ? w.length >= 6 : w.length <= level + 4);
  const chars = [...word]; let scrambled = word;
  for (let attempt=0; attempt<50 && WORD_BANK.includes(scrambled); attempt++) {
    const shuffled=[...chars];
    for(let i=shuffled.length-1;i>0;i--){const j=randInt(0,i);[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
    scrambled=shuffled.join("");
  }
  if (WORD_BANK.includes(scrambled)) scrambled=chars.slice(1).join("")+chars[0];
  const key=multisetKey(word);
  return { id:`anagram-${level}-${word}-${scrambled}`, category:"sozel", type:"Anagram", level,
    prompt:`"${scrambled}" harflerinin tamamını birer kez kullanarak anlamlı Türkçe sözcüğü yaz.${topicOf(word)}`, hint:`${word.length} harfli bir sözcük.`, kind:"text",
    verify:(v)=>{const clean=normalizeTR(v).replace(/[^A-ZÇĞİÖŞÜ]/g,"");return WORD_BANK.includes(clean) && multisetKey(clean)===key;}, solutionText:word };
}

export function genDeletedLetters(level) {
  const word=pickWord(w=>w.length>=5 && w.length<=level+5); const count=level<=2?1:2;
  const gaps=shuffle([...word].map((_,i)=>i).slice(1)).slice(0,count).sort((a,b)=>a-b);
  const shown=[...word].map((c,i)=>gaps.includes(i)?"_":c).join(" ");
  const fill=(t)=>{let k=0;return [...word].map((c,i)=>gaps.includes(i)?t[k++]:c).join("");};
  return { id:`gap-${level}-${word}-${gaps.join("")}`, category:"sozel", type:"Eksik Harfler", level,
    prompt:`Sözcüğü tamamla: ${shown}${topicOf(word)?" ·"+topicOf(word):""}`, hint:`Eksik harflerden biri: ${word[gaps[0]]}`, kind:"text",
    verify:(v)=>{const t=normalizeTR(v).replace(/[^A-ZÇĞİÖŞÜ]/g,"");const full=t.length===count?fill(t):t;
      return full.length===word.length && WORD_BANK.includes(full) && [...word].every((c,i)=>gaps.includes(i)||full[i]===c);},
    solutionText:`${word} (eksik: ${gaps.map(i=>word[i]).join(", ")})` };
}

export function genPyramid(level) {
  const rows=level<=2?3:4; const base=Array.from({length:rows},()=>randInt(1,6)); const pyr=[base];
  for(let r=1;r<rows;r++){const prev=pyr[r-1];pyr.push(prev.slice(0,-1).map((v,c)=>v+prev[c+1]));}
  const pyramidRows=[...pyr].reverse(); const maskSet=new Set(); const maskCount=level<=2?2:3;
  while(maskSet.size<maskCount){const r=randInt(0,rows-1);const c=randInt(0,pyramidRows[r].length-1);if(r===0&&c===0)continue;maskSet.add(`${r}:${c}`);}
  const signature=pyramidRows.map(row=>row.join(".")).join("_");
  return {id:`pyramid-${level}-${signature}-${[...maskSet].sort().join("-")}`,category:"sayisal",type:"Sayı Piramidi",level,
    prompt:"Her kutudaki sayı, altındaki iki komşu kutunun toplamıdır. Eksik kutuları doldur.",hint:"Alt satırdan başlayarak komşu sayıları topla.",kind:"pyramid",
    rows:pyramidRows.map((row,r)=>row.map((val,c)=>({val,hidden:maskSet.has(`${r}:${c}`)}))),
    verify:(answers)=>{const b=pyramidRows.map((row,r)=>row.map((val,c)=>{if(!maskSet.has(`${r}:${c}`))return val;const t=String(answers[`${r}:${c}`]??"").trim();return t===""?NaN:Number(t);}));
      return b.every((row,r)=>row.every((v,c)=>Number.isInteger(v)&&v>0&&(r===b.length-1||v===b[r+1][c]+b[r+1][c+1])));},
    solutionText:pyramidRows.map(row=>row.join("  ")).join(" / ") };
}

export function genNumberPuzzle(level) {
  const a=randInt(2,4+level*2), b=randInt(2,3+level), x=randInt(2,5+level*4);
  const seq=(step,grow)=>{const l=[x];for(let k=0;k<4;k++)l.push(l[k]+step+grow*k);return l;};
  const make={
    topla:()=>[`${a} + ? = ${a+x}`,x], cikar:()=>[`${x+a} − ? = ${a}`,x],
    dizi:()=>{const l=seq(b,0);return [`Sıradaki sayı: ${l.slice(0,4).join(", ")}, ?`,l[4]];},
    carp:()=>[`${a} × ${b} + ? = ${a*b+x}`,x], bol:()=>[`? ÷ ${b} = ${x}`,x*b],
    artan:()=>{const l=seq(b,1);return [`Sıradaki sayı: ${l.slice(0,4).join(", ")}, ?`,l[4]];},
    iki:()=>[`? × ${a} − ${b} = ${x*a-b}`,x]
  };
  const kind=pick(level<=2?["topla","cikar","dizi"]:["carp","bol","artan","iki"]);
  const [prompt,answer]=make[kind]();
  return {id:`num-${level}-${kind}-${a}-${b}-${x}`,category:"sayisal",type:"Sayı Bilmecesi",level,prompt,
    hint:kind==="dizi"||kind==="artan"?"Ardışık sayılar arasındaki farka bak.":"İşlemi tersinden yap.",kind:"number",verify:(v)=>String(v).trim()!==""&&Number(v)===answer,solutionText:String(answer)};
}

export function genInequality(level) {
  const n=level<=2?3:4; const base=Array.from({length:n},(_,i)=>i+1);
  const sym=shuffle(base), ro=shuffle(base), co=shuffle(base);
  const grid=ro.map(r=>co.map(c=>sym[(r+c)%n]));
  const hOps=Array.from({length:n},(_,r)=>Array.from({length:n-1},(_,c)=>grid[r][c]<grid[r][c+1]?"<":">"));
  const fixed=new Set(); for(let i=0;i<n;i++)fixed.add(`${i}:${i}`);
  // Additional clues keep the generated Latin-square puzzle constrained and solvable.
  for(let r=0;r<n;r++) if(r%2===0) fixed.add(`${r}:${(r+2)%n}`);
  return {id:`ineq-${level}-${n}-${grid.map(r=>r.join("")).join("-")}`,category:"sayisal",type:"Sayı Eşitsizliği",level,
    prompt:`1–${n} sayılarını her satır ve sütunda birer kez kullan. Yatay < ve > işaretlerine uy.`,hint:"Önce sabit sayıları, ardından satır ve sütunlarda eksik kalanları yerleştir.",kind:"inequality",n,grid,hOps,fixed,
    verify:(answers)=>{const board=Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>fixed.has(`${r}:${c}`)?grid[r][c]:Number(answers[`${r}:${c}`])));
      for(let r=0;r<n;r++){if(board[r].some(v=>!Number.isInteger(v)||v<1||v>n)||new Set(board[r]).size!==n)return false;for(let c=0;c<n-1;c++)if(hOps[r][c]==="<"?!(board[r][c]<board[r][c+1]):!(board[r][c]>board[r][c+1]))return false;}
      for(let c=0;c<n;c++)if(new Set(board.map(row=>row[c])).size!==n)return false;return true;},solutionText:grid.map(r=>r.join("  ")).join(" / ")};
}

export function genTruthLiar(level) {
  const n=level<=2?2:level<=4?3:4; const names=["Ali","Bora","Cem","Derya"].slice(0,n);
  const all=Array.from({length:2**n},(_,m)=>names.map((_,i)=>Boolean(m>>i&1)));
  const claim=(i)=>{const j=(i+randInt(1,n-1))%n, k=randInt(0,n), t=names[j];
    return pick([[`${t} doğrucudur.`,r=>r[j]],[`${t} yalancıdır.`,r=>!r[j]],[`${t} ile ben aynı türdeniz.`,r=>r[i]===r[j]],[`${t} ile ben farklı türdeniz.`,r=>r[i]!==r[j]],[`Aramızda tam ${k} doğrucu var.`,r=>r.filter(Boolean).length===k]]);};
  let claims, sols;
  do { claims=names.map((_,i)=>claim(i)); sols=all.filter(r=>claims.every(([,f],i)=>f(r)===r[i])); } while(sols.length!==1);
  const label=(r)=>names.map((x,i)=>`${x}: ${r[i]?"Doğrucu":"Yalancı"}`).join(", ");
  const answer=label(sols[0]);
  const options=shuffle([answer,...shuffle(all.map(label).filter(x=>x!==answer)).slice(0,3)]);
  const text=claims.map(([t],i)=>`${names[i]}: “${t}”`).join(" ");
  return { id:`truth-${level}-${text}`, category:"mantik", type:"Doğru-Yalan", level,
    prompt:`Bir adada herkes ya daima doğru ya da daima yalan söylüyor. ${text} Tutarlı rol dağılımını seç.`,
    hint:`${names[0]} ${sols[0][0]?"doğrucu":"yalancı"}. Diğerlerini buna göre sına.`, kind:"choice", options,
    verify:(v)=>v===answer, solutionText:answer };
}

export function genLights(level) {
  const size=level<=3?3:4; const target=Array.from({length:size*size},()=>true); const state=[...target];
  const toggle=(arr,idx)=>{const r=Math.floor(idx/size),c=idx%size;[[r,c],[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(([nr,nc])=>{if(nr>=0&&nr<size&&nc>=0&&nc<size){const i=nr*size+nc;arr[i]=!arr[i];}});};
  const scrambleMoves=level<=2?2:level<=4?4:6; const moves=[];do{for(const idx of shuffle([...state.keys()]).slice(0,scrambleMoves)){moves.push(idx);toggle(state,idx);}}while(state.every(Boolean)&&!(moves.length=0));
  return {id:`lights-${level}-${size}-${state.map(x=>x?1:0).join("")}`,category:"mantik",type:"Lambalar",level,
    prompt:`Bir lambaya dokunduğunda kendisiyle yatay ve dikey komşuları durum değiştirir. Tüm lambaları yak.`,hint:"Bir hamle beş hücreye kadar etki eder; kenarlarda daha az hücre değişir.",kind:"lights",size,initialState:state,toggle,verify:(arr)=>arr.every(Boolean),solutionText:"Başlangıç tahtasında şu lambalara birer kez dokun: "+moves.map(i=>`${Math.floor(i/size)+1}. satır ${i%size+1}. sütun`).join("; ")};
}

export function genNumberGuess(level) {
  const digits=level<=2?3:4; const pool=[1,2,3,4,5,6,7,8,9]; const secret=[];
  while(secret.length<digits){const idx=randInt(0,pool.length-1);secret.push(pool.splice(idx,1)[0]);}
  const secretStr=secret.join("");
  const evaluate=(guess)=>{const g=String(guess).trim();if(!new RegExp(`^[1-9]{${digits}}$`).test(g)||new Set(g).size!==digits)return {valid:false,plus:0,minus:0};let plus=0,minus=0;for(let i=0;i<digits;i++){if(g[i]===secretStr[i])plus++;else if(secretStr.includes(g[i]))minus++;}return {valid:true,plus,minus,won:plus===digits,marks:[...g].map((c,i)=>c===secretStr[i]?"hit":secretStr.includes(c)?"near":"miss")};};
  return {id:`guess-${level}-${secretStr}`,category:"mantik",type:"Sayı Tahmini (+/-)",level,digits,prompt:`1–9 arasındaki ${digits} farklı rakamdan oluşan gizli sayıyı bul. ${level<=3?"Her rakamın altında: ✓ doğru yerde, ↔ sayıda var ama yeri yanlış, ✗ sayıda yok.":"Uzman kuralı: yalnızca kaç rakamın doğru yerde, kaçının yanlış yerde olduğu söylenir."}`,hint:`${digits} basamaklı, rakamları birbirinden farklı bir sayı gir.`,kind:"guess",evaluate,solutionText:secretStr};
}

export const POOLS={sozel:[genCipherWord,genAnagram,genDeletedLetters],sayisal:[genPyramid,genNumberPuzzle,genInequality],mantik:[genTruthLiar,genLights,genNumberGuess]};
export function generateQuestion(category,level,seenIds=new Set()) {
  const cats=category==="karisik"?["sozel","sayisal","mantik"]:[category];
  for(let attempt=0;attempt<100;attempt++){const cat=cats[randInt(0,cats.length-1)];const q=pick(POOLS[cat]);const candidate=q(level);if(!seenIds.has(candidate.id))return candidate;}
  // Exhaustion fallback remains fresh and does not silently return a duplicate.
  const fallback=genNumberPuzzle(level);return {...fallback,id:`${fallback.id}-${Date.now()}-${Math.random().toString(36).slice(2,7)}`};
}
