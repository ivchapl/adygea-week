const days = [
  {
    index: 'День 01 · 8 августа', place: 'Даховская · каменный мост', theme: 'theme-arrival', level: 'лёгкий', levelClass: 'easy', distance: '3–5 км', note: 'без набора темпа', time: '12:00 — 20:00',
    title: 'Приехать. Замедлиться. Настроиться.',
    text: 'Спокойный заезд через Майкоп, заселение и первая прогулка к старому Даховскому мосту или вдоль Белой. Задача дня — не «успеть побольше», а почувствовать место.',
    list: ['обед по дороге или после заселения', 'проверка прогноза и статуса маршрутов', 'ранний сон перед первым активным днём'],
    weather: 'Короткая прогулка между осадками, местная кухня и отдых.'
  },
  {
    index: 'День 02 · 9 августа', place: 'Хребет Уна-Коз · высота', theme: 'theme-height', level: 'средний', levelClass: 'medium', distance: '5–7 км', note: 'с остановками', time: '09:00 — 17:00',
    title: 'Подняться выше леса.',
    text: 'Канатная дорога сокращает набор высоты, а наверху остаётся приятная прогулка по хребту с видами на долину Белой. Длину маршрута выбирайте по самочувствию и погоде.',
    list: ['выехать до основной жары', 'ветровка даже при солнце внизу', 'не подходить к краям в туман и сильный ветер'],
    weather: 'Перенести высоту на ясный день; выбрать Хаджохскую теснину или неспешную прогулку.'
  },
  {
    index: 'День 03 · 10 августа', place: 'Лаго-Наки · плато', theme: 'theme-plateau', level: 'умеренный', levelClass: 'easy', distance: '4–6 км', note: 'на высоте', time: '08:00 — 17:00',
    title: 'Увидеть простор Лаго-Наки.',
    text: 'Ранний выезд к плато, обзорные точки и разрешённый прогулочный участок по фактическому статусу. Большую Азишскую пещеру можно оставить как дополнение или запасной план.',
    list: ['уточнить открытие маршрута и пропуск', 'взять тёплый слой и воду', 'не планировать вершины как обязательную цель'],
    weather: 'Пещера, кафе с панорамой и короткие остановки ниже облачности.'
  },
  {
    index: 'День 04 · 11 августа', place: 'Руфабго · Хаджох', theme: 'theme-water', level: 'средний', levelClass: 'medium', distance: '6–9 км', note: 'ступени и корни', time: '09:30 — 18:00',
    title: 'Идти за шумом воды.',
    text: 'Маршрут к водопадам Руфабго в комфортном темпе, затем — каньон или Хаджохская теснина. Два объекта оставляем только при хороших силах: один качественно лучше, чем оба в спешке.',
    list: ['обувь с цепким протектором', 'не заходить за ограждения у воды', 'после маршрута — спокойный вечер'],
    weather: 'После ливня не идти по скользким участкам; заменить маршрут оборудованной тесниной.'
  },
  {
    index: 'День 05 · 12 августа', place: 'Гузерипль · заповедный лес', theme: 'theme-reserve', level: 'умеренный', levelClass: 'easy', distance: '5–7 км', note: 'лес и остановки', time: '09:00 — 18:00',
    title: 'День старого леса и каньонов.',
    text: 'Дорога через Хамышки и Гранитный каньон, знакомство с кордоном заповедника в Гузерипле и прогулка по доступным экотропам. Партизанская поляна — только если остаётся время и погода ясная.',
    list: ['остановки — лишь в безопасных карманах', 'проверить часы работы кордона', 'не кормить животных и не сходить с троп'],
    weather: 'Ограничиться кордоном, музеем природы и короткой прогулкой в посёлке.'
  },
  {
    index: 'День 06 · 13 августа', place: 'Река Белая · рафтинг', theme: 'theme-rafting', level: 'активный', levelClass: 'medium', distance: '1,5–2 ч', note: 'на воде', time: '10:00 — 16:00',
    title: 'Добавить ровно столько драйва.',
    text: 'Умеренный участок Белой с инструктором, шлемом и спасжилетом. После — тёплый душ, обед и лёгкая прогулка. Это активность ради эмоций, а не проверка смелости.',
    list: ['сообщить инструктору об ограничениях по здоровью', 'уточнить сложность участка и уровень воды', 'взять сухой комплект и обувь, которая держится на ноге'],
    weather: 'Организатор обязан отменить или сменить участок при опасном уровне воды; выбрать спа или прогулку.'
  },
  {
    index: 'День 07 · 14 августа', place: 'Хамышки · тихий день', theme: 'theme-height', level: 'лёгкий', levelClass: 'easy', distance: '3–5 км', note: 'по настроению', time: '10:00 — 18:00',
    title: 'Никуда не спешить.',
    text: 'Резервный день на любимое место, неспешные Хамышки или прогулку у базы. Он нужен, чтобы неделя не превратилась в марафон и чтобы плохая погода не забрала главный маршрут.',
    list: ['выспаться и долго позавтракать', 'повторить место, которое понравилось Наташе', 'собраться вечером без суеты'],
    weather: 'Именно для этого день и оставлен гибким: уютное кафе, отдых и перенос впечатлений в фотографии.'
  },
  {
    index: 'День 08 · 15 августа', place: 'Даховская → Краснодар', theme: 'theme-home', level: 'лёгкий', levelClass: 'easy', distance: '2–3 км', note: 'мягкий финал', time: '08:30 — 15:00',
    title: 'Уехать с запасом сил.',
    text: 'Поздний завтрак, короткая прогулка у базы и дорога домой до вечернего трафика. Никакого «последнего большого маршрута» — поездка заканчивается легко.',
    list: ['проверить вещи и обувь после сушки', 'купить местные продукты по дороге', 'заложить остановку на обед'],
    weather: 'Дождь не мешает: спокойно собраться и выехать раньше.'
  }
];

const stayData = {
  dakh: {
    label: 'База 01', name: 'Даховская', sub: 'между плато и ущельем', verdict: 'Лучший баланс логистики', title: 'Удобнее для первого знакомства',
    text: 'Ближе к развилке на Лаго-Наки, канатной дороге и Каменномостскому. Больше кафе и вариантов размещения, проще перестраивать день по погоде.',
    pros: ['+ меньше ежедневных перегонов', '+ шире выбор жилья', '− в популярных местах оживлённее']
  },
  hamy: {
    label: 'База 02', name: 'Хамышки', sub: 'лес, тишина и река', verdict: 'Лучший выбор для тишины', title: 'Спокойнее и ближе к Гузериплю',
    text: 'Зелёнее, тише и камернее. Удобно для выездов в Гузерипль и прогулок без курортной суеты, но до Лаго-Наки и части кафе придётся ездить дальше.',
    pros: ['+ больше тишины и природы', '+ приятнее отдыхать вечером', '− меньше кафе и сервисов рядом']
  }
};

const budgets = {
  simple: { shares: [47, 25, 13, 15], tip: 'Рациональный сценарий: простой гостевой дом, завтраки самостоятельно, одна главная платная активность и больше бесплатных прогулок.' },
  balanced: { shares: [42, 23, 20, 15], tip: 'Оптимум для пары: комфортное жильё, завтраки, обычные кафе, рафтинг и одна платная экскурсия или канатная дорога.' },
  comfort: { shares: [50, 20, 20, 10], tip: 'Сценарий с комфортом: улучшенный номер, хорошие ужины, индивидуальный гид на один день и запас на смену планов.' }
};

const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.site-nav');

const setHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
setHeader();
window.addEventListener('scroll', setHeader, { passive: true });

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('is-open', !open);
  document.body.classList.toggle('menu-open', !open);
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
  document.body.classList.remove('menu-open');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const dayPanel = document.querySelector('#day-panel');
const renderDay = (index) => {
  const day = days[index];
  dayPanel.innerHTML = `
    <div class="day-visual ${day.theme}">
      <span class="day-index">${day.index}</span>
      <div class="day-landscape" aria-hidden="true"><i></i><i></i><i></i></div>
      <p class="day-place">${day.place}</p>
    </div>
    <div class="day-copy">
      <div class="day-meta"><span class="load-badge ${day.levelClass}">${day.level}</span><span>${day.distance}</span><span>${day.note}</span></div>
      <p class="day-time">${day.time}</p>
      <h3>${day.title}</h3>
      <p>${day.text}</p>
      <ul class="day-list">${day.list.map(item => `<li>${item}</li>`).join('')}</ul>
      <div class="weather-plan"><span>Если дождь</span><p>${day.weather}</p></div>
    </div>`;
};

document.querySelectorAll('.day-tab').forEach((tab, index) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.day-tab').forEach(item => {
      item.classList.remove('is-active');
      item.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    renderDay(index);
  });
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const count = document.querySelectorAll('.day-tab').length;
    const next = event.key === 'ArrowRight' ? (index + 1) % count : (index + count - 1) % count;
    document.querySelectorAll('.day-tab')[next].focus();
    document.querySelectorAll('.day-tab')[next].click();
  });
});

document.querySelectorAll('[data-stay]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-stay]').forEach(item => item.classList.toggle('is-active', item === button));
  const data = stayData[button.dataset.stay];
  const card = document.querySelector('[data-stay-card]');
  card.querySelector('.stay-picture span').textContent = data.label;
  card.querySelector('.stay-picture strong').textContent = data.name;
  card.querySelector('.stay-picture p').textContent = data.sub;
  card.querySelector('.stay-verdict').textContent = data.verdict;
  card.querySelector('.stay-info h3').textContent = data.title;
  card.querySelector('.stay-info > p:not(.stay-verdict)').textContent = data.text;
  card.querySelector('.stay-pros').innerHTML = data.pros.map(item => `<span>${item}</span>`).join('');
}));

document.querySelectorAll('[data-budget]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-budget]').forEach(item => item.classList.toggle('is-active', item === button));
  const data = budgets[button.dataset.budget];
  const [stay, food, activity, road] = data.shares;
  const donut = document.querySelector('.donut');
  donut.style.setProperty('--stay', stay);
  donut.style.setProperty('--food', food);
  donut.style.setProperty('--activity', activity);
  donut.style.setProperty('--road', road);
  ['stay', 'food', 'activity', 'road'].forEach((key, i) => {
    document.querySelector(`[data-share="${key}"]`).textContent = `≈ ${data.shares[i]}%`;
  });
  document.querySelector('[data-budget-tip]').textContent = data.tip;
}));

const packInputs = [...document.querySelectorAll('[data-pack-list] input')];
let savedPack = [];
try { savedPack = JSON.parse(localStorage.getItem('adygea-pack') || '[]'); } catch { savedPack = []; }
packInputs.forEach(input => { input.checked = savedPack.includes(input.value); });

const updatePack = () => {
  const checked = packInputs.filter(input => input.checked);
  document.querySelector('[data-pack-count]').textContent = `${checked.length} / ${packInputs.length}`;
  document.querySelector('[data-pack-bar]').style.width = `${checked.length / packInputs.length * 100}%`;
  try { localStorage.setItem('adygea-pack', JSON.stringify(checked.map(input => input.value))); } catch { /* Файл может быть открыт в приватном режиме без хранилища. */ }
};
packInputs.forEach(input => input.addEventListener('change', updatePack));
updatePack();
