"use strict";
var PhantomLib = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // prototype/lib-entry.ts
  var lib_entry_exports = {};
  __export(lib_entry_exports, {
    AREAS: () => AREAS,
    DAY_PARTS: () => DAY_PARTS,
    addDays: () => addDays,
    bestOrder: () => bestOrder,
    buildTimeline: () => buildTimeline,
    currentOrNextTrip: () => currentOrNextTrip,
    datePart: () => datePart,
    dayStops: () => dayStops,
    daysBetween: () => daysBetween,
    demoReservations: () => demoReservations,
    directionsUrl: () => directionsUrl,
    distanceKm: () => distanceKm,
    formatDay: () => formatDay,
    formatRange: () => formatRange,
    formatTime: () => formatTime,
    groupIntoTrips: () => groupIntoTrips,
    guideFor: () => guideFor,
    leg: () => leg,
    planFromSuggestion: () => planFromSuggestion,
    routeKm: () => routeKm,
    sightsLabel: () => sightsLabel,
    suggestPlans: () => suggestPlans,
    timePart: () => timePart,
    today: () => today,
    tourFor: () => tourFor,
    walkingUrl: () => walkingUrl
  });

  // src/lib/dates.ts
  function datePart(local) {
    return local.slice(0, 10);
  }
  function timePart(local) {
    return local.length >= 16 ? local.slice(11, 16) : void 0;
  }
  function toUTC(date) {
    const [y, m, d] = date.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  }
  function fromUTC(ms) {
    return new Date(ms).toISOString().slice(0, 10);
  }
  function addDays(date, days) {
    return fromUTC(toUTC(date) + days * 864e5);
  }
  function daysBetween(from, to) {
    return Math.round((toUTC(to) - toUTC(from)) / 864e5);
  }
  function eachDate(from, to) {
    const out = [];
    for (let d = from; d <= to; d = addDays(d, 1)) out.push(d);
    return out;
  }
  var WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function formatDay(date) {
    const ms = toUTC(date);
    const d = new Date(ms);
    return `${WEEKDAYS[d.getUTCDay()]}, ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
  }
  function formatRange(from, to) {
    const a = new Date(toUTC(from));
    const b = new Date(toUTC(to));
    const am = MONTHS[a.getUTCMonth()];
    const bm = MONTHS[b.getUTCMonth()];
    const year = b.getUTCFullYear();
    if (from === to) return `${am} ${a.getUTCDate()}, ${year}`;
    if (a.getUTCFullYear() !== year) {
      return `${am} ${a.getUTCDate()}, ${a.getUTCFullYear()} \u2013 ${bm} ${b.getUTCDate()}, ${year}`;
    }
    if (am === bm) return `${am} ${a.getUTCDate()} \u2013 ${b.getUTCDate()}, ${year}`;
    return `${am} ${a.getUTCDate()} \u2013 ${bm} ${b.getUTCDate()}, ${year}`;
  }
  function formatTime(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    const suffix = h >= 12 ? "PM" : "AM";
    const hour = h % 12 === 0 ? 12 : h % 12;
    return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
  }
  function today(now = /* @__PURE__ */ new Date()) {
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  // src/lib/demo.ts
  var P = {
    EWR: { code: "EWR", name: "Newark Liberty International", lat: 40.6895, lng: -74.1745 },
    LIS: { code: "LIS", name: "Lisbon Humberto Delgado", lat: 38.7742, lng: -9.1342 },
    OPO: { code: "OPO", name: "Porto Francisco S\xE1 Carneiro", lat: 41.2421, lng: -8.6786 },
    memmo: { name: "Memmo Alfama", address: "Travessa Merceeiras 27, Lisbon", city: "Lisbon", lat: 38.7114, lng: -9.1306 },
    lodge: { name: "The Lodge Hotel", address: "R. do Choupelo 250, Vila Nova de Gaia", city: "Porto", lat: 41.1373, lng: -8.6145 },
    oriente: { name: "Lisboa Oriente", city: "Lisbon", lat: 38.7678, lng: -9.099 },
    campanha: { name: "Porto Campanh\xE3", city: "Porto", lat: 41.1488, lng: -8.5856 },
    comercio: { name: "Meeting point: Pra\xE7a do Com\xE9rcio", lat: 38.7076, lng: -9.1365 },
    taberna: { name: "Taberna da Rua das Flores", address: "R. das Flores 103, Lisbon", lat: 38.7108, lng: -9.1437 },
    grahams: { name: "Graham's Lodge", lat: 41.1335, lng: -8.6147 }
  };
  var sight = (id, name, lat, lng) => ({ id, name, place: { name, lat, lng } });
  function demoReservations(todayDate = today()) {
    const d = (n) => addDays(todayDate, 14 + n);
    return [
      {
        id: "demo_flight_out",
        kind: "flight",
        title: "TP236 EWR \u2192 LIS",
        airline: "TAP Air Portugal",
        flightNumber: "TP236",
        provider: "TAP Air Portugal",
        departure: P.EWR,
        arrival: P.LIS,
        start: { local: `${d(0)}T21:40` },
        end: { local: `${d(1)}T09:35` },
        confirmation: "K7QX2P",
        seat: "24A",
        confidence: "manual"
      },
      {
        id: "demo_hotel_lisbon",
        kind: "lodging",
        title: "Memmo Alfama",
        place: P.memmo,
        start: { local: `${d(1)}T15:00` },
        end: { local: `${d(4)}T11:00` },
        confirmation: "4821-993",
        provider: "Booking.com",
        confidence: "manual"
      },
      {
        id: "demo_sights_alfama",
        kind: "sights",
        title: "Alfama",
        part: "evening",
        durationHours: 2,
        start: { local: d(1) },
        sights: [
          sight("santa-luzia", "Miradouro de Santa Luzia", 38.7118, -9.1302),
          sight("se", "S\xE9 de Lisboa", 38.71, -9.1335),
          sight("time-out", "Time Out Market", 38.7069, -9.1459)
        ],
        confidence: "manual"
      },
      {
        id: "demo_tour",
        kind: "activity",
        title: "Sintra & Pena Palace day tour",
        place: P.comercio,
        start: { local: `${d(2)}T09:00` },
        end: { local: `${d(2)}T17:00` },
        provider: "GetYourGuide",
        confidence: "manual"
      },
      {
        id: "demo_dinner",
        kind: "restaurant",
        title: "Taberna da Rua das Flores",
        place: P.taberna,
        start: { local: `${d(2)}T20:00` },
        notes: "Party of 2",
        confidence: "manual"
      },
      {
        id: "demo_sights_belem",
        kind: "sights",
        title: "Bel\xE9m",
        part: "full-day",
        start: { local: d(3) },
        sights: [
          sight("jeronimos", "Jer\xF3nimos Monastery", 38.6979, -9.2068),
          sight("pasteis", "Past\xE9is de Bel\xE9m", 38.6975, -9.2032),
          sight("belem-tower", "Bel\xE9m Tower", 38.6916, -9.216),
          sight("lx-factory", "LX Factory", 38.7034, -9.1784)
        ],
        confidence: "manual"
      },
      {
        id: "demo_train",
        kind: "train",
        title: "AP 133 Lisboa Oriente \u2192 Porto Campanh\xE3",
        trainNumber: "AP 133",
        departure: P.oriente,
        arrival: P.campanha,
        start: { local: `${d(4)}T12:39` },
        end: { local: `${d(4)}T15:28` },
        provider: "CP",
        confidence: "manual"
      },
      {
        id: "demo_hotel_porto",
        kind: "lodging",
        title: "The Lodge Hotel",
        place: P.lodge,
        start: { local: `${d(4)}T16:00` },
        end: { local: `${d(6)}T12:00` },
        confirmation: "HX-55102",
        confidence: "manual"
      },
      {
        id: "demo_sights_porto",
        kind: "sights",
        title: "Porto old town",
        part: "morning",
        durationHours: 3,
        start: { local: d(5) },
        sights: [
          sight("sao-bento", "S\xE3o Bento Station", 41.1456, -8.6105),
          sight("lello", "Livraria Lello", 41.1468, -8.6149),
          sight("clerigos", "Cl\xE9rigos Tower", 41.1457, -8.6142)
        ],
        confidence: "manual"
      },
      {
        id: "demo_wine",
        kind: "activity",
        title: "Port wine cellar tasting",
        place: P.grahams,
        start: { local: `${d(5)}T15:30` },
        confidence: "manual"
      },
      {
        id: "demo_sights_sunset",
        kind: "sights",
        title: "Sunset at the river",
        start: { local: `${d(5)}T18:30` },
        durationHours: 2,
        sights: [
          sight("ribeira", "Ribeira", 41.1406, -8.6133),
          sight("dom-luis", "Dom Lu\xEDs I Bridge", 41.1399, -8.6094)
        ],
        confidence: "manual"
      },
      {
        id: "demo_car",
        kind: "car",
        title: "Sixt \xB7 VW Golf",
        provider: "Sixt",
        pickup: P.OPO,
        start: { local: `${d(5)}T10:00` },
        end: { local: `${d(6)}T13:00` },
        confidence: "manual"
      },
      {
        id: "demo_flight_home",
        kind: "flight",
        title: "UA65 OPO \u2192 EWR",
        airline: "United",
        flightNumber: "UA65",
        departure: P.OPO,
        arrival: P.EWR,
        start: { local: `${d(6)}T15:15` },
        end: { local: `${d(6)}T18:40` },
        confirmation: "K7QX2P",
        confidence: "manual"
      }
    ];
  }

  // src/lib/geo.ts
  var located = (p) => typeof p?.lat === "number" && typeof p?.lng === "number";
  function distanceKm(a, b) {
    const rad = Math.PI / 180;
    const dLat = (b.lat - a.lat) * rad;
    const dLng = (b.lng - a.lng) * rad;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(h));
  }
  function bestOrder(points, from, to) {
    const n = points.length;
    if (n < 2) return points.map((_, i) => i);
    const cost = (order) => {
      let km = from ? distanceKm(from, points[order[0]]) : 0;
      for (let i = 1; i < n; i++) km += distanceKm(points[order[i - 1]], points[order[i]]);
      return km + (to ? distanceKm(points[order[n - 1]], to) : 0);
    };
    let best = [];
    let bestKm = Infinity;
    for (let first = 0; first < n; first++) {
      const order = [first];
      const left = new Set(points.map((_, i) => i).filter((i) => i !== first));
      while (left.size) {
        const last = points[order[order.length - 1]];
        let next = -1;
        for (const i of left) if (next < 0 || distanceKm(last, points[i]) < distanceKm(last, points[next])) next = i;
        order.push(next);
        left.delete(next);
      }
      for (let improved = true; improved; ) {
        improved = false;
        for (let i = 0; i < n - 1; i++) {
          for (let j = i + 1; j < n; j++) {
            const flipped = [...order.slice(0, i), ...order.slice(i, j + 1).reverse(), ...order.slice(j + 1)];
            if (cost(flipped) < cost(order) - 1e-9) {
              order.splice(0, n, ...flipped);
              improved = true;
            }
          }
        }
      }
      const km = cost(order);
      if (km < bestKm - 1e-9) {
        best = order;
        bestKm = km;
      }
    }
    return best;
  }
  function routeKm(stops) {
    let km = 0;
    for (let i = 1; i < stops.length; i++) km += distanceKm(stops[i - 1], stops[i]);
    return km;
  }
  function dayStops(days, index, reservations) {
    const day = days[index];
    const byId = new Map(reservations.map((r) => [r.id, r]));
    const out = [];
    const push = (s2, p) => {
      if (!located(p)) return;
      const prev = out[out.length - 1];
      if (prev && distanceKm(prev, p) < 0.05) {
        if (s2.time && !prev.time) prev.time = s2.time;
        return;
      }
      out.push({ ...s2, lat: p.lat, lng: p.lng });
    };
    const lastNight = index > 0 ? days[index - 1].stay : void 0;
    if (lastNight) {
      push({ key: `${lastNight.id}:wake`, reservationId: lastNight.id, kind: "lodging", name: lastNight.title, isStay: true }, lastNight.place);
    }
    for (const e of day.entries) {
      const r = byId.get(e.reservationId);
      if (!r) continue;
      const base = { key: e.key, reservationId: r.id, kind: r.kind, time: e.time };
      switch (r.kind) {
        case "flight":
        case "train": {
          const arrivesSameDay = !day.entries.some((x) => x.reservationId === r.id && x.key.endsWith(":end"));
          if (e.key.endsWith(":start")) {
            push({ ...base, name: r.departure.name ?? r.departure.code ?? r.title }, r.departure);
            if (arrivesSameDay) {
              push({ ...base, key: `${r.id}:arrive`, time: void 0, name: r.arrival.name ?? r.arrival.code ?? r.title }, r.arrival);
            }
          } else {
            push({ ...base, name: r.arrival.name ?? r.arrival.code ?? r.title }, r.arrival);
          }
          break;
        }
        case "lodging":
          push({ ...base, name: r.title, isStay: true }, r.place);
          break;
        case "car":
          push({ ...base, name: r.title }, e.key.endsWith(":end") ? r.dropoff ?? r.pickup : r.pickup);
          break;
        case "sights":
          r.sights.forEach((s2, i) => push({ ...base, key: `${r.id}:${s2.id}`, time: i === 0 ? e.time : void 0, name: s2.name }, s2.place));
          break;
        default:
          push({ ...base, name: r.title }, r.place);
      }
    }
    if (day.stay) {
      push({ key: `${day.stay.id}:night`, reservationId: day.stay.id, kind: "lodging", name: day.stay.title, isStay: true }, day.stay.place);
    }
    for (let i = 0; i < out.length; ) {
      let j = i;
      while (j + 1 < out.length && out[j + 1].kind === "sights" && out[j + 1].reservationId === out[i].reservationId) j++;
      if (out[i].kind === "sights" && j > i) {
        const group = out.slice(i, j + 1);
        const time = group[0].time;
        group[0].time = void 0;
        const order = bestOrder(group, out[i - 1], out[j + 1]).map((k) => group[k]);
        order[0].time = time;
        out.splice(i, order.length, ...order);
      }
      i = j + 1;
    }
    return out;
  }
  function directionsUrl(stops) {
    if (stops.length < 2) return void 0;
    return `https://www.google.com/maps/dir/${stops.map((s2) => `${s2.lat.toFixed(5)},${s2.lng.toFixed(5)}`).join("/")}`;
  }

  // src/lib/sights.ts
  var DAY_PARTS = {
    anytime: { label: "Anytime", start: "09:00", hours: 3 },
    morning: { label: "Morning", start: "09:00", hours: 3 },
    afternoon: { label: "Afternoon", start: "13:00", hours: 4 },
    evening: { label: "Evening", start: "18:00", hours: 3 },
    "full-day": { label: "Full day", start: "09:00", hours: 9 }
  };
  function hoursText(h) {
    return `~${Number.isInteger(h) ? h : h.toFixed(1)} h`;
  }
  function sightsLabel(plan) {
    const fixed = !!timePart(plan.start.local);
    if (fixed || !plan.part) {
      return plan.durationHours ? `Sightseeing \xB7 ${hoursText(plan.durationHours)}` : "Sightseeing";
    }
    const part = DAY_PARTS[plan.part];
    if (plan.part === "full-day" || plan.part === "anytime" && !plan.durationHours) return part.label;
    return plan.durationHours ? `${part.label} \xB7 ${hoursText(plan.durationHours)}` : part.label;
  }
  function sightsHours(plan) {
    return plan.durationHours ?? (plan.part ? DAY_PARTS[plan.part].hours : 2);
  }

  // src/lib/airports.ts
  var AIRPORT_CITIES = {
    ATL: "Atlanta",
    AUS: "Austin",
    BOS: "Boston",
    DEN: "Denver",
    DFW: "Dallas",
    DCA: "Washington",
    IAD: "Washington",
    EWR: "New York",
    JFK: "New York",
    LGA: "New York",
    LAS: "Las Vegas",
    LAX: "Los Angeles",
    MIA: "Miami",
    MSP: "Minneapolis",
    ORD: "Chicago",
    PDX: "Portland",
    PHL: "Philadelphia",
    PHX: "Phoenix",
    SAN: "San Diego",
    SEA: "Seattle",
    SFO: "San Francisco",
    SJC: "San Jose",
    OAK: "Oakland",
    HNL: "Honolulu",
    OGG: "Maui",
    ANC: "Anchorage",
    YVR: "Vancouver",
    YYZ: "Toronto",
    YUL: "Montreal",
    MEX: "Mexico City",
    CUN: "Canc\xFAn",
    LHR: "London",
    LGW: "London",
    CDG: "Paris",
    ORY: "Paris",
    AMS: "Amsterdam",
    FRA: "Frankfurt",
    MUC: "Munich",
    BER: "Berlin",
    ZRH: "Zurich",
    VIE: "Vienna",
    FCO: "Rome",
    MXP: "Milan",
    VCE: "Venice",
    BCN: "Barcelona",
    MAD: "Madrid",
    LIS: "Lisbon",
    OPO: "Porto",
    DUB: "Dublin",
    EDI: "Edinburgh",
    CPH: "Copenhagen",
    ARN: "Stockholm",
    OSL: "Oslo",
    KEF: "Reykjav\xEDk",
    ATH: "Athens",
    IST: "Istanbul",
    DXB: "Dubai",
    DOH: "Doha",
    DEL: "Delhi",
    BOM: "Mumbai",
    SIN: "Singapore",
    HKG: "Hong Kong",
    BKK: "Bangkok",
    NRT: "Tokyo",
    HND: "Tokyo",
    KIX: "Osaka",
    ICN: "Seoul",
    TPE: "Taipei",
    PEK: "Beijing",
    PVG: "Shanghai",
    SYD: "Sydney",
    MEL: "Melbourne",
    AKL: "Auckland",
    GRU: "S\xE3o Paulo",
    EZE: "Buenos Aires",
    LIM: "Lima",
    BOG: "Bogot\xE1",
    CPT: "Cape Town",
    JNB: "Johannesburg",
    CAI: "Cairo",
    RAK: "Marrakesh"
  };
  function airportCity(code) {
    return code ? AIRPORT_CITIES[code.toUpperCase()] : void 0;
  }

  // src/lib/ids.ts
  function hash(input) {
    let h = 2166136261;
    for (let i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }

  // src/lib/trips.ts
  var MAX_GAP_DAYS = 1;
  function spanOf(r) {
    const start = datePart(r.start.local);
    const end = r.end ? datePart(r.end.local) : start;
    return { start, end: end < start ? start : end };
  }
  function sortReservations(list) {
    return [...list].sort((a, b) => a.start.local.localeCompare(b.start.local) || a.id.localeCompare(b.id));
  }
  function groupIntoTrips(reservations, nameOverrides = {}) {
    const sorted = sortReservations(reservations);
    const clusters = [];
    for (const r of sorted) {
      const span = spanOf(r);
      const last = clusters[clusters.length - 1];
      if (last && span.start <= addDays(last.end, MAX_GAP_DAYS)) {
        last.items.push(r);
        if (span.end > last.end) last.end = span.end;
      } else {
        clusters.push({ ...span, items: [r] });
      }
    }
    return clusters.map((c) => {
      const id = `trip_${hash(c.items[0].id)}`;
      return {
        id,
        name: nameOverrides[id] ?? nameTrip(c.items),
        startDate: c.start,
        endDate: c.end,
        reservationIds: c.items.map((r) => r.id)
      };
    });
  }
  function cityOf(p) {
    return p?.city ?? airportCity(p?.code) ?? void 0;
  }
  function nameTrip(items) {
    const nights = /* @__PURE__ */ new Map();
    for (const r of items) {
      if (r.kind !== "lodging") continue;
      const city = cityOf(r.place);
      if (!city) continue;
      const n = Math.max(1, daysBetween(datePart(r.start.local), datePart(r.end.local)));
      nights.set(city, (nights.get(city) ?? 0) + n);
    }
    if (nights.size) {
      const cities = [...nights.keys()];
      if (cities.length === 1) return cities[0];
      const top = [...nights.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([c]) => c);
      top.sort((a, b) => cities.indexOf(a) - cities.indexOf(b));
      return top.join(" & ");
    }
    const firstLeg = items.find((r) => r.kind === "flight" || r.kind === "train");
    if (firstLeg && (firstLeg.kind === "flight" || firstLeg.kind === "train")) {
      const city = cityOf(firstLeg.arrival) ?? firstLeg.arrival.name ?? firstLeg.arrival.code;
      if (city) return city;
    }
    const lodging = items.find((r) => r.kind === "lodging");
    if (lodging) return lodging.title;
    return items[0].title;
  }
  function currentOrNextTrip(trips, todayDate) {
    return trips.find((t) => t.startDate <= todayDate && todayDate <= t.endDate) ?? trips.find((t) => t.startDate > todayDate) ?? trips[trips.length - 1];
  }

  // src/lib/timeline.ts
  function placeLabel(p) {
    if (!p) return void 0;
    if (p.code) {
      const city = p.city ?? airportCity(p.code);
      return city ? `${city} (${p.code})` : p.code;
    }
    return p.name ?? p.city;
  }
  function entry(r, which, label, subtitle, defaultTime = "12:00") {
    const t = which === "start" ? r.start : r.end;
    if (!t) return void 0;
    const time = timePart(t.local);
    return {
      key: `${r.id}:${which}`,
      reservationId: r.id,
      kind: r.kind,
      label,
      title: r.title,
      time,
      subtitle,
      date: datePart(t.local),
      sortTime: time ?? defaultTime
    };
  }
  function entriesFor(r) {
    const out = [];
    const sameDay = r.end ? datePart(r.end.local) === datePart(r.start.local) : true;
    switch (r.kind) {
      case "flight":
      case "train": {
        const from = placeLabel(r.departure);
        const to = placeLabel(r.arrival);
        const arrTime = r.end && timePart(r.end.local);
        const route = from && r.title.includes(from) ? "" : [from, to].filter(Boolean).join(" \u2192 ");
        const arrives = arrTime ? `arrives ${formatTime(arrTime)}${sameDay ? "" : " next day"}` : void 0;
        out.push(entry(r, "start", "Depart", [route, arrives].filter(Boolean).join(" \xB7 ") || void 0));
        if (!sameDay) out.push(entry(r, "end", "Arrive", to ? `in ${to}` : void 0));
        break;
      }
      case "lodging": {
        const addr = r.place.address ?? r.place.city;
        out.push(entry(r, "start", "Check in", addr, "15:00"));
        out.push(entry(r, "end", "Check out", void 0, "11:00"));
        break;
      }
      case "car": {
        out.push(entry(r, "start", "Pick up car", placeLabel(r.pickup)));
        out.push(entry(r, "end", "Return car", placeLabel(r.dropoff ?? r.pickup), "18:00"));
        break;
      }
      case "sights": {
        const sortAt = r.part === "full-day" || r.part === "anytime" ? "08:00" : r.part ? DAY_PARTS[r.part].start : "12:00";
        const e = entry(r, "start", sightsLabel(r), r.sights.map((x) => x.name).join(" \xB7 ") || void 0, sortAt);
        if (e) out.push({ ...e, part: timePart(r.start.local) ? void 0 : r.part });
        break;
      }
      case "restaurant":
        out.push(entry(r, "start", mealLabel(timePart(r.start.local)), r.notes ?? r.place?.address, "19:00"));
        break;
      default:
        out.push(entry(r, "start", r.kind === "activity" ? "Activity" : "Reservation", placeLabel(r.place)));
    }
    return out.filter((e) => !!e);
  }
  function mealLabel(time) {
    if (!time) return "Reservation";
    const h = Number(time.slice(0, 2));
    if (h < 11) return "Breakfast";
    if (h < 16) return "Lunch";
    return "Dinner";
  }
  function stayFor(date, lodgings) {
    let found;
    for (const l of lodgings) {
      if (datePart(l.start.local) <= date && date < datePart(l.end.local)) found = l;
    }
    return found;
  }
  function overnightFor(date, legs) {
    return legs.find((l) => l.end && datePart(l.start.local) <= date && date < datePart(l.end.local));
  }
  function buildTimeline(trip, all) {
    const ids = new Set(trip.reservationIds);
    const items = sortReservations(all.filter((r) => ids.has(r.id)));
    const lodgings = items.filter((r) => r.kind === "lodging");
    const legs = items.filter((r) => r.kind === "flight" || r.kind === "train");
    const byDate = /* @__PURE__ */ new Map();
    for (const e of items.flatMap(entriesFor)) {
      const list = byDate.get(e.date) ?? [];
      list.push(e);
      byDate.set(e.date, list);
    }
    return eachDate(trip.startDate, trip.endDate).map((date) => {
      const stay = stayFor(date, lodgings);
      const overnightTransit = stay ? void 0 : overnightFor(date, legs);
      const entries = (byDate.get(date) ?? []).sort((a, b) => a.sortTime.localeCompare(b.sortTime) || a.key.localeCompare(b.key)).map(({ date: _d, sortTime: _s, ...e }) => e);
      return {
        date,
        stay,
        overnightTransit,
        // The final night of a trip is presumably spent at home.
        missingStay: !stay && !overnightTransit && date < trip.endDate,
        entries
      };
    });
  }

  // src/lib/guides.ts
  var GUIDES = {
    /* ---------- Lisbon ---------- */
    "Miradouro de Santa Luzia": {
      blurb: "A tiled terrace looking down over the rooftops of Alfama to the river.",
      story: [
        "This little garden belongs to the church of Santa Luzia, which was for centuries linked to the Knights of Malta. The wall facing the street carries two azulejo panels worth stopping for. One shows Pra\xE7a do Com\xE9rcio as it looked before the 1755 earthquake. The other shows Christian knights storming the Moorish castle during the Siege of Lisbon in 1147.",
        "Below you is Alfama, the oldest quarter of the city and the only one that largely survived the earthquake. Its tangle of lanes still follows the layout of the Moorish town."
      ],
      lookFor: [
        "The white dome of the National Pantheon (Santa Engr\xE1cia) and the twin towers of S\xE3o Vicente de Fora to the left",
        "The bougainvillea-covered pergola, best in late spring"
      ],
      tip: "The neighbouring Largo das Portas do Sol has the wider view and a caf\xE9 terrace. Both are on the Tram 28 line.",
      visitMinutes: 20
    },
    "S\xE9 de Lisboa": {
      blurb: "Lisbon\u2019s cathedral, a fortress-like church begun right after the city was taken from the Moors.",
      story: [
        "Work began in 1147, the year Afonso Henriques, the first king of Portugal, captured Lisbon with the help of crusaders on their way to the Holy Land. It was built on the site of the main mosque. The twin crenellated towers look more like a castle than a church because it had to be ready to defend itself.",
        "Earthquakes in the 14th century and in 1755 brought down parts of it, so you\u2019ll see Romanesque, Gothic and later styles side by side. Saint Anthony of Lisbon (better known as Anthony of Padua) is said to have been baptised in its font in 1195; he was born a few steps away."
      ],
      lookFor: [
        "The rose window above the entrance",
        "The cloister, where excavations have uncovered Roman streets and the walls of Moorish buildings"
      ],
      tip: "Tram 28 rattles past the front door. Wait for one to frame your photo.",
      visitMinutes: 30
    },
    "Time Out Market": {
      blurb: "Lisbon\u2019s old riverside market hall, now a food hall run with local chefs.",
      story: [
        "The domed Mercado da Ribeira opened in 1882 at Cais do Sodr\xE9 and has supplied the city with fish, fruit and flowers ever since. The traditional market still trades in one half of the building in the mornings.",
        "In 2014 the other half became a food hall curated by a city magazine, with stalls from well-known Lisbon cooks and bakers under one roof."
      ],
      lookFor: ["The traditional market stalls on the other side of the building, before noon"],
      tip: "Long shared tables fill up from 1 pm and 8 pm. Come a little earlier or later.",
      visitMinutes: 60
    },
    "Jer\xF3nimos Monastery": {
      blurb: "King Manuel I\u2019s great monastery, paid for by the spice trade and built where Vasco da Gama set sail.",
      story: [
        "King Manuel I founded the monastery in 1501 on the spot where Vasco da Gama and his crew had spent their last night ashore before sailing to India in 1497. It was funded by a tax on the profits of the new sea trade with Africa and Asia. The Hieronymite monks who lived here were charged with praying for the king\u2019s soul and for sailors.",
        "The building is the finest example of the Manueline style: Gothic forms covered in maritime carving such as twisted ropes, sea creatures, coral and armillary spheres, the king\u2019s emblem. It came through the 1755 earthquake largely intact. Vasco da Gama and the poet Lu\xEDs de Cam\xF5es, who told the story of his voyage, are buried inside the church."
      ],
      lookFor: [
        "The south portal facing the street, with Henry the Navigator standing between the doors",
        "The two-storey cloister, where every column is carved differently",
        "Vasco da Gama\u2019s tomb just inside the church entrance, on the left"
      ],
      tip: "The church is free; the cloister needs a ticket, and it\u2019s closed on Mondays. Book a time slot ahead to skip the line.",
      visitMinutes: 75
    },
    "Past\xE9is de Bel\xE9m": {
      blurb: "The bakery that has made the original custard tart since 1837.",
      story: [
        "When Portugal dissolved its religious orders in 1834, the monks of Jer\xF3nimos next door started selling sweet pastries to get by. Their recipe passed to a sugar refinery owner who opened this shop in 1837.",
        "The recipe is still a secret, kept by a handful of master bakers who work in a locked room. Elsewhere in Portugal the tart is called a pastel de nata; only here is it a pastel de Bel\xE9m."
      ],
      lookFor: ["The blue-and-white tiled rooms that run far back from the counter"],
      tip: "The takeaway line moves fast. For a table, walk past the counter into the back rooms. Add cinnamon and powdered sugar from the shakers.",
      visitMinutes: 30
    },
    "Bel\xE9m Tower": {
      blurb: "A small fortress that guarded the mouth of the Tagus in the Age of Discovery.",
      story: [
        "Built between 1514 and 1519 by the military architect Francisco de Arruda, the tower defended the river entrance to Lisbon and was the ceremonial gateway for ships leaving on voyages of discovery. It originally stood on a rock in the river; the shoreline has since moved out to meet it.",
        "Later it served as a customs post, a lighthouse and a prison. Together with Jer\xF3nimos it has been a UNESCO World Heritage site since 1983."
      ],
      lookFor: [
        "A carved rhinoceros head under the west watchtower, thought to be the rhino sent to King Manuel I from India in 1515, the same animal D\xFCrer famously drew",
        "Moorish-style watchtowers with ribbed domes on each corner"
      ],
      tip: "The spiral stair is one-way at a time, with traffic lights. The outside and the riverside walk are free and often the best part.",
      visitMinutes: 45
    },
    "LX Factory": {
      blurb: "A 19th-century factory complex turned into shops, studios and restaurants.",
      story: [
        "In 1846 a textile company built a large spinning and weaving mill here in Alc\xE2ntara, then an industrial district. Printers and other industries later filled the buildings, and the area fell into decline in the late 20th century.",
        "Since 2008 the complex has been reused for independent shops, design studios and places to eat, under the arches of the 25 de Abril Bridge."
      ],
      lookFor: ["The Ler Devagar bookshop, inside an old printing hall, with a printing press and a flying-bicycle sculpture"],
      tip: "Livelier from late afternoon. On Sundays there\u2019s a small market.",
      visitMinutes: 60
    },
    "S\xE3o Jorge Castle": {
      blurb: "The Moorish hilltop castle where Lisbon began.",
      story: [
        "People have lived on this hill since at least the 7th century BC. The walls you see were built by the Moors, who held Lisbon for about four centuries until Afonso Henriques captured it in 1147.",
        "It became a royal palace until King Manuel I moved to a new palace by the river in the early 1500s. It was dedicated to Saint George at the end of the 14th century, after Portugal\u2019s alliance with England. Badly damaged in 1755, it was heavily restored in the 1940s."
      ],
      lookFor: [
        "The view from the ramparts over Baixa and the river",
        "The archaeological site with the remains of Moorish houses",
        "Peacocks wandering the gardens"
      ],
      tip: "Go at opening time or late afternoon. Lines peak around midday.",
      visitMinutes: 75
    },
    "Miradouro da Gra\xE7a": {
      blurb: "A pine-shaded viewpoint beside the Gra\xE7a church, with the castle straight ahead.",
      story: [
        "The terrace (officially named after the poet Sophia de Mello Breyner Andresen) sits in front of the church and convent of Gra\xE7a, founded by Augustinian friars in the 13th century.",
        "From here you look across at the castle, down over Baixa and Mouraria, and out to the 25 de Abril Bridge. Locals come for the kiosk and the sunset."
      ],
      lookFor: ["The even higher Miradouro da Senhora do Monte, a five-minute walk uphill"],
      tip: "Best at sunset; it gets busy, so arrive a little early for a spot on the wall.",
      visitMinutes: 20
    },
    "Tram 28 (Martim Moniz)": {
      blurb: "Lisbon\u2019s most famous tram line, winding through the old hills in vintage cars.",
      story: [
        "Electric trams have run in Lisbon since 1901. Line 28 climbs from Martim Moniz through Gra\xE7a, Alfama, Baixa and Estrela to Campo de Ourique, on streets far too steep and narrow for modern trams.",
        "The yellow cars are 1930s designs, refurbished in the 1990s, and still have their wooden interiors."
      ],
      tip: "Board at the Martim Moniz terminus early in the morning to get a seat. Keep an eye on bags; pickpockets work this line.",
      visitMinutes: 45
    },
    "Pra\xE7a do Com\xE9rcio": {
      blurb: "The grand riverfront square rebuilt after the 1755 earthquake.",
      story: [
        "For over two centuries the royal Ribeira Palace stood here, until the earthquake, tsunami and fires of 1 November 1755 destroyed it along with much of the city. The Marquis of Pombal rebuilt the whole lower town on a grid, with this square open to the river as its front door. Locals still call it Terreiro do Pa\xE7o, \u201Cpalace yard\u201D.",
        "In 1908 King Carlos I and his heir were assassinated in the square, two years before Portugal became a republic."
      ],
      lookFor: [
        "The bronze statue of King Jos\xE9 I on horseback, by Machado de Castro",
        "The Rua Augusta Arch, finished in 1875; you can go up to the top",
        "The Cais das Colunas, marble steps down into the river"
      ],
      visitMinutes: 20
    },
    "Elevador de Santa Justa": {
      blurb: "A neo-Gothic iron lift from 1902 linking Baixa to the Carmo hill.",
      story: [
        "Often credited to Gustave Eiffel, the lift was in fact designed by Raoul Mesnier du Ponsard, an engineer born in Porto to French parents. It opened in 1902, powered by steam, and switched to electricity a few years later.",
        "It carries passengers 45 metres up to Largo do Carmo, next to the roofless Carmo Convent, left as a ruin after the 1755 earthquake."
      ],
      lookFor: ["The Carmo Convent ruins at the top"],
      tip: "The line can take an hour. You can reach the viewing platform free by walking up to Largo do Carmo and crossing the walkway.",
      visitMinutes: 20
    },
    "Bairro Alto": {
      blurb: "A 16th-century grid of lanes that becomes Lisbon\u2019s nightlife district after dark.",
      story: [
        "The \u201Cupper quarter\u201D was laid out from the early 1500s as Lisbon grew rich from trade, with straight streets on the hill. It came through the 1755 earthquake better than the lower town.",
        "In the 19th and 20th centuries it was home to newspapers and printing presses. Today it is quiet by day and crowded with bars and fado houses at night."
      ],
      lookFor: ["The S\xE3o Pedro de Alc\xE2ntara viewpoint at the top of the Gl\xF3ria funicular"],
      tip: "Come back after 10 pm to see it busy.",
      visitMinutes: 45
    },
    MAAT: {
      blurb: "A riverside museum of art, architecture and technology with a walkable roof.",
      story: [
        "The low, curved building by the architect Amanda Levete opened in 2016, clad in white ceramic tiles that catch the light off the river.",
        "It is paired with the red-brick Tejo Power Station next door, which generated electricity for Lisbon for much of the 20th century and now shows its original machinery."
      ],
      lookFor: ["The roof walkway, open even when you don\u2019t visit the exhibitions"],
      visitMinutes: 60
    },
    "Ocean\xE1rio de Lisboa": {
      blurb: "One of Europe\u2019s largest aquariums, built for Expo \u201998.",
      story: [
        "The 1998 World Expo took the oceans as its theme and turned an old industrial riverfront into Parque das Na\xE7\xF5es. The aquarium, designed by Peter Chermayeff, was its centrepiece.",
        "A huge central tank represents the open ocean, surrounded by four habitats for the Atlantic, Pacific, Indian and Antarctic oceans."
      ],
      lookFor: ["The sunfish in the central tank", "The sea otters in the Pacific habitat"],
      visitMinutes: 120
    },
    "Carmo Convent": {
      blurb: "A Gothic church left roofless by the 1755 earthquake, kept as a ruin ever since.",
      story: [
        "The convent was founded in 1389 by Nuno \xC1lvares Pereira, the commander who won the Battle of Aljubarrota for Portugal four years earlier. Its church was one of the largest in Lisbon.",
        "On the morning of 1 November 1755, All Saints\u2019 Day, the earthquake brought the roof down during Mass. The bare arches were never rebuilt and now frame the sky; an archaeological museum fills the old chancel.",
        "The square outside, Largo do Carmo, is where the 1974 Carnation Revolution came to a head: the prime minister had taken refuge in the barracks here and surrendered that afternoon."
      ],
      lookFor: ["The open nave, best in late-afternoon light", "The barracks on the square, scene of the 1974 surrender"],
      visitMinutes: 30
    },
    "Livraria Bertrand": {
      blurb: "Recognised as the oldest bookshop in the world still trading, open since 1732.",
      story: [
        "Bertrand opened in 1732 and moved to this spot on Rua Garrett after the 1755 earthquake. It has sold books here through monarchy, dictatorship and democracy, and counted many of Portugal\u2019s writers as regulars."
      ],
      lookFor: ["The certificate near the entrance naming it the oldest operating bookshop"],
      tip: "Caf\xE9 A Brasileira, with its bronze statue of the poet Fernando Pessoa, is a few doors up the street.",
      visitMinutes: 15
    },
    "Miradouro de S\xE3o Pedro de Alc\xE2ntara": {
      blurb: "A two-level garden terrace looking across the city to the castle.",
      story: [
        "This viewpoint sits at the top of the Gl\xF3ria funicular, which has climbed the hill from Restauradores since 1885. From the terrace you look straight across the Baixa valley to the castle and the Gra\xE7a hill."
      ],
      lookFor: ["The tiled map on the balustrade naming what you can see"],
      tip: "Ride the Gl\xF3ria funicular up and walk down into Bairro Alto afterwards.",
      visitMinutes: 20
    },
    "Miradouro de Santa Catarina": {
      blurb: "A relaxed hilltop terrace over the river and the 25 de Abril Bridge.",
      story: [
        "The terrace is watched over by a statue of Adamastor, the storm giant of the Cape of Good Hope from Cam\xF5es\u2019s epic poem about Vasco da Gama\u2019s voyage. Below are the docks and the red suspension bridge, opened in 1966 and renamed for the 1974 revolution."
      ],
      tip: "A favourite spot for locals at sunset; grab a drink at the kiosk.",
      visitMinutes: 20
    },
    "Pena Palace": {
      blurb: "A brightly painted Romantic palace on a hilltop above Sintra.",
      story: [
        "King Ferdinand II, husband of Queen Maria II, bought the ruins of a 16th-century monastery on this peak in 1838 and turned it into a fantasy summer palace, mixing Gothic, Manueline and Moorish styles in yellow and red.",
        "It was a royal residence until the monarchy fell in 1910. The surrounding park, planted with trees from around the world, is part of the Sintra cultural landscape listed by UNESCO in 1995."
      ],
      lookFor: ["The Triton arch over the entrance", "The rooms left as they were when the royal family last stayed"],
      tip: "Book a timed ticket and arrive at opening; the bus up from town fills fast.",
      visitMinutes: 120
    },
    "Moorish Castle": {
      blurb: "Battlements that snake along the ridge above Sintra.",
      story: [
        "The walls were built during the Moorish period to guard the territory around Sintra, and passed to Portugal\u2019s first king, Afonso Henriques, after he took Lisbon in 1147. Long abandoned, they were restored in the 19th century by Ferdinand II, who was building Pena Palace on the next peak."
      ],
      tip: "Walk the walls for views of Pena Palace and, on clear days, the Atlantic.",
      visitMinutes: 75
    },
    "Sintra National Palace": {
      blurb: "The best-preserved medieval royal palace in Portugal, crowned by two giant chimneys.",
      story: [
        "Kings lived here on and off from the 15th century to the 19th. The two white conical chimneys belong to the kitchen and have become the symbol of the town.",
        "Inside, the Magpie Room ceiling is covered in painted magpies. The story goes that King Jo\xE3o I was caught kissing a lady-in-waiting and had the birds painted to mock the court\u2019s gossip."
      ],
      lookFor: ["The Magpie Room", "The Coats of Arms Room, with its domed ceiling of noble crests"],
      visitMinutes: 60
    },
    "Quinta da Regaleira": {
      blurb: "A mysterious 20th-century estate with towers, grottoes and an initiation well.",
      story: [
        "A wealthy collector, Ant\xF3nio Augusto Carvalho Monteiro, had the estate built in the early 1900s by the Italian architect Luigi Manini, filled with symbols drawn from alchemy, the Knights Templar and Freemasonry."
      ],
      lookFor: ["The Initiation Well, a spiral staircase that descends into tunnels and grottoes"],
      tip: "Walk down the well, then follow the tunnels out to the lake.",
      visitMinutes: 90
    },
    "Calouste Gulbenkian Museum": {
      blurb: "An oil magnate\u2019s superb private collection, from ancient Egypt to Lalique jewellery.",
      story: [
        "Calouste Gulbenkian, an Armenian businessman who made his fortune in oil, spent his last years in Lisbon and left his collection to a foundation in the city when he died in 1955. The museum opened in 1969.",
        "The collection is small enough to see in an hour or two but covers thousands of years, from Egyptian sculpture and Islamic ceramics to French paintings and Art Nouveau jewellery by Ren\xE9 Lalique."
      ],
      lookFor: ["The Lalique room at the end of the visit", "The modernist gardens around the building"],
      visitMinutes: 90
    },
    "Parque Eduardo VII": {
      blurb: "A long formal park climbing the hill above the city, with a view down to the river.",
      story: [
        "The park is named after King Edward VII of Britain, who visited Lisbon in 1903 to reaffirm the old alliance between the two countries. From the top you look straight down the Avenida da Liberdade to the river."
      ],
      lookFor: ["The Estufa Fria, a shaded garden of ferns and ponds on the west side"],
      visitMinutes: 30
    },
    "Avenida da Liberdade": {
      blurb: "Lisbon\u2019s grand tree-lined boulevard, laid out in the 1880s on the Paris model.",
      story: [
        "The avenue replaced an older public garden and was built in the 1880s as a broad Parisian-style boulevard, with patterned stone pavements, gardens and kiosks between its lanes."
      ],
      lookFor: ["The black-and-white Portuguese pavement patterns underfoot"],
      visitMinutes: 30
    },
    /* ---------- Porto ---------- */
    "S\xE3o Bento Station": {
      blurb: "A working train station whose entrance hall is covered in 20,000 painted tiles.",
      story: [
        "The station opened in 1916 on the site of a Benedictine convent, which gave it its name. Between 1905 and 1916 the painter Jorge Cola\xE7o covered the hall in blue-and-white azulejos.",
        "The large panels show turning points in Portuguese history: the arrival of King Jo\xE3o I and Philippa of Lancaster in Porto in 1387, and the conquest of Ceuta in 1415. Smaller scenes show country life, and a coloured frieze along the top tells the history of transport."
      ],
      lookFor: ["The coloured frieze running around the top of the hall, ending with the arrival of the train"],
      tip: "It\u2019s free and open all day; morning light is best.",
      visitMinutes: 15
    },
    "Livraria Lello": {
      blurb: "A neo-Gothic bookshop from 1906, famous for its forked red staircase.",
      story: [
        "The brothers Jos\xE9 and Ant\xF3nio Lello opened the shop in 1906. The fa\xE7ade is neo-Gothic; inside, carved wood, a stained-glass ceiling and a curving red staircase make it one of the most photographed shops in the world.",
        "It is often said to have inspired Hogwarts, since J. K. Rowling lived in Porto in the early 1990s, but she has said she never visited it."
      ],
      lookFor: ["The stained-glass skylight with the shop\u2019s motto, \u201CDecus in Labore\u201D (dignity in work)"],
      tip: "Entry needs a ticket, best booked online for a time slot. The price counts toward a book.",
      visitMinutes: 30
    },
    "Cl\xE9rigos Tower": {
      blurb: "The baroque bell tower that has been Porto\u2019s landmark since the 1760s.",
      story: [
        "The Italian-born architect Nicolau Nasoni, who shaped much of baroque Porto, designed the church in the 1730s and the tower, finished in 1763. At about 75 metres it was among the tallest structures in the country and served as a landmark for ships coming up the Douro.",
        "Nasoni is believed to be buried in the church, at his own request."
      ],
      lookFor: ["The view over the old town and river from the top, after a climb of a couple of hundred narrow steps"],
      tip: "Sunset slots sell out; book ahead.",
      visitMinutes: 45
    },
    Ribeira: {
      blurb: "Porto\u2019s medieval riverfront, where wine boats once unloaded.",
      story: [
        "The narrow, colourful houses along the Douro are the heart of the historic centre, a UNESCO World Heritage site since 1996. For centuries this quay was the city\u2019s busiest trading spot.",
        "Flat-bottomed rabelo boats carried barrels of port wine down the river from the vineyards of the Douro Valley to the cellars across the water in Vila Nova de Gaia. A few are still moored there."
      ],
      lookFor: ["The rabelo boats moored on the Gaia side", "Casa do Infante, where Henry the Navigator is said to have been born in 1394"],
      visitMinutes: 30
    },
    "Dom Lu\xEDs I Bridge": {
      blurb: "A double-deck iron bridge from 1886 by a former partner of Gustave Eiffel.",
      story: [
        "The engineer Th\xE9ophile Seyrig had worked with Eiffel on Porto\u2019s Maria Pia railway bridge. His own design won the competition for this road bridge, which opened in 1886. Its 172-metre arch was the longest of its kind in the world at the time.",
        "The lower deck carries cars and pedestrians at river level; the upper deck now carries the metro and is open to people walking across, high above the water."
      ],
      lookFor: ["The Serra do Pilar monastery terrace at the Gaia end of the upper deck, the best view of the city"],
      tip: "Cross the upper deck at sunset, then take the cable car or the steps down to the Gaia waterfront.",
      visitMinutes: 30
    },
    "Pal\xE1cio da Bolsa": {
      blurb: "Porto\u2019s 19th-century stock exchange, with a dazzling Moorish-revival hall.",
      story: [
        "The city\u2019s merchants began building it in 1842 on the ruins of the S\xE3o Francisco convent, which burned in 1832 during the civil war between Liberals and Absolutists.",
        "Its rooms show off the wealth of the port wine trade. The highlight is the Arab Room, modelled on the Alhambra in Granada and covered in gold leaf."
      ],
      lookFor: ["The Arab Room at the end of the tour", "The glass-roofed Hall of Nations"],
      tip: "Visits are by guided tour only; book a slot.",
      visitMinutes: 45
    },
    "Igreja do Carmo": {
      blurb: "A baroque church whose side wall is one huge azulejo panel.",
      story: [
        "Built in the mid-18th century, the church is best known for the tile panel on its side wall, added in 1912, which tells the story of the founding of the Carmelite order.",
        "It stands almost against the older Carmelitas church. Between them is a house only about a metre wide, said to have kept the monks\u2019 and nuns\u2019 churches from sharing a wall."
      ],
      lookFor: ["The narrow hidden house between the two church fa\xE7ades"],
      visitMinutes: 20
    },
    "Mercado do Bolh\xE3o": {
      blurb: "Porto\u2019s traditional market, in a grand early-20th-century hall.",
      story: [
        "The two-level market building dates from the early 20th century and has been the city\u2019s main fresh market ever since. It reopened in 2022 after a long restoration that kept its iron-and-stone structure."
      ],
      tip: "Go in the morning, when the fish and produce stalls are busiest.",
      visitMinutes: 40
    },
    "Jardins do Pal\xE1cio de Cristal": {
      blurb: "Romantic hilltop gardens with peacocks and views up the Douro.",
      story: [
        "The gardens were laid out in the 1860s around a glass-and-iron exhibition palace inspired by London\u2019s Crystal Palace. The palace was demolished in 1951 and replaced by the domed pavilion you see now."
      ],
      lookFor: ["The terraces on the river side, looking toward the bridges"],
      visitMinutes: 40
    },
    Serralves: {
      blurb: "A contemporary art museum by \xC1lvaro Siza in a large park with an art deco villa.",
      story: [
        "The pink art deco Casa de Serralves was built in the 1930s for a count. The white museum next to it, by the Porto architect \xC1lvaro Siza, opened in 1999 and is one of Portugal\u2019s leading museums of contemporary art."
      ],
      tip: "Leave time for the park, which is huge and includes a treetop walkway.",
      visitMinutes: 120
    },
    "Foz do Douro": {
      blurb: "The seaside neighbourhood where the Douro meets the Atlantic.",
      story: [
        "Once a fishing village and then a summer resort for Porto\u2019s wealthy, Foz has a long promenade, beaches, and a breakwater with the Felgueiras lighthouse where Atlantic waves crash over the pier."
      ],
      tip: "Get there on the historic tram line 1, which runs along the river from near Ribeira.",
      visitMinutes: 60
    },
    "S\xE9 do Porto": {
      blurb: "Porto\u2019s fortress-like cathedral on the hilltop where the city began.",
      story: [
        "Begun in the 12th century in the Romanesque style, the cathedral was reworked over the centuries; the baroque architect Nicolau Nasoni added the side loggia. King Jo\xE3o I married Philippa of Lancaster here in 1387, sealing Portugal\u2019s alliance with England."
      ],
      lookFor: ["The Gothic cloister lined with blue-and-white tile panels", "The view over the old town rooftops from the terrace"],
      visitMinutes: 40
    },
    "Igreja de S\xE3o Francisco": {
      blurb: "A plain Gothic church hiding one of the most lavish gilded interiors in Portugal.",
      story: [
        "The Franciscan church dates from the 14th century. In the 17th and 18th centuries its walls and ceilings were covered in carved wood gilded with gold leaf from Brazil, so thickly that the church no longer holds services and is visited as a museum."
      ],
      lookFor: ["The Tree of Jesse altarpiece, tracing Christ\u2019s ancestry in gilded wood", "The catacombs under the floor"],
      visitMinutes: 40
    },
    "Avenida dos Aliados": {
      blurb: "Porto\u2019s grand central avenue, closed by the City Hall tower.",
      story: [
        "Laid out in the early 20th century and named for the Allies of the First World War, the avenue is lined with granite and marble buildings. City Hall, with its tall clock tower, stands at the top."
      ],
      visitMinutes: 15
    },
    "Capela das Almas": {
      blurb: "A small chapel wrapped from top to bottom in blue-and-white tiles.",
      story: [
        "The chapel dates from the 18th century; the tiles that cover its outside walls were added in 1929 and show scenes from the lives of Saint Francis of Assisi and Saint Catherine."
      ],
      tip: "The best photo is from across Rua de Santa Catarina.",
      visitMinutes: 10
    },
    "Majestic Caf\xE9": {
      blurb: "A Belle \xC9poque caf\xE9 from 1921 with mirrors, carved wood and leather seats.",
      story: [
        "The caf\xE9 opened in 1921 on Rua de Santa Catarina and became a meeting place for Porto\u2019s writers and artists. After a period of decline it was restored in the 1990s to its original look."
      ],
      tip: "Pricey for a coffee, but worth it once. Expect a short queue.",
      visitMinutes: 30
    },
    "Cais de Gaia": {
      blurb: "The riverfront lined with the port wine lodges.",
      story: [
        "Port wine was aged and shipped from Vila Nova de Gaia rather than Porto itself. From the 17th and 18th centuries, British merchants set up many of the lodges here, and their names still hang on the roofs."
      ],
      tip: "Most lodges offer tours and tastings; booking an afternoon slot ahead is wise.",
      visitMinutes: 60
    },
    "Jardim do Morro": {
      blurb: "A sloping garden at the Gaia end of the bridge, popular at sunset.",
      story: [
        "The garden looks straight across the river at the Ribeira and the old town. At sunset it fills with people watching the light change on the city."
      ],
      tip: "The Gaia cable car leaves from just below and runs down to the river.",
      visitMinutes: 20
    },
    "Serra do Pilar Monastery": {
      blurb: "A round monastery church above the river with the best view of Porto.",
      story: [
        "The monastery was built in the 16th and 17th centuries and is unusual for its circular church and cloister. In 1809 the Duke of Wellington used it as a lookout before crossing the Douro to drive Napoleon\u2019s army out of Porto."
      ],
      visitMinutes: 20
    },
    /* ---------- Tokyo ---------- */
    "Tokyo Metropolitan Government Building": {
      blurb: "City hall towers with free observation decks 202 metres up.",
      story: [
        "Designed by Kenzo Tange and completed in 1991, the twin towers house Tokyo\u2019s government. The observatories on the 45th floor are free and look out over the whole city."
      ],
      lookFor: ["Mount Fuji to the west on a clear day, usually in the morning or in winter"],
      visitMinutes: 40
    },
    "Omoide Yokocho": {
      blurb: "Narrow lanes of tiny yakitori stalls beside Shinjuku Station.",
      story: [
        "The alleys grew out of a black market after the Second World War. Today they are packed with counters seating a handful of people each, grilling skewers over charcoal."
      ],
      tip: "Many places seat under ten people; look for an empty stool and squeeze in.",
      visitMinutes: 60
    },
    "Golden Gai": {
      blurb: "Around 200 tiny bars crammed into six narrow alleys.",
      story: [
        "The low wooden buildings date from the decades after the war and survived the redevelopment that rebuilt the rest of Shinjuku. Each bar has its own theme and regulars; many fit only a few customers."
      ],
      tip: "Some bars charge a cover or welcome regulars only. Look for signs saying visitors are welcome.",
      visitMinutes: 60
    },
    "Tsukiji Outer Market": {
      blurb: "Hundreds of food stalls and kitchen shops around Tokyo\u2019s old fish market.",
      story: [
        "The famous wholesale fish market moved to Toyosu in 2018, but the outer market stayed: a few blocks of stalls selling seafood, tamagoyaki, knives and kitchenware to cooks and visitors."
      ],
      tip: "Go early in the morning; many stalls close by early afternoon.",
      visitMinutes: 75
    },
    "Hama-rikyu Gardens": {
      blurb: "A shogun\u2019s seaside garden with a pond fed by the tides of Tokyo Bay.",
      story: [
        "This was once a garden and duck-hunting ground of the Tokugawa shoguns. Its pond still rises and falls with seawater from the bay, with skyscrapers rising behind the pines."
      ],
      lookFor: ["The teahouse on the island in the pond, serving matcha and sweets"],
      visitMinutes: 60
    },
    Ginza: {
      blurb: "Tokyo\u2019s most elegant shopping district, named after a silver mint.",
      story: [
        "The name means \u201Csilver mint\u201D, after the mint the shogunate set up here in the early 17th century. Ginza became the city\u2019s showcase for Western-style buildings and department stores."
      ],
      lookFor: ["The Wako clock tower on the main crossing"],
      tip: "On weekend afternoons the main street, Chuo-dori, is closed to cars.",
      visitMinutes: 60
    },
    "Imperial Palace East Gardens": {
      blurb: "Gardens on the grounds of Edo Castle, the shoguns\u2019 seat for over 250 years.",
      story: [
        "The Imperial Palace stands on the site of Edo Castle, home of the Tokugawa shoguns. The East Gardens cover the castle\u2019s innermost circles; the moats, walls and huge stone base of the vanished main keep remain."
      ],
      lookFor: ["The stone foundation of the main keep, which you can climb"],
      tip: "Free entry; usually closed on Mondays and Fridays.",
      visitMinutes: 60
    },
    "Nijubashi Bridge": {
      blurb: "The bridges at the palace\u2019s main gate, Tokyo\u2019s classic postcard view.",
      story: [
        "From the plaza in front of the palace you see the stone bridge in front and the iron bridge behind it, leading to the main gate, with the white Fushimi turret of the old castle above the moat."
      ],
      visitMinutes: 15
    },
    "Tokyo Station": {
      blurb: "A red-brick station from 1914, restored to its original domes.",
      story: [
        "The Marunouchi building, designed by Tatsuno Kingo, opened in 1914. Wartime bombing destroyed its domes; a restoration completed in 2012 brought them back."
      ],
      lookFor: ["The ceilings of the two domed halls, decorated with eagles and zodiac animals"],
      visitMinutes: 20
    },
    "Senso-ji": {
      blurb: "Tokyo\u2019s oldest temple, founded around a statue pulled from the river.",
      story: [
        "Legend says two fishermen brothers found a small statue of Kannon, the goddess of mercy, in the Sumida River in the year 628, and the temple was built to house it. Much of it was destroyed in 1945 and rebuilt after the war."
      ],
      lookFor: ["The giant red lantern of the Kaminarimon (Thunder Gate)", "The incense burner in front of the main hall, where people wave smoke over themselves for good health"],
      tip: "Early morning or after dark is far quieter, and the buildings are lit at night.",
      visitMinutes: 45
    },
    "Nakamise-dori": {
      blurb: "The shopping street leading up to Senso-ji, lined with snack and souvenir stalls.",
      story: [
        "Shops have lined the approach to the temple since the Edo period. The street runs from the Thunder Gate to the inner Hozomon gate."
      ],
      tip: "Try ningyo-yaki, small sponge cakes filled with red bean paste.",
      visitMinutes: 30
    },
    "Ueno Park": {
      blurb: "One of Japan\u2019s first public parks, home to museums, a zoo and temples.",
      story: [
        "The park opened in 1873 on land that had belonged to the great Kan\u2019ei-ji temple, much of which burned in the Battle of Ueno in 1868. It is now Tokyo\u2019s busiest cherry-blossom spot."
      ],
      lookFor: ["The statue of Saigo Takamori walking his dog, near the south entrance"],
      visitMinutes: 45
    },
    "Tokyo National Museum": {
      blurb: "Japan\u2019s oldest and largest museum, full of samurai armour, scrolls and ceramics.",
      story: [
        "Founded in 1872, the museum holds the country\u2019s largest collection of Japanese art and antiquities. The main building covers Japanese art in chronological order."
      ],
      tip: "Pick one building; the whole museum takes more than a day.",
      visitMinutes: 120
    },
    "Meiji Jingu": {
      blurb: "A forest shrine to Emperor Meiji in the middle of the city.",
      story: [
        "The shrine was completed in 1920 to honour Emperor Meiji and Empress Shoken. Its forest was planted with around 100,000 trees donated from across Japan, and has grown into a quiet woodland."
      ],
      lookFor: ["The giant wooden torii gates", "The wall of sake barrels offered to the shrine"],
      visitMinutes: 45
    },
    "Takeshita Street": {
      blurb: "Harajuku\u2019s narrow lane of youth fashion, cr\xEApes and candy-coloured shops.",
      story: ["For decades this short street has been the centre of Tokyo\u2019s teenage street fashion."],
      tip: "Very crowded on weekends; weekday mornings are easier.",
      visitMinutes: 30
    },
    "Shibuya Crossing": {
      blurb: "The famous scramble crossing, where every light sends hundreds of people across.",
      story: [
        "When the lights turn red for cars, people cross in every direction at once. Next to the station stands the statue of Hachiko, the dog who waited here for his owner every day for about ten years after the owner\u2019s death in 1925."
      ],
      lookFor: ["The Hachiko statue by the station exit"],
      tip: "Watch from above at Shibuya Sky or a caf\xE9 overlooking the crossing.",
      visitMinutes: 20
    },
    "Tokyo Skytree": {
      blurb: "The tallest tower in the world at 634 metres.",
      story: ["Opened in 2012 as a broadcasting tower, it has two observation decks at 350 and 450 metres."],
      tip: "Go on a clear day, ideally near sunset.",
      visitMinutes: 75
    },
    /* ---------- Kamakura ---------- */
    "Tsurugaoka Hachimangu": {
      blurb: "Kamakura\u2019s great shrine, the spiritual heart of Japan\u2019s first shogunate.",
      story: [
        "The shrine was moved to this site in 1180 by Minamoto no Yoritomo, who went on to found the Kamakura shogunate, the first warrior government of Japan. The town grew up around the long avenue leading to it."
      ],
      lookFor: ["The raised walkway lined with cherry trees down the middle of the approach"],
      visitMinutes: 45
    },
    "Komachi-dori": {
      blurb: "A busy street of snack shops and crafts from the station toward the shrine.",
      story: ["The lane runs parallel to the shrine approach and is the place to try local snacks like whitebait crackers and sweet potato treats."],
      visitMinutes: 30
    },
    "Hase-dera": {
      blurb: "A hillside temple with a tall wooden Kannon and a view over the sea.",
      story: [
        "The temple houses a gilded wooden statue of the eleven-headed Kannon, about nine metres tall. Its gardens and terraces look out over Kamakura and the bay."
      ],
      lookFor: ["The rows of small jizo statues", "The view of the sea from the observation terrace"],
      visitMinutes: 45
    },
    "Kotoku-in Great Buddha": {
      blurb: "A 13th-century bronze Buddha, over 11 metres tall, sitting in the open air.",
      story: [
        "The bronze Amida Buddha was cast in the mid-13th century. It once sat inside a great hall, but the hall was destroyed in the 15th century, reputedly by a tsunami, and the Buddha has sat outdoors ever since."
      ],
      tip: "For a small fee you can step inside the statue.",
      visitMinutes: 30
    },
    /* ---------- Fuji Five Lakes ---------- */
    "Chureito Pagoda": {
      blurb: "A five-storey pagoda framing Mount Fuji, the classic Japan view.",
      story: [
        "The pagoda stands on the hillside above the Arakura Sengen Shrine and was built in 1963 as a memorial to the war dead. The view of Fuji behind it is one of the most photographed in the country."
      ],
      tip: "Go early morning, when Fuji is most often clear. Expect about 400 steps up.",
      visitMinutes: 60
    },
    "Kachi Kachi Ropeway": {
      blurb: "A short cable car up Mount Tenjo for views of Fuji and Lake Kawaguchi.",
      story: [
        "The ropeway is named after the folk tale \u201CKachi-kachi Yama\u201D, about a rabbit taking revenge on a mischievous tanuki, which is set on this mountain. Statues of the two characters wait at the top."
      ],
      visitMinutes: 45
    },
    "Oishi Park": {
      blurb: "Flower fields on the north shore with Fuji across the lake.",
      story: ["The park is planted with seasonal flowers: lavender in early summer and fiery red kochia bushes in autumn, all with Fuji rising behind the lake."],
      visitMinutes: 40
    },
    "Lake Kawaguchi shore walk": {
      blurb: "An easy walk along the lake with Fuji\u2019s reflection on calm days.",
      story: ["Lake Kawaguchi is the most visited of the Fuji Five Lakes, formed when lava flows from Fuji dammed the valleys around its base."],
      visitMinutes: 60
    },
    "Saiko Iyashi no Sato Nenba": {
      blurb: "A village of thatched farmhouses rebuilt as craft workshops.",
      story: [
        "A typhoon and landslide in 1966 destroyed the original village here. It was rebuilt with traditional thatched houses that now host craft workshops, small museums and tea houses, with Fuji behind."
      ],
      visitMinutes: 60
    },
    "Fugaku Wind Cave": {
      blurb: "A lava tube in the Aokigahara forest that stays cool all year.",
      story: [
        "The cave was formed by lava from Fuji\u2019s great eruption of 864, which also created the dense Aokigahara forest. It stays near freezing year-round and was once used to store silkworm cocoons and seeds."
      ],
      tip: "Bring a layer; it\u2019s cold inside even in summer.",
      visitMinutes: 30
    },
    "Narusawa Ice Cave": {
      blurb: "A lava cave where ice columns survive all summer.",
      story: ["Like the nearby Wind Cave, it formed when lava from Fuji cooled on the outside while still flowing inside. Ice fills its lower chamber year-round."],
      tip: "The passages are low; expect to crouch.",
      visitMinutes: 30
    }
  };
  var nameKey = (name) => name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  var BY_KEY = new Map(Object.entries(GUIDES).map(([name, g]) => [nameKey(name), g]));
  var ALIASES = {
    "lisbon cathedral": "S\xE9 de Lisboa",
    "castelo de sao jorge": "S\xE3o Jorge Castle",
    "torre de belem": "Bel\xE9m Tower",
    "mosteiro dos jeronimos": "Jer\xF3nimos Monastery",
    "torre dos clerigos": "Cl\xE9rigos Tower",
    "ponte luis i": "Dom Lu\xEDs I Bridge",
    "tram 28": "Tram 28 (Martim Moniz)",
    "convento do carmo": "Carmo Convent",
    "porto cathedral": "S\xE9 do Porto",
    "sensoji": "Senso-ji",
    "meiji shrine": "Meiji Jingu",
    "great buddha of kamakura": "Kotoku-in Great Buddha"
  };
  function guideFor(sight2) {
    if (sight2.guide) return sight2.guide;
    const key = nameKey(sight2.name);
    return BY_KEY.get(key) ?? (ALIASES[key] ? GUIDES[ALIASES[key]] : void 0);
  }

  // src/lib/walk.ts
  var DETOUR = 1.3;
  var WALK_KMH = 4.5;
  var MAX_WALK_KM = 2.5;
  var DEFAULT_VISIT_MIN = 30;
  function leg(a, b) {
    const straight = distanceKm(a, b);
    const km = straight * DETOUR;
    const walk = straight <= MAX_WALK_KM;
    const minutes2 = walk ? Math.max(1, Math.round(km / WALK_KMH * 60)) : Math.round(10 + km / 20 * 60);
    return { km, minutes: minutes2, walk };
  }
  function tourFor(days, index, reservations, planId) {
    const plan = reservations.find((r) => r.id === planId);
    if (plan?.kind !== "sights") return void 0;
    const stops = dayStops(days, index, reservations);
    const first = stops.findIndex((s2) => s2.reservationId === planId);
    let last = first;
    while (first >= 0 && last + 1 < stops.length && stops[last + 1].reservationId === planId) last++;
    const ordered = first >= 0 ? stops.slice(first, last + 1) : [];
    const byKey = new Map(plan.sights.map((s2) => [`${plan.id}:${s2.id}`, s2]));
    const tourStops = [];
    let prev = first > 0 ? stops[first - 1] : void 0;
    for (const st of ordered) {
      const sight2 = byKey.get(st.key);
      if (!sight2) continue;
      const guide = guideFor(sight2);
      tourStops.push({ sight: sight2, lat: st.lat, lng: st.lng, guide, visitMinutes: guide?.visitMinutes ?? DEFAULT_VISIT_MIN, legIn: prev ? leg(prev, st) : void 0 });
      prev = st;
    }
    const placed = new Set(tourStops.map((t) => t.sight.id));
    const between = tourStops.slice(1).map((t) => t.legIn);
    const to = first >= 0 ? stops[last + 1] : void 0;
    return {
      plan,
      stops: tourStops,
      unplaced: plan.sights.filter((s2) => !placed.has(s2.id)),
      from: first > 0 ? stops[first - 1] : void 0,
      to,
      legOut: to && prev ? leg(prev, to) : void 0,
      walkKm: between.reduce((a, l) => a + l.km, 0),
      walkMinutes: between.reduce((a, l) => a + l.minutes, 0),
      visitMinutes: tourStops.reduce((a, t) => a + t.visitMinutes, 0),
      budgetMinutes: Math.round(sightsHours(plan) * 60)
    };
  }
  function walkingUrl(points) {
    if (points.length < 2) return void 0;
    const ll = (p) => `${p.lat.toFixed(5)},${p.lng.toFixed(5)}`;
    const mid = points.slice(1, -1).slice(0, 9).map(ll).join("|");
    return `https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=${ll(points[0])}&destination=${ll(points[points.length - 1])}${mid ? `&waypoints=${encodeURIComponent(mid)}` : ""}`;
  }

  // src/lib/areas.ts
  var s = (name, lat, lng) => ({ name, lat, lng });
  var AREAS = [
    /* Lisbon */
    {
      id: "lis-alfama",
      city: "Lisbon",
      name: "Alfama & the castle",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "Lisbon\u2019s oldest quarter: castle walls, tiled viewpoints and the cathedral.",
      sights: [s("S\xE3o Jorge Castle", 38.7139, -9.1335), s("Miradouro da Gra\xE7a", 38.7163, -9.1316), s("Miradouro de Santa Luzia", 38.7118, -9.1302), s("S\xE9 de Lisboa", 38.71, -9.1335)]
    },
    {
      id: "lis-baixa",
      city: "Lisbon",
      name: "Baixa & Chiado",
      hours: 3,
      parts: ["afternoon", "morning"],
      blurb: "The grand riverfront square, the iron lift and the elegant shopping streets above.",
      sights: [s("Pra\xE7a do Com\xE9rcio", 38.7076, -9.1365), s("Elevador de Santa Justa", 38.7121, -9.1394), s("Carmo Convent", 38.712, -9.1406), s("Livraria Bertrand", 38.7108, -9.1418)]
    },
    {
      id: "lis-belem",
      city: "Lisbon",
      name: "Bel\xE9m",
      hours: 4,
      parts: ["morning", "afternoon"],
      blurb: "Monuments of the Age of Discovery, and the original custard tarts.",
      sights: [s("Jer\xF3nimos Monastery", 38.6979, -9.2068), s("Past\xE9is de Bel\xE9m", 38.6975, -9.2032), s("Bel\xE9m Tower", 38.6916, -9.216), s("MAAT", 38.6958, -9.1945)]
    },
    {
      id: "lis-sunset",
      city: "Lisbon",
      name: "Bairro Alto at sunset",
      hours: 3,
      parts: ["evening"],
      blurb: "Two of the best sunset viewpoints, then the bars and fado houses of the upper town.",
      sights: [s("Miradouro de Santa Catarina", 38.7096, -9.1474), s("Miradouro de S\xE3o Pedro de Alc\xE2ntara", 38.7155, -9.1446), s("Bairro Alto", 38.713, -9.145)]
    },
    {
      id: "lis-avenida",
      city: "Lisbon",
      name: "Gulbenkian & Avenida da Liberdade",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "A world-class private art collection, a hilltop park and Lisbon\u2019s grand boulevard.",
      sights: [s("Calouste Gulbenkian Museum", 38.7372, -9.1545), s("Parque Eduardo VII", 38.7286, -9.1527), s("Avenida da Liberdade", 38.7197, -9.1453)]
    },
    {
      id: "lis-sintra",
      city: "Lisbon",
      name: "Sintra day trip",
      hours: 8,
      parts: ["morning"],
      fullDay: true,
      skipIfBooked: ["sintra"],
      blurb: "Fairy-tale palaces in the hills, 40 minutes by train from Rossio.",
      sights: [s("Pena Palace", 38.7876, -9.3906), s("Moorish Castle", 38.7925, -9.3893), s("Sintra National Palace", 38.7976, -9.3906), s("Quinta da Regaleira", 38.7963, -9.3962)]
    },
    /* Porto */
    {
      id: "opo-ribeira",
      city: "Porto",
      name: "Ribeira & the cathedral",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "Down through the medieval lanes from the cathedral to the river.",
      sights: [s("S\xE9 do Porto", 41.1428, -8.6111), s("Igreja de S\xE3o Francisco", 41.1409, -8.6159), s("Pal\xE1cio da Bolsa", 41.1414, -8.6156), s("Ribeira", 41.1406, -8.6133)]
    },
    {
      id: "opo-centre",
      city: "Porto",
      name: "Cl\xE9rigos, Lello & Aliados",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "The tile-covered station, the famous bookshop and the baroque tower.",
      sights: [s("S\xE3o Bento Station", 41.1456, -8.6105), s("Avenida dos Aliados", 41.1489, -8.611), s("Livraria Lello", 41.1468, -8.6149), s("Cl\xE9rigos Tower", 41.1457, -8.6142), s("Igreja do Carmo", 41.1474, -8.6165)]
    },
    {
      id: "opo-bolhao",
      city: "Porto",
      name: "Bolh\xE3o & Santa Catarina",
      hours: 2,
      parts: ["morning", "afternoon"],
      blurb: "The market, a tiled chapel and a Belle \xC9poque caf\xE9 on the main shopping street.",
      sights: [s("Mercado do Bolh\xE3o", 41.149, -8.6064), s("Capela das Almas", 41.1494, -8.6062), s("Majestic Caf\xE9", 41.1468, -8.6066)]
    },
    {
      id: "opo-gaia",
      city: "Porto",
      name: "Gaia & the port cellars",
      hours: 3,
      parts: ["afternoon"],
      skipIfBooked: ["port wine", "cellar"],
      blurb: "Across the bridge to the wine lodges along the riverfront.",
      sights: [s("Dom Lu\xEDs I Bridge", 41.1399, -8.6094), s("Cais de Gaia", 41.1375, -8.613)]
    },
    {
      id: "opo-sunset",
      city: "Porto",
      name: "Sunset over the Douro",
      hours: 2,
      parts: ["evening"],
      blurb: "Across the top of the bridge to the terraces with the best view of the old town.",
      sights: [s("Dom Lu\xEDs I Bridge", 41.1399, -8.6094), s("Jardim do Morro", 41.1383, -8.6091), s("Serra do Pilar Monastery", 41.1385, -8.6085)]
    },
    {
      id: "opo-west",
      city: "Porto",
      name: "Gardens & the Atlantic",
      hours: 4,
      parts: ["afternoon"],
      blurb: "Hilltop gardens, then the historic tram out to where the river meets the sea.",
      sights: [s("Jardins do Pal\xE1cio de Cristal", 41.1482, -8.6255), s("Foz do Douro", 41.1496, -8.6762), s("Serralves", 41.1596, -8.6597)]
    },
    /* Tokyo */
    {
      id: "tyo-shinjuku",
      city: "Tokyo",
      name: "Shinjuku by night",
      hours: 3,
      parts: ["evening"],
      blurb: "A free observatory over the city, then tiny bars and smoky lanes.",
      sights: [s("Tokyo Metropolitan Government Building", 35.6896, 139.6917), s("Omoide Yokocho", 35.693, 139.6995), s("Golden Gai", 35.6938, 139.7046)]
    },
    {
      id: "tyo-tsukiji",
      city: "Tokyo",
      name: "Tsukiji & Ginza",
      hours: 3,
      parts: ["morning"],
      blurb: "Breakfast at the outer market, a garden by the bay, and Ginza\u2019s department stores.",
      sights: [s("Tsukiji Outer Market", 35.6654, 139.7707), s("Hama-rikyu Gardens", 35.66, 139.7631), s("Ginza", 35.6717, 139.765)]
    },
    {
      id: "tyo-palace",
      city: "Tokyo",
      name: "Imperial Palace & Marunouchi",
      hours: 3,
      parts: ["afternoon", "morning"],
      blurb: "Castle moats and gardens in the middle of the business district.",
      sights: [s("Imperial Palace East Gardens", 35.6852, 139.7528), s("Nijubashi Bridge", 35.6797, 139.75), s("Tokyo Station", 35.6812, 139.7671)]
    },
    {
      id: "tyo-asakusa",
      city: "Tokyo",
      name: "Asakusa & Ueno",
      hours: 4,
      parts: ["morning", "afternoon"],
      blurb: "Tokyo\u2019s oldest temple, its market street, and the museums of Ueno Park.",
      sights: [s("Senso-ji", 35.7148, 139.7967), s("Nakamise-dori", 35.7118, 139.7964), s("Ueno Park", 35.7148, 139.7731), s("Tokyo National Museum", 35.7188, 139.7765)]
    },
    {
      id: "tyo-kamakura",
      city: "Tokyo",
      name: "Kamakura day trip",
      hours: 8,
      parts: ["morning"],
      fullDay: true,
      skipIfBooked: ["kamakura"],
      blurb: "The Great Buddha, seaside temples and the old shogun capital, an hour from Tokyo.",
      sights: [s("Tsurugaoka Hachimangu", 35.3259, 139.5564), s("Komachi-dori", 35.321, 139.553), s("Hase-dera", 35.3127, 139.5334), s("Kotoku-in Great Buddha", 35.3168, 139.5357)]
    },
    /* Fujikawaguchiko */
    {
      id: "fuji-chureito",
      city: "Fujikawaguchiko",
      name: "Chureito Pagoda & lake views",
      hours: 3,
      parts: ["morning"],
      blurb: "The classic view of Fuji behind a five-storey pagoda, best early in the day.",
      sights: [s("Chureito Pagoda", 35.5011, 138.8016), s("Kachi Kachi Ropeway", 35.505, 138.7686), s("Oishi Park", 35.5225, 138.7536)]
    },
    {
      id: "fuji-west",
      city: "Fujikawaguchiko",
      name: "Saiko villages & caves",
      hours: 4,
      parts: ["afternoon", "morning"],
      blurb: "A rebuilt thatched village and lava caves on the quieter western lakes.",
      sights: [s("Saiko Iyashi no Sato Nenba", 35.4986, 138.6872), s("Fugaku Wind Cave", 35.4766, 138.667), s("Narusawa Ice Cave", 35.4704, 138.6732)]
    }
  ];

  // src/lib/suggest.ts
  var WINDOWS = { morning: [540, 780], afternoon: [780, 1080], evening: [1080, 1290] };
  var MIN_FREE = { morning: 150, afternoon: 150, evening: 120 };
  var SLOTS = ["morning", "afternoon", "evening"];
  var minutes = (hhmm) => {
    if (!hhmm) return void 0;
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  };
  var at = (local) => minutes(local ? timePart(local) : void 0);
  var fmt = (min) => formatTime(`${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`);
  function busyBlocks(day, byId, hasStayTonight) {
    const out = [];
    for (const e of day.entries) {
      const r = byId.get(e.reservationId);
      const t = minutes(e.time) ?? (r?.kind === "sights" && r.part ? minutes(DAY_PARTS[r.part].start) : void 0);
      if (!r || t === void 0) continue;
      const isEnd = e.key.endsWith(":end");
      switch (r.kind) {
        case "flight":
        case "train": {
          const flight = r.kind === "flight";
          const where = r.arrival.city ?? (r.kind === "train" ? r.arrival.name : void 0);
          if (isEnd) {
            out.push({ from: 0, to: t + (flight ? 75 : 30), after: `you arrive at ${fmt(t)}`, until: "" });
            break;
          }
          const arr = datePart(r.end?.local ?? "") === day.date ? at(r.end?.local) : void 0;
          const lastTrip = !hasStayTonight || arr === void 0;
          out.push({
            from: t - (flight ? 180 : 45),
            to: arr !== void 0 && !lastTrip ? arr + (flight ? 75 : 30) : 1440,
            after: arr !== void 0 ? `you arrive${where ? ` in ${where}` : ""} at ${fmt(arr)}` : "",
            until: flight ? `your ${fmt(t)} flight` : `the ${fmt(t)} train${where ? ` to ${where}` : ""}`
          });
          break;
        }
        case "activity":
        case "restaurant":
        case "other": {
          const end = at(r.end?.local) ?? t + (r.kind === "restaurant" ? 105 : 120);
          const what = r.kind === "restaurant" ? `dinner at ${fmt(t)}` : r.title;
          out.push({ from: t - 30, to: end + 15, after: r.kind === "restaurant" ? "dinner" : r.title, until: r.kind === "restaurant" ? what : `${r.title} at ${fmt(t)}` });
          break;
        }
        case "car":
          out.push(isEnd ? { from: t - 30, to: t + 15, after: "the car drop-off", until: "the car drop-off" } : { from: t, to: t + 45, after: "the car pick-up", until: `the ${fmt(t)} car pick-up` });
          break;
        case "sights": {
          const plan = r;
          if (plan.part === "anytime" && !timePart(plan.start.local)) break;
          const from = plan.part === "full-day" ? 540 : t;
          const to = plan.part === "full-day" ? 1080 : t + Math.round(sightsHours(plan) * 60);
          out.push({ from, to, after: plan.title, until: plan.title });
          break;
        }
        default:
          break;
      }
    }
    return out.sort((a, b) => a.from - b.from);
  }
  function longestFree(busy, start, end) {
    const blocks = busy.filter((b) => b.to > start && b.from < end).sort((a, b) => a.from - b.from);
    let best = { from: start, to: start };
    let cursor = start;
    let prev;
    for (const b of blocks) {
      if (b.from - cursor > best.to - best.from) best = { from: cursor, to: b.from, prev, next: b };
      if (b.to > cursor) {
        cursor = b.to;
        prev = b;
      }
    }
    if (end - cursor > best.to - best.from) best = { from: cursor, to: end, prev };
    return { ...best, length: Math.max(0, best.to - best.from) };
  }
  function reasonFor(run, part) {
    const after = run.prev?.after;
    const until = run.next?.until;
    if (after && until) return `Free after ${after}, until ${until}`;
    if (until) return `Free until ${until}`;
    if (after) return `Free after ${after}`;
    return part === "full-day" ? "Nothing booked all day" : `Nothing booked this ${part}`;
  }
  function suggestPlans(days, reservations, opts = {}) {
    const byId = new Map(reservations.map((r) => [r.id, r]));
    const tripIds = new Set(days.flatMap((d) => [...d.entries.map((e) => e.reservationId), d.stay?.id].filter(Boolean)));
    const tripItems = [...tripIds].map((id) => byId.get(id)).filter((r) => !!r);
    const planned = new Set(tripItems.flatMap((r) => r.kind === "sights" ? r.sights.map((s2) => nameKey(s2.name)) : []));
    const booked = tripItems.filter((r) => r.kind !== "sights").map((r) => nameKey(`${r.title} ${r.notes ?? ""}`)).join(" | ");
    const dismissed = new Set(opts.dismissed ?? []);
    const ideas = [...opts.extraAreas ?? [], ...AREAS];
    const usedAreas = /* @__PURE__ */ new Set();
    const out = [];
    const pick = (city, date, part, free, fullDay) => {
      for (const area of ideas) {
        if (nameKey(area.city) !== nameKey(city) || !!area.fullDay !== fullDay || usedAreas.has(area.id)) continue;
        if (!fullDay && (!area.parts.includes(part) || area.hours * 60 > free + 30)) continue;
        if (dismissed.has(`${date}|${part}|${area.id}`)) continue;
        if (area.skipIfBooked?.some((w) => booked.includes(nameKey(w)))) continue;
        const sights = area.sights.filter((s2) => !planned.has(nameKey(s2.name)));
        if (sights.length < Math.min(2, area.sights.length)) continue;
        return { area, sights };
      }
      return void 0;
    };
    days.forEach((day, i) => {
      if (opts.today && day.date < opts.today) return;
      const lastNight = i > 0 ? days[i - 1].stay : void 0;
      const arrives = day.entries.some((e) => e.key.endsWith(":end") && ["flight", "train"].includes(e.kind));
      if (!lastNight && !arrives) return;
      const busy = busyBlocks(day, byId, !!day.stay);
      if (!lastNight) {
        const landed = Math.min(...busy.filter((b) => b.after.startsWith("you arrive")).map((b) => b.to));
        busy.push({ from: 0, to: landed, after: "", until: "" });
      }
      const firstDeparture = Math.min(
        ...day.entries.filter((e) => ["flight", "train"].includes(e.kind) && e.key.endsWith(":start")).map((e) => minutes(e.time) ?? 1440),
        1440
      );
      const cityAt = (min) => min < firstDeparture ? lastNight?.place.city ?? day.stay?.place.city : day.stay?.place.city ?? lastNight?.place.city;
      const free = new Map(SLOTS.map((p) => [p, longestFree(busy, ...WINDOWS[p])]));
      const isFree = (p) => free.get(p).length >= MIN_FREE[p];
      const open = new Set(SLOTS.filter(isFree));
      for (const e of day.entries) {
        const r = byId.get(e.reservationId);
        if (r?.kind !== "sights" || r.part !== "anytime" || timePart(r.start.local)) continue;
        let need = Math.round(sightsHours(r) * 60);
        for (const p of SLOTS) {
          if (need <= 0) break;
          if (open.delete(p)) need -= free.get(p).length;
        }
      }
      const push = (part, city2, found, reason) => {
        usedAreas.add(found.area.id);
        found.sights.forEach((s2) => planned.add(nameKey(s2.name)));
        out.push({ key: `${day.date}|${part}|${found.area.id}`, dayIndex: i, date: day.date, part, city: city2, ...found, reason });
      };
      const wholeDay = longestFree(busy, 540, 1080);
      const city = cityAt(540);
      if (lastNight && day.stay && wholeDay.length >= 480 && open.has("morning") && open.has("afternoon") && city && cityAt(1080) === city) {
        const found = pick(city, day.date, "full-day", wholeDay.length, true);
        if (found) {
          push("full-day", city, found, reasonFor(wholeDay, "full-day"));
          open.delete("morning");
          open.delete("afternoon");
        }
      }
      for (const p of SLOTS) {
        if (!open.has(p)) continue;
        const run = free.get(p);
        const c = cityAt(run.from);
        if (!c) continue;
        const found = pick(c, day.date, p, run.length, false);
        if (found) push(p, c, found, reasonFor(run, p));
      }
    });
    return out;
  }
  function planFromSuggestion(sg) {
    const full = sg.part === "full-day";
    return {
      id: `sg_${sg.date}_${sg.part}_${sg.area.id}`,
      kind: "sights",
      title: sg.area.name,
      part: sg.part,
      durationHours: full ? void 0 : sg.area.hours,
      start: { local: sg.date },
      sights: sg.sights.map((s2, n) => ({ id: `${sg.area.id}-${n}`, name: s2.name, place: { name: s2.name, lat: s2.lat, lng: s2.lng } })),
      confidence: "manual"
    };
  }
  return __toCommonJS(lib_entry_exports);
})();
