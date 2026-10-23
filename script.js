document.documentElement.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Header and menu ---------- */
const header = $('[data-header]');
const menuButton = $('.menu-button');
const nav = $('#site-nav');

function setHeader() {
  header.classList.toggle('is-solid', window.scrollY > 40 || nav.classList.contains('is-open'));
}
setHeader();
window.addEventListener('scroll', setHeader, { passive: true });

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
  setHeader();
});
$$('a', nav).forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
  setHeader();
}));

/* ---------- Reveal on scroll ---------- */
const reveals = $$('.reveal');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  reveals.forEach(el => io.observe(el));
} else {
  reveals.forEach(el => el.classList.add('in'));
}

/* ---------- Hero slideshow ---------- */
const slides = $$('.hero-slides img');
const dots = $$('.hero-dots button');
const heroCoord = $('[data-hero-coord]');
const heroPlace = $('[data-hero-place]');
let slide = 0;
let slideTimer;

function showSlide(i) {
  slide = (i + slides.length) % slides.length;
  slides.forEach((img, n) => img.classList.toggle('is-active', n === slide));
  dots.forEach((d, n) => {
    d.setAttribute('aria-pressed', 'false');
    if (n === slide) { void d.offsetWidth; d.setAttribute('aria-pressed', 'true'); }
  });
  heroCoord.textContent = slides[slide].dataset.coord;
  heroPlace.textContent = slides[slide].dataset.place;
}
function startSlides() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => { if (!document.hidden) showSlide(slide + 1); }, 6000);
}
dots.forEach((d, n) => d.addEventListener('click', () => { showSlide(n); startSlides(); }));
startSlides();

/* ---------- Data ---------- */
const SEASONS = { spring: 'весна', summer: 'лето', autumn: 'осень', winter: 'зима' };
const ALL = ['spring', 'summer', 'autumn', 'winter'];

const PHOTOS = [
  ['hadzhokh', 'hadzhokh', 'Хаджохская теснина', 'Бирюзовая вода Хаджохской теснины между светлыми скалами'],
  ['hadzhokh-flowers', 'hadzhokh', 'Осенние цветы над порогами', 'Жёлтые цветы на краю каньона, внизу бурлит бирюзовая вода'],
  ['hadzhokh-river', 'hadzhokh', 'Белая и камень посреди реки', 'Спокойная Белая с одиноким камнем посреди русла'],
  ['hadzhokh-duckweed', 'hadzhokh', 'Ряска в тихой заводи', 'Ярко-зелёная ряска на тёмной воде'],
  ['rufabgo-fall', 'rufabgo', 'Водопад в каменной чаше', 'Водопад Руфабго падает в каменную чашу со слоистыми стенами'],
  ['rufabgo-fall2', 'rufabgo', 'Ещё один водопад Руфабго', 'Широкий водопад среди замшелых скал'],
  ['rufabgo-cairns', 'rufabgo', 'Каменные пирамидки у ручья', 'Сотни каменных пирамидок на берегу ручья среди осенних листьев'],
  ['bridge-to-falls', 'rufabgo', 'Белая с моста к водопадам', 'Бурная Белая с моста по дороге к водопадам Руфабго'],
  ['hotel-window', 'dakh', 'Утро в «Аммоните»: вид из окна', 'Вид из окна номера на осенний склон и скалы хребта'],
  ['balloon', 'dakh', 'Воздушный шар над долиной', 'Разноцветный воздушный шар над долиной на фоне осенней горы'],
  ['una-koz-view', 'unakoz', 'Хребет Уна-Коз', 'Осенний лес и белые скалы хребта, вдали Главный Кавказский хребет'],
  ['una-koz-arch', 'unakoz', 'Каменная арка', 'Скальная арка на Уна-Козе, сквозь неё видна долина'],
  ['unakoz-canyon', 'unakoz', 'Долина Белой с хребта', 'Вид с хребта на долину Белой и белые скалы вдали'],
  ['unakoz-sunset', 'unakoz', 'Солнце над долиной', 'Солнце за ветвями дуба, внизу станица и река'],
  ['unakoz-cliffs', 'unakoz', 'Скалы в вечернем свете', 'Известняковые скалы и пёстрый осенний лес, вдали горы'],
  ['granite-canyon-ours', 'granite', 'Гранитный каньон', 'Слоистые серые скалы Гранитного каньона и река Белая'],
  ['belaya', '', 'Река Белая', 'Река Белая в скалистом русле среди осеннего леса'],
  ['lago-bench', 'lago', '«Горы в сердце, сердце в горах»', 'Скамейка с надписью над плато Лаго-Наки'],
  ['lago-natasha', 'lago', 'Наташа и горы', 'Наташа смотрит на осенние хребты'],
  ['lago-panorama', 'lago', 'Главный Кавказский хребет', 'Панорама осенних хребтов до горизонта'],
  ['lago-plateau', 'lago', 'Луга плато', 'Луга плато Лаго-Наки и пихтовый лес под скалой с соснами'],
  ['lago-valley', 'lago', 'Пихты и жёлтые клёны', 'Вид со скалы на пихтовый лес с жёлтыми пятнами клёнов'],
  ['lago-branches', 'lago', 'Горы сквозь листву', 'Горы вдали в рамке из жёлтых осенних веток']
].map(([id, place, cap, alt]) => ({ id, place, cap, alt, src: `images/trip/${id}.jpg` }));
const photoSrc = id => `images/trip/${id}.jpg`;

const stops = [
  {
    id: 'hadzhokh', name: 'Хаджохская теснина', short: 'Хаджох', place: 'Каменномостский',
    imgs: ['hadzhokh', 'hadzhokh-flowers', 'hadzhokh-river', 'hadzhokh-duckweed'].map(photoSrc), cap: 'Наши фото',
    text: 'Белая прорезала известняк на глубину до 40 метров. Сверху смотришь на бирюзовую воду, которая исчезает в гроте под скалой. Нам повезло с солнцем: цвет воды был точно как на фото.',
    best: 'Бирюзовая вода и подвесные мостики над каньоном.',
    next: 'Приехать весной, когда воды больше и она грохочет.',
    x: 413, y: 128, dur: '1–1,5 часа', effort: 'легко', seasons: ALL
  },
  {
    id: 'rufabgo', name: 'Водопады Руфабго', short: 'Руфабго', place: 'Каменномостский',
    imgs: ['rufabgo-fall', 'rufabgo-fall2', 'rufabgo-cairns', 'bridge-to-falls'].map(photoSrc), cap: 'Наши фото',
    text: 'Сначала мост через бурную Белую, где справа в неё срывается ручей Руфабго. Дальше тропа идёт через буковый лес от водопада к водопаду. У ручья целый городок каменных пирамидок, которые оставляют путешественники.',
    best: 'Слоистые стены каменной чаши и сотни пирамидок у воды.',
    next: 'Дойти до дальних водопадов выше по ущелью.',
    x: 426, y: 160, dur: '2–2,5 часа', effort: 'средне', seasons: ['spring', 'summer', 'autumn']
  },
  {
    id: 'dakh', name: 'Даховская и старый мост', short: 'Даховская', place: 'Наша база',
    imgs: ['hotel-window', 'balloon'].map(photoSrc), cap: 'Наши фото',
    text: 'Жили в Даховской, в отеле «Аммонит». Утром из окна видны осенний склон и белые скалы хребта. Вечером гуляли по станице к старому каменному мосту.',
    best: 'Утренний свет на подоконнике и скалы за окном.',
    next: 'Прийти к мосту на рассвете, пока над рекой туман.',
    x: 442, y: 270, dur: '30–60 минут', effort: 'легко', seasons: ALL
  },
  {
    id: 'unakoz', name: 'Савранская канатная дорога', short: 'Уна-Коз', place: 'Хребет Уна-Коз',
    imgs: ['una-koz-view', 'una-koz-arch', 'unakoz-canyon', 'unakoz-sunset', 'unakoz-cliffs'].map(photoSrc), cap: 'Наши фото',
    text: 'Подъём над жёлто-оранжевым лесом. Наверху гуляли по хребту: белые скалы, каменная арка, сквозь которую видна долина, дубы над обрывом и вечернее солнце над станицей. Вдалеке видны вершины Главного Кавказского хребта.',
    best: 'Закатный свет на скалах и долина Белой с высоты.',
    next: 'Пройти тропу к Чёртову Пальцу целиком.',
    x: 400, y: 232, dur: '2–3 часа', effort: 'легко', seasons: ALL
  },
  {
    id: 'granite', name: 'Гранитный каньон', short: 'Каньон', place: 'Дорога на Гузерипль',
    imgs: ['granite-canyon-ours'].map(photoSrc), cap: 'Наше фото',
    text: 'По дороге в Гузерипль Белая течёт между слоистыми серыми скалами, отполированными водой. Смотрели на каньон с моста: внизу пороги и бирюзовая вода.',
    best: 'Каменные «волны» скал и шум воды внизу.',
    next: 'Спуститься к воде на безопасной площадке.',
    x: 387, y: 410, dur: '30–60 минут', effort: 'легко', seasons: ALL
  },
  {
    id: 'guzeripl', name: 'Кордон Гузерипль', short: 'Гузерипль', place: 'Кавказский заповедник',
    imgs: ['images/guzeripl.jpg'], cap: 'Иллюстрация',
    text: 'Ворота Кавказского заповедника. Зашли в музей природы, посмотрели зубров в вольере и осмотрели дольмен, которому несколько тысяч лет.',
    best: 'Зубры совсем рядом и древний дольмен в лесу.',
    next: 'Пройти по одной из троп заповедника за кордоном.',
    x: 324, y: 738, dur: '2–3 часа', effort: 'легко', seasons: ALL
  },
  {
    id: 'lago', name: 'Плато Лаго-Наки', short: 'Лаго-Наки', place: 'Высота около 2000 м',
    imgs: ['lago-bench', 'lago-natasha', 'lago-panorama', 'lago-plateau', 'lago-valley', 'lago-branches'].map(photoSrc), cap: 'Наши фото',
    text: 'Доехали по серпантину до плато и погуляли недалеко от стоянки. Сосны на скалах, рыжие луга, жёлтые клёны среди пихт и панорама Главного Кавказского хребта до горизонта. А ещё скамейка с надписью «Горы в сердце, сердце в горах». За кордон в этот раз не пошли, это главная цель на следующую поездку.',
    best: 'Скамейка над обрывом и простор лугов.',
    next: 'Пройти за кордон: луга, воронки, вид на Оштен и Фишт.',
    x: 135, y: 554, dur: '1–2 часа', effort: 'легко', seasons: ['summer', 'autumn']
  }
];

const ideas = [
  { id: 'lago-beyond', name: 'Лаго-Наки за кордоном', img: 'images/lago-naki.jpg', x: 92, y: 640, label: 'За кордоном',
    text: 'Луга и карстовые воронки плато, виды на Оштен и Фишт. Дойти до озера Псенодах и обратно — это полный день.',
    dur: 1, effort: 'средне', seasons: ['summer', 'autumn'] },
  { id: 'azish', name: 'Большая Азишская пещера', img: null, x: 166, y: 482, label: 'Азишская пещера',
    text: 'Экскурсия с гидом по залам со сталактитами. Внутри +6…+8° круглый год, так что подходит для любой погоды.',
    dur: 0.5, effort: 'легко', seasons: ALL },
  { id: 'guzeripl-trail', name: 'Тропы заповедника в Гузерипле', img: 'images/guzeripl.jpg', x: 296, y: 790, label: 'Тропы заповедника', anchor: 'end',
    text: 'Музей, зубров и дольмен мы уже видели. Дальше идёт лесная тропа заповедника, например к Партизанской поляне. Нужен пропуск, статус маршрута проверять на сайте заповедника.',
    dur: 1, effort: 'средне', seasons: ['summer', 'autumn'] },
  { id: 'rufabgo-upper', name: 'Дальние водопады Руфабго', img: 'images/rufabgo.jpg',
    text: 'Выше по ущелью водопадов больше 15, но тропа там уже без лестниц и мостиков. Нужна хорошая обувь и сухая погода.',
    dur: 0.5, effort: 'средне', seasons: ['spring', 'summer', 'autumn'] },
  { id: 'ammonites', name: 'Долина аммонитов', img: null, x: 458, y: 195, label: 'Долина аммонитов', anchor: 'end',
    text: 'Окаменелые раковины древнего моря прямо в русле реки, в нескольких километрах от Каменномостского.',
    dur: 0.5, effort: 'легко', seasons: ['spring', 'summer', 'autumn'] },
  { id: 'rafting', name: 'Рафтинг на Белой', img: 'images/trip/belaya.jpg', x: 432, y: 335, label: 'Рафтинг',
    text: 'Спокойный семейный участок с инструктором. Лучшая вода весной и в начале лета.',
    dur: 0.5, effort: 'активно', seasons: ['spring', 'summer'] },
  { id: 'hamyshki', name: 'Хамышки', img: null, x: 308, y: 554, label: 'Хамышки',
    text: 'Тихий посёлок у самого леса. День без программы: неспешный обед, прогулка и ранний вечер.',
    dur: 0.5, effort: 'отдых', seasons: ALL },
  { id: 'balloon', name: 'Полёт на воздушном шаре', img: 'images/trip/balloon.jpg',
    text: 'Видели шар над долиной на закате. Узнать у организаторов, летают ли в наши даты: полёты зависят от ветра.',
    dur: 0.5, effort: 'легко', seasons: ['spring', 'summer', 'autumn'] },
  { id: 'winter-lago', name: 'Лаго-Наки в снегу', img: null,
    text: 'Зимой плато превращается в снежную равнину: снегоступы, лыжи, горячий чай в приюте.',
    dur: 1, effort: 'средне', seasons: ['winter'] }
];

const countEl = $('[data-ideas-count]');
if (countEl) countEl.textContent = ideas.length;

/* ---------- Plan state ---------- */
const STORE = 'adygea-plan-v1';
let state = { season: 'summer', chosen: ['lago-beyond', 'guzeripl-trail', 'azish'] };
try {
  const saved = JSON.parse(localStorage.getItem(STORE));
  if (saved && Array.isArray(saved.chosen) && SEASONS[saved.season]) {
    state = { season: saved.season, chosen: saved.chosen.filter(id => ideas.some(i => i.id === id)) };
  }
} catch (e) { /* storage unavailable */ }
function save() {
  try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* ignore */ }
}
const listeners = [];
function setChosen(id, on) {
  const has = state.chosen.includes(id);
  if (on && !has) state.chosen.push(id);
  if (!on && has) state.chosen = state.chosen.filter(x => x !== id);
  save();
  listeners.forEach(fn => fn());
}

/* ---------- Route stepper ---------- */
const track = $('[data-track]');
const stageImg = $('[data-stage-img]');
let stepIndex = 0;

track.innerHTML = '<span class="bar" aria-hidden="true"></span>' + stops.map((s, i) => `
  <li role="presentation">
    <button class="step-btn" type="button" role="tab" id="step-${s.id}" aria-controls="stage-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
      <span class="step-dot">${String(i + 1).padStart(2, '0')}</span>
      <span class="step-label">${s.short}</span>
    </button>
  </li>`).join('');
const stepButtons = $$('.step-btn', track);
const bar = $('.bar', track);

function showStep(i, focus = false) {
  stepIndex = (i + stops.length) % stops.length;
  const s = stops[stepIndex];
  stepButtons.forEach((b, n) => {
    b.setAttribute('aria-selected', String(n === stepIndex));
    b.tabIndex = n === stepIndex ? 0 : -1;
    b.classList.toggle('done', n < stepIndex);
  });
  if (focus) stepButtons[stepIndex].focus();
  bar.style.width = `${(stepIndex / (stops.length - 1)) * 85.72}%`;
  $('#stage-panel').setAttribute('aria-labelledby', `step-${s.id}`);
  $('[data-stage-index]').textContent = `${String(stepIndex + 1).padStart(2, '0')} / ${String(stops.length).padStart(2, '0')} · ${s.place}`;
  $('[data-stage-title]').textContent = s.name;
  $('[data-stage-text]').textContent = s.text;
  $('[data-stage-best]').textContent = s.best;
  $('[data-stage-next]').textContent = s.next;
  $('[data-stage-cap]').textContent = s.cap;
  const thumbs = $('[data-stage-thumbs]');
  thumbs.innerHTML = s.imgs.length > 1 ? s.imgs.map((src, n) =>
    `<button type="button" aria-label="Фото ${n + 1}" aria-pressed="${n === 0}"><img src="${src}" alt=""></button>`).join('') : '';
  $$('button', thumbs).forEach((btn, n) => btn.addEventListener('click', () => {
    $$('button', thumbs).forEach((b, k) => b.setAttribute('aria-pressed', String(k === n)));
    swapStageImg(s.imgs[n], s.name);
  }));
  swapStageImg(s.imgs[0], s.name);
}
function swapStageImg(src, name) {
  if (stageImg.getAttribute('src') !== src) {
    stageImg.classList.add('is-swapping');
    setTimeout(() => {
      stageImg.src = src;
      stageImg.alt = name;
      stageImg.onload = () => stageImg.classList.remove('is-swapping');
      if (stageImg.complete) stageImg.classList.remove('is-swapping');
    }, reduceMotion ? 0 : 220);
  } else {
    stageImg.alt = name;
  }
}
stepButtons.forEach((b, i) => b.addEventListener('click', () => showStep(i)));
track.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); showStep(stepIndex + 1, true); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); showStep(stepIndex - 1, true); }
});
$('[data-stage-prev]').addEventListener('click', () => showStep(stepIndex - 1));
$('[data-stage-fwd]').addEventListener('click', () => showStep(stepIndex + 1));
addSwipe($('.stage-photo'), dir => showStep(stepIndex + dir));
showStep(0);

/* ---------- Gallery with filter and lightbox ---------- */
const gallery = $('[data-gallery]');
const galleryFilter = $('[data-gallery-filter]');
const lightbox = $('[data-lightbox]');
const lbImg = $('[data-lb-img]');
const lbCap = $('[data-lb-cap]');
const placeNames = Object.fromEntries(stops.map(s => [s.id, s.short]));
let galleryPlace = 'all';
let shots = PHOTOS;
let shot = 0;

galleryFilter.innerHTML = [['all', 'Все', PHOTOS.length], ...stops
  .map(s => [s.id, s.short, PHOTOS.filter(p => p.place === s.id).length])
  .filter(([, , n]) => n > 0)]
  .map(([id, name, n]) => `<button type="button" data-place="${id}" aria-pressed="${id === 'all'}">${name}<span>${n}</span></button>`).join('');

function renderGallery() {
  shots = galleryPlace === 'all' ? PHOTOS : PHOTOS.filter(p => p.place === galleryPlace);
  gallery.innerHTML = shots.map((p, i) => `
    <button class="g-item" type="button" data-shot="${i}" style="animation-delay:${Math.min(i, 12) * 30}ms">
      <img src="${p.src}" alt="${p.alt}" loading="lazy">
      <span>${p.cap}${galleryPlace === 'all' && placeNames[p.place] ? ` · ${placeNames[p.place]}` : ''}</span>
    </button>`).join('');
  $$('button', galleryFilter).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.place === galleryPlace)));
}
galleryFilter.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  galleryPlace = btn.dataset.place;
  renderGallery();
});
gallery.addEventListener('click', e => {
  const btn = e.target.closest('.g-item');
  if (btn) openLightbox(Number(btn.dataset.shot));
});
renderGallery();

function showShot(i) {
  shot = (i + shots.length) % shots.length;
  lbImg.src = shots[shot].src;
  lbImg.alt = shots[shot].alt;
  lbCap.textContent = `${shots[shot].cap} · ${shot + 1} из ${shots.length}`;
}
function openLightbox(i) {
  showShot(i);
  if (typeof lightbox.showModal === 'function') lightbox.showModal();
  else lightbox.setAttribute('open', '');
}
function closeLightbox() {
  if (typeof lightbox.close === 'function') lightbox.close(); else lightbox.removeAttribute('open');
}
$$('[data-photo]').forEach(btn => btn.addEventListener('click', () => {
  galleryPlace = 'all';
  renderGallery();
  openLightbox(PHOTOS.findIndex(p => p.id === btn.dataset.photo));
}));
$('[data-lb-close]').addEventListener('click', closeLightbox);
$('[data-lb-prev]').addEventListener('click', () => showShot(shot - 1));
$('[data-lb-next]').addEventListener('click', () => showShot(shot + 1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
lightbox.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') showShot(shot + 1);
  if (e.key === 'ArrowLeft') showShot(shot - 1);
});
addSwipe(lightbox, dir => showShot(shot + dir));

/* ---------- Map ---------- */
const SVG_NS = 'http://www.w3.org/2000/svg';
const pinsLayer = $('[data-pins]');
const mapItems = [
  ...stops.map(s => ({ ...s, kind: 'visited', label: s.id === 'granite' ? 'Гранитный каньон' : s.short })),
  ...ideas.filter(i => i.x).map(i => ({ ...i, kind: 'next' }))
];
const leftLabels = new Set(['unakoz']);
let activePin = 'hadzhokh';

mapItems.forEach(item => {
  const g = document.createElementNS(SVG_NS, 'g');
  g.setAttribute('class', `pin ${item.kind}`);
  g.setAttribute('tabindex', '0');
  g.setAttribute('role', 'button');
  g.setAttribute('aria-label', `${item.name}: ${item.kind === 'visited' ? 'были' : 'в следующий раз'}`);
  g.dataset.id = item.id;
  const anchorEnd = item.anchor === 'end' || leftLabels.has(item.id);
  g.innerHTML = `
    <circle class="halo" cx="${item.x}" cy="${item.y}" r="12"></circle>
    <circle class="dot" cx="${item.x}" cy="${item.y}" r="8"></circle>
    <text x="${item.x + (anchorEnd ? -16 : 16)}" y="${item.y + 5}" text-anchor="${anchorEnd ? 'end' : 'start'}">${item.label}</text>`;
  g.addEventListener('click', () => selectPin(item.id));
  g.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectPin(item.id); }
  });
  pinsLayer.appendChild(g);
});

const panelToggle = $('[data-panel-toggle]');
function seasonText(list) {
  return list.length === 4 ? 'круглый год' : list.map(s => SEASONS[s]).join(', ');
}
function durText(item) {
  if (typeof item.dur === 'string') return item.dur;
  return item.dur === 1 ? 'целый день' : 'полдня';
}
function selectPin(id) {
  activePin = id;
  const item = mapItems.find(m => m.id === id);
  $$('.pin', pinsLayer).forEach(p => p.classList.toggle('active', p.dataset.id === id));
  const panelImg = $('[data-panel-img]');
  panelImg.src = (item.imgs ? item.imgs[0] : item.img) || 'images/trip/una-koz-view.jpg';
  panelImg.alt = item.name;
  const status = $('[data-panel-status]');
  status.textContent = item.kind === 'visited' ? 'Были в октябре 2026' : 'В следующий раз';
  status.classList.toggle('is-next', item.kind !== 'visited');
  $('[data-panel-title]').textContent = item.name;
  $('[data-panel-text]').textContent = item.text;
  $('[data-panel-dur]').textContent = durText(item);
  $('[data-panel-effort]').textContent = item.effort;
  $('[data-panel-season]').textContent = seasonText(item.seasons);
  panelToggle.hidden = item.kind === 'visited';
  syncPanelToggle();
}
function syncPanelToggle() {
  const on = state.chosen.includes(activePin);
  panelToggle.setAttribute('aria-pressed', String(on));
  panelToggle.textContent = on ? '✓ В нашем плане' : 'Добавить в план';
  $$('.pin.next', pinsLayer).forEach(p => p.classList.toggle('planned', state.chosen.includes(p.dataset.id)));
}
panelToggle.addEventListener('click', () => setChosen(activePin, !state.chosen.includes(activePin)));
listeners.push(syncPanelToggle);
selectPin('hadzhokh');

/* ---------- Planner ---------- */
const ideaList = $('[data-ideas]');
const seasonButtons = $$('[data-season]');

function initials(name) {
  return name.split(/\s+/).filter(w => w.length > 2).slice(0, 2).map(w => w[0]).join('');
}
ideaList.innerHTML = ideas.map(i => `
  <li>
    <label class="idea" data-idea="${i.id}">
      <input type="checkbox" id="idea-${i.id}" value="${i.id}">
      ${i.img ? `<img src="${i.img}" alt="" loading="lazy">` : `<span class="idea-tile mono" aria-hidden="true">${initials(i.name)}</span>`}
      <span class="idea-text">
        <b>${i.name}</b>
        <small>${i.text}</small>
        <span class="idea-tags">
          <span class="tag">${durText(i)}</span>
          <span class="tag">${i.effort}</span>
          <span class="tag" data-season-tag>${seasonText(i.seasons)}</span>
        </span>
      </span>
      <span class="idea-check" aria-hidden="true">✓</span>
    </label>
  </li>`).join('');

$$('input', ideaList).forEach(input => input.addEventListener('change', () => setChosen(input.value, input.checked)));
seasonButtons.forEach(btn => btn.addEventListener('click', () => {
  state.season = btn.dataset.season;
  save();
  listeners.forEach(fn => fn());
}));
$('.season-row').addEventListener('keydown', e => {
  const i = seasonButtons.findIndex(b => b.dataset.season === state.season);
  const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
  if (!step) return;
  e.preventDefault();
  const next = seasonButtons[(i + step + seasonButtons.length) % seasonButtons.length];
  next.click();
  next.focus();
});
$('[data-plan-reset]').addEventListener('click', () => {
  state.chosen = [];
  save();
  listeners.forEach(fn => fn());
});

function daysWord(n) {
  if (!Number.isInteger(n)) return 'дня';
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'день';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'дня';
  return 'дней';
}
function formatNum(n) { return String(n).replace('.', ','); }

function renderPlanner() {
  seasonButtons.forEach(b => {
    const on = b.dataset.season === state.season;
    b.setAttribute('aria-checked', String(on));
    b.tabIndex = on ? 0 : -1;
  });
  ideas.forEach(i => {
    const label = $(`[data-idea="${i.id}"]`, ideaList);
    const fits = i.seasons.includes(state.season);
    $('input', label).checked = state.chosen.includes(i.id);
    label.classList.toggle('off-season', !fits);
    const tag = $('[data-season-tag]', label);
    tag.classList.toggle('off', !fits);
    tag.textContent = fits ? seasonText(i.seasons) : `не для: ${SEASONS[state.season]}`;
  });

  const chosen = ideas.filter(i => state.chosen.includes(i.id));
  const days = Math.ceil(chosen.reduce((sum, i) => sum + i.dur, 0) * 2) / 2;
  $('[data-plan-days]').textContent = formatNum(days);
  $('[data-plan-days-word]').textContent = daysWord(days);
  $('[data-plan-sub]').textContent = chosen.length
    ? `на месте, сезон: ${SEASONS[state.season]}. Плюс дорога из Краснодара, около 3 часов в каждую сторону.`
    : 'Отметьте места слева';
  $('[data-plan-list]').innerHTML = chosen.map(i => `<li>${i.name} <span>· ${durText(i)}</span></li>`).join('');

  const off = chosen.filter(i => !i.seasons.includes(state.season));
  const warn = $('[data-plan-warn]');
  warn.hidden = off.length === 0;
  if (off.length) {
    warn.textContent = `Не по сезону: ${off.map(i => `${i.name} (лучше ${seasonText(i.seasons)})`).join('; ')}.`;
  }
}
listeners.push(renderPlanner);
renderPlanner();
syncPanelToggle();

/* ---------- Food tabs ---------- */
const foodTabs = $$('.food-tabs [role="tab"]');
function selectFoodTab(tab, focus) {
  foodTabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  if (focus) tab.focus();
}
foodTabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectFoodTab(tab));
  tab.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      selectFoodTab(foodTabs[(i + 1) % foodTabs.length], true);
    }
  });
});

/* ---------- Swipe helper ---------- */
function addSwipe(el, onSwipe) {
  let x0 = null, y0 = null;
  el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) onSwipe(dx < 0 ? 1 : -1);
    x0 = null;
  }, { passive: true });
}
