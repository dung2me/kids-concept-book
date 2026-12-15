// 6. 텔로미어 : 끝이 조금씩 닳아요
LESSONS[5] = {
  scene: 'b2_telo', law: '끝이 조금씩 닳아요', title: 'DNA 기차 끝의 은색 마개',
  cam: [0, .4, 7.6], tgt: [0, 0, 0], fit: 1.15, T: 12,
  story: '지난번엔 반대 줄을 조각조각 썼지요? 이번엔 DNA 기차의 맨 끝을 봐요.',
  watch: [
    ['베껴 쓸 때마다 기차 양 끝의 은색 마개 칸이 하나씩 줄어요.', 11],
    ['다시 크게 봐요! 맨 끝에서 발판을 치우면, 그 자리는 붙일 곳이 없어 비어요.', 11, '🔍 「맨 끝」을 누르면 빈자리가 생기는 순간이 천천히 되풀이돼요!'],
    ['신발끈 끝 마개처럼, 은색 마개 칸이 안쪽 중요한 칸을 지켜 줘요.', 10],
  ],
  q: '베껴 쓸 때마다 마개 칸은 어떻게 됐나요?',
  choices: [['✂️', '조금씩 짧아져요!'], ['📈', '점점 더 길어져요!'], ['🟰', '늘 그대로 있어요!']], answer: 0,
  hint: '은색 칸이 몇 개 남았는지 세어 봐요.',
  q2: '왜 끝이 조금씩 짧아질까요?',
  choices2: [['🧩', '끝엔 자리가 없어서!'], ['🏋️', '마개가 무거워 떨어져서!'], ['🌬️', '바람이 마개를 불어서!']], answer2: 0,
  hint2: '맨 끝에서는 발판을 치운 자리에 새 칸을 걸 고리가 없어요.',
  kid: '끝엔 자리가 없어서!',
  name: { term: '텔로미어', what: 'DNA 기차 양 끝의 마개 칸이에요. 베낄 때마다 조금씩 짧아지지만, 안쪽 중요한 칸을 지켜 줘요!' },
  habit: '신발끈은 밟지 않게 꼭 묶어요. 끝 마개가 닳으면 끈이 풀려요!',
  adult: '어른용 · 말단 복제 문제: 지연 가닥 끝의 마지막 RNA 프라이머가 제거된 자리는 이어 붙일 3′-OH가 없어 채워지지 않으므로 염색체 말단이 복제 때마다 짧아진다. 사람 텔로미어는 TTAGGG 반복으로 이를 완충하며, 일정 길이 이하가 되면 세포는 분열을 멈춘다(헤이플릭 한계). 줄기세포 등은 텔로머레이스로 텔로미어를 늘린다.',
};

SCENES.b2_telo = (g, ctx) => {
  const SIL = '#94a3b8', PUR = '#c4b5fd', TEL = 'TTAGGG';
  // ── 장면 1·요약: 양 끝에 마개가 있는 긴 DNA 기차 ──
  const g1 = new THREE.Group(); g.add(g1);
  const N = 16, s = .75, gap = CAR_GAP * s, X = i => -(N - 1) * gap / 2 + i * gap;
  const isTel = i => i < 4 || i >= N - 4;
  const mid = 'GACTCGATCA ATGC'.replace(/ /g, '');
  const topSeq = Array.from({ length: N }, (_, i) => isTel(i) ? TEL[i % 6] : mid[i % mid.length]);
  const D = topSeq.map((b, i) => {
    const a = nucCar(b, { s, body: isTel(i) ? SIL : PUR }), c = nucCar(PAIR[b], { s, body: isTel(i) ? SIL : PUR });
    a.position.set(X(i), .465, 0); c.position.set(X(i), -.465, 0); c.rotation.z = Math.PI; g1.add(a, c); return [a, c];
  });
  const roundOf = i => i < 4 ? i + 1 : i >= N - 4 ? N - i : 99;
  const scan = critter(.55, tmat('#f472b6', .35), { eyeY: .6 }); g1.add(scan);
  const lCap = label('은색 마개', .48, '#f1f5f9'), lMid = label('중요한 칸', .46, '#ddd6fe');
  const lCnt = [1, 2, 3].map(k => { const l = label(`${k}번 베꼈어요`, .5, '#fde047'); l.position.set(0, 1.75, 0); g1.add(l); return l; });
  g1.add(lCap, lMid); lCap.position.set(X(N - 2), 1.25, 0); lMid.position.set(0, -1.3, 0);
  const R0 = [1, 4, 7];
  // ── 장면 2: 맨 끝 확대 (발판을 치우면 빈자리) ──
  const g2 = new THREE.Group(); g.add(g2);
  const X2 = i => -1.96 + i * CAR_GAP, tseq2 = 'GATCTTAG';
  const tpl2 = tseq2.split('').map((b, i) => { const c = nucCar(b, { body: i >= 5 ? SIL : PUR }); c.position.set(X2(i), .62, 0); g2.add(c); return c; });
  const new2 = tseq2.split('').slice(0, 6).map((b, i) => { const c = nucCar(PAIR[b], { body: PUR }); c.rotation.z = Math.PI; g2.add(c); return c; });
  const primer = box(1.05, .42, .36, '#f9a8d4'); g2.add(primer);
  const intr = nucCar(PAIR[tseq2[6]]); intr.rotation.z = Math.PI; g2.add(intr);
  const pX = (X2(6) + X2(7)) / 2;
  const lPr = label('발판', .42, '#fbcfe8'), lAway = label('발판 치워요', .42, '#fbcfe8'), lNo = label('붙일 자리가 없어요', .4, '#fecaca'), lLeft = label('끝이 조금 남아요', .42, '#fde047');
  g2.add(lPr, lAway, lNo, lLeft);
  // ── 장면 3: 신발끈 마개 ──
  const g3 = new THREE.Group(); g.add(g3);
  const lace = cyl(.11, .11, 4.2, '#60a5fa'); lace.rotation.z = Math.PI / 2; lace.position.set(-.4, 1.2, 0);
  const aglet = cyl(.15, .15, .9, '#cbd5e1'); aglet.rotation.z = Math.PI / 2;
  const frays = [0, 1, 2, 3].map(() => rod(.035, '#60a5fa'));
  g3.add(lace, aglet, ...frays);
  const X3 = i => -1.2 + i * gap;
  const D3 = Array.from({ length: 9 }, (_, i) => {
    const b = i >= 6 ? TEL[i % 6] : mid[i];
    const a = nucCar(b, { s, body: i >= 6 ? SIL : PUR }), c = nucCar(PAIR[b], { s, body: i >= 6 ? SIL : PUR });
    a.position.set(X3(i), -.8 + .465, 0); c.position.set(X3(i), -.8 - .465, 0); c.rotation.z = Math.PI; g3.add(a, c); return [a, c];
  });
  const lLace = label('신발끈 마개', .4, '#e0f2fe'), lDna = label('DNA 마개', .4, '#f1f5f9'), lEnd = label('다 닳으면 세포는 쉬어요', .42, '#fde047');
  lLace.position.set(1.6, 1.95, 0); lDna.position.set(1.6, -2.05, 0); lEnd.position.set(0, 2.6, 0); g3.add(lLace, lDna, lEnd);
  const R3 = [1.5, 4, 6.5];

  const pop = (pair, u, y0) => {
    const [a, c] = pair; a.visible = c.visible = u < 1;
    a.position.y = y0 + .465 - 1.4 * u; c.position.y = y0 - .465 - 1.4 * u;
    a.position.z = c.position.z = .6 * u; a.scale.setScalar(1 - .8 * u); c.scale.setScalar(1 - .8 * u);
  };
  const draw = (t, ph) => {
    g1.visible = ph === 1 || ph === 0; g2.visible = ph === 2; g3.visible = ph === 3;
    if (g1.visible) {
      D.forEach((pair, i) => { const r = roundOf(i); const u = r <= 3 ? seg(t, R0[r - 1] + 1.6, R0[r - 1] + 2.4) : 0; pop(pair, u, 0); });
      let sc = -1; R0.forEach((r, k) => { if (t >= r && t < r + 1.6) sc = k; });
      scan.visible = sc >= 0;
      if (sc >= 0) scan.position.set(lerp(X(0) - .3, X(N - 1) + .3, (t - R0[sc]) / 1.6), 0, -.55);
      wobble(scan, t, 1.3);
      lCnt.forEach((l, k) => { l.visible = t >= R0[k] + 1.6 && (k === 2 || t < R0[k + 1] + 1.6); });
      lCap.visible = t < R0[0] + 1.6; lMid.visible = t > 9.3;
      return;
    }
    if (ph === 2) {
      const kp = seg(t, 1, 2), ka = seg(t, 5.8, 6.8);
      primer.visible = ka < 1; primer.position.set(pX, lerp(-2.3, -.36, kp) - 1.9 * ka, .9 * ka); primer.scale.setScalar(1 - .8 * ka);
      new2.forEach((c, i) => {
        const a = 2.5 + (5 - i) * .55, k = seg(t, a - .5, a);
        c.visible = t >= a - .5; c.position.set(X2(i) - .3 * (1 - k), lerp(-2.0, -.62, k), 1.0 * (1 - k));
      });
      const k1 = seg(t, 7, 7.9), k2 = seg(t, 7.95, 8.8);
      intr.visible = t > 7 && t < 9;
      intr.position.set(lerp(X2(6) + .6, X2(6) + .06, k1) + .9 * k2, lerp(-2.0, -.62, k1) - 1.3 * k2, lerp(1.0, 0, k1) + 1.0 * k2);
      if (t > 7.85 && t < 8.1) intr.position.x += .05 * Math.sin(t * 70);
      intr.rotation.z = Math.PI + k2 * 1.2;
      [6, 7].forEach(i => tpl2[i].userData.cap.scale.setScalar(t > 9 ? 1.5 + .3 * Math.sin(t * 8) : 1));
      new2[5].userData.head.scale.setScalar(t > 7.4 && t < 8.6 ? 1.5 + .3 * Math.sin(t * 9) : 1);
      lPr.visible = t > 1 && t < 5.8; lPr.position.set(pX, -1.15, .5);
      lAway.visible = t >= 5.8 && t < 7; lAway.position.set(pX, -1.4, .5);
      lNo.visible = t >= 7.9 && t < 9.3; lNo.position.set(X2(5), -1.6, .5);
      lLeft.visible = t >= 9.2; lLeft.position.set(X2(6), 1.55, 0);
      return;
    }
    // 장면 3
    const w = R3.reduce((a, r) => a + seg(t, r, r + 1), 0), left = 1 - w / 3;
    aglet.visible = left > .02; aglet.scale.y = Math.max(.01, left); aglet.position.set(1.7 + .45 * left, 1.2, 0);
    const f = seg(t, 7.6, 8.6), p = V(1.7, 1.2, 0);
    frays.forEach((m, i) => { m.visible = w > 2.9; stick(m, p, V(1.7 + .55, 1.2 + (i - 1.5) * .22 * f, ((i % 2) - .5) * .25 * f)); });
    D3.forEach((pair, i) => { const r = i >= 6 ? 9 - i : 99; pop(pair, r <= 3 ? seg(t, R3[r - 1], R3[r - 1] + 1) : 0, -.8); });
    lLace.visible = lDna.visible = t < 8.4; lEnd.visible = t >= 8.4;
  };
  draw.spots = {
    1: [['🔍 오른쪽 끝', [X(N - 2), 0, 0], 3.0, '베낄 때마다 끝 칸이 하나씩 떨어져요', [.35, 1.35], { loop: [2.2, 3.8], slow: .5 }], ['🔍 중요한 칸', [0, 0, 0], 2.8, '가운데 중요한 칸은 그대로예요']],
    2: [['🔍 맨 끝', [pX - .2, 0, 0], 3.4, '발판을 치운 자리는 붙일 곳이 없어 비어요', [.3, 1.35], { loop: [5.6, 8.9], slow: .5 }], ['🔍 짝 없는 끝 칸', [X2(7), .62, 0], 2.6, '이 칸은 짝이 없어서 다음엔 떨어져요']],
    3: [['🔍 신발끈 마개', [2.15, 1.2, 0], 2.8, '끈 끝을 마개가 지켜 줘요', null, { loop: [1.2, 2.8], slow: .5 }], ['🔍 DNA 마개', [X3(7), -.8, 0], 2.8, 'DNA 끝은 마개 칸이 지켜 줘요', null, { loop: [3.7, 5.3], slow: .5 }]],
    0: [['🔍 오른쪽 끝', [X(N - 2), 0, 0], 3.0, '베낄 때마다 끝 칸이 하나씩 떨어져요', [.35, 1.35], { loop: [2.2, 3.8], slow: .5 }], ['🔍 중요한 칸', [0, 0, 0], 2.8]],
  };
  draw.cam = { 2: [[1.6, 0], [9.8, -1]], 0: [[2, 0], [9.6, -1]] };
  return draw;
};
