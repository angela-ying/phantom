// Phantom prototype UI. Trip logic comes from the app's real code (lib.js, built by `npm run prototype`).
{
const L = PhantomLib;

/* ---------- icons ---------- */
const P = {
  flight: 'M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z',
  lodging: 'M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9',
  train: 'M8 3.1V7a4 4 0 0 0 8 0V3.1M9 15l-1-1M15 15l1-1M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5ZM8 19l-2 3M16 19l2 3',
  car: 'M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2M9 17h6M5 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  activity: 'M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2ZM13 5v2M13 17v2M13 11v2',
  restaurant: 'M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7',
  sights: 'M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3zM9 13a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  other: 'M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  alert: 'm21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3M12 9v4M12 17h.01',
  home: 'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  moon: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z',
  list: 'M3 6h.01M3 12h.01M3 18h.01M8 6h13M8 12h13M8 18h13',
  map: 'M14.1 5.6a2 2 0 0 0 1.8 0l3.7-1.9A1 1 0 0 1 21 4.6v12.8a1 1 0 0 1-.6.9l-4.5 2.3a2 2 0 0 1-1.8 0l-4.2-2.1a2 2 0 0 0-1.8 0l-3.7 1.8A1 1 0 0 1 3 19.4V6.6a1 1 0 0 1 .6-.9l4.5-2.3a2 2 0 0 1 1.8 0zM15 5.8v15M9 3.2v15',
  bag: 'M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z',
  sliders: 'M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4',
  chev: 'm7 15 5 5 5-5M7 9l5-5 5 5',
  arrow: 'M7 7h10v10M7 17 17 7',
  check: 'M20 6 9 17l-5-5',
  plus: 'M5 12h14M12 5v14',
  x: 'M18 6 6 18M6 6l12 12',
};
const icon = (k) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k] ?? P.other}"/></svg>`;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const $ = (id) => document.getElementById(id);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const PART_SHORT = { morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening', 'full-day': 'All day' };

/* ---------- sample data ---------- */
const realToday = L.today();
const at = (n, t) => `${L.addDays(realToday, n)}${t ? 'T' + t : ''}`;
const pl = (name, lat, lng, extra) => ({ name, lat, lng, ...extra });
const sg = (id, name, lat, lng, done) => ({ id, name, done, place: pl(name, lat, lng) });

// Sights you can add per city (coordinates are approximate).
const CATALOG = {
  Lisbon: [['castle', 'São Jorge Castle', 38.7139, -9.1335], ['graca', 'Miradouro da Graça', 38.7163, -9.1316], ['tram28', 'Tram 28 (Martim Moniz)', 38.7158, -9.1363],
    ['comercio', 'Praça do Comércio', 38.7076, -9.1365], ['santa-justa', 'Elevador de Santa Justa', 38.7121, -9.1394], ['bairro-alto', 'Bairro Alto', 38.713, -9.145],
    ['maat', 'MAAT', 38.6958, -9.1945], ['oceanario', 'Oceanário de Lisboa', 38.7635, -9.0937]],
  Porto: [['bolsa', 'Palácio da Bolsa', 41.1414, -8.6156], ['carmo', 'Igreja do Carmo', 41.1474, -8.6165], ['bolhao', 'Mercado do Bolhão', 41.149, -8.6064],
    ['cristal', 'Jardins do Palácio de Cristal', 41.1482, -8.6255], ['serralves', 'Serralves', 41.1596, -8.6597], ['foz', 'Foz do Douro', 41.1496, -8.6762]],
  Tokyo: [['sensoji', 'Senso-ji', 35.7148, 139.7967], ['meiji', 'Meiji Jingu', 35.6764, 139.6993], ['shibuya', 'Shibuya Crossing', 35.6595, 139.7005],
    ['gyoen', 'Shinjuku Gyoen', 35.6852, 139.7101], ['tsukiji', 'Tsukiji Outer Market', 35.6654, 139.7707], ['skytree', 'Tokyo Skytree', 35.7101, 139.8107],
    ['golden-gai', 'Golden Gai', 35.6938, 139.7046], ['akiba', 'Akihabara', 35.6984, 139.7731]],
  Fujikawaguchiko: [['chureito', 'Chureito Pagoda', 35.5011, 138.8016], ['oishi', 'Oishi Park', 35.5225, 138.7536], ['ropeway', 'Kachi Kachi Ropeway', 35.505, 138.7686],
    ['lake', 'Lake Kawaguchi shore walk', 35.517, 138.752]],
  Chicago: [['millennium', 'Millennium Park', 41.8826, -87.6226], ['art-institute', 'Art Institute of Chicago', 41.8796, -87.6237], ['riverwalk', 'Chicago Riverwalk', 41.8881, -87.6263]],
};

function sampleTrips() {
  const m = (r) => ({ confidence: 'manual', ...r });
  const A = { EWR: pl('Newark Liberty International', 40.6895, -74.1745, { code: 'EWR' }), ORD: pl("Chicago O'Hare", 41.9742, -87.9073, { code: 'ORD' }),
    SFO: pl('San Francisco International', 37.6213, -122.379, { code: 'SFO' }), HND: pl('Tokyo Haneda', 35.5494, 139.7798, { code: 'HND' }) };
  return [
    m({ id: 's_chi_out', kind: 'flight', title: 'AA1527 EWR → ORD', flightNumber: 'AA1527', provider: 'American', departure: A.EWR, arrival: A.ORD,
      start: { local: at(-40, '08:05') }, end: { local: at(-40, '09:55') }, confirmation: 'PLM4QZ' }),
    m({ id: 's_chi_hotel', kind: 'lodging', title: 'The Robey', place: pl('The Robey', 41.9104, -87.6774, { address: '2018 W North Ave, Chicago', city: 'Chicago' }),
      start: { local: at(-40, '15:00') }, end: { local: at(-38, '11:00') }, confirmation: '88213' }),
    m({ id: 's_chi_sights', kind: 'sights', title: 'The Loop', part: 'full-day', start: { local: at(-39) },
      sights: [sg('millennium', 'Millennium Park', 41.8826, -87.6226, true), sg('art', 'Art Institute of Chicago', 41.8796, -87.6237, true), sg('river', 'Chicago Riverwalk', 41.8881, -87.6263, true)] }),
    m({ id: 's_chi_home', kind: 'flight', title: 'AA2310 ORD → EWR', flightNumber: 'AA2310', departure: A.ORD, arrival: A.EWR,
      start: { local: at(-38, '17:30') }, end: { local: at(-38, '20:45') }, confirmation: 'PLM4QZ' }),

    m({ id: 's_tyo_out', kind: 'flight', title: 'UA837 SFO → HND', flightNumber: 'UA837', provider: 'United', seat: '31K', departure: A.SFO, arrival: A.HND,
      start: { local: at(60, '11:25') }, end: { local: at(61, '15:05') }, confirmation: 'XB72LM' }),
    m({ id: 's_tyo_hotel', kind: 'lodging', title: 'Hotel Gracery Shinjuku', place: pl('Hotel Gracery Shinjuku', 35.6946, 139.702, { address: '1-19-1 Kabukicho, Shinjuku, Tokyo', city: 'Tokyo' }),
      start: { local: at(61, '14:00') }, end: { local: at(64, '11:00') }, confirmation: 'GRC-55190', provider: 'Expedia' }),
    m({ id: 's_tyo_teamlab', kind: 'activity', title: 'teamLab Planets', place: pl('teamLab Planets, Toyosu', 35.6491, 139.7898), start: { local: at(62, '10:00') } }),
    m({ id: 's_tyo_shibuya', kind: 'sights', title: 'Shibuya & Harajuku', part: 'afternoon', durationHours: 3, start: { local: at(62) },
      sights: [sg('meiji', 'Meiji Jingu', 35.6764, 139.6993), sg('takeshita', 'Takeshita Street', 35.6716, 139.7031), sg('shibuya', 'Shibuya Crossing', 35.6595, 139.7005)] }),
    m({ id: 's_tyo_asakusa', kind: 'sights', title: 'Asakusa', part: 'morning', durationHours: 3, start: { local: at(63) },
      sights: [sg('sensoji', 'Senso-ji', 35.7148, 139.7967), sg('skytree', 'Tokyo Skytree', 35.7101, 139.8107)] }),
    m({ id: 's_tyo_sushi', kind: 'restaurant', title: 'Sushi Masuda', place: pl('Sushi Masuda', 35.665, 139.715, { address: 'Minami-Aoyama, Tokyo' }), start: { local: at(63, '19:30') },
      notes: 'Party of 2', confidence: 'heuristic', source: { messageId: 'x', subject: 'Your reservation at Sushi Masuda' } }),
    m({ id: 's_tyo_ryokan', kind: 'lodging', title: 'Hoshinoya Fuji', place: pl('Hoshinoya Fuji', 35.516, 138.748, { address: 'Oishi 1408, Fujikawaguchiko', city: 'Fujikawaguchiko' }),
      start: { local: at(65, '15:00') }, end: { local: at(67, '12:00') }, confirmation: 'HF-2231' }),
    m({ id: 's_tyo_fuji', kind: 'sights', title: 'Around Lake Kawaguchi', part: 'full-day', start: { local: at(66) },
      sights: [sg('chureito', 'Chureito Pagoda', 35.5011, 138.8016), sg('ropeway', 'Kachi Kachi Ropeway', 35.505, 138.7686), sg('oishi', 'Oishi Park', 35.5225, 138.7536)] }),
    m({ id: 's_tyo_home', kind: 'flight', title: 'UA838 HND → SFO', flightNumber: 'UA838', departure: A.HND, arrival: A.SFO,
      start: { local: at(67, '17:00') }, end: { local: at(67, '10:30') }, confirmation: 'XB72LM' }),
  ];
}

/* ---------- state ---------- */
let S = { tab: 'timeline', tripId: null, mode: 'before', removed: [], names: {}, cleared: false, autoSync: true, editing: false,
  open: [], menu: false, done: {}, added: [], mapDay: null, mapSel: null, sheet: null };
let lastScrolled = null;

const displayToday = () => (S.mode === 'during' ? L.addDays(realToday, 16) : realToday);
function data() {
  if (S.cleared) return { all: [], trips: [] };
  const all = [...L.demoReservations(realToday), ...sampleTrips(), ...S.added]
    .filter((r) => !S.removed.includes(r.id))
    .map((r) => (r.kind === 'sights' ? { ...r, sights: r.sights.map((s) => ({ ...s, done: S.done[`${r.id}:${s.id}`] ?? !!s.done })) } : r));
  return { all, trips: L.groupIntoTrips(all, S.names) };
}
const selected = (trips) => trips.find((t) => t.id === S.tripId) ?? L.currentOrNextTrip(trips, displayToday());
const placeOf = (r) => (r.kind === 'flight' || r.kind === 'train' ? r.departure : r.kind === 'car' ? r.pickup : r.kind === 'sights' ? r.sights.find((s) => s.place)?.place : r.place);
function mapsUrl(p) {
  const q = p?.address || [p?.name, p?.city].filter(Boolean).join(', ') || p?.code;
  return q ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}` : null;
}
function cityFor(days, i) {
  for (let j = i; j >= 0; j--) if (days[j].stay?.place.city) return days[j].stay.place.city;
  for (let j = i; j < days.length; j++) if (days[j].stay?.place.city) return days[j].stay.place.city;
  return null;
}

/* ---------- timeline ---------- */
function stayRow(day, last) {
  if (day.stay) {
    const s = day.stay, a = L.datePart(s.start.local), b = L.datePart(s.end.local);
    const nights = Math.max(1, L.daysBetween(a, b)), n = L.daysBetween(a, day.date) + 1;
    const url = mapsUrl(s.place);
    return `<a class="stay" ${url ? `href="${esc(url)}" target="_blank" rel="noopener"` : ''}>
      <span class="ico">${icon('lodging')}</span>
      <span class="txt"><span class="k">Tonight · night ${n} of ${nights}</span><b>${esc(s.title)}</b>
        ${s.place.address || s.place.city ? `<span class="sec">${esc(s.place.address || s.place.city)}</span>` : ''}
        ${s.confirmation ? `<span class="mono sec">Conf. ${esc(s.confirmation)}</span>` : ''}</span>
      ${url ? `<span class="ext">${icon('arrow')}</span>` : ''}</a>`;
  }
  if (day.overnightTransit) {
    const t = day.overnightTransit;
    return `<div class="stay"><span class="ico">${icon('moon')}</span><span class="txt"><span class="k">Tonight · overnight ${t.kind === 'flight' ? 'flight' : 'journey'}</span><b>${esc(t.title)}</b></span></div>`;
  }
  if (day.missingStay) {
    return `<div class="stay warn"><span class="ico">${icon('alert')}</span><span class="txt"><span class="k">Tonight</span><b>No lodging booked</b>
      <span class="sec">Have a booking? Scan your inbox again or check its confirmation arrived.</span></span></div>`;
  }
  if (last) return `<div class="stay"><span class="ico">${icon('home')}</span><span class="txt"><span class="k">Tonight</span><b>Heading home</b></span></div>`;
  return '';
}

function details(r) {
  const rows = [['Confirmation', r.confirmation, 1], ['Provider', r.provider], ['Seat', r.seat, 1], ['Notes', r.notes], ['From email', r.source?.subject]].filter(([, v]) => v);
  let mapLink = '';
  if (r.kind === 'sights') {
    const pts = r.sights.filter((s) => s.place?.lat != null).map((s) => ({ lat: s.place.lat, lng: s.place.lng }));
    const url = pts.length > 1 ? L.directionsUrl(pts) : pts.length ? mapsUrl(r.sights.find((s) => s.place).place) : null;
    if (url) mapLink = `<a class="btn sm" href="${esc(url)}" target="_blank" rel="noopener">${pts.length > 1 ? 'Directions' : 'Open in Maps'} ${icon('arrow')}</a>`;
  } else {
    const url = mapsUrl(placeOf(r));
    if (url) mapLink = `<a class="btn sm" href="${esc(url)}" target="_blank" rel="noopener">Open in Maps ${icon('arrow')}</a>`;
  }
  return `<div class="details">
    ${r.confidence === 'heuristic' ? `<div class="note">Detected from email text without structured data. Double-check the details.</div>` : ''}
    ${rows.map(([k, v, m]) => `<div class="kv"><span class="sec">${k}</span><span class="${m ? 'mono' : ''}">${esc(v)}</span></div>`).join('')}
    <div class="actions">${mapLink}<button class="btn sm danger" data-remove="${esc(r.id)}">Remove</button></div></div>`;
}

function entryRow(e, r) {
  const open = S.open.includes(e.key);
  const isSights = r?.kind === 'sights';
  const when = e.time ? L.formatTime(e.time) : e.part ? PART_SHORT[e.part] : '';
  let extra = '';
  if (isSights) {
    const done = r.sights.filter((s) => s.done).length;
    extra = `<span class="checks">${r.sights.map((s) => `<button class="check" role="checkbox" aria-checked="${!!s.done}" data-check="${esc(r.id)}:${esc(s.id)}">
        <span class="box-tick">${icon('check')}</span><span class="nm">${esc(s.name)}</span></button>`).join('')}</span>`;
    // The time column already says "Morning"/"All day", so the label just says what it is and how long.
    const label = e.part ? e.label.replace(/^(Morning|Afternoon|Evening) · /, 'Sights · ').replace(/^(Morning|Afternoon|Evening|Full day)$/, 'Sights') : e.label;
    e = { ...e, label, progress: r.sights.length > 1 ? `${done}/${r.sights.length}` : '' };
  }
  return `<div class="row" role="button" tabindex="0" data-entry="${esc(e.key)}" aria-expanded="${open}">
    <span class="t${e.time ? '' : ' part'}">${when}</span>
    <span class="ico">${icon(e.kind)}</span>
    <span class="body">
      <span class="lab">${esc(e.label)}${e.progress ? `<span class="progress">· ${e.progress} done</span>` : ''}${r?.confidence === 'heuristic' ? '<span class="review">Review</span>' : ''}</span>
      <span class="name">${esc(e.title)}</span>
      ${!isSights && e.subtitle ? `<span class="sec">${esc(e.subtitle)}</span>` : ''}
      ${extra}
      ${open && r ? details(r) : ''}
    </span></div>`;
}

function dayBlock(day, i, days, byId) {
  const isToday = day.date === displayToday();
  const rows = day.entries.map((e) => entryRow(e, byId[e.reservationId])).join('');
  return `<section class="day${isToday ? ' today' : ''}">
    <div class="dayhead"><b>${L.formatDay(day.date)}${isToday ? '<span class="pill">Today</span>' : ''}</b><span class="mono sec">Day ${i + 1}</span></div>
    <div class="box">${stayRow(day, i === days.length - 1)}${rows || '<div class="free">Nothing scheduled</div>'}
      <button class="add" data-add="${i}">${icon('plus')}Add sights</button></div>
  </section>`;
}

function whenBadge(t) {
  const today = displayToday(), until = L.daysBetween(today, t.startDate);
  if (until > 1) return `<span class="badge">In ${until} days</span>`;
  if (until === 1) return `<span class="badge">Tomorrow</span>`;
  return today <= t.endDate ? `<span class="badge live">In progress</span>` : `<span class="badge">Past trip</span>`;
}

function tripContext() {
  const { all, trips } = data();
  const trip = selected(trips);
  if (!trip) return null;
  const byId = Object.fromEntries(all.map((r) => [r.id, r]));
  const items = trip.reservationIds.map((id) => byId[id]);
  return { all, trips, trip, byId, items, days: L.buildTimeline(trip, all) };
}

function timelineView() {
  const c = tripContext();
  if (!c) return emptyView();
  const { trip, items, days, byId } = c;
  const nights = L.daysBetween(trip.startDate, trip.endDate);
  const sights = items.filter((r) => r.kind === 'sights').flatMap((r) => r.sights);
  const stats = [['Nights', nights], ['Flights', items.filter((r) => r.kind === 'flight').length], ['Stays', items.filter((r) => r.kind === 'lodging').length],
    ['Sights', sights.length ? `${sights.filter((s) => s.done).length}<span class="faint" style="font-weight:400">/${sights.length}</span>` : 0]];
  return `
    <div style="display:flex;flex-direction:column;gap:10px">
      ${whenBadge(trip)}
      ${S.editing ? `<input class="title-input" id="rename" value="${esc(trip.name)}" aria-label="Trip name">`
        : `<button class="title-btn" id="title" title="Rename trip"><h1>${esc(trip.name)}</h1></button>`}
      <span class="sec">${L.formatRange(trip.startDate, trip.endDate)}</span>
    </div>
    <div class="stats">${stats.map(([k, v]) => `<div><b>${v}</b><span>${k}</span></div>`).join('')}</div>
    ${days.map((d, i) => dayBlock(d, i, days, byId)).join('')}`;
}

function emptyView() {
  return `<div class="empty">
    <span class="ico">${icon('bag')}</span>
    <h1>No trips yet</h1>
    <p class="sec" style="margin:0;font-size:15px">Connect Gmail and Phantom finds your flight, hotel, car and restaurant confirmations, builds a day-by-day timeline and syncs it to Google Calendar.</p>
    <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px">
      <button class="btn primary block" data-google>Connect Google account</button>
      <button class="btn block" id="demo">Try a demo trip</button>
    </div></div>`;
}

/* ---------- map ---------- */
function mapDayIndex(days) {
  if (S.mapDay != null && S.mapDay < days.length) return S.mapDay;
  const t = days.findIndex((d) => d.date === displayToday());
  return t >= 0 ? t : 0;
}

function stopSub(s, byId) {
  const r = byId[s.reservationId];
  if (s.isStay) return s.key.endsWith(':night') ? 'Tonight' : s.key.endsWith(':wake') ? 'Last night' : 'Hotel';
  const kind = { flight: 'Airport', train: 'Station', car: 'Car rental', activity: 'Activity', restaurant: 'Dining', sights: 'Sight', other: 'Place' }[s.kind] ?? '';
  if (r?.kind === 'sights' && r.part && !L.timePart(r.start.local)) return `${kind} · ${PART_SHORT[r.part]}`;
  return kind;
}

function mapView() {
  const c = tripContext();
  if (!c) return emptyView();
  const { days, all, byId } = c;
  const i = mapDayIndex(days);
  const day = days[i];
  const stops = L.dayStops(days, i, all);
  const km = L.routeKm(stops);
  const url = L.directionsUrl(stops);
  // Places planned for the day that have no coordinates yet.
  const unmapped = day.entries.flatMap((e) => {
    const r = byId[e.reservationId];
    return r?.kind === 'sights' ? r.sights.filter((s) => s.place?.lat == null).map((s) => s.name) : [];
  });
  let n = 0;
  const kmText = km >= 100 ? `≈ ${Math.round(km).toLocaleString()} km travel day` : km > 0 ? `≈ ${km < 10 ? km.toFixed(1) : Math.round(km)} km between stops` : 'No route';
  return `
    <div class="days" role="group" aria-label="Day">${days.map((d, j) => {
      const [wd, , md] = L.formatDay(d.date).split(/,? /);
      return `<button class="dbtn" data-mapday="${j}" aria-pressed="${j === i}"><span>Day ${j + 1}${d.date === displayToday() ? ' · Today' : ''}</span><b>${wd} ${md ?? ''}</b></button>`;
    }).join('')}</div>
    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px">
      <h1 style="font-size:22px">${esc(L.formatDay(day.date))}</h1>
      <span class="sec">${day.stay ? esc(day.stay.place.city ?? day.stay.title) : day.overnightTransit ? 'In transit' : ''}</span>
    </div>
    <div class="mapbox">
      <svg class="map" id="map" role="img" aria-label="Map of the day's stops"></svg>
      <div class="mapfoot"><span class="sec">${plural(stops.length, 'stop')} · ${kmText}</span>
        ${url ? `<a class="btn sm" href="${esc(url)}" target="_blank" rel="noopener">Directions ${icon('arrow')}</a>` : ''}</div>
    </div>
    ${stops.length ? `<div class="stops">${stops.map((s) => {
      const num = s.isStay ? `<span class="num stay">${icon('lodging')}</span>` : `<span class="num">${++n}</span>`;
      return `<button class="stop" data-stop="${esc(s.key)}" aria-pressed="${S.mapSel === s.key}">${num}
        <span><span style="font-weight:500;display:block">${esc(s.name)}</span><span class="sec" style="font-size:12px">${esc(stopSub(s, byId))}</span></span>
        <span class="sec" style="font-variant-numeric:tabular-nums;font-size:13px">${s.time ? L.formatTime(s.time) : ''}</span></button>`;
    }).join('')}</div>` : '<div class="free">Nothing with a location planned for this day.</div>'}
    ${unmapped.length ? `<div class="unmapped">Not on the map yet (no location): ${esc(unmapped.join(', '))}</div>` : ''}
    <div class="unmapped">Preview map: pins and route only. The app shows them on a real street map.</div>`;
}

function drawMap() {
  const svg = $('map');
  if (!svg) return;
  const c = tripContext();
  const days = c.days, i = mapDayIndex(days);
  const stops = L.dayStops(days, i, c.all);
  const W = svg.clientWidth || 360, H = 300, pad = 40;
  const grid = `<defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle class="grid" cx="1" cy="1" r="0.9"/></pattern></defs><rect width="${W}" height="${H}" fill="url(#dots)"/>`;
  if (!stops.length) { svg.innerHTML = grid; return; }
  const midLat = stops.reduce((a, s) => a + s.lat, 0) / stops.length;
  const k = Math.cos((midLat * Math.PI) / 180);
  const xs = stops.map((s) => s.lng * k), ys = stops.map((s) => -s.lat);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const spanX = Math.max(maxX - minX, 0.006), spanY = Math.max(maxY - minY, 0.006);
  const scale = Math.min((W - 2 * pad) / spanX, (H - 2 * pad) / spanY);
  const ox = (W - (maxX - minX) * scale) / 2, oy = (H - (maxY - minY) * scale) / 2;
  const pt = stops.map((s, j) => [ox + (xs[j] - minX) * scale, oy + (ys[j] - minY) * scale]);
  // Nudge pins that would sit on top of each other into a small ring so every number stays readable.
  // Repeated stays (wake up and sleep at the same hotel) share one pin, so they are left alone.
  const placed = [];
  pt.forEach((p, j) => {
    const same = placed.find((q) => stops[q].isStay && stops[j].isStay && stops[q].name === stops[j].name);
    if (same !== undefined) { pt[j] = pt[same].slice(); return; }
    for (let a = 0, r = 0; placed.some((q) => Math.hypot(pt[q][0] - p[0], pt[q][1] - p[1]) < 22) && a < 24; a++) {
      r = 24 + 6 * Math.floor(a / 8);
      const base = pt[j];
      p = [base[0] + r * Math.cos((a * Math.PI) / 4), base[1] + r * Math.sin((a * Math.PI) / 4)];
    }
    pt[j] = [Math.min(W - 14, Math.max(14, p[0])), Math.min(H - 28, Math.max(14, p[1]))];
    placed.push(j);
  });

  let legs = '';
  for (let j = 1; j < stops.length; j++) {
    const far = L.distanceKm(stops[j - 1], stops[j]) > 50;
    legs += `<line class="route${far ? ' leg-far' : ''}" x1="${pt[j - 1][0]}" y1="${pt[j - 1][1]}" x2="${pt[j][0]}" y2="${pt[j][1]}"/>`;
  }
  let n = 0, pins = '';
  const nums = stops.map((st) => (st.isStay ? 0 : ++n));
  stops.forEach((st, j) => {
    const [x, y] = pt[j];
    const sel = S.mapSel === st.key ? ' sel' : '';
    pins += st.isStay
      ? `<g class="pin stay${sel}" transform="translate(${x},${y})"><rect x="-11" y="-11" width="22" height="22" rx="6"/><path transform="translate(-7,-7) scale(.58)" d="${P.lodging}"/></g>`
      : `<g class="pin${sel}" transform="translate(${x},${y})"><circle r="11"/><text>${nums[j]}</text></g>`;
  });

  // Labels: selected stop first, then stays, then the rest; a label is dropped rather than drawn over
  // a pin or another label (the list under the map always names every stop).
  const boxes = pt.map(([x, y]) => [x - 12, y - 12, x + 12, y + 12]);
  const hits = (b) => b[0] < 4 || b[2] > W - 4 || boxes.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
  const order = stops.map((_, j) => j).sort((a, b) => rank(a) - rank(b));
  function rank(j) { return S.mapSel === stops[j].key ? 0 : stops[j].isStay ? 1 : 2; }
  const done = new Set();
  let labels = '';
  for (const j of order) {
    const st = stops[j];
    if (done.has(st.name)) continue;
    const [x, y] = pt[j];
    const name = st.name.length > 22 ? st.name.slice(0, 21) + '…' : st.name;
    const w = name.length * 6.4;
    const right = [x + 15, y - 8, x + 15 + w, y + 8], left = [x - 15 - w, y - 8, x - 15, y + 8];
    const pick = !hits(right) ? 'r' : !hits(left) ? 'l' : null;
    if (!pick) continue;
    const b = pick === 'r' ? right : left;
    boxes.push(b);
    done.add(st.name);
    labels += `<text class="lbl" x="${pick === 'r' ? b[0] : b[2]}" y="${y + 4}" text-anchor="${pick === 'r' ? 'start' : 'end'}">${esc(name)}</text>`;
  }

  // Scale bar.
  const kmPerPx = 111.32 / scale;
  const nice = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find((v) => v / kmPerPx >= 60) ?? 5000;
  const len = nice / kmPerPx;
  const scaleBar = `<g class="scale" transform="translate(14,${H - 16})"><line x1="0" y1="0" x2="${len}" y2="0"/><line x1="0" y1="-4" x2="0" y2="4"/><line x1="${len}" y1="-4" x2="${len}" y2="4"/><text x="${len + 6}" y="3">${nice < 1 ? nice * 1000 + ' m' : nice.toLocaleString() + ' km'}</text></g>`;

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = grid + legs + labels + pins + scaleBar;
}

/* ---------- trips + settings ---------- */
function tripsView() {
  const { all, trips } = data();
  const today = displayToday(), sel = selected(trips);
  const byId = Object.fromEntries(all.map((r) => [r.id, r]));
  const row = (t) => {
    const items = t.reservationIds.map((id) => byId[id]), nights = L.daysBetween(t.startDate, t.endDate);
    const until = L.daysBetween(today, t.startDate), ongoing = t.startDate <= today && today <= t.endDate;
    const kinds = [...new Set(items.map((r) => r.kind))];
    return `<button class="trow${t.id === sel?.id ? ' sel' : ''}" data-open-trip="${esc(t.id)}">
      <span class="top"><b>${esc(t.name)}</b>${ongoing ? '<span class="badge live">Now</span>' : until > 0 ? `<span class="mono sec">in ${until}d</span>` : ''}</span>
      <span class="sec">${L.formatRange(t.startDate, t.endDate)} · ${plural(nights, 'night')}</span>
      <span class="top"><span class="kinds">${kinds.map((k) => icon(k)).join('')}</span>${items.some((r) => r.confidence === 'heuristic') ? '<span class="review">Needs review</span>' : ''}</span>
    </button>`;
  };
  const up = trips.filter((t) => t.endDate >= today), past = trips.filter((t) => t.endDate < today).reverse();
  return `<h1>Trips</h1>
    ${!trips.length ? `<p class="sec" style="margin:0">Trips appear here automatically once confirmations are imported from Gmail.</p>` : ''}
    ${up.length ? `<div class="label">Upcoming</div><div class="list">${up.map(row).join('')}</div>` : ''}
    ${past.length ? `<div class="label">Past</div><div class="list">${past.map(row).join('')}</div>` : ''}`;
}

function prefsView() {
  const { all } = data();
  const kvs = (rows) => `<div class="kvs">${rows.map(([k, v]) => `<div><span class="sec">${k}</span><span class="mono">${v}</span></div>`).join('')}</div>`;
  return `<h1>Settings</h1>
    <div class="card"><div class="main"><h2>Google account</h2>
      <span class="sec">Phantom reads confirmation emails (read-only) and writes only to its own “Trips (Phantom)” calendar. Your data stays on this device.</span></div>
      <div class="foot"><span>Not connected</span><button class="btn sm primary" data-google>Connect</button></div></div>
    <div class="card"><div class="main"><h2>Gmail import</h2>
      ${kvs([['Last scan', 'never'], ['Emails checked', '0'], ['Reservations', all.length]])}</div>
      <div class="foot"><span>Connect Google to scan</span><button class="btn sm" disabled>Scan now</button></div></div>
    <div class="card"><div class="main"><h2>Google Calendar</h2>
      <div class="switchrow"><span class="sec">Keep “Trips (Phantom)” in sync automatically, including sights plans.</span>
        <button class="switch" role="switch" id="autosync" aria-checked="${S.autoSync}" aria-label="Sync automatically"></button></div>
      ${kvs([['Last sync', 'never'], ['Events', '0']])}</div>
      <div class="foot"><span>Connect Google to sync</span><button class="btn sm" disabled>Sync now</button></div></div>
    <div class="card"><div class="main"><h2>Sample data</h2><span class="sec">Reset the example trips, including sights you added or checked off.</span></div>
      <div class="foot"><span></span><button class="btn sm" id="demo">Reset demo trips</button></div></div>
    <div class="card"><div class="main"><h2>Clear all data</h2><span class="sec">Removes every trip from this device. Calendar events already synced stay.</span></div>
      <div class="foot danger"><span></span><button class="btn sm danger" id="clear">Clear data</button></div></div>`;
}

/* ---------- add-sights sheet ---------- */
function openSheet(dayIndex) {
  const c = tripContext();
  const day = c.days[dayIndex];
  S.sheet = { date: day.date, city: cityFor(c.days, dayIndex), part: 'morning', time: '10:00', hours: 3, picked: [], title: '', custom: '' };
  render();
}

function sheetView() {
  const sh = S.sheet;
  const parts = [['morning', 'Morning'], ['afternoon', 'Afternoon'], ['evening', 'Evening'], ['full-day', 'Full day'], ['time', 'Set time']];
  const suggestions = (CATALOG[sh.city] ?? []).map(([id, name, lat, lng]) => ({ id, name, lat, lng }));
  const pickedIds = new Set(sh.picked.map((p) => p.id));
  return `<header><h2 id="sheet-t">Add sights · ${esc(L.formatDay(sh.date))}</h2><button class="x" id="sh-close" aria-label="Close">${icon('x')}</button></header>
    <div class="content">
      <div class="field"><span class="fl">When</span>
        <div class="segs" role="group" aria-label="When">${parts.map(([v, l]) => `<button data-part="${v}" aria-pressed="${sh.part === v}">${l}</button>`).join('')}</div></div>
      ${sh.part === 'full-day' ? '' : `<div class="row2">
        ${sh.part === 'time' ? `<div class="field" style="flex:1"><label for="sh-time">Start</label><input class="input" type="time" id="sh-time" value="${esc(sh.time)}"></div>` : ''}
        <div class="field" style="flex:1"><label for="sh-hours">About how long</label>
          <select class="input" id="sh-hours">${[1, 1.5, 2, 3, 4, 5, 6].map((h) => `<option value="${h}" ${+sh.hours === h ? 'selected' : ''}>${h} ${h === 1 ? 'hour' : 'hours'}</option>`).join('')}</select></div>
      </div>`}
      <div class="field"><span class="fl">Sights${sh.picked.length ? ` · ${sh.picked.length}` : ''}</span>
        ${sh.picked.length ? `<div class="picked">${sh.picked.map((p) => `<div><span>${esc(p.name)}${p.lat == null ? ' <span class="faint" style="font-size:12px">· no location</span>' : ''}</span><button class="x" data-unpick="${esc(p.id)}" aria-label="Remove ${esc(p.name)}">${icon('x')}</button></div>`).join('')}</div>` : ''}
        <div class="row2"><input class="input" id="sh-custom" placeholder="Add a place…" value="${esc(sh.custom)}" autocomplete="off"><button class="btn" id="sh-add-custom">Add</button></div>
        ${suggestions.length ? `<span class="faint" style="font-size:12px;margin-top:4px">Suggestions in ${esc(sh.city)}</span>
          <div class="chips">${suggestions.map((s) => `<button class="chip" data-pick="${esc(s.id)}" aria-pressed="${pickedIds.has(s.id)}">${icon(pickedIds.has(s.id) ? 'check' : 'plus')}${esc(s.name)}</button>`).join('')}</div>` : ''}
      </div>
      <div class="field"><label for="sh-title">Name <span class="faint">(optional)</span></label>
        <input class="input" id="sh-title" placeholder="${esc(sh.city ?? 'e.g. Old town')}" value="${esc(sh.title)}" autocomplete="off"></div>
    </div>
    <footer><button class="btn" id="sh-cancel">Cancel</button><button class="btn primary" id="sh-save" ${sh.picked.length ? '' : 'disabled'}>Add to day</button></footer>`;
}

function saveSheet() {
  const sh = S.sheet;
  const fixed = sh.part === 'time';
  const plan = {
    id: `u_${Date.now().toString(36)}`, kind: 'sights', confidence: 'manual',
    title: sh.title.trim() || (sh.picked.length === 1 ? sh.picked[0].name : sh.city || 'Sightseeing'),
    part: fixed ? undefined : sh.part,
    durationHours: sh.part === 'full-day' ? undefined : +sh.hours,
    start: { local: fixed ? `${sh.date}T${sh.time || '10:00'}` : sh.date },
    sights: sh.picked.map((p) => ({ id: p.id, name: p.name, place: p.lat != null ? { name: p.name, lat: p.lat, lng: p.lng } : undefined })),
  };
  set({ added: [...S.added, plan], sheet: null });
}

function addCustom() {
  const v = S.sheet.custom.trim();
  if (!v) return;
  set({ sheet: { ...S.sheet, custom: '', picked: [...S.sheet.picked, { id: `c_${Date.now().toString(36)}`, name: v }] } });
  $('sh-custom')?.focus();
}

/* ---------- render ---------- */
function chrome() {
  const { trips } = data();
  const trip = selected(trips);
  const onTrip = S.tab === 'timeline' || S.tab === 'map';
  const crumb = S.tab === 'trips' ? 'Trips' : S.tab === 'prefs' ? 'Settings' : trip?.name ?? 'Phantom';
  const canSwitch = onTrip && trips.length > 1;
  $('crumb').innerHTML = `<span>${esc(crumb)}</span>${canSwitch ? icon('chev') : ''}`;
  $('crumb').disabled = !canSwitch;
  $('crumb').setAttribute('aria-expanded', String(S.menu && canSwitch));
  $('menu').classList.toggle('open', S.menu && canSwitch);
  $('menu').innerHTML = `<div class="lbl">Switch trip</div>` + trips.map((t) =>
    `<button role="menuitem" data-trip="${esc(t.id)}"><span><span style="font-weight:500">${esc(t.name)}</span><br><span class="sec">${L.formatRange(t.startDate, t.endDate)}</span></span>${t.id === trip?.id ? icon('check') : ''}</button>`).join('');
  const tabs = { timeline: ['list', 'Timeline'], map: ['map', 'Map'], trips: ['bag', 'Trips'], prefs: ['sliders', 'Settings'] };
  document.querySelectorAll('nav button').forEach((b) => {
    const [ic, name] = tabs[b.dataset.tab];
    b.innerHTML = `${icon(ic)}${name}`;
    b.dataset.tab === S.tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
  });
  $('m-before').setAttribute('aria-pressed', String(S.mode === 'before'));
  $('m-during').setAttribute('aria-pressed', String(S.mode === 'during'));
  const sheetOpen = !!S.sheet;
  const wasOpen = $('sheetwrap').classList.contains('open');
  $('sheetwrap').classList.toggle('open', sheetOpen);
  if (sheetOpen) {
    const sheet = $('sheet'), keep = sheet.querySelector('.content')?.scrollTop ?? 0;
    const focused = document.activeElement?.id;
    sheet.innerHTML = sheetView();
    sheet.querySelector('.content').scrollTop = keep;
    if (focused && $(focused)) $(focused).focus();
    else if (!wasOpen) sheet.querySelector('[aria-pressed=true]')?.focus();
  }
}

function render() {
  const screen = $('screen');
  const view = S.tab + S.tripId + (S.tab === 'map' ? S.mapDay : '');
  const keep = screen.dataset.view === view ? screen.scrollTop : 0;
  screen.innerHTML = S.tab === 'trips' ? tripsView() : S.tab === 'prefs' ? prefsView() : S.tab === 'map' ? mapView() : timelineView();
  screen.dataset.view = view;
  screen.scrollTop = keep;
  chrome();
  if (S.tab === 'map') {
    drawMap();
    const sel = screen.querySelector('.dbtn[aria-pressed=true]');
    if (sel) sel.parentElement.scrollLeft = sel.offsetLeft - 16;
  }
  if (S.editing) { const i = $('rename'); i.focus(); i.select(); }
  const todayEl = screen.querySelector('.day.today');
  const key = S.mode + S.tripId;
  if (S.tab === 'timeline' && todayEl && lastScrolled !== key) { lastScrolled = key; screen.scrollTop = todayEl.offsetTop - 16; }
  window.claude?.hot?.snapshot?.(() => ({ ...S, editing: false, menu: false }));
}

function dialog(title, body, actions) {
  $('dlg-t').textContent = title;
  $('dlg-b').textContent = body;
  $('dlg-a').innerHTML = actions.map((a, i) => `<button data-i="${i}" class="btn sm ${a.cls ?? ''}">${esc(a.text)}</button>`).join('');
  $('dlg-a').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; $('scrim').classList.remove('open'); actions[b.dataset.i].run?.(); };
  $('scrim').classList.add('open');
  $('dlg-a').querySelector('button:last-child').focus();
}

function set(patch) { S = { ...S, ...patch }; render(); }

function commitRename() {
  const i = $('rename'); if (!i) return;
  const trip = selected(data().trips); const v = i.value.trim();
  set({ editing: false, names: v && trip && v !== trip.name ? { ...S.names, [trip.id]: v } : S.names });
}

/* ---------- events ---------- */
document.addEventListener('click', (e) => {
  const t = e.target;
  if (S.menu && !t.closest('#menu, #crumb')) return set({ menu: false });

  // Sheet
  if (S.sheet && t.closest('#sheetwrap')) {
    if (t.id === 'sheetwrap' || t.closest('#sh-close, #sh-cancel')) return set({ sheet: null });
    const part = t.closest('[data-part]'); if (part) return set({ sheet: { ...S.sheet, part: part.dataset.part } });
    const pick = t.closest('[data-pick]');
    if (pick) {
      const id = pick.dataset.pick, sh = S.sheet;
      const has = sh.picked.some((p) => p.id === id);
      const item = (CATALOG[sh.city] ?? []).find(([cid]) => cid === id);
      return set({ sheet: { ...sh, picked: has ? sh.picked.filter((p) => p.id !== id) : [...sh.picked, { id, name: item[1], lat: item[2], lng: item[3] }] } });
    }
    const un = t.closest('[data-unpick]'); if (un) return set({ sheet: { ...S.sheet, picked: S.sheet.picked.filter((p) => p.id !== un.dataset.unpick) } });
    if (t.closest('#sh-add-custom')) return addCustom();
    if (t.closest('#sh-save')) return saveSheet();
    return;
  }

  if (t.closest('#crumb')) return set({ menu: !S.menu });
  const tab = t.closest('nav button'); if (tab) return set({ tab: tab.dataset.tab, editing: false, menu: false });
  if (t.closest('#m-before')) return set({ mode: 'before', tripId: null, mapDay: null });
  if (t.closest('#m-during')) return set({ mode: 'during', tripId: null, mapDay: null });
  const mi = t.closest('[data-trip]'); if (mi) return set({ tripId: mi.dataset.trip, open: [], menu: false, mapDay: null, mapSel: null });
  const ot = t.closest('[data-open-trip]'); if (ot) return set({ tripId: ot.dataset.openTrip, tab: 'timeline', open: [], mapDay: null });
  if (t.closest('#title')) return set({ editing: true });
  if (t.closest('#demo')) return set({ cleared: false, removed: [], added: [], done: {}, tab: 'timeline' });
  if (t.closest('#autosync')) return set({ autoSync: !S.autoSync });
  const md = t.closest('[data-mapday]'); if (md) return set({ mapDay: +md.dataset.mapday, mapSel: null });
  const st = t.closest('[data-stop]'); if (st) return set({ mapSel: S.mapSel === st.dataset.stop ? null : st.dataset.stop });
  const add = t.closest('[data-add]'); if (add) return openSheet(+add.dataset.add);
  const ck = t.closest('[data-check]');
  if (ck) { const k = ck.dataset.check; return set({ done: { ...S.done, [k]: ck.getAttribute('aria-checked') !== 'true' } }); }
  if (t.closest('[data-google]')) return dialog('Not available in the preview', 'Google sign-in works in the Android app once the Google Cloud setup is finished.', [{ text: 'OK', cls: 'primary' }]);
  if (t.closest('#clear')) return dialog('Clear all data?', 'Removes every trip from this device. Calendar events already synced stay.', [{ text: 'Cancel' }, { text: 'Clear data', cls: 'danger', run: () => set({ cleared: true, tripId: null }) }]);
  const rm = t.closest('[data-remove]');
  if (rm) {
    const r = data().all.find((x) => x.id === rm.dataset.remove);
    return dialog('Remove from trip?', `“${r?.title}” will be removed from this trip and your calendar.`, [{ text: 'Cancel' }, { text: 'Remove', cls: 'danger', run: () => set({ removed: [...S.removed, rm.dataset.remove] }) }]);
  }
  if (t.closest('a, .details')) return;
  const row = t.closest('[data-entry]');
  if (row) { const k = row.dataset.entry; return set({ open: S.open.includes(k) ? S.open.filter((x) => x !== k) : [...S.open, k] }); }
});

document.addEventListener('input', (e) => {
  if (!S.sheet) return;
  const map = { 'sh-time': 'time', 'sh-hours': 'hours', 'sh-title': 'title', 'sh-custom': 'custom' };
  const k = map[e.target.id];
  if (k) { S.sheet = { ...S.sheet, [k]: e.target.value }; window.claude?.hot?.snapshot?.(() => ({ ...S, editing: false, menu: false })); }
});

document.addEventListener('keydown', (e) => {
  if (e.target.id === 'rename') { if (e.key === 'Enter') commitRename(); if (e.key === 'Escape') set({ editing: false }); return; }
  if (e.target.id === 'sh-custom' && e.key === 'Enter') { e.preventDefault(); return addCustom(); }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-entry]')) { e.preventDefault(); e.target.click(); }
  if (e.key === 'Escape') {
    if ($('scrim').classList.contains('open')) return $('scrim').classList.remove('open');
    if (S.sheet) return set({ sheet: null });
    if (S.menu) set({ menu: false });
  }
});
document.addEventListener('focusout', (e) => { if (e.target.id === 'rename') commitRename(); });
$('scrim').addEventListener('click', (e) => { if (e.target.id === 'scrim') $('scrim').classList.remove('open'); });
const ro = new ResizeObserver(() => { if (S.tab === 'map') drawMap(); });
ro.observe($('screen'));

const now = new Date();
$('clock').textContent = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')}`;

const start = (saved) => { if (saved && saved.tab) S = { ...S, ...saved, editing: false, menu: false }; render(); };
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
