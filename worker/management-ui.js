const hxText = {
  dashboard: ['Дашборд', 'Басқару тақтасы', 'Dashboard'],
  revenue: ['Управление выручкой', 'Түсімді басқару', 'Revenue management'],
  reservations: ['Бронирования', 'Брондаулар', 'Reservations'],
  ai: ['AI Copilot', 'AI Copilot', 'AI Copilot'],
  alerts: ['Уведомления', 'Хабарламалар', 'Alerts'],
  settings: ['Настройки', 'Баптаулар', 'Settings'],
  team: ['Команда', 'Топ', 'Team'],
  permissions: ['Права доступа', 'Қолжетімділік', 'Permissions'],
  profile: ['Профиль', 'Профиль', 'Profile'],
  hotel: ['Отель', 'Қонақүй', 'Property'],
  demo: ['Демо-режим', 'Демо режимі', 'Demo mode'],
  demoText: ['Учебные данные · действия с демо не изменяют отель', 'Сынақ деректері · демо әрекеттері қонақүйді өзгертпейді', 'Simulated data · demo actions do not change a property'],
  overview: ['Обзор показателей отеля', 'Қонақүй көрсеткіштеріне шолу', 'Property performance overview'],
  from: ['С', 'Бастап', 'From'], to: ['По', 'Дейін', 'To'],
  apply: ['Применить', 'Қолдану', 'Apply'],
  search: ['Поиск по разделам', 'Бөлімдерді іздеу', 'Find a section'],
  menu: ['Меню', 'Мәзір', 'Menu'],
  language: ['Язык', 'Тіл', 'Language'],
  theme: ['Тема оформления', 'Тақырып', 'Appearance'],
  signIn: ['Войти через ChatGPT', 'ChatGPT арқылы кіру', 'Sign in with ChatGPT'],
  empty: ['Недостаточно данных', 'Дерек жеткіліксіз', 'Insufficient data'],
  noResults: ['Нет подходящих результатов', 'Сәйкес нәтиже жоқ', 'No matching results'],
  access: ['Нет доступа к этому разделу', 'Бұл бөлімге кіру рұқсаты жоқ', 'You don’t have access to this section'],
  loading: ['Загрузка данных…', 'Дерек жүктелуде…', 'Loading data…'],
  retry: ['Повторить', 'Қайталау', 'Retry'],
  error: ['Не удалось загрузить данные', 'Деректі жүктеу мүмкін болмады', 'Could not load data'],
  totalRevenue: ['Общая выручка', 'Жалпы түсім', 'Total revenue'],
  roomRevenue: ['Выручка номеров', 'Нөмір түсімі', 'Room revenue'],
  occupancy: ['Загрузка', 'Толымдылық', 'Occupancy'],
  adr: ['ADR', 'ADR', 'ADR'],
  revpar: ['RevPAR', 'RevPAR', 'RevPAR'],
  cancellation: ['Доля отмен', 'Бас тарту үлесі', 'Cancellation rate'],
  forecastRevenue: ['Прогноз выручки', 'Түсім болжамы', 'Forecast revenue'],
  available: ['Доступный фонд', 'Қолжетімді қор', 'Available inventory'],
  occupied: ['Занято', 'Бос емес', 'Occupied'],
  free: ['Свободно', 'Бос', 'Free'],
  unavailable: ['Вне эксплуатации', 'Пайдаланылмайды', 'Out of service'],
  arrivals: ['Заезды', 'Келулер', 'Arrivals'],
  departures: ['Выезды', 'Кетулер', 'Departures'],
  previous: ['Предыдущий период', 'Алдыңғы кезең', 'Previous period'],
  actual: ['Факт', 'Нақты', 'Actual'],
  forecast: ['Прогноз', 'Болжам', 'Forecast'],
  day: ['День', 'Күн', 'Day'], week: ['Неделя', 'Апта', 'Week'], month: ['Месяц', 'Ай', 'Month'],
  insight: ['HotelX AI Insights', 'HotelX AI Insights', 'HotelX AI Insights'],
  insightEmpty: ['Нет рекомендаций по доступным данным.', 'Қолжетімді дерек бойынша ұсыныс жоқ.', 'No recommendations for the available data.'],
  channels: ['Каналы бронирования', 'Брондау арналары', 'Booking channels'],
  channel: ['Канал', 'Арна', 'Channel'],
  room: ['Категория номера', 'Нөмір санаты', 'Room category'],
  all: ['Все', 'Барлығы', 'All'],
  today: ['Сегодня', 'Бүгін', 'Today'],
  status: ['Статус', 'Күйі', 'Status'],
  payment: ['Оплата', 'Төлем', 'Payment'],
  bookingId: ['Номер брони', 'Брондау нөмірі', 'Reservation ID'],
  guest: ['Гость', 'Қонақ', 'Guest'],
  amount: ['Сумма', 'Сома', 'Amount'],
  created: ['Создано', 'Жасалды', 'Created'],
  checkIn: ['Заезд', 'Келу', 'Check-in'], checkOut: ['Выезд', 'Кету', 'Check-out'],
  calendar: ['Календарь', 'Күнтізбе', 'Calendar'], list: ['Список', 'Тізім', 'List'],
  reservationSearch: ['Номер брони, номера или имя', 'Бронь, бөлме нөмірі немесе аты', 'Reservation, room number or name'],
  currentRate: ['Текущая цена', 'Ағымдағы баға', 'Current rate'],
  suggestedRate: ['Рекомендация', 'Ұсыныс', 'Suggested rate'],
  pickup: ['Новых за 7 дней', '7 күндегі жаңа', '7-day pickup'],
  booked: ['Забронировано', 'Брондалған', 'Reserved'],
  accept: ['Принять', 'Қабылдау', 'Accept'], reject: ['Отклонить', 'Қабылдамау', 'Reject'],
  override: ['Указать цену', 'Бағаны енгізу', 'Enter a rate'],
  history: ['История', 'Тарих', 'History'],
  confirm: ['Подтвердить', 'Растау', 'Confirm'], cancel: ['Отмена', 'Бас тарту', 'Cancel'],
  reason: ['Причина', 'Себеп', 'Reason'],
  saved: ['Изменения сохранены', 'Өзгерістер сақталды', 'Changes saved'],
  simulated: ['Действие применено только в текущем демопросмотре', 'Әрекет тек осы демо көрінісіне қолданылды', 'Applied to this demo view only'],
  detail: ['Детали бронирования', 'Брондау мәліметтері', 'Reservation details'],
  download: ['Скачать CSV', 'CSV жүктеу', 'Download CSV'],
  sort: ['Сортировка', 'Сұрыптау', 'Sort'],
  freshness: ['Обновлено', 'Жаңартылды', 'Updated'],
  rules: ['Правила расчёта', 'Есептеу ережесі', 'Calculation rules'],
  rulesText: [
    'Загрузка — проданные номеро-ночи / доступные номеро-ночи. ADR — чистая выручка номеров / проданные ночи. RevPAR — чистая выручка номеров / доступные ночи. Номера вне эксплуатации исключены. Налоги и возвраты вычитаются. Отмены считаются по дате создания брони; выручка — по ночам проживания. Суммы в KZT.',
    'Толымдылық — сатылған бөлме-түндер / қолжетімді бөлме-түндер. ADR — нөмірдің таза түсімі / сатылған түндер. RevPAR — таза түсім / қолжетімді түндер. Салық пен қайтарым алынып тасталады. Сомалар теңгемен көрсетіледі.',
    'Occupancy is sold room nights divided by available room nights. ADR divides net room revenue by sold nights; RevPAR divides it by available nights. Out-of-service rooms are excluded. Taxes and refunds are deducted. Cancellations use the booking creation cohort. Revenue is allocated by stay date in KZT.'
  ],
  thresholds: ['Пороги уведомлений', 'Хабарлама шектері', 'Alert thresholds'],
  severity: ['Важность', 'Маңыздылық', 'Severity'],
  evaluate: ['Проверить правила', 'Ережелерді тексеру', 'Evaluate rules'],
  dismiss: ['Скрыть', 'Жасыру', 'Dismiss'], acknowledge: ['Подтвердить получение', 'Алынғанын растау', 'Acknowledge'],
  resolve: ['Решено', 'Шешілді', 'Resolve'], read: ['Прочитано', 'Оқылды', 'Mark read'],
  ask: ['Задайте вопрос по данным отеля', 'Қонақүй дерегі бойынша сұрақ қойыңыз', 'Ask about your property data'],
  send: ['Отправить', 'Жіберу', 'Send'], newChat: ['Новый диалог', 'Жаңа сұхбат', 'New conversation'],
  copilotBody: ['Ответы основаны на данных выбранного отеля и доступных вам показателях.', 'Жауаптар таңдалған қонақүй деректеріне негізделген.', 'Answers use the selected property’s data and the metrics you can access.'],
  auto: ['Автоматически', 'Автоматты', 'Automatic'],
  close: ['Закрыть', 'Жабу', 'Close'],
  tools: ['Прежние инструменты', 'Бұрынғы құралдар', 'Existing tools'],
  low: ['Нижняя граница', 'Төменгі шек', 'Lower bound'], high: ['Верхняя граница', 'Жоғарғы шек', 'Upper bound'],
  sample: ['Наблюдений', 'Бақылау саны', 'Observations'],
  range: ['Выбранный период', 'Таңдалған кезең', 'Selected period'],
  import: ['Импорт CSV', 'CSV импорттау', 'Import CSV'],
  inspect: ['Проверить файл', 'Файлды тексеру', 'Preview file'],
  rows: ['Строки', 'Жолдар', 'Rows'], duplicates: ['Дубли', 'Телнұсқалар', 'Duplicates'],
  validated: ['Проверено', 'Тексерілді', 'Validated'],
  stock: ['Категории и тарифные границы', 'Санаттар мен баға шектері', 'Categories and rate boundaries'],
  settingsInfo: ['Валюта и часовой пояс', 'Валюта және уақыт белдеуі', 'Currency and timezone'],
  cautionRate: ['Цена сохраняется как внутреннее решение HotelX.', 'Баға HotelX ішінде сақталады.', 'The rate is recorded as an internal HotelX decision.'],
  noAiData: ['Подтверждённые данные по вопросу отсутствуют.', 'Сұрақ бойынша расталған дерек жоқ.', 'No verified data is available for this question.'],
  less: ['Назад', 'Артқа', 'Previous'], more: ['Далее', 'Келесі', 'Next']
};
const hxPaths = {
  '/hotel/dashboard': ['dashboard', 'grid', 'dashboard.read'],
  '/hotel/revenue': ['revenue', 'chart', 'revenue.read'],
  '/hotel/reservations': ['reservations', 'booking', 'reservations.read'],
  '/hotel/ai-copilot': ['ai', 'spark', 'ai.use'],
  '/hotel/alerts': ['alerts', 'bell', 'alerts.read'],
  '/hotel/settings': ['settings', 'settings', 'hotel.settings.manage'],
  '/hotel/settings/team': ['team', 'users', 'staff.manage'],
  '/hotel/settings/permissions': ['permissions', 'shield', 'roles.manage'],
  '/hotel/settings/profile': ['profile', 'user', null]
};
const hx = {
  locale: 'ru', theme: 'light', hotel: null, request: 0, data: null, unread: 0, range: {},
  room: '', channel: '', grain: 'day', chartMetric: 'roomRevenue', status: '', payment: '', q: '', sort: 'check_in', page: 1,
  reservationView: 'list', horizon: 7, calendarMonth: '', severity: '', conversations: [], thread: null,
  chat: [], aiContext: 'auto', chatBusy: false, chatError: null, simulatedPrices: {}, simulatedAlerts: {},
  importFile: '', importPreview: null
};

function tr(key) { return hxText[key]?.[['ru', 'kk', 'en'].indexOf(hx.locale)] ?? key; }
function hxManagementPath(path) { return Object.hasOwn(hxPaths, path); }
function hxProperty() {
  const hotels = state.me?.hotels || state.me?.contexts?.filter(row => row.id === 'business') || [];
  return hotels.find(item => item.hotelId === hx.hotel) || hotels[0];
}
function hxHas(permission) { return Boolean(hxProperty() && (!permission || hxProperty().managementPermissions?.includes(permission))); }
function hxIsDemo() { return Boolean(state.me?.publicDemo || state.me?.managementDemo); }
function hxCan(path) { return hxHas(hxPaths[path]?.[2]); }
function hxLocales() { return ({ ru: 'ru-KZ', kk: 'kk-KZ', en: 'en-KZ' })[hx.locale]; }
function hxAmount(value, type = 'number') {
  if (value == null) return '—';
  if (type === 'money') return new Intl.NumberFormat(hxLocales(), { style: 'currency', currency: 'KZT', maximumFractionDigits: 0 }).format(value);
  return new Intl.NumberFormat(hxLocales(), { maximumFractionDigits: 1 }).format(value) + (type === 'percent' ? '%' : '');
}
function hxDate(value, long = false) {
  if (!value) return '—';
  return new Intl.DateTimeFormat(hxLocales(), { day: 'numeric', month: 'short', ...(long ? { year: 'numeric' } : {}), timeZone: 'Asia/Almaty' }).format(new Date(value.length === 10 ? value + 'T12:00:00Z' : value.replace(' ', 'T') + (/^\d{4}-\d\d-\d\d \d\d:/.test(value) ? 'Z' : '')));
}
function hxToday() {
  const parts = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Almaty' }).formatToParts(new Date());
  return ['year', 'month', 'day'].map(part => parts.find(row => row.type === part).value).join('-');
}
function hxShift(date, days) {
  return new Date(Date.parse(date) + days * 86400000).toISOString().slice(0, 10);
}
function hxMonthBounds(month) {
  const start = month + '-01';
  const date = new Date(start);
  date.setUTCMonth(date.getUTCMonth() + 1, 0);
  return { from: start, to: date.toISOString().slice(0, 10) };
}
function hxPath(tail, query = {}) {
  const params = new URLSearchParams(Object.entries(query).filter(([, value]) => value != null && value !== ''));
  return '/api/v1/hotels/' + encodeURIComponent(hxProperty()?.hotelId) + '/' + tail + (params.size ? '?' + params : '');
}
function hxOptions(values, selected) {
  return values.map(([value, label]) => '<option value="' + esc(value) + '"' + (String(value) === String(selected ?? '') ? ' selected' : '') + '>' + esc(label) + '</option>').join('');
}
function hxField(label, value) { return '<label class="hx-field"><span>' + esc(label) + '</span>' + value + '</label>'; }
function hxSelect(name, values, selected) { return '<select class="hx-input" name="' + esc(name) + '">' + hxOptions(values, selected) + '</select>'; }
function hxInput(name, value = '', type = 'text', attributes = '') {
  return '<input class="hx-input" type="' + type + '" name="' + esc(name) + '" value="' + esc(value) + '" ' + attributes + '>';
}
function hxLink(path, key, classes = '') {
  return '<a class="' + classes + '" href="' + path + '" data-route="' + path + '">' + esc(tr(key)) + '</a>';
}
function hxButton(action, label, extra = '', classes = '') {
  return '<button type="button" class="hx-btn ' + classes + '" data-hx="' + action + '" ' + extra + '>' + esc(label) + '</button>';
}
function hxEmpty(text = tr('empty')) {
  return '<div class="hx-empty">' + icon('info') + '<p>' + esc(text) + '</p></div>';
}
function hxCard(title, content, actions = '') {
  return '<section class="hx-card"><header class="hx-card-head"><h2>' + esc(title) + '</h2>' + actions + '</header>' + content + '</section>';
}
function hxQuery() {
  return { ...hx.range, room: hx.room, channel: hx.channel };
}
function hxInit() {
  hx.locale = ['ru', 'kk', 'en'].includes(loadLocal(deviceKey('hotel-locale'), 'ru')) ? loadLocal(deviceKey('hotel-locale'), 'ru') : 'ru';
  hx.theme = loadLocal(deviceKey('hotel-theme'), 'light') === 'dark' ? 'dark' : 'light';
  hx.hotel = loadLocal(deviceKey('active-hotel'), null);
}

async function hxHydrate() {
  const token = ++hx.request;
  const path = state.path;
  state.error = null;
  hx.data = null;
  state.loading = hxCan(path) && path !== '/hotel/settings/profile';
  render();
  if (!state.loading) return;

  const query = hxQuery();
  const summary = (tail, params = query) => api(hxPath(tail, params));
  const calendar = hxMonthBounds(hx.calendarMonth || hxToday().slice(0, 7));
  const loaders = {
    dashboard: () => summary('dashboard/summary'),
    revenue: async () => {
      const [overview, prices, forecast] = await Promise.all([
        summary('revenue/overview'), summary('revenue/calendar', { ...calendar, room: hx.room }),
        summary('revenue/forecasts', { room: hx.room, horizon: hx.horizon })
      ]);
      return { ...overview, prices, forecast };
    },
    reservations: async () => {
      const filters = { ...query, status: hx.status, payment: hx.payment, q: hx.q, sort: hx.sort, page: hx.page };
      if (!hx.range.from) { filters.from = hxShift(hxToday(), -7); filters.to = hxShift(hxToday(), 14); }
      const [table, rooms] = await Promise.all([summary('reservations', filters), summary('reservations/calendar', filters)]);
      return { ...table, calendar: rooms.days, filters };
    },
    ai: () => summary('ai/conversations'),
    alerts: () => summary('alerts', { severity: hx.severity }),
    settings: async () => {
      const [settings, audit] = await Promise.all([summary('settings'), hxHas('audit.read') ? summary('settings/audit') : null]);
      return { ...settings, audit: audit?.events || [] };
    },
    team: () => summary('members'),
    permissions: () => summary('permissions')
  };

  try {
    const [payload, counter] = await Promise.all([
      loaders[hxPaths[path][0]](),
      hxHas('alerts.read') ? summary('alerts/unread-count', {}).catch(() => null) : null
    ]);
    if (token !== hx.request || path !== state.path) return;
    hx.data = payload;
    hx.unread = counter?.unread || 0;
    if (path === '/hotel/ai-copilot') hx.conversations = hxIsDemo() ? hx.conversations : payload.conversations;
    state.loading = false;
    render();
  } catch (error) {
    if (token !== hx.request || path !== state.path) return;
    state.loading = false;
    state.error = error;
    render();
  }
}

function hxShell(content) {
  const property = hxProperty();
  const key = hxPaths[state.path][0];
  const hotelChoices = (state.me.hotels || []).map(item => [item.hotelId, item.label]);
  const mainPaths = Object.entries(hxPaths).filter(([path]) => hxCan(path));
  const nav = mainPaths.map(([path, [label, pictogram]]) =>
    '<a href="' + path + '" data-route="' + path + '" ' + (path === state.path ? 'aria-current="page"' : '') + '>' + icon(pictogram) + esc(tr(label)) + '</a>').join('');
  const legacy = property?.hotelId !== 'aspan-city' ? '' : HOTEL_NAV.flatMap(group => group.items)
    .filter(([path]) => !hxManagementPath(path) && canHotelRoute(path)).map(([path, label]) => hxLink(path, label)).join('');
  const mainMenu = '<aside class="hx-sidebar" id="hx-navigation"><a class="hx-logo" href="/hotel/dashboard" data-route="/hotel/dashboard"><span>HX</span>HotelX</a>' +
    (property ? '<label class="hx-property">' + esc(tr('hotel')) + '<select class="hx-input" data-hx-change="hotel">' + hxOptions(hotelChoices.length ? hotelChoices : [[property.hotelId, property.label]], property.hotelId) + '</select></label>' : '') +
    '<nav aria-label="' + esc(tr('menu')) + '">' + nav + '</nav>' +
    (legacy ? '<details class="hx-legacy"><summary>' + esc(tr('tools')) + '</summary>' + legacy + '</details>' : '') +
    '<div class="hx-sidebar-foot">' + esc(property?.role || '') + '<span>KZT · Asia/Almaty</span></div></aside>';
  const chosen = hx.data?.period || hx.range;
  const date = ['dashboard', 'revenue', 'reservations', 'ai'].includes(key) ?
    '<form id="hx-range" class="hx-header-range">' +
    hxField(tr('from'), hxInput('from', chosen.from || hxShift(hxToday(), -30), 'date', 'required')) +
    hxField(tr('to'), hxInput('to', chosen.to || hxShift(hxToday(), -1), 'date', 'required')) +
    '<button class="hx-icon-btn" title="' + esc(tr('apply')) + '" aria-label="' + esc(tr('apply')) + '">' + icon('check') + '</button></form>' : '';
  const search = '<form id="hx-search"><label class="hx-search">' + icon('search') +
    '<input list="hx-routes" name="route" placeholder="' + esc(tr('search')) + '" aria-label="' + esc(tr('search')) + '"></label><datalist id="hx-routes">' +
    mainPaths.map(([, [label]]) => '<option value="' + esc(tr(label)) + '"></option>').join('') + '</datalist></form>';
  const mobileSearch = '<button class="hx-icon-btn hx-mobile-search" data-hx="search-toggle" aria-label="' + esc(tr('search')) + '">' + icon('search') + '</button>';
  const bell = hxHas('alerts.read') ? '<a class="hx-icon-btn hx-notification" href="/hotel/alerts" data-route="/hotel/alerts" aria-label="' + esc(tr('alerts') + ': ' + hx.unread) + '">' +
    icon('bell') + (hx.unread ? '<span>' + hx.unread + '</span>' : '') + '</a>' : '';
  const top = '<header class="hx-top"><div class="hx-top-main"><button class="hx-icon-btn hx-menu" data-hx="menu" aria-controls="hx-navigation" aria-label="' + esc(tr('menu')) + '">' + icon('menu') +
    '</button><strong class="hx-top-property">' + esc(property?.label || 'HotelX') + '</strong><div class="hx-top-actions">' + search + mobileSearch + bell +
    '<select class="hx-input hx-language" data-hx-change="language" aria-label="' + esc(tr('language')) + '">' + hxOptions([['ru', 'RU'], ['kk', 'KZ'], ['en', 'EN']], hx.locale) + '</select>' +
    '<button class="hx-icon-btn" data-hx="theme" aria-label="' + esc(tr('theme')) + '" title="' + esc(tr('theme')) + '">' + (hx.theme === 'dark' ? '☀' : '☾') + '</button>' +
    '<details class="hx-user-menu"><summary class="hx-avatar" aria-label="' + esc(tr('profile')) + '">' + esc(initials(state.me.user?.name)) + '</summary><div>' +
    hxLink('/hotel/settings/profile', 'profile') + (hxIsDemo() ? hxLink('/admin/dashboard', 'HotelX Platform') : '') + '</div></details></div></div>' + date + '</header>';
  return '<div class="hx-app" data-theme="' + hx.theme + '">' + mainMenu + '<div class="hx-workspace">' + top +
    '<main class="hx-main" id="hx-main"><div class="hx-title"><div><h1>' + esc(tr(key)) + '</h1>' +
    (key === 'dashboard' ? '<p>' + esc(tr('overview')) + '</p>' : '') +
    '</div>' + (hxIsDemo() ? '<span class="hx-demo" title="' + esc(tr('demoText')) + '">' + icon('info') + esc(tr('demo')) + '</span>' : '') +
    '</div>' + (hxIsDemo() ? '<p class="hx-demo-note">' + esc(tr('demoText')) + '</p>' : '') + content + '</main></div></div>';
}

const hxMetrics = {
  totalRevenue: ['money', 'card'], roomRevenue: ['money', 'bed'], occupancy: ['percent', 'grid'],
  adr: ['money', 'tag'], revpar: ['money', 'chart'], reservations: ['number', 'booking'],
  cancellation: ['percent', 'close'], forecastRevenue: ['money', 'forecast']
};

function hxMetricValue(key, value) { return hxAmount(value, hxMetrics[key]?.[0] || 'number'); }
function hxDelta(key, now, before) {
  if (now == null || before == null) return '<span class="hx-muted">—</span>';
  const percent = hxMetrics[key][0] === 'percent';
  const change = percent ? now - before : before ? (now - before) / before * 100 : now - before;
  const good = key === 'cancellation' ? change < 0 : change > 0;
  const suffix = percent ? (hx.locale === 'en' ? ' pp' : ' п.п.') : before ? '%' : '';
  return '<span class="hx-delta ' + (change === 0 ? 'is-flat' : good ? 'is-good' : 'is-bad') + '">' +
    esc((change > 0 ? '↗ +' : change < 0 ? '↘ −' : '') + hxAmount(Math.abs(change)) + suffix) + '</span>';
}
function hxMetricTrend(days, key) {
  if (key === 'roomRevenue' || key === 'totalRevenue') return days.map(row => row[key]);
  if (key === 'occupancy') return days.map(row => row.available && row.sold !== null ? row.sold / row.available * 100 : null);
  if (key === 'adr') return days.map(row => row.sold > 0 && row.roomRevenue !== null ? row.roomRevenue / row.sold : null);
  if (key === 'revpar') return days.map(row => row.available > 0 && row.roomRevenue !== null ? row.roomRevenue / row.available : null);
  if (key === 'reservations') return days.map(row => row.bookings);
  if (key === 'cancellation') return days.map(row => row.bookings > 0 ? row.canceled / row.bookings * 100 : null);
  return [];
}
function hxLine(values, max, width, height, padding = 0) {
  return values.map((value, index) => value == null ? '' : (index && values[index - 1] !== null ? 'L' : 'M') +
    (padding + index * (width - padding * 2) / Math.max(1, values.length - 1)).toFixed(1) + ',' +
    (height - padding - value / max * (height - padding * 2)).toFixed(1)).join(' ');
}
function hxSpark(values) {
  const shown = values.filter(value => value !== null);
  return shown.length > 1 ? '<svg class="hx-spark" aria-hidden="true" viewBox="0 0 74 26"><path d="' + hxLine(values, Math.max(...shown) * 1.08 || 1, 74, 26, 1) + '"/></svg>' : '';
}
function hxKpis(data, keys = Object.keys(hxMetrics)) {
  return '<div class="hx-kpis">' + keys.map(key => {
    const [type, pictogram] = hxMetrics[key];
    return '<section class="hx-card hx-kpi"><div class="hx-kpi-head"><span class="hx-kpi-icon">' + icon(pictogram) +
      '</span><h2>' + esc(tr(key)) + '</h2><button class="hx-info" type="button" data-hx="rules" title="' + esc(tr(key) + ' · ' + tr('rules')) +
      '" aria-label="' + esc(tr(key) + ' · ' + tr('rules')) + '">' + icon('info') + '</button></div><div class="hx-kpi-values"><strong title="' +
      esc(data.current[key] == null ? tr('empty') : tr(key)) + '">' + esc(hxAmount(data.current[key], type)) + '</strong>' +
      hxSpark(key === 'forecastRevenue' ? (data.forecast?.entries || []).map(row => row.roomRevenue) : hxMetricTrend(data.days, key)) + '</div><div class="hx-kpi-meta">' + hxDelta(key, data.current[key], data.previous[key]) +
      '<span>' + esc(tr('previous')) + '</span></div><small>' + esc(tr('freshness')) + ' · ' + esc(hxDate(data.freshAt)) + '</small></section>';
  }).join('') + '</div>';
}
function hxAggregate(rows, field) {
  const groups = new Map();
  rows.forEach((row, index) => {
    const key = hx.grain === 'month' ? row.date.slice(0, 7) : hx.grain === 'week' ? Math.floor(index / 7) : index;
    const group = groups.get(key) || { date: row.date, values: [] };
    group.values.push(row[field]);
    groups.set(key, group);
  });
  return [...groups.values()].map(group => ({ date: group.date,
    value: group.values.every(value => value !== null) ? group.values.reduce((a, b) => a + b, 0) : null }));
}
function hxRevenueChart(data) {
  const hasTotal = data.days.some(row => row.totalRevenue !== null) && !hx.room && !hx.channel;
  const field = hasTotal && hx.chartMetric === 'totalRevenue' ? 'totalRevenue' : 'roomRevenue';
  const actual = hxAggregate(data.days, field);
  const prior = hxAggregate(data.prior, field);
  const forecast = data.forecast?.entries?.filter(row => row.roomRevenue !== null) || [];
  const future = field === 'roomRevenue' && !hx.channel && data.period.to === hxShift(data.today, -1) && forecast.length ? hxAggregate(forecast, 'roomRevenue') : [];
  const available = [...actual, ...prior, ...future].map(row => row.value).filter(value => value != null);
  const grain = ['day', 'week', 'month'].map(key => hxButton('grain', tr(key), 'data-value="' + key + '" aria-pressed="' + (key === hx.grain) + '"')).join('');
  const title = tr(field);
  const swap = hasTotal ? hxButton('chart-metric', tr(field === 'roomRevenue' ? 'totalRevenue' : 'roomRevenue'), 'data-value="' + (field === 'roomRevenue' ? 'totalRevenue' : 'roomRevenue') + '"') : '';
  if (!available.length) return hxCard(title, hxEmpty(), '<div class="hx-segments">' + swap + grain + '</div>');
  const width = 800;
  const height = 200;
  const count = actual.length + future.length;
  const pad = rows => Array.from({ length: count }, (_, index) => rows[index]?.value ?? null);
  const actualLine = pad(actual);
  const priorLine = pad(prior);
  const forecastLine = pad([...actual.map(() => ({ value: null })), ...future]);
  const raw = Math.max(1, ...available);
  const unit = 10 ** Math.floor(Math.log10(raw));
  const max = Math.ceil(raw / unit * 1.02) * unit;
  const labels = [max, max * .75, max * .5, max * .25, 0].map(value => '<span>' + esc(new Intl.NumberFormat(hxLocales(), { notation: 'compact' }).format(value)) + '</span>').join('');
  const ticks = [...actual, ...future].filter((_, index) => index === count - 1 || index % Math.max(1, Math.ceil(count / 5)) === 0);
  const key = (name, mode) => '<span><i class="' + mode + '"></i>' + esc(tr(name)) + '</span>';
  const content = '<div class="hx-chart"><div class="hx-y">' + labels + '</div><div class="hx-plot">' +
    '<svg viewBox="0 0 ' + width + ' ' + height + '" preserveAspectRatio="none" role="img" aria-label="' + esc(title) + '">' +
    [2, 51, 100, 149, 198].map(y => '<line x1="0" x2="' + width + '" y1="' + y + '" y2="' + y + '"/>').join('') +
    '<path class="hx-plot-prior" d="' + hxLine(priorLine, max, width, height, 2) + '"/>' +
    '<path class="hx-plot-actual" d="' + hxLine(actualLine, max, width, height, 2) + '"/>' +
    '<path class="hx-plot-forecast" d="' + hxLine(forecastLine, max, width, height, 2) + '"/>' +
    actual.filter(row => row.value !== null).map(row => {
      const i = actual.indexOf(row);
      return '<circle cx="' + (2 + i * (width - 4) / Math.max(1, count - 1)).toFixed(1) + '" cy="' + (height - 2 - row.value / max * (height - 4)).toFixed(1) +
        '" r="3"><title>' + esc(hxDate(row.date) + ' · ' + hxAmount(row.value, 'money')) + '</title></circle>';
    }).join('') +
    '</svg><div class="hx-ticks">' + ticks.map(row => '<span>' + esc(hxDate(row.date)) + '</span>').join('') + '</div></div></div>' +
    '<div class="hx-legend">' + key('actual', 'actual') + key('previous', 'prior') + (future.length ? key('forecast', 'future') : '') + '</div>';
  return hxCard(title, content, '<div class="hx-segments">' + swap + grain + '</div>');
}
function hxFilterBar(data, kind) {
  const room = hxSelect('room', [['', tr('all')], ...(data.rooms || []).map(row => [row.id, row.name])], hx.room);
  const channel = hxSelect('channel', [['', tr('all')], ...(data.channels || []).map(source => [source, source])], hx.channel);
  return '<form class="hx-filters" id="hx-filters">' + hxField(tr('room'), room) + hxField(tr('channel'), channel) +
    (kind === 'reservations' ? hxField(tr('status'), hxSelect('status', [['', tr('all')], ...Object.keys(hxReservationStatus).map(code => [code, hxStatus(code)])], hx.status)) +
      hxField(tr('payment'), hxSelect('payment', [['', tr('all')], ...Object.keys(hxPaymentStatus).map(code => [code, hxStatus(code)])], hx.payment)) +
      hxField(tr('sort'), hxSelect('sort', [['check_in', tr('checkIn')], ['check_out', tr('checkOut')], ['created_at', tr('created')], ['status', tr('status')], ['id', tr('bookingId')]], hx.sort)) +
      hxField(tr('search'), hxInput('q', hx.q, 'search', 'maxlength="100" placeholder="' + esc(tr('reservationSearch')) + '"')) : '') +
    '<button class="hx-btn hx-primary">' + esc(tr('apply')) + '</button></form>';
}

const hxAlertTitles = {
  DATA_STALE: ['Нет свежих операционных данных', 'Жаңа операциялық дерек жоқ', 'Operational data is missing or stale'],
  OCCUPANCY_DROP: ['Загрузка снизилась', 'Толымдылық төмендеді', 'Occupancy decreased'],
  CANCELLATIONS: ['Увеличилась доля отмен', 'Бас тарту үлесі өсті', 'Cancellations increased'],
  REVENUE_LOW: ['Выручка ниже цели', 'Түсім мақсаттан төмен', 'Revenue below target'],
  HIGH_DEMAND: ['Ожидается высокий спрос', 'Жоғары сұраныс күтіледі', 'High demand expected'],
  PRICING_ANOMALY: ['Тариф вышел за границы', 'Баға шектен шықты', 'Rate outside configured boundaries'],
  IMPORT_ERRORS: ['В импорте найдены ошибки', 'Импортта қате табылды', 'Import validation errors']
};
function hxAlertTitle(row) { return hxAlertTitles[row.type]?.[['ru', 'kk', 'en'].indexOf(hx.locale)] || row.type; }
function hxAlertEvidence(row) {
  if (row.value === null || row.value === undefined) return ['Проверьте дату последнего импорта и наличие данных за выбранный период.', 'Соңғы импорт күнін және кезең деректерін тексеріңіз.', 'Check the last import date and reporting coverage.'][['ru', 'kk', 'en'].indexOf(hx.locale)];
  const kind = ['REVENUE_LOW', 'PRICING_ANOMALY'].includes(row.type) ? 'money' : row.type === 'IMPORT_ERRORS' ? 'number' : 'percent';
  return hxAmount(row.value, kind) + (row.reference_value == null ? '' : ' / ' + hxAmount(row.reference_value, kind));
}
function hxMetricRows(rows) {
  return '<dl class="hx-metric-rows">' + rows.map(([key, value]) =>
    '<div><dt>' + esc(tr(key)) + '</dt><dd>' + esc(hxAmount(value)) + '</dd></div>').join('') + '</dl>';
}
function hxTable(headers, rows) {
  return rows.length ? '<div class="hx-table-scroll" tabindex="0"><table class="hx-table"><thead><tr>' + headers.map(header => '<th scope="col">' + esc(tr(header)) + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map(row => '<tr>' + row.map(cell => '<td>' + cell + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>' : hxEmpty(tr('noResults'));
}
function hxDashboard(data) {
  const current = data.now;
  const occupancy = current.available > 0 && current.occupied !== null && current.occupied <= current.available ? current.occupied / current.available * 100 : null;
  const today = hxCard(tr('today'), '<div class="hx-occupancy"><strong>' + esc(hxAmount(occupancy, 'percent')) + '</strong><span>' + esc(tr('occupancy')) + '</span>' +
    hxSpark(hxMetricTrend(data.days, 'occupancy')) + '</div>' +
    hxMetricRows([['occupied', current.available === null ? null : current.occupied], ['free', current.available === null || current.occupied === null ? null : Math.max(0, current.available - current.occupied)],
      ['unavailable', current.outOfService], ['arrivals', data.freshAt ? current.arrivals : null], ['departures', data.freshAt ? current.departures : null]]));
  const channels = hxCard(tr('channels'), hxTable(['channel', 'reservations', 'roomRevenue'], data.sources.map(row =>
    [esc(row.source), esc(hxAmount(row.reservations)), esc(hxAmount(row.roomRevenue, 'money'))])));
  const insights = hxCard(tr('insight'), data.insights.length ? '<div class="hx-insights">' + data.insights.map(row =>
    '<article><span class="hx-kpi-icon">' + icon(row.related === 'revenue' ? 'forecast' : 'info') + '</span><div><strong>' + esc(hxAlertTitle(row)) +
    '</strong><p>' + esc(hxAlertEvidence(row)) + '</p></div>' + (hxCan('/hotel/' + row.related) ? hxLink('/hotel/' + row.related, row.related, 'hx-link') : '') + '</article>').join('') +
    '</div>' : hxEmpty(tr('insightEmpty')));
  return hxFilterBar(data, 'dashboard') + hxKpis(data) + '<div class="hx-chart-grid">' + hxRevenueChart(data) + today + '</div><div class="hx-split">' + channels + insights + '</div>';
}

function hxRevenue(data) {
  const prices = data.prices;
  const currentMonth = hx.calendarMonth || data.today.slice(0, 7);
  const days = new Map(prices.calendar.map(row => [row.date, row]));
  const bounds = hxMonthBounds(currentMonth);
  const total = Number(bounds.to.slice(-2));
  const firstDay = (new Date(bounds.from).getUTCDay() + 6) % 7;
  const weekdays = Array.from({ length: 7 }, (_, index) => new Intl.DateTimeFormat(hxLocales(), { weekday: 'short', timeZone: 'UTC' })
    .format(new Date(Date.UTC(2026, 10, 2 + index))));
  const cells = Array(firstDay).fill('<div class="hx-cal-blank"></div>');
  for (let index = 1; index <= total; index++) {
    const date = currentMonth + '-' + String(index).padStart(2, '0');
    const raw = days.get(date);
    const simulated = raw && hx.simulatedPrices[hxProperty().hotelId + ':' + raw.id];
    const row = simulated ? { ...raw, current: simulated.rate ?? raw.current, suggested: null, status: simulated.status } : raw;
    const enabled = row && date >= data.today && hxHas('revenue.recommendations.review');
    const item = '<span class="hx-cal-day">' + index + '</span>' +
      (row ? '<strong>' + esc(hxAmount(row.current, 'money')) + '</strong><span class="hx-cal-sub">' + esc(hxAmount(row.occupancy, 'percent') + ' · ' + row.inventory) + '</span>' +
      (row.suggested !== null ? '<span class="hx-cal-recommend">' + esc(hxAmount(row.suggested, 'money')) + '</span>' :
        row.status !== 'OPEN' ? '<span class="hx-cal-recommend">' + esc(hxStatus(row.status)) + '</span>' : '') : '');
    cells.push(enabled
      ? '<button type="button" class="hx-cal-cell" data-hx="rate" data-date="' + date + '" aria-label="' + esc(hxDate(date) + ' · ' + hxAmount(row.current, 'money')) + '">' + item + '</button>'
      : '<div class="hx-cal-cell">' + item + '</div>');
  }
  const calendar = hxCard(tr('calendar'), '<div class="hx-calendar-scroll" tabindex="0"><div class="hx-calendar">' +
    weekdays.map(label => '<div class="hx-cal-weekday">' + esc(label) + '</div>').join('') + cells.join('') + '</div></div>',
    '<form id="hx-month"><input class="hx-input" type="month" name="month" aria-label="' + esc(tr('month')) + '" value="' + esc(currentMonth) + '">' +
    '<button class="hx-btn">' + esc(tr('apply')) + '</button></form>');
  const forecast = data.forecast.entries;
  const forecastRows = forecast.filter(row => row.occupancy !== null).map(row =>
    [esc(hxDate(row.date)), esc(hxAmount(row.occupancy, 'percent')), esc(hxAmount(row.roomRevenue, 'money')), esc(hxAmount(row.historicalOccupancy, 'percent')),
      esc(hxAmount(row.low, 'percent') + ' – ' + hxAmount(row.high, 'percent')), esc(row.samples)]);
  const history = prices.decisions.map(row => [esc(hxDate(row.date)), esc(row.room_type), esc(hxStatus(row.decision)), esc(hxAmount(row.rate, 'money')), esc(row.reason || '—')]);
  return hxFilterBar(data, 'revenue') + hxKpis(data, ['roomRevenue', 'adr', 'revpar', 'occupancy']) + hxRevenueChart(data) + calendar +
    '<div class="hx-split">' + hxCard(tr('forecast'), '<p class="hx-muted">' + esc(tr('freshness') + ' · ' + hxDate(data.forecast.generatedAt)) + '</p>' +
      hxTable(['day', 'occupancy', 'roomRevenue', 'previous', 'range', 'sample'], forecastRows),
    '<div class="hx-segments">' + [7, 30].map(days => hxButton('horizon', String(days) + (hx.locale === 'en' ? ' days' : hx.locale === 'kk' ? ' күн' : ' дн.'),
      'data-value="' + days + '" aria-pressed="' + (hx.horizon === days) + '"')).join('') + '</div>') +
    hxCard(tr('room'), hxTable(['room', 'roomRevenue', 'adr', 'revpar'], data.categories.map(row =>
      [esc(row.name), esc(hxAmount(row.roomRevenue, 'money')), esc(hxAmount(row.adr, 'money')), esc(hxAmount(row.revpar, 'money'))]))) + '</div>' +
    hxCard(tr('history'), hxTable(['day', 'room', 'status', 'amount', 'reason'], history));
}

const hxReservationStatus = {
  PENDING: ['Ожидает', 'Күтілуде', 'Pending'], CONFIRMED: ['Подтверждено', 'Расталды', 'Confirmed'],
  CHECKED_IN: ['Заехал', 'Келді', 'Checked in'], CHECKED_OUT: ['Выехал', 'Кетті', 'Checked out'],
  CANCELED: ['Отменено', 'Бас тартылды', 'Canceled'], NO_SHOW: ['Не заехал', 'Келмеді', 'No-show']
};
const hxPaymentStatus = {
  UNKNOWN: ['Неизвестно', 'Белгісіз', 'Unknown'], UNPAID: ['Не оплачено', 'Төленбеді', 'Unpaid'],
  PARTIAL: ['Частично', 'Ішінара', 'Partial'], PAID: ['Оплачено', 'Төленді', 'Paid'], REFUNDED: ['Возврат', 'Қайтарылды', 'Refunded']
};
const hxOtherStatus = {
  ACCEPT: ['Принято', 'Қабылданды', 'Accepted'], REJECT: ['Отклонено', 'Қабылданбады', 'Rejected'],
  OVERRIDE: ['Своя цена', 'Өз бағасы', 'Overridden'], UNREAD: ['Новое', 'Жаңа', 'Unread'],
  READ: ['Прочитано', 'Оқылды', 'Read'], ACKNOWLEDGED: ['Получено', 'Алынды', 'Acknowledged'],
  RESOLVED: ['Решено', 'Шешілді', 'Resolved'], DISMISSED: ['Скрыто', 'Жасырылды', 'Dismissed'],
  CRITICAL: ['Критично', 'Маңызды', 'Critical'], WARNING: ['Внимание', 'Назар аударыңыз', 'Warning'],
  INFO: ['Информация', 'Ақпарат', 'Informational']
};
function hxStatus(code) {
  return (hxReservationStatus[code] || hxPaymentStatus[code] || hxOtherStatus[code])?.[['ru','kk','en'].indexOf(hx.locale)] || code;
}
function hxReservations(data) {
  const actions = '<div class="hx-segments">' + ['list', 'calendar'].map(key => hxButton('reservation-view', tr(key),
    'data-value="' + key + '" aria-pressed="' + (hx.reservationView === key) + '"')).join('') + '</div>' +
    (hxHas('reports.export') ? '<a class="hx-btn" download href="' + esc(hxPath('reservations/export', data.filters)) + '" data-hx="export">' + esc(tr('download')) + '</a>' : '');
  if (hx.reservationView === 'calendar') {
    return hxFilterBar(data, 'reservations') + hxCard(tr('calendar'),
      hxTable(['day', 'available', 'booked', 'arrivals', 'departures', 'unavailable'], data.calendar.map(row =>
        [esc(hxDate(row.date)), ...['free', 'reserved', 'arrivals', 'departures', 'outOfService'].map(key => esc(hxAmount(row[key])))])), actions);
  }
  const col = ['bookingId', ...(hxHas('reservations.guests.read') ? ['guest'] : []), 'room', 'checkIn', 'checkOut', 'status', 'channel',
    ...(hxHas('revenue.read') ? ['amount'] : []), 'payment', 'created'];
  const roomNames = new Map(data.rooms.map(row => [row.id, row.name]));
  const rows = data.reservations.map(row => [
    hxButton('reservation', row.id, 'data-id="' + esc(row.id) + '"', 'hx-btn-link'),
    ...(hxHas('reservations.guests.read') ? [esc(row.guest_name || '—')] : []),
    esc((roomNames.get(row.room_type) || row.room_type) + (row.room_number ? ' · ' + row.room_number : '')), esc(hxDate(row.check_in)), esc(hxDate(row.check_out)),
    '<span class="hx-badge" data-status="' + esc(row.status) + '">' + esc(hxStatus(row.status)) + '</span>',
    esc(row.source), ...(hxHas('revenue.read') ? [esc(hxAmount(row.amount, 'money'))] : []), esc(hxStatus(row.payment_status)), esc(hxDate(row.created_at))
  ]);
  const pagination = '<div class="hx-pager"><span>' + esc(hxAmount(data.total) + ' · ' + tr('reservations')) + '</span>' +
    hxButton('page', tr('less'), 'data-value="' + (data.page - 1) + '"' + (data.page <= 1 ? ' disabled' : '')) +
    hxButton('page', tr('more'), 'data-value="' + (data.page + 1) + '"' + (data.page * data.size >= data.total ? ' disabled' : '')) + '</div>';
  return hxFilterBar(data, 'reservations') + hxCard(tr('reservations'), hxTable(col, rows) + pagination, actions);
}

function hxChat() {
  const prompts = {
    ru: ['Почему снизилась загрузка?', 'Какова выручка за период?', 'Какие категории приносят больше выручки?', 'На какие даты проверить цены?', 'Что сегодня по бронированиям?', 'Сравни выручку с предыдущим периодом'],
    kk: ['Толымдылық неге төмендеді?', 'Кезеңдегі түсім қандай?', 'Қай санат көбірек түсім әкеледі?', 'Қай күннің бағасын тексеру керек?', 'Бүгінгі брондаулар қандай?', 'Алдыңғы кезеңнің түсімімен салыстыр'],
    en: ['Why did occupancy decrease?', 'What was our revenue?', 'Which categories generate the most revenue?', 'Which dates need pricing attention?', 'Summarize today’s reservations', 'Compare revenue with the previous period']
  }[hx.locale];
  const messages = hx.chat.map(entry => '<article class="hx-chat-exchange"><p class="hx-question">' + esc(entry.question) + '</p>' +
    (entry.response ? '<div class="hx-chat-answer">' +
      (entry.response.direct ? '<p>' + esc(entry.response.direct) + '</p>' : hxTable(['dashboard', 'actual', 'previous'], entry.response.metrics.map(metric =>
        [esc((metric.label ? metric.label + ' · ' : '') + tr(metric.key)), esc(hxMetricValue(metric.key, metric.value)), esc(hxMetricValue(metric.key, metric.previous))]))) +
      (entry.response.explanation ? '<p>' + esc(entry.response.explanation) + '</p>' : '') +
      (entry.response.source ? hxLink(entry.response.source, hxPaths[entry.response.source]?.[0] || 'dashboard', 'hx-link') : '') +
      '<small>' + esc(hxDate(entry.response.from) + ' – ' + hxDate(entry.response.to) + ' · ' + tr('freshness') + ' ' +
        hxDate(entry.response.freshAt) + (entry.response.demo ? ' · ' + tr('demo') : '')) + '</small></div>' : '</article>') +
    (entry.response ? '</article>' : '')).join('');
  const conversations = (hxIsDemo() ? [] : hx.conversations || []).map(row =>
    hxButton('conversation', row.question, 'data-id="' + esc(row.id) + '" aria-pressed="' + (row.id === hx.thread) + '"')).join('');
  return '<div class="hx-chat-grid">' + hxCard(tr('history'), hxButton('new-chat', tr('newChat'), '', 'hx-primary') +
    '<div class="hx-conversations">' + conversations + '</div>') +
    hxCard('HotelX AI Copilot', '<p class="hx-muted">' + esc(tr('copilotBody')) + '</p>' +
      '<div class="hx-chat-log" aria-live="polite">' + messages + (hx.chatBusy ? '<p role="status">' + esc(tr('loading')) + '</p>' : '') +
      (hx.chatError ? '<div role="alert">' + esc(hx.chatError) + ' ' + hxButton('retry-chat', tr('retry')) + '</div>' : '') + '</div>' +
      (hx.chat.length ? '' : '<div class="hx-prompts">' + prompts.map(question => hxButton('prompt', question, 'data-question="' + esc(question) + '"')).join('') + '</div>') +
      '<form id="hx-chat" class="hx-chat-form">' + hxField(tr('ask'), hxInput('question', '', 'text', 'required maxlength="700"')) +
      hxField(tr('dashboard'), hxSelect('context', ['auto','revenue','occupancy','reservations','room','currentRate'].map((key, index) =>
        [['auto','revenue','occupancy','reservations','categories','pricing'][index], tr(key)]), hx.aiContext)) +
      '<button class="hx-btn hx-primary"' + (hx.chatBusy ? ' disabled' : '') + '>' + esc(tr('send')) + '</button></form>') + '</div>';
}

function hxAlerts(data) {
  const actions = '<label class="hx-field"><span>' + esc(tr('severity')) + '</span><select class="hx-input" data-hx-change="severity">' +
    hxOptions([['', tr('all')], ...['CRITICAL','WARNING','INFO'].map(code => [code, hxStatus(code)])], hx.severity) + '</select></label>' +
    (hxHas('alerts.manage') && !hxIsDemo() ? hxButton('evaluate', tr('evaluate'), '', 'hx-primary') : '');
  const alerts = data.alerts.map(row => ({ ...row, status: hx.simulatedAlerts[hxProperty().hotelId + ':' + row.id] || row.status }));
  return hxCard(tr('alerts'), alerts.length ? '<div class="hx-alert-list">' + alerts.map(row => {
    const flags = row.status === 'UNREAD' ? [['READ','read'],['ACKNOWLEDGED','acknowledge'],['RESOLVED','resolve'],['DISMISSED','dismiss']]
      : row.status === 'READ' ? [['ACKNOWLEDGED','acknowledge'],['RESOLVED','resolve'],['DISMISSED','dismiss']]
      : row.status === 'ACKNOWLEDGED' ? [['RESOLVED','resolve'],['DISMISSED','dismiss']] : [];
    return '<article><span class="hx-kpi-icon">' + icon('bell') + '</span><div><div class="hx-alert-badges"><span class="hx-badge" data-status="' + esc(row.severity) + '">' +
      esc(hxStatus(row.severity)) + '</span><span class="hx-muted">' + esc(hxStatus(row.status)) + ' · ' + esc(hxDate(row.created_at)) + '</span></div>' +
      '<h3>' + esc(hxAlertTitle(row)) + '</h3><p>' + esc(hxAlertEvidence(row)) + '</p>' + hxLink('/hotel/' + row.related, row.related, 'hx-link') + '</div>' +
      '<div class="hx-alert-actions">' + (hxHas('alerts.manage') ? flags.map(([status, label]) => hxButton('alert', tr(label),
        'data-id="' + esc(row.id) + '" data-value="' + status + '"')).join('') : '') + '</div></article>';
  }).join('') + '</div>' : hxEmpty(tr('noResults')), actions);
}
function hxSettings(data) {
  const links = [['team','staff.manage'],['permissions','roles.manage'],['profile',null]].filter(([, access]) => hxHas(access))
    .map(([name]) => hxLink('/hotel/settings/' + name, name, 'hx-btn')).join('');
  const genericSubmit = '<button class="hx-btn hx-primary">' + esc(tr('apply')) + '</button>';
  const localized = (ru, kk, en) => [ru, kk, en][['ru','kk','en'].indexOf(hx.locale)];
  const numeric = (name, label, value, min = 0, max = '', extra = 'required') => hxField(label, hxInput(name, value, 'number',
    'min="' + min + '" ' + (max ? 'max="' + max + '" ' : '') + extra));
  const limits = [
    ['revenue_target', localized('Дневная цель по выручке, KZT','Күндік түсім мақсаты, KZT','Daily revenue target, KZT'), 0, ''],
    ['stale_days', localized('Возраст данных, дней','Дерек жасы, күн','Data age, days'), 1, 90],
    ['occupancy_drop', localized('Падение загрузки, п.п.','Толымдылық төмендеуі, п.т.','Occupancy drop, pp'), 1, 100],
    ['cancellation_increase', localized('Рост отмен, п.п.','Бас тарту өсімі, п.т.','Cancellation increase, pp'), 1, 100],
    ['high_demand', localized('Высокая загрузка, %','Жоғары толымдылық, %','High occupancy, %'), 1, 100]
  ];
  const config = '<form class="hx-filters" id="hx-settings">' + limits.map(([key, label, min, max]) =>
    numeric(key, label, data.settings[key], min, max, key === 'revenue_target' ? '' : 'required')).join('') + genericSubmit + '</form>';
  const inventory = '<form id="hx-inventory" class="hx-filters">' + hxField('ID', hxInput('room', '', 'text', 'required pattern="[a-z0-9][a-z0-9-]{0,31}"')) +
    hxField(tr('room'), hxInput('name', '', 'text', 'required maxlength="100"')) + hxField(tr('from'), hxInput('effectiveDate', hxToday(), 'date', 'required')) +
    numeric('capacity', tr('available'), '', 1, 5000) + numeric('unavailable', tr('unavailable'), 0, 0, 5000) + numeric('base', tr('currentRate'), '', 1) +
    numeric('minimum', tr('low'), '', 1) + numeric('maximum', tr('high'), '', 1) + genericSubmit + '</form>';
  const revenue = '<form id="hx-total" class="hx-filters">' + hxField(tr('day'), hxInput('date', hxShift(hxToday(), -1), 'date', 'required')) +
    numeric('amount', tr('amount'), '', 0) + genericSubmit + '</form>';
  const importFields = '<form id="hx-import" class="hx-filters">' + hxField(tr('import'), hxInput('file', '', 'file', 'accept=".csv,text/csv" ' + (hx.importFile ? '' : 'required'))) +
    '<button class="hx-btn hx-primary">' + esc(tr('inspect')) + '</button></form>';
  const preview = hx.importPreview;
  const fieldNames = ['id','room_type','room_number','guest_name','check_in','check_out','status','source','amount','tax','refund','currency','payment_status','created_at'];
  const mapping = preview?.headers && '<details ' + (preview.missing ? 'open' : '') + '><summary>' +
    esc(localized('Сопоставление столбцов','Бағандарды сәйкестендіру','Map columns')) + '</summary><form class="hx-filters" id="hx-mapping">' +
    fieldNames.map(name => hxField(name, hxSelect(name, [['', '—'], ...preview.headers.map(header => [header, header])], preview.headers.includes(name) ? name : ''))).join('') +
    '<button class="hx-btn hx-primary">' + esc(tr('inspect')) + '</button></form></details>';
  const confirm = preview?.id && '<p class="hx-muted">' + esc(tr('validated') + ': ' + preview.count + ' · ' + tr('duplicates') + ': ' + preview.duplicates.length +
    ' · ' + tr('error') + ': ' + preview.errors.length) + '</p>' +
    hxTable(['bookingId','room','checkIn','checkOut','status'], preview.examples.map(row => row.map(esc))) +
    (preview.errors.length ? '<p class="hx-muted">' + esc(tr('rows') + ': ' + preview.errors.slice(0, 30).map(row => row.row).join(', ')) + '</p>' : '') +
    (preview.count ? '<form id="hx-import-confirm" class="hx-filters"><label class="hx-field"><span>' +
      esc(localized('Файл полностью покрывает выбранные ночи','Файл таңдалған түндерді толық қамтиды','File covers every night in this period')) +
      '</span><input type="checkbox" name="coverage"></label>' + hxField(tr('from'), hxInput('coverageFrom', '', 'date')) +
      hxField(tr('to'), hxInput('coverageTo', '', 'date')) + '<button class="hx-btn hx-primary">' + esc(tr('confirm')) + '</button></form>' : '');
  return '<div class="hx-setting-links">' + links + '</div>' + hxCard(tr('settingsInfo'), '<p>' + esc(data.hotel + ' · ' + data.currency + ' · ' + data.timezone) + '</p>') +
    hxCard(tr('stock'), hxTable(['room','available','unavailable','currentRate','low','high'], data.rooms.map(row =>
      [esc(row.name + ' · ' + row.room_type), esc(row.capacity), esc(row.out_of_service), ...['base_rate','min_rate','max_rate'].map(key => esc(hxAmount(row[key], 'money')))])) +
      (hxIsDemo() ? '' : inventory)) + (hxIsDemo() ? '' : hxCard(tr('totalRevenue'), revenue)) +
    hxCard(tr('thresholds'), hxIsDemo() ? hxMetricRows(limits.map(([key, label]) => [label, data.settings[key]])) : config) +
    hxCard(tr('import'), hxIsDemo() ? hxEmpty(tr('demoText')) : importFields + (mapping || '') + (confirm || '')) +
    (data.audit.length ? hxCard(tr('history'), hxTable(['status','bookingId','created'], data.audit.map(row => [esc(row.action),esc(row.resource_id || '—'),esc(hxDate(row.created_at))]))) : '');
}
function hxTeam(data) {
  const editable = !hxIsDemo() && hxHas('staff.manage');
  const form = !hxIsDemo() && hxHas('staff.invite') ?
    '<form id="hx-invite" class="hx-filters">' + hxField('Email', hxInput('email', '', 'email', 'required')) +
      hxField(tr('permissions'), hxSelect('role', [['GENERAL_MANAGER','General Manager'],['VIEWER','Viewer']], 'GENERAL_MANAGER')) +
      '<button class="hx-btn hx-primary">' + esc(tr('confirm')) + '</button></form>' : '';
  return hxCard(tr('team'), form + hxTable(['profile','permissions','status'], data.members.map(row =>
    [esc(row.name + (row.email ? ' · ' + row.email : '')), esc(row.role), editable && !['OWNER','HOTEL_OWNER'].includes(row.role) ?
      hxButton('member', row.status, 'data-id="' + esc(row.id) + '"', 'hx-btn-link') : esc(row.status)]))) +
    (data.invitations.length ? hxCard(tr('history'), hxTable(['profile','permissions','created'], data.invitations.map(row =>
      [esc(row.email), esc(row.role), esc(hxDate(row.created_at))]))) : '');
}
function hxPermissions(data) {
  const roles = Object.keys(data.roles);
  return hxCard(tr('permissions'), hxTable(['permissions', ...roles], data.permissions.map(permission =>
    [esc(permission), ...roles.map(role => data.roles[role].includes(permission) ? '✓' : '—')])));
}
function hxRender() {
  document.documentElement.lang = hx.locale;
  const page = state.path;
  let content;
  if (!hxCan(page)) content = hxCard(tr('permissions'), hxEmpty(tr('access')));
  else if (state.error) content = hxCard(tr('error'), '<p role="alert">' + esc(state.error.message) + '</p>' + hxButton('retry', tr('retry')));
  else if (state.loading) content = '<div class="hx-card hx-loading" role="status"><span></span>' + esc(tr('loading')) + '</div>';
  else if (page === '/hotel/settings/profile') {
    content = hxCard(tr('profile'), '<div class="hx-profile"><span class="hx-avatar">' + esc(initials(state.me.user.name)) +
      '</span><div><strong>' + esc(state.me.user.name) + '</strong><p>' + esc(state.me.user.email) + '</p></div></div>');
  } else {
    const views = { dashboard: hxDashboard, revenue: hxRevenue, reservations: hxReservations,
      ai: hxChat, alerts: hxAlerts, settings: hxSettings, team: hxTeam, permissions: hxPermissions };
    content = hx.data ? views[hxPaths[page][0]](hx.data) : hxEmpty();
  }
  $('#app').innerHTML = hxShell(content);
}

function hxModal(title, body) {
  showModal('<div class="modal-head"><h2>' + esc(title) + '</h2><button class="btn btn-icon btn-ghost" data-action="close-modal" aria-label="' +
    esc(tr('close')) + '">' + icon('close') + '</button></div>' + body);
}
function hxFormButton(label) { return '<button class="hx-btn hx-primary">' + esc(tr(label)) + '</button>'; }
function hxModalFields(rows) {
  return '<dl class="hx-detail">' + rows.map(([label, value]) => '<div><dt>' + esc(tr(label)) + '</dt><dd>' + esc(value ?? '—') + '</dd></div>').join('') + '</dl>';
}
function hxModalRate(date) {
  const rate = hx.data?.prices.calendar.find(row => row.date === date);
  if (!rate || hx.simulatedPrices[hxProperty().hotelId + ':' + rate.id]) return;
  const delta = rate.suggested === null ? null : rate.suggested - rate.current;
  const allowPrices = hxHas('revenue.prices.update') && rate.status === 'OPEN';
  const note = ({
    ru: 'Исторический базовый уровень по дням недели. При прогнозе загрузки от 82% правило предлагает +8%, при 55% и ниже — −6%. Рекомендация ограничена настройками категории.',
    kk: 'Апта күні бойынша тарихи есеп. Болжам 82% немесе жоғары болса +8%, 55% немесе төмен болса −6%. Ұсыныс санат шектерін сақтайды.',
    en: 'Historical baseline by weekday. At a forecast of 82% or higher the rule suggests +8%; at 55% or lower it suggests −6%. The category bounds constrain the result.'
  })[hx.locale];
  const decisions = rate.status === 'OPEN' ?
    '<form id="hx-rate-review" data-id="' + esc(rate.id) + '" data-expected="' + esc(rate.suggested ?? '') + '" class="hx-filters">' +
    hxField(tr('reason'), hxInput('reason', '', 'text', 'maxlength="500"')) +
    (allowPrices ? hxField(tr('override'), hxInput('price', '', 'number', 'min="' + rate.min + '" max="' + rate.max + '"')) : '') +
    '<div class="hx-setting-links">' + (rate.suggested !== null ?
      (allowPrices ? '<button class="hx-btn hx-primary" name="decision" value="ACCEPT">' + esc(tr('accept')) + '</button>' : '') +
      '<button class="hx-btn" name="decision" value="REJECT">' + esc(tr('reject')) + '</button>' : '') +
    (allowPrices ? '<button class="hx-btn" name="decision" value="OVERRIDE">' + esc(tr('override')) + '</button>' : '') + '</div></form>' : '';
  hxModal(tr('suggestedRate') + ' · ' + hxDate(rate.date), '<div class="hx-modal-inner">' + hxModalFields([
    ['currentRate', hxAmount(rate.current, 'money')],['suggestedRate', hxAmount(rate.suggested, 'money')],
    ['revenue', delta == null ? '—' : hxAmount(delta, 'money') + ' (' + hxAmount(delta / rate.current * 100, 'percent') + ')'],
    ['occupancy', hxAmount(rate.occupancy, 'percent')],['available', hxAmount(rate.inventory)],['pickup', hxAmount(rate.pickup)],
    ['sample', hxAmount(rate.samples)],['range', hxAmount(rate.min, 'money') + ' – ' + hxAmount(rate.max, 'money')],
    ['freshness', hxDate(hx.data.prices.calculatedAt)], ['status', hxStatus(rate.status)]
  ]) + '<p>' + esc(note) + '</p><p class="hx-muted">' + esc(tr('cautionRate')) + '</p>' + decisions + '</div>');
}

async function hxOpenReservation(id) {
  const property = hxProperty()?.hotelId;
  const result = await api(hxPath('reservations/' + encodeURIComponent(id)));
  if (hxProperty()?.hotelId !== property || state.path !== '/hotel/reservations') return;
  const row = result.reservation;
  const detail = hxModalFields([
    ['bookingId', row.id], ['guest', row.guest_name], ['room', row.room_type + (row.room_number ? ' · ' + row.room_number : '')],
    ['checkIn', hxDate(row.check_in, true)], ['checkOut', hxDate(row.check_out, true)], ['status', hxStatus(row.status)],
    ['channel', row.source], ['amount', hxAmount(row.amount, 'money')], ['payment', hxStatus(row.payment_status)],
    ['created', hxDate(row.created_at, true)]
  ]);
  const transitions = result.transitions || [];
  const change = !hxIsDemo() && hxHas('reservations.update') && transitions.length
    ? '<form id="hx-reservation-status" data-id="' + esc(id) + '" class="hx-filters">' +
      hxField(tr('status'), hxSelect('status', transitions.map(code => [code, hxStatus(code)]), transitions[0])) +
      hxFormButton('apply') + '</form>' : '';
  const history = result.history.length ? hxCard(tr('history'), hxTable(['status','created'],
    result.history.map(item => [esc(item.action), esc(hxDate(item.created_at, true))]))) : '';
  hxModal(tr('detail'), '<div class="hx-modal-inner">' + detail + change + history + '</div>');
}

async function hxSend(question, retry = false) {
  if (!question.trim() || hx.chatBusy) return;
  const hotel = hxProperty()?.hotelId;
  const entry = retry ? hx.chat.at(-1) : { question, id: crypto.randomUUID() };
  if (!retry) hx.chat.push(entry);
  hx.chatBusy = true;
  hx.chatError = null;
  render();
  try {
    const response = await api(hxPath('ai/chat', hxQuery()), { method: 'POST', body: JSON.stringify({
      question: entry.question, requestId: entry.id, conversation: hx.thread, language: hx.locale, context: hx.aiContext
    }) });
    if (hotel !== hxProperty()?.hotelId || !hx.chat.includes(entry)) return;
    hx.thread = response.conversation;
    entry.response = response;
    if (!hx.conversations.some(row => row.id === hx.thread)) hx.conversations.unshift({ id: hx.thread, question: entry.question });
  } catch (error) {
    if (hotel === hxProperty()?.hotelId && hx.chat.includes(entry)) hx.chatError = error.message;
  } finally {
    if (hotel === hxProperty()?.hotelId && hx.chat.includes(entry)) {
      hx.chatBusy = false;
      if (state.path === '/hotel/ai-copilot') render();
    }
  }
}
async function hxOpenConversation(id) {
  if (hx.chatBusy || hxIsDemo()) return;
  const property = hxProperty()?.hotelId;
  const next = await api(hxPath('ai/conversations/' + encodeURIComponent(id)));
  if (property !== hxProperty()?.hotelId || state.path !== '/hotel/ai-copilot') return;
  hx.thread = id;
  hx.chat = next.messages.map(row => ({ id: row.id, question: row.question, response: row }));
  hx.chatError = null;
  render();
}
function hxResetChat() {
  hx.chat = [];
  hx.thread = null;
  hx.chatBusy = false;
  hx.chatError = null;
}

async function hxMember(id) {
  const row = hx.data.members.find(member => member.id === id);
  if (!row) return;
  const property = hxProperty()?.hotelId;
  const rights = hxHas('roles.manage') ? await api(hxPath('permissions', { member: id })) : null;
  if (property !== hxProperty()?.hotelId || state.path !== '/hotel/settings/team') return;
  const currentRole = row.role === 'HOTEL_MANAGER' ? 'GENERAL_MANAGER' : 'VIEWER';
  const role = ['GENERAL_MANAGER','VIEWER'].includes(row.role) ? row.role : currentRole;
  const memberRights = rights?.memberPermissions || rights?.roles[role] || [];
  const allowed = rights ? [...new Set([...rights.roles[role], ...(role === 'VIEWER' ? ['revenue.read','reports.export'] : [])])] : [];
  hxModal(tr('team'), '<div class="hx-modal-inner"><p>' + esc(row.name) + '</p><form id="hx-member" class="hx-filters" data-id="' + esc(id) + '" data-role="' + role + '">' +
    hxField(tr('permissions'), hxSelect('role', [['GENERAL_MANAGER','General Manager'],['VIEWER','Viewer']], role)) +
    hxField(tr('status'), hxSelect('status', [['ACTIVE','ACTIVE'],['REVOKED','REVOKED']], row.status)) +
    (allowed.length ? '<fieldset class="hx-checkboxes"><legend>' + esc(tr('permissions')) + '</legend>' +
      allowed.map(permission => '<label><input type="checkbox" name="permission" value="' + esc(permission) + '"' + (memberRights.includes(permission) ? ' checked' : '') +
        '>' + esc(permission) + '</label>').join('') + '</fieldset>' : '') + hxFormButton('apply') + '</form></div>');
}

async function hxExport() {
  const response = await fetch(hxPath('reservations/export', hx.data.filters), { headers: { 'x-hotelx-context': 'business' }, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(tr('error'));
  const object = URL.createObjectURL(await response.blob());
  const link = document.createElement('a');
  link.href = object;
  link.download = 'hotelx-reservations.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(object), 1000);
}
async function hxWrite(tail, method, body) { return api(hxPath(tail), { method, body: JSON.stringify(body) }); }
async function hxApplyWrite(tail, method, body) {
  const property = hxProperty()?.hotelId;
  const result = await hxWrite(tail, method, body);
  if (property !== hxProperty()?.hotelId) return result;
  closeModal();
  toast(tr('saved'));
  await hxHydrate();
  return result;
}
function hxReport(error) { toast(tr('error'), error.message, 'error'); }

document.addEventListener('click', async event => {
  const control = event.target.closest('[data-hx]');
  if (!control || control.disabled) return;
  event.preventDefault();
  const { hx: action, value, id } = control.dataset;
  try {
    if (action === 'menu') document.body.classList.toggle('sidebar-open');
    else if (action === 'search-toggle') {
      const top = $('.hx-top');
      top.classList.toggle('hx-search-open');
      if (top.classList.contains('hx-search-open')) $('#hx-search input').focus();
    }
    else if (action === 'theme') {
      hx.theme = hx.theme === 'light' ? 'dark' : 'light';
      persistLocal('hotel-theme', hx.theme);
      $('.hx-app')?.setAttribute('data-theme', hx.theme);
    } else if (action === 'rules') hxModal(tr('rules'), '<p class="hx-modal-inner">' + esc(tr('rulesText')) + '</p>');
    else if (action === 'retry') await hxHydrate();
    else if (action === 'grain') { hx.grain = value; render(); }
    else if (action === 'chart-metric') { hx.chartMetric = value; render(); }
    else if (action === 'reservation-view') { hx.reservationView = value; render(); }
    else if (action === 'page') { hx.page = Number(value); await hxHydrate(); }
    else if (action === 'horizon') { hx.horizon = Number(value); await hxHydrate(); }
    else if (action === 'rate') hxModalRate(control.dataset.date);
    else if (action === 'reservation') await hxOpenReservation(id);
    else if (action === 'export') await hxExport();
    else if (action === 'member') await hxMember(id);
    else if (action === 'prompt') await hxSend(control.dataset.question);
    else if (action === 'retry-chat') await hxSend(hx.chat.at(-1)?.question || '', true);
    else if (action === 'new-chat') { hxResetChat(); render(); }
    else if (action === 'conversation') await hxOpenConversation(id);
    else if (action === 'evaluate') await hxApplyWrite('alerts/evaluate', 'POST', {});
    else if (action === 'alert') {
      if (value === 'DISMISSED') {
        hxModal(tr('dismiss'), '<form id="hx-alert-dismiss" class="hx-filters hx-modal-inner" data-id="' + esc(id) + '">' +
          hxField(tr('reason'), hxInput('note', '', 'text', 'maxlength="500"')) + hxFormButton('confirm') + '</form>');
      } else await hxUpdateAlert(id, value);
    }
  } catch (error) { hxReport(error); }
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  document.body.classList.remove('sidebar-open');
  $('.hx-top')?.classList.remove('hx-search-open');
});

async function hxUpdateAlert(id, status, note = '') {
  if (!hxIsDemo()) return hxApplyWrite('alerts/' + encodeURIComponent(id), 'PATCH', { status, note });
  const key = hxProperty().hotelId + ':' + id;
  if ((hx.simulatedAlerts[key] || 'UNREAD') === 'UNREAD') hx.unread = Math.max(0, hx.unread - 1);
  hx.simulatedAlerts[key] = status;
  closeModal();
  toast(tr('simulated'));
  render();
}

document.addEventListener('change', async event => {
  const name = event.target.dataset.hxChange;
  if (name === 'language') {
    hx.locale = event.target.value;
    persistLocal('hotel-locale', hx.locale);
    render();
  } else if (name === 'hotel') {
    hx.hotel = event.target.value;
    persistLocal('active-hotel', hx.hotel);
    Object.assign(hx, { data: null, room: '', channel: '', page: 1, status: '', payment: '', q: '', conversations: [], unread: 0, importPreview: null, importFile: '' });
    hxResetChat();
    if (!hxCan(state.path)) navigate(Object.keys(hxPaths).find(hxCan) || '/hotel/settings/profile');
    else await hxHydrate();
  } else if (name === 'severity') {
    hx.severity = event.target.value;
    await hxHydrate();
  }
});

document.addEventListener('submit', async event => {
  const form = event.target;
  if (!form.id?.startsWith('hx-')) return;
  event.preventDefault();
  const values = Object.fromEntries(new FormData(form));
  const id = form.dataset.id;
  const submitter = event.submitter;
  if (form.dataset.pending) return;
  form.dataset.pending = 'true';
  if (submitter) submitter.disabled = true;
  try {
    switch (form.id) {
      case 'hx-range':
        if (values.to < values.from || (Date.parse(values.to) - Date.parse(values.from)) / 86400000 > 92) throw new Error(tr('range') + ' · 1–93');
        hx.range = { from: values.from, to: values.to }; hx.page = 1; await hxHydrate(); break;
      case 'hx-search': {
        const term = values.route.trim().toLowerCase();
        const match = Object.entries(hxPaths).find(([path, [key]]) => term && hxCan(path) && tr(key).toLowerCase().includes(term));
        if (match) navigate(match[0]); else toast(tr('noResults'));
        break;
      }
      case 'hx-filters':
        Object.assign(hx, values, { page: 1 }); await hxHydrate(); break;
      case 'hx-month':
        if (/^20\d\d-\d\d$/.test(values.month)) { hx.calendarMonth = values.month; await hxHydrate(); } break;
      case 'hx-chat':
        hx.aiContext = values.context; await hxSend(values.question); break;
      case 'hx-rate-review': {
        const decision = submitter?.value;
        const expected = Number(form.dataset.expected);
        const price = Number(values.price);
        if (decision === 'OVERRIDE' && (!values.reason.trim() || !price)) throw new Error(tr('override') + ' · ' + tr('reason'));
        if (hxIsDemo()) {
          const rate = hx.data.prices.calendar.find(row => row.id === id);
          if (decision === 'OVERRIDE' && (price < rate.min || price > rate.max)) throw new Error(tr('range'));
          hx.simulatedPrices[hxProperty().hotelId + ':' + id] = { status: decision, rate: decision === 'OVERRIDE' ? price : decision === 'ACCEPT' ? expected : null };
          closeModal(); toast(tr('simulated')); render();
        } else await hxApplyWrite('revenue/recommendations/' + id + '/review', 'POST', { decision, expected, price, reason: values.reason });
        break;
      }
      case 'hx-reservation-status':
        await hxApplyWrite('reservations/' + encodeURIComponent(id), 'PATCH', values); break;
      case 'hx-alert-dismiss':
        await hxUpdateAlert(id, 'DISMISSED', values.note); break;
      case 'hx-settings':
        await hxApplyWrite('settings', 'PATCH', Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value === '' ? null : Number(value)]))); break;
      case 'hx-inventory':
        for (const key of ['capacity','unavailable','base','minimum','maximum']) values[key] = Number(values[key]);
        await hxApplyWrite('settings/inventory', 'POST', values); break;
      case 'hx-total':
        await hxApplyWrite('settings/revenue', 'POST', { ...values, amount: Number(values.amount) }); break;
      case 'hx-import':
      case 'hx-mapping': {
        const property = hxProperty().hotelId;
        if (values.file?.size > 290000) throw new Error('CSV · 290 KB');
        if (values.file?.size) hx.importFile = await values.file.text();
        if (property !== hxProperty().hotelId) break;
        const result = await hxWrite('imports/reservations', 'POST', { csv: hx.importFile, mapping: form.id === 'hx-mapping' ? values : undefined });
        if (property === hxProperty().hotelId) { hx.importPreview = result; render(); }
        break;
      }
      case 'hx-import-confirm': {
        const body = { confirm: true, id: hx.importPreview?.id, coverage: values.coverage ? { from: values.coverageFrom, to: values.coverageTo } : undefined };
        await hxApplyWrite('imports/reservations', 'POST', body);
        hx.importFile = ''; hx.importPreview = null; render(); break;
      }
      case 'hx-invite':
        await hxApplyWrite('members/invitations', 'POST', values); break;
      case 'hx-member': {
        const permissions = form.querySelector('fieldset') && values.role === form.dataset.role ? new FormData(form).getAll('permission') : undefined;
        await hxApplyWrite('members/' + encodeURIComponent(id), 'PATCH', { role: values.role, status: values.status, permissions }); break;
      }
    }
  } catch (error) { hxReport(error); }
  finally {
    delete form.dataset.pending;
    if (submitter) submitter.disabled = false;
  }
});
