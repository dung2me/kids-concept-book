// 2. DNA
LESSONS[1] = {
  scene: 'dnaThread', law: '돌돌 감긴 긴 실', title: '실타래를 풀면 사다리가 나와요',
  cam: [0, .6, 8], tgt: [0, 0, 0], fit: 1.35, T: 12,
  story: '세포 가운데 방에 있던 실을 꺼내 봐요. 구슬에 돌돌 감겨 있어요.',
  watch: [
    ['실이 구슬마다 돌돌 감겨 있어요. 하나씩 풀어 볼까요? 스르륵!', 9, '🔍 「실타래」 돋보기로 감긴 곳을 크게 봐요!'],
    ['실을 아주 크게 보면, 두 줄이 빙글빙글 꼬인 사다리예요!', 10, '🔍 「꼬인 곳」 돋보기를 누르고 사다리가 도는 걸 봐요!'],
    ['꼬인 걸 펴 보면 바깥은 긴 줄 두 개, 안쪽 가로대는 알록달록 글자예요.', 11, '🔍 「글자 가로대」 돋보기로 색깔 글자를 봐요!'],
  ],
  q: '실타래를 다 풀었더니 무엇이 나왔나요?',
  choices: [['🪜', '꼬인 사다리!'], ['🧤', '털실 장갑이에요!'], ['🍝', '국수 가락이에요!']], answer: 0,
  hint: '크게 보니 두 줄이 빙글빙글 꼬여 있고 가로대가 있었지요?',
  q2: '왜 실을 구슬에 감아 둘까요?',
  choices2: [['🧶', '길어서 감아 두려고!'], ['🎀', '예쁜 리본을 만들려고!'], ['🥶', '추워서 웅크리느라!']], answer2: 0,
  hint2: '세포 하나 속 실을 쭉 펴면 내 키보다 길어요. 작은 방에 넣으려면?',
  kid: '너무 길어서 돌돌 감아 둔 거야!',
  name: { term: 'DNA', what: '몸을 만드는 법이 적힌 아주 긴 꼬인 사다리예요. 세포마다 한 벌씩 들어 있어요!', josa: '라고' },
  habit: '줄넘기나 긴 줄은 돌돌 감아서 정리해요. 그래야 엉키지 않아요!',
  adult: '어른용 · DNA(deoxyribonucleic acid): 두 가닥이 꼬인 이중나선(약 10염기쌍마다 한 바퀴). 세포 하나의 DNA를 펴면 약 2m이며, 히스톤 단백질에 감긴 뉴클레오솜(구슬 모양)으로 접혀 핵 안에 들어간다.',
};

SCENES.dnaThread = (g, ctx) => {
  // ── 구슬에 감긴 실 (작은 구슬 400개로 만든 실) ──
  const NB = 5, bx = k => -3.2 + k * 1.6, R = .58, wound = [], flat = [], beadIdx = [];
  const push = p => wound.push(p);
  for (let i = 0; i < 16; i++) push(V(-4.5 + i / 16 * (bx(0) - .35 + 4.5), -R * (i / 16), 0));
  for (let k = 0; k < NB; k++) {
    const n0 = wound.length;
    for (let i = 0; i <= 54; i++) { const f = i / 54, a = f * 1.75 * Math.PI * 2 - Math.PI / 2; push(V(bx(k) - .35 + .7 * f, R * Math.sin(a), R * Math.cos(a) * -1 * -1)); }
    beadIdx.push(Math.round((n0 + wound.length) / 2));
    if (k < NB - 1) { const a = wound[wound.length - 1], b = V(bx(k + 1) - .35, -R, 0); for (let i = 1; i < 20; i++) push(a.clone().lerp(b, i / 20).add(V(0, -.35 * Math.sin(Math.PI * i / 20), 0))); }
  }
  { const a = wound[wound.length - 1]; for (let i = 1; i <= 16; i++) push(a.clone().lerp(V(4.5, 0, 0), i / 16)); }
  const N = wound.length;
  for (let i = 0; i < N; i++) { const s = i / (N - 1); flat.push(V(-4.4 + 8.8 * s, .9 * Math.sin(s * Math.PI * 9), .35 * Math.cos(s * Math.PI * 9))); }
  const threadM = mat('#a78bfa'); threadM.transparent = true;
  const thread = new THREE.InstancedMesh(new THREE.SphereGeometry(.075, 10, 8), threadM, N); g.add(thread);
  const dm = new THREE.Object3D();
  const beads = Array.from({ length: NB }, (_, k) => { const b = critter(.42, '#fcd34d', { squash: 1 }); b.position.set(bx(k), 0, 0); g.add(b); return b; });
  const lWound = label('돌돌 감긴 실', .44, '#fde047'), lLong = label('아주 긴 실!', .48, '#fde047');
  lWound.position.set(0, 1.6, 0); lLong.position.set(0, 1.9, 0); g.add(lWound, lLong);
  const placeThread = (p, sc = 1, op = 1) => {
    for (let i = 0; i < N; i++) {
      const u = ease(clamp(p * 1.7 - (i / N) * .7, 0, 1));
      dm.position.copy(wound[i]).lerp(flat[i], u).multiplyScalar(sc); dm.updateMatrix(); thread.setMatrixAt(i, dm.matrix);
    }
    thread.instanceMatrix.needsUpdate = true; threadM.opacity = op; thread.visible = op > 0.01;
    beads.forEach((b, k) => {
      const u = ease(clamp(p * 1.7 - (beadIdx[k] / N) * .7, 0, 1));
      b.visible = u < .98 && op > .5; b.position.set(bx(k) * sc, -2.2 * u, 0); b.scale.setScalar(1 - .7 * u);
    });
  };

  // ── 꼬인 사다리 ──
  const dna = dnaModel('ATGCGTACCTAGGCTAATCGGATC', { rise: .34 }); g.add(dna.group);
  const lLadder = label('꼬인 사다리!', .48, '#fde047'); lLadder.position.set(0, 1.85, 0); g.add(lLadder);
  const lRail = label('뼈대 줄', .4, '#ddd6fe'), lRail2 = label('뼈대 줄', .4, '#bae6fd'), lRung = label('글자 가로대', .42, '#fde047');
  lRail.position.set(-2.2, 1.45, 0); lRail2.position.set(-2.2, -1.45, 0); lRung.position.set(1.6, 1.55, .4); g.add(lRail, lRail2, lRung);
  const aRung = arrow(.7, '#fde047'); aRung.position.set(1.6, 1.25, .4); g.add(aRung);

  const unwindPart = t => {
    const p = seg(t, 2.5, 7); placeThread(p);
    beads.forEach((b, k) => { b.rotation.x = t < 2.5 ? Math.sin(t * 3 + k) * .25 : 0; if (b.visible) wobble(b, t + k, .8); });
    lWound.visible = t < 2.6; lLong.visible = t > 7;
  };
  const ladderPart = (t, open = 0, spin = t * 1.1) => {
    dna.group.visible = true; dna.update(spin, () => open);
  };
  const draw = (t, ph) => {
    hideAll(thread, ...beads, lWound, lLong, dna.group, lLadder, lRail, lRail2, lRung, aRung);
    dna.group.scale.setScalar(1);
    if (ph === 1) { unwindPart(t); return; }
    if (ph === 2) {
      const z = seg(t, 1.2, 2.8);
      if (z < 1) placeThread(1, 1 + 2.5 * z, 1 - z);
      if (z > 0) { ladderPart(t); dna.group.scale.setScalar(lerp(.25, 1, z)); }
      lLadder.visible = t > 3.2; return;
    }
    if (ph === 3) {
      const o = seg(t, 1.5, 3.5) * (1 - seg(t, 9, 10.5));
      ladderPart(t, o, (t < 1.5 ? t : 1.5) * 1.1 * (1 - o) + (t > 9 ? (t - 9) * 1.1 : 0));
      if (o > .95) {
        lRail.visible = lRail2.visible = t < 8.8; lRung.visible = aRung.visible = t > 5 && t < 8.8;
        aRung.scale.setScalar(pulse(t));
        dna.bp.forEach((B, i) => { const w = Math.max(0, 1 - Math.abs(((t - 5) * 6) % 30 - i) / 2); for (const m of [B.ra, B.rb]) { m.scale.x = m.scale.z = 1 + 1.2 * w; } });
      }
      return;
    }
    // ph 0: 풀기 → 사다리
    if (t < 6) { unwindPart(t < 1 ? 0 : 2.5 + (t - 1) * 4.5 / 4); if (t > 5.2) { const z = seg(t, 5.2, 6); placeThread(1, 1 + 2.5 * z, 1 - z); } }
    else { ladderPart(t); dna.group.scale.setScalar(lerp(.25, 1, seg(t, 5.9, 7))); lLadder.visible = t > 7.3; }
  };
  draw.spots = {
    1: [['🔍 실타래', beads[2], 2.2, '실이 구슬에 두 바퀴쯤 돌돌 감겨 있어요'], ['🔍 풀리는 곳', () => g.localToWorld(beads.find(b => b.visible)?.position.clone() || V(3, 0, 0)), 2.6, '스르륵 풀리고 있어요!']],
    2: [['🔍 꼬인 곳', [0, 0, 0], 3, '두 줄이 빙글빙글 꼬여 있어요'], ['🔍 가로대 하나', [.17, 0, 0], 1.9, '가로대 하나는 색깔 글자 두 개가 이어진 거예요']],
    3: [['🔍 뼈대 줄', [-1, .9, 0], 2.4, '바깥 두 줄이 사다리를 붙잡는 뼈대예요'], ['🔍 글자 가로대', [0, 0, 0], 2.4, '가로대 하나하나가 색깔 글자예요']],
    0: [['🔍 꼬인 곳', [0, 0, 0], 3]],
  };
  return draw;
};
