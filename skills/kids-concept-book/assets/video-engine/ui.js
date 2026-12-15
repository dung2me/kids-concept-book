
// ════════════════════════════════════════════════════════════
//  무대 + 영상 조작(멈춤·처음부터·느리게·되감기·돋보기) + 보기→문제→이름표
// ════════════════════════════════════════════════════════════
const $ = s => document.querySelector(s);
const stage = $('#stage');
let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: true }); } catch (e) { stage.insertAdjacentHTML('beforeend', '<p style="padding:24px;font-size:18px">이 기기/앱에서는 3D 화면을 열 수 없어요. 크롬이나 사파리에서 열어 주세요.</p>'); throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
stage.prepend(renderer.domElement);
const scene = new THREE.Scene(), BG = new THREE.Color(BOOK.sceneBg || '#e0f2fe');
scene.background = BG.clone();
const camera = new THREE.PerspectiveCamera(45, 1, .05, 200);
scene.add(camera);
const controls = new TouchOrbit(camera, renderer.domElement);
const hemi = new THREE.HemisphereLight('#ffffff', '#c7d2fe', 1.5);
const sun = new THREE.DirectionalLight('#ffffff', 1.5); sun.position.set(4, 8, 6);
const fill = new THREE.DirectionalLight('#ffffff', .5); fill.position.set(-5, -2, 4);
scene.add(hemi, sun, fill);
const ctx = { scene, camera, renderer, hemi, sun, bg: c => scene.background.set(c) };

function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
resize(); new ResizeObserver(resize).observe(stage);

let cur = 0, group = null, draw = null, mode = 'watch', wstep = 0, phase = 1, nameSprite = null;
// v2(2026-11-13): 오늘의 질문(ask) → 영상 속 예측 멈춤(predict) → 왜(q) → 도전(q2, 틀려도 별) → 오늘의 한 줄(kid)
const isV2 = L => !!(L.predict || L.ask);
let waitPred = false, predDone = false, replayQ = null, firstTry = {}, pendAfter = null;
let tPlay = 0, playing = true, speed = 1, seeking = false, zoomed = -1;
let segLoop = null, segSi = 0, autoCam = true, camKey = -9; // 확대 구간 반복, 자동 카메라
const SPEEDS = [[1, '🐇 보통'], [.5, '🐢 느리게'], [.25, '🐌 아주 느리게']]; let si = 0;
function setSpeedIdx(i) { si = i; speed = SPEEDS[si][0]; $('#speedBtn').textContent = SPEEDS[si][1]; $('#speedBtn').setAttribute('aria-pressed', si > 0); }
function endLoop() { if (segLoop) { segLoop = null; setSpeedIdx(segSi); } }
const clock = new THREE.Clock(), solved = new Set();
const phaseT = () => phase === 0 ? LESSONS[cur].T : LESSONS[cur].watch[phase - 1][1];
const fmt = s => `${Math.floor(s)}초`;

renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), .1);
  if (playing && !seeking) {
    tPlay += dt * speed;
    if (segLoop) { if (tPlay > segLoop[1] || tPlay < segLoop[0]) tPlay = segLoop[0]; }
    else tPlay %= phaseT();
  }
  if (waitPred && phase === LESSONS[cur].predict.scene + 1 && tPlay >= LESSONS[cur].predict.at) {
    tPlay = LESSONS[cur].predict.at; if (playing) setPlaying(false); if ($('#pred').hidden) showPred();
  }
  if (pendAfter && mode === 'watch' && phase === LESSONS[cur].predict.scene + 1 && tPlay >= pendAfter.at) { const f = pendAfter.fn; pendAfter = null; f(); }
  runCam();
  controls.update(dt);
  if (draw) draw(tPlay, phase);
  if (!seeking) $('#seek').value = Math.round(tPlay / phaseT() * 1000);
  $('#ptime').textContent = fmt(tPlay);
  if (nameSprite) { const k = pulse(clock.elapsedTime * .7), [w, h] = nameSprite.userData.base; nameSprite.scale.set(w * k, h * k, 1); }
  renderer.render(scene, camera);
});

// ── 자동 카메라: draw.cam = { 2: [[초, 돋보기번호 | -1(전체)], ...] } → 큰 움직임을 보다가 정해진 순간에 다가가 작은 움직임을 보여 줘요 ──
function runCam() {
  const keys = draw?.cam?.[phase]; if (!keys || !autoCam || segLoop) return;
  let k = -1; keys.forEach((c, i) => { if (c[0] <= tPlay) k = i; });
  if (k === camKey) return;
  const prev = camKey; camKey = k;
  if (k === -1) { if (prev !== -9) home(.9); return; }
  if (keys[k][1] < 0) home(1); else zoomSpot(keys[k][1], true);
}
function home(dur = 0) {
  const L = LESSONS[cur], [x, y, z] = L.cam || [0, 1.5, 9], [tx, ty, tz] = L.tgt || [0, 0, 0];
  const k = Math.max(1, (L.fit || 1.35) / camera.aspect); // 좁은 화면이면 뒤로 물러나 전체가 보이게
  const off = V(x - tx, y - ty, z - tz).multiplyScalar(k), sph = new THREE.Spherical().setFromVector3(off);
  zoomed = -1; renderSpots();
  if (!dur) { controls.anim = null; controls.follow = null; controls.target.set(tx, ty, tz); camera.position.copy(controls.target).add(off); controls.sync(); return; }
  controls.goTo(V(tx, ty, tz), sph.radius, dur, [sph.theta, sph.phi]); controls.follow = null;
}

// ── 돋보기 칩: 장면 함수가 draw.spots = { 0:[...], 1:[...] } 로 정해 줘요 ──
//  한 칸: ['🔍 이름', 위치([x,y,z] | Object3D | ()=>Vector3), 거리, 설명(선택), 보는 각도 [theta, phi](선택, phi: 위에서 0 · 옆 1.57 · 아래 3.14)]
const spotsOf = () => (draw?.spots && (draw.spots[phase] || draw.spots.all)) || [];
function renderSpots() {
  const list = spotsOf(), box = $('#spots');
  box.replaceChildren(...list.map((s, i) => {
    const b = document.createElement('button'); b.textContent = s[0] + (zoomed === i && segLoop ? ' 🔁' : ''); b.className = zoomed === i ? 'on' : '';
    b.onclick = () => zoomSpot(i); return b;
  }), ...(list.length ? [Object.assign(document.createElement('button'), { className: 'all', textContent: '🌍 전체', onclick: () => { autoCam = false; endLoop(); home(.7); } })] : []));
}
//  6번째 칸(선택) { loop:[시작초, 끝초], slow:.5 } → 누르면 그 작은 움직임만 크게, 느리게 계속 되풀이 (🌍 전체 / ⏮ / 되감기 막대로 풀림)
function zoomSpot(i, auto = false) {
  const s = spotsOf()[i]; if (!s) return;
  const o = s[5] || {};
  if (!auto) {
    autoCam = false;
    if (o.loop) { if (!segLoop) segSi = si; segLoop = o.loop; tPlay = o.loop[0]; setPlaying(true); if (o.slow) setSpeedIdx(Math.max(0, SPEEDS.findIndex(x => x[0] === o.slow))); }
    else endLoop();
  }
  zoomed = i; renderSpots();
  const to = Array.isArray(s[1]) ? V(...s[1]).applyMatrix4(group.matrixWorld) : s[1];
  controls.goTo(to, (s[2] || 2.5) * Math.max(1, 1.15 / camera.aspect), .8, s[4] || null);
  $('#hint').style.opacity = 0;
  if (s[3] && !auto) { toast((o.loop ? '🔁 ' : '🔍 ') + s[3]); say(s[3]); }
}
controls.onUser = () => { $('#hint').style.opacity = 0; autoCam = false; };

// ── 영상 조작 ──
function setPlaying(v) { playing = v; $('#playBtn').textContent = v ? '⏸' : '▶'; $('#playBtn').setAttribute('aria-label', v ? '멈춤' : '재생'); }
$('#playBtn').onclick = () => setPlaying(!playing);
$('#restartBtn').onclick = () => {
  setPlaying(true);
  if (segLoop) { tPlay = segLoop[0]; return; }   // 확대 반복 중이면 그 구간 처음으로
  tPlay = 0; autoCam = true; camKey = -9; home(.6);
};
$('#speedBtn').onclick = () => { setSpeedIdx((si + 1) % SPEEDS.length); if (segLoop) segSi = si; };
const seek = $('#seek');
seek.addEventListener('input', () => { seeking = true; endLoop(); autoCam = false; tPlay = seek.value / 1000 * phaseT() * .999; });
seek.addEventListener('change', () => { seeking = false; });
seek.addEventListener('pointerup', () => { seeking = false; });
function startPhase(ph) {
  endLoop(); phase = ph; tPlay = 0; setPlaying(true); home(.6); autoCam = true; camKey = -9; renderSpots();
}

// ── 읽어 주기 ──
let voice = false;
const plain = s => s.replace(/\p{Extended_Pictographic}|️/gu, '').trim();
function say(text) {
  if (!voice || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(plain(text)); u.lang = 'ko-KR'; u.rate = .9; speechSynthesis.speak(u);
}
// 받침 유무에 따라 "이라고/라고" (영어·숫자 이름도 읽는 소리로 판단)
function irago(w) {
  const ch = w.trim().slice(-1), c = ch.charCodeAt(0);
  if (c >= 0xAC00 && c <= 0xD7A3) return (c - 0xAC00) % 28 ? '이라고' : '라고';
  if (/[LMNRlmnr]/.test(ch) || /[013678]/.test(ch)) return '이라고';
  return '라고';
}

// ── 화면 ──
const dots = $('#dots');
LESSONS.forEach((L, i) => { const b = document.createElement('button'); b.setAttribute('aria-label', `${i + 1}. ${L.law}`); b.onclick = () => show(i); dots.append(b); });
function refreshDots() {
  [...dots.children].forEach((b, i) => { b.textContent = solved.has(i) ? '⭐' : i + 1; b.classList.toggle('on', i === cur); b.setAttribute('aria-current', i === cur); });
  $('#stars').textContent = `⭐ ${solved.size} / ${LESSONS.length}`;
}
function setMode(m) {
  mode = m; for (const id of ['watch', 'quiz', 'name']) $('#' + id).classList.toggle('on', id === m);
  if (nameSprite) { camera.remove(nameSprite); nameSprite = null; }
}

function show(i) {
  cur = i; const L = LESSONS[i];
  if (group) { scene.remove(group); group.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose?.(); }); }
  scene.background.copy(BG); hemi.intensity = 1.5; sun.intensity = 1.5;
  group = new THREE.Group(); scene.add(group);
  globalThis.LABEL_K = Math.max(1, (L.fit || 1.35) / camera.aspect) ** .85;
  draw = SCENES[L.scene](group, ctx);
  $('#badge').textContent = `${i + 1}. ${L.law}`;
  $('#title').textContent = L.title;
  $('#prevBtn').disabled = i === 0;
  $('#nextBtn').textContent = i === LESSONS.length - 1 ? '처음으로 ▶' : '다음 ▶';
  $('#nextBtn').classList.remove('go');
  refreshDots();
  waitPred = false; predDone = false; replayQ = null; firstTry = {}; pendAfter = null;
  wstep = 0; setMode('watch'); phase = 1; home(0); renderWatch();
}

// ① 보기: 장면마다 한 줄 + 반복 재생 애니메이션
function renderWatch() {
  const L = LESSONS[cur], n = L.watch.length, [text, , look] = L.watch[wstep];
  $('#wdots').replaceChildren(...[...L.watch.map((_, i) => { const d = document.createElement('span'); d.className = i < wstep ? 'done' : i === wstep ? 'on' : ''; return d; }),
    Object.assign(document.createElement('span'), { className: 'q' }), Object.assign(document.createElement('em'), { textContent: `장면 ${wstep + 1} / ${n}` })]);
  $('#story').textContent = wstep === 0 ? L.story : '';
  $('#story').hidden = wstep !== 0;
  $('#wtext').textContent = text;
  $('#ask').hidden = !(L.ask && wstep === 0); $('#ask').textContent = L.ask ? '❓ 오늘의 질문 · ' + L.ask : '';
  $('#pred').hidden = true; $('#look').hidden = false; pendAfter = null;
  waitPred = !!(L.predict && L.predict.scene === wstep && !predDone);
  startPhase(wstep + 1);
  const sp = spotsOf();
  const lp = sp.find(s => s[5]?.loop) || sp[0];
  $('#look').textContent = look || (lp ? (lp[5]?.loop ? `🔍 「${lp[0].replace(/^🔍\s*/, '')}」를 누르면 작은 움직임만 크게, 천천히 되풀이해요!` : `🔍 위의 「${lp[0].replace(/^🔍\s*/, '')}」 돋보기를 눌러 크게 봐요!`) : '⏮ 버튼으로 몇 번이고 다시 볼 수 있어요.');
  $('#wprevBtn').disabled = wstep === 0;
  $('#wnextBtn').textContent = replayQ !== null ? '✏️ 문제로 돌아가기 ▶' : wstep === n - 1 ? '✏️ 문제 풀기 ▶' : '다음 장면 ▶';
  $('#wnextBtn').disabled = waitPred;
  say((wstep === 0 ? L.story + ' ' + (L.ask ? '오늘의 질문. ' + L.ask + ' ' : '') : '') + text);
}
$('#wprevBtn').onclick = () => { if (wstep > 0) { wstep--; renderWatch(); } };
$('#wnextBtn').onclick = () => {
  if (replayQ !== null) { const k = replayQ; replayQ = null; setMode('quiz'); $('#feedback').hidden = true; startPhase(0); qstep = k; renderQ(); readQ(); return; }
  if (wstep < LESSONS[cur].watch.length - 1) { wstep++; renderWatch(); return; }
  startQuiz();
};
// ① 예측: 결과 직전에 영상이 멈추고 "어떻게 될까?" (answer < 0 이면 채점하지 않는 "네 생각은?")
function showPred() {
  const P = LESSONS[cur].predict, ord = [0, 1, 2].sort(() => Math.random() - .5);
  $('#pred').hidden = false; $('#pq').textContent = P.q; $('#ptip').textContent = '';
  $('#pnote').textContent = P.answer < 0 ? '네 생각은?' : '';
  $('#pchoices').replaceChildren(...ord.map(k => {
    const [e, t] = P.choices[k], b = document.createElement('button'), em = document.createElement('span');
    em.className = 'emo'; em.textContent = e; em.setAttribute('aria-hidden', 'true'); b.append(em, t); b.dataset.k = k; b.onclick = () => pickPred(k, b); return b;
  }));
  say(`${P.q} ${ord.map((k, i) => `${i + 1}번, ${P.choices[k][1]}`).join(' ')}`);
  // 폰: 위에 고정된 영상 바로 아래에 자막이 오도록 (예측 상자 때문에 자막이 영상 밑으로 숨지 않게)
  $('#look').hidden = true;
  if (innerWidth < 900) requestAnimationFrame(() => { const top = $('#stage').getBoundingClientRect().bottom, wt = $('#wtext').getBoundingClientRect().top; window.scrollBy({ top: wt - top - 8, behavior: 'smooth' }); });
}
function pickPred(k, b) {
  const P = LESSONS[cur].predict, btns = [...$('#pchoices').children];
  btns.forEach(x => x.disabled = true);
  let msg;
  if (P.answer < 0) { b.classList.add('pick'); msg = `💭 네 생각은 「${P.choices[k][1].replace(/!$/, '')}」! 이제 확인해 보자!`; firstTry.p = null; }
  else if (k === P.answer) { b.classList.add('right'); msg = '👍 맞혔어요! 확인해 볼까요?'; firstTry.p = true; }
  else { b.classList.add('pick'); msg = '🤔 그럴까요? 확인해 볼까요?'; firstTry.p = false; }
  $('#ptip').textContent = msg; say(msg.replace(/[「」]/g, ''));
  predDone = true; waitPred = false; $('#wnextBtn').disabled = false;
  setTimeout(() => setPlaying(true), 600);
  const reveal = () => {
    if (P.answer >= 0 && k !== P.answer) btns.find(x => +x.dataset.k === P.answer)?.classList.add('right');
    if (P.after) { $('#ptip').textContent = msg + ' ' + P.after; say(P.after); }
  };
  // afterAt(영상 초)이 있으면 그 장면이 거기까지 재생된 뒤에 결과를 보여 줘요. 없으면 2.6초 뒤
  if (P.afterAt) pendAfter = { at: P.afterAt, fn: reveal }; else setTimeout(reveal, 2600);
}

// ② 문제
let qstep = 0, order = [0, 1, 2];
function startQuiz() {
  setMode('quiz'); qstep = solved.has(cur) ? 0 : 0; $('#feedback').hidden = true; startPhase(0); renderQ(); readQ();
}
const readQ = () => { const L = LESSONS[cur], [q, ch] = qstep === 0 ? [L.q, L.choices] : [L.q2, L.choices2]; say(`${q} ${order.map((k, i) => `${i + 1}번, ${ch[k][1]}`).join(' ')}`); };
function renderQ() {
  const L = LESSONS[cur], [q, ch] = qstep === 0 ? [L.q, L.choices] : [L.q2, L.choices2];
  order = [0, 1, 2].sort(() => Math.random() - .5);
  $('#st1').className = qstep === 0 ? 'on' : 'done'; $('#st2').className = qstep === 1 ? 'on' : '';
  const v2 = isV2(L); $('#st0').hidden = !v2; $('#st0').className = 'done';
  $('#st1').textContent = v2 ? '② 왜 그럴까?' : '① 무엇을 봤나요?'; $('#st2').textContent = v2 ? '③ 도전! (틀려도 ⭐)' : '② 왜 그럴까?';
  $('#replay').replaceChildren();
  $('#q').textContent = q; $('#tip').textContent = '';
  $('#choices').replaceChildren(...order.map(k => {
    const [e, t] = ch[k], b = document.createElement('button'), em = document.createElement('span');
    em.className = 'emo'; em.textContent = e; em.setAttribute('aria-hidden', 'true'); b.append(em, t); b.onclick = () => pick(k, b); return b;
  }));
}
function pick(k, b) {
  const L = LESSONS[cur], ans = qstep === 0 ? L.answer : L.answer2, hint = qstep === 0 ? L.hint : L.hint2;
  if (isV2(L)) return pickV2(k, b, L, ans, hint);
  if (k !== ans) { b.classList.add('wrong'); b.disabled = true; $('#tip').textContent = `🤔 다시 생각해 볼까요? ${hint}`; say(`다시 생각해 볼까요? ${hint}`); return; }
  [...$('#choices').children].forEach(x => x.disabled = true); b.classList.add('right');
  if (qstep === 0) { qstep = 1; $('#tip').textContent = '👍 맞아요! 그럼 왜 그럴까요?'; say('맞아요! 그럼 왜 그럴까요?'); setTimeout(() => { renderQ(); readQ(); }, 700); return; }
  $('#st2').className = 'done'; $('#tip').textContent = ''; $('#yay').textContent = '🎉 딩동댕! 둘 다 맞았어요';
  $('#kid').textContent = `"${L.kid}"`; $('#feedback').hidden = false;
  solved.add(cur); refreshDots(); say(`딩동댕! 둘 다 맞았어요. ${L.kid}`);
  if (solved.size === LESSONS.length) toast(`🏆 ${LESSONS.length}개를 모두 풀었어요! ${BOOK.champion} 탄생!`);
}
function pickV2(k, b, L, ans, hint) {
  const key = qstep === 0 ? 'w' : 'c';
  if (!(key in firstTry)) firstTry[key] = k === ans;
  if (k !== ans && qstep === 0) {
    b.classList.add('wrong'); b.disabled = true; $('#tip').textContent = `🤔 다시 생각해 볼까요? ${hint}`; say(`다시 생각해 볼까요? ${hint}`);
    if (L.back) $('#replay').replaceChildren(Object.assign(document.createElement('button'), { className: 'sbtn', id: 'replayBtn', textContent: `🎬 ${L.back}번 장면 다시 보기`,
      onclick: () => { replayQ = 0; wstep = Math.min(L.back, L.watch.length) - 1; setMode('watch'); renderWatch(); } }));
    return;
  }
  [...$('#choices').children].forEach(x => x.disabled = true);
  if (qstep === 0) { b.classList.add('right'); qstep = 1; $('#tip').textContent = '👍 맞아요! 이번엔 도전 문제!'; say('맞아요! 이번엔 도전 문제!'); setTimeout(() => { renderQ(); readQ(); }, 900); return; }
  const ok = k === ans;
  if (ok) b.classList.add('right'); else { b.classList.add('wrong'); [...$('#choices').children].find(x => x.textContent.endsWith(L.choices2[ans][1]))?.classList.add('right'); }
  $('#st2').className = 'done';
  $('#tip').textContent = ok ? '' : `괜찮아요! 정답은 「${L.choices2[ans][1].replace(/!$/, '')}」. ${hint}`;
  $('#yay').textContent = ok ? '🎉 딩동댕! 도전 문제까지 맞았어요' : '🎉 다 풀었어요! 도전 문제는 다음에 또 해 봐요';
  $('#kid').replaceChildren(Object.assign(document.createElement('span'), { className: 'line', textContent: '📌 오늘의 한 줄 · ' + L.kid }));
  $('#feedback').hidden = false;
  solved.add(cur); refreshDots();
  say(`${ok ? '딩동댕! 도전 문제까지 맞았어요.' : '괜찮아요! 정답은 ' + L.choices2[ans][1] + ' ' + hint} 오늘의 한 줄. ${L.kid}`);
  try { const log = JSON.parse(localStorage.getItem('kcb-log') || '[]'); log.push({ d: new Date().toISOString().slice(0, 16), book: document.title, l: L.title, ...firstTry }); localStorage.setItem('kcb-log', JSON.stringify(log.slice(-300))); } catch (e) {}
  if (solved.size === LESSONS.length) toast(`🏆 ${LESSONS.length}개를 모두 풀었어요! ${BOOK.champion} 탄생!`);
}
$('#rewatchBtn').onclick = () => { replayQ = null; wstep = 0; setMode('watch'); renderWatch(); };

// ③ 이름표
$('#nameBtn').onclick = () => {
  // 큰 이름은 언제나 진짜 과학 이름. name.kid 가 있으면 아래에 작게 '쉬운 말' (7세판)
  const L = LESSONS[cur], term = L.name.term, jo = L.name.josa || irago(term), formal = L.name.kid || '';
  setMode('name'); startPhase(0);
  $('#ntext').replaceChildren('이걸 ', Object.assign(document.createElement('span'), { className: 'term', textContent: term }), ` ${jo} 해요!`.replace(' ' + jo, jo), ...(formal ? [Object.assign(document.createElement('span'), { className: 'formal', textContent: '쉬운 말로는 · ' + formal })] : []));
  $('#nsub').replaceChildren(L.name.what, ...(L.habit ? [Object.assign(document.createElement('span'), { className: 'habit', textContent: '🏠 생활 습관 · ' + L.habit })] : []));
  renderAdult(L.adult);
  if (isV2(L) && Object.keys(firstTry).length) {
    const o = v => v === true ? '○' : v === false ? '×' : '-';
    $('#adult').prepend(Object.assign(document.createElement('div'), { className: 'ad-log', textContent: `부모 관찰용 · 첫 시도 예측 ${firstTry.p === null ? '(채점 안 함)' : o(firstTry.p)} · 왜 ${o(firstTry.w)} · 도전 ${o(firstTry.c)}` }));
  }
  nameSprite = label(term, .34, '#fde047'); nameSprite.position.set(0, .95, -3.2);
  const maxW = 2.2 * camera.aspect; if (nameSprite.userData.base[0] > maxW) { const r = maxW / nameSprite.userData.base[0]; nameSprite.userData.base = nameSprite.userData.base.map(v => v * r); }
  camera.add(nameSprite);
  $('#nnextBtn').textContent = cur === LESSONS.length - 1 ? '처음으로 ▶' : '다음 이야기 ▶';
  $('#nextBtn').classList.add('go');
  say(`이걸 ${term}${jo} 해요! ${formal ? '쉬운 말로는 ' + formal + '. ' : ''}${L.name.what} ${L.habit ? '생활 습관. ' + L.habit : ''}`);
};
$('#againBtn').onclick = () => { replayQ = null; wstep = 0; setMode('watch'); renderWatch(); };
$('#nnextBtn').onclick = () => show((cur + 1) % LESSONS.length);

// ── 어른용 상자: 핵심 한 줄 + 알아둘 조건 + 생활 속에서 + 접히는 더 알아보기 ──
//  adult 가 객체면 { core, cond:[...], life, map, more }, 문자열이면 첫 문장 = 핵심, (비유: …) = 그림 속 짝, 나머지 = 더 알아보기
function renderAdult(a) {
  const box = $('#adult'); box.replaceChildren(); if (!a) return;
  let o = a;
  if (typeof a === 'string') {
    let s = a.replace(/^어른용\s*·\s*/, '').trim(), map = '';
    s = s.replace(/\(비유:\s*([^)]*)\)/, (_, m) => { map = m; return ''; }).replace(/\s+\./g, '.').replace(/\s{2,}/g, ' ');
    const parts = s.split(/(?<=다\.|요\.|\)\.)\s+/);
    o = { core: parts[0], map, more: parts.slice(1).join(' ') };
  }
  const el = (tag, cls, txt) => Object.assign(document.createElement(tag), { className: cls || '', textContent: txt || '' });
  const head = (t) => el('b', 'ad-h', t);
  const core = el('div', 'ad-core'); core.append(head('어른용 · 핵심 '), o.core || ''); box.append(core);
  if (o.cond?.length) { const d = el('div', 'ad-cond'); d.append(head('알아둘 조건')); const ul = el('ul'); (Array.isArray(o.cond) ? o.cond : [o.cond]).forEach(c => ul.append(el('li', '', c))); d.append(ul); box.append(d); }
  if (o.life) { const d = el('div', 'ad-life'); d.append(head('생활 속에서 '), o.life); box.append(d); }
  if (o.map || o.more) {
    const det = document.createElement('details'); det.append(el('summary', '', '더 알아보기'));
    if (o.map) { const p = el('div', 'ad-map'); p.append(head('그림 속 짝 '), o.map); det.append(p); }
    if (o.more) det.append(el('div', 'ad-more', o.more));
    box.append(det);
  }
}
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.hidden = false; clearTimeout(toast.id); toast.id = setTimeout(() => el.hidden = true, 3200); }
$('#prevBtn').onclick = () => cur > 0 && show(cur - 1);
$('#nextBtn').onclick = () => show((cur + 1) % LESSONS.length);
$('#homeBtn').onclick = () => { autoCam = false; endLoop(); home(.6); };
$('#voiceBtn').onclick = e => {
  voice = !voice; e.currentTarget.setAttribute('aria-pressed', voice);
  if (voice) { if (mode === 'watch') say(LESSONS[cur].watch[wstep][0]); else if (mode === 'quiz') readQ(); else say(`이걸 ${LESSONS[cur].name.term}${LESSONS[cur].name.josa || irago(LESSONS[cur].name.term)} 해요! ${LESSONS[cur].name.what}`); }
  else window.speechSynthesis?.cancel();
};

// 글꼴(Jua)을 먼저 받아야 3D 글자가 예쁘게 나와요 (글자 조각별로 내려받는 구글 폰트 대응)
const allText = JSON.stringify(LESSONS) + Object.values(SCENES).map(f => f.toString()).join('') + '0123456789';
Promise.race([document.fonts?.load?.("78px Jua", allText) || Promise.resolve(), new Promise(r => setTimeout(r, 2500))]).catch(() => {}).then(() => show(0));
