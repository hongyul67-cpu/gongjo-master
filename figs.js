/* ══════════════════════════════════════════════════════════════
   공조냉동 자동제어 마스터 — 그림 모음 (그림20 · 2026-09-30)
   공용 그리기 도우미 links/fig.js 를 쓴다. index.html(배우기) · lesson.js(수업 슬라이드)가 함께 부른다.

   contact · relay 는 이 도구에서 새로 그렸고, 나머지는 공기조화설비 마스터(hvac-master)의
   figs.js 에서 **복사해 온 것**이다(규칙: 다른 도구 그림은 복사해 와서 쓴다).
   그쪽 그림을 고치면 이쪽도 같이 고친다 — 도우미 함수(preamble)도 그쪽과 같다.

   회로 기호·계통도 순서는 「공조냉동 그림자료」(회로도 4장 · 표준 냉동 시스템 계통도)와 맞췄다.
   그림은 새로 그린 것이고, 시험 회로도 사진(img/ckt-*.png)은 배우기 카드에 그대로 둔다.
   슬라이드 빈칸의 답이 되는 글자는 ans:true — 슬라이드에서는 {labels:false} 로 가린다.
   ══════════════════════════════════════════════════════════════ */
var FIGS = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C;
  var t = F.t, box = F.box, line = F.line, arrow = F.arrow, callout = F.callout, route = F.route, poly = F.poly;

  /* ── 작은 도우미 ─────────────────────────────── */
  function sub(x, y, s, o) { o = o || {}; return t(x, y, s, { size: o.size || 13, c: o.c || C.sub, a: o.a || 'm', b: o.b, ans: o.ans }); }
  function ell(cx, cy, rx, ry, o) {
    o = o || {};
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (o.fill || 'none') +
      '" stroke="' + (o.c || C.ink) + '" stroke-width="' + (o.w || 1.6) + '"/>';
  }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 3) + '" fill="' + (c || C.ink) + '"/>'; }
  function rect(x, y, w, h, fill, o) { o = o || {}; return box(x, y, w, h, { fill: fill, c: o.c || 'none', w: o.w || 0.01, r: o.r == null ? 0 : o.r }); }
  function fan(cx, cy, r, o) {        /* 송풍기 — 동그라미 + 날개 3장 */
    o = o || {};
    var s = F.circle(cx, cy, r, { fill: o.fill || '#fff', c: o.c || C.ink, w: 1.6 });
    for (var i = 0; i < 3; i++) {
      var a = i * 2.094, a2 = a + 0.9, k = r * 0.78;
      s += F.path('M' + cx + ',' + cy + ' Q' + (cx + k * Math.cos(a)) + ',' + (cy + k * Math.sin(a)) + ' ' +
        (cx + k * Math.cos(a2)) + ',' + (cy + k * Math.sin(a2)) + ' Z', { fill: o.c || C.ink, c: o.c || C.ink, w: 1 });
    }
    return s;
  }
  function coil(x, y, w, h, c, fill) { /* 코일 — 네모 안 지그재그 관 */
    var s = box(x, y, w, h, { fill: fill || '#fff', c: c, r: 4 }), p = [], n = 6;
    for (var i = 0; i <= n; i++) p.push([x + 8 + (i % 2) * (w - 16), y + 6 + (h - 12) * i / n]);
    return s + poly(p, { c: c, w: 2 });
  }
  function valve(x, y, s, o) {         /* 밸브 — 나비넥타이 모양 */
    o = o || {}; s = s || 1;
    return poly([[x - 11 * s, y - 8 * s], [x + 11 * s, y + 8 * s], [x + 11 * s, y - 8 * s], [x - 11 * s, y + 8 * s]],
      { close: 1, fill: o.fill || '#fff', c: o.c || C.ink, w: 1.6 });
  }
  function person(x, y, s, c) {        /* 사람 — (x,y) 는 머리 가운데 */
    s = s || 1; c = c || C.ink;
    return F.circle(x, y, 7 * s, { fill: '#fff', c: c, w: 1.6 }) + line(x, y + 7 * s, x, y + 26 * s, { c: c, w: 2 }) +
      line(x - 10 * s, y + 14 * s, x + 10 * s, y + 14 * s, { c: c, w: 2 }) +
      line(x, y + 26 * s, x - 8 * s, y + 40 * s, { c: c, w: 2 }) + line(x, y + 26 * s, x + 8 * s, y + 40 * s, { c: c, w: 2 });
  }
  function sun(x, y, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += line(x + (r + 3) * Math.cos(a), y + (r + 3) * Math.sin(a), x + (r + 9) * Math.cos(a), y + (r + 9) * Math.sin(a), { c: C.orange, w: 2 });
    }
    return s + F.circle(x, y, r, { fill: C.orangeL, c: C.orange });
  }
  function flame(x, y, s) {            /* 불꽃 — (x,y) 는 밑동 */
    s = s || 1;
    return F.path('M' + x + ',' + y + ' C' + (x - 10 * s) + ',' + (y - 8 * s) + ' ' + (x - 6 * s) + ',' + (y - 18 * s) + ' ' + x + ',' + (y - 26 * s) +
      ' C' + (x + 6 * s) + ',' + (y - 18 * s) + ' ' + (x + 10 * s) + ',' + (y - 8 * s) + ' ' + x + ',' + y + ' Z', { fill: C.orangeL, c: C.red, w: 1.4 });
  }
  function wavy(x, y1, y2, c, amp) {   /* 위로 올라가는 물결 화살표 (열) */
    var p = [], n = 16; amp = amp || 5;
    for (var i = 0; i <= n; i++) { var yy = y1 + (y2 - y1) * i / n; p.push([x + amp * Math.sin(i * Math.PI / 4), yy]); }
    var last = p[p.length - 1];
    return poly(p, { c: c, w: 2 }) + arrow(last[0], last[1] + (y2 < y1 ? 4 : -4), last[0], last[1] + (y2 < y1 ? -6 : 6), { c: c, head: 10 });
  }
  function divider(x, y1, y2) { return line(x, y1, x, y2, { c: C.grayM, w: 1.4, dash: '6 5' }); }
  function grille(x, y, h) {           /* 자연 급·배기구 — 세로 창살 */
    return rect(x - 4, y - h / 2, 8, h, '#fff', { c: C.ink, w: 1.2 }) +
      line(x - 4, y - h / 6, x + 4, y - h / 6, { w: 1 }) + line(x - 4, y + h / 6, x + 4, y + h / 6, { w: 1 });
  }

  /* ── 시퀀스 회로 기호 (세로 줄) ──────────────── */
  function vl(x, y1, y2, c, w) { return line(x, y1, x, y2, { c: c || C.ink, w: w || 1.8 }); }
  function term(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="3.2" fill="#fff" stroke="' + C.ink + '" stroke-width="1.4"/>'; }
  /* 접점 하나: y ~ y+44 를 차지한다. kind 'a' | 'b' · closed 참이면 붙은 상태 · pb 참이면 누름단추 */
  function contact(x, y, kind, closed, o) {
    o = o || {};
    var c = o.c || C.ink, s = vl(x, y, y + 10) + vl(x, y + 34, y + 44) + term(x, y + 12) + term(x, y + 32), bx, by;
    if (kind === 'b') {
      s += line(x, y + 12, x - 15, y + 12, { c: C.ink, w: 1.6 });
      if (closed) { bx = x - 15; by = y + 8; } else { bx = x + 13; by = y + 14; }
    } else {
      if (closed) { bx = x; by = y + 12; } else { bx = x + 13; by = y + 14; }
    }
    s += line(x, y + 32, bx, by, { c: c, w: 2.4 });
    if (o.pb) {
      var mx = (x + bx) / 2, my = (y + 32 + by) / 2;
      s += line(mx, my, mx + 18, my, { c: C.ink, w: 1.2, dash: '3 2' }) + line(mx + 18, my - 7, mx + 18, my + 7, { c: C.ink, w: 2.4 });
    }
    return s;
  }
  function lamp(x, y, name, on, c) {
    return F.circle(x, y, 17, { fill: on ? (c === C.green ? C.greenL : C.redL) : '#fff', c: on ? c : C.ink, w: on ? 2.2 : 1.6 }) +
      t(x, y + 1, name, { a: 'm', b: 1, size: 14, halo: false });
  }
  function relayCoil(x, y, name, on) {
    return F.circle(x, y, 17, { fill: on ? C.orangeL : '#fff', c: on ? C.orange : C.ink, w: on ? 2.2 : 1.6 }) +
      t(x, y + 1, name, { a: 'm', b: 1, size: 14, halo: false });
  }
  function glow(pts) { return poly(pts, { c: '#fdba74', w: 9, op: 0.55 }); }

  /* ── 출력 단자 그림 — 슬라이드에 따라 가릴 글자가 달라서 둘로 만든다 ── */
  function termDraw(ansCode) {
    var s = box(14, 16, 452, 104, { fill: C.grayL, c: C.grayM, r: 12 }) + t(30, 36, '제어반 출력 단자', { b: 1, size: 15 });
    var X = [84, 190, 296, 402], code = ['COMP', 'CFM', 'EFM', 'S.V'],
      nm = ['압축기\n모터', '응축기\n팬 모터', '증발기\n팬 모터', '전자밸브'];
    for (var i = 0; i < 4; i++) {
      var x = X[i], last = i === 3;
      s += ell(x, 66, 30, 15, { fill: '#fff', c: C.ink, w: 1.6 }) + ell(x - 10, 66, 5, 5, { fill: C.grayM }) + ell(x + 10, 66, 5, 5, { fill: C.grayM });
      s += t(x, 100, code[i], { a: 'm', b: 1, size: 16, ans: ansCode && (i === 1 || i === 2) });
      s += line(x, 112, x, 150, { c: C.sub, w: 1.4, dash: '4 3' });
      s += box(x - 48, 150, 96, 56, { fill: last ? C.orangeL : C.blueL, c: last ? C.orange : C.blue });
      s += t(x, 178, nm[i], { a: 'm', b: 1, size: 15, halo: false, ans: !ansCode });
    }
    s += sub(240, 226, '네 개 가운데 전자밸브(S.V)만 모터가 아니다', { c: C.orange, b: 1, ans: !ansCode });
    return F.svg(480, 242, s);
  }

  /* ── 습공기선도 곡선 ─────────────────────────── */
  function hS(x) { return 175 * (Math.exp((x - 50) / 350 * 2.3) - 1) / (Math.exp(2.3) - 1); }
  function satPts(k, x0, x1) { var p = []; for (var x = x0; x <= x1 + 0.1; x += 10) p.push([x, 240 - hS(x) * k]); return p; }

  return {

  /* ─────────── 이 도구에서 새로 그린 것 ─────────── */
  contact: {
    cap: 'a접점은 누르면 붙고, b접점은 누르면 떨어진다',
    draw: function () {
      function sym(cx, y, kind, closed) {
        var s = line(cx - 90, y, cx - 30, y, { w: 2 }) + line(cx + 30, y, cx + 90, y, { w: 2 });
        if (kind === 'b') s += line(cx + 30, y - 4, cx + 30, y - 18, { w: 2 });
        s += closed ? line(cx - 30, y, cx + 30, y, { c: C.green, w: 3.4 }) : line(cx - 30, y, cx + 24, y - 24, { c: C.red, w: 3.4 });
        return s + dot(cx - 30, y, 4.5) + dot(cx + 30, y, 4.5);
      }
      var s = divider(240, 12, 226);
      s += t(120, 26, 'a접점', { a: 'e', b: 1, size: 17 }) + t(126, 26, '(평소 열림)', { a: 's', b: 1, size: 15, c: C.red, ans: true });
      s += t(354, 26, 'b접점', { a: 'e', b: 1, size: 17 }) + t(360, 26, '(평소 닫힘)', { a: 's', b: 1, size: 15, c: C.green, ans: true });
      s += sym(120, 80, 'a', false) + sym(360, 80, 'b', true) + sym(120, 162, 'a', true) + sym(360, 162, 'b', false);
      s += t(120, 108, '누르기 전 — 끊김', { a: 'm', size: 14, c: C.red, b: 1 }) + t(360, 108, '누르기 전 — 이어짐', { a: 'm', size: 14, c: C.green, b: 1 });
      s += t(120, 190, '누르면 — 이어짐', { a: 'm', size: 14, c: C.green, b: 1 }) + t(360, 190, '누르면 — 끊김', { a: 'm', size: 14, c: C.red, b: 1 });
      s += sub(120, 218, '회로를 이어 주는 접점', { c: C.ink }) + sub(360, 218, '회로를 끊어 막는 접점', { c: C.ink });
      return F.svg(480, 234, s);
    } },

  relay: {
    cap: '릴레이 — 코일에 전류가 흐르면(여자) a접점이 붙고 b접점이 떨어진다. 전류가 끊기면(소자) 되돌아간다',
    draw: function () {
      function panel(x0, on) {
        var o = t(x0 + 120, 26, on ? '여자' : '소자', { a: 'm', b: 1, size: 18, c: on ? C.orange : C.ink, ans: true });
        o += sub(x0 + 120, 48, on ? '코일에 전류가 흐른다' : '코일에 전류가 없다', { c: on ? C.orange : C.sub, b: 1 });
        o += box(x0 + 22, 68, 58, 104, { fill: on ? C.orangeL : '#fff', c: on ? C.orange : C.ink, w: 2, r: 6 });
        var p = [];
        for (var i = 0; i <= 8; i++) p.push([x0 + 32 + (i % 2) * 38, 78 + i * 11]);
        o += poly(p, { c: on ? C.orange : C.sub, w: 2 }) + t(x0 + 51, 190, '코일', { a: 'm', b: 1, size: 15 });
        o += line(x0 + 80, 120, x0 + 112, 120, { c: C.sub, w: 1.2, dash: '4 3' }) + line(x0 + 112, 92, x0 + 112, 150, { c: C.sub, w: 1.2, dash: '4 3' });
        function c(y, kind, closed) {
          var s = line(x0 + 120, y, x0 + 140, y, { w: 2 }) + line(x0 + 190, y, x0 + 216, y, { w: 2 });
          if (kind === 'b') s += line(x0 + 190, y - 4, x0 + 190, y - 16, { w: 2 });
          s += closed ? line(x0 + 140, y, x0 + 190, y, { c: C.green, w: 3.2 }) : line(x0 + 140, y, x0 + 184, y - 20, { c: C.red, w: 3.2 });
          return s + dot(x0 + 140, y, 4) + dot(x0 + 190, y, 4);
        }
        o += t(x0 + 165, 72, 'a접점', { a: 'm', b: 1, size: 14 }) + c(98, 'a', on);
        o += t(x0 + 165, 128, 'b접점', { a: 'm', b: 1, size: 14 }) + c(156, 'b', !on);
        o += sub(x0 + 165, 190, on ? 'a 붙음 · b 떨어짐' : 'a 떨어짐 · b 붙음', { c: C.ink });
        return o;
      }
      return F.svg(480, 210, divider(240, 12, 200) + panel(0, false) + panel(240, true));
    } },

  /* ─────────── 공기조화설비 마스터 figs.js 에서 복사해 온 것 ─────────── */
  hold: {
    cap: '자기유지 — PB1 에서 손을 떼도 Ry-a 를 거쳐 전류가 계속 흐른다 (PB2 를 누르면 끊긴다)',
    draw: function () {
      var s = glow([[40, 40], [360, 40]]) + glow([[240, 40], [240, 140], [150, 140], [150, 262]]) + glow([[360, 40], [360, 262]]) + glow([[40, 262], [360, 262]]);
      s += line(40, 40, 440, 40, { w: 2 }) + line(40, 262, 440, 262, { w: 2 }) + t(34, 40, '+', { a: 'e', b: 1 }) + t(34, 262, '−', { a: 'e', b: 1 });
      s += vl(150, 40, 70) + contact(150, 70, 'a', false, { pb: 1 }) + vl(150, 114, 150);
      s += vl(240, 40, 70) + contact(240, 70, 'a', true, { c: C.orange }) + vl(240, 114, 140) + line(150, 140, 240, 140, { w: 1.8 });
      s += contact(150, 150, 'b', true, { pb: 1 }) + vl(150, 194, 211) + relayCoil(150, 228, 'Ry', true) + vl(150, 245, 262);
      s += vl(360, 40, 90) + contact(360, 90, 'a', true, { c: C.orange }) + vl(360, 134, 211) + lamp(360, 228, 'RL', true, C.red) + vl(360, 245, 262);
      s += t(128, 88, 'PB1', { a: 'e', b: 1 }) + sub(128, 106, '기동 · 손 뗌', { a: 'e' });
      s += t(256, 84, 'Ry-a', { b: 1, c: C.orange }) + sub(256, 102, '자기유지 접점', { a: 's', c: C.orange, b: 1 });
      s += t(126, 168, 'PB2', { a: 'e', b: 1 }) + sub(126, 186, '정지', { a: 'e' });
      s += t(376, 112, 'Ry-a', { b: 1 }) + t(386, 228, '켜짐', { b: 1, c: C.red, size: 14 });
      s += t(466, 18, '━ 전류가 흐르는 길', { a: 'e', size: 13, c: C.orange, b: 1 });
      return F.svg(480, 280, s);
    } },

  interlock: {
    cap: '인터록 — PB1 로 Ry1 이 먼저 동작하면 Ry1-b 가 열려 Ry2 쪽을 막는다 (먼저 누른 쪽 우선)',
    draw: function () {
      var s = glow([[40, 40], [310, 40]]) + glow([[90, 40], [90, 262]]) + glow([[310, 40], [310, 262]]) + glow([[40, 262], [310, 262]]);
      s += line(40, 40, 450, 40, { w: 2 }) + line(40, 262, 450, 262, { w: 2 }) + t(34, 40, '+', { a: 'e', b: 1 }) + t(34, 262, '−', { a: 'e', b: 1 });
      s += vl(90, 40, 60) + contact(90, 60, 'a', true, { pb: 1, c: C.orange }) + vl(90, 104, 130) + contact(90, 130, 'b', true, { c: C.orange }) + vl(90, 174, 211) + relayCoil(90, 228, 'Ry1', true) + vl(90, 245, 262);
      s += vl(190, 40, 60) + contact(190, 60, 'a', false, { pb: 1 }) + vl(190, 104, 130) + contact(190, 130, 'b', false, { c: C.red }) + vl(190, 174, 211) + relayCoil(190, 228, 'Ry2', false) + vl(190, 245, 262);
      s += vl(310, 40, 90) + contact(310, 90, 'a', true, { c: C.orange }) + vl(310, 134, 211) + lamp(310, 228, 'RL', true, C.red) + vl(310, 245, 262);
      s += vl(410, 40, 90) + contact(410, 90, 'a', false) + vl(410, 134, 211) + lamp(410, 228, 'GL', false) + vl(410, 245, 262);
      s += t(76, 76, 'PB1', { a: 'e', b: 1, size: 15 }) + sub(76, 94, '누르는 중', { a: 'e', c: C.orange, b: 1 });
      s += t(106, 152, 'Ry2-b', { b: 1, size: 15 });
      s += t(176, 76, 'PB2', { a: 'e', b: 1, size: 15 });
      s += t(210, 150, 'Ry1-b', { b: 1, size: 15, c: C.red }) + sub(210, 168, '열려서 막음', { a: 's', c: C.red, b: 1 });
      s += t(326, 112, 'Ry1-a', { b: 1, size: 15 }) + t(426, 112, 'Ry2-a', { b: 1, size: 15 });
      s += t(466, 18, '━ 전류가 흐르는 길', { a: 'e', size: 13, c: C.orange, b: 1 });
      return F.svg(480, 280, s);
    } },

  timeChart: {
    cap: '타임차트 — 지연동작은 설정 시간 뒤에 켜지고, 일정시간동작은 바로 켜졌다가 설정 시간 뒤에 꺼진다',
    draw: function () {
      var s = line(160, 22, 160, 214, { c: C.grayM, w: 1.2, dash: '4 4' }) + line(300, 22, 300, 214, { c: C.grayM, w: 1.2, dash: '4 4' });
      s += t(14, 50, '푸시버튼', { b: 1, size: 15 }) + t(14, 120, '지연동작', { b: 1, size: 15, c: C.orange }) + t(14, 190, '일정시간동작', { b: 1, size: 15, c: C.green });
      s += poly([[120, 60], [160, 60], [160, 34], [184, 34], [184, 60], [460, 60]], { w: 2.4 });
      s += poly([[120, 130], [300, 130], [300, 104], [460, 104]], { c: C.orange, w: 3 });
      s += poly([[120, 200], [160, 200], [160, 174], [300, 174], [300, 200], [460, 200]], { c: C.green, w: 3 });
      s += sub(172, 18, '누름') + t(380, 90, '늦게 켜짐', { a: 'm', b: 1, c: C.orange, size: 14, ans: true });
      s += t(230, 160, '동시에 켜짐', { a: 'm', b: 1, c: C.green, size: 14, ans: true }) + t(380, 186, '늦게 꺼짐', { a: 'm', b: 1, c: C.green, size: 14, ans: true });
      s += F.dim(160, 234, 300, 234, '설정 시간', { c: C.sub, size: 13 });
      return F.svg(480, 250, s);
    } },

  cycle: {
    cap: '냉동사이클 — 압축기 → 응축기 → 팽창밸브 → 증발기 (빨강 고압 · 파랑 저압)',
    draw: function () {
      var s = '';
      s += arrow(132, 206, 132, 96, { c: C.red, w: 3, flow: 1 }) + arrow(194, 66, 288, 66, { c: C.red, w: 3, flow: 1 });
      s += arrow(350, 94, 350, 204, { c: C.blue, w: 3, flow: 1 }) + arrow(288, 234, 194, 234, { c: C.blue, w: 3, flow: 1 });
      var B = [[72, 40, '응축기'], [290, 40, '팽창밸브'], [72, 208, '압축기'], [290, 208, '증발기']];
      B.forEach(function (b) { s += box(b[0], b[1], 120, 52, { fill: '#fff', c: C.ink, w: 2, label: b[2], size: 17, ans: true }); });
      s += t(140, 150, '고압가스', { b: 1, c: C.red, size: 14, ans: true }) + t(241, 50, '고압액', { a: 'm', b: 1, c: C.red, size: 14, ans: true });
      s += t(342, 150, '저압액', { a: 'e', b: 1, c: C.blue, size: 14, ans: true }) + t(241, 252, '저압가스', { a: 'm', b: 1, c: C.blue, size: 14, ans: true });
      s += arrow(70, 66, 20, 66, { c: C.red, w: 2.4 }) + t(40, 96, '열 방출', { a: 'm', size: 13, c: C.red, b: 1 });
      s += arrow(462, 234, 414, 234, { c: C.blue, w: 2.4 }) + t(440, 206, '열 흡수\n(냉방)', { a: 'm', size: 13, c: C.blue, b: 1 });
      s += t(241, 150, '냉매 순환', { a: 'm', size: 14, c: C.sub });
      return F.svg(480, 276, s);
    } },

  parts: {
    cap: '냉동 부속기기의 자리 — 응축기 → 수액기 → 필터 드라이어 → 전자밸브 → 사이트글라스 → 팽창밸브 → 증발기',
    draw: function () {
      var s = box(14, 44, 88, 50, { fill: C.grayL, c: C.ink, label: '응축기', size: 15 });
      s += route([[102, 69], [452, 69], [452, 176], [360, 176]], { c: C.red, w: 3 });
      s += route([[330, 176], [200, 176]], { c: C.red, w: 3 }) + route([[160, 176], [104, 176]], { c: C.blue, w: 3 });
      s += box(150, 38, 40, 64, { fill: C.blueL, c: C.blue, r: 16, w: 2 }) + rect(154, 72, 32, 26, C.blue, { r: 10 });
      s += t(170, 122, '수액기', { a: 'm', b: 1, c: C.blue }) + sub(170, 141, '액냉매 일시 저장', { c: C.blue, ans: true });
      s += box(258, 60, 60, 18, { fill: C.greenL, c: C.green, r: 9, w: 2 });
      s += t(288, 100, '필터 드라이어', { a: 'm', b: 1, c: C.green }) + sub(288, 119, '수분 · 이물질 제거', { c: C.green, ans: true });
      s += valve(376, 176, 1.1, { c: C.orange }) + line(376, 176, 376, 156, { c: C.orange, w: 2 }) + box(362, 140, 28, 18, { fill: C.orangeL, c: C.orange, r: 3 });
      s += t(376, 208, '전자밸브', { a: 'm', b: 1, c: C.orange }) + t(376, 228, '(S.V)', { a: 'm', b: 1, size: 14, c: C.orange, ans: true });
      s += sub(376, 246, '전기로 여닫아 흐름 통제', { c: C.orange, ans: true });
      s += F.circle(280, 176, 11, { fill: '#fff', c: C.ink, w: 2 }) + F.circle(280, 176, 5, { fill: C.blueL, c: C.blue, w: 1 });
      s += t(280, 206, '사이트글라스', { a: 'm', b: 1, size: 14 }) + sub(280, 224, '(액면계)');
      s += valve(180, 176, 1) + t(180, 206, '팽창밸브', { a: 'm', b: 1, size: 14 });
      s += box(14, 152, 88, 50, { fill: C.grayL, c: C.ink, label: '증발기', size: 15 });
      return F.svg(480, 262, s);
    } },

  term: {
    cap: '출력 단자 — COMP 압축기 모터 · CFM 응축기 팬 모터 · EFM 증발기 팬 모터 · S.V 전자밸브',
    draw: function () { return termDraw(false); } },

  termCode: {
    cap: '출력 단자 — 네 단자가 각각 무엇을 돌리는지',
    draw: function () { return termDraw(true); } },

  ground: {
    cap: '접지 — 누전된 전류를 땅으로 흘려 보내 감전·화재를 막는다 (화재의 원인이 아니라 예방책)',
    draw: function () {
      var s = line(14, 214, 466, 214, { w: 2 });
      for (var x = 20; x < 466; x += 14) s += line(x, 214, x - 8, 224, { c: C.sub, w: 1 });
      s += box(150, 70, 140, 130, { fill: C.grayL, c: C.ink, r: 8, w: 2.2 }) + callout(290, 90, 330, 60, '금속 외함', { b: 1 });
      s += route([[14, 110], [170, 110], [196, 110]], { c: C.ink, w: 2 }) + t(14, 96, '전선', { size: 13, c: C.sub });
      s += line(190, 100, 206, 120, { c: C.red, w: 2.6 }) + line(206, 100, 190, 120, { c: C.red, w: 2.6 }) + t(200, 138, '누전', { a: 'm', b: 1, c: C.red });
      s += route([[290, 180], [360, 180], [360, 200]], { c: C.green, w: 3, flow: 1 });
      s += line(344, 204, 376, 204, { c: C.green, w: 2.6 }) + line(350, 210, 370, 210, { c: C.green, w: 2.2 }) + line(356, 216, 364, 216, { c: C.green, w: 2 });
      s += t(372, 172, '접지선', { b: 1, c: C.green, ans: true }) + t(466, 196, '전류가 땅으로', { a: 'e', b: 1, c: C.green, size: 14 });
      s += person(90, 165, 1.2) + sub(90, 240, '감전 예방', { c: C.green, b: 1 });
      return F.svg(480, 254, s);
    } }


  };
})();
