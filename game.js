'use strict';
/* Deckencheck – Minispiel Holzbalkendecke (Lernfeld 5, BGJ Zimmerer)
   Inhalte nach Fachbuch "Lernfeld Bautechnik Zimmerer", Kap. 10, S. 154–160.
   Speicherstand liegt im Browser (localStorage). */

const KEY = 'deckencheck_v1';

/* ---------------------------------------------------------------- Infokarten */
const CARDS = {
  // Baustelle
  balken: { place: 'baustelle', icon: '🪵', tag: 'Tragen', title: 'Die Balken tragen',
    text: `<p>Die Balken sind das Tragwerk der Decke. Sie überspannen den Raum und leiten alle Lasten in die Wände.</p>
           <p>Sie liegen hochkant, weil schmale, hohe Querschnitte sich am wenigsten durchbiegen.</p>
           <p>Ein Balken darf sich höchstens um l/300 seiner Spannweite durchbiegen. Bei 6,00 m Spannweite sind das 2 cm.</p>` },
  verlegeplatte: { place: 'baustelle', icon: '🟫', tag: 'Tragen', title: 'Verlegespanplatte 22 mm',
    text: `<p>Die Platte wird direkt auf die Balken geschraubt. Sie überbrückt den Abstand zwischen den Balken und trägt den ganzen Fußbodenaufbau.</p>
           <p>Aus vielen einzelnen Balken wird so eine geschlossene Fläche, auf der man arbeiten und weiterbauen kann.</p>` },
  zweiarten: { place: 'baustelle', icon: '👷', tag: 'Bauart', title: 'Zwei Arten von Holzbalkendecken',
    text: `<p>Max sagt: „Es gibt zwei Grundarten.“</p>
           <ul><li><b>Decke mit unterseitiger Bekleidung.</b> Unter den Balken hängt eine Unterdecke. Die Balken sieht man nicht mehr.</li>
           <li><b>Decke mit sichtbaren Balken.</b> Die Balken bleiben von unten sichtbar.</li></ul>
           <p>Beide müssen den Schallschutz und den Brandschutz erfüllen.</p>` },

  // Baustoffhandel
  estrich: { place: 'handel', icon: '🧱', tag: 'Luftschall', title: 'Zementestrich 50 mm',
    text: `<p>Der Estrich ist die feste, ebene Schicht unter dem Bodenbelag. Er verteilt die Lasten gleichmäßig auf die Dämmung darunter.</p>
           <p>Weil er schwer ist, verbessert er den Luftschallschutz.</p>
           <p>Er liegt <b>schwimmend</b>. Er hat also keine feste Verbindung zur Decke und zu den Wänden. Am Rand trennt ihn ein Randdämmstreifen von der Wand.</p>` },
  trennlage: { place: 'handel', icon: '🧻', tag: 'Ausführung', title: 'Trennlage (PE-Folie)',
    text: `<p>Die Folie liegt zwischen Trittschalldämmplatte und Estrich.</p>
           <p>Beim Einbau ist der Estrich nass. Ohne Folie läuft er in die Fugen der Dämmung und wird dort hart. Dann überträgt er den Schall direkt nach unten.</p>` },
  trittschallplatte: { place: 'handel', icon: '🟨', tag: 'Trittschall', title: 'Trittschalldämmplatte 35/30 mm',
    text: `<p>Die weiche Platte aus Mineralfaser (MF) federt. Sie hält den Trittschall vom Estrich fern von der Decke.</p>
           <p>Die Zahlen 35/30 geben die Dicke an. Beim Einbau ist die Platte 35 mm dick, unter Last noch 30 mm.</p>
           <p>Diese Schicht findest du bei beiden Deckenarten.</p>` },
  sand: { place: 'handel', icon: '🪣', tag: 'Luftschall', title: 'Sandschüttung 30 mm',
    text: `<p>Sand ist schwer. Die zusätzliche Masse macht die Decke unempfindlicher gegen Luftschall, also gegen Stimmen und Musik.</p>
           <p>Man braucht sie vor allem, wenn die Balken sichtbar bleiben. Dann fehlt die Unterdecke, die sonst beim Schallschutz hilft.</p>` },
  rieselschutz: { place: 'handel', icon: '📜', tag: 'Ausführung', title: 'Rieselschutz',
    text: `<p>Ein Vlies oder eine Pappe unter dem Sand.</p>
           <p>Es verhindert, dass der Sand durch Fugen nach unten rieselt.</p>` },
  mineralwolle: { place: 'handel', icon: '🧶', tag: 'Trittschall', title: 'Hohlraumdämmung 100 mm',
    text: `<p>Mineralwolle zwischen den Balken. Sie schluckt den Schall im Hohlraum, damit die Decke nicht wie eine Trommel klingt.</p>
           <p>Sie gibt es nur bei der Decke mit Unterdecke. Bei sichtbaren Balken gibt es keinen geschlossenen Hohlraum.</p>` },
  federbuegel: { place: 'handel', icon: '🔩', tag: 'Trittschall', title: 'Lattung an Federbügeln 24 mm',
    text: `<p>Die Latten tragen die Gipsplatten der Unterdecke. Sie hängen an Federbügeln aus Blech.</p>
           <p>Die Bügel federn. Sie trennen die Unterdecke vom Balken. So kommt der Schall aus dem Balken nicht in den Raum darunter.</p>` },
  gips: { place: 'handel', icon: '⬜', tag: 'Brandschutz', title: 'Gipsplatte 12,5 mm (GKB)',
    text: `<p>Die Gipsplatte schließt die Decke nach unten ab.</p>
           <p>Gips brennt nicht. Die Platte schützt die Balken im Brandfall.</p>
           <p>Sie lässt sich spachteln und streichen. Von unten sieht man eine glatte Decke.</p>` },
  sichtschalung: { place: 'handel', icon: '🪚', tag: 'Optik', title: 'Sichtschalung 28 mm (Nut und Feder)',
    text: `<p>Gehobelte Bretter mit Nut und Feder. Sie liegen direkt auf den Balken.</p>
           <p>Von unten sieht man sie zwischen den sichtbaren Balken. Sie bilden die Deckenuntersicht und tragen den Aufbau darüber.</p>` },
  betonplatten: { place: 'handel', icon: '🔲', tag: 'Luftschall', title: 'Betonplatten 50 mm',
    text: `<p>Schwere Platten, die auf die Verlegespanplatte gelegt werden.</p>
           <p>Sie bringen viel Masse in die Decke. Man braucht sie, wenn die Decke zwei Wohnungen trennt.</p>` },

  // Musterhaus
  sichtbar_aufbau: { place: 'musterhaus', icon: '👀', tag: 'Bauart', title: 'Decke mit sichtbaren Balken',
    text: `<p>Im Wohnzimmer bleiben die Balken sichtbar. Der Aufbau von oben nach unten.</p>
           <ol class="layers"><li>Fußbodenbelag</li><li>Zementestrich 50 mm</li><li>Trennlage (PE-Folie)</li><li>Trittschalldämmplatte 35/30 mm</li><li>Sandschüttung 30 mm</li><li>Rieselschutz</li><li>Verlegespanplatte 22 mm</li><li>Sichtschalung 28 mm</li><li>Balken 220 mm</li></ol>
           <p>Weil keine Unterdecke da ist, muss die Masse von oben kommen.</p>` },
  bekleidet_aufbau: { place: 'musterhaus', icon: '🏠', tag: 'Bauart', title: 'Decke mit unterseitiger Bekleidung',
    text: `<p>In der Küche ist die Decke unten verkleidet. Der Aufbau von oben nach unten.</p>
           <ol class="layers"><li>Fußbodenbelag</li><li>Zementestrich 50 mm</li><li>Trennlage (PE-Folie)</li><li>Trittschalldämmplatte 35/30 mm</li><li>Verlegespanplatte 22 mm</li><li>Balken 220 mm, dazwischen Hohlraumdämmung 100 mm</li><li>Lattung an Federbügeln 24 mm</li><li>Gipsplatte 12,5 mm</li></ol>
           <p>Die Unterdecke hilft beim Schallschutz und beim Brandschutz. Sand braucht es hier nicht.</p>` },
  brandschutz_sichtbar: { place: 'musterhaus', icon: '🧯', tag: 'Brandschutz', title: 'Brandschutz bei sichtbaren Balken',
    text: `<p>Ohne Gipsplatte schützt nichts die Balken von unten.</p>
           <p>Dann wählt man größere Balkenquerschnitte. Ein dicker Balken brennt außen an. Die Kohleschicht schützt den Kern, und der Balken trägt noch lange weiter.</p>` },

  // Mehrfamilienhaus
  trittschall: { place: 'mfh', icon: '👟', tag: 'Trittschall', title: 'Trittschall',
    text: `<p>Trittschall entsteht, wenn jemand geht oder etwas herunterfällt. Der Schall geht direkt in den Boden und wandert durch die Bauteile.</p>
           <p>Dagegen helfen <b>weiche, federnde Schichten</b>. Das sind die Trittschalldämmplatte und die Federbügel.</p>` },
  luftschall: { place: 'mfh', icon: '🎵', tag: 'Luftschall', title: 'Luftschall',
    text: `<p>Luftschall sind Stimmen, Musik oder der Fernseher. Der Schall bringt die Decke zum Schwingen.</p>
           <p>Dagegen hilft <b>Masse</b>. Je schwerer die Decke, desto weniger schwingt sie. Schwer sind Estrich, Sand und Betonplatten.</p>` },
  wohnungstrenn: { place: 'mfh', icon: '📋', tag: 'Luftschall', title: 'Decke zwischen zwei Wohnungen',
    text: `<p>Trennt die Decke zwei Wohnungen, sind die Anforderungen an den Schallschutz höher als im Einfamilienhaus.</p>
           <p>Die einfachen Aufbauten reichen dann nicht. Man ergänzt eine schwere Schicht, zum Beispiel Betonplatten 50 mm auf der Verlegespanplatte.</p>` },
  schallbruecke: { place: 'mfh', icon: '🧰', tag: 'Ausführung', title: 'Schallbrücke',
    text: `<p>Der Hausmeister zeigt dir eine Ecke. Dort berührt der Estrich direkt die Wand.</p>
           <p>So eine Stelle heißt Schallbrücke. Der Schall umgeht die weiche Dämmung und kommt trotzdem nach unten.</p>
           <p>Deshalb liegt der Estrich schwimmend auf der Dämmung, mit Randdämmstreifen an der Wand.</p>` }
};
const CARD_IDS = Object.keys(CARDS);

/* ---------------------------------------------------------------- Orte */
const PLACES = {
  buero: { name: 'Büro ZIM10 GmbH', icon: '🏢', x: 170, y: 160, color: '#5b8fd1', bg: 'office',
    intro: 'Hier fängt alles an. Auf dem Schreibtisch liegt ein Zettel für dich.',
    objects: [
      { id: 'zettel', icon: '📝', label: 'Zettel vom Chef', x: 30, y: 62, action: 'zettel' },
      { id: 'kaffee', icon: '☕', label: 'Kaffeemaschine', x: 82, y: 52, say: 'Erst die Arbeit. Der Kaffee läuft nicht weg.' },
      { id: 'mappe', icon: '📁', label: 'Beratungsmappe', x: 56, y: 72, action: 'final' }
    ] },
  baustelle: { name: 'Baustelle Familie Hofmann', icon: '🏗️', x: 500, y: 120, color: '#d18b4b', bg: 'site',
    intro: 'Die Balkenlage über dem Erdgeschoss liegt schon. Hier siehst du, worauf alles aufbaut.',
    objects: [
      { card: 'balken', icon: '🪵', label: 'Deckenbalken', x: 24, y: 58 },
      { card: 'verlegeplatte', icon: '🟫', label: 'Plattenstapel', x: 52, y: 78 },
      { card: 'zweiarten', icon: '👷', label: 'Kollege Max', x: 80, y: 58 },
      { id: 'kran', icon: '🏗️', label: 'Kran', x: 88, y: 28, say: 'Der Kran hat heute Pause. Du nicht.' }
    ] },
  handel: { name: 'Baustoffhandel', icon: '🏬', x: 830, y: 170, color: '#4ba37a', bg: 'store',
    intro: 'Im Baustoffhandel liegt alles, was auf und unter die Balken kommt.',
    objects: [
      { card: 'estrich', icon: '🧱', label: 'Zementestrich', x: 11, y: 44 },
      { card: 'trennlage', icon: '🧻', label: 'PE-Folie', x: 30, y: 44 },
      { card: 'trittschallplatte', icon: '🟨', label: 'Trittschall\u00ADdämmplatten', x: 50, y: 44 },
      { card: 'sand', icon: '🪣', label: 'Sand', x: 70, y: 44 },
      { card: 'rieselschutz', icon: '📜', label: 'Rieselschutz', x: 89, y: 44 },
      { card: 'mineralwolle', icon: '🧶', label: 'Mineralwolle', x: 11, y: 80 },
      { card: 'federbuegel', icon: '🔩', label: 'Federbügel und Latten', x: 30, y: 80 },
      { card: 'gips', icon: '⬜', label: 'Gipsplatten', x: 50, y: 80 },
      { card: 'sichtschalung', icon: '🪚', label: 'Nut- und Federbretter', x: 70, y: 80 },
      { card: 'betonplatten', icon: '🔲', label: 'Betonplatten', x: 89, y: 80 }
    ] },
  musterhaus: { name: 'Musterhaus', icon: '🏡', x: 290, y: 440, color: '#c86b8a', bg: 'show',
    intro: 'Hier sind beide Decken fertig eingebaut. Links das Wohnzimmer, rechts die Küche.',
    objects: [
      { card: 'sichtbar_aufbau', icon: '👀', label: 'Decke im Wohnzimmer', x: 25, y: 45 },
      { card: 'brandschutz_sichtbar', icon: '🧯', label: 'Infotafel Brandschutz', x: 18, y: 78 },
      { card: 'bekleidet_aufbau', icon: '🏠', label: 'Decke in der Küche', x: 75, y: 45 },
      { id: 'sofa', icon: '🛋️', label: 'Sofa', x: 40, y: 80, say: 'Gemütlich. Aber Frau Hofmann wartet auf deine Beratung.' }
    ] },
  mfh: { name: 'Mehrfamilienhaus', icon: '🏘️', x: 730, y: 450, color: '#8a6bc8', bg: 'mfh',
    intro: 'Die Mieter im Erdgeschoss beschweren sich über die Nachbarn oben.',
    objects: [
      { card: 'trittschall', icon: '👟', label: 'Schritte von oben', x: 30, y: 38 },
      { card: 'luftschall', icon: '🎵', label: 'Musik von oben', x: 68, y: 38 },
      { card: 'wohnungstrenn', icon: '📋', label: 'Aushang Hausverwaltung', x: 22, y: 78 },
      { card: 'schallbruecke', icon: '🧰', label: 'Hausmeister', x: 78, y: 78 }
    ] }
};

/* ---------------------------------------------------------------- Schichtenbau */
const STACKS = {
  unter: { title: 'Decke mit unterseitiger Bekleidung', short: 'Küche',
    layers: [
      { t: 'Fußbodenbelag', mm: 10, c: '#c9a36b' },
      { t: 'Zementestrich 50 mm', mm: 50, c: '#b8b8b0' },
      { t: 'Trennlage (PE-Folie)', mm: 1, c: '#7fb3e0' },
      { t: 'Trittschalldämmplatte 35/30 mm', mm: 30, c: '#f1d35a' },
      { t: 'Verlegespanplatte 22 mm', mm: 22, c: '#d9b27c' },
      { t: 'Balken 220 mm, dazwischen Hohlraumdämmung', mm: 220, c: 'beamsWool' },
      { t: 'Lattung an Federbügeln 24 mm', mm: 24, c: '#e3c48f' },
      { t: 'Gipsplatte 12,5 mm', mm: 12, c: '#eeeeee' }
    ] },
  sicht: { title: 'Decke mit sichtbaren Balken', short: 'Wohnzimmer',
    layers: [
      { t: 'Fußbodenbelag', mm: 10, c: '#c9a36b' },
      { t: 'Zementestrich 50 mm', mm: 50, c: '#b8b8b0' },
      { t: 'Trennlage (PE-Folie)', mm: 1, c: '#7fb3e0' },
      { t: 'Trittschalldämmplatte 35/30 mm', mm: 30, c: '#f1d35a' },
      { t: 'Sandschüttung 30 mm', mm: 30, c: 'sand' },
      { t: 'Rieselschutz', mm: 1, c: '#9c8b74' },
      { t: 'Verlegespanplatte 22 mm', mm: 22, c: '#d9b27c' },
      { t: 'Sichtschalung 28 mm', mm: 28, c: '#e2b878' },
      { t: 'Balken 220 mm (sichtbar)', mm: 220, c: 'beamsOpen' }
    ] }
};

/* ---------------------------------------------------------------- Fragen */
const QUIZ = [
  { q: 'Frau Hofmann sitzt im Erdgeschoss und hört jeden Schritt von oben. Welche Schicht im Fußboden hilft dagegen am meisten?',
    a: 'Trittschalldämmplatte', o: ['Trennlage (PE-Folie)', 'Verlegespanplatte', 'Fußbodenbelag'], hint: 'Trittschall' },
  { q: 'Warum braucht die Decke mit sichtbaren Balken eine Sandschüttung?',
    a: 'Die Unterdecke fehlt. Der Sand bringt Masse gegen Luftschall.',
    o: ['Der Sand dämmt die Wärme zwischen den Geschossen.', 'Der Sand trägt die Lasten zu den Balken.', 'Der Sand schützt die Balken vor Feuchtigkeit.'], hint: 'Sandschüttung 30 mm' },
  { q: 'Was passiert, wenn man die Trennlage weglässt?',
    a: 'Der nasse Estrich läuft in die Fugen der Dämmung und leitet später den Schall weiter.',
    o: ['Der Estrich wird zu schwer für die Balken.', 'Die Gipsplatte bekommt Risse.', 'Es passiert nichts, die Folie ist nur Staubschutz.'], hint: 'Trennlage (PE-Folie)' },
  { q: 'Wozu hängt man die Latten der Unterdecke an Federbügel?',
    a: 'Die Bügel trennen die Unterdecke federnd vom Balken.',
    o: ['Damit die Latten schneller montiert sind.', 'Damit die Balken sich weniger durchbiegen.', 'Damit Luft zwischen Balken und Latten zirkuliert.'], hint: 'Lattung an Federbügeln 24 mm' },
  { q: 'Bei sichtbaren Balken fehlt die Gipsplatte. Wie erreicht man trotzdem den Brandschutz?',
    a: 'Mit größeren Balkenquerschnitten.',
    o: ['Mit einer dickeren Trittschalldämmplatte.', 'Mit einer zusätzlichen PE-Folie.', 'Gar nicht, sichtbare Balken sind verboten.'], hint: 'Brandschutz bei sichtbaren Balken' },
  { q: 'Welches Bauteil leitet alle Lasten der Decke in die Wände?',
    a: 'Die Balken', o: ['Der Zementestrich', 'Die Verlegespanplatte', 'Die Sichtschalung'], hint: 'Die Balken tragen' },
  { q: 'Welche Schichten sind bei beiden Decken gleich?',
    a: 'Zementestrich, Trennlage und Trittschalldämmplatte',
    o: ['Sandschüttung, Rieselschutz und Sichtschalung', 'Hohlraumdämmung, Federbügel und Gipsplatte', 'Sichtschalung, Gipsplatte und Sandschüttung'], hint: 'Decke mit sichtbaren Balken' },
  { q: 'Der Estrich liegt „schwimmend“. Was heißt das?',
    a: 'Er hat keine feste Verbindung zur Decke und zu den Wänden.',
    o: ['Er wird sehr flüssig eingebaut.', 'Er liegt auf einer Wasserschicht.', 'Er ist mit den Balken verschraubt.'], hint: 'Zementestrich 50 mm' },
  { q: 'Aus dem Einfamilienhaus werden zwei Wohnungen. Was ergänzt du an der Decke?',
    a: 'Eine schwere Schicht, zum Beispiel Betonplatten 50 mm.',
    o: ['Eine zweite PE-Folie.', 'Dünnere Balken, damit die Decke leichter wird.', 'Nichts, der Aufbau reicht immer.'], hint: 'Decke zwischen zwei Wohnungen' }
];

/* ---------------------------------------------------------------- Zustand */
function fresh() {
  return { name: '', cards: [], zettel: false, place: null, step: 0, errors: 0, rec: '', quizIdx: 0, done: false, finishedAt: '' };
}
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) return Object.assign(fresh(), s); } catch (e) {}
  return fresh();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
let S = load();
let tokenPos = null;      // aktuelle Position der Figur auf der Karte
let build = null;         // laufender Schichtenbau
let lastView = null;      // für "zurück" aus dem Notizbuch

const view = document.getElementById('view');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const allCards = () => S.cards.length >= CARD_IDS.length;
const countPlace = id => {
  const ids = PLACES[id].objects.filter(o => o.card).map(o => o.card);
  return ids.length ? `${ids.filter(c => S.cards.includes(c)).length} / ${ids.length}` : '';
};

function updateHeader() {
  document.getElementById('progText').textContent = `${S.cards.length} / ${CARD_IDS.length} Infos`;
  document.getElementById('progBar').style.width = (100 * S.cards.length / CARD_IDS.length) + '%';
}

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), 2600);
}

function modal(html, cls) {
  const m = document.getElementById('modal'), c = document.getElementById('modalCard');
  c.className = 'card' + (cls ? ' ' + cls : '');
  c.innerHTML = html; m.classList.add('on');
  const b = c.querySelector('[data-close]');
  if (b) b.focus();
}
function closeModal() { document.getElementById('modal').classList.remove('on'); }
document.getElementById('modal').addEventListener('click', e => {
  if (e.target.id === 'modal' || e.target.closest('[data-close]')) closeModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------------------------------------------------------------- Start */
function renderStart() {
  lastView = renderStart;
  view.innerHTML = `
  <div class="panel center" style="max-width:640px;margin:30px auto">
    <div style="font-size:60px">🪵🏠</div>
    <h2 style="margin:6px 0">Deckencheck</h2>
    <p>Frau Hofmann baut ein Haus mit Holzbalkendecke. Sie weiß nicht, ob die Balken sichtbar bleiben oder verkleidet werden sollen.</p>
    <p>Lauf durch Büro, Baustelle, Baustoffhandel, Musterhaus und Mehrfamilienhaus. Sammle alle Infos zu den Schichten der Decke und berate sie am Ende.</p>
    <p style="margin-top:18px"><label for="nm"><b>Dein Name</b></label></p>
    <input type="text" id="nm" maxlength="40" value="${esc(S.name)}" placeholder="Vorname Nachname">
    <p><button class="btn" id="go" style="margin-top:12px">Los geht's</button></p>
  </div>`;
  const nm = document.getElementById('nm'), go = document.getElementById('go');
  const start = () => {
    const v = nm.value.trim();
    if (v.length < 2) { toast('Trag bitte deinen Namen ein.'); nm.focus(); return; }
    S.name = v; save(); renderScene('buero');
  };
  go.onclick = start; nm.onkeydown = e => { if (e.key === 'Enter') start(); };
}

/* ---------------------------------------------------------------- Karte */
function buildingSVG(id, p) {
  const locked = id !== 'buero' && !S.zettel;
  const cnt = countPlace(id);
  const finished = cnt && cnt.split(' / ')[0] === cnt.split(' / ')[1];
  return `
  <g class="bld${locked ? ' locked' : ''}" data-place="${id}" tabindex="0" role="button" aria-label="${p.name}">
    <rect class="body" x="${p.x - 75}" y="${p.y - 45}" width="150" height="90" rx="6" fill="${p.color}" stroke="#2b3440" stroke-width="3"/>
    <polygon points="${p.x - 88},${p.y - 45} ${p.x},${p.y - 95} ${p.x + 88},${p.y - 45}" fill="#7b3f2a" stroke="#2b3440" stroke-width="3"/>
    <text x="${p.x}" y="${p.y + 18}" text-anchor="middle" font-size="44">${p.icon}</text>
    <rect x="${p.x - 95}" y="${p.y + 52}" width="190" height="30" rx="8" fill="#fff" stroke="#2b3440" stroke-width="2"/>
    <text x="${p.x}" y="${p.y + 73}" text-anchor="middle" font-size="17" font-weight="700" fill="#1d2733">${p.name}</text>
    ${cnt ? `<g><circle cx="${p.x + 78}" cy="${p.y - 48}" r="22" fill="${finished ? '#2e8b57' : '#fff'}" stroke="#2b3440" stroke-width="2"/>
      <text x="${p.x + 78}" y="${p.y - 42}" text-anchor="middle" font-size="15" font-weight="700" fill="${finished ? '#fff' : '#1d2733'}">${finished ? '✓' : cnt.replace(' / ', '/')}</text></g>` : ''}
    ${locked ? `<text x="${p.x - 78}" y="${p.y - 40}" font-size="28">🔒</text>` : ''}
  </g>`;
}

function renderMap() {
  lastView = renderMap;
  const roads = Object.values(PLACES).map(p => `M500,310 L${p.x},${p.y}`).join(' ');
  const start = tokenPos || (S.place && PLACES[S.place]) || PLACES.buero;
  view.innerHTML = `
  <div class="map">
    <svg viewBox="0 0 1000 600" aria-label="Karte">
      <path d="${roads}" stroke="#a8a294" stroke-width="34" fill="none" stroke-linecap="round"/>
      <path d="${roads}" stroke="#fff" stroke-width="3" stroke-dasharray="14 12" fill="none"/>
      <circle cx="500" cy="310" r="36" fill="#a8a294"/>
      <text x="60" y="560" font-size="34">🌲</text><text x="930" y="330" font-size="34">🌳</text>
      <text x="520" y="590" font-size="30">🌳</text><text x="40" y="330" font-size="30">🌲</text>
      ${Object.entries(PLACES).map(([id, p]) => buildingSVG(id, p)).join('')}
      <g id="token" style="transform:translate(${start.x}px,${start.y + 110}px)">
        <circle r="24" fill="#ffd54a" stroke="#2b3440" stroke-width="3"/>
        <text y="10" text-anchor="middle" font-size="28">👷</text>
      </g>
    </svg>
    <p class="maphint">${!S.zettel ? 'Lies zuerst den Zettel im Büro.' : allCards() ? 'Du hast alles gesammelt. Ab ins Büro zur Beratungsmappe!' : 'Klicke auf ein Gebäude, um dorthin zu gehen.'}</p>
  </div>`;
  view.querySelectorAll('.bld').forEach(g => {
    const go = () => {
      const id = g.dataset.place;
      if (id !== 'buero' && !S.zettel) { toast('Lies zuerst den Zettel vom Chef im Büro.'); return; }
      const p = PLACES[id], tk = document.getElementById('token');
      tk.style.transform = `translate(${p.x}px,${p.y + 110}px)`;
      tokenPos = p;
      setTimeout(() => renderScene(id), 900);
    };
    g.addEventListener('click', go);
    g.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  });
}

/* ---------------------------------------------------------------- Szenen */
const BG = {
  office: `<rect width="160" height="100" fill="#e3ebf4"/><rect y="70" width="160" height="30" fill="#c9a87a"/>
    <rect x="100" y="14" width="44" height="30" fill="#bfe0ff" stroke="#6b7785" stroke-width="1.5"/><line x1="122" y1="14" x2="122" y2="44" stroke="#6b7785"/>
    <rect x="20" y="58" width="80" height="6" fill="#8b5a2b"/><rect x="24" y="64" width="4" height="22" fill="#8b5a2b"/><rect x="92" y="64" width="4" height="22" fill="#8b5a2b"/>
    <rect x="10" y="14" width="30" height="36" fill="#fff" stroke="#6b7785"/><text x="25" y="30" font-size="6" text-anchor="middle" fill="#1f5fa8" font-weight="700">ZIM10</text><text x="25" y="38" font-size="4" text-anchor="middle" fill="#6b7785">GmbH</text>`,
  site: `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd0ff"/><stop offset="1" stop-color="#e5f3ff"/></linearGradient></defs>
    <rect width="160" height="100" fill="url(#sky)"/><rect y="78" width="160" height="22" fill="#b39a74"/>
    <rect x="8" y="36" width="14" height="42" fill="#b5523b"/><rect x="138" y="36" width="14" height="42" fill="#b5523b"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${6 + i * 0.6}" y="${32 + i * 0.2}" width="148" height="3.2" fill="#c98b4a" stroke="#7a4a1e" stroke-width=".4" transform="translate(0 ${i * 0})" opacity="${1 - i * 0.12}"/>`).join('')}
    <g stroke="#b5523b" stroke-width=".3">${Array.from({ length: 8 }, (_, i) => `<line x1="8" y1="${40 + i * 5}" x2="22" y2="${40 + i * 5}"/><line x1="138" y1="${40 + i * 5}" x2="152" y2="${40 + i * 5}"/>`).join('')}</g>
    <line x1="140" y1="5" x2="140" y2="36" stroke="#e0a020" stroke-width="2"/><line x1="100" y1="7" x2="158" y2="7" stroke="#e0a020" stroke-width="1.6"/>`,
  store: `<rect width="160" height="100" fill="#f3efe6"/><rect y="90" width="160" height="10" fill="#9aa3ad"/>
    ${[22, 58].map(y => `<rect x="3" y="${y + 6}" width="154" height="3" fill="#5c6f82"/><rect x="3" y="${y + 30}" width="154" height="3" fill="#5c6f82"/>`).join('')}
    ${[3, 41, 79, 117, 154].map(x => `<rect x="${x}" y="24" width="3" height="68" fill="#5c6f82"/>`).join('')}
    <rect x="110" y="13" width="44" height="9" rx="2" fill="#2e8b57"/><text x="132" y="19.5" font-size="5.5" text-anchor="middle" fill="#fff" font-weight="700">BAUSTOFFE</text>`,
  show: `<rect width="160" height="100" fill="#f6efe4"/><rect y="78" width="160" height="22" fill="#b8865b"/>
    <rect x="0" y="0" width="80" height="22" fill="#e2b878"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${4 + i * 13}" y="16" width="6" height="12" fill="#9b6531"/>`).join('')}
    <rect x="80" y="0" width="80" height="20" fill="#ffffff" stroke="#ddd"/><rect x="78" y="0" width="4" height="100" fill="#d8cdbd"/>
    <circle cx="120" cy="24" r="3" fill="#ffd54a"/><line x1="120" y1="20" x2="120" y2="22" stroke="#555"/>
    <text x="40" y="96" text-anchor="middle" font-size="5" fill="#fff">Wohnzimmer</text><text x="120" y="96" text-anchor="middle" font-size="5" fill="#fff">Küche</text>`,
  mfh: `<rect width="160" height="100" fill="#dfe7ef"/><rect x="10" y="8" width="140" height="90" fill="#f7f3ea" stroke="#6b7785"/>
    <rect x="10" y="52" width="140" height="6" fill="#b8b8b0"/><rect x="10" y="58" width="140" height="3" fill="#f1d35a"/>
    <rect x="10" y="61" width="140" height="7" fill="#c98b4a"/>
    <text x="16" y="16" font-size="4.5" fill="#6b7785">Wohnung oben</text><text x="16" y="74" font-size="4.5" fill="#6b7785">Wohnung unten</text>`
};

function renderScene(id) {
  S.place = id; save(); lastView = () => renderScene(id);
  const p = PLACES[id];
  const objs = p.objects.map((o, i) => {
    let cls = 'obj';
    if (o.card) { if (S.cards.includes(o.card)) cls += ' got'; }
    else if (o.action === 'final') { if (!allCards()) cls += ' lock'; }
    else if (o.action === 'zettel') { if (S.zettel) cls += ' got'; }
    else cls += ' flavor';
    return `<button class="${cls}" style="left:${o.x}%;top:${o.y}%" data-i="${i}">
      <span class="ic">${o.icon}</span>${esc(o.label)}${o.action === 'final' && !allCards() ? ' 🔒' : ''}</button>`;
  }).join('');
  view.innerHTML = `
  <section>
    <div class="scene-top">
      <button class="btn ghost" id="toMap">🗺️ Zur Karte</button>
      <h2>${p.icon} ${p.name}</h2>
      ${countPlace(id) ? `<span class="count">${countPlace(id)} Infos</span>` : ''}
    </div>
    <div class="scene">
      <svg class="bg" viewBox="0 0 160 100" preserveAspectRatio="none">${BG[p.bg]}</svg>
      <div class="bubble">${p.intro}</div>
      ${objs}
    </div>
  </section>`;
  document.getElementById('toMap').onclick = () => {
    if (!S.zettel) { toast('Lies zuerst den Zettel vom Chef.'); return; }
    tokenPos = p; renderMap();
  };
  view.querySelectorAll('.obj').forEach(b => b.onclick = () => useObject(id, p.objects[+b.dataset.i]));
}

function useObject(placeId, o) {
  if (o.say) { toast(o.say); return; }
  if (o.action === 'zettel') { showZettel(); return; }
  if (o.action === 'final') {
    if (!allCards()) { toast(`Dir fehlen noch ${CARD_IDS.length - S.cards.length} Infos. Schau auf der Karte, wo noch etwas fehlt.`); return; }
    renderFinal(); return;
  }
  if (o.card) showCard(o.card, placeId);
}

function showZettel() {
  modal(`
    <h3>Notiz vom Chef</h3>
    <p>Servus ${esc(S.name.split(' ')[0])},</p>
    <p>Frau Hofmann baut ein Einfamilienhaus mit Holzbalkendecke über dem Erdgeschoss. Die Balkenlage liegt schon.</p>
    <p>Jetzt weiß sie nicht, ob die Balken von unten <b>sichtbar</b> bleiben oder <b>verkleidet</b> werden sollen.</p>
    <p>Sammle alle Infos zu den Schichten. Danach baust du in der Beratungsmappe beide Decken zusammen und gibst ihr eine Empfehlung.</p>
    <p style="text-align:right">Chef</p>
    <div class="foot"><button class="btn" data-close>Alles klar</button></div>`, 'zettel');
  if (!S.zettel) { S.zettel = true; save(); renderScene('buero'); toast('Die Karte ist jetzt offen. Klicke auf „Zur Karte“.'); }
}

function showCard(cid, placeId) {
  const c = CARDS[cid], isNew = !S.cards.includes(cid);
  if (isNew) { S.cards.push(cid); save(); updateHeader(); }
  modal(`
    <span class="big">${c.icon}</span>
    <span class="tag">${c.tag}</span>
    <h3>${c.title}</h3>
    ${c.text}
    <div class="foot"><button class="btn" data-close>${isNew ? '📒 Ins Notizbuch' : 'Schließen'}</button></div>`);
  if (isNew) {
    if (placeId) renderScene(placeId);
    if (allCards()) setTimeout(() => toast('Alle Infos gesammelt! Geh ins Büro zur Beratungsmappe.'), 600);
  }
}

/* ---------------------------------------------------------------- Notizbuch */
function renderNotebook() {
  const back = lastView || renderMap;
  const byPlace = Object.entries(PLACES).filter(([id]) => CARD_IDS.some(c => CARDS[c].place === id));
  view.innerHTML = `
  <div class="panel">
    <div class="scene-top noprint">
      <button class="btn ghost" id="back">← Zurück</button>
      <h2>📒 Notizbuch von ${esc(S.name || '…')}</h2>
      <button class="btn" id="print">🖨️ Drucken</button>
    </div>
    ${byPlace.map(([pid, p]) => `
      <h3>${p.icon} ${p.name}</h3>
      <div class="nb-grid">
        ${CARD_IDS.filter(c => CARDS[c].place === pid).map(cid => {
          const c = CARDS[cid];
          return S.cards.includes(cid)
            ? `<div class="nb"><span class="tag">${c.tag}</span><h4>${c.icon} ${c.title}</h4>${c.text}</div>`
            : `<div class="nb miss"><h4>❓ Noch nicht gefunden</h4><p>Ort: ${p.name}</p></div>`;
        }).join('')}
      </div>`).join('')}
  </div>`;
  document.getElementById('back').onclick = () => back();
  document.getElementById('print').onclick = () => window.print();
}

/* ---------------------------------------------------------------- Beratungsmappe */
const STEP_NAMES = ['Küche', 'Wohnzimmer', 'Fragen', 'Empfehlung', 'Urkunde'];

function stepsBar() {
  return `<div class="steps">${STEP_NAMES.map((n, i) =>
    `<span class="${i < S.step ? 'ok' : i === S.step ? 'on' : ''}">${i + 1}. ${n}</span>`).join('')}</div>`;
}

function renderFinal() {
  lastView = renderFinal;
  if (S.step === 0) return renderStack('unter');
  if (S.step === 1) return renderStack('sicht');
  if (S.step === 2) return renderQuiz();
  if (S.step === 3) return renderRec();
  return renderCert();
}

function layerStyle(l) {
  const h = Math.round(24 + Math.sqrt(l.mm) * 4.2);
  let bg = l.c;
  if (l.c === 'beamsWool') bg = 'repeating-linear-gradient(90deg,#b0703a 0 34px,#f4e08a 34px 110px)';
  if (l.c === 'beamsOpen') bg = 'repeating-linear-gradient(90deg,#b0703a 0 34px,#ffffff 34px 110px)';
  if (l.c === 'sand') bg = 'radial-gradient(#b89a5e 1px,#e8d6a6 1.5px) 0 0/6px 6px';
  return `height:${h}px;background:${bg}`;
}

function renderStack(key) {
  const st = STACKS[key];
  if (!build || build.key !== key) build = { key, stack: [], pool: shuffle(st.layers.map((_, i) => i)), checked: false };
  const done = build.stack.length === st.layers.length;
  view.innerHTML = `
  <div class="panel">
    ${stepsBar()}
    <h2 style="margin:4px 0">${st.title} (${st.short})</h2>
    <p>Klicke die Schichten in der richtigen Reihenfolge an, <b>von oben nach unten</b>. Klickst du eine Schicht im Schnitt an, legst du sie zurück.</p>
    <div class="builder">
      <div>
        <h3 style="margin:6px 0">Material</h3>
        <div class="pool">${build.pool.map(i => `<button data-p="${i}">${st.layers[i].t}</button>`).join('') || '<p class="side-note">Alles verbaut. Jetzt prüfen.</p>'}</div>
      </div>
      <div>
        <h3 style="margin:6px 0">Schnitt durch die Decke</h3>
        <div class="section">
          ${build.stack.map((i, pos) => {
            const l = st.layers[i];
            const mark = build.checked ? (i === pos ? ' ok' : ' bad') : '';
            return `<div class="layer${mark}" data-s="${pos}" style="${layerStyle(l)}"><span class="lab">${l.t}</span></div>`;
          }).join('')}
          ${Array.from({ length: st.layers.length - build.stack.length }, () => '<div class="slot"></div>').join('')}
        </div>
        <p class="side-note">Oben ist der Fußboden im Obergeschoss, unten die Decke im Erdgeschoss.</p>
        <p style="margin-top:10px"><button class="btn" id="check" ${done ? '' : 'disabled'}>Prüfen</button>
          <button class="btn ghost" id="book">📒 Notizbuch</button></p>
        <div class="msg" id="msg"></div>
      </div>
    </div>
  </div>`;
  view.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
    build.pool = build.pool.filter(x => x !== +b.dataset.p); build.stack.push(+b.dataset.p); build.checked = false; renderStack(key);
  });
  view.querySelectorAll('[data-s]').forEach(d => d.onclick = () => {
    const pos = +d.dataset.s, i = build.stack[pos];
    build.stack.splice(pos, 1); build.pool.push(i); build.checked = false; renderStack(key);
  });
  document.getElementById('book').onclick = () => { lastView = renderFinal; renderNotebook(); };
  document.getElementById('check').onclick = () => {
    build.checked = true;
    const right = build.stack.filter((i, pos) => i === pos).length;
    renderStack(key);
    const msg = document.getElementById('msg');
    if (right === st.layers.length) {
      msg.className = 'msg on good';
      msg.innerHTML = `Stark, der Aufbau stimmt! <button class="btn" id="next" style="margin-left:10px">Weiter</button>`;
      document.getElementById('next').onclick = () => { S.step++; save(); build = null; renderFinal(); };
    } else {
      S.errors++; save();
      msg.className = 'msg on bad';
      msg.textContent = `${right} von ${st.layers.length} Schichten liegen richtig. Klicke die roten Schichten an und lege sie neu.`;
    }
  };
}

let quizOrder = null;
function renderQuiz() {
  const k = S.quizIdx;
  if (k >= QUIZ.length) { S.step = 3; save(); return renderRec(); }
  const item = QUIZ[k];
  if (!quizOrder || quizOrder.k !== k) quizOrder = { k, opts: shuffle([item.a, ...item.o]) };
  view.innerHTML = `
  <div class="panel">
    ${stepsBar()}
    <p class="side-note">Frage ${k + 1} von ${QUIZ.length}</p>
    <h2 style="margin:4px 0 6px">${item.q}</h2>
    <div class="opts">${quizOrder.opts.map((o, i) => `<button data-o="${i}">${o}</button>`).join('')}</div>
    <div class="msg" id="msg"></div>
    <p style="margin-top:12px"><button class="btn ghost" id="book">📒 Notizbuch</button></p>
  </div>`;
  document.getElementById('book').onclick = () => { lastView = renderFinal; renderNotebook(); };
  view.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
    const txt = quizOrder.opts[+b.dataset.o], msg = document.getElementById('msg');
    if (txt === item.a) {
      b.classList.add('right');
      view.querySelectorAll('[data-o]').forEach(x => x.disabled = true);
      msg.className = 'msg on good'; msg.textContent = 'Richtig!';
      S.quizIdx++; save();
      setTimeout(renderQuiz, 900);
    } else {
      if (!b.classList.contains('wrong')) { S.errors++; save(); }
      b.classList.add('wrong'); b.disabled = true;
      msg.className = 'msg on bad';
      msg.innerHTML = `Noch nicht. Schau im Notizbuch bei <b>„${item.hint}“</b> nach.`;
    }
  });
}

function renderRec() {
  view.innerHTML = `
  <div class="panel">
    ${stepsBar()}
    <h2 style="margin:4px 0">Deine Empfehlung an Frau Hofmann</h2>
    <p>Schreib Frau Hofmann in zwei bis drei Sätzen, welche Decke du ihr empfiehlst. Begründe mit den Schichten.</p>
    <p class="side-note">Satzanfänge, wenn du sie brauchst. „Ich empfehle Ihnen …, weil …“ · „Bei dieser Decke sorgt … für …“ · „Wenn Sie die Balken sehen möchten, …“</p>
    <textarea id="rec" maxlength="800">${esc(S.rec)}</textarea>
    <p class="side-note" id="len"></p>
    <p><button class="btn" id="send">Abschicken</button></p>
  </div>`;
  const ta = document.getElementById('rec'), len = document.getElementById('len');
  const upd = () => { len.textContent = ta.value.trim().length < 80 ? `Noch etwas mehr schreiben (${ta.value.trim().length} von mindestens 80 Zeichen).` : 'Passt.'; S.rec = ta.value; save(); };
  ta.oninput = upd; upd();
  document.getElementById('send').onclick = () => {
    if (ta.value.trim().length < 80) { toast('Schreib bitte zwei bis drei ganze Sätze.'); return; }
    S.rec = ta.value.trim(); S.step = 4; S.done = true;
    S.finishedAt = new Date().toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' });
    save(); renderCert();
  };
}

function renderCert() {
  view.innerHTML = `
  <div class="panel">
    <div class="noprint">${stepsBar()}</div>
    <div class="cert">
      <div style="font-size:50px">🏆</div>
      <h2>Beratung abgeschlossen</h2>
      <p style="font-size:22px;margin:6px 0"><b>${esc(S.name)}</b></p>
      <p>${S.finishedAt}</p>
      <p>Infos gesammelt ${S.cards.length} / ${CARD_IDS.length} · Fehlversuche ${S.errors}</p>
      <blockquote>${esc(S.rec).replace(/\n/g, '<br>')}</blockquote>
      <p>Zeig diese Seite deiner Lehrkraft.</p>
    </div>
    <p class="noprint" style="margin-top:14px">
      <button class="btn" onclick="window.print()">🖨️ Drucken</button>
      <button class="btn ghost" id="book">📒 Notizbuch</button>
    </p>
  </div>`;
  document.getElementById('book').onclick = () => { lastView = renderCert; renderNotebook(); };
}

/* ---------------------------------------------------------------- Navigation */
document.getElementById('btnMap').onclick = () => {
  if (!S.name) return renderStart();
  if (!S.zettel) { toast('Lies zuerst den Zettel vom Chef im Büro.'); return renderScene('buero'); }
  renderMap();
};
document.getElementById('btnBook').onclick = () => { if (!S.name) return renderStart(); renderNotebook(); };
document.getElementById('reset').onclick = () => {
  if (confirm('Spielstand wirklich löschen und neu anfangen?')) {
    try { localStorage.removeItem(KEY); } catch (e) {}
    S = fresh(); build = null; quizOrder = null; tokenPos = null; updateHeader(); renderStart();
  }
};

updateHeader();
if (!S.name) renderStart();
else if (S.done) renderCert();
else if (S.place) renderScene(S.place);
else renderScene('buero');
