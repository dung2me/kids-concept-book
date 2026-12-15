// 7세판 5. 조각조각 이어 쓰기 (오카자키 조각) — 마법 펜 → 종이 길 → (바뀌는 장면) → 몸속 지퍼. 5장면
LESSONS[4] = {
  scene: 'k7_pieces', law: '조금씩 이어 그어요', title: '마법 펜으로 쭉 긋기와 조각 긋기',
  cam: [0, 3.4, 6.6], tgt: [0, .2, 0], fit: 1.4, T: 25.5,
  story: '지난번엔 새 블록이 꼬리 쪽으로만 붙었지요? 오늘은 주황 화살표 쪽으로만 그어지는 마법 펜이 나와요.',
  watch: [
    ['마법 펜은 주황 화살표 쪽으로만 그어져요. 보리 펜은 오른쪽, 두리 펜은 왼쪽!', 9, '🔍 「두리 펜」을 누르면 반대쪽으로는 안 그어지는 게 천천히 되풀이돼요'],
    ['종이 길이 오른쪽으로 펼쳐져요. 보리는 쭉! 두리 펜은 왼쪽으로만 그어져서 조금 긋고, 옮겨서 또 조금!', 14],
    ['두리가 조각을 긋는 순간과 꿀이가 노란 테이프로 찰싹 붙이는 순간을 크게 봐요.', 14, '🔍 「테이프 찰싹」을 누르면 틈을 이어 붙이는 순간이 천천히 되풀이돼요'],
    ['종이 길이 일어서서 몸속으로! 빨간 선은 쭉 이어진 새 줄, 파란 조각은 조각조각 새 줄, 노란 테이프는 노란 붙이는 친구예요.', 12, '🔍 「바뀌는 순간」을 누르면 종이 길이 몸속 블록 줄로 바뀌는 게 천천히 되풀이돼요'],
    ['몸속에서도 똑같아요! 지퍼가 열리면 빨간 쪽은 쭉, 파란 쪽은 조각조각. 노란 친구가 찰싹!', 13.5, '🔍 「조각 만들기」를 누르면 짧은 조각이 생기는 순간이 천천히 되풀이돼요'],
  ],
  q: '두리는 파란 선을 어떻게 그었나요?',
  choices: [['🧩', '조금씩 끊어서요!'], ['➖', '한 번에 쭉 그었어요!'], ['🙅', '하나도 안 그었어요!']], answer: 0,
  hint: '두리 펜은 왼쪽으로만 그어져요. 종이는 오른쪽으로 펼쳐지니 조금씩 끊어서 그었어요.',
  q2: '몸속 파란 조각 사이 틈은 누가 이어요?',
  choices2: [['🩹', '노란 붙이는 친구!'], ['💨', '바람이 붙여 줘요!'], ['🙈', '틈은 그냥 내버려 둬요!']], answer2: 0,
  hint2: '꿀이의 노란 테이프가 몸속에서는 노란 붙이는 친구로 바뀌었지요?',
  kid: '노란 붙이는 친구가 찰싹!',
  name: { kid: '조각조각 이어 쓰기', term: '오카자키 조각', what: '반대쪽 줄은 한쪽으로만 써지는 펜 때문에 한 번에 못 쓰고, 짧은 조각으로 나눠 쓴 뒤 붙이는 친구가 이어 붙여요.' },
  habit: '찢어진 그림은 버리지 말고 테이프로 이어 붙여요.',
  adult: '어른용 · 오카자키 조각: DNA 중합효소는 5′→3′으로만 합성하므로(=한쪽으로만 그어지는 마법 펜), 복제 분기점이 나아가는 방향과 반대인 지연 가닥은 RNA 프라이머에서 시작한 짧은 조각(진핵 약 100~200 뉴클레오타이드)으로 만들어지고, 프라이머 제거 후 DNA 연결효소(리가아제)가 틈을 잇는다. 선도 가닥은 연속 합성. 색 짝: 빨간 선 = 선도 가닥, 파란 조각 = 지연 가닥(오카자키 조각), 노란 테이프 = 리가아제, 펼쳐지는 종이 = 열리는 복제 분기점.',
};

SCENES.k7_pieces = (g) => {
  const I = new THREE.Group(), S = new THREE.Group(), M = new THREE.Group(), B = new THREE.Group(); g.add(I, S, M, B);
  const RED = '#ef4444', BLU = '#3b82f6', YEL = '#facc15', ORANGE = '#f97316';
  const crayon = c => { const k = new THREE.Group(), tip = mesh(new THREE.ConeGeometry(.08, .18, 12), c, 0, .09, 0); tip.rotation.x = Math.PI; k.add(tip, cyl(.08, .08, .6, c, 0, .48, 0), cyl(.085, .085, .25, '#ffffff', 0, .55, 0)); k.rotation.z = -.4; return k; };
  const penArrow = right => { const a = arrow(.7, ORANGE); a.rotation.z = right ? Math.PI / 2 : -Math.PI / 2; return a; };

  // ── ① 마법 펜 소개 ──
  I.add(floor(9.6, 4.6, '#bbf7d0'), box(6.4, .03, 2.2, '#ffffff', 0, .02, 0));
  const iB = animal('bear', '#c68642', .8), iD = animal('rabbit', '#f5f5f4', .8); I.add(iB, iD);
  const ipB = crayon(RED), ipD = crayon(BLU); ipD.rotation.z = .4; I.add(ipB, ipD);
  const iaB = penArrow(true), iaD = penArrow(false); I.add(iaB, iaD);
  const ilB = rod(.06, RED), ilD = rod(.06, BLU); I.add(ilB, ilD);
  const iNo = label('안 그어져요!', .42, '#fecaca'), iOk = label('왼쪽으로는 쓱!', .42, '#bfdbfe'); I.add(iNo, iOk);
  const intro = t => {
    const nm = K7B.naming();
    const bx = lerp(-2.6, 2.4, seg(t, .4, 3.0));
    ipB.position.set(bx, .02, -.55); stick(ilB, V(-2.6, .05, -.55), V(bx, .05, -.55)); ilB.visible = bx > -2.55;
    iB.position.set(bx, 0, -1.35); iB.rotation.y = Math.PI / 2; waddle(iB, t, t > .4 && t < 3 ? 1 : .12);
    iaB.position.set(bx + .3, .9, -.55);
    // 두리: 오른쪽으로 밀어 보지만 안 그어지고(흔들), 왼쪽으로는 그어져요
    let dx;
    if (t < 3.4) dx = .4; else if (t < 5.2) dx = lerp(.4, 1.3, seg(t, 3.4, 4.4)) - .9 * seg(t, 4.6, 5.2); else dx = lerp(.4, -2.2, seg(t, 5.6, 7.8));
    const shake = t > 4.0 && t < 4.7 ? .07 * Math.sin(t * 50) : 0;
    ipD.position.set(dx + shake, .02, .55); iD.position.set(dx, 0, 1.35); iD.rotation.y = t > 5.4 ? -Math.PI / 2 : Math.PI / 2; waddle(iD, t, .3);
    stick(ilD, V(.4, .05, .55), V(Math.min(.4, dx), .05, .55)); ilD.visible = t > 5.7;
    iaD.position.set(dx - .3, .9, .55);
    iNo.visible = t > 4.0 && t < 5.4 && !nm; iNo.position.set(1.0, 1.7, .55);
    iOk.visible = t > 6 && !nm; iOk.position.set(-.8, 1.7, .55);
  };

  // ── ② 종이 길 ──
  S.add(floor(9.6, 4.6, '#bbf7d0'));
  const paper = box(1, .03, 2.0, '#ffffff', 0, .02, 0); S.add(paper);
  const roll = new THREE.Group(), rc = cyl(.22, .22, 2.0, '#fef3c7'); rc.rotation.x = Math.PI / 2; roll.add(rc, box(.05, .46, .05, '#f59e0b', 0, 0, 1.01)); S.add(roll);
  const ZB = -.55, ZD = .55, PIECE = [[-3.5, -1.7], [-1.5, .3], [.5, 2.3]], DRAWT = [[3.5, 4.7], [6.6, 7.8], [9.6, 10.8]], GAPS = [-1.6, .4], GLUE = [11.6, 12.6];
  const lineB = rod(.06, RED); S.add(lineB);
  const pcs = PIECE.map(() => { const r = rod(.06, BLU); S.add(r); return r; });
  const tapes = GAPS.map(x => { const b = box(.42, .05, .3, YEL, x, .05, ZD); S.add(b); return b; });
  const crB = crayon(RED), crD = crayon(BLU); crD.rotation.z = .4; S.add(crB, crD);
  const P = { bori: animal('bear', '#c68642', .75), duri: animal('rabbit', '#f5f5f4', .75), ggul: animal('pig', '#f9a8d4', .75) };
  Object.values(P).forEach(a => S.add(a));
  const arB = penArrow(true), arD = penArrow(false); S.add(arB, arD);
  const lB = label('쭉!', .46, '#fecaca'), lD = label('조금씩', .44, '#bfdbfe'), lG = label('찰싹!', .46, '#fde047'); S.add(lB, lD, lG);
  const flS = K7B.flash(); S.add(flS);
  const DURIP = [[0, -3.2, 1.25], [1.2, -3.2, 1.25], [3.5, -1.7, 1.25], [4.7, -3.5, 1.25], [6.6, .3, 1.25], [7.8, -1.5, 1.25], [9.6, 2.3, 1.25], [10.8, .5, 1.25]];
  const GGULP = [[0, -4.8, 1.55], [10.6, -4.8, 1.55], [11.4, -1.6, 1.15], [11.9, -1.6, 1.15], [12.4, .4, 1.15]];
  const story = (t, ph) => {
    const nm = K7B.naming(), E = Math.min(3.6, -3.6 + .65 * t);
    paper.scale.x = E + 3.6 + .01; paper.position.x = (E - 3.6) / 2;
    roll.position.set(E, .22, 0); roll.rotation.z = -(E + 3.6) / .22; roll.visible = E < 3.59;
    const bx = Math.max(-3.49, E - .35);
    stick(lineB, V(-3.5, .05, ZB), V(bx, .05, ZB)); lineB.visible = bx > -3.45;
    P.bori.position.set(bx, 0, ZB - .8); P.bori.rotation.y = Math.PI / 2; waddle(P.bori, t, E < 3.59 ? 1 : .12);
    crB.position.set(bx, .02, ZB);
    let drawing = -1;
    pcs.forEach((r, k) => {
      const [l, rr] = PIECE[k], [d0, d1] = DRAWT[k], p = clamp((t - d0) / (d1 - d0), 0, 1), cur = lerp(rr, l, p);
      r.visible = t > d0 + .02; if (r.visible) stick(r, V(rr, .05, ZD), V(cur, .05, ZD));
      if (t >= d0 && t < d1) drawing = k;
    });
    const w = K7B.place(P.duri, t, DURIP, Math.PI / 2);
    crD.position.set(w.x, .02, ZD); crD.rotation.z = drawing >= 0 ? .4 : -.4;
    P.ggul.visible = t > 10.5; K7B.place(P.ggul, t, GGULP, Math.PI / 2);
    tapes.forEach((b, k) => { const s = seg(t, GLUE[k], GLUE[k] + .3); b.visible = s > 0; b.scale.setScalar(Math.max(.01, s)); });
    let gk = -1; GLUE.forEach((tg, k) => { if (t >= tg) gk = k; });
    if (gk >= 0) K7B.pop(flS, t, GLUE[gk], V(GAPS[gk], .1, ZD)); else flS.visible = false;
    lG.visible = gk >= 0 && t - GLUE[gk] < 1 && !nm; if (gk >= 0) lG.position.set(GAPS[gk], 1.6, ZD);
    lB.visible = t > .8 && t < 11 && !nm; lB.position.set(bx + .2, 1.4, ZB - .8);
    lD.visible = drawing >= 0 && !nm && ph !== 3; lD.position.set(w.x, 1.5, ZD + .7);
    arB.visible = t < 11 && t > .8; arB.position.set(bx + .35, .7, ZB);
    arD.visible = drawing >= 0; arD.position.set(w.x - .35, .7, ZD);
  };

  // ── 몸속 장면 공통: 지퍼 + 색 띠 (빨간 띠 = 보리 선, 파란 띠 = 두리 조각, 노란 친구 = 테이프) ──
  const n = 10, X = i => -2.88 + .64 * i, TT = 'ATGCATGGCA', TB = [...TT].map(c => PAIR[c]).join('');
  const PCS = [[0, 1, 2], [3, 4, 5], [6, 7, 8, 9]], pieceOf = i => PCS.findIndex(p => p.includes(i));
  const GAPX = [(X(2) + X(3)) / 2, (X(5) + X(6)) / 2];
  const band = (c, w) => { const b = box(w, .62, .05, c, 0, 0, -.3); setOpacity(b, .55); return b; };
  function makeBody(G) {
    const top = [...TT].map(c => { const k = toyCar(c); G.add(k); return k; });
    const bot = [...TB].map(c => { const k = toyCar(c); k.rotation.z = Math.PI; G.add(k); return k; });
    const lead = [...TB].map(c => { const k = toyCar(PAIR[c]); G.add(k); return k; });
    const lag = [...TT].map(c => { const k = toyCar(PAIR[c]); k.rotation.z = Math.PI; G.add(k); return k; });
    const redBand = band(RED, 1); G.add(redBand);
    const bluBands = PCS.map(() => { const b = band(BLU, 1); G.add(b); return b; });
    const glue = critter(.3, YEL, { eyeY: .45 }); G.add(glue);
    return { top, bot, lead, lag, redBand, bluBands, glue };
  }
  // 띠를 x1~x2 사이에 놓기
  const setBand = (b, x1, x2, y) => { b.visible = x2 - x1 > .05; b.scale.x = Math.max(.01, x2 - x1); b.position.set((x1 + x2) / 2, y, -.3); };

  // ── ④ 바뀌는 장면: 다 그은 종이 길이 일어서며 몸속 블록 줄로 ──
  const pg = new THREE.Group(); M.add(pg);   // 종이 (눕혀진 상태 → 세워짐)
  const mPaper = box(7.2, .03, 2.0, '#ffffff', 0, 0, 0); pg.add(mPaper);
  // 선과 테이프는 종이 앞뒤 양쪽으로 보이게(일어설 때 종이가 뒤집혀도 보여요)
  const mRed = rod(.07, RED); stick(mRed, V(-3.2, 0, -.45), V(3.2, 0, -.45)); pg.add(mRed);
  const mBlu = PIECE.map(([l, r]) => { const m = rod(.07, BLU); stick(m, V(l + .2, 0, .45), V(r - .2, 0, .45)); pg.add(m); return m; });
  const mTape = GAPS.map(x => box(.42, .14, .3, YEL, x, 0, .45)); mTape.forEach(m => pg.add(m));
  const mFloor = floor(9.6, 4.6, '#bbf7d0'); mFloor.position.y = -1.6; M.add(mFloor);
  const mRoom = mesh(new THREE.CircleGeometry(3.9, 48), '#fce7f3', 0, 0, -1.7); M.add(mRoom);
  const MB = makeBody(M);
  const mL1 = label('빨간 선 = 쭉 새 줄', .38, '#fecaca'), mL2 = label('파란 조각 = 조각조각', .38, '#bfdbfe'); M.add(mL1, mL2);
  const bridge = t => {
    const nm = K7B.naming(), up = seg(t, 1.2, 3.6), f = seg(t, 3.6, 6.2), cars = seg(t, 4.2, 7.0);
    pg.rotation.x = -Math.PI / 2 * up; pg.position.set(0, -.08 * up, .05 * up);
    pg.visible = f < .99; setOpacity(pg, 1 - f);
    mFloor.visible = up < .99; setOpacity(mFloor, 1 - up);
    mRoom.visible = up > .01; setOpacity(mRoom, up);
    // 몸속 블록: 위아래 바탕 줄 + 빨간 띠 위 새 줄(쭉) + 파란 띠 위 새 조각들, 노란 테이프 → 노란 친구
    for (let i = 0; i < n; i++) {
      MB.top[i].position.set(X(i), 1.15, 0); MB.bot[i].position.set(X(i), -1.15, 0);
      const k = seg(t, 4.2 + i * .12, 4.8 + i * .12);
      [MB.top[i], MB.bot[i]].forEach(c => { c.visible = k > .01; setOpacity(c, k); });
      MB.lead[i].position.set(X(i), -.4, 0); MB.lead[i].visible = cars > .01; setOpacity(MB.lead[i], cars);
      const pk = pieceOf(i), sh = pk === 0 ? -.12 * (1 - seg(t, 8.4, 8.8)) : pk === 2 ? .12 * (1 - seg(t, 9.2, 9.6)) : 0;
      MB.lag[i].position.set(X(i) + sh, .4, 0); MB.lag[i].visible = cars > .01; setOpacity(MB.lag[i], cars);
    }
    setBand(MB.redBand, X(0) - .32, X(9) + .32, -.4); setOpacity(MB.redBand, .55 * Math.max(cars, f));
    MB.bluBands.forEach((b, k) => { const p = PCS[k]; setBand(b, X(p[0]) - .28, X(p[p.length - 1]) + .28, .4); setOpacity(b, .55 * Math.max(cars, f)); });
    MB.glue.visible = t > 7.2; const gk = seg(t, 7.6, 9.0);
    MB.glue.position.set(GAPX[0], .95, .45); MB.glue.scale.setScalar(Math.max(.01, seg(t, 7.2, 7.7))); wobble(MB.glue, t, 1);
    void gk;
    mL1.visible = t > 6.6 && t < 11.5 && !nm; mL1.position.set(-.4, -2.05, .3);
    mL2.visible = t > 6.6 && t < 11.5 && !nm; mL2.position.set(-.4, 2.05, .3);
  };

  // ── ⑤ 몸속: 지퍼가 열리며 베껴 쓰기 ──
  K7B.room(B, 0);
  const roomL = label('몸속 세포 방', .36, '#be185d'); roomL.position.set(-2.2, 2.5, -1.6); B.add(roomL);
  const BB = makeBody(B);
  const F = t => Math.min(3.6, -3.4 + .7 * t);
  const pStart = PCS.map(p => (X(p[p.length - 1]) + .45 + 3.4) / .7);
  const GT = [11.6, 12.5];
  const zip = critter(.36, '#f472b6', { eyeY: .45 }); B.add(zip);
  const bL = label('쭉!', .44, '#fecaca'), pL = label('조각조각', .42, '#bfdbfe'), gL = label('찰싹!', .46, '#fde047'); B.add(bL, pL, gL);
  const flB = K7B.flash(); B.add(flB);
  const body = (t) => {
    const nm = K7B.naming(), f = F(t);
    roomL.visible = t < 2.5 && !nm;
    let newestLead = -1, newestLag = -1, leadMax = -9;
    const pieceMin = PCS.map(() => 99), pieceMax = PCS.map(() => -99);
    for (let i = 0; i < n; i++) {
      const o = ease(clamp((f - X(i)) / .7, 0, 1)), yT = lerp(.375, 1.15, o);
      BB.top[i].position.set(X(i), yT, 0); BB.bot[i].position.set(X(i), -yT, 0);
      const tl = (X(i) + .35 + 3.4) / .7, kl = seg(t, tl, tl + .45);
      BB.lead[i].visible = t > tl; BB.lead[i].position.set(X(i), lerp(-2.0, -.4, kl), lerp(.8, 0, kl)); if (t > tl) newestLead = i;
      if (kl >= 1) leadMax = Math.max(leadMax, X(i));
      const pk = pieceOf(i), p = PCS[pk], order = p.length - 1 - p.indexOf(i), ta = pStart[pk] + .35 * order, ka = seg(t, ta, ta + .45);
      const shift = pk === 0 ? -.12 * (1 - seg(t, GT[0], GT[0] + .3)) : pk === 2 ? .12 * (1 - seg(t, GT[1], GT[1] + .3)) : 0;
      BB.lag[i].visible = t > ta; BB.lag[i].position.set(X(i) + shift, lerp(2.0, .4, ka), lerp(.8, 0, ka)); if (t > ta && t < ta + 1.2) newestLag = i;
      if (ka >= 1) { pieceMin[pk] = Math.min(pieceMin[pk], X(i) + shift); pieceMax[pk] = Math.max(pieceMax[pk], X(i) + shift); }
    }
    // 색 띠가 새 블록을 따라 자라요 (빨간 = 쭉, 파란 = 조각)
    if (leadMax > -9) setBand(BB.redBand, X(0) - .32, leadMax + .32, -.4); else BB.redBand.visible = false;
    BB.bluBands.forEach((b, k) => { if (pieceMax[k] > -99) setBand(b, pieceMin[k] - .28, pieceMax[k] + .28, .4); else b.visible = false; });
    zip.position.set(f + .25, 0, -.35); zip.visible = f < 3.5; wobble(zip, t, 1.5);
    const gx = t < GT[0] ? lerp(-4.3, GAPX[0], seg(t, 10.6, GT[0])) : lerp(GAPX[0], GAPX[1], seg(t, GT[0] + .2, GT[1]));
    BB.glue.visible = t > 10.5; BB.glue.position.set(gx, .95, .35); wobble(BB.glue, t, 1);
    let gk = -1; GT.forEach((tg, k) => { if (t >= tg) gk = k; });
    if (gk >= 0) K7B.pop(flB, t, GT[gk], V(GAPX[gk], .4, .2)); else flB.visible = false;
    gL.visible = gk >= 0 && t - GT[gk] < 1 && !nm; if (gk >= 0) gL.position.set(GAPX[gk], 1.95, 0);
    bL.visible = newestLead >= 0 && t < 10.5 && !nm; if (bL.visible) bL.position.set(X(newestLead) + .2, -1.95, .3);
    pL.visible = newestLag >= 0 && !gL.visible && !nm; if (pL.visible) pL.position.set(X(newestLag), 2.0, .3);
  };

  const BRT = 12; // ph0: 앞 12초 = 바뀌는 장면, 뒤 = 몸속
  const draw = (t, ph) => {
    const which = ph === 0 ? (t < BRT ? 'M' : 'B') : ph === 1 ? 'I' : ph <= 3 ? 'S' : ph === 4 ? 'M' : 'B';
    I.visible = which === 'I'; S.visible = which === 'S'; M.visible = which === 'M'; B.visible = which === 'B';
    if (which === 'I') intro(t); else if (which === 'S') story(t, ph); else if (which === 'M') bridge(t); else body(ph === 0 ? t - BRT : t);
  };
  const penS = ['🔍 두리 펜', [.6, .3, .55], 2.8, '두리 펜은 오른쪽으로는 안 그어지고, 왼쪽으로만 쓱!', [0, .8], { loop: [3.3, 7.0], slow: .5 }];
  const duriS = ['🔍 두리 조각', crD, 3.0, '두리 펜은 왼쪽으로만 그어져서 조금씩 끊어 그어요', [0, .7], { loop: [6.4, 8.0], slow: .5 }];
  const tapeS = ['🔍 테이프 찰싹', [GAPS[0], .1, ZD], 2.8, '꿀이가 틈을 노란 테이프로 찰싹 이어 붙여요', [0, .75], { loop: [11.0, 12.2], slow: .5 }];
  const morphS = ['🔍 바뀌는 순간', [0, 0, 0], 7.6, '종이 길이 일어서서 몸속 블록 줄로! 색이 똑같아요', null, { loop: [1.0, 7.4], slow: .5 }];
  const gluePairS = ['🔍 노란 친구', [GAPX[0], .6, 0], 3.0, '노란 테이프가 노란 붙이는 친구로 바뀌었어요', null, { loop: [6.8, 9.6], slow: .5 }];
  const pieceS = ['🔍 조각 만들기', [X(4), .45, 0], 3.4, '파란 쪽 줄은 짧은 조각을 거꾸로 만들어요', null, { loop: [5.8, 7.4], slow: .5 }];
  const glueS = ['🔍 붙이는 친구', [GAPX[0], .5, 0], 3.2, '노란 친구가 조각 사이 틈을 찰싹 붙여요', null, { loop: [10.8, 12.0], slow: .5 }];
  draw.spots = {
    1: [penS],
    2: [duriS, tapeS],
    3: [duriS, tapeS],
    4: [morphS, gluePairS],
    5: [pieceS, glueS],
    0: [morphS, gluePairS, ['🔍 몸속 찰싹', glueS[1], 3.2, glueS[3], null, { loop: [22.8, 24.0], slow: .5 }]],
  };
  draw.cam = {
    1: [[3.4, 0], [7.8, -1]],
    3: [[3.3, 0], [5.0, -1], [11.0, 1], [13.2, -1]],
    4: [[1.0, 0], [6.6, -1], [7.4, 1], [10.4, -1]],
    5: [[5.6, 0], [7.6, -1], [10.9, 1], [12.9, -1]],
    0: [[1.0, 0], [6.6, -1], [7.4, 1], [10.4, -1], [22.9, 2], [25.0, -1]],
  };
  return draw;
};
