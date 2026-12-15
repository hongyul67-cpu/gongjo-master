'use strict';
/* 공조냉동과 자동제어 — 주차 시범 장과 주차 확인 연습을 수업 화면에 잇는다(hvac-weeks.js 다음에 둔다).
   두 꼴의 수업을 모두 받는다.
   - 덱 꼴(공조마스터 refrigerant-path·control-timing): window.hvacLesson.deck 에 장을 끼운다 → hvac-lesson.js 앞에 둔다.
   - 장 꼴(공기조화설비 마스터 airflow-map·inspection-order): <article class="slide"> 를 끼운다 → classroom-units.js 앞에(defer) 둔다.
   그 주의 기존 장 바로 뒤에 「N주 · 시범 — 예제」 장이 붙는다(이동 띠 ?w=N 은 기존 장을 먼저 찾는다).
   #practice 에 주마다 두 문항. 한 번 고르면 바로 채점하고 다시 고를 수 없다. 정답 자리는 원고에서 섞었다. */
(() => {
  const W = window.hvacWeeks;
  if (!W) return;
  const MOD = {'airflow-map.html': [1, 1, 4], 'refrigerant-path.html': [2, 5, 8], 'control-timing.html': [3, 9, 13], 'inspection-order.html': [4, 14, 17]}[location.pathname.split('/').pop()];
  if (!MOD) return;
  const [m, a, b] = MOD, weeks = [];
  for (let w = a; w <= b; w++) weeks.push(w);
  const pad = w => String(w).padStart(2, '0');
  const range = t => { const r = String(t).match(/^(\d+)(?:\s*~\s*(\d+))?주/); return r ? [+r[1], +(r[2] || r[1])] : null; };
  const el = id => document.getElementById(id);
  const links = w => `<a href="handout/class-w${pad(w)}.html" target="_blank" rel="noopener">${w}주 짝 PC 실습</a> · <a href="handout/w${pad(w)}.html">${w}주 유인물</a><a href="#practice">${w}주 확인 연습</a><a href="handout/m${m}-plus.html">보충지 ${m}</a><a href="#assignment">파일 과제</a>`;

  const css = document.createElement('style');
  css.textContent = '.wk-fig{margin:10px 0;overflow-x:auto}.wk-fig svg{display:block;width:100%;max-width:720px;height:auto;margin:0 auto;background:#fff}'
    + '.wk-fig table{border-collapse:collapse;width:100%;min-width:420px;margin:8px 0;font-size:15px;background:#fff}.wk-fig th,.wk-fig td{border:1px solid #b9c6d4;padding:5px 7px;vertical-align:top}.wk-fig th{background:#eef3f8}.wk-fig .c{text-align:center}'
    + '.wk-links{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 4px}.wk-links a{display:inline-flex;align-items:center;min-height:40px;padding:6px 14px;border:1px solid #c9d4e1;border-radius:999px;background:#f5f8fc;color:#1b4a7a;font-weight:600;text-decoration:none}'
    + '#practice .wk-q{border:1px solid #d6dde6;border-radius:12px;padding:10px 14px;margin:12px 0;background:#fff}#practice .wk-q.now{border-color:#2f6fb2;box-shadow:0 0 0 2px rgba(47,111,178,.2)}'
    + '#practice .wk-q h3{margin:4px 0}#practice .quick{margin:10px 0}#practice .row{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}'
    + '#practice .row button{min-height:44px;padding:8px 14px;border:1px solid #9fb3c8;border-radius:10px;background:#fff;color:#1d2b3a;cursor:pointer;font:inherit;text-align:left;max-width:100%}'
    + '#practice .row button:disabled{cursor:default;opacity:1}#practice .row button.ok{background:#e3f6e8;border-color:#2e8b57;font-weight:700}#practice .row button.no{background:#fde8e8;border-color:#c0392b}'
    + '.wk-sheets{margin:8px 0;line-height:2}.wk-sheets a{margin:0 2px}@media print{#practice,.wk-links,.wk-sheets{display:none!important}}';
  document.head.append(css);

  /* 1. 시범 장 */
  const slides = el('slides'), L = window.hvacLesson;
  if (L && Array.isArray(L.deck)) {                       // 덱 꼴
    const extra = new Map(), deck = [], placed = new Set();
    const put = w => { if (placed.has(w) || !W.slides[w]) return; placed.add(w); for (const x of W.slides[w]) { deck.push([x.h, x.t, x.a]); extra.set(x.h, x); } };
    let last = null;
    for (const s of L.deck) {
      const r = range(s[0]);
      if (last && (!r || r[0] !== last[0])) for (let w = last[0]; w <= last[1]; w++) put(w);   // 그 주 장들이 끝나면 시범 장
      deck.push(s); if (r) last = r;
    }
    if (last) for (let w = last[0]; w <= last[1]; w++) put(w);
    weeks.forEach(put);
    L.deck.splice(0, L.deck.length, ...deck);
    const head = el('heading'), still = slides.querySelector('figure');
    const box = document.createElement('div'); box.className = 'wk-fig'; box.hidden = true;
    const strip = document.createElement('nav'); strip.className = 'wk-links'; strip.setAttribute('aria-label', '이번 주 자료');
    (still || slides.querySelector('.slide')).after(box); box.after(strip);
    const sync = () => {
      const t = head.textContent, x = extra.get(t);
      if (still) still.hidden = !!x;
      box.hidden = !x; box.innerHTML = x ? (x.f || '') + (x.x || '') : '';
      const r = range(t); if (r) setWeek(Math.min(Math.max(r[0], a), b));
      strip.innerHTML = links(r ? Math.min(Math.max(r[0], a), b) : a);
    };
    new MutationObserver(sync).observe(head, {childList: true, characterData: true, subtree: true});
  } else if (slides) {                                     // 장 꼴
    const arts = Array.from(slides.querySelectorAll('article.slide'));
    const lastOf = {};
    for (const s of arts) { const r = range((s.querySelector('small') || {}).textContent || ''); if (r) for (let w = r[0]; w <= r[1]; w++) lastOf[w] = s; }
    let tail = arts[arts.length - 1];
    for (const w of weeks) {
      for (const x of W.slides[w] || []) {
        const art = document.createElement('article'); art.className = 'slide'; art.hidden = true;
        const [h1, h2] = x.h.split(' — ');
        art.innerHTML = `<small>${h1}</small><h3>${h2 || h1}</h3><p></p><div class="wk-fig">${x.f || ''}${x.x || ''}</div><p><b></b></p><nav class="wk-links" aria-label="이번 주 자료">${links(w)}</nav>`;
        art.querySelector('p').textContent = x.t; art.querySelector('p b').textContent = x.a;
        const after = lastOf[w] || tail; after.after(art); lastOf[w] = art; if (after === tail) tail = art;
      }
    }
    new MutationObserver(() => {
      const v = Array.from(slides.querySelectorAll('article.slide')).find(s => !s.hidden);
      const r = v && range((v.querySelector('small') || {}).textContent || '');
      if (r) setWeek(Math.min(Math.max(r[0], a), b));
    }).observe(slides, {attributes: true, subtree: true, attributeFilter: ['hidden']});
  }

  /* 2. 주차 확인 연습 */
  const sec = document.createElement('section'); sec.id = 'practice';
  sec.innerHTML = '<h2>주차별 확인 연습</h2><p class="note">주마다 두 문항입니다. 한 번 고르면 바로 채점되고 다시 고를 수 없습니다. 틀린 문항은 해설을 읽고 그 주 유인물로 돌아가세요.</p><div class="wk-list"></div>';
  const list = sec.querySelector('.wk-list'), groups = {};
  for (const w of weeks) {
    const g = document.createElement('div'); g.className = 'wk-q'; groups[w] = g;
    const h = document.createElement('h3'); h.textContent = w + '주 확인 연습'; g.append(h);
    const go = document.createElement('p'); go.className = 'note';
    go.innerHTML = `<a href="handout/class-w${pad(w)}.html" target="_blank" rel="noopener">${w}주 짝 PC 실습</a> · <a href="handout/w${pad(w)}.html">${w}주 유인물</a> · <a href="handout/m${m}-plus.html">보충지 ${m}</a>`; g.append(go);
    (W.practice[w] || []).forEach((p, i) => {
      const item = document.createElement('div'); item.className = 'quick';
      const q = document.createElement('p'); const qb = document.createElement('b'); qb.textContent = (i + 1) + '. ' + p.q; q.append(qb); item.append(q);
      const row = document.createElement('div'); row.className = 'row'; item.append(row);
      const out = document.createElement('p'); out.setAttribute('role', 'status');
      p.o.forEach((o, k) => {
        const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = o;
        btn.onclick = () => {
          row.querySelectorAll('button').forEach((x, j) => { x.disabled = true; if (j === p.k) x.classList.add('ok'); });
          if (k !== p.k) btn.classList.add('no');
          out.textContent = (k === p.k ? '맞았습니다. ' : '아쉬워요. 정답은 「' + p.o[p.k] + '」. ') + p.why;
        };
        row.append(btn);
      });
      item.append(out); g.append(item);
    });
    list.append(g);
  }
  (el('worksheet') || el('assignment')).before(sec);
  const nav = document.querySelector('header nav');
  if (nav) {
    const pr = document.createElement('a'); pr.href = '#practice'; pr.textContent = '주차 확인 연습'; nav.append(pr);
    const hw = document.createElement('p'); hw.className = 'note wk-sheets';
    hw.innerHTML = '주차 유인물(A4) ' + weeks.map(w => `<a href="handout/w${pad(w)}.html">${w}주</a>`).join(' · ') + ` · <a href="handout/m${m}-plus.html">보충지 ${m}</a>`;
    nav.after(hw);
  }
  function setWeek(w) {
    for (const k in groups) groups[k].classList.toggle('now', +k === w);
    if (groups[w] && list.firstElementChild !== groups[w]) list.prepend(groups[w]);
  }
  const qw = parseInt(new URLSearchParams(location.search).get('w'), 10);
  setWeek(qw >= a && qw <= b ? qw : a);
})();
