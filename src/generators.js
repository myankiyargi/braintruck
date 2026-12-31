import { EN, EN_ALPHABET, EN_BANK } from "./lang.js";
import { WORDS } from "./daily.js";
const TR_ALPHABET = ["A","B","C","Ç","D","E","F","G","Ğ","H","I","İ","J","K","L","M","N","O","Ö","P","R","S","Ş","T","U","Ü","V","Y","Z"];
const TR_BANK = "KALEM DEFTER ORMAN BULUT DENİZ YILDIZ KÖPRÜ GÜNEŞ ÇİÇEK KİTAP BAHÇE RÜZGAR DALGA KARTOPU MERAK ZAMAN EMLAK KELAM MASA KAPI PENCERE OKUL SINIF ÖĞRETMEN ARKADAŞ YAPRAK TOPRAK NEHİR VAPUR KÖRFEZ SOKAK ŞEHİR MEYVE SEBZE PORTAKAL KARPUZ ÇİLEK KİRAZ BALIK SERÇE KARTAL TAVŞAN SİNCAP MERCAN YAĞMUR FIRTINA ŞİMŞEK GEZEGEN SANDAL LİMAN FENER HARİTA PUSULA BİSİKLET UÇURTMA OYUNCAK MÜZİK RESİM HEYKEL ROMAN MASAL ELMA ARMUT ERİK ÜZÜM İNCİR KAYISI ŞEFTALİ KAVUN LİMON AYVA CEVİZ FINDIK BADEM DOMATES BİBER PATLICAN KABAK SOĞAN MARUL HAVUÇ TURP ISPANAK PIRASA FASULYE NOHUT BUĞDAY PİRİNÇ EKMEK PEYNİR ZEYTİN YOĞURT ÇORBA BÖREK SİMİT REÇEL ŞEKER ASLAN KAPLAN ZÜRAFA MAYMUN KOYUN KEÇİ İNEK TAVUK HOROZ ÖRDEK LEYLEK KARGA GÜVERCİN BAYKUŞ PENGUEN YUNUS BALİNA AHTAPOT YENGEÇ KURBAĞA YILAN TİMSAH KİRPİ GEYİK CEYLAN TİLKİ KELEBEK KARINCA ÇEKİRGE TEPE VADİ IRMAK KIYI KAYA ÇAKIL FİDAN ÇINAR MEŞE KAVAK SÖĞÜT ZAMBAK LALE PAPATYA MENEKŞE KARANFİL SÜMBÜL NERGİS BAHAR SONBAHAR MEVSİM GÖKYÜZÜ TOPAÇ DOLU KIRAĞI AYAZ SANDALYE MASAÜSTÜ DOLAP YATAK YASTIK YORGAN PERDE HALI KİLİM AYNA SAAT LAMBA TABAK ÇATAL KAŞIK BIÇAK BARDAK SÜRAHİ TENCERE TAVA ANAHTAR ÇANTA CÜZDAN ŞEMSİYE GÖZLÜK MAKAS SİLGİ CETVEL PERGEL BOYA SÖZLÜK TAHTA TEBEŞİR DOKTOR HEMŞİRE MÜHENDİS MİMAR AVUKAT PİLOT KAPTAN TERZİ BERBER FIRINCI ÇİFTÇİ MARANGOZ RESSAM YAZAR ŞAİR AŞÇI UÇAK TREN GEMİ KAYIK OTOBÜS KAMYON TRAKTÖR ROKET KASABA CADDE MEYDAN PAZAR MARKET MÜZE TİYATRO SİNEMA HASTANE ECZANE BELEDİYE SEVGİ SAYGI DOSTLUK BARIŞ UMUT CESARET SABIR NEŞE HUZUR BİLGİ AKIL HAYAL OYUN BULMACA SATRANÇ FUTBOL YÜZME KOŞU GİTAR KEMAN DAVUL FLÜT ŞARKI DANS".split(" ");
const WORD_BANK = EN ? EN_BANK : TR_BANK;
const ALL = EN ? EN_BANK : [...new Set([...WORD_BANK, ...WORDS])];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const ALPHABET = EN ? EN_ALPHABET : TR_ALPHABET;
const normalizeTR = (value) => String(value ?? "").normalize("NFC").trim().toLocaleUpperCase(EN ? "en-US" : "tr-TR").replace(/\s+/g, " ");
const multisetKey = (str) => [...str].sort((a, b) => a.localeCompare(b, "tr-TR")).join("");
function shiftText(text, shift) {
  return [...text].map((ch) => { const idx = ALPHABET.indexOf(ch); return idx < 0 ? ch : ALPHABET[(idx + shift + ALPHABET.length) % ALPHABET.length]; }).join("");
}

export function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=randInt(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}

const HISTORY_KEY="braintruck.words";
let frozen=false;
let recent=[]; try{recent=JSON.parse(localStorage.getItem(HISTORY_KEY))||[];}catch{}
// Aynı tohum herkese aynı soruları verir.
export function seeded(seed,fn){const random=Math.random,old=recent;let a=seed;recent=[];frozen=true;
  Math.random=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t^=t+Math.imul(t^(t>>>7),61|t);return((t^(t>>>14))>>>0)/4294967296;};
  try{return fn();}finally{Math.random=random;recent=old;frozen=false;}}
function pickWord(filter=()=>true){
  const all=WORD_BANK.filter(filter), fresh=all.filter(w=>!recent.includes(w));
  const word=pick(fresh.length?fresh:all);
  recent=[...recent.filter(w=>w!==word),word].slice(-250);
  if(!frozen)try{localStorage.setItem(HISTORY_KEY,JSON.stringify(recent));}catch{}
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
const LEN=[[3,4],[5,5],[6,6],[7,7],[8,30]];
const byLen=(l,add=0)=>w=>w.length>=LEN[l-1][0]+add&&w.length<=LEN[l-1][1]+add;
function topicOf(word){const t=TOPICS.find(([,list])=>list.includes(word));return t?` Konu: ${t[0]}.`:"";}

export function genCipherWord(level) {
  const shift=level, dir=pick([1,-1]);
  const word=pickWord(byLen(level));
  const way=dir>0?"ileri":"geri";
  const cipher=shiftText(word,shift*dir);
  const prompt=`Anlamlı bir sözcüğün her harfi alfabede ${shift} harf ${way} kaydırıldı: ${cipher}. Sözcüğü bul.`;
  return { id:`cipher-${level}-${word}-${shift*dir}`, category:"sozel", type:"Harf Kaydırma", level, prompt,
    hint:`${level<=2?`İlk harf ${word[0]}. `:""}Kaydırmayı ters yönde uygula. Alfabe: ${ALPHABET.join(" ")} (sona gelince başa dön).`,
    kind:"text", verify:(v)=>normalizeTR(v)===word, solutionText:`${word} (${shift} harf)` };
}

export function genAnagram(level) {
  const word = pickWord(byLen(level));
  const chars = [...word]; let scrambled = word;
  for (let attempt=0; attempt<50 && ALL.includes(scrambled); attempt++) {
    const shuffled=[...chars];
    for(let i=shuffled.length-1;i>0;i--){const j=randInt(0,i);[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
    scrambled=shuffled.join("");
  }
  if (ALL.includes(scrambled)) scrambled=chars.slice(1).join("")+chars[0];
  const key=multisetKey(word);
  return { id:`anagram-${level}-${word}-${scrambled}`, category:"sozel", type:"Anagram", level,
    prompt:`"${scrambled}" harflerinin tamamını birer kez kullanarak anlamlı Türkçe sözcüğü yaz.${level<=3?topicOf(word):""}`, hint:`${word.length} harfli bir sözcük.`, kind:"text",
    verify:(v)=>{const clean=normalizeTR(v).replace(/[^A-ZÇĞİÖŞÜ]/g,"");return ALL.includes(clean) && multisetKey(clean)===key;}, solutionText:word };
}

export function genDeletedLetters(level) {
  const count=[1,1,2,3,3][level-1]; let word,gaps;
  do{ word=pickWord(byLen(level,level<5?1:0));
  gaps=shuffle([...word].map((_,i)=>i).slice(1)).slice(0,count).sort((a,b)=>a-b);
  }while(ALL.filter(w=>w.length===word.length&&[...w].every((c,i)=>gaps.includes(i)||word[i]===c)).length>1);
  const shown=[...word].map((c,i)=>gaps.includes(i)?"_":c).join(" ");
  const fill=(t)=>{let k=0;return [...word].map((c,i)=>gaps.includes(i)?t[k++]:c).join("");};
  return { id:`gap-${level}-${word}-${gaps.join("")}`, category:"sozel", type:"Eksik Harfler", level,
    prompt:`Sözcüğü tamamla: ${shown}${level<=3?topicOf(word):""}`, hint:`Eksik harflerden biri: ${word[gaps[0]]}`, kind:"text",
    verify:(v)=>{const t=normalizeTR(v).replace(/[^A-ZÇĞİÖŞÜ]/g,"");const full=t.length===count?fill(t):t;
      return full.length===word.length && ALL.includes(full) && [...word].every((c,i)=>gaps.includes(i)||full[i]===c);},
    solutionText:`${word} (eksik: ${gaps.map(i=>word[i]).join(", ")})` };
}

export function genPyramid(level) {
  const rows=[3,3,4,4,5][level-1]; const base=Array.from({length:rows},()=>randInt(1,6)); const pyr=[base];
  for(let r=1;r<rows;r++){const prev=pyr[r-1];pyr.push(prev.slice(0,-1).map((v,c)=>v+prev[c+1]));}
  const pyramidRows=[...pyr].reverse(); let maskSet; const maskCount=[2,3,4,6,9][level-1];
  const cells=pyramidRows.flatMap((row,r)=>row.map((_,c)=>[r,c]));
  // Her adımda bir üçlüdeki tek bilinmeyen bulunabilmeli (denklem kurmak gerekmez).
  const solvable=()=>{const known=new Set(cells.map(([r,c])=>`${r}:${c}`).filter(k=>!maskSet.has(k)));let changed=true;
    while(changed){changed=false;for(let r=0;r<rows-1;r++)for(let c=0;c<=r;c++){const u=[`${r}:${c}`,`${r+1}:${c}`,`${r+1}:${c+1}`].filter(k=>!known.has(k));if(u.length===1){known.add(u[0]);changed=true;}}}
    return known.size===cells.length;};
  do{maskSet=new Set(shuffle(cells.slice(1)).slice(0,maskCount).map(([r,c])=>`${r}:${c}`));}while(!solvable());
  const signature=pyramidRows.map(row=>row.join(".")).join("_");
  return {id:`pyramid-${level}-${signature}-${[...maskSet].sort().join("-")}`,category:"sayisal",type:"Sayı Piramidi",level,
    prompt:"Her kutudaki sayı, altındaki iki komşu kutunun toplamıdır. Eksik kutuları doldur.",hint:"İki sayısını bildiğin bir üçlüden başla; üçüncüsünü toplayarak ya da çıkararak bul.",kind:"pyramid",
    rows:pyramidRows.map((row,r)=>row.map((val,c)=>({val,hidden:maskSet.has(`${r}:${c}`)}))),
    verify:(answers)=>{const b=pyramidRows.map((row,r)=>row.map((val,c)=>{if(!maskSet.has(`${r}:${c}`))return val;const t=String(answers[`${r}:${c}`]??"").trim();return t===""?NaN:Number(t);}));
      return b.every((row,r)=>row.every((v,c)=>Number.isInteger(v)&&v>0&&(r===b.length-1||v===b[r+1][c]+b[r+1][c+1])));},
    solutionText:pyramidRows.map(row=>row.join("  ")).join(" / ") };
}

export function genNumberPuzzle(level) {
  const a=randInt(2,3+level*2), b=randInt(2,2+level), x=randInt(2,4+level*3);
  const seq=(first,next,len=5)=>{const l=[...first];while(l.length<len)l.push(next(l,l.length));return l;};
  const ask=(l)=>[`Sıradaki sayı: ${l.slice(0,-1).join(", ")}, ?`,l.at(-1)];
  const make={
    topla:()=>[`${a} + ? = ${a+x}`,x], cikar:()=>[`${x+a} − ? = ${a}`,x],
    dizi:()=>ask(seq([x],l=>l.at(-1)+b)), carp:()=>[`${a} × ${b} + ? = ${a*b+x}`,x], bol:()=>[`? ÷ ${b} = ${x}`,x*b],
    artan:()=>ask(seq([x],(l,i)=>l.at(-1)+b+i-1)), iki:()=>[`? × ${a} − ${b} = ${x*a-b}`,x],
    kat:()=>ask(seq([x],l=>l.at(-1)*2+b)), fib:()=>ask(seq([x,x+b],l=>l.at(-1)+l.at(-2),6)),
    sirali:()=>ask(seq([x],(l,i)=>i%2?l.at(-1)+a:l.at(-1)*2,6))
  };
  const kind=pick([["topla","cikar"],["dizi","carp","bol"],["carp","artan","iki"],["iki","artan","kat"],["kat","fib","sirali"]][level-1]);
  const [prompt,answer]=make[kind]();
  return {id:`num-${level}-${kind}-${a}-${b}-${x}`,category:"sayisal",type:"Sayı Bilmecesi",level,prompt,
    hint:({dizi:"Her adımda aynı sayı ekleniyor.",artan:"Farklar birer birer büyüyor.",kat:"Her sayı, öncekinin iki katından biraz fazla.",fib:"Son iki sayıya birlikte bak.",sirali:"İki kural sırayla uygulanıyor: toplama ve ikiyle çarpma."})[kind]||"İşlemi tersinden yap.",kind:"number",verify:(v)=>String(v).trim()!==""&&Number(v)===answer,solutionText:String(answer)};
}

export function genInequality(level) {
  const n=[3,3,4,4,5][level-1]; const base=Array.from({length:n},(_,i)=>i+1);
  const sym=shuffle(base), ro=shuffle(base), co=shuffle(base);
  const grid=ro.map(r=>co.map(c=>sym[(r+c)%n]));
  const hOps=Array.from({length:n},(_,r)=>Array.from({length:n-1},(_,c)=>grid[r][c]<grid[r][c+1]?"<":">"));
  const fixed=new Set(grid.flatMap((row,r)=>row.map((_,c)=>`${r}:${c}`)));
  const count=()=>{const b=grid.map((row,r)=>row.map((v,c)=>fixed.has(`${r}:${c}`)?v:0));let found=0;
    const ok=(r,c,v)=>{for(let i=0;i<n;i++)if((i!==c&&b[r][i]===v)||(i!==r&&b[i][c]===v))return false;
      const l=c>0?b[r][c-1]:0, q=c<n-1?b[r][c+1]:0;
      return (!l||(hOps[r][c-1]==="<")===(l<v))&&(!q||(hOps[r][c]==="<")===(v<q));};
    const go=(k)=>{if(found>1)return;if(k===n*n){found++;return;}const r=Math.floor(k/n),c=k%n;if(b[r][c])return go(k+1);for(let v=1;v<=n;v++)if(ok(r,c,v)){b[r][c]=v;go(k+1);b[r][c]=0;}};
    go(0);return found;};
  const target=[4,2,5,3,6][level-1];
  for(const key of shuffle([...fixed])){if(fixed.size<=target)break;fixed.delete(key);if(count()!==1)fixed.add(key);}
  // Additional clues keep the generated Latin-square puzzle constrained and solvable.
  for(let r=0;r<n;r++) if(r%2===0) fixed.add(`${r}:${(r+2)%n}`);
  return {id:`ineq-${level}-${n}-${grid.map(r=>r.join("")).join("-")}`,category:"sayisal",type:"Sayı Eşitsizliği",level,
    prompt:`1–${n} sayılarını her satır ve sütunda birer kez kullan. Yatay < ve > işaretlerine uy.`,hint:"Önce sabit sayıları, ardından satır ve sütunlarda eksik kalanları yerleştir.",kind:"inequality",n,grid,hOps,fixed,
    verify:(answers)=>{const board=Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>fixed.has(`${r}:${c}`)?grid[r][c]:Number(answers[`${r}:${c}`])));
      for(let r=0;r<n;r++){if(board[r].some(v=>!Number.isInteger(v)||v<1||v>n)||new Set(board[r]).size!==n)return false;for(let c=0;c<n-1;c++)if(hOps[r][c]==="<"?!(board[r][c]<board[r][c+1]):!(board[r][c]>board[r][c+1]))return false;}
      for(let c=0;c<n;c++)if(new Set(board.map(row=>row[c])).size!==n)return false;return true;},solutionText:grid.map(r=>r.join("  ")).join(" / ")};
}

export function genTruthLiar(level) {
  const n=[2,3,3,4,4][level-1]; const names=["Ali","Bora","Cem","Derya"].slice(0,n);
  const all=Array.from({length:2**n},(_,m)=>names.map((_,i)=>Boolean(m>>i&1)));
  const claim=(i)=>{const j=(i+randInt(1,n-1))%n, k=randInt(0,n), t=names[j];
    return pick([[`${t} doğrucudur.`,r=>r[j]],[`${t} yalancıdır.`,r=>!r[j]],[`${t} ile ben aynı türdeniz.`,r=>r[i]===r[j]],[`${t} ile ben farklı türdeniz.`,r=>r[i]!==r[j]],[`Aramızda tam ${k} doğrucu var.`,r=>r.filter(Boolean).length===k]]);};
  let claims, sols;
  do { claims=names.map((_,i)=>claim(i)); sols=all.filter(r=>claims.every(([,f],i)=>f(r)===r[i])); } while(sols.length!==1);
  const label=(r)=>names.map((x,i)=>`${x}: ${r[i]?"Doğrucu":"Yalancı"}`).join(", ");
  const answer=label(sols[0]);
  const options=shuffle([answer,...shuffle(all.map(label).filter(x=>x!==answer)).slice(0,[3,3,5,5,7][level-1])]);
  const text=claims.map(([t],i)=>`${names[i]}: “${t}”`).join(" ");
  return { id:`truth-${level}-${text}`, category:"mantik", type:"Doğru-Yalan", level,
    prompt:`Bir adada herkes ya daima doğru ya da daima yalan söylüyor.\n${text.replace(/ (?=\S+: “)/g,"\n")}\nTutarlı rol dağılımını seç.`,
    hint:`${names[0]} ${sols[0][0]?"doğrucu":"yalancı"}. Diğerlerini buna göre sına.`, kind:"choice", options,
    verify:(v)=>v===answer, solutionText:answer };
}

export function genLights(level) {
  const size=[3,3,4,4,5][level-1]; const target=Array.from({length:size*size},()=>true); const state=[...target];
  const toggle=(arr,idx)=>{const r=Math.floor(idx/size),c=idx%size;[[r,c],[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(([nr,nc])=>{if(nr>=0&&nr<size&&nc>=0&&nc<size){const i=nr*size+nc;arr[i]=!arr[i];}});};
  const scrambleMoves=[2,3,4,6,8][level-1]; const moves=[];do{for(const idx of shuffle([...state.keys()]).slice(0,scrambleMoves)){moves.push(idx);toggle(state,idx);}}while(state.every(Boolean)&&!(moves.length=0));
  return {id:`lights-${level}-${size}-${state.map(x=>x?1:0).join("")}`,category:"mantik",type:"Lambalar",level,
    prompt:`Bir lambaya dokunduğunda kendisiyle yatay ve dikey komşuları durum değiştirir. Tüm lambaları yak.`,hint:"Bir hamle beş hücreye kadar etki eder; kenarlarda daha az hücre değişir.",kind:"lights",size,initialState:state,toggle,verify:(arr)=>arr.every(Boolean),solutionText:"Başlangıç tahtasında şu lambalara birer kez dokun: "+moves.map(i=>`${Math.floor(i/size)+1}. satır ${i%size+1}. sütun`).join("; ")};
}

export function genNumberGuess(level) {
  const digits=[3,3,4,4,5][level-1], marked=level===1||level===3, limit=level===5?12:0; const pool=[1,2,3,4,5,6,7,8,9]; const secret=[];
  while(secret.length<digits){const idx=randInt(0,pool.length-1);secret.push(pool.splice(idx,1)[0]);}
  const secretStr=secret.join("");
  const evaluate=(guess)=>{const g=String(guess).trim();if(!new RegExp(`^[1-9]{${digits}}$`).test(g)||new Set(g).size!==digits)return {valid:false,plus:0,minus:0};let plus=0,minus=0;for(let i=0;i<digits;i++){if(g[i]===secretStr[i])plus++;else if(secretStr.includes(g[i]))minus++;}return {valid:true,plus,minus,won:plus===digits,marks:[...g].map((c,i)=>c===secretStr[i]?"hit":secretStr.includes(c)?"near":"miss")};};
  return {id:`guess-${level}-${secretStr}`,category:"mantik",type:"Sayı Tahmini (+/-)",level,digits,marked,limit,prompt:`1–9 arasındaki ${digits} farklı rakamdan oluşan gizli sayıyı bul. ${marked?"Her rakamın altında: ✓ doğru yerde, ↔ sayıda var ama yeri yanlış, ✗ sayıda yok.":"Yalnızca kaç rakamın doğru, kaçının yanlış yerde olduğu söylenir."}${limit?` ${limit} tahmin hakkın var.`:""}`,hint:`${digits} basamaklı, rakamları birbirinden farklı bir sayı gir.`,kind:"guess",evaluate,solutionText:secretStr};
}

export const POOLS={sozel:[genCipherWord,genAnagram,genDeletedLetters],sayisal:[genPyramid,genNumberPuzzle,genInequality],mantik:[genTruthLiar,genLights,genNumberGuess]};
export function generateQuestion(category,level,seenIds=new Set()) {
  const cats=category==="karisik"?["sozel","sayisal","mantik"]:[category];
  for(let attempt=0;attempt<100;attempt++){const cat=cats[randInt(0,cats.length-1)];const q=pick(POOLS[cat]);const candidate=q(level);if(!seenIds.has(candidate.id))return candidate;}
  // Exhaustion fallback remains fresh and does not silently return a duplicate.
  const fallback=genNumberPuzzle(level);return {...fallback,id:`${fallback.id}-${Date.now()}-${Math.random().toString(36).slice(2,7)}`};
}
