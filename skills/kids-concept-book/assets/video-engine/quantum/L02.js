// 2. 원자핵 · 원자 속 들여다보기
LESSONS[1] = {
  scene: 'nucleus', law: '원자 속 들여다보기', title: '가운데 알맹이와 빙글빙글 꼬마들',
  cam: [0, 2.3, 7.6], tgt: [0, 0, 0], fit: 1.3, T: 9,
  story: '원자는 너무 작아서 안이 어떻게 생겼는지 아무도 몰랐대요. 오늘은 원자 안으로 들어가 봐요!',
  watch: [
    ['원자 안을 들여다봐요. 가운데에 작은 알맹이, 둘레엔 빙글빙글 도는 꼬마들!', 8, '🔍 「꼬마 하나」를 누르면 따라가며 볼 수 있어요!'],
    ['가운데 알맹이를 크게 보면 빨간 알갱이와 회색 알갱이가 꼭 붙어 있어요.', 9, '🔍 「알맹이 속」 돋보기로 가까이 봐요!'],
    ['원자가 운동장만 하면 가운데 알맹이는 개미만 해요. 나머지는 텅텅!', 10, '🔍 「개미」 돋보기를 눌러 찾아봐요!'],
  ],
  q: '원자 한가운데에는 뭐가 있었나요?',
  choices: [['🔴', '작은 알맹이요!'], ['🍩', '커다란 구멍이요!'], ['🐛', '꿈틀 애벌레요!']], answer: 0,
  hint: '빨간 알갱이와 회색 알갱이가 꼭 붙은 게 있었지요?',
  q2: '원자 속이 텅 빈 것 같은 건 왜일까요?',
  choices2: [['🐜', '가운데가 아주 작아서!'], ['🎈', '바람이 가득 차 있어서!'], ['🧹', '누가 몽땅 치워 버려서!']], answer2: 0,
  hint2: '운동장 한가운데 개미 한 마리를 떠올려 봐요.',
  kid: '가운데가 아주 작아서!',
  name: { term: '원자핵', what: '원자 한가운데 있는 아주 작은 알맹이예요. 둘레에는 꼬마 알갱이(전자)가 빙글빙글 돌아요!' },
  habit: '구슬이나 자석처럼 작은 장난감은 절대 입에 넣지 않아요!',
  adult: '어른용 · 원자핵(atomic nucleus): 양성자(+)와 중성자로 이루어지며 원자 질량의 99.9% 이상을 차지하지만 지름은 원자의 약 10만분의 1. 원자가 축구장만 하면 핵은 한가운데 개미(콩알)만 하다. 전자(−)는 핵 둘레에 퍼져 있다(러더퍼드, 1911).',
};

SCENES.nucleus = (g, ctx) => {
  const atom = atomModel({ p: 6, n: 6, e: 6, s: 1, shell: 1.25 }); g.add(atom.group);
  const nuc = atom.nucleus, base = nuc.children.map(m => m.position.clone());
  const outer = atom.electrons[atom.electrons.length - 1].el;
  const L = (s, z, c, x, y, w = 0, parent = g) => { const l = label(s, z, c); l.position.set(x, y, w); parent.add(l); return l; };
  const aCore = arrow(.55, '#fde047'); g.add(aCore);
  const lCore = L('가운데 알맹이', .42, '#fde047', 0, 1.6), lKids = L('빙글빙글 꼬마들', .4, '#bae6fd', 2.4, 2.1);
  const lRed = L('빨간 알갱이 6개', .4, '#fecaca', -2.2, 2), lGray = L('회색 알갱이 6개', .4, '#e5e7eb', 2.2, 2), lStick = L('꼭 붙어 있어요!', .45, '#fde047', 0, -1.9);
  // ── 운동장 ──
  const field = new THREE.Group();
  const grass = cyl(4.4, 4.4, .08, '#4ade80', 0, -.04, 0); grass.scale.z = .58;
  const track = mesh(new THREE.TorusGeometry(4, .04, 6, 90), '#ffffff', 0, .02, 0); track.rotation.x = Math.PI / 2; track.scale.y = .58;
  const goals = [-3.5, 3.5].map(x => { const gg = new THREE.Group(); gg.add(box(.06, .7, .06, '#fff', 0, .35, -.5), box(.06, .7, .06, '#fff', 0, .35, .5), box(.06, .06, 1.06, '#fff', 0, .7, 0)); gg.position.x = x; field.add(gg); return gg; });
  const ant = new THREE.Group(); [-.07, 0, .07].forEach((x, i) => ant.add(ball(.045 + (i === 0 ? .01 : 0), '#111827', x, .05, 0)));
  const racer = ball(.16, emat('#38bdf8', .9));
  const aAnt = arrow(.7, '#fde047'); aAnt.position.set(0, 1.0, 0);
  field.add(grass, track, ant, racer, aAnt); g.add(field);
  const lAnt = L('개미 = 가운데 알맹이', .38, '#fde047', 0, 1.45, 0, field), lEmpty = L('나머지는 텅~', .42, '#fff', -2.2, 1.0, -.5, field), lRun = L('꼬마는 저 멀리', .36, '#bae6fd', 2.6, .9, 1.4, field);
  const all = [aCore, lCore, lKids, lRed, lGray, lStick, field];

  const atomScene = (t, open, grow) => {
    atom.group.visible = true; atom.update(t);
    atom.group.scale.setScalar(grow);
    nuc.scale.setScalar(lerp(1, 3.2, open.zoom));
    nuc.children.forEach((m, i) => { m.position.copy(base[i]).multiplyScalar(lerp(1, 2.5, open.spread)); m.scale.setScalar(1 + .35 * open.hopR * (i < 6) + .35 * open.hopG * (i >= 6)); });
    const dim = 1 - open.zoom;
    atom.electrons.forEach(o => o.el.visible = dim > .05); atom.orbits.forEach(r => { r.material.opacity = .55 * dim; r.visible = dim > .05; });
  };
  const none = { zoom: 0, spread: 0, hopR: 0, hopG: 0 };
  const draw = (t, ph) => {
    hideAll(...all); atom.group.visible = false;
    if (ph === 1) {
      atomScene(t, none, lerp(.25, 1, seg(t, 0, 1.6)));
      aCore.visible = lCore.visible = t > 2.2; aCore.position.set(0, 1.3, 0); aCore.scale.setScalar(pulse(t));
      lKids.visible = t > 4.5;
    } else if (ph === 2) {
      const zoom = seg(t, .4, 2) * (1 - seg(t, 8, 8.8)), spread = seg(t, 3, 4.2) * (1 - seg(t, 6.6, 7.6));
      const hopR = t > 4.4 && t < 5.4 ? Math.abs(Math.sin((t - 4.4) * Math.PI * 2)) : 0, hopG = t > 5.4 && t < 6.4 ? Math.abs(Math.sin((t - 5.4) * Math.PI * 2)) : 0;
      atomScene(t, { zoom, spread, hopR, hopG }, 1);
      lRed.visible = t > 4.3 && t < 7; lGray.visible = t > 5.3 && t < 7; lStick.visible = t > 7.3 && t < 8.6;
    } else if (ph === 3) {
      field.visible = true; field.scale.setScalar(lerp(.2, .9, seg(t, 0, 1.5)));
      const a = t * 1.3; racer.position.set(4 * Math.cos(a), .18, 4 * .58 * Math.sin(a));
      ant.rotation.y = t * 1.5; ant.position.y = .02 * Math.abs(Math.sin(t * 10));
      aAnt.visible = lAnt.visible = t > 2; aAnt.scale.setScalar(pulse(t)); lEmpty.visible = t > 4.5; lRun.visible = t > 6;
    } else {
      const zoom = seg(t, 3, 4.2) * (1 - seg(t, 7.4, 8.4)), spread = seg(t, 4.4, 5.2) * (1 - seg(t, 6.4, 7.2));
      atomScene(t, { zoom, spread, hopR: 0, hopG: 0 }, lerp(.3, 1, seg(t, 0, 1.4)));
      lCore.visible = aCore.visible = t > 1.5 && t < 3; aCore.position.set(0, 1.3, 0);
      lStick.visible = t > 5 && t < 7.2;
    }
  };
  draw.spots = {
    1: [['🔍 가운데 알맹이', [0, 0, 0], 2.0, '가운데에 아주 작은 알맹이가 있어요'], ['🔍 꼬마 하나', outer, 1.6, '꼬마 알갱이가 쌩쌩 돌아요']],
    2: [['🔍 알맹이 속', [0, 0, 0], 5.2, '빨간 알갱이와 회색 알갱이가 꼭 붙어 있어요']],
    3: [['🔍 개미', ant, 1.1, '운동장 한가운데 개미 한 마리! 가운데 알맹이는 이만큼 작아요', [0, 1.0]], ['🔍 달리는 꼬마', racer, 2.2, '꼬마 알갱이는 저 멀리 운동장 가장자리를 돌아요']],
    0: [['🔍 가운데 알맹이', [0, 0, 0], 1.8]],
  };
  return draw;
};
