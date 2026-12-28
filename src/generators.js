const ALPHABET = ["A","B","C","Ç","D","E","F","G","Ğ","H","I","İ","J","K","L","M","N","O","Ö","P","R","S","Ş","T","U","Ü","V","Y","Z"];
const WORD_BANK = ["KALEM","DEFTER","ORMAN","BULUT","DENİZ","YILDIZ","KÖPRÜ","GÜNEŞ","ÇİÇEK","KİTAP","BAHÇE","RÜZGAR","DALGA","KARTOPU","MERAK","ZAMAN"];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const normalizeTR = (value) => String(value ?? "").normalize("NFC").trim().toLocaleUpperCase("tr-TR").replace(/\s+/g, " ");
const multisetKey = (str) => [...str].sort((a, b) => a.localeCompare(b, "tr-TR")).join("");
function shiftText(text, shift) {
  return [...text].map((ch) => { const idx = ALPHABET.indexOf(ch); return idx < 0 ? ch : ALPHABET[(idx + shift + ALPHABET.length) % ALPHABET.length]; }).join("");
}

export function genCipherWord(level) {
  const shift = level <= 2 ? 1 : level <= 4 ? 2 : 3;
  const word = pick(WORD_BANK); const cipher = shiftText(word, shift);
  return { id: `cipher-${level}-${word}-${shift}`, category:"sozel", type:"Şifreli Sözcük", level,
    prompt:`Her harf Türk alfabesinde ${shift} adım ileri kaydırılarak şifrelendi. Sözcüğü çöz: ${cipher}`,
    hint:`Türk alfabesinde ${shift} adım geri git.`, kind:"text", verify:(v)=>normalizeTR(v)===word, solutionText:`${word} (kaydırma: -${shift})` };
}

export function genAnagram(level) {
  const word = pick(WORD_BANK.filter(w => w.length >= (level >= 4 ? 6 : 5)));
  const chars = [...word]; let scrambled = word;
  for (let attempt=0; attempt<12 && scrambled===word; attempt++) {
    const shuffled=[...chars];
    for(let i=shuffled.length-1;i>0;i--){const j=randInt(0,i);[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
    scrambled=shuffled.join("");
  }
  if (scrambled===word) scrambled=chars.slice(1).join("")+chars[0];
  const key=multisetKey(word);
  return { id:`anagram-${level}-${word}-${scrambled}`, category:"sozel", type:"Anagram", level,
    prompt:`"${scrambled}" harflerinin tamamını birer kez kullanarak anlamlı Türkçe sözcüğü yaz.`, hint:`${word.length} harfli bir sözcük.`, kind:"text",
    verify:(v)=>{const clean=normalizeTR(v).replace(/[^A-ZÇĞİÖŞÜ]/g,"");return clean.length===word.length && multisetKey(clean)===key;}, solutionText:word };
}

export function genDeletedLetters(level) {
  const word=pick(WORD_BANK.filter(w=>w.length>=6)); const dropCount=level<=2?1:2;
  const indices=[...Array(word.length).keys()]; const dropped=[];
  for(let k=0;k<dropCount;k++){const pos=randInt(0,indices.length-1);const idx=indices.splice(pos,1)[0];dropped.push(word[idx]);}
  const remainingSorted=[...word].filter((_,i)=>!indices.includes(i)).sort((a,b)=>a.localeCompare(b,"tr-TR")).join("");
  const droppedKey=multisetKey(dropped.join(""));
  return { id:`deleted-${level}-${word}-${remainingSorted}-${dropCount}`, category:"sozel", type:"Silinen Harfler", level,
    prompt:`Bir sözcükten ${dropCount} harf silinip kalanlar alfabetik sıralandı: ${remainingSorted}. Silinen harfleri yaz (örn: E veya EK).`,
    hint:`Orijinal sözcük ${word.length} harfli.`, kind:"text",
    verify:(v)=>{const clean=normalizeTR(v).replace(/[^A-ZÇĞİÖŞÜ]/g,"");return clean.length===dropCount && multisetKey(clean)===droppedKey;},
    solutionText:`${dropped.sort((a,b)=>a.localeCompare(b,"tr-TR")).join(", ")} (kaynak sözcük: ${word})` };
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
    verify:(answers)=>pyramidRows.every((row,r)=>row.every((val,c)=>!maskSet.has(`${r}:${c}`)||String(answers[`${r}:${c}`]??"").trim()!==""&&Number(answers[`${r}:${c}`])===val)),
    solutionText:pyramidRows.map(row=>row.join("  ")).join(" / ") };
}

export function genNumberPuzzle(level) {
  const a=randInt(2,9), b=randInt(2,6), c=randInt(1,9); const multFirst=level>=3; const total=multFirst?a*b+c:a+c;
  return {id:`num-${level}-${a}-${b}-${c}-${multFirst}`,category:"sayisal",type:"Sayı Bilmecesi",level,
    prompt:multFirst?`İşlem önceliğine dikkat et: ${a} × ${b} + ? = ${total}`:`Eşitliği sağlayan ? değerini bul: ${a} + ? = ${total}`,
    hint:multFirst?"Önce çarpma işlemini yap, sonra eksik sayıyı bul.":"Toplamdan bilinen sayıyı çıkar.",kind:"number",verify:(v)=>String(v).trim()!==""&&Number(v)===c,solutionText:String(c)};
}

export function genInequality(level) {
  const n=level<=2?3:4; const base=Array.from({length:n},(_,i)=>i+1);
  const grid=Array.from({length:n},(_,r)=>base.map((_,c)=>base[(r+c)%n]));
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
  const scenarios = [
    { statements:["Ali: Aramızda tam bir doğrucu var.","Bora: Ali yalancıdır."],
      options:["Ali: Doğrucu, Bora: Yalancı","Ali: Yalancı, Bora: Doğrucu","İkisi de doğrucu"], answer:0,
      explanation:"Ali doğrucu, Bora yalancıysa grupta tam bir doğrucu vardır. Bora'nın Ali'nin yalancı olduğu iddiası ise yanlıştır. Tersi varsayım kendi içinde çelişir." },
    { statements:["Can: Derya yalancıdır.","Derya: İkimiz aynı gruptayız."],
      options:["Can: Doğrucu, Derya: Yalancı","Can: Yalancı, Derya: Doğrucu","İkisi de yalancı"], answer:0,
      explanation:"Can doğrucu, Derya yalancı olduğunda Derya'nın aynı grupta oldukları iddiası yanlıştır. Diğer olasılıkta Derya'nın sözü kendi rolüyle çelişir." },
    { statements:["Ali: Aramızda tam üç doğrucu var.","Bora: Ali yalancıdır.","Cem: Bora yalancıdır."],
      options:["Ali: Yalancı, Bora: Doğrucu, Cem: Yalancı","Ali: Doğrucu, Bora: Yalancı, Cem: Doğrucu","Üçü de yalancı"], answer:0,
      explanation:"Ali'nin sözü yanlıştır; Bora'nın Ali'nin yalancı olduğu sözü doğrudur; Cem'in Bora'nın yalancı olduğu sözü yanlıştır. Böylece tek tutarlı dağılım oluşur." }
  ];
  const s = level <= 2 ? scenarios[0] : level <= 4 ? scenarios[1] : scenarios[2];
  return { id:`truth-${level}-scenario-${scenarios.indexOf(s)}`, category:"mantik", type:"Doğru-Yalan", level,
    prompt:`Bir adada herkes ya daima doğru ya da daima yalan söylüyor. ${s.statements.join(" ")} Tutarlı rol dağılımını seç.`,
    hint:"Her kişinin sözünü, doğru mu yoksa yalan mı söylediği varsayımıyla ayrı ayrı denetle.", kind:"choice", options:s.options,
    verify:(v)=>v===s.options[s.answer], solutionText:`${s.options[s.answer]}. ${s.explanation}` };
}

export function genLights(level) {
  const size=level<=3?3:4; const target=Array.from({length:size*size},()=>true); const state=[...target];
  const toggle=(arr,idx)=>{const r=Math.floor(idx/size),c=idx%size;[[r,c],[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(([nr,nc])=>{if(nr>=0&&nr<size&&nc>=0&&nc<size){const i=nr*size+nc;arr[i]=!arr[i];}});};
  const scrambleMoves=level<=2?2:level<=4?4:6; const moves=[];for(let m=0;m<scrambleMoves;m++){const idx=randInt(0,size*size-1);moves.push(idx);toggle(state,idx);}
  return {id:`lights-${level}-${size}-${state.map(x=>x?1:0).join("")}`,category:"mantik",type:"Lambalar",level,
    prompt:`Bir lambaya dokunduğunda kendisiyle yatay ve dikey komşuları durum değiştirir. Tüm lambaları yak.`,hint:"Bir hamle beş hücreye kadar etki eder; kenarlarda daha az hücre değişir.",kind:"lights",size,initialState:state,toggle,verify:(arr)=>arr.every(Boolean),solutionText:"Tüm hücreler yanar durumda (sarı) olmalı."};
}

export function genNumberGuess(level) {
  const digits=level<=2?3:4; const pool=[1,2,3,4,5,6,7,8,9]; const secret=[];
  while(secret.length<digits){const idx=randInt(0,pool.length-1);secret.push(pool.splice(idx,1)[0]);}
  const secretStr=secret.join("");
  const evaluate=(guess)=>{const g=String(guess).trim();if(!new RegExp(`^[1-9]{${digits}}$`).test(g)||new Set(g).size!==digits)return {valid:false,plus:0,minus:0};let plus=0,minus=0;for(let i=0;i<digits;i++){if(g[i]===secretStr[i])plus++;else if(secretStr.includes(g[i]))minus++;}return {valid:true,plus,minus,won:plus===digits};};
  return {id:`guess-${level}-${secretStr}`,category:"mantik",type:"Sayı Tahmini (+/-)",level,digits,prompt:`1–9 arasındaki ${digits} farklı rakamdan oluşan gizli sayıyı bul. Her tahmininde + doğru rakam/doğru konum, − doğru rakam/yanlış konum demektir.`,hint:`${digits} basamaklı, rakamları birbirinden farklı bir sayı gir.`,kind:"guess",evaluate,solutionText:secretStr};
}

export const POOLS={sozel:[genCipherWord,genAnagram,genDeletedLetters],sayisal:[genPyramid,genNumberPuzzle,genInequality],mantik:[genTruthLiar,genLights,genNumberGuess]};
export function generateQuestion(category,level,seenIds=new Set()) {
  const cats=category==="karisik"?["sozel","sayisal","mantik"]:[category];
  for(let attempt=0;attempt<100;attempt++){const cat=cats[randInt(0,cats.length-1)];const q=pick(POOLS[cat]);const candidate=q(level);if(!seenIds.has(candidate.id))return candidate;}
  // Exhaustion fallback remains fresh and does not silently return a duplicate.
  const fallback=genNumberPuzzle(level);return {...fallback,id:`${fallback.id}-${Date.now()}-${Math.random().toString(36).slice(2,7)}`};
}
