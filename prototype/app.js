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
  next: 'm9 6 6 6-6 6',
  people: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  arrow: 'M7 7h10v10M7 17 17 7',
  check: 'M20 6 9 17l-5-5',
  plus: 'M5 12h14M12 5v14',
  x: 'M18 6 6 18M6 6l12 12',
  walk: 'M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0ZM20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0ZM16 17h4M4 13h4',
  book: 'M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z',
  speaker: 'M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5zM16 9a5 5 0 0 1 0 6M19.4 18.4a9 9 0 0 0 0-12.8',
  stop: 'M6 6h12v12H6z',
  spark: 'M12 3l1.9 5.8L20 10.7l-5.9 1.9L12 18.5l-1.9-5.9L4 10.7l6.1-1.9z',
  back: 'm15 18-6-6 6-6',
  down: 'm6 9 6 6 6-6',
  transit: 'M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3M7 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0M9 18h5M14 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
};
const icon = (k) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k] ?? P.other}"/></svg>`;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const $ = (id) => document.getElementById(id);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const gk = (name) => String(name).toLowerCase().trim();
const kmText = (km) => (km < 1 ? `${Math.round(km * 10) * 100} m` : `${km < 10 ? km.toFixed(1) : Math.round(km)} km`);
function dur(min) {
  if (min < 55) return `${Math.max(5, Math.round(min / 5) * 5)} min`;
  const h = Math.round(min / 30) / 2;
  return `${Math.floor(h) || ''}${h % 1 ? '½' : ''} h`;
}
const legText = (l) => (l.walk ? `${l.minutes} min walk · ${kmText(l.km)}` : `${kmText(l.km)} · about ${l.minutes} min by transit or taxi`);
const PART_SHORT = { anytime: 'Anytime', morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening', 'full-day': 'All day' };

/* ---------- sample data ---------- */
const realToday = L.today();
const at = (n, t) => `${L.addDays(realToday, n)}${t ? 'T' + t : ''}`;
const pl = (name, lat, lng, extra) => ({ name, lat, lng, ...extra });
const sg = (id, name, lat, lng, done) => ({ id, name, done, place: pl(name, lat, lng) });

function sampleTrips() {
  const m = (r) => ({ confidence: 'manual', ...r });
  const A = { EWR: pl('Newark Liberty International', 40.6895, -74.1745, { code: 'EWR' }), ORD: pl("Chicago O'Hare", 41.9742, -87.9073, { code: 'ORD' }),
    SFO: pl('San Francisco International', 37.6213, -122.379, { code: 'SFO' }), HND: pl('Tokyo Haneda', 35.5494, 139.7798, { code: 'HND' }),
    AKL: pl('Auckland Airport', -37.0082, 174.785, { code: 'AKL' }), ROT: pl('Rotorua Airport', -38.1092, 176.3172, { code: 'ROT' }), ZQN: pl('Queenstown Airport', -45.0211, 168.7392, { code: 'ZQN' }),
    HAN: pl('Hanoi Nội Bài', 21.2212, 105.8072, { code: 'HAN' }), DAD: pl('Da Nang International', 16.0439, 108.1997, { code: 'DAD' }), SGN: pl('Tân Sơn Nhất', 10.8188, 106.6519, { code: 'SGN' }) };
  return [
    m({ id: 's_chi_out', kind: 'flight', title: 'AA1527 EWR → ORD', flightNumber: 'AA1527', provider: 'American', departure: A.EWR, arrival: A.ORD,
      start: { local: at(-40, '08:05') }, end: { local: at(-40, '09:55') }, confirmation: 'PLM4QZ' }),
    m({ id: 's_chi_hotel', kind: 'lodging', title: 'The Robey', place: pl('The Robey', 41.9104, -87.6774, { address: '2018 W North Ave, Chicago', city: 'Chicago' }),
      start: { local: at(-40, '15:00') }, end: { local: at(-38, '11:00') }, confirmation: '88213' }),
    m({ id: 's_chi_sights', kind: 'sights', title: 'The Loop', part: 'full-day', start: { local: at(-39) },
      sights: [sg('millennium', 'Millennium Park', 41.8826, -87.6226, true), sg('art', 'Art Institute of Chicago', 41.8796, -87.6237, true), sg('river', 'Chicago Riverwalk', 41.8881, -87.6263, true)] }),
    m({ id: 's_chi_home', kind: 'flight', title: 'AA2310 ORD → EWR', flightNumber: 'AA2310', departure: A.ORD, arrival: A.EWR,
      start: { local: at(-38, '17:30') }, end: { local: at(-38, '20:45') }, confirmation: 'PLM4QZ' }),

    // New Zealand (sample): Auckland, a drive to Rotorua, then Queenstown with a Milford Sound tour booked.
    m({ id: 's_nz_out', kind: 'flight', title: 'NZ7 SFO → AKL', flightNumber: 'NZ7', provider: 'Air New Zealand', departure: A.SFO, arrival: A.AKL,
      start: { local: at(30, '21:30') }, end: { local: at(32, '07:00') }, confirmation: 'NZK4P2' }),
    m({ id: 's_nz_akl', kind: 'lodging', title: 'Auckland waterfront hotel', place: pl('Auckland waterfront hotel', -36.844, 174.763, { address: 'Quay St, Auckland', city: 'Auckland' }),
      start: { local: at(32, '14:00') }, end: { local: at(34, '10:00') }, confirmation: 'AKL-2231' }),
    m({ id: 's_nz_rot', kind: 'lodging', title: 'Rotorua lakeside lodge', place: pl('Rotorua lakeside lodge', -38.138, 176.252, { address: 'Lake Rd, Rotorua', city: 'Rotorua' }),
      start: { local: at(34, '15:00') }, end: { local: at(36, '10:00') }, confirmation: 'RT-8812' }),
    m({ id: 's_nz_fly', kind: 'flight', title: 'NZ5285 ROT → ZQN', flightNumber: 'NZ5285', departure: A.ROT, arrival: A.ZQN,
      start: { local: at(36, '12:00') }, end: { local: at(36, '14:30') }, confirmation: 'NZK4P2' }),
    m({ id: 's_nz_zqn', kind: 'lodging', title: 'Queenstown lakeview hotel', place: pl('Queenstown lakeview hotel', -45.031, 168.661, { address: 'Lake Esplanade, Queenstown', city: 'Queenstown' }),
      start: { local: at(36, '15:00') }, end: { local: at(39, '10:00') }, confirmation: 'QT-4410' }),
    m({ id: 's_nz_milford', kind: 'activity', title: 'Milford Sound coach & cruise', place: pl('Milford Sound tour pickup', -45.032, 168.659), provider: 'Viator',
      start: { local: at(37, '07:00') }, end: { local: at(37, '20:00') }, confirmation: 'V-7781' }),
    m({ id: 's_nz_home', kind: 'flight', title: 'NZ614 ZQN → AKL', flightNumber: 'NZ614', departure: A.ZQN, arrival: A.AKL,
      start: { local: at(39, '15:00') }, end: { local: at(39, '16:50') }, confirmation: 'NZK4P2' }),

    // Vietnam (sample): parents fly in on Friday, their friend Sam a day later from LA and home early from Đà Nẵng.
    // Hanoi with a Hạ Long cruise booked, Hội An, then Saigon. Hotels use local city names.
    m({ id: 's_vn_out', group: 'vn', confidence: 'structured', travelers: ['Mei Lin', 'David Lin'], kind: 'flight', title: 'VN99 SFO → HAN', flightNumber: 'VN99', provider: 'Vietnam Airlines', departure: A.SFO, arrival: A.HAN,
      start: { local: at(100, '23:50') }, end: { local: at(102, '05:30') }, confirmation: 'VNQ8TZ' }),
    m({ id: 's_vn_sam_out', group: 'vn', owner: 'Sam Park', confidence: 'structured', travelers: ['Sam Park'], kind: 'flight', title: 'VN105 LAX → HAN', flightNumber: 'VN105', provider: 'Vietnam Airlines',
      departure: pl('Los Angeles International', 33.9416, -118.4085, { code: 'LAX' }), arrival: A.HAN,
      start: { local: at(101, '22:30') }, end: { local: at(103, '06:10') }, confirmation: 'VNR2KD' }),
    m({ id: 's_vn_han', group: 'vn', kind: 'lodging', title: 'Old Quarter boutique hotel', place: pl('Old Quarter boutique hotel', 21.0335, 105.851, { address: 'Hàng Bè, Hoàn Kiếm', city: 'Hà Nội' }),
      start: { local: at(102, '14:00') }, end: { local: at(105, '12:00') }, confirmation: 'AG-55120', provider: 'Agoda' }),
    m({ id: 's_vn_halong', group: 'vn', kind: 'activity', title: 'Halong Bay day cruise', place: pl('Hotel pickup, Old Quarter', 21.0335, 105.851), provider: 'Klook',
      start: { local: at(104, '08:00') }, end: { local: at(104, '19:30') }, confirmation: 'KL-9012' }),
    m({ id: 's_vn_dad', group: 'vn', confidence: 'structured', travelers: ['Mei Lin', 'David Lin', 'Sam Park'], kind: 'flight', title: 'VN163 HAN → DAD', flightNumber: 'VN163', departure: A.HAN, arrival: A.DAD,
      start: { local: at(105, '10:00') }, end: { local: at(105, '11:20') }, confirmation: 'VNQ8TZ' }),
    m({ id: 's_vn_hoi', group: 'vn', kind: 'lodging', title: 'Riverside villa', place: pl('Riverside villa', 15.879, 108.324, { address: 'Cẩm Nam, Hội An', city: 'Hội An' }),
      start: { local: at(105, '14:00') }, end: { local: at(108, '11:00') }, confirmation: 'BK-77310', provider: 'Booking.com' }),
    m({ id: 's_vn_sam_home', group: 'vn', owner: 'Sam Park', confidence: 'structured', travelers: ['Sam Park'], kind: 'flight', title: 'KE464 DAD → ICN → LAX', flightNumber: 'KE464', provider: 'Korean Air',
      departure: A.DAD, arrival: pl('Los Angeles International', 33.9416, -118.4085, { code: 'LAX' }),
      start: { local: at(108, '09:40') }, end: { local: at(108, '20:15') }, confirmation: 'KE8HQ2' }),
    m({ id: 's_vn_sgn', group: 'vn', confidence: 'structured', travelers: ['Mei Lin', 'David Lin'], kind: 'flight', title: 'VN135 DAD → SGN', flightNumber: 'VN135', departure: A.DAD, arrival: A.SGN,
      start: { local: at(108, '13:00') }, end: { local: at(108, '14:25') }, confirmation: 'VNQ8TZ' }),
    m({ id: 's_vn_hcm', group: 'vn', kind: 'lodging', title: 'District 1 hotel', place: pl('District 1 hotel', 10.776, 106.701, { address: 'Đồng Khởi, Quận 1', city: 'Thành phố Hồ Chí Minh' }),
      start: { local: at(108, '14:00') }, end: { local: at(110, '12:00') }, confirmation: 'AG-55388', provider: 'Agoda' }),
    // Still in Gmail, not on a trip yet: a class in Hội An, and an unrelated work trip.
    m({ id: 's_vn_cooking', kind: 'activity', title: 'Hội An cooking class & market tour', place: pl('Thanh Dong cooking school', 15.884, 108.351, { city: 'Hội An' }), provider: 'Klook',
      start: { local: at(106, '08:30') }, end: { local: at(106, '13:00') }, confirmation: 'KL-9455', confidence: 'structured', source: { messageId: 'c', subject: 'Your Klook booking is confirmed' } }),
    m({ id: 's_work_hotel', kind: 'lodging', title: 'Hilton Chicago', place: pl('Hilton Chicago', 41.8724, -87.6244, { address: '720 S Michigan Ave, Chicago', city: 'Chicago' }), provider: 'Hilton',
      start: { local: at(150, '15:00') }, end: { local: at(152, '11:00') }, confirmation: '3318820412', confidence: 'structured', source: { messageId: 'w', subject: 'Your Hilton reservation' } }),
    m({ id: 's_vn_home', group: 'vn', confidence: 'structured', travelers: ['Mei Lin', 'David Lin'], kind: 'flight', title: 'VN98 SGN → SFO', flightNumber: 'VN98', departure: A.SGN, arrival: A.SFO,
      start: { local: at(110, '23:30') }, end: { local: at(110, '21:00') }, confirmation: 'VNQ8TZ' }),

    m({ id: 's_tyo_out', kind: 'flight', title: 'UA837 SFO → HND', flightNumber: 'UA837', provider: 'United', seat: '31K', departure: A.SFO, arrival: A.HND,
      start: { local: at(60, '11:25') }, end: { local: at(61, '15:05') }, confirmation: 'XB72LM' }),
    m({ id: 's_tyo_hotel', kind: 'lodging', title: 'Hotel Gracery Shinjuku', place: pl('Hotel Gracery Shinjuku', 35.6946, 139.702, { address: '1-19-1 Kabukicho, Shinjuku, Tokyo', city: 'Tokyo' }),
      start: { local: at(61, '14:00') }, end: { local: at(64, '11:00') }, confirmation: 'GRC-55190', provider: 'Expedia' }),
    m({ id: 's_tyo_teamlab', kind: 'activity', title: 'teamLab Planets', place: pl('teamLab Planets, Toyosu', 35.6491, 139.7898), start: { local: at(62, '10:00') } }),
    m({ id: 's_tyo_shibuya', kind: 'sights', title: 'Shibuya & Harajuku', part: 'afternoon', durationHours: 3, start: { local: at(62) },
      sights: [sg('meiji', 'Meiji Jingu', 35.6764, 139.6993), sg('takeshita', 'Takeshita Street', 35.6716, 139.7031), sg('shibuya', 'Shibuya Crossing', 35.6595, 139.7005)] }),
    m({ id: 's_tyo_asakusa', kind: 'sights', title: 'Asakusa', part: 'anytime', start: { local: at(63) },
      sights: [sg('sensoji', 'Senso-ji', 35.7148, 139.7967), sg('nakamise', 'Nakamise-dori', 35.7118, 139.7964), sg('skytree', 'Tokyo Skytree', 35.7101, 139.8107)] }),
    m({ id: 's_tyo_ueno', kind: 'sights', title: 'Ueno & Yanaka', part: 'anytime', start: { local: at(63) },
      sights: [sg('ueno', 'Ueno Park', 35.7148, 139.7731), sg('tnm', 'Tokyo National Museum', 35.7188, 139.7765), sg('yanaka', 'Yanaka Ginza', 35.7277, 139.766)] }),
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
  open: [], menu: false, done: {}, added: [], mapDay: null, mapSel: null, sheet: null,
  tour: null, story: [], guides: {}, speaking: null, writing: null, guideErr: null,
  dismissed: [], skipSlots: [], hideIdeas: false, cityIdeas: {}, ideasLoading: null, ideasErr: null, who: {}, trav: {}, me: 'Mei Lin', accepted: {}, dismissedMail: [] };
// Optional platform features: asking Claude (guides, area suggestions) and reading aloud.
let sample = null, tts = null;
let lastScrolled = null;

const displayToday = () => (S.mode === 'during' ? L.addDays(realToday, 16) : realToday);
const rawAll = () => [...L.demoReservations(realToday), ...sampleTrips(), ...S.added];
/* Accounts: everyone signs in with their own Google account. What Phantom finds in their Gmail is
   private to them until they add it to a trip; group trips are shared by the people who joined. */
const GROUPS = { vn: { members: ['Mei Lin', 'David Lin', 'Sam Park'] } };
const IN_GMAIL = new Set(['s_vn_sam_home', 's_vn_cooking', 's_work_hotel']);
const ownerOf = (r) => r.owner ?? 'Mei Lin';
const groupOf = (r) => S.accepted[r.id]?.group ?? r.group;
const onTrip = (r) => !IN_GMAIL.has(r.id) || !!S.accepted[r.id];
const canSee = (r) => (groupOf(r) ? GROUPS[groupOf(r)].members.includes(S.me) : ownerOf(r) === S.me);
function inbox(trips) {
  const mine = rawAll().filter((r) => IN_GMAIL.has(r.id) && !S.accepted[r.id] && ownerOf(r) === S.me);
  return L.inboxItems(mine, trips, new Set(S.dismissedMail));
}
const tripGroup = (t, byId) => t.reservationIds.map((id) => byId[id]?.group).find(Boolean) ?? null;
function data() {
  if (S.cleared) return { all: [], trips: [] };
  const all = rawAll()
    .filter((r) => onTrip(r) && canSee(r) && !S.removed.includes(r.id))
    .map((r) => (S.accepted[r.id] ? { ...L.acceptReservation(r, S.me), group: S.accepted[r.id].group ?? undefined } : r))
    .map((r) => (S.trav[r.id] ? { ...r, travelers: S.trav[r.id] } : r))
    .map((r) => (r.kind === 'sights' ? { ...r, sights: r.sights.map((s) => ({ ...s, done: S.done[`${r.id}:${s.id}`] ?? !!s.done, guide: s.guide ?? S.guides[gk(s.name)] })) } : r));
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

/* ---------- ideas (precomputed areas; Claude only for cities with none) ---------- */
const PART_START = { morning: '09:00', afternoon: '13:00', evening: '18:00', 'full-day': '08:00', anytime: '08:00' };
const extraAreas = () => Object.values(S.cityIdeas).flat();
const cityAreas = (city) => (city ? [...extraAreas(), ...L.AREAS].filter((a) => L.cityKey(a.city) === L.cityKey(city)) : []);
function suggestionsFor(c) {
  if (!c) return [];
  return L.suggestPlans(c.days, c.all, { today: displayToday(), dismissed: S.dismissed, extraAreas: extraAreas() })
    .filter((sg) => !S.skipSlots.includes(`${sg.date}|${sg.part}`));
}
function citiesWithoutIdeas(c) {
  const cities = [...new Set(c.days.filter((d) => d.date >= displayToday()).map((d) => d.stay?.place.city).filter(Boolean))];
  return cities.filter((city) => !cityAreas(city).length);
}

function ideaRow(sg) {
  return `<div class="row idea">
    <span class="t part">${PART_SHORT[sg.part]}</span>
    <span class="ico">${icon('spark')}</span>
    <span class="body">
      <span class="lab">Suggested${sg.part === 'full-day' ? ' · day trip' : ` · ~${sg.area.hours} h`}</span>
      <span class="name">${esc(sg.area.name)}</span>
      <span class="sec">${esc(sg.area.blurb)}</span>
      <span class="faint" style="font-size:13px;margin-top:2px">${esc(sg.sights.map((x) => x.name).join(' · '))}</span>
      <span class="why">${esc(sg.reason)}</span>
      <span class="tbtns"><button class="btn sm primary" data-accept="${esc(sg.key)}">${icon('plus')}Add</button>
        <button class="btn sm" data-next="${esc(sg.key)}">Another idea</button>
        <button class="btn sm icon-only" data-skip="${esc(sg.date)}|${esc(sg.part)}" aria-label="No plans for this slot" title="Keep this time free">${icon('x')}</button></span>
    </span></div>`;
}

function ideasCard(c, ideas) {
  const parts = [`<button class="ideastoggle" id="ideas-toggle" role="switch" aria-checked="${!S.hideIdeas}">
    <span class="ico">${icon('spark')}</span><span class="txt"><b>Ideas for free time</b>
    <span class="sec">${S.hideIdeas ? 'Hidden' : ideas.length ? `${plural(ideas.length, 'idea')} in the days below` : 'Your days are full'}</span></span>
    <span class="switch" aria-hidden="true"></span></button>`];
  if (S.hideIdeas) return parts.join('');
  const missing = citiesWithoutIdeas(c);
  for (const city of missing) {
    parts.push(`<div class="card ideas"><div class="main"><b>No ideas for ${esc(city)} yet</b>
      <span class="sec">${sample ? 'Claude can put together areas to explore, with a guide for each sight. It runs once and is saved for this city.' : 'Ideas for this city aren’t available in the preview.'}</span>
      ${S.ideasErr?.city === city ? `<span class="err">${esc(S.ideasErr.msg)}</span>` : ''}</div>
      ${sample ? `<div class="foot"><span></span><button class="btn sm primary" data-city-ideas="${esc(city)}" ${S.ideasLoading ? 'disabled' : ''}>${icon('spark')}${S.ideasLoading === city ? 'Getting ideas…' : 'Get ideas'}</button></div>` : ''}</div>`);
  }
  return parts.join('');
}

async function getCityIdeas(city) {
  if (!sample || S.ideasLoading) return;
  set({ ideasLoading: city, ideasErr: null });
  try {
    const out = await sample.json(`List 6 to 8 areas worth exploring in ${city} for a visitor. Each area is a walkable group of 2 to 5 real sights close to each other. Include at most two day trips (fullDay true). ${ACCURACY}
Give coordinates accurate to about 100 metres.
Reply with JSON only, shaped as {"areas": [{"name": short area name, "blurb": one sentence, "parts": best parts of the day, from "morning", "afternoon", "evening", "hours": number, "fullDay": boolean, "sights": [{"name": common English name, "lat": number, "lng": number, ${GUIDE_SHAPE}}]}]}.`, { modelTier: 'default' });
    const guides = { ...S.guides };
    const areas = (Array.isArray(out?.areas) ? out.areas : []).slice(0, 10).map((a, i) => {
      const sights = (Array.isArray(a?.sights) ? a.sights : []).filter((x) => typeof x?.name === 'string' && Number.isFinite(+x.lat) && Number.isFinite(+x.lng)).slice(0, 6)
        .map((x) => { const g = cleanGuide(x.guide); if (g) guides[gk(x.name)] = g; return { name: x.name.trim().slice(0, 80), lat: +x.lat, lng: +x.lng }; });
      const parts = (Array.isArray(a?.parts) ? a.parts : []).filter((x) => ['morning', 'afternoon', 'evening'].includes(x));
      return { id: `ai-${gk(city).replace(/\W+/g, '-')}-${i}`, city, name: String(a?.name ?? '').slice(0, 60) || `${city} area ${i + 1}`, blurb: String(a?.blurb ?? '').slice(0, 200),
        parts: parts.length ? parts : ['morning', 'afternoon'], hours: Math.min(9, Math.max(1, Math.round(+a?.hours || 3))), fullDay: !!a?.fullDay, sights };
    }).filter((a) => a.sights.length >= 2);
    if (!areas.length) throw { message: 'No ideas came back. Try again.' };
    set({ cityIdeas: { ...S.cityIdeas, [city]: areas }, guides, ideasLoading: null });
  } catch (e) {
    if (e?.code === 'not_granted') sample = null;
    set({ ideasLoading: null, ideasErr: { city, msg: errText(e, 'Couldn’t get ideas.') } });
  }
}

function acceptIdeas(keys) {
  const ideas = suggestionsFor(tripContext()).filter((sg) => keys.includes(sg.key));
  set({ added: [...S.added, ...ideas.map((sg) => L.planFromSuggestion(sg))] });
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

function details(r, people = []) {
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
    ${people.length > 1 ? `<div class="kv whofor"><span class="sec">Who’s on it</span><span class="chips">${people.map((p) => `<button class="chip" data-for="${esc(r.id)}|${esc(p)}" aria-pressed="${L.isFor(r, p)}">${esc(L.firstName(p))}</button>`).join('')}</span></div>` : ''}
    <div class="actions">${mapLink}<button class="btn sm danger" data-remove="${esc(r.id)}">${icon('x')}Not relevant · remove</button></div></div>`;
}

function entryRow(e, r, ctx) {
  const open = S.open.includes(e.key);
  const isSights = r?.kind === 'sights';
  const when = e.time ? L.formatTime(e.time) : e.part ? PART_SHORT[e.part] : '';
  let extra = '';
  if (isSights) {
    const done = r.sights.filter((s) => s.done).length;
    // Listed in the suggested walking order.
    const tour = L.tourFor(ctx.days, ctx.i, ctx.all, r.id);
    const ordered = tour ? [...tour.stops.map((t) => t.sight), ...tour.unplaced] : r.sights;
    extra = `<span class="checks">${ordered.map((s) => `<button class="check" role="checkbox" aria-checked="${!!s.done}" data-check="${esc(r.id)}:${esc(s.id)}">
        <span class="box-tick">${icon('check')}</span><span class="nm">${esc(s.name)}</span></button>`).join('')}</span>
      <button class="btn sm tourbtn" data-tour="${esc(r.id)}" data-day="${ctx.i}">${icon('walk')}Walking tour${tour?.stops.length > 1 ? `<span class="faint">· ${kmText(tour.walkKm)}</span>` : ''}</button>`;
    // The time column already says "Morning"/"All day", so the label just says what it is and how long.
    const label = e.part ? e.label.replace(/^(Morning|Afternoon|Evening) · /, 'Sights · ').replace(/^(Morning|Afternoon|Evening|Full day)$/, 'Sights') : e.label;
    e = { ...e, label, progress: r.sights.length > 1 ? `${done}/${r.sights.length}` : '' };
  }
  return `<div class="row" role="button" tabindex="0" data-entry="${esc(e.key)}" aria-expanded="${open}">
    <span class="t${e.time ? '' : ' part'}">${when}</span>
    <span class="ico">${icon(e.kind)}</span>
    <span class="body">
      <span class="lab">${esc(e.label)}${r?.travelers?.length && ctx.people.length > 1 ? `<span class="who">${esc(L.peopleLabel(r.travelers, ctx.people))}</span>` : ''}${e.progress ? `<span class="progress">· ${e.progress} done</span>` : ''}${r?.confidence === 'heuristic' ? '<span class="review">Review</span>' : ''}</span>
      <span class="name">${esc(e.title)}</span>
      ${!isSights && e.subtitle ? `<span class="sec">${esc(e.subtitle)}</span>` : ''}
      ${extra}
      ${open && r ? details(r, ctx.people) : ''}
    </span></div>`;
}

function dayBlock(day, i, days, byId, ideas = [], c = null) {
  const isToday = day.date === displayToday();
  const ctx = { days, i, all: Object.values(byId), people: c?.people ?? [] };
  const rows = [
    ...day.entries.map((e) => [e.time ?? PART_START[e.part] ?? '00:00', 0, entryRow(e, byId[e.reservationId], ctx)]),
    ...ideas.map((sg) => [PART_START[sg.part], 1, ideaRow(sg)]),
  ].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1])).map((x) => x[2]).join('');
  return `<section class="day${isToday ? ' today' : ''}" id="day-${i}">
    <div class="dayhead"><b>${L.formatDay(day.date)}${isToday ? '<span class="pill">Today</span>' : ''}</b><span class="mono sec">Day ${i + 1}</span></div>
    <div class="box">${stayRow(day, i === days.length - 1)}${rows || '<div class="free">Nothing scheduled</div>'}
      <button class="add" data-add="${i}">${icon('plus')}Add sights</button></div>
  </section>`;
}

/* ---------- destination themes ---------- */
const REGIONS = {
  portugal: { a: '#1f5fbf', a2: '#74abff', deep: '#0f2f5e', s: '#e0794c', label: 'Portugal',
    cities: ['lisbon', 'porto', 'sintra', 'cascais', 'evora', 'faro', 'coimbra'] },
  nz: { a: '#0b7f86', a2: '#4fd0cf', deep: '#073e45', s: '#e86fa8', label: 'Aotearoa New Zealand',
    cities: ['auckland', 'rotorua', 'taupo', 'wellington', 'christchurch', 'queenstown', 'wanaka', 'lake tekapo', 'te anau', 'milford sound', 'napier', 'nelson', 'dunedin'] },
  vietnam: { a: '#0f7a5a', a2: '#4cd0a0', deep: '#073a2c', s: '#d9452b', label: 'Việt Nam',
    cities: ['hanoi', 'hue', 'hoi an', 'da nang', 'ho chi minh city', 'ha long', 'ninh binh', 'sapa', 'nha trang'] },
  japan: { a: '#c93a26', a2: '#ff8a70', deep: '#47150e', s: '#3f6db5', label: 'Japan',
    cities: ['tokyo', 'kyoto', 'osaka', 'fujikawaguchiko', 'kamakura', 'hakone', 'nara', 'hiroshima'] },
  city: { a: '#2b62d9', a2: '#7aa7ff', deep: '#13285a', s: '#e2574c', label: '', cities: [] },
};

function regionFor(trip, byId) {
  const counts = {};
  for (const id of trip?.reservationIds ?? []) {
    const r = byId[id], city = r?.place?.city ?? r?.arrival?.city;
    if (!city) continue;
    const k = L.cityKey(city);
    for (const [name, reg] of Object.entries(REGIONS)) if (reg.cities.includes(k)) counts[name] = (counts[name] ?? 0) + 1;
  }
  return Object.entries(counts).sort((x, y) => y[1] - x[1])[0]?.[0] ?? 'city';
}

function applyTheme(region) {
  const t = REGIONS[region], st = document.documentElement.style;
  for (const k of ['a', 'a2', 'deep', 's']) st.setProperty(`--${k}`, t[k]);
}

const grad = (id, a, b, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

const SCENES = {
  portugal(p) {
    const edge = (x) => 96 + Math.pow(x / 250, 1.5) * 150;
    const pastel = ['#f6d38a', '#f3b3a6', '#a9d3ec', '#fff1dc', '#f7c59f', '#cfe3c6'];
    const hs = [26, 34, 22, 40, 30, 24, 36, 28, 32, 22];
    let houses = '';
    for (let row = 0; row < 2; row++) for (let i = 0; i < 10; i++) {
      const x = i * 25 - 6 + row * 12, top = edge(x + 12) - hs[(i + row * 3) % 10] + row * 30, c = pastel[(i * 2 + row) % 6];
      houses += `<rect x="${x}" y="${top}" width="24" height="${260 - top}" fill="${c}"/><path d="M${x - 1} ${top}L${x + 12} ${top - 9}L${x + 25} ${top}Z" fill="#d9673e"/>`
        + `<rect x="${x + 5}" y="${top + 7}" width="4" height="6" fill="#0f2f5e" opacity=".28"/><rect x="${x + 15}" y="${top + 7}" width="4" height="6" fill="#0f2f5e" opacity=".28"/>`;
    }
    return `<defs>${grad(p + 'sky', '#7fb6ef', '#ffd9bb')}${grad(p + 'riv', '#5a97e0', '#1f5fbf')}</defs>
      <rect width="400" height="260" fill="url(#${p}sky)"/>
      <circle cx="318" cy="118" r="24" fill="#fff4dc" opacity=".9"/>
      <path d="M180 150 Q260 126 330 140 T400 132 V160 H180Z" fill="#9db4d8"/>
      <g stroke="#d9483b" stroke-width="2.4" fill="none"><path d="M200 152 H400"/><path d="M262 152 V112 M352 152 V112"/><path d="M200 150 Q231 118 262 112 Q307 150 352 112 Q376 128 400 140" stroke-width="1.2"/></g>
      <rect y="152" width="400" height="108" fill="url(#${p}riv)"/>
      <path d="M0 158 Q120 150 400 166" stroke="#fff" stroke-opacity=".25" stroke-width="1.5" fill="none"/>
      <path d="M38 64 h8v-6h5v6h8v-6h5v6h8v18h-34z" fill="#c9a98f"/>
      ${houses}
      <rect x="20" y="214" width="46" height="24" rx="5" fill="#f6c431"/><rect x="25" y="219" width="10" height="8" rx="1" fill="#fff6d8"/><rect x="39" y="219" width="10" height="8" rx="1" fill="#fff6d8"/><rect x="53" y="219" width="8" height="8" rx="1" fill="#fff6d8"/>`;
  },
  nz(p) {
    let lupins = '';
    const cols = ['#e86fa8', '#b56fd6', '#f2a0c4', '#fff2f7'];
    for (let i = 0; i < 26; i++) { const x = 6 + i * 9 + (i % 3) * 2, h = 14 + (i * 7) % 12, y = 214 + Math.sin(i) * 6 + (i % 4) * 4;
      lupins += `<rect x="${x}" y="${y - h}" width="5" height="${h}" rx="2.5" fill="${cols[i % 4]}"/>`; }
    return `<defs>${grad(p + 'sky', '#8fd0ec', '#e9f7fb')}${grad(p + 'lake', '#3cc3c4', '#0b7f86')}${grad(p + 'mt', '#8aa8bf', '#5c7f95')}</defs>
      <rect width="400" height="260" fill="url(#${p}sky)"/>
      <path d="M0 150 L60 92 L96 120 L150 58 L206 118 L250 84 L310 132 L356 76 L400 112 V170 H0Z" fill="url(#${p}mt)"/>
      <path d="M150 58 L132 80 L142 78 L150 86 L160 76 L170 80Z M356 76 L341 94 L350 92 L358 98 L367 90 L374 94Z M60 92 L48 104 L58 102 L66 107 L72 101Z" fill="#fff"/>
      <path d="M0 168 Q70 128 140 156 T280 150 T400 160 V180 H0Z" fill="#46707a"/>
      <rect y="172" width="400" height="88" fill="url(#${p}lake)"/>
      <path d="M40 190 H130 M210 200 H330 M90 214 H170" stroke="#fff" stroke-opacity=".3" stroke-width="1.5"/>
      <path d="M0 218 Q80 196 170 214 T260 260 H0Z" fill="#3f8a4f"/>
      ${lupins}
      <path d="M330 260 Q340 200 352 196 Q364 200 372 260Z" fill="#2c6b3d"/>`;
  },
  vietnam(p) {
    const karst = (x, w, h, base, fill) => `<path d="M${x} ${base} C${x + w * .1} ${base - h} ${x + w * .25} ${base - h * 1.05} ${x + w * .45} ${base - h * .98} C${x + w * .7} ${base - h * .9} ${x + w * .85} ${base - h * .5} ${x + w} ${base}Z" fill="${fill}"/>`;
    let lanterns = '';
    [[40, 34, '#d9452b'], [78, 52, '#f2b233'], [116, 28, '#d9452b'], [300, 40, '#f2b233'], [342, 26, '#d9452b']].forEach(([x, len, c]) => {
      lanterns += `<path d="M${x} 0 V${len}" stroke="#5a3a2a" stroke-width="1"/><ellipse cx="${x}" cy="${len + 12}" rx="11" ry="13" fill="${c}"/><rect x="${x - 5}" y="${len - 1}" width="10" height="3" fill="#5a3a2a"/><path d="M${x} ${len + 25} v8" stroke="${c}" stroke-width="2"/>`; });
    return `<defs>${grad(p + 'sky', '#f6ead6', '#cfe7dc')}${grad(p + 'wat', '#9ad3bf', '#2f8f72')}</defs>
      <rect width="400" height="260" fill="url(#${p}sky)"/>
      <circle cx="260" cy="96" r="30" fill="#fff8ea"/>
      ${karst(10, 70, 70, 168, '#b5d4c7')}${karst(150, 60, 84, 168, '#b5d4c7')}${karst(300, 90, 66, 168, '#b5d4c7')}
      ${karst(-20, 90, 96, 172, '#6fae95')}${karst(200, 80, 110, 172, '#6fae95')}${karst(330, 70, 86, 172, '#6fae95')}
      ${karst(70, 110, 124, 176, '#1f7a5e')}${karst(260, 60, 70, 176, '#1f7a5e')}
      <rect y="174" width="400" height="86" fill="url(#${p}wat)"/>
      <path d="M30 196 H110 M180 208 H300 M60 226 H150" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>
      <path d="M232 206 H292 L284 216 H240Z" fill="#4a2e22"/><path d="M252 204 V170 L272 182 L252 194Z M262 204 V176 L280 188 L262 198Z" fill="#d9452b"/>
      ${lanterns}`;
  },
  japan(p) {
    let petals = '';
    for (let i = 0; i < 18; i++) petals += `<circle cx="${12 + (i * 37) % 150}" cy="${10 + (i * 23) % 70}" r="${4 + (i % 3) * 2}" fill="${i % 2 ? '#f9c6cf' : '#fbdbe1'}"/>`;
    return `<defs>${grad(p + 'sky', '#ffcdbf', '#fff1e6')}${grad(p + 'fuji', '#7b97cf', '#4a6fb0')}${grad(p + 'lake', '#9fc2e8', '#3f6db5')}</defs>
      <rect width="400" height="260" fill="url(#${p}sky)"/>
      <circle cx="306" cy="70" r="26" fill="#e8553f"/>
      <path d="M40 170 C110 150 150 100 186 66 Q200 58 214 66 C250 100 290 150 360 170Z" fill="url(#${p}fuji)"/>
      <path d="M186 66 Q200 58 214 66 C224 76 234 86 242 96 L230 92 L220 100 L206 90 L194 100 L180 92 L160 98 C168 86 176 76 186 66Z" fill="#fff"/>
      <path d="M0 168 Q90 140 170 164 T400 156 V182 H0Z" fill="#8fa6cf"/>
      <rect y="176" width="400" height="84" fill="url(#${p}lake)"/>
      <path d="M150 196 H250 M120 212 H210 M240 222 H320" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>
      <g fill="#c93a26"><path d="M286 132 Q330 128 382 132 L380 140 Q330 136 288 140Z"/><rect x="292" y="148" width="84" height="6"/><rect x="300" y="138" width="8" height="122"/><rect x="358" y="138" width="8" height="122"/></g>
      ${petals}`;
  },
  city(p) {
    const bs = [[0, 60, 54], [30, 110, 28], [62, 80, 40], [98, 140, 26], [128, 96, 36], [170, 160, 30], [204, 120, 34], [244, 84, 44], [292, 128, 30], [326, 70, 40], [368, 102, 32]];
    const cols = ['#5d86d8', '#3f6fd6', '#7aa0e6', '#2b62d9'];
    return `<defs>${grad(p + 'sky', '#a8c8ff', '#eef4ff')}${grad(p + 'lake', '#7fb0f2', '#2b62d9')}</defs>
      <rect width="400" height="260" fill="url(#${p}sky)"/>
      <circle cx="320" cy="70" r="22" fill="#fff"/>
      ${bs.map(([x, h, w], i) => `<rect x="${x}" y="${176 - h}" width="${w}" height="${h}" fill="${cols[i % 4]}"/>`).join('')}
      <rect y="176" width="400" height="84" fill="url(#${p}lake)"/>
      <path d="M40 196 H140 M220 206 H340" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>`;
  },
};
let sceneN = 0;
const scene = (region) => `<svg class="scene" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCENES[region](`sc${sceneN++}`)}</svg>`;

/* ---------- quick navigation + things to sort out ---------- */
const shortDay = (date) => new Date(`${date}T12:00`).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
const flagged = (checks, i, date) => checks.some((k) => k.dayIndex === i || (k.kind === 'no-stay' && k.dates.includes(date)));

function jumpBar(days, checks) {
  const today = displayToday();
  return `<div class="jump" role="navigation" aria-label="Jump to a day">${days.map((d, i) => {
    const where = d.stay ? d.stay.place.city ?? d.stay.title : d.missingStay ? 'No hotel' : d.overnightTransit ? 'In transit' : i === days.length - 1 ? 'Home' : cityFor(days, i) ?? '';
    return `<button class="jd${d.date === today ? ' today' : ''}${flagged(checks, i, d.date) ? ' flag' : ''}${d.missingStay ? ' nostay' : ''}" data-jump="${i}">
      <span>${esc(shortDay(d.date))}</span><b>${esc(where)}</b></button>`;
  }).join('')}</div>`;
}

function checkText(k, days) {
  if (k.kind === 'no-stay') {
    const n = k.dates.length;
    return [k.city ? `Nowhere to stay in ${k.city}` : 'Nowhere to stay',
      `${n > 1 ? `${L.formatRange(k.dates[0], k.dates[n - 1])} · ${n} nights` : `${L.formatDay(k.dates[0])} night`} · no hotel or overnight journey booked`, 'lodging'];
  }
  if (k.kind === 'no-transfer') return [`How are you getting to ${k.to}?`, `${L.formatDay(k.date)} · from ${k.from}, with no flight, train or car booked`, 'car'];
  if (k.kind === 'no-flight') return [`No flight for ${L.firstName(k.person)} yet`, `Everyone else has a way there. Forward ${L.firstName(k.person)}’s confirmation, or check it was imported.`, 'flight'];
  return [`Check ${k.title}`, `${L.formatDay(days[k.dayIndex].date)} · read from an email Phantom wasn’t sure about`, 'alert'];
}

function checksCard(days, checks) {
  if (!checks.length) return `<div class="allset">${icon('check')}<span>A bed every night and a way between every city.</span></div>`;
  return `<section class="todo" aria-label="Things to sort out"><div class="todohead"><b>${checks.length === 1 ? '1 thing' : `${checks.length} things`} to sort out</b></div>
    ${checks.map((k) => { const [title, sub, ic] = checkText(k, days);
      return `<button class="todorow" data-jump="${k.dayIndex}"><span class="ico">${icon(ic)}</span><span class="txt"><b>${esc(title)}</b><span class="sec">${esc(sub)}</span></span><span class="go">${icon('next')}</span></button>`; }).join('')}
  </section>`;
}

function jumpTo(i) {
  const screen = $('screen'), el = $(`day-${i}`), bar = screen.querySelector('.jump');
  if (!el) return;
  screen.scrollTop += el.getBoundingClientRect().top - screen.getBoundingClientRect().top - (bar ? bar.offsetHeight : 0) - 4;
  el.querySelector('.box')?.animate?.([{ boxShadow: '0 0 0 3px var(--accent)' }, { boxShadow: '0 0 0 0 transparent' }], { duration: 900 });
  const chip = screen.querySelector(`.jd[data-jump="${i}"]`);
  if (chip) { chip.parentElement.scrollLeft = chip.offsetLeft - 16; screen.querySelectorAll('.jd').forEach((b) => b.classList.toggle('on', b === chip)); }
}

/* ---------- from your Gmail (suggested until someone adds them) ---------- */
function mailRow(it, withTrip) {
  const r = it.reservation, d = L.datePart(r.start.local);
  const where = it.trip ? `Looks like part of ${esc(it.trip.name)}` : 'Not part of any trip yet';
  return `<div class="mailrow"><span class="ico">${icon(r.kind)}</span>
    <span class="txt"><b>${esc(r.title)}</b><span class="sec">${esc(L.formatDay(d))}${r.provider ? ` · ${esc(r.provider)}` : ''}</span>
      ${withTrip ? `<span class="hint">${where}</span>` : ''}
      <span class="acts"><button class="btn sm primary" data-accept-mail="${esc(r.id)}">${icon('plus')}${it.trip ? (withTrip ? 'Add to trip' : 'Add to this trip') : 'Start a trip'}</button>
      <button class="btn sm" data-dismiss-mail="${esc(r.id)}">${it.trip && !withTrip ? 'Not this trip' : 'Dismiss'}</button></span></span></div>`;
}

function gmailCard(c) {
  const items = inbox(data().trips).filter((it) => it.trip?.id === c.trip.id);
  if (!items.length) return '';
  return `<section class="mail" aria-label="From your Gmail"><div class="mailhead"><b>From your Gmail</b><span class="sec">Only you can see these until you add them${c.group ? ' for everyone' : ''}.</span></div>
    ${items.map((it) => mailRow(it, false)).join('')}</section>`;
}

function acceptMail(id) {
  const { trips, all } = data(), it = inbox(trips).find((x) => x.reservation.id === id);
  if (!it) return;
  const byId = Object.fromEntries(all.map((r) => [r.id, r]));
  const group = it.trip ? tripGroup(it.trip, byId) : null;
  set({ accepted: { ...S.accepted, [id]: { group } } });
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
  const people = L.tripPeople(trip.reservationIds.map((id) => byId[id]));
  const who = people.find((p) => p === S.who[trip.id]) ?? null;
  // One person's view: only their bookings (and shared ones), over the days they're there.
  let view = trip;
  if (who) {
    // Their own flights bound their stay when there are any (a friend leaving early skips the shared last hotel).
    let ids = trip.reservationIds.filter((id) => L.isFor(byId[id], who));
    const span = (list) => list.flatMap((id) => [byId[id].start.local, (byId[id].end ?? byId[id].start).local].map(L.datePart)).sort();
    const legs = ids.filter((id) => ['flight', 'train'].includes(byId[id].kind) && byId[id].travelers?.length);
    const d = span(legs.length >= 2 ? legs : ids), from = d[0], to = d[d.length - 1];
    const leave = legs.length >= 2 ? legs.map((id) => L.datePart(byId[id].start.local)).sort().pop() : '9999';
    ids = ids.filter((id) => { const r = byId[id], a = L.datePart(r.start.local);
      return a <= to && L.datePart((r.end ?? r.start).local) >= from && !(r.kind === 'lodging' && a >= leave); });
    if (ids.length) view = { ...trip, reservationIds: ids, startDate: from, endDate: to };
  }
  const items = view.reservationIds.map((id) => byId[id]);
  return { all, trips, trip, view, byId, items, people, who, group: tripGroup(trip, byId), days: L.buildTimeline(view, all) };
}

function whoBar(c) {
  if (c.people.length < 2) return '';
  const chip = (p, label) => `<button class="chip" data-who="${esc(p ?? '')}" aria-pressed="${c.who === p}">${esc(label)}</button>`;
  return `<div class="whobar" role="group" aria-label="Show the itinerary for"><span class="sec">${icon('people')}</span>
    ${chip(null, 'Everyone')}${c.people.map((p) => chip(p, L.firstName(p))).join('')}</div>`;
}

function removedList(c) {
  const t = c.trip, gone = rawAll().filter((r) => S.removed.includes(r.id) && L.datePart(r.start.local) >= L.addDays(t.startDate, -1) && L.datePart(r.start.local) <= L.addDays(t.endDate, 1));
  if (!gone.length) return '';
  return `<details class="removed"><summary>${plural(gone.length, 'item')} removed from this trip</summary>
    ${gone.map((r) => `<div><span class="txt"><b>${esc(r.title)}</b><span class="sec">${esc(L.formatDay(L.datePart(r.start.local)))}</span></span><button class="btn sm" data-restore="${esc(r.id)}">Restore</button></div>`).join('')}
    <p class="faint">Removed items stay off the trip and your calendar, even when Gmail is scanned again.</p></details>`;
}

function timelineView() {
  const c = tripContext();
  if (!c) return emptyView();
  const { trip, items, days, byId } = c;
  const ideas = S.hideIdeas ? [] : suggestionsFor(c);
  const region = regionFor(trip, byId);
  const nights = L.daysBetween(trip.startDate, trip.endDate);
  const checks = L.tripChecks(days, c.all);
  return `
    <div class="hero">${scene(region)}${REGIONS[region].label ? `<span class="place">${esc(REGIONS[region].label)}</span>` : ''}
      <div class="cap">
      ${whenBadge(trip)}
      ${S.editing ? `<input class="title-input" id="rename" value="${esc(trip.name)}" aria-label="Trip name">`
        : `<button class="title-btn" id="title" title="Rename trip"><h1>${esc(trip.name)}</h1></button>`}
      <span class="when">${L.formatRange(trip.startDate, trip.endDate)} · ${plural(nights, 'night')}${c.people.length > 1 ? ` · ${c.people.length} travellers` : ''}</span>
    </div></div>
    ${whoBar(c)}
    ${jumpBar(days, checks)}
    ${gmailCard(c)}
    ${checksCard(days, checks)}
    ${ideasCard(c, ideas)}
    ${days.map((d, i) => dayBlock(d, i, days, byId, ideas.filter((sg) => sg.dayIndex === i), c)).join('')}
    ${removedList(c)}`;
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
  drawRoute(svg, L.dayStops(days, i, c.all), S.mapSel);
}

function drawRoute(svg, stops, selKey, H = 300) {
  const W = svg.clientWidth || 360, pad = 40;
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
  const nums = stops.map((st) => (st.isStay || st.end ? 0 : ++n));
  stops.forEach((st, j) => {
    const [x, y] = pt[j];
    const sel = selKey === st.key ? ' sel' : '';
    pins += st.end && !st.isStay
      ? `<g class="pin end" transform="translate(${x},${y})"><circle r="5"/></g>`
      : st.isStay
      ? `<g class="pin stay${sel}" transform="translate(${x},${y})"><rect x="-11" y="-11" width="22" height="22" rx="6"/><path transform="translate(-7,-7) scale(.58)" d="${P.lodging}"/></g>`
      : `<g class="pin${sel}" transform="translate(${x},${y})"><circle r="11"/><text>${nums[j]}</text></g>`;
  });

  // Labels: selected stop first, then stays, then the rest; a label is dropped rather than drawn over
  // a pin or another label (the list under the map always names every stop).
  const boxes = pt.map(([x, y]) => [x - 12, y - 12, x + 12, y + 12]);
  const hits = (b) => b[0] < 4 || b[2] > W - 4 || boxes.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
  const order = stops.map((_, j) => j).sort((a, b) => rank(a) - rank(b));
  function rank(j) { return selKey === stops[j].key ? 0 : stops[j].isStay ? 1 : 2; }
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


/* ---------- walking tour ---------- */
function currentTour() {
  const c = tripContext();
  if (!c || !S.tour) return null;
  const tr = L.tourFor(c.days, S.tour.day, c.all, S.tour.plan);
  return tr ? { ...tr, c } : null;
}

function fitNote(tr) {
  const p = tr.plan, need = tr.walkMinutes + tr.visitMinutes;
  const pace = `About ${dur(need)} at an easy pace, counting time at each stop.`;
  if (p.part === 'anytime' && !p.durationHours) return `${pace} No set time, so go whenever suits you.`;
  if (need <= tr.budgetMinutes) return `${pace} ${p.part === 'full-day' ? 'Plenty of time for a full day.' : `Fits in your ~${dur(tr.budgetMinutes)}.`}`;
  return `${pace} That’s more than your ~${dur(tr.budgetMinutes)}, so do what you can. Anything you skip stays on your list.`;
}

function storyBlock(g) {
  return `<div class="story">${g.story.map((t) => `<p>${esc(t)}</p>`).join('')}
    ${g.lookFor?.length ? `<div><div class="label">Look for</div><ul>${g.lookFor.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
    ${g.tip ? `<div class="tip"><b>Tip</b> ${esc(g.tip)}</div>` : ''}</div>`;
}

function tourStop(t, n, plan) {
  const s = t.sight, g = t.guide, key = `${plan.id}:${s.id}`;
  const open = S.story.includes(key), speaking = S.speaking === key;
  let actions;
  if (g) {
    actions = `<button class="btn sm" data-story="${esc(key)}" aria-expanded="${open}">${icon('book')}${open ? 'Hide story' : 'Read the story'}</button>
      ${tts ? `<button class="btn sm" data-listen="${esc(key)}" aria-pressed="${speaking}">${icon(speaking ? 'stop' : 'speaker')}${speaking ? 'Stop' : 'Listen'}</button>` : ''}`;
  } else if (S.writing === key) {
    actions = `<span class="sec writing">Writing a guide…</span>`;
  } else if (sample) {
    actions = `<button class="btn sm" data-write="${esc(key)}">${icon('spark')}Write a guide</button>`;
  } else {
    actions = `<span class="faint" style="font-size:13px">No guide for this place yet.</span>`;
  }
  const byClaude = g && !L.guideFor({ name: s.name });
  return `<div class="tstop${s.done ? ' visited' : ''}">
    <span class="num">${s.done ? icon('check') : n}</span>
    <div class="tbody">
      <div class="thead"><b>${esc(s.name)}</b>
        <button class="visit" role="checkbox" aria-checked="${!!s.done}" data-check="${esc(key)}">${s.done ? 'Visited' : 'Mark visited'}</button></div>
      ${g ? `<span class="sec">${esc(g.blurb)}</span>` : ''}
      <span class="faint" style="font-size:12px">~${dur(t.visitMinutes)} here${byClaude ? ' · guide written by Claude' : ''}</span>
      ${S.guideErr?.key === key && S.guideErr.msg ? `<span class="err">${esc(S.guideErr.msg)}</span>` : ''}
      <div class="tbtns">${actions}</div>
      ${open && g ? storyBlock(g) : ''}
    </div></div>`;
}

function tourView() {
  const tr = currentTour();
  if (!tr) { S.tour = null; return timelineView(); }
  const p = tr.plan, day = tr.c.days[S.tour.day];
  const when = L.timePart(p.start.local) ? L.formatTime(L.timePart(p.start.local)) : PART_SHORT[p.part] ?? '';
  const visited = p.sights.filter((x) => x.done).length;
  const first = tr.stops[0];
  const walkPts = [...(tr.from && first?.legIn?.walk ? [tr.from] : []), ...tr.stops];
  const url = L.walkingUrl(walkPts);
  let body = '';
  if (tr.from && first?.legIn) {
    body += `<div class="leg">${icon(first.legIn.walk ? 'walk' : 'transit')}<span>From <b>${esc(tr.from.name)}</b> · ${legText(first.legIn)}</span></div>`;
  }
  tr.stops.forEach((t, j) => {
    if (j > 0) body += `<div class="leg">${icon(t.legIn.walk ? 'walk' : 'transit')}<span>${legText(t.legIn)}</span></div>`;
    body += tourStop(t, j + 1, p);
  });
  if (tr.to && tr.legOut) body += `<div class="leg">${icon(tr.legOut.walk ? 'walk' : 'transit')}<span>Then <b>${esc(tr.to.name)}</b> · ${legText(tr.legOut)}</span></div>`;
  const unplaced = tr.unplaced.map((s) => tourStop({ sight: s, guide: L.guideFor(s), visitMinutes: 30 }, '·', p)).join('');
  return `
    <button class="backlink" id="tour-back">${icon('back')}Timeline</button>
    <div style="display:flex;flex-direction:column;gap:6px">
      <span class="sec" style="font-size:13px">${esc(L.formatDay(day.date))}${when ? ` · ${esc(when)}` : ''}</span>
      <h1>${esc(p.title)}</h1>
      <span class="sec">${esc(fitNote(tr))}</span>
    </div>
    <div class="stats">${[['Stops', tr.stops.length], ['On foot', tr.stops.length > 1 ? kmText(tr.walkKm) : '—'], ['Walking', tr.stops.length > 1 ? dur(tr.walkMinutes) : '—'],
      ['Visited', `${visited}<span class="faint" style="font-weight:400">/${p.sights.length}</span>`]].map(([k, v]) => `<div><b>${v}</b><span>${k}</span></div>`).join('')}</div>
    ${tr.stops.length ? `<div class="mapbox"><svg class="map" id="tourmap" style="height:240px" role="img" aria-label="Walking route"></svg>
      <div class="mapfoot"><span class="sec">Shortest walking order</span>
        ${url ? `<a class="btn sm" href="${esc(url)}" target="_blank" rel="noopener">Walking directions ${icon('arrow')}</a>` : ''}</div></div>` : ''}
    <div class="tour">${body}</div>
    ${unplaced ? `<div class="label">No location yet, so not on the route</div><div class="tour">${unplaced}</div>` : ''}
    <div class="unmapped">Didn’t get to everything? That’s fine: unvisited sights stay on your list.</div>`;
}

function drawTourMap() {
  const svg = $('tourmap'), tr = currentTour();
  if (!svg || !tr) return;
  const stops = tr.stops.map((t) => ({ key: `${tr.plan.id}:${t.sight.id}`, name: t.sight.name, lat: t.lat, lng: t.lng }));
  if (tr.from && tr.stops[0]?.legIn?.walk) stops.unshift({ ...tr.from, key: 'from', end: true });
  if (tr.to && tr.legOut?.walk) stops.push({ ...tr.to, key: 'to', end: true });
  drawRoute(svg, stops, null, 240);
}

/* ---------- Claude: guides and area suggestions ---------- */
const GUIDE_SHAPE = `"guide": {"blurb": one sentence on why it matters, "story": [2 or 3 short paragraphs of history and context, written to be read on the spot], "lookFor": [1 to 3 specific details to look for there], "tip": one practical tip, "visitMinutes": typical minutes spent there}`;
const ACCURACY = 'Write like a good walking-tour guide: warm, concrete, plain English. Use only facts you are confident are true; leave out dates, names or numbers you are not sure of rather than guessing.';

function cleanGuide(g) {
  const str = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
  const arr = (v, k, n) => (Array.isArray(v) ? v.map((x) => str(x, n)).filter(Boolean).slice(0, k) : []);
  const story = arr(g?.story, 4, 900);
  if (!story.length) return null;
  return { blurb: str(g.blurb, 240) || story[0].slice(0, 160), story, lookFor: arr(g.lookFor, 3, 240), tip: str(g.tip, 300) || undefined,
    visitMinutes: Math.min(240, Math.max(5, Math.round(+g.visitMinutes || 30))) };
}

const errText = (e, fallback) => (e?.code === 'rate_limited' ? 'Too many requests. Try again in a minute.' : e?.code === 'not_granted' ? '' : e?.message || fallback);

async function writeGuide(key) {
  const tr = currentTour();
  const s = tr?.plan.sights.find((x) => `${tr.plan.id}:${x.id}` === key);
  if (!s || !sample) return;
  const city = cityFor(tr.c.days, S.tour.day) ?? '';
  set({ writing: key, guideErr: null });
  try {
    const out = await sample.json(`Write a short walking-tour guide entry for "${s.name}"${city ? ` in ${city}` : ''}. ${ACCURACY}
Reply with JSON only, shaped as {${GUIDE_SHAPE}}.`, { modelTier: 'default' });
    const g = cleanGuide(out?.guide ?? out);
    if (!g) throw { message: 'The guide came back empty. Try again.' };
    set({ guides: { ...S.guides, [gk(s.name)]: g }, writing: null, story: [...S.story, key] });
  } catch (e) {
    if (e?.code === 'not_granted') sample = null;
    set({ writing: null, guideErr: { key, msg: errText(e, 'Couldn’t write a guide.') } });
  }
}

async function suggestArea() {
  const sh = S.sheet, area = sh.title.trim();
  if (!sample || !area) return;
  set({ sheet: { ...sh, loading: true, err: null } });
  const time = sh.part === 'full-day' ? 'a full day' : sh.hours ? `about ${sh.hours} hours` : 'a few hours';
  try {
    const out = await sample.json(`A traveler staying in ${sh.city || 'this city'} wants to explore: "${area}". They have ${time} and will go on foot.
Suggest 3 to 6 real sights in that area that make a good walk together, each within walking distance of the next. ${ACCURACY}
Give coordinates accurate to about 100 metres.
Reply with JSON only, shaped as {"sights": [{"name": common English name, "lat": number, "lng": number, ${GUIDE_SHAPE}}]}.`, { modelTier: 'default' });
    const got = (Array.isArray(out?.sights) ? out.sights : []).filter((x) => typeof x?.name === 'string' && x.name.trim()).slice(0, 8);
    if (!got.length) throw { message: 'No sights came back. Try describing the area differently.' };
    const now = Date.now().toString(36);
    const have = new Set(S.sheet.picked.map((p) => gk(p.name)));
    const picked = got.filter((x) => !have.has(gk(x.name))).map((x, i) => {
      const ok = Number.isFinite(+x.lat) && Number.isFinite(+x.lng) && Math.abs(+x.lat) <= 90 && Math.abs(+x.lng) <= 180;
      return { id: `ai_${now}_${i}`, name: x.name.trim().slice(0, 80), lat: ok ? +x.lat : undefined, lng: ok ? +x.lng : undefined, guide: cleanGuide(x.guide) ?? undefined, ai: true };
    });
    set({ sheet: { ...S.sheet, loading: false, picked: [...S.sheet.picked, ...picked] } });
  } catch (e) {
    if (e?.code === 'not_granted') sample = null;
    set({ sheet: { ...S.sheet, loading: false, err: errText(e, 'Couldn’t get suggestions.') || null } });
  }
}

function listen(key) {
  if (!tts) return;
  if (S.speaking === key) { tts.stop(); return set({ speaking: null }); }
  const tr = currentTour();
  const s = tr?.plan.sights.find((x) => `${tr.plan.id}:${x.id}` === key);
  const g = s && L.guideFor(s);
  if (!g) return;
  const lines = [`${s.name}. ${g.blurb}`, ...g.story, g.lookFor?.length ? `Look for ${g.lookFor.join('; ')}.` : '', g.tip ? `A tip: ${g.tip}` : '']
    .filter(Boolean).map((t) => ({ text: t.slice(0, 1900) }));
  set({ speaking: key });
  tts.speak(lines).catch(() => {}).finally(() => { if (S.speaking === key) set({ speaking: null }); });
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
      <span class="thumb">${scene(regionFor(t, byId))}</span><span class="info">
      <span class="top"><b>${esc(t.name)}</b>${ongoing ? '<span class="badge live">Now</span>' : until > 0 ? `<span class="mono sec">in ${until}d</span>` : ''}</span>
      <span class="sec">${L.formatRange(t.startDate, t.endDate)} · ${plural(nights, 'night')}</span>
      ${tripGroup(t, byId) ? `<span class="shared">${icon('people')}Shared with ${esc(L.peopleLabel(GROUPS[tripGroup(t, byId)].members.filter((p) => p !== S.me)))}</span>` : ''}
      <span class="top"><span class="kinds">${kinds.map((k) => icon(k)).join('')}</span>${items.some((r) => r.confidence === 'heuristic') ? '<span class="review">Needs review</span>' : ''}</span></span>
    </button>`;
  };
  const up = trips.filter((t) => t.endDate >= today), past = trips.filter((t) => t.endDate < today).reverse();
  const mail = inbox(trips);
  return `<h1>Trips</h1>
    ${mail.length ? `<section class="mail" aria-label="From your Gmail"><div class="mailhead"><b>From your Gmail · ${mail.length}</b><span class="sec">Found in your inbox. Nothing goes on a trip until you add it, and only you see these.</span></div>
      ${mail.map((it) => mailRow(it, true)).join('')}</section>` : ''}
    ${!trips.length ? `<p class="sec" style="margin:0">Trips appear here automatically once confirmations are imported from Gmail.</p>` : ''}
    ${up.length ? `<div class="label">Upcoming</div><div class="list">${up.map(row).join('')}</div>` : ''}
    ${past.length ? `<div class="label">Past</div><div class="list">${past.map(row).join('')}</div>` : ''}`;
}

function prefsView() {
  const { all } = data();
  const kvs = (rows) => `<div class="kvs">${rows.map(([k, v]) => `<div><span class="sec">${k}</span><span class="mono">${v}</span></div>`).join('')}</div>`;
  return `<h1>Settings</h1>
    <div class="card"><div class="main"><h2>Google account</h2>
      <span class="sec">Signed in as ${esc(S.me)}. Phantom reads confirmation emails (read-only) and writes only to its own “Trips (Phantom)” calendar. Bookings it finds stay private to you until you add them to a trip.</span></div>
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
  S.sheet = { date: day.date, city: cityFor(c.days, dayIndex), part: 'anytime', time: '10:00', hours: '', picked: [], title: '', custom: '', loading: false, err: null };
  render();
}

function sheetView() {
  const sh = S.sheet;
  const parts = [['anytime', 'Anytime'], ['morning', 'Morning'], ['afternoon', 'Afternoon'], ['evening', 'Evening'], ['full-day', 'Full day'], ['time', 'Set time']];
  const c = tripContext();
  const planned = new Set(c.items.filter((r) => r.kind === 'sights').flatMap((r) => r.sights.map((x) => gk(x.name))));
  const booked = c.items.filter((r) => r.kind !== 'sights').map((r) => gk(r.title)).join(' | ');
  const fits = new Map(suggestionsFor(c).filter((sg) => sg.date === sh.date).map((sg) => [sg.area.id, sg]));
  const areas = cityAreas(sh.city).map((a) => ({ ...a, open: a.sights.filter((x) => !planned.has(gk(x.name))), fit: fits.get(a.id) }))
    .filter((a) => a.open.length >= Math.min(2, a.sights.length) && !(a.skipIfBooked ?? []).some((w) => booked.includes(gk(w))))
    .sort((a, b) => !!b.fit - !!a.fit);
  const seen = new Set();
  const suggestions = cityAreas(sh.city).flatMap((a) => a.sights).filter((x) => !seen.has(gk(x.name)) && seen.add(gk(x.name))).map((x) => ({ id: `a:${x.name}`, ...x }));
  const pickedIds = new Set(sh.picked.map((p) => p.id));
  const ideasHtml = areas.length
    ? `<div class="field"><span class="fl">Ideas for ${esc(sh.city)}</span><div class="areas">${areas.map((a) => `<button class="area" data-use-area="${esc(a.id)}" aria-pressed="${sh.areaId === a.id}">
        <span class="top"><b>${esc(a.name)}</b><span class="faint">${a.fullDay ? 'Day trip' : `~${a.hours} h`}</span></span>
        ${a.fit ? `<span class="why">Fits your free ${a.fit.part === 'full-day' ? 'day' : esc(a.fit.part)}</span>` : ''}
        <span class="sec">${esc(a.blurb)}</span><span class="faint" style="font-size:12px">${esc(a.open.map((x) => x.name).join(' · '))}</span></button>`).join('')}</div></div>
      <div class="or">or plan your own</div>`
    : sh.city && sample ? `<div class="card ideas"><div class="main"><b>No ideas for ${esc(sh.city)} yet</b><span class="sec">Claude can put some together once; they’re saved for this city.</span>
        ${S.ideasErr?.city === sh.city ? `<span class="err">${esc(S.ideasErr.msg)}</span>` : ''}</div>
        <div class="foot"><span></span><button class="btn sm primary" data-city-ideas="${esc(sh.city)}" ${S.ideasLoading ? 'disabled' : ''}>${icon('spark')}${S.ideasLoading === sh.city ? 'Getting ideas…' : 'Get ideas'}</button></div></div>` : '';
  return `<header><h2 id="sheet-t">Add sights · ${esc(L.formatDay(sh.date))}</h2><button class="x" id="sh-close" aria-label="Close">${icon('x')}</button></header>
    <div class="content">
      ${ideasHtml}
      <div class="field"><label for="sh-title">Area or theme</label>
        <input class="input" id="sh-title" placeholder="e.g. Eastern ${esc(sh.city ?? 'old town')}, or two neighbourhoods" value="${esc(sh.title)}" autocomplete="off">
        ${sample ? `<button class="btn sm suggest" id="sh-suggest" ${sh.title.trim() && !sh.loading ? '' : 'disabled'}>${icon('spark')}${sh.loading ? 'Finding sights…' : 'Suggest sights for this area'}</button>` : ''}
        ${sh.err ? `<span class="err">${esc(sh.err)}</span>` : ''}</div>
      <div class="field"><span class="fl">When</span>
        <div class="segs" role="group" aria-label="When">${parts.map(([v, l]) => `<button data-part="${v}" aria-pressed="${sh.part === v}">${l}</button>`).join('')}</div></div>
      ${sh.part === 'full-day' ? '' : `<div class="row2">
        ${sh.part === 'time' ? `<div class="field" style="flex:1"><label for="sh-time">Start</label><input class="input" type="time" id="sh-time" value="${esc(sh.time)}"></div>` : ''}
        <div class="field" style="flex:1"><label for="sh-hours">About how long</label>
          <select class="input" id="sh-hours"><option value="" ${sh.hours === '' ? 'selected' : ''}>Not sure</option>${[1, 1.5, 2, 3, 4, 5, 6].map((h) => `<option value="${h}" ${sh.hours !== '' && +sh.hours === h ? 'selected' : ''}>${h} ${h === 1 ? 'hour' : 'hours'}</option>`).join('')}</select></div>
      </div>`}
      <div class="field"><span class="fl">Sights${sh.picked.length ? ` · ${sh.picked.length}` : ''}</span>
        ${sh.picked.length ? `<div class="picked">${sh.picked.map((p) => `<div><span>${esc(p.name)}${p.ai ? ' <span class="faint" style="font-size:12px">· suggested</span>' : ''}${p.lat == null ? ' <span class="faint" style="font-size:12px">· no location</span>' : ''}</span><button class="x" data-unpick="${esc(p.id)}" aria-label="Remove ${esc(p.name)}">${icon('x')}</button></div>`).join('')}</div>` : ''}
        <div class="row2"><input class="input" id="sh-custom" placeholder="Add a place…" value="${esc(sh.custom)}" autocomplete="off"><button class="btn" id="sh-add-custom">Add</button></div>
        ${suggestions.length ? `<span class="faint" style="font-size:12px;margin-top:4px">Suggestions in ${esc(sh.city)}</span>
          <div class="chips">${suggestions.map((s) => `<button class="chip" data-pick="${esc(s.id)}" aria-pressed="${pickedIds.has(s.id)}">${icon(pickedIds.has(s.id) ? 'check' : 'plus')}${esc(s.name)}</button>`).join('')}</div>` : ''}
      </div>
      ${sh.picked.some((p) => p.ai) ? '<span class="faint" style="font-size:12px">Suggested by Claude. Check opening hours before you go.</span>' : ''}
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
    durationHours: sh.part === 'full-day' || sh.hours === '' ? undefined : +sh.hours,
    start: { local: fixed ? `${sh.date}T${sh.time || '10:00'}` : sh.date },
    sights: sh.picked.map((p) => ({ id: p.id, name: p.name, guide: p.guide, place: p.lat != null ? { name: p.name, lat: p.lat, lng: p.lng } : undefined })),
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
  const { trips, all } = data();
  const trip = selected(trips);
  applyTheme(regionFor(trip, Object.fromEntries(all.map((r) => [r.id, r]))));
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
    const n = b.dataset.tab === 'trips' ? inbox(trips).length : 0;
    b.innerHTML = `<span class="navi">${icon(ic)}${n ? `<span class="dot" aria-label="${n} new from Gmail">${n}</span>` : ''}</span>${name}`;
    b.dataset.tab === S.tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
  });
  $('me-mei').setAttribute('aria-pressed', String(S.me === 'Mei Lin'));
  $('me-sam').setAttribute('aria-pressed', String(S.me === 'Sam Park'));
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
    else if (!wasOpen) { sheet.querySelector('.area, #sh-title')?.focus({ preventScroll: true }); sheet.querySelector('.content').scrollTop = 0; }
  }
}

function render() {
  const screen = $('screen');
  const view = S.tab + S.tripId + (S.tab === 'map' ? S.mapDay : '') + (S.tour ? S.tour.plan : '');
  const keep = screen.dataset.view === view ? screen.scrollTop : 0;
  screen.innerHTML = S.tour ? tourView() : S.tab === 'trips' ? tripsView() : S.tab === 'prefs' ? prefsView() : S.tab === 'map' ? mapView() : timelineView();
  screen.dataset.view = view;
  screen.scrollTop = keep;
  chrome();
  if (S.tour) drawTourMap();
  else if (S.tab === 'map') {
    drawMap();
    const sel = screen.querySelector('.dbtn[aria-pressed=true]');
    if (sel) sel.parentElement.scrollLeft = sel.offsetLeft - 16;
  }
  if (S.editing) { const i = $('rename'); i.focus(); i.select(); }
  const todayEl = screen.querySelector('.day.today');
  const key = S.mode + S.tripId;
  if (S.tab === 'timeline' && !S.tour && todayEl && lastScrolled !== key) { lastScrolled = key; jumpTo(+todayEl.id.slice(4)); }
  window.claude?.hot?.snapshot?.(snap);
}

function dialog(title, body, actions) {
  $('dlg-t').textContent = title;
  $('dlg-b').textContent = body;
  $('dlg-a').innerHTML = actions.map((a, i) => `<button data-i="${i}" class="btn sm ${a.cls ?? ''}">${esc(a.text)}</button>`).join('');
  $('dlg-a').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; $('scrim').classList.remove('open'); actions[b.dataset.i].run?.(); };
  $('scrim').classList.add('open');
  $('dlg-a').querySelector('button:last-child').focus();
}

const snap = () => ({ ...S, editing: false, menu: false, speaking: null, writing: null, ideasLoading: null, sheet: S.sheet && { ...S.sheet, loading: false } });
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
      const item = cityAreas(sh.city).flatMap((a) => a.sights).find((x) => `a:${x.name}` === id);
      return set({ sheet: { ...sh, picked: has ? sh.picked.filter((p) => p.id !== id) : [...sh.picked, { id, name: item.name, lat: item.lat, lng: item.lng }] } });
    }
    const un = t.closest('[data-unpick]'); if (un) return set({ sheet: { ...S.sheet, picked: S.sheet.picked.filter((p) => p.id !== un.dataset.unpick) } });
    if (t.closest('#sh-add-custom')) return addCustom();
    if (t.closest('#sh-save')) return saveSheet();
    if (t.closest('#sh-suggest')) return suggestArea();
    const ua = t.closest('[data-use-area]');
    if (ua) {
      const a = cityAreas(S.sheet.city).find((x) => x.id === ua.dataset.useArea);
      const planned = new Set(tripContext().items.filter((r) => r.kind === 'sights').flatMap((r) => r.sights.map((x) => gk(x.name))));
      const open = a.sights.filter((x) => !planned.has(gk(x.name)));
      const fit = suggestionsFor(tripContext()).find((sg) => sg.date === S.sheet.date && sg.area.id === a.id);
      return set({ sheet: { ...S.sheet, areaId: a.id, title: a.name, part: fit?.part ?? (a.fullDay ? 'full-day' : a.parts[0]), hours: a.fullDay ? '' : String(a.hours),
        picked: open.map((x) => ({ id: `a:${x.name}`, name: x.name, lat: x.lat, lng: x.lng })) } });
    }
    const ci = t.closest('[data-city-ideas]'); if (ci) return getCityIdeas(ci.dataset.cityIdeas);
    return;
  }

  if (t.closest('#crumb')) return set({ menu: !S.menu });
  const tab = t.closest('nav button'); if (tab) { stopSpeaking(); return set({ tab: tab.dataset.tab, editing: false, menu: false, tour: null }); }
  if (t.closest('#tour-back')) { stopSpeaking(); return set({ tour: null }); }
  const ac = t.closest('[data-accept]'); if (ac) return acceptIdeas([ac.dataset.accept]);
  const nx = t.closest('[data-next]'); if (nx) return set({ dismissed: [...S.dismissed, nx.dataset.next] });
  const sk = t.closest('[data-skip]'); if (sk) return set({ skipSlots: [...S.skipSlots, sk.dataset.skip] });
  if (t.closest('#ideas-all')) return acceptIdeas(suggestionsFor(tripContext()).map((sg) => sg.key));
  if (t.closest('#ideas-toggle')) return set({ hideIdeas: !S.hideIdeas });
  const whoB = t.closest('[data-who]'); if (whoB) { const tr = tripContext().trip; return set({ who: { ...S.who, [tr.id]: whoB.dataset.who || null } }); }
  const fb = t.closest('[data-for]');
  if (fb) {
    const [id, p] = fb.dataset.for.split('|'), c = tripContext(), r = c.byId[id];
    const cur = c.people.filter((x) => L.isFor(r, x)), next = cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p];
    if (!next.length) return; // someone has to be on it; use Remove instead
    return set({ trav: { ...S.trav, [id]: next.length === c.people.length ? [] : c.people.filter((x) => next.includes(x)) } });
  }
  const rs = t.closest('[data-restore]'); if (rs) return set({ removed: S.removed.filter((x) => x !== rs.dataset.restore) });
  const jb = t.closest('[data-jump]'); if (jb) return jumpTo(+jb.dataset.jump);
  const ci = t.closest('[data-city-ideas]'); if (ci) return getCityIdeas(ci.dataset.cityIdeas);
  const tb = t.closest('[data-tour]'); if (tb) return set({ tour: { plan: tb.dataset.tour, day: +tb.dataset.day }, story: [] });
  const sb = t.closest('[data-story]'); if (sb) { const k = sb.dataset.story; return set({ story: S.story.includes(k) ? S.story.filter((x) => x !== k) : [...S.story, k] }); }
  const lb = t.closest('[data-listen]'); if (lb) return listen(lb.dataset.listen);
  const wb = t.closest('[data-write]'); if (wb) return writeGuide(wb.dataset.write);
  if (t.closest('#me-mei')) return set({ me: 'Mei Lin', tripId: null, tour: null, mapDay: null });
  if (t.closest('#me-sam')) return set({ me: 'Sam Park', tripId: null, tour: null, mapDay: null });
  const acc = t.closest("[data-accept-mail]"); if (acc) return acceptMail(acc.dataset.acceptMail);
  const dm = t.closest('[data-dismiss-mail]'); if (dm) return set({ dismissedMail: [...S.dismissedMail, dm.dataset.dismissMail] });
  if (t.closest('#m-before')) return set({ mode: 'before', tripId: null, mapDay: null, tour: null });
  if (t.closest('#m-during')) return set({ mode: 'during', tripId: null, mapDay: null, tour: null });
  const mi = t.closest('[data-trip]'); if (mi) return set({ tripId: mi.dataset.trip, open: [], menu: false, mapDay: null, mapSel: null, tour: null });
  const ot = t.closest('[data-open-trip]'); if (ot) return set({ tripId: ot.dataset.openTrip, tab: 'timeline', open: [], mapDay: null });
  if (t.closest('#title')) return set({ editing: true });
  if (t.closest('#demo')) return set({ cleared: false, removed: [], added: [], done: {}, guides: {}, tab: 'timeline', tour: null, dismissed: [], skipSlots: [], hideIdeas: false, cityIdeas: {} });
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
    const shared = r && groupOf(r);
    return dialog('Remove from trip?', `“${r?.title}” comes off this trip${shared ? ' for everyone on it' : ''} and off calendars, and won’t be suggested again from Gmail. You can restore it from the bottom of the trip.`, [{ text: 'Cancel' }, { text: 'Remove', cls: 'danger', run: () => set({ removed: [...S.removed, rm.dataset.remove] }) }]);
  }
  if (t.closest('a, .details')) return;
  const row = t.closest('[data-entry]');
  if (row) { const k = row.dataset.entry; return set({ open: S.open.includes(k) ? S.open.filter((x) => x !== k) : [...S.open, k] }); }
});

document.addEventListener('input', (e) => {
  if (!S.sheet) return;
  const map = { 'sh-time': 'time', 'sh-hours': 'hours', 'sh-title': 'title', 'sh-custom': 'custom' };
  const k = map[e.target.id];
  if (!k) return;
  S.sheet = { ...S.sheet, [k]: e.target.value };
  if (k === 'title' && $('sh-suggest')) $('sh-suggest').disabled = !S.sheet.title.trim() || S.sheet.loading;
  window.claude?.hot?.snapshot?.(snap);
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
const ro = new ResizeObserver(() => { if (S.tour) drawTourMap(); else if (S.tab === 'map') drawMap(); });
ro.observe($('screen'));

const now = new Date();
$('clock').textContent = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')}`;

function stopSpeaking() { if (S.speaking && tts) { tts.stop(); S.speaking = null; } }
const start = (saved) => { if (saved && saved.tab) S = { ...S, ...saved, editing: false, menu: false, speaking: null, writing: null, ideasLoading: null }; render(); };
// Light up Claude features once the platform answers (null where they aren't available).
window.claude?.use?.('sample').then((x) => { sample = x; render(); }, () => {});
window.claude?.use?.('tts').then((x) => {
  tts = x;
  tts?.onState?.(({ state }) => { if (state === 'idle' && S.speaking) set({ speaking: null }); });
  render();
}, () => {});
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
