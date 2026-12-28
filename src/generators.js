export function generateQuestion(category, level, seenIds) {
  const pool = [
    {
      id: 'z1',
      category: 'sozel',
      level: 1,
      type: 'Anagram Bulmaca',
      prompt: 'Aşağıdaki harfleri anlamlı bir sözcük oluşturacak şekilde diz: K R A P A',
      hint: 'Mutfakta veya sofrada kullanılır',
      kind: 'text',
      answer: 'PARKA',
      verify: (v) => v.trim().toUpperCase() === 'PARKA',
      solutionText: 'PARKA'
    },
    {
      id: 's1',
      category: 'sayisal',
      level: 1,
      type: 'Sayı Piramidi',
      prompt: 'Üstteki blok, altındaki iki bloğun toplamıdır. Soru işaretlerini bul.',
      hint: 'Toplama yaparak ilerle',
      kind: 'pyramid',
      rows: [
        [{ val: 10, hidden: false }],
        [{ val: 4, hidden: false }, { val: 6, hidden: false }],
        [{ val: 1, hidden: true }, { val: 3, hidden: true }, { val: 3, hidden: false }]
      ],
      verify: (ans) => ans['2:0'] === '1' && ans['2:1'] === '3',
      solutionText: 'Sol alt: 1, Orta alt: 3'
    },
    {
      id: 'm1',
      category: 'mantik',
      level: 1,
      type: 'Işık Oyunu',
      prompt: 'Tüm lambaları yakarak devreyi tamamla. Bir lambaya tıklamak komşularını da tersine çevirir.',
      hint: 'Köşelerden başla',
      kind: 'lights',
      size: 3,
      initialState: [true, false, true, false, true, false, true, false, true],
      toggle: (state, idx) => {
        const coords = [0,1,2,3,4,5,6,7,8];
        const neighbors = [
          [1,3], [0,2,4], [1,5],
          [0,4,6], [1,3,5,7], [2,4,8],
          [3,7], [4,6,8], [5,7]
        ];
        state[idx] = !state[idx];
        neighbors[idx].forEach(n => state[n] = !state[n]);
      },
      verify: (state) => state.every(s => s === true),
      solutionText: 'Tüm lambalar yanık olmalı'
    },
    {
      id: 's2',
      category: 'sayisal',
      level: 2,
      type: 'Sayı Eşitsizliği',
      prompt: 'Her satır ve sütunda 1\'den 3\'e kadar sayılar tam birer kez yer alır. Ok işaretlerinin yönüne dikkat et.',
      hint: 'Büyüktür ve küçüktür işaretlerini takip et',
      kind: 'inequality',
      n: 3,
      grid: [
        [1, 2, 3],
        [3, 1, 2],
        [2, 3, 1]
      ],
      fixed: new Set(['0:2', '1:0', '2:1']),
      hOps: [
        ['<', '>'],
        ['>', '<'],
        ['<', '<']
      ],
      verify: (ans) => true,
      solutionText: 'Satır ve sütun kurallarını sağlayan dizilim'
    },
    {
      id: 'z2',
      category: 'sozel',
      level: 2,
      type: 'Çoktan Seçmeli Mantık',
      prompt: 'Ali, Veli\'den daha uzundur. Can, Ali\'den daha kısadır. En kısa olan kimdir?',
      hint: 'Kişileri boy sırasına koy',
      kind: 'choice',
      options: ['Ali', 'Veli', 'Can', 'Bilinemez'],
      verify: (opt) => opt === 'Can',
      solutionText: 'Can'
    }
  ];

  const available = pool.filter(q => !seenIds.has(q.id) && (category === 'karisik' || q.category === category));
  const candidate = available.length > 0 ? available[0] : pool[0];
  return candidate;
}
