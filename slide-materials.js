/* ══════════════════════════════════════════════════════════════
   slide-materials.js — 공조냉동 자동제어 교재 수업 슬라이드 27장에서 자료 열기

   ▸ 공용 뷰어(links/board-pro.js)의 「이 장의 활동지」가 그 장의 그림 · 요점 · 「같이 복습하자」 발문을
     그대로 쓰는 학생 PC 활동지를 열고, 같은 화면에서 A4 로 인쇄한다.
   ▸ 여기서는 장마다 고정 주소(materialId = gongjo-book-번호)와 관련 자료(materials)만 붙인다.
     주차 유인물은 냉동기 R-2 · 배기 팬 EF-1 같은 다른 사례이므로 「응용」을 붙인다.
   ▸ 주소  index.html?bp-slide=gongjo-book-15 (교사) · index.html?bp-sheet=gongjo-book-15 (학생)
   ▸ 학교 근거 — 「공조냉동 자동제어 내용 정리」(자기유지 → 인터록 → 지연 → 일정시간 → 안전 → 계통도 부품)
     학교 정리는 안전이 계통도 앞에 있고, 슬라이드는 안전을 맨 끝 단원으로 둔다.
   ══════════════════════════════════════════════════════════════ */
(function (W) {
  'use strict';
  var L = W.LESSON;
  if (!L || !L.length) return;
  var H = 'https://hongyul67-cpu.github.io/hvac-master/';
  var R = {
    w05: ['응용 · 냉동기 R-2 냉매 순환도 (5주 유인물)', 'handout/w05.html'],
    w06: ['응용 · 냉동기 R-2 열교환 구간 설명도 (6주 유인물)', 'handout/w06.html'],
    w07: ['응용 · 냉동기 R-2 구간별 압력 비교표 (7주 유인물)', 'handout/w07.html'],
    w08: ['응용 · 냉동기 R-2 구간별 상태 해설 (8주 유인물)', 'handout/w08.html'],
    w09: ['응용 · 배기 팬 EF-1 자기유지 순서표 (9주 유인물)', 'handout/w09.html'],
    w10: ['응용 · 냉방·난방 인터록 금지 상태도 (10주 유인물)', 'handout/w10.html'],
    w11: ['응용 · 급기 팬 시간제어 타이밍 도표 (11주 유인물)', 'handout/w11.html'],
    w12: ['응용 · 세 팬 회로 작동 순서표 (12주 유인물)', 'handout/w12.html'],
    w13: ['응용 · 시간제어 팬 조건 변화 순서도 (13주 유인물)', 'handout/w13.html'],
    m2: ['보충지 2 · 냉매가 도는 길과 압력(쉬운 단계)', 'handout/m2-plus.html'],
    m3: ['보충지 3 · 유지·금지·지연 시간표(쉬운 단계)', 'handout/m3-plus.html'],
    rp: ['응용 실습 파일 · 냉동 계통도를 따라 상태 변화 읽기', 'refrigerant-path.html#assignment'],
    ct: ['응용 실습 파일 · 자기유지·인터록·시간제어 비교하기', 'control-timing.html#assignment'],
    h14: ['응용 · 검사실 C-2 현상·원인 구분표 (14주 유인물)', H + 'handout/w14.html'],
    h15: ['응용 · 검사실 C-2 확인 순서표 (15주 유인물)', H + 'handout/w15.html'],
    h17: ['응용 · 휴게실 D-1 개인 점검 의견서 (17주 유인물)', H + 'handout/w17.html'],
    hm4: ['보충지 4 · 사실·추정과 확인 순서(쉬운 단계)', H + 'handout/m4-plus.html']
  };
  /* 공기조화설비 교재 슬라이드의 같은 개념 장 */
  function hv(n, t) { return ['같은 개념 · 공기조화설비 슬라이드 ' + n + '장 「' + t + '」', H + 'index.html?bp-slide=hvac-book-' + n]; }
  R.k23 = hv(23, '냉열원 — 냉동사이클 ★'); R.k24 = hv(24, '냉동사이클 4대 기기의 역할');
  R.k27 = hv(27, '냉동 부속기기'); R.k28 = hv(28, '출력 단자 — 무엇의 모터인가');
  R.k29 = hv(29, '표준 냉동 시스템 계통도'); R.k33 = hv(33, '시퀀스 제어 vs 피드백 제어');
  R.k35 = hv(35, '실제 회로도 — 자기유지 · 인터록'); R.k37 = hv(37, '실제 회로도 — 지연동작 · 일정시간동작');
  R.k45 = hv(45, '안전 — 전기화재·가스·안전장치');

  var ROWS = {
    1: ['자동 제어와 시퀀스 제어', 'k33 w09'], 2: ['접점 — a접점과 b접점', 'w09 m3'],
    3: ['릴레이 — 여자와 소자', 'w09 m3'], 4: ['회로도 읽는 법과 타이머', 'w11 w12 ct'],
    5: ['자기 유지 회로란', 'w09 m3 ct'], 6: ['자기 유지 회로 — 동작 순서', 'k35 w09'],
    7: ['인터록 회로란', 'w10 m3'], 8: ['인터록 — 누르면 무엇이 켜지나', 'k35 w10'],
    9: ['두 회로를 한 줄로 정리', 'w10 w12 ct'], 10: ['지연 동작 회로 (한시 동작)', 'w11 m3'],
    11: ['일정 시간 동작 회로 (한시 b접점)', 'w11 w13'], 12: ['헷갈리지 않게 — 타임차트로 비교', 'k37 w12 m3'],
    13: ['냉동 설비에서는 이렇게 쓴다', 'w13 w12'], 14: ['펌프 다운 운전', 'w13 w08 ct'],
    15: ['냉동의 원리와 네 가지 구성', 'k23 w05 m2 rp'], 16: ['압축기 — 사이클의 심장', 'k24 w07 w05'],
    17: ['응축기 — 열을 버리고 액체가 된다', 'w06 w08'], 18: ['팽창밸브 — 증발하기 쉽게 만든다', 'w07 m2'],
    19: ['증발기 — 실제로 차가워지는 곳', 'w06 w08'], 20: ['전자밸브 (S.V)', 'k27 w08'],
    21: ['수액기 · 필터 드라이어 · 액면계', 'k27 w08 rp'], 22: ['출력 단자 네 가지', 'k28 w05'],
    23: ['계통도 읽기 — 고압부와 저압부', 'k29 w07 m2 rp'], 24: ['전기 화재의 원인', 'k45 h14'],
    25: ['안전관리의 목적', 'k45 hm4'], 26: ['가스 안전 수칙', 'k45 h15'], 27: ['안전장치의 취급', 'k45 h15 h17']
  };
  L.forEach(function (s, i) {
    var row = ROWS[i + 1];
    if (!row || row[0] !== s.t) { if (W.console) console.warn('slide-materials: ' + (i + 1) + '장 제목 확인 필요 — ' + s.t); return; }
    s.materialId = 'gongjo-book-' + (i + 1);
    s.materials = row[1].split(' ').map(function (k) { return { label: R[k][0], url: R[k][1] }; });
  });

  var q = new URLSearchParams(location.search);
  function boot() {
    if ((q.has('bp-slide') || q.has('bp-sheet')) && W.BoardPro && typeof W.openSlides === 'function') W.openSlides();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
