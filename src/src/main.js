import { generateQuestion } from './generators.js';

let currentStreak = 0;
let seenQuestionIds = new Set();
let activeQuestion = null;
let mode = 'start';
let selectedCategory = 'sozel';
let selectedLevel = 1;

function updateStats() {
  document.getElementById('cat-name').textContent =
    selectedCategory === 'sozel' ? 'Sözel' :
    selectedCategory === 'sayisal' ? 'Sayısal' :
    selectedCategory === 'mantik' ? 'Mantık' : 'Karışık';
  document.getElementById('lvl-name').textContent = 'Seviye ' + selectedLevel;
  document.getElementById('streak-count').textContent = currentStreak;
}

function handleLogin() {
  document.getElementById('welcome-card').style.display = 'none';
  document.getElementById('game-card').style.display = 'block';
  showCategoryPicker();
}

function showCategoryPicker() {
  mode = 'category-pick';
  document.getElementById('deck-title').textContent = 'Kategori Seç';
  document.getElementById('deck-desc').textContent = 'Zihnini çalıştırmak istediğin alanı seç.';
  const body = document.getElementById('deck-body');
  body.innerHTML = '';
  const cats = [
    { id: 'sozel', name: 'Sözel', desc: 'Şifreli sözcükler, anagramlar ve silinen harflerle kelime dağarcığını zinde tut.' },
    { id: 'sayisal', name: 'Sayısal', desc: 'Piramitler, sayı bilmeceleri ve sayısal eşitsizliklerle analitik düşün.' },
    { id: 'mantik', name: 'Mantık', desc: 'Doğru-yanan bulmacaları, lamba oyunları ve sayı tahminleriyle mantığını çalıştır.' },
    { id: 'karisik', name: 'Karışık', desc: 'Tüm alanlardan rastgele seçilen sorularla çok yönlü pratik yap.' }
  ];
  cats.forEach(c => {
    const btn = document.createElement('button');
    btn.className = 'cat-card primary';
    btn.innerHTML = `<span class="cat-title">${c.name}</span><span class="cat-desc">${c.desc}</span>`;
    btn.onclick = () => { selectedCategory = c.id; showLevelPicker(); };
    body.appendChild(btn);
  });
}

function showLevelPicker() {
  mode = 'level-pick';
  document.getElementById('deck-title').textContent = 'Zorluk Derecesi';
  document.getElementById('deck-desc').textContent = 'Başlangıçtan uzmana doğru seviyeni belirle.';
  const body = document.getElementById('deck-body');
  body.innerHTML = '';
  for (let l = 1; l <= 5; l++) {
    const btn = document.createElement('button');
    btn.style.display = 'block';
    btn.style.width = '100%';
    btn.style.marginTop = '8px';
    btn.style.textAlign = 'left';
    btn.innerHTML = `<strong>Seviye ${l}</strong> — ${(l === 1 || l === 2) ? 'Isınma ve temel kurallar' : (l === 3 || l === 4) ? 'Orta düzey dikkat ve işlem' : 'Uzman seviyesi zorlayıcı görevler'}`;
    btn.onclick = () => { selectedLevel = l; nextQuestion(); };
    body.appendChild(btn);
  }
}

function nextQuestion() {
  mode = 'answering';
  activeQuestion = generateQuestion(selectedCategory, selectedLevel, seenQuestionIds);
  seenQuestionIds.add(activeQuestion.id);
  updateStats();
  renderQuestion(activeQuestion);
}

function renderQuestion(q) {
  document.getElementById('deck-title').textContent = q.type;
  document.getElementById('deck-desc').textContent = q.prompt;
  const body = document.getElementById('deck-body');
  body.innerHTML = '';

  const meta = document.createElement('div');
  meta.className = 'meta';
  meta.innerHTML = `<span class="tag">Seviye ${q.level}</span><span class="tag">${q.hint}</span>`;
  body.appendChild(meta);

  const fb = document.createElement('div');
  fb.id = 'feedback';
  fb.className = 'feedback';
  fb.style.display = 'none';
  body.appendChild(fb);

  if (q.kind === 'text') {
    const row = document.createElement('div');
    row.className = 'input-row';
    const input = document.createElement('input');
    input.type = 'text';
    input.id = 'answer-input';
    input.placeholder = 'Cevabını yaz...';
    input.onkeydown = (e) => { if (e.key === 'Enter') checkAnswer(); };
    const btn = document.createElement('button');
    btn.className = 'primary';
    btn.textContent = 'Kontrol Et';
    btn.onclick = checkAnswer;
    row.appendChild(input);
    row.appendChild(btn);
    body.appendChild(row);
  } else if (q.kind === 'number') {
    const row = document.createElement('div');
    row.className = 'input-row';
    const input = document.createElement('input');
    input.type = 'number';
    input.id = 'answer-input';
    input.placeholder = 'Sayı gir...';
    input.onkeydown = (e) => { if (e.key === 'Enter') checkAnswer(); };
    const btn = document.createElement('button');
    btn.className = 'primary';
    btn.textContent = 'Kontrol Et';
    btn.onclick = checkAnswer;
    row.appendChild(input);
    row.appendChild(btn);
    body.appendChild(row);
  } else if (q.kind === 'pyramid') {
    const gridEl = document.createElement('div');
    gridEl.className = 'grid';
    gridEl.style.gridTemplateColumns = `repeat(${q.rows[0].length}, 48px)`;
    q.rows.forEach((row, r) => {
      row.forEach((cell, c) => {
        const div = document.createElement('div');
        div.className = 'cell fixed';
        if (cell.hidden) {
          const input = document.createElement('input');
          input.type = 'number';
          input.className = 'cell-input';
          input.dataset.key = `${r}:${c}`;
          input.placeholder = '?';
          div.appendChild(input);
          div.className = 'cell';
        } else {
          div.textContent = cell.val;
        }
        gridEl.appendChild(div);
      });
    });
    body.appendChild(gridEl);
    const btn = document.createElement('button');
    btn.className = 'primary';
    btn.style.display = 'block';
    btn.style.marginTop = '12px';
    btn.textContent = 'Piramidi Kontrol Et';
    btn.onclick = checkPyramidAnswer;
    body.appendChild(btn);
  } else if (q.kind === 'inequality') {
    const wrap = document.createElement('div');
    wrap.className = 'ineq-wrap';
    q.grid.forEach((row, r) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'ineq-row';
      row.forEach((val, c) => {
        const div = document.createElement('div');
        div.className = 'cell';
        if (q.fixed.has(`${r}:${c}`)) {
          div.classList.add('fixed');
          div.textContent = val;
        } else {
          const input = document.createElement('input');
          input.type = 'number';
          input.dataset.key = `${r}:${c}`;
          input.min = 1;
          input.max = q.n;
          div.appendChild(input);
        }
        rowEl.appendChild(div);
        if (c < q.hOps[r].length) {
          const span = document.createElement('span');
          span.className = 'ineq-op';
          span.textContent = q.hOps[r][c];
          rowEl.appendChild(span);
        }
      });
      wrap.appendChild(rowEl);
    });
    body.appendChild(wrap);
    const btn = document.createElement('button');
    btn.className = 'primary';
    btn.textContent = 'Tabloyu Kontrol Et';
    btn.onclick = checkInequalityAnswer;
    body.appendChild(btn);
  } else if (q.kind === 'choice') {
    q.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.style.display = 'block';
      btn.style.width = '100%';
      btn.style.marginTop = '8px';
      btn.style.textAlign = 'left';
      btn.textContent = opt;
      btn.onclick = () => checkChoiceAnswer(opt);
      body.appendChild(btn);
    });
  } else if (q.kind === 'lights') {
    const gridEl = document.createElement('div');
    gridEl.className = 'grid';
    gridEl.style.gridTemplateColumns = `repeat(${q.size}, 48px)`;
    q.initialState.forEach((val, idx) => {
      const btn = document.createElement('button');
      btn.className = 'cell';
      if (val) btn.classList.add('on');
      btn.dataset.idx = idx;
      btn.onclick = (e) => {
        activeQuestion.toggle(activeQuestion.initialState, Number(e.currentTarget.dataset.idx));
        renderActiveLights();
      };
      gridEl.appendChild(btn);
    });
    body.appendChild(gridEl);
    const btn = document.createElement('button');
    btn.className = 'primary';
    btn.style.display = 'block';
    btn.style.marginTop = '12px';
    btn.textContent = 'Tümünü Yakıp Kontrol Et';
    btn.onclick = checkLightsAnswer;
    body.appendChild(btn);
  }
}

function renderActiveLights() {
  const q = activeQuestion;
  const btns = document.querySelectorAll('.cell');
  q.initialState.forEach((val, idx) => {
    if (btns[idx]) {
      if (val) btns[idx].classList.add('on');
      else btns[idx].classList.remove('on');
    }
  });
}

function showFeedback(ok, text) {
  const fb = document.getElementById('feedback');
  fb.textContent = text;
  fb.className = 'feedback ' + (ok ? 'ok' : 'err');
  fb.style.display = 'block';

  const actions = document.createElement('div');
  actions.className = 'actions';
  const nextBtn = document.createElement('button');
  nextBtn.className = 'success';
  nextBtn.textContent = 'Sıradaki Soru';
  nextBtn.onclick = nextQuestion;
  actions.appendChild(nextBtn);

  if (!ok) {
    const revealBtn = document.createElement('button');
    revealBtn.className = '';
    revealBtn.textContent = 'Çözümü Göster';
    revealBtn.onclick = () => {
      fb.textContent += ` | Cevap: ${activeQuestion.solutionText}`;
    };
    actions.appendChild(revealBtn);
  }
  fb.appendChild(actions);
}

function checkAnswer() {
  const input = document.getElementById('answer-input');
  const val = input.value;
  const ok = activeQuestion.verify(val);
  if (ok) {
    currentStreak++;
    showFeedback(true, 'Tebrikler, doğru cevap!');
  } else {
    currentStreak = 0;
    showFeedback(false, 'Hatalı cevap, tekrar dene.');
  }
}

function checkPyramidAnswer() {
  const inputs = document.querySelectorAll('.cell-input');
  const ans = {};
  inputs.forEach(i => ans[i.dataset.key] = i.value);
  const ok = activeQuestion.verify(ans);
  if (ok) {
    currentStreak++;
    showFeedback(true, 'Tebrikler, piramidi başarıyla tamamladın!');
  } else {
    currentStreak = 0;
    showFeedback(false, 'Piramitte hata var. İşlemleri kontrol et.');
  }
}

function checkInequalityAnswer() {
  const inputs = document.querySelectorAll('input');
  const ans = {};
  inputs.forEach(i => {
    if (i.dataset.key) ans[i.dataset.key] = i.value;
  });
  const ok = activeQuestion.verify(ans);
  if (ok) {
    currentStreak++;
    showFeedback(true, 'Tebrikler, eşitsizlik tablosunu doğru çözdün!');
  } else {
    currentStreak = 0;
    showFeedback(false, 'Hatalı yerleşim. Satır, sütun ve işaretleri kontrol et.');
  }
}

function checkChoiceAnswer(opt) {
  const ok = activeQuestion.verify(opt);
  if (ok) {
    currentStreak++;
    showFeedback(true, 'Tebrikler, doğru çıkarım!');
  } else {
    currentStreak = 0;
    showFeedback(false, 'Hatalı seçim, farklı bir varsayımı dene.');
  }
}

function checkLightsAnswer() {
  const ok = activeQuestion.verify(activeQuestion.initialState);
  if (ok) {
    currentStreak++;
    showFeedback(true, 'Tebrikler, tüm lambaları yaktın!');
  } else {
    currentStreak = 0;
    showFeedback(false, 'Bazı lambalar hala sönük, ışıkları tamamla.');
  }
}

document.getElementById('login-btn').addEventListener('click', handleLogin);
updateStats();
