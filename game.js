'use strict';
/* Rundgang ZIM10 GmbH – Holzbalkendecke für Familie Hofmann
   Pixelspiel: im Betrieb Infos sammeln (8 Notizen), Schichten stapeln, Familie beraten. */
(function () {
  const T = 16, COLS = 20, ROWS = 14, SC = 3;
  const MAP = [
    '####################',
    '#.....#......#.....#',
    '#.....#......#.....#',
    '#.....#......#.....#',
    '#.....#......#.....#',
    '###.#####.######.###',
    '#..................#',
    '#..................#',
    '###.######.#####.###',
    '#.....#......#.....#',
    '#.....#......#.....#',
    '#.....#......#.....#',
    '#.....#......#.....#',
    '####################'
  ];
  const $ = id => document.getElementById(id);
  const cv = $('game'); cv.width = COLS * T * SC; cv.height = ROWS * T * SC;
  const ctx = cv.getContext('2d'); ctx.imageSmoothingEnabled = false;

  /* ---------- Inhalte ---------- */
  const NOTES = [
    { id: 1, t: 'Luftschall und Trittschall', w: 'Infowand im Flur',
      n: 'Luftschall (Sprache, Musik) braucht Masse, also schwere Schichten wie Zementestrich und Betonplatten. Trittschall (Schritte) braucht Federn und Trennen, also Trittschalldämmung und eine Unterdecke an Federbügeln.' },
    { id: 2, t: 'Wohnungstrenndecke', w: 'Infowand im Flur',
      n: "Die Großeltern haben unten eine eigene Wohnung. Die Decke ist also eine Wohnungstrenndecke. Luftschalldämm-Maß R'w mindestens 54 dB, Trittschallpegel L'n,w höchstens 50 dB." },
    { id: 3, t: 'Schallbrücken', w: 'Thomas in der Werkstatt',
      n: 'Eine Schallbrücke ist eine starre Verbindung, über die der Schall an der Dämmung vorbeiläuft. Der Randdämmstreifen trennt den Estrich von der Wand. Federbügel trennen die Unterdecke von den Balken.' },
    { id: 4, t: 'Brandschutz', w: 'Fachzeitschrift im Pausenraum',
      n: 'Die Decke muss mindestens F30 erreichen, also 30 Minuten einem Brand standhalten. Abgehängt schützt die Gipsplatte die Balken. Bei sichtbaren Balken braucht es einen ausreichend großen Querschnitt.' },
    { id: 5, t: 'Fußbodenaufbau', w: 'Lager, Regal 1',
      n: 'Von oben: Bodenbelag, Zementestrich 50 mm mit Fußbodenheizung, Trennlage aus PE-Folie, Trittschalldämmung 30 mm. Rundum an der Wand der Randdämmstreifen.' },
    { id: 6, t: 'Masse und Tragwerk', w: 'Lager, Regal 2',
      n: 'Betonplatten 50 mm bringen Masse gegen Luftschall. Darunter die OSB-Platte 22 mm, bei sichtbaren Balken stattdessen eine Sichtschalung 25 mm. Die Holzbalken (z. B. 12/22 cm) tragen alles.' },
    { id: 7, t: 'Unterdecke', w: 'Lager, Regal 3',
      n: 'Nur bei der abgehängten Decke. Hohlraumdämmung 100 mm zwischen den Balken, Federbügel mit Lattung 24 mm, unten eine Gipsplatte 12,5 mm.' },
    { id: 8, t: 'Zwei Wege und die Optik', w: 'Musterwand im Schauraum',
      n: 'Abgehängt: besserer Schall- und Brandschutz, Leitungen verschwinden, aber das Holz ist nicht zu sehen. Sichtbar: warme Holzoptik und sichtbare Zimmererarbeit, aber weniger Schall- und Brandschutz.' }
  ];
  const LAYERS_BEK = [
    ['Bodenbelag', '20 mm', '#b9b9b9'],
    ['Zementestrich mit Fußbodenheizung', '50 mm', '#d8d2c4'],
    ['Trennlage (PE-Folie)', '', '#3a3a3a'],
    ['Trittschalldämmung', '30 mm', '#9cc27a'],
    ['Betonplatten', '50 mm', '#9ea4ab'],
    ['OSB-Platte', '22 mm', '#d7b06a'],
    ['Holzbalken mit Hohlraumdämmung 100 mm', '220 mm', '#c98d4b'],
    ['Federbügel mit Lattung', '24 mm', '#7a5a3a'],
    ['Gipsplatte', '12,5 mm', '#f1f1f1']
  ];
  const LAYERS_SICHT = [
    ['Bodenbelag', '20 mm', '#b9b9b9'],
    ['Zementestrich mit Fußbodenheizung', '50 mm', '#d8d2c4'],
    ['Trennlage (PE-Folie)', '', '#3a3a3a'],
    ['Trittschalldämmung', '30 mm', '#9cc27a'],
    ['Betonplatten', '50 mm', '#9ea4ab'],
    ['Sichtschalung', '25 mm', '#e2c08a'],
    ['Holzbalken, sichtbar', '12/22 cm', '#c98d4b']
  ];
  const STACK = ['Bodenbelag', 'Zementestrich', 'Trennlage (PE-Folie)', 'Trittschalldämmung', 'Betonplatten', 'OSB-Platte', 'Holzbalken', 'Federbügel mit Lattung', 'Gipsplatte'];
  const STACK_COL = ['#b9b9b9', '#d8d2c4', '#5b5b5b', '#9cc27a', '#9ea4ab', '#d7b06a', '#c98d4b', '#7a5a3a', '#f1f1f1'];
  const QUIZ = [
    ['Estrich schwimmend auf Trittschalldämmung verlegen', [1, 0, 0]],
    ['Gipsplatte unter die Balken schrauben', [1, 1, 0]],
    ['Balken weiß lasieren', [0, 0, 1]],
    ['Randdämmstreifen an der Wand einbauen', [1, 0, 0]],
    ['Balkenquerschnitt vergrößern', [0, 1, 0]],
    ['Fußbodenheizung im Estrich verlegen', [0, 0, 1]],
    ['Unterdecke an Federbügeln abhängen', [1, 0, 0]]
  ];

  /* ---------- Figuren ---------- */
  const LOOK = {
    me: { hair: '#5a3b22', shirt: '#ffffff', pants: '#1b1b1b', hat: '#1b1b1b' },
    chef: { hair: '#9a9a9a', shirt: '#9cc3e6', pants: '#6b5b45' },
    thomas: { hair: '#8a3f1c', shirt: '#1f4e79', pants: '#1b1b1b', beard: true },
    sabine: { hair: '#d9a441', shirt: '#1f4e79', pants: '#1b1b1b', long: true },
    herr: { hair: '#3b2b1e', shirt: '#4f8a4b', pants: '#2f4057' },
    frau: { hair: '#2a1a12', shirt: '#c0504d', pants: '#2f4057', long: true },
    oma: { hair: '#dcdcdc', shirt: '#8064a2', pants: '#4a4a5a', long: true },
    opa: { hair: '#cfcfcf', shirt: '#8a6a45', pants: '#4a4a5a' }
  };
  const PEOPLE = [
    { k: 'chef', x: 3, y: 1, dir: 'down' },
    { k: 'thomas', x: 16, y: 2, dir: 'left' },
    { k: 'sabine', x: 15, y: 10, dir: 'down' },
    { k: 'herr', x: 8, y: 2, dir: 'right' },
    { k: 'frau', x: 11, y: 2, dir: 'left' },
    { k: 'oma', x: 9, y: 1, dir: 'down' },
    { k: 'opa', x: 10, y: 1, dir: 'down' }
  ];
  const NAMES = { chef: 'Chef', thomas: 'Thomas', sabine: 'Sabine', herr: 'Herr Hofmann', frau: 'Frau Hofmann', oma: 'Oma Hofmann', opa: 'Opa Hofmann', me: 'Du' };

  /* ---------- Zustand ---------- */
  const S = { notes: [], thomasQ: false, stack: false, family: 0, choice: null, intro: false };
  function save() { try { localStorage.setItem('zim10deckeV2', JSON.stringify(S)); } catch (e) { } }
  function load() { try { const d = JSON.parse(localStorage.getItem('zim10deckeV2') || 'null'); if (d) Object.assign(S, d); } catch (e) { } }
  const has = id => S.notes.includes(id);
  const allNotes = () => S.notes.length >= 8;

  /* ---------- Objekte ---------- */
  const OBJ = [
    { id: 'chef', label: 'Mit dem Chef sprechen', tiles: [[3, 1], [2, 2], [3, 2]], mark: [3, 1], pend: () => false, act: talkChef },
    { id: 'family', label: 'Familie Hofmann beraten', tiles: [[9, 2], [10, 2], [9, 3], [10, 3], [8, 2], [11, 2], [9, 1], [10, 1]], mark: [9, 1], markX: 8, pend: () => allNotes() && S.stack && S.family < 4, green: true, act: talkFamily },
    { id: 'thomas', label: 'Mit Thomas sprechen', tiles: [[16, 2]], mark: [16, 2], pend: () => !has(3), act: talkThomas },
    { id: 'wand', label: 'Infowand lesen', tiles: [[13, 5], [14, 5], [15, 5]], mark: [14, 6], pend: () => !has(1) || !has(2), act: readWand },
    { id: 'heft', label: 'Fachzeitschrift lesen', tiles: [[2, 10], [3, 10]], mark: [2, 10], markX: 8, pend: () => !has(4), act: readHeft },
    { id: 'r1', label: 'Regal 1 ansehen', tiles: [[14, 12]], mark: [14, 12], pend: () => !has(5), act: () => readRegal(1) },
    { id: 'r2', label: 'Regal 2 ansehen', tiles: [[16, 12]], mark: [16, 12], pend: () => !has(6), act: () => readRegal(2) },
    { id: 'r3', label: 'Regal 3 ansehen', tiles: [[18, 12]], mark: [18, 12], pend: () => !has(7), act: () => readRegal(3) },
    { id: 'sabine', label: 'Mit Sabine sprechen', tiles: [[15, 10]], mark: [15, 10], pend: () => !S.stack, act: talkSabine },
    { id: 'muster', label: 'Musterwand ansehen', tiles: [[8, 13], [9, 13], [10, 13], [11, 13]], mark: [9, 13], markX: 8, pend: () => !has(8), act: readMuster }
  ];
  const DECOR = [[1, 1], [5, 1], [14, 1], [15, 1], [18, 1], [17, 3], [18, 3], [18, 6], [5, 9], [1, 12], [2, 12], [7, 9], [12, 9], [18, 9]];
  const solid = new Set();
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === '#') solid.add(x + ',' + y);
  OBJ.forEach(o => o.tiles.forEach(([x, y]) => solid.add(x + ',' + y)));
  DECOR.forEach(([x, y]) => solid.add(x + ',' + y));
  const isSolid = (x, y) => x < 0 || y < 0 || x >= COLS || y >= ROWS || solid.has(x + ',' + y);

  function roomAt(x, y) {
    if (y >= 5 && y <= 8) return 'Flur';
    if (y < 5) return x <= 5 ? 'Büro' : x <= 12 ? 'Besprechungsraum' : 'Werkstatt';
    return x <= 5 ? 'Pausenraum' : x <= 12 ? 'Schauraum' : 'Lager';
  }
  const ROOMSUB = { 'Büro': 'Hier sitzt der Chef', 'Besprechungsraum': 'Familie Hofmann wartet', 'Werkstatt': 'Thomas arbeitet hier', 'Flur': 'Mit Infowand', 'Pausenraum': 'Hier liegt die Fachzeitschrift', 'Schauraum': 'Musterwand mit Deckenaufbauten', 'Lager': 'Sabine und die Regale' };

  /* ---------- Spieler und Bewegung ---------- */
  const P = { x: 3, y: 4, px: 3 * T, py: 4 * T, dir: 'up', moving: false, tx: 3, ty: 4, path: [], after: null, step: 0 };
  const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const held = new Set();
  let paused = false;

  function tryStep(d) {
    const [dx, dy] = DIRS[d]; P.dir = d;
    const nx = P.x + dx, ny = P.y + dy;
    if (isSolid(nx, ny)) return false;
    P.tx = nx; P.ty = ny; P.moving = true; return true;
  }
  function bfs(goals) {
    const key = (x, y) => x + ',' + y, prev = new Map(), q = [[P.x, P.y]]; prev.set(key(P.x, P.y), null);
    const gs = new Set(goals.map(([x, y]) => key(x, y)));
    while (q.length) {
      const [x, y] = q.shift();
      if (gs.has(key(x, y))) {
        const path = []; let k = key(x, y);
        while (k && k !== key(P.x, P.y)) { const [a, b] = k.split(',').map(Number); path.unshift([a, b]); k = prev.get(k); }
        return path;
      }
      for (const [dx, dy] of Object.values(DIRS)) {
        const nx = x + dx, ny = y + dy, k = key(nx, ny);
        if (!isSolid(nx, ny) && !prev.has(k)) { prev.set(k, key(x, y)); q.push([nx, ny]); }
      }
    }
    return null;
  }
  function nearObj() {
    const [fx, fy] = DIRS[P.dir];
    let best = null, bs = -1;
    for (const o of OBJ) for (const [x, y] of o.tiles) {
      const d = Math.abs(x - P.x) + Math.abs(y - P.y);
      if (d === 1) { const s = (x === P.x + fx && y === P.y + fy) ? 2 : 1; if (s > bs) { bs = s; best = o; } }
    }
    return best;
  }
  function faceTo(o) {
    for (const [x, y] of o.tiles) for (const [d, [dx, dy]] of Object.entries(DIRS)) if (P.x + dx === x && P.y + dy === y) { P.dir = d; return; }
  }
  function interact() { if (paused) return; const o = nearObj(); if (o) { faceTo(o); o.act(); } }
  function goTo(tx, ty) {
    if (paused) return;
    const o = OBJ.find(o => o.tiles.some(([x, y]) => x === tx && y === ty));
    let goals;
    if (o) {
      goals = []; o.tiles.forEach(([x, y]) => Object.values(DIRS).forEach(([dx, dy]) => { if (!isSolid(x + dx, y + dy)) goals.push([x + dx, y + dy]); }));
    } else if (!isSolid(tx, ty)) goals = [[tx, ty]]; else return;
    if (o && nearObj() === o) { faceTo(o); o.act(); return; }
    const path = bfs(goals); if (!path) return;
    P.path = path; P.after = o || null;
    if (!path.length && o) { faceTo(o); o.act(); }
  }

  let last = performance.now();
  function update(now) {
    const dt = Math.min(50, now - last); last = now;
    if (!paused) {
      if (!P.moving) {
        if (P.path.length) {
          const [nx, ny] = P.path.shift();
          const d = Object.entries(DIRS).find(([, [dx, dy]]) => P.x + dx === nx && P.y + dy === ny);
          if (d && !tryStep(d[0])) P.path = [];
        } else if (P.after) { const o = P.after; P.after = null; faceTo(o); o.act(); }
        else { for (const d of ['up', 'down', 'left', 'right']) if (held.has(d)) { tryStep(d); break; } }
      }
      if (P.moving) {
        const sp = T / 115 * dt, gx = P.tx * T, gy = P.ty * T;
        const mv = (a, b) => a < b ? Math.min(b, a + sp) : Math.max(b, a - sp);
        P.px = mv(P.px, gx); P.py = mv(P.py, gy); P.step += dt;
        if (P.px === gx && P.py === gy) { P.x = P.tx; P.y = P.ty; P.moving = false; onArrive(); }
      }
    }
    draw(now);
    requestAnimationFrame(update);
  }
  let lastRoom = '';
  function onArrive() {
    const r = roomAt(P.x, P.y);
    if (r !== lastRoom) { lastRoom = r; $('ort').innerHTML = r + '<small>' + ROOMSUB[r] + '</small>'; }
  }

  /* ---------- Zeichnen ---------- */
  function R(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }
  const FLOOR = { 'Büro': ['#d9c9a3', '#d2c198'], 'Besprechungsraum': ['#dfe6ee', '#d6dee8'], 'Werkstatt': ['#c99d62', '#bf9258'], 'Flur': ['#cfcfcf', '#c4c4c4'], 'Pausenraum': ['#e6d3bf', '#dccab4'], 'Schauraum': ['#e9dcc6', '#dfd0b6'], 'Lager': ['#b6b6b6', '#adadad'] };
  function drawFloor(x, y) {
    const r = roomAt(x, y), [a, b] = FLOOR[r], px = x * T, py = y * T;
    R(px, py, T, T, (x + y) % 2 ? a : b);
    if (r === 'Werkstatt' || r === 'Schauraum') { R(px, py + 7, T, 1, 'rgba(0,0,0,.08)'); R(px + ((y % 2) ? 5 : 11), py, 1, 7, 'rgba(0,0,0,.08)'); R(px + ((y % 2) ? 11 : 3), py + 8, 1, 8, 'rgba(0,0,0,.08)'); }
    if (r === 'Lager') { R(px + (x * 7 % 13), py + (y * 5 % 11), 1, 1, '#999'); R(px + (x * 3 % 11) + 2, py + (y * 9 % 13), 1, 1, '#c8c8c8'); }
  }
  function drawWall(x, y) {
    const px = x * T, py = y * T;
    R(px, py, T, T, '#4f4338');
    const below = y + 1 < ROWS && MAP[y + 1][x] === '.';
    if (below) { R(px, py + 9, T, 7, '#8a7865'); R(px, py + 9, T, 1, '#a89580'); R(px, py + 15, T, 1, '#5e5041'); }
    else R(px, py, T, 2, '#5c4f43');
  }
  function sign(txt, tx, ty, w) {
    const px = tx * T + 1, py = ty * T + 10;
    R(px, py, w * T - 2, 5, '#f4efe4'); R(px, py + 5, w * T - 2, 1, '#2e2a25');
    ctx.fillStyle = '#1f4e79'; ctx.font = 'bold 4.4px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(txt, px + (w * T - 2) / 2, py + 2.8);
  }
  function desk(x, y, w) { const px = x * T, py = y * T; R(px, py + 3, w * T, 10, '#8b5a2b'); R(px, py + 3, w * T, 2, '#a86f3a'); R(px + 1, py + 13, 2, 3, '#5a3a1c'); R(px + w * T - 3, py + 13, 2, 3, '#5a3a1c'); }
  function plant(x, y) { const px = x * T, py = y * T; R(px + 5, py + 10, 6, 5, '#a0522d'); R(px + 3, py + 3, 10, 7, '#3f8f3f'); R(px + 5, py + 1, 6, 4, '#4fa64f'); R(px + 7, py + 5, 2, 2, '#2e6e2e'); }
  function drawDecor() {
    plant(1, 1); plant(18, 6); plant(7, 9); plant(12, 9);
    // Büro: Regal, Schreibtisch, Bildschirm
    R(5 * T + 2, 1 * T, 12, 15, '#6b4a2b'); for (let i = 0; i < 3; i++) { R(5 * T + 3, T + 2 + i * 5, 10, 3, ['#c0504d', '#1f4e79', '#9bbb59'][i]); }
    desk(2, 2, 2); R(2 * T + 3, 2 * T, 8, 5, '#222'); R(2 * T + 4, 2 * T + 1, 6, 3, '#5aa0e0'); R(3 * T + 4, 2 * T + 5, 7, 3, '#fff');
    // Besprechung: Tisch 2x2
    R(9 * T + 1, 2 * T + 2, 2 * T - 2, 2 * T - 4, '#9a6a3a'); R(9 * T + 1, 2 * T + 2, 2 * T - 2, 2, '#b57e45');
    R(9 * T + 6, 2 * T + 8, 8, 6, '#fff'); R(9 * T + 7, 2 * T + 9, 6, 1, '#888'); R(10 * T + 6, 3 * T + 2, 5, 5, '#e8e8e8');
    // Werkstatt: Hobelbank, Säge, Holzstapel
    desk(14, 1, 2); R(14 * T + 4, T + 1, 14, 2, '#d9b27a'); R(15 * T + 8, T, 5, 3, '#777');
    R(17 * T, 3 * T + 3, 2 * T, 9, '#666'); R(17 * T + 12, 3 * T, 8, 3, '#bbb'); R(17 * T + 2, 3 * T + 12, 2, 4, '#444'); R(19 * T - 4, 3 * T + 12, 2, 4, '#444');
    for (let i = 0; i < 4; i++) R(18 * T + 1, T + 2 + i * 3, 14, 3, i % 2 ? '#d9a86a' : '#c8945a');
    // Flur: Infowand
    const iw = 13 * T + 1; R(iw, 5 * T + 1, 3 * T - 2, 13, '#c69a5e'); R(iw, 5 * T + 1, 3 * T - 2, 1, '#8a6a3a');
    R(iw + 3, 5 * T + 3, 18, 10, '#fff'); R(iw + 5, 5 * T + 5, 14, 1, '#1f4e79'); for (let i = 0; i < 3; i++) R(iw + 5, 5 * T + 8 + i * 2, 12 - i * 2, 1, '#999');
    R(iw + 25, 5 * T + 3, 18, 10, '#fff'); R(iw + 27, 5 * T + 5, 14, 1, '#c0504d'); for (let i = 0; i < 3; i++) R(iw + 27, 5 * T + 8 + i * 2, 13 - i * 3, 1, '#999');
    // Pausenraum: Tisch mit Heft, Kaffeemaschine, Sofa
    desk(2, 10, 2); R(2 * T + 10, 10 * T + 5, 9, 7, '#fff'); R(2 * T + 11, 10 * T + 6, 7, 2, '#c0504d'); R(2 * T + 11, 10 * T + 9, 6, 1, '#888');
    R(3 * T + 8, 10 * T + 5, 4, 4, '#fff'); R(3 * T + 9, 10 * T + 6, 2, 2, '#6b4226');
    R(5 * T + 3, 9 * T + 1, 10, 14, '#333'); R(5 * T + 5, 9 * T + 4, 6, 3, '#c0504d'); R(5 * T + 6, 9 * T + 10, 4, 3, '#fff');
    R(1 * T + 1, 12 * T + 3, 2 * T - 2, 12, '#4f6d8f'); R(1 * T + 1, 12 * T + 3, 2 * T - 2, 4, '#5f80a5');
    // Schauraum: Musterwand mit zwei Tafeln
    miniPanel(8 * T + 2, 13 * T + 1, 'bek'); miniPanel(10 * T + 2, 13 * T + 1, 'sicht');
    // Lager: Regale und Palette
    regal(14, ['#d8d2c4', '#9cc27a', '#b9b9b9']); regal(16, ['#9ea4ab', '#d7b06a', '#c98d4b']); regal(18, ['#f1f1f1', '#e8d36a', '#7a5a3a']);
    R(18 * T + 1, 9 * T + 8, 14, 7, '#b08a55'); R(18 * T + 2, 9 * T + 2, 12, 6, '#9ea4ab'); R(18 * T + 2, 9 * T + 4, 12, 1, '#868c93');
  }
  function miniPanel(px, py, k) {
    R(px, py, 2 * T - 4, 13, '#3a2e24'); R(px + 1, py + 1, 2 * T - 6, 11, '#fff');
    const w = 2 * T - 8, x0 = px + 2;
    R(x0, py + 2, w, 2, '#b9b9b9'); R(x0, py + 4, w, 2, '#d8d2c4'); R(x0, py + 6, w, 1, '#9cc27a');
    if (k === 'bek') { R(x0 + 4, py + 7, 3, 4, '#c98d4b'); R(x0 + 16, py + 7, 3, 4, '#c98d4b'); R(x0, py + 7, w, 4, 'rgba(232,211,106,.6)'); R(x0, py + 10, w, 1, '#ddd'); }
    else { R(x0, py + 7, w, 1, '#e2c08a'); R(x0 + 3, py + 8, 3, 4, '#c98d4b'); R(x0 + 12, py + 8, 3, 4, '#c98d4b'); R(x0 + 20, py + 8, 3, 4, '#c98d4b'); }
  }
  function regal(x, cols) {
    const px = x * T, py = 12 * T;
    R(px + 1, py - 2, 14, 17, '#6b4a2b'); R(px + 2, py - 1, 12, 15, '#3a2a1a');
    cols.forEach((c, i) => { R(px + 2, py + 3 + i * 4, 12, 1, '#6b4a2b'); R(px + 3, py - 1 + i * 4 + 1, 10, 3, c); });
    R(px + 5, py + 12, 6, 3, '#fff'); ctx.fillStyle = '#1f4e79'; ctx.font = 'bold 3.6px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String((x - 12) / 2), px + 8, py + 13.7);
  }
  function drawPerson(px, py, look, dir, walk) {
    const L = LOOK[look], b = walk ? (Math.floor(walk / 120) % 2) : 0;
    R(px + 4, py + 14, 8, 2, 'rgba(0,0,0,.22)');
    R(px + 5, py + 11, 2, 4 - b, L.pants); R(px + 9, py + 11, 2, 3 + b, L.pants);
    R(px + 4, py + 7, 8, 5, L.shirt); R(px + 4, py + 7, 8, 1, 'rgba(0,0,0,.12)');
    if (L.shirt === '#ffffff') R(px + 7, py + 7, 2, 4, '#1b1b1b');
    if (L.shirt === '#1f4e79') { R(px + 9, py + 8, 2, 1, '#ffd54a'); }
    R(px + 3, py + 8, 1, 3, '#f0c8a0'); R(px + 12, py + 8, 1, 3, '#f0c8a0');
    R(px + 5, py + 2, 6, 5, '#f0c8a0');
    R(px + 5, py + 1, 6, 2, L.hair);
    if (L.long) { R(px + 4, py + 2, 1, 6, L.hair); R(px + 11, py + 2, 1, 6, L.hair); }
    if (dir === 'up') R(px + 5, py + 2, 6, 5, L.hair);
    else {
      const o = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
      R(px + 6 + o, py + 4, 1, 1, '#222'); R(px + 9 + o, py + 4, 1, 1, '#222');
      if (L.beard) R(px + 6, py + 6, 4, 1, L.hair);
    }
    if (L.hat) { R(px + 3, py + 1, 10, 1, L.hat); R(px + 5, py - 1, 6, 2, L.hat); }
  }
  function mark(o, now) {
    const [x, y] = o.mark, bob = Math.sin(now / 220) * 1.5;
    const px = x * T + (o.markX || 4) + (o.markX ? 0 : 0), py = y * T - 9 + bob;
    R(px, py, 8, 9, o.green ? '#2e8b57' : '#ffd54a'); R(px, py, 8, 1, 'rgba(255,255,255,.5)');
    R(px + 3, py + 1, 2, 5, o.green ? '#fff' : '#1b1b1b'); R(px + 3, py + 7, 2, 1, o.green ? '#fff' : '#1b1b1b');
  }
  function nameTag(txt, px, py) {
    ctx.font = 'bold 4.2px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(txt).width + 4;
    R(px + 8 - w / 2, py + 15, w, 6, 'rgba(255,255,255,.9)'); ctx.fillStyle = '#1f4e79'; ctx.fillText(txt, px + 8, py + 18.2);
  }
  function draw(now) {
    ctx.setTransform(SC, 0, 0, SC, 0, 0);
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) MAP[y][x] === '#' ? drawWall(x, y) : drawFloor(x, y);
    sign('BÜRO', 4, 5, 2); sign('BESPRECHUNG', 10, 5, 3); sign('WERKSTATT', 17, 5, 2);
    sign('PAUSENRAUM', 4, 8, 2); sign('SCHAURAUM', 11, 8, 2); sign('LAGER', 17, 8, 2);
    drawDecor();
    const ents = PEOPLE.map(p => ({ y: p.y * T, f: () => drawPerson(p.x * T, p.y * T, p.k, p.dir, 0) }));
    ents.push({ y: P.py, f: () => drawPerson(P.px, P.py, 'me', P.dir, P.moving ? P.step : 0) });
    ents.sort((a, b) => a.y - b.y).forEach(e => e.f());
    PEOPLE.forEach(p => { if (Math.abs(p.x - P.x) + Math.abs(p.y - P.y) <= 2 && !['oma', 'opa'].includes(p.k)) nameTag(NAMES[p.k], p.x * T, p.y * T); });
    OBJ.forEach(o => { if (o.pend()) mark(o, now); });
    const o = paused ? null : (P.moving ? null : nearObj());
    const pr = $('prompt');
    if (o) { pr.innerHTML = '<b>OK</b>' + o.label; pr.style.display = 'block'; pr.onclick = () => { faceTo(o); o.act(); }; }
    else pr.style.display = 'none';
  }

  /* ---------- Oberfläche ---------- */
  const ov = $('ov'), panel = $('panel');
  let primary = null;
  function open(html, center) { paused = true; held.clear(); P.path = []; P.after = null; panel.innerHTML = html; ov.classList.toggle('center', !!center); ov.classList.add('show'); panel.scrollTop = 0; primary = panel.querySelector('[data-primary]'); }
  function close() { ov.classList.remove('show'); paused = false; primary = null; }
  function portrait(k) {
    const c = document.createElement('canvas'); c.width = 48; c.height = 48;
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.scale(3, 3);
    const fr = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const L = LOOK[k]; if (!L) return c;
    fr(4, 7, 8, 9, L.shirt); fr(5, 2, 6, 5, '#f0c8a0'); fr(5, 1, 6, 2, L.hair);
    if (L.long) { fr(4, 2, 1, 6, L.hair); fr(11, 2, 1, 6, L.hair); }
    fr(6, 4, 1, 1, '#222'); fr(9, 4, 1, 1, '#222'); if (L.beard) fr(6, 6, 4, 1, L.hair);
    if (L.hat) { fr(3, 1, 10, 1, L.hat); fr(5, -1, 6, 2, L.hat); }
    if (L.shirt === '#1f4e79') fr(9, 8, 2, 1, '#ffd54a');
    return c;
  }
  function talk(lines, done) {
    let i = 0;
    const show = () => {
      const l = lines[i];
      open(`<div class="who"><span id="pt"></span><b>${NAMES[l.k] || l.k}</b></div><div class="say">${l.t}</div><div class="row"><button class="btn" data-primary>${i < lines.length - 1 ? 'Weiter' : 'OK'}</button></div>`);
      $('pt').replaceWith(portrait(l.k));
      primary.onclick = () => { i++; if (i < lines.length) show(); else { close(); done && done(); } };
    };
    show();
  }
  function ask(k, q, opts, right, okT, noT, done) {
    open(`<div class="who"><span id="pt"></span><b>${NAMES[k]}</b></div><div class="say">${q}</div><div id="opts"></div><div id="fb"></div><div class="row" id="rw"></div>`);
    $('pt').replaceWith(portrait(k));
    const box = $('opts');
    opts.forEach((t, j) => {
      const b = document.createElement('button'); b.className = 'opt'; b.textContent = t; box.appendChild(b);
      b.onclick = () => {
        if (j === right) {
          box.querySelectorAll('.opt').forEach(x => x.disabled = true); b.classList.add('ok');
          $('fb').innerHTML = `<div class="fb ok">${okT}</div>`;
          $('rw').innerHTML = '<button class="btn" data-primary>Weiter</button>'; primary = $('rw').firstChild;
          primary.onclick = () => { close(); done && done(); };
        } else { b.classList.add('no'); $('fb').innerHTML = `<div class="fb no">${noT}</div>`; }
      };
    });
  }
  function card(title, sub, html, btn, done) {
    open(`<h2>${title}</h2><div class="sub">${sub}</div>${html}<div class="row"><button class="btn" data-primary>${btn}</button></div>`, true);
    primary.onclick = () => { close(); done && done(); };
    return panel;
  }
  let toastT = null;
  function toast(t) { const el = $('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2600); }
  function gain(ids) {
    const nw = ids.filter(id => !has(id));
    nw.forEach(id => S.notes.push(id)); S.notes.sort((a, b) => a - b);
    if (nw.length) {
      toast(nw.length === 1 ? 'Neue Notiz: ' + NOTES[nw[0] - 1].t : nw.length + ' neue Notizen im Notizbuch');
      $('bNotes').textContent = 'Notizbuch ' + S.notes.length + '/8';
      save();
      if (allNotes() && S.stack && S.family === 0) setTimeout(() => toast('Alles beisammen. Familie Hofmann wartet im Besprechungsraum!'), 2800);
    }
  }
  function notebook() {
    let h = '<h2>Notizbuch</h2><div class="sub">' + S.notes.length + ' von 8 Notizen gesammelt. Übertrage das Wichtigste auf dein Arbeitsblatt.</div>';
    NOTES.forEach(n => {
      h += has(n.id) ? `<div class="note"><b>${n.id}  ${n.t}</b>${n.n}</div>` : `<div class="note miss"><b>${n.id}  noch offen</b>Tipp: ${n.w}</div>`;
    });
    h += `<div class="note ${S.stack ? '' : 'miss'}"><b>Schichten stapeln</b>${S.stack ? 'Erledigt bei Sabine im Lager.' : 'Noch offen. Sabine im Lager wartet auf dich.'}</div>`;
    h += '<div class="row"><button class="btn ghost" id="reset">Neu starten</button><button class="btn" data-primary>Zurück zum Rundgang</button></div>';
    open(h, true);
    primary.onclick = close;
    $('reset').onclick = () => { if (confirm('Wirklich von vorne beginnen? Alle Notizen werden gelöscht.')) { try { localStorage.removeItem('zim10deckeV2'); } catch (e) { } location.reload(); } };
  }
  const AUFTRAG = 'Familie Hofmann baut ihr Haus um. Oben wohnt künftig die Familie, unten die Großeltern in ihrer eigenen Wohnung. Oben kommt eine Fußbodenheizung rein. Die Familie kennt sich mit Holzbalkendecken nicht aus und will wissen, was bei der Decke dazwischen möglich ist. Sie wartet im Besprechungsraum. Hör dich vorher im Betrieb um und sammle deine Notizen. Thomas ist in der Werkstatt, Sabine im Lager.';
  function auftrag(first) {
    open(`<div class="who"><span id="pt"></span><b>Nachricht vom Chef</b></div><div class="say">${first ? 'Servus und willkommen bei der ZIM10 GmbH! ' : ''}${AUFTRAG}</div><div class="row"><button class="btn" data-primary>${first ? 'Los geht’s' : 'OK'}</button></div>`, true);
    $('pt').replaceWith(portrait('chef'));
    primary.onclick = () => { close(); if (first) { S.intro = true; save(); } };
  }

  /* ---------- Stationen ---------- */
  function nextHint() {
    const miss = NOTES.filter(n => !has(n.id));
    if (miss.length) return 'Dir fehlen noch ' + miss.length + ' Notizen. Schau mal hier vorbei: ' + [...new Set(miss.map(n => n.w))].join(', ') + '.';
    if (!S.stack) return 'Sabine im Lager wollte dir noch etwas zeigen.';
    if (S.family < 4) return 'Super, du hast alles beisammen. Familie Hofmann wartet im Besprechungsraum.';
    return 'Gute Beratung! Jetzt skizzierst du den Aufbau auf deinem Arbeitsblatt.';
  }
  function talkChef() { talk([{ k: 'chef', t: nextHint() }]); }

  function talkThomas() {
    if (has(3)) { talk([{ k: 'thomas', t: 'Denk an die Schallbrücken! Und schau ruhig noch bei Sabine im Lager vorbei, die hat alles schön sortiert.' }]); return; }
    talk([
      { k: 'thomas', t: 'Servus! Du bist also der Neue. Der Chef hat erzählt, du berätst die Hofmanns wegen ihrer Decke.' },
      { k: 'thomas', t: 'Dann pass auf Schallbrücken auf. Das sind starre Verbindungen, über die der Schall an der Dämmung vorbeiläuft. Schon eine einzige macht viel kaputt.' },
      { k: 'thomas', t: 'Die erste Falle ist der Estrich. Berührt er die Wand, läuft der Trittschall über die Wand ins Erdgeschoss. Deshalb stellen wir rundum einen Randdämmstreifen auf.' },
      { k: 'thomas', t: 'Die zweite Falle ist die Unterdecke. Schraubst du die Lattung direkt an die Balken, wandert der Schall einfach mit. Darum hängen wir sie an Federbügeln ab.' }
    ], () => ask('thomas', 'Kurze Frage an dich. Angenommen, wir vergessen beim Estrich den Randdämmstreifen. Was passiert?',
      ['Nichts, der Estrich ist ja schwer genug.', 'Es entsteht eine Schallbrücke. Der Trittschall läuft über die Wand nach unten.', 'Die Fußbodenheizung wird nicht mehr richtig warm.'], 1,
      'Genau! Merk dir das für die Beratung.', 'Nicht ganz. Denk an die starre Verbindung zwischen Estrich und Wand.',
      () => { S.thomasQ = true; gain([3]); }));
  }
  function readWand() {
    card('Infowand im Flur', 'Zwei Aushänge zum Schallschutz bei Decken',
      `<div class="cards">
        <div class="card paper"><h3>Luftschall und Trittschall</h3>
          <p>Luftschall entsteht durch Sprache, Musik und Fernseher. Er bringt die Decke zum Schwingen. Dagegen hilft <b>Masse</b>. Je schwerer und dichter eine Schicht ist, desto weniger Schall kommt durch. Schwere Schichten sind zum Beispiel Zementestrich und Betonplatten.</p>
          <p>Trittschall entsteht durch Schritte, Stühlerücken oder herunterfallende Dinge. Er geht direkt in die Decke. Dagegen helfen <b>federnde und trennende Schichten</b>. Dazu gehören die Trittschalldämmung unter dem schwimmenden Estrich und eine Unterdecke, die an Federbügeln hängt.</p></div>
        <div class="card paper"><h3>Wohnungstrenndecke</h3>
          <p>Trennt eine Decke zwei Wohnungen, ist sie eine Wohnungstrenndecke. Das gilt auch, wenn unten die eigenen Großeltern wohnen. Dann gelten strengere Werte als im Einfamilienhaus.</p>
          <ul><li>Luftschalldämm-Maß <b>R'w mindestens 54 dB</b>. Hier ist ein hoher Wert gut.</li>
          <li>Norm-Trittschallpegel <b>L'n,w höchstens 50 dB</b>. Hier ist ein niedriger Wert gut.</li></ul>
          <p>Die Werte sind Mindestanforderungen nach DIN 4109-1.</p></div>
      </div>`, 'In mein Notizbuch', () => gain([1, 2]));
  }
  function readHeft() {
    card('Fachzeitschrift „Holzbau heute“', 'Liegt aufgeschlagen auf dem Tisch im Pausenraum',
      `<div class="cards">
        <div class="card paper"><h3>Brandschutz bei Holzbalkendecken</h3>
          <p>Holzbalkendecken müssen mindestens die Feuerwiderstandsklasse <b>F30</b> erreichen. Die Decke muss einem Brand also mindestens <b>30 Minuten</b> standhalten.</p>
          <p>Bei der abgehängten Decke schützt die <b>Gipsplatte</b> die Balken von unten. Gips brennt nicht.</p>
          <p>Bei sichtbaren Balken fehlt dieser Schutz. Die Balken brauchen deshalb einen <b>ausreichend großen Querschnitt</b>. Sie brennen außen langsam an, der Kern trägt weiter.</p>
          <p>Zementestrich brennt nicht. OSB-Platten und Bretter sind brennbar.</p></div>
        <div class="card"><h3>Übrigens</h3>
          <p>Neben der Holzbalkendecke gibt es auch Massivholzdecken, zum Beispiel aus Brettsperrholz oder Brettstapelholz. Sie bestehen aus vollen Holzlagen statt aus einzelnen Balken. Für Familie Hofmann bleiben wir bei der Holzbalkendecke.</p></div>
      </div>`, 'In mein Notizbuch', () => gain([4]));
  }
  const REGAL = {
    1: ['Regal 1. Fußboden', [['Bodenbelag', '20 mm', 'Nutzschicht, schützt den Estrich', '#b9b9b9'], ['Zementestrich', '50 mm', 'schwer, verteilt die Last, nimmt die Rohre der Fußbodenheizung auf', '#d8d2c4'], ['Trennlage aus PE-Folie', '', 'hält die Nässe des frischen Estrichs von der Dämmung fern', '#3a3a3a'], ['Trittschalldämmung', '30 mm', 'federnd, darauf schwimmt der Estrich', '#9cc27a'], ['Randdämmstreifen', '8 mm', 'läuft rundum an der Wand und trennt Estrich und Belag von der Wand', '#ffffff']], 5],
    2: ['Regal 2. Masse und Tragwerk', [['Betonplatten', '50 mm', 'zusätzliche Masse gegen Luftschall, wichtig für die Wohnungstrenndecke', '#9ea4ab'], ['OSB-Platte', '22 mm', 'trägt den Fußbodenaufbau, bei der abgehängten Decke', '#d7b06a'], ['Sichtschalung', '25 mm', 'statt OSB, wenn die Balken sichtbar bleiben, von unten zu sehen', '#e2c08a'], ['Holzbalken', 'z. B. 12/22 cm', 'tragen die Decke und leiten die Lasten in die Wände', '#c98d4b']], 6],
    3: ['Regal 3. Unterdecke', [['Hohlraumdämmung', '100 mm', 'liegt zwischen den Balken und schluckt Schall im Hohlraum', '#e8d36a'], ['Federbügel mit Lattung', '24 mm', 'hängen die Unterdecke federnd ab, keine Schallbrücke', '#7a5a3a'], ['Gipsplatte', '12,5 mm', 'bringt Masse nach unten und schützt die Balken im Brandfall', '#f1f1f1']], 7]
  };
  function readRegal(n) {
    const [t, items, note] = REGAL[n];
    let h = '<ul class="layers">' + items.map(i => `<li><span class="sw" style="background:${i[3]}"></span><div><b>${i[0]}</b>${i[1] ? ' · ' + i[1] : ''}<br><span style="color:#5b6573">${i[2]}</span></div></li>`).join('') + '</ul>';
    if (n === 3) h += '<p class="sub">Die Unterdecke gibt es nur bei der abgehängten Decke.</p>';
    card(t, 'Sabine hat das Lager nach Material sortiert', h, 'In mein Notizbuch', () => { gain([note]); if (has(5) && has(6) && has(7) && !S.stack) setTimeout(() => toast('Alle Regale gesehen. Sprich jetzt mit Sabine.'), 2700); });
  }
  function talkSabine() {
    if (S.stack) { talk([{ k: 'sabine', t: 'Das Stapeln hat super geklappt. Viel Erfolg bei den Hofmanns!' }]); return; }
    if (!(has(5) && has(6) && has(7))) {
      talk([{ k: 'sabine', t: 'Hallo! Hier im Lager liegt alles, was wir für eine Holzbalkendecke brauchen. Ich habe es nach Material sortiert.' },
      { k: 'sabine', t: 'Schau dir die drei Regale an der Wand an. Dann komm wieder zu mir, ich habe eine kleine Aufgabe für dich.' }]); return;
    }
    talk([{ k: 'sabine', t: 'Du hast dir alle Regale angesehen. Jetzt du! Stapel die Schichten einer abgehängten Decke in der richtigen Reihenfolge. Fang oben beim Fußboden an.' }], stackGame);
  }
  function stackGame() {
    const order = STACK.map((n, i) => i).sort(() => Math.random() - .5);
    let next = 0;
    open(`<h2>Schichten stapeln</h2><div class="sub">Tippe die Schichten der abgehängten Decke von oben nach unten an.</div>
      <div class="stackwrap"><div class="pile" id="pile"></div><div><b>Deine Decke</b><div class="stack" id="stk"><div style="color:#8a929c;font-weight:400">oben (Fußboden)</div></div></div></div>
      <div id="fb"></div><div class="row" id="rw"></div>`, true);
    const pile = $('pile');
    order.forEach(i => {
      const b = document.createElement('button'); b.textContent = STACK[i]; pile.appendChild(b);
      b.onclick = () => {
        if (i === next) {
          b.remove();
          const d = document.createElement('div'); d.style.background = STACK_COL[i]; if (i === 2 || i === 7) d.style.color = '#fff'; d.textContent = (i + 1) + '  ' + STACK[i]; $('stk').appendChild(d);
          next++; $('fb').innerHTML = '';
          if (next === STACK.length) {
            $('fb').innerHTML = '<div class="fb ok">Perfekt! Den Randdämmstreifen stellen wir rundum an der Wand auf. Er liegt deshalb nicht im Stapel.</div>';
            $('rw').innerHTML = '<button class="btn" data-primary>Fertig</button>'; primary = $('rw').firstChild;
            primary.onclick = () => { close(); S.stack = true; save(); toast('Stapeln erledigt'); if (allNotes()) setTimeout(() => toast('Alles beisammen. Familie Hofmann wartet im Besprechungsraum!'), 2700); };
          }
        } else {
          b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
          $('fb').innerHTML = `<div class="fb no">${next === 0 ? 'Das liegt nicht ganz oben. Womit beginnt der Fußboden?' : 'Das liegt nicht direkt unter „' + STACK[next - 1] + '“. Schau in deine Notizen.'}</div>`;
        }
      };
    });
  }
  function sectionCanvas(kind) {
    const c = document.createElement('canvas'); c.width = 360; c.height = 200;
    const g = c.getContext('2d'); const fr = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    fr(0, 0, 360, 200, '#fff');
    fr(0, 0, 40, 200, '#cfc6b8'); g.save(); g.beginPath(); g.rect(0, 0, 40, 200); g.clip(); g.strokeStyle = '#9b9182'; for (let i = -40; i < 240; i += 10) { g.beginPath(); g.moveTo(0, i); g.lineTo(40, i - 40); g.stroke(); } g.restore();
    let y = 20; const X = 44, W = 300;
    const lay = (h, col) => { fr(X, y, W, h, col); g.strokeStyle = '#333'; g.strokeRect(X + .5, y + .5, W - 1, h - 1); y += h; };
    lay(8, '#b9b9b9'); lay(20, '#d8d2c4'); for (let i = 0; i < 4; i++) { g.strokeStyle = '#c0504d'; g.beginPath(); g.arc(X + 40 + i * 70, y - 10, 4, 0, 7); g.stroke(); }
    fr(X, y, W, 2, '#222'); y += 2; lay(12, '#9cc27a'); lay(20, '#9ea4ab');
    if (kind === 'bek') {
      lay(9, '#d7b06a'); const yb = y;
      [60, 200].forEach(bx => { fr(X + bx, yb, 48, 88, '#c98d4b'); g.strokeStyle = '#333'; g.strokeRect(X + bx + .5, yb + .5, 47, 87); });
      fr(X, yb + 48, 60, 40, '#e8d36a'); fr(X + 108, yb + 48, 92, 40, '#e8d36a'); fr(X + 248, yb + 48, 52, 40, '#e8d36a');
      fr(X + 78, yb + 88, 12, 6, '#222'); fr(X + 218, yb + 88, 12, 6, '#222'); y = yb + 94; lay(10, '#7a5a3a'); lay(6, '#f1f1f1');
    } else {
      lay(10, '#e2c08a'); const yb = y;
      [40, 160, 260].forEach(bx => { fr(X + bx, yb, 40, 80, '#c98d4b'); g.strokeStyle = '#333'; g.strokeRect(X + bx + .5, yb + .5, 39, 79); });
    }
    fr(X - 4, 20, 4, 62, '#f5f5f5'); g.strokeStyle = '#333'; g.strokeRect(X - 3.5, 20.5, 3, 61);
    return c;
  }
  function readMuster() {
    const p = card('Musterwand im Schauraum', 'Zwei Mustertafeln, die wir Kunden zeigen',
      `<div class="cards">
        <div class="card"><h3>Abgehängte Decke</h3><span id="c1"></span>
          <p>Unter den Balken hängt eine Unterdecke aus Gipsplatten an Federbügeln. Von unten ist eine glatte, weiße Decke zu sehen.</p>
          <ul><li>Besserer Schallschutz durch Hohlraumdämmung und Federbügel</li><li>Besserer Brandschutz durch die Gipsplatte</li><li>Leitungen und Lampen verschwinden im Hohlraum</li><li>Das Holz ist nicht mehr zu sehen</li><li>Etwas weniger Raumhöhe und mehr Arbeit</li></ul></div>
        <div class="card"><h3>Decke mit sichtbaren Balken</h3><span id="c2"></span>
          <p>Balken und Sichtschalung bleiben von unten zu sehen. Der Fußbodenaufbau oben ist gleich.</p>
          <ul><li>Warme Holzoptik, die Arbeit des Zimmerers bleibt sichtbar</li><li>Etwas mehr Raumhöhe</li><li>Schallschutz schwächer, weil Unterdecke und Hohlraumdämmung fehlen</li><li>Brandschutz nur über große Balkenquerschnitte</li><li>Leitungen sind schwerer zu verstecken</li></ul></div>
      </div>
      <p class="sub">Dazwischen gibt es die halbverdeckte Decke. Dort werden nur die Felder zwischen den Balken verkleidet.</p>`, 'In mein Notizbuch', () => gain([8]));
    $('c1').replaceWith(sectionCanvas('bek')); $('c2').replaceWith(sectionCanvas('sicht'));
  }

  /* ---------- Beratung ---------- */
  function talkFamily() {
    if (!(allNotes() && S.stack)) {
      const fehlt = 8 - S.notes.length;
      talk([{ k: 'herr', t: 'Hallo! Schön, dass du da bist. Lass dir ruhig Zeit und hör dich erst im Betrieb um. Wir trinken solange einen Kaffee.' },
      { k: 'frau', t: fehlt > 0 ? 'Dir fehlen noch ' + fehlt + ' Notizen. Schau in dein Notizbuch, da steht, wo du noch hin musst.' : 'Sabine aus dem Lager hat übrigens nach dir gefragt.' }]);
      return;
    }
    if (S.family >= 4) { endScreen(); return; }
    talk([{ k: 'herr', t: 'Da bist du ja! Wir haben uns schon ein bisschen umgehört, aber ehrlich gesagt verstehen wir nur Bahnhof.' },
    { k: 'frau', t: 'Uns haben schon viele etwas erzählt. Erklär uns doch erst mal, was welche Maßnahme eigentlich bringt.' }], quiz);
  }
  function quiz() {
    let h = '<h2>Was bringt was?</h2><div class="sub">Tippe an, was die Maßnahme bewirkt. In einer Zeile können auch zwei Felder richtig sein.</div><table class="quiz"><tr><th>Maßnahme</th><th>Schall</th><th>Brand</th><th>keine</th></tr>';
    QUIZ.forEach((q, i) => { h += `<tr id="q${i}"><td>${q[0]}</td>` + [0, 1, 2].map(j => `<td><button class="tg" data-i="${i}" data-j="${j}"></button></td>`).join('') + '</tr>'; });
    h += '</table><div id="fb"></div><div class="row" id="rw"><button class="btn" data-primary>Prüfen</button></div>';
    open(h, true);
    const val = QUIZ.map(() => [0, 0, 0]);
    panel.querySelectorAll('.tg').forEach(b => b.onclick = () => {
      const i = +b.dataset.i, j = +b.dataset.j; val[i][j] ^= 1;
      if (j === 2 && val[i][2]) { val[i][0] = val[i][1] = 0; } else if (j < 2 && val[i][j]) val[i][2] = 0;
      for (let k = 0; k < 3; k++) { const t = panel.querySelector(`.tg[data-i="${i}"][data-j="${k}"]`); t.classList.toggle('on', !!val[i][k]); t.textContent = val[i][k] ? '✓' : ''; }
      $('q' + i).className = '';
    });
    primary.onclick = () => {
      let wrong = 0;
      QUIZ.forEach((q, i) => { const ok = q[1].every((v, j) => v === val[i][j]); $('q' + i).className = ok ? 'ok' : 'no'; if (!ok) wrong++; });
      if (wrong) { $('fb').innerHTML = `<div class="fb no">${wrong} ${wrong === 1 ? 'Zeile stimmt' : 'Zeilen stimmen'} noch nicht. Schau in deine Notizen und versuch es nochmal.</div>`; return; }
      $('fb').innerHTML = '<div class="fb ok">Alles richtig! Frau Hofmann nickt zufrieden.</div>';
      primary.textContent = 'Weiter'; primary.onclick = () => { close(); S.family = 1; save(); grosseltern(); };
    };
  }
  function grosseltern() {
    ask('oma', 'Und wir unten? Hören wir dann jeden Schritt von den Enkeln?',
      ['Holzdecken sind immer laut, da kann man nichts machen.', 'Die Decke trennt zwei Wohnungen. Sie muss deshalb strenge Schallwerte schaffen. Mit dem passenden Aufbau hört ihr nur noch wenig.', 'Das hängt nur davon ab, ob oben ein Teppich liegt.'], 1,
      'Da bin ich aber beruhigt.', 'Hm, so ganz glaube ich das nicht. Denk an die Wohnungstrenndecke.',
      () => ask('opa', 'Und wenn es mal brennt? Holz brennt doch.',
        ['Holz brennt sofort durch, da hilft gar nichts.', 'Brandschutz ist bei Holzdecken nicht vorgeschrieben.', 'Die Decke muss 30 Minuten standhalten (F30). Dafür sorgt die Gipsplatte oder ein großer Balkenquerschnitt.'], 2,
        'Gut zu wissen. Das wusste ich nicht.', 'Das stimmt so nicht. Schau in deine Notiz zum Brandschutz.',
        () => { S.family = 2; save(); empfehlung(); }));
  }
  function empfehlung() {
    open(`<div class="who"><span id="pt"></span><b>Herr Hofmann</b></div><div class="say">Jetzt die große Frage. Was empfiehlst du uns? Sollen die Balken sichtbar bleiben, oder hängen wir die Decke ab?</div>
      <div class="choice"><button id="cb"><b>Abgehängte Decke</b>Mehr Schall- und Brandschutz, glatte Decke, das Holz verschwindet.</button>
      <button id="cs"><b>Sichtbare Balken</b>Warme Holzoptik, weniger Schall- und Brandschutz.</button></div>`, true);
    $('pt').replaceWith(portrait('herr'));
    $('cb').onclick = () => { close(); S.choice = 'bek'; S.family = 3; save(); reaktion(); };
    $('cs').onclick = () => { close(); S.choice = 'sicht'; S.family = 3; save(); reaktion(); };
  }
  function reaktion() {
    const L = S.choice === 'bek' ? [
      { k: 'frau', t: 'Schade um das schöne Holz. Aber für Oma und Opa wird es unten ruhiger und sicherer.' },
      { k: 'opa', t: 'Das gefällt mir. Mit Hohlraumdämmung, Federbügeln und Gipsplatte hören wir kaum noch etwas.' },
      { k: 'herr', t: 'Und die Leitungen für die Lampen verschwinden in der Decke. Das klingt vernünftig. Danke für die Beratung!' }
    ] : [
      { k: 'herr', t: 'Die Balken gefallen uns richtig gut. Genau dafür sind wir zu einer Zimmerei gegangen.' },
      { k: 'oma', t: 'Uns ist klar, dass es unten etwas lauter sein kann als mit einer abgehängten Decke. Betonplatten und schwerer Estrich helfen aber schon viel.' },
      { k: 'frau', t: 'Ob die Werte für die Wohnungstrenndecke reichen und die Balken für den Brandschutz groß genug sind, rechnet der Planer nach. Danke für die ehrliche Beratung!' }
    ];
    talk(L, () => { S.family = 4; save(); endScreen(); });
  }
  function endScreen() {
    const bek = S.choice === 'bek', L = bek ? LAYERS_BEK : LAYERS_SICHT;
    let h = `<h2>Auftrag erledigt!</h2><div class="sub">Eure Empfehlung: ${bek ? 'abgehängte Decke' : 'Decke mit sichtbaren Balken'}</div>
      <div class="card"><b>Dein Deckenaufbau von oben nach unten</b><ul class="layers">` +
      L.map(l => `<li><span class="sw" style="background:${l[2]}"></span><div><b>${l[0]}</b>${l[1] ? ' · ' + l[1] : ''}</div></li>`).join('') +
      `<li><span class="sw" style="background:#fff"></span><div><b>Randdämmstreifen</b> · 8 mm, rundum an der Wand</div></li></ul></div>
      <p style="font-size:18px;line-height:1.45"><b>Jetzt bist du dran.</b> Skizziere diesen Aufbau auf dem Arbeitsblatt in Aufgabe 4. Deine Begründung trägst du gleich mündlich vor.</p>
      <div class="row"><button class="btn ghost" id="other">Andere Empfehlung ausprobieren</button><button class="btn ghost" id="nb">Notizbuch</button><button class="btn" data-primary>Fertig</button></div>`;
    open(h, true);
    primary.onclick = close;
    $('nb').onclick = notebook;
    $('other').onclick = () => { close(); S.family = 2; save(); empfehlung(); };
  }

  /* ---------- Eingabe ---------- */
  const KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right' };
  window.addEventListener('keydown', e => {
    if (ov.classList.contains('show')) {
      if ((e.key === 'Enter' || e.key === ' ') && primary && document.activeElement === document.body) { e.preventDefault(); primary.click(); }
      if (e.key === 'Escape' && !primary) close();
      return;
    }
    if (KEYS[e.key]) { e.preventDefault(); held.add(KEYS[e.key]); P.path = []; P.after = null; }
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'e' || e.key === 'E') { e.preventDefault(); interact(); }
  });
  window.addEventListener('keyup', e => { if (KEYS[e.key]) held.delete(KEYS[e.key]); });
  document.querySelectorAll('.dpad button').forEach(b => {
    const d = b.dataset.d;
    b.addEventListener('pointerdown', e => { e.preventDefault(); P.path = []; P.after = null; held.add(d); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => held.delete(d)));
  });
  $('aBtn').addEventListener('click', interact);
  cv.addEventListener('pointerdown', e => {
    const r = cv.getBoundingClientRect();
    const tx = Math.floor((e.clientX - r.left) / r.width * COLS), ty = Math.floor((e.clientY - r.top) / r.height * ROWS);
    goTo(tx, ty);
  });
  $('bNotes').onclick = () => { if (!ov.classList.contains('show')) notebook(); };
  $('bAuftrag').onclick = () => { if (!ov.classList.contains('show')) auftrag(false); };
  if (window.matchMedia && matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
  window.addEventListener('touchstart', () => document.body.classList.add('touch'), { once: true, passive: true });

  /* ---------- Start ---------- */
  load();
  $('bNotes').textContent = 'Notizbuch ' + S.notes.length + '/8';
  onArrive();
  requestAnimationFrame(update);
  if (!S.intro) auftrag(true);
  window.__game = { S, P, OBJ, goTo, interact, notebook };
})();
