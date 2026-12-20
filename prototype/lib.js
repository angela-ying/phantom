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
    acceptReservation: () => acceptReservation,
    addDays: () => addDays,
    bestOrder: () => bestOrder,
    buildTimeline: () => buildTimeline,
    cityKey: () => cityKey,
    currentOrNextTrip: () => currentOrNextTrip,
    datePart: () => datePart,
    dayStops: () => dayStops,
    daysBetween: () => daysBetween,
    demoReservations: () => demoReservations,
    directionsUrl: () => directionsUrl,
    distanceKm: () => distanceKm,
    firstName: () => firstName,
    formatDay: () => formatDay,
    formatRange: () => formatRange,
    formatTime: () => formatTime,
    groupIntoTrips: () => groupIntoTrips,
    guideFor: () => guideFor,
    inboxItems: () => inboxItems,
    isFor: () => isFor,
    leg: () => leg,
    peopleLabel: () => peopleLabel,
    planFromSuggestion: () => planFromSuggestion,
    routeKm: () => routeKm,
    sightsLabel: () => sightsLabel,
    suggestPlans: () => suggestPlans,
    suggestTrip: () => suggestTrip,
    timePart: () => timePart,
    today: () => today,
    tourFor: () => tourFor,
    tripChecks: () => tripChecks,
    tripPeople: () => tripPeople,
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
    const push = (s4, p) => {
      if (!located(p)) return;
      const prev = out[out.length - 1];
      if (prev && distanceKm(prev, p) < 0.05) {
        if (s4.time && !prev.time) prev.time = s4.time;
        return;
      }
      out.push({ ...s4, lat: p.lat, lng: p.lng });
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
          r.sights.forEach((s4, i) => push({ ...base, key: `${r.id}:${s4.id}`, time: i === 0 ? e.time : void 0, name: s4.name }, s4.place));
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
    return `https://www.google.com/maps/dir/${stops.map((s4) => `${s4.lat.toFixed(5)},${s4.lng.toFixed(5)}`).join("/")}`;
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

  // src/lib/content/nz.ts
  var s = (name, lat, lng) => ({ name, lat, lng });
  var NZ_AREAS = [
    /* Auckland */
    {
      id: "akl-waterfront",
      city: "Auckland",
      name: "Waterfront & Sky Tower",
      hours: 3,
      parts: ["afternoon", "morning"],
      blurb: "Up the Sky Tower, then along the harbour from Britomart to Wynyard Quarter.",
      sights: [s("Sky Tower", -36.8485, 174.7621), s("Britomart", -36.8442, 174.7682), s("Viaduct Harbour", -36.8433, 174.759), s("Wynyard Quarter", -36.8402, 174.7568)]
    },
    {
      id: "akl-domain",
      city: "Auckland",
      name: "Auckland Museum & Parnell",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "The best M\u0101ori and Pacific collection anywhere, the Domain glasshouses and Parnell\u2019s villas.",
      sights: [s("Auckland War Memorial Museum", -36.8604, 174.7778), s("Auckland Domain Wintergardens", -36.8615, 174.774), s("Parnell", -36.856, 174.779)]
    },
    {
      id: "akl-volcanoes",
      city: "Auckland",
      name: "Mount Eden & One Tree Hill",
      hours: 3,
      parts: ["afternoon", "morning"],
      blurb: "Two of Auckland\u2019s volcanic cones, with views over the whole isthmus.",
      sights: [s("Maungawhau / Mount Eden", -36.8767, 174.764), s("Cornwall Park", -36.896, 174.784), s("Maungakiekie / One Tree Hill", -36.9003, 174.783)]
    },
    {
      id: "akl-waiheke",
      city: "Auckland",
      name: "Waiheke Island day trip",
      hours: 8,
      parts: ["morning"],
      fullDay: true,
      skipIfBooked: ["waiheke"],
      blurb: "A 40-minute ferry to beaches, vineyards and a relaxed island village.",
      sights: [s("Matiatia Wharf", -36.7795, 174.9905), s("Oneroa", -36.786, 175.009), s("Onetangi Beach", -36.787, 175.071)]
    },
    {
      id: "akl-waitomo",
      city: "Auckland",
      name: "Waitomo Glowworm Caves day trip",
      hours: 9,
      parts: ["morning"],
      fullDay: true,
      skipIfBooked: ["waitomo"],
      blurb: "A boat ride under a ceiling of glowworms, two and a half hours south of the city.",
      sights: [s("Waitomo Glowworm Caves", -38.261, 175.104), s("Ruakuri Cave", -38.269, 175.083)]
    },
    /* Rotorua */
    {
      id: "rot-tepuia",
      city: "Rotorua",
      name: "Te Puia & Whakarewarewa",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "Geysers, boiling mud and a M\u0101ori village where people still cook in the hot pools.",
      sights: [s("Te Puia", -38.163, 176.25), s("Whakarewarewa Living M\u0101ori Village", -38.162, 176.256)]
    },
    {
      id: "rot-lakefront",
      city: "Rotorua",
      name: "Lakefront & Government Gardens",
      hours: 2,
      parts: ["afternoon", "morning"],
      blurb: "The Tudor-style bath house, free steaming mud pools and a lakeside M\u0101ori village.",
      sights: [s("Kuirau Park", -38.1335, 176.2425), s("\u014Chinemutu", -38.13, 176.248), s("Government Gardens", -38.1395, 176.258)]
    },
    {
      id: "rot-redwoods",
      city: "Rotorua",
      name: "The Redwoods",
      hours: 2,
      parts: ["morning", "afternoon", "evening"],
      blurb: "A forest of giant Californian redwoods with a lantern-lit walkway in the treetops.",
      sights: [s("The Redwoods", -38.158, 176.274), s("Redwoods Treewalk", -38.1586, 176.2745)]
    },
    {
      id: "rot-evening",
      city: "Rotorua",
      name: "Hot pools & Eat Streat",
      hours: 3,
      parts: ["evening"],
      blurb: "A soak in lakeside mineral pools, then dinner on the town\u2019s restaurant street.",
      sights: [s("Polynesian Spa", -38.137, 176.259), s("Eat Streat", -38.137, 176.253)]
    },
    {
      id: "rot-hobbiton",
      city: "Rotorua",
      name: "Hobbiton day trip",
      hours: 6,
      parts: ["morning"],
      fullDay: true,
      skipIfBooked: ["hobbiton"],
      blurb: "The Shire from the Lord of the Rings films, on a working farm an hour away.",
      sights: [s("Hobbiton Movie Set", -37.8721, 175.6828), s("The Green Dragon Inn", -37.8718, 175.6833)]
    },
    {
      id: "rot-taupo",
      city: "Rotorua",
      name: "Wai-O-Tapu & Taup\u014D day trip",
      hours: 8,
      parts: ["morning"],
      fullDay: true,
      skipIfBooked: ["wai-o-tapu", "waiotapu"],
      blurb: "Technicolour thermal pools, then the roaring Huka Falls and New Zealand\u2019s biggest lake.",
      sights: [s("Wai-O-Tapu", -38.356, 176.37), s("Huka Falls", -38.649, 176.089), s("Lake Taup\u014D", -38.6857, 176.0702)]
    },
    /* Taupō */
    {
      id: "tpo-falls",
      city: "Taup\u014D",
      name: "Huka Falls & the lakefront",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "The Waikato River forced through a narrow gorge, and the lake that fills a volcano.",
      sights: [s("Huka Falls", -38.649, 176.089), s("Lake Taup\u014D", -38.6857, 176.0702)]
    },
    /* Wellington */
    {
      id: "wlg-tepapa",
      city: "Wellington",
      name: "Te Papa & the waterfront",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "The national museum, then the harbour walk round to Oriental Bay.",
      sights: [s("Te Papa", -41.2905, 174.782), s("Oriental Bay", -41.292, 174.791)]
    },
    {
      id: "wlg-cablecar",
      city: "Wellington",
      name: "Cable car, Botanic Garden & Parliament",
      hours: 3,
      parts: ["afternoon", "morning"],
      blurb: "Ride up to the gardens, walk down through the roses, finish at the Beehive.",
      sights: [s("Wellington Cable Car", -41.2852, 174.7761), s("Wellington Botanic Garden", -41.282, 174.768), s("The Beehive", -41.2785, 174.7762)]
    },
    {
      id: "wlg-evening",
      city: "Wellington",
      name: "Mount Victoria & Cuba Street",
      hours: 3,
      parts: ["evening"],
      blurb: "Sunset over the harbour from the lookout, then dinner on the city\u2019s liveliest street.",
      sights: [s("Mount Victoria Lookout", -41.2963, 174.7943), s("Cuba Street", -41.295, 174.7745)]
    },
    /* Christchurch */
    {
      id: "chc-centre",
      city: "Christchurch",
      name: "The rebuilt city centre",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "How the city came back after the 2011 earthquake, from the cathedral to the river.",
      sights: [s("ChristChurch Cathedral", -43.531, 172.637), s("Cardboard Cathedral", -43.5335, 172.643), s("New Regent Street", -43.529, 172.639), s("Riverside Market", -43.532, 172.634)]
    },
    {
      id: "chc-gardens",
      city: "Christchurch",
      name: "Botanic Gardens & the Avon",
      hours: 2,
      parts: ["afternoon", "morning"],
      blurb: "A punt down the river past one of the finest gardens in the country.",
      sights: [s("Christchurch Botanic Gardens", -43.5305, 172.621), s("Antigua Boat Sheds", -43.535, 172.624)]
    },
    {
      id: "chc-akaroa",
      city: "Christchurch",
      name: "Akaroa day trip",
      hours: 8,
      parts: ["morning"],
      fullDay: true,
      skipIfBooked: ["akaroa"],
      blurb: "A French-flavoured harbour village in an old volcano, with dolphins in the bay.",
      sights: [s("Akaroa", -43.8037, 172.968), s("Akaroa Harbour", -43.83, 172.95)]
    },
    /* Queenstown */
    {
      id: "zqn-town",
      city: "Queenstown",
      name: "Skyline & the lakefront",
      hours: 3,
      parts: ["afternoon", "morning"],
      blurb: "Up the gondola for the view, then the gardens and the old steamship on the lake.",
      sights: [s("Skyline Queenstown", -45.031, 168.657), s("Queenstown Gardens", -45.037, 168.662), s("TSS Earnslaw", -45.033, 168.659)]
    },
    {
      id: "zqn-arrowtown",
      city: "Queenstown",
      name: "Arrowtown",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "A gold-rush town 20 minutes away, with the restored huts of its Chinese miners.",
      sights: [s("Arrowtown", -44.941, 168.832), s("Arrowtown Chinese Settlement", -44.94, 168.829), s("Lakes District Museum", -44.9415, 168.833)]
    },
    {
      id: "zqn-evening",
      city: "Queenstown",
      name: "Sunset on Queenstown Bay",
      hours: 2,
      parts: ["evening"],
      blurb: "The bay beach at golden hour, then the town\u2019s famous burger.",
      sights: [s("Queenstown Bay", -45.033, 168.661), s("Fergburger", -45.0322, 168.6585)]
    },
    {
      id: "zqn-milford",
      city: "Queenstown",
      name: "Milford Sound day trip",
      hours: 12,
      parts: ["morning"],
      fullDay: true,
      skipIfBooked: ["milford"],
      blurb: "A long, spectacular drive through Fiordland to the most famous fiord in the country.",
      sights: [s("Mirror Lakes", -45.038, 168.045), s("Homer Tunnel", -44.767, 168.079), s("Milford Sound", -44.6414, 167.8974)]
    },
    /* Wānaka */
    {
      id: "wka-lake",
      city: "Wanaka",
      name: "Lake W\u0101naka & the famous tree",
      hours: 3,
      parts: ["morning", "afternoon", "evening"],
      blurb: "The lakefront, the willow that grows in the water, and a house of optical illusions.",
      sights: [s("That Wanaka Tree", -44.699, 169.118), s("W\u0101naka lakefront", -44.697, 169.137), s("Puzzling World", -44.699, 169.16)]
    },
    /* Takapō / Lake Tekapo */
    {
      id: "tek-stars",
      city: "Lake Tekapo",
      name: "Church of the Good Shepherd & the stars",
      hours: 3,
      parts: ["evening", "afternoon"],
      blurb: "A stone chapel on a turquoise lake, and some of the darkest skies on Earth.",
      sights: [s("Church of the Good Shepherd", -44.005, 170.485), s("Mount John Observatory", -43.986, 170.465)]
    },
    {
      id: "tek-aoraki",
      city: "Lake Tekapo",
      name: "Aoraki / Mount Cook day trip",
      hours: 8,
      parts: ["morning"],
      fullDay: true,
      blurb: "A flat walk to a glacier lake beneath New Zealand\u2019s highest mountain.",
      sights: [s("Hooker Valley Track", -43.718, 170.093), s("Tasman Glacier viewpoint", -43.69, 170.165)]
    }
  ];
  var NZ_GUIDES = {
    "Sky Tower": {
      blurb: "Auckland\u2019s 328-metre needle, with a glass floor and a view of the whole region.",
      story: ["Opened in 1997, the tower was for years the tallest freestanding structure in the Southern Hemisphere. From the main deck you can see the harbour, the islands of the Hauraki Gulf and the volcanic cones that dot the city."],
      lookFor: ["The glass floor panels on the main observation level", "People leaping off the SkyJump, a cable-controlled base jump"],
      tip: "Go just before sunset to see the city by day and by night.",
      visitMinutes: 60
    },
    Britomart: {
      blurb: "A few blocks of restored Victorian and Edwardian warehouses around the old Chief Post Office.",
      story: ["Britomart grew up on land reclaimed from the harbour in the 19th century. Its brick warehouses were restored from the 2000s into shops, bars and restaurants, and the 1912 Chief Post Office became the entrance to the city\u2019s main train station."],
      visitMinutes: 30
    },
    "Viaduct Harbour": {
      blurb: "The marina rebuilt for Auckland\u2019s first America\u2019s Cup defence.",
      story: ["The old commercial basin was transformed in the late 1990s to host the America\u2019s Cup in 2000, which New Zealand had won in 1995. Superyachts, bars and the New Zealand Maritime Museum now line the water."],
      lookFor: ["The New Zealand Maritime Museum on the eastern side"],
      visitMinutes: 30
    },
    "Wynyard Quarter": {
      blurb: "A former industrial wharf turned into Auckland\u2019s waterfront playground.",
      story: ["Fuel tanks and fishing sheds once filled this wharf. Since 2011 it has opened up to the public, with old silos kept as landmarks, a lifting bridge and restaurants by the fish market."],
      lookFor: ["Silo Park, where old cement silos host outdoor films in summer"],
      visitMinutes: 40
    },
    "Auckland War Memorial Museum": {
      blurb: "A neoclassical war memorial on a hilltop, holding the world\u2019s finest M\u0101ori and Pacific collections.",
      story: [
        "The museum opened in its current building in 1929 as a memorial to Aucklanders who died in the First World War. Its halls of remembrance list the names of the fallen.",
        "Downstairs, the M\u0101ori court holds Hotunui, a fully carved meeting house from the 1870s, and Te Toki a Tapiri, a war canoe carved from a single t\u014Dtara tree."
      ],
      lookFor: ["Hotunui, the carved meeting house", "The daily M\u0101ori cultural performance"],
      visitMinutes: 120
    },
    "Auckland Domain Wintergardens": {
      blurb: "Two early 20th-century glasshouses, one tropical and one temperate, around a courtyard pool.",
      story: ["The Domain is Auckland\u2019s oldest park, built around an old volcanic crater. The Wintergardens\u2019 Victorian-style glasshouses face each other across a sunken courtyard and fernery."],
      visitMinutes: 30
    },
    Parnell: {
      blurb: "One of Auckland\u2019s oldest suburbs, full of wooden villas, caf\xE9s and boutiques.",
      story: ["Parnell was settled from the 1840s. Its main street keeps many colonial-era buildings, and nearby are the Holy Trinity Cathedral and the Parnell Rose Gardens."],
      tip: "The rose gardens are at their best from November to March.",
      visitMinutes: 45
    },
    "Maungawhau / Mount Eden": {
      blurb: "Auckland\u2019s highest volcanic cone, with a deep grassy crater and 360\xB0 views.",
      story: ["Maungawhau is one of about 50 volcanoes in the Auckland volcanic field. Its slopes still show the terraces of a M\u0101ori p\u0101 (fortified village). The crater is sacred, so walk around its rim, not into it."],
      tip: "Cars are no longer allowed to the top; walk up from the base in about 20 minutes.",
      visitMinutes: 45
    },
    "Cornwall Park": {
      blurb: "A farm park in the middle of the city, with sheep grazing under the trees.",
      story: ["Sir John Logan Campbell, often called the father of Auckland, gave the park to the people of New Zealand in 1901. It is still a working farm."],
      visitMinutes: 30
    },
    "Maungakiekie / One Tree Hill": {
      blurb: "The largest p\u0101 site in New Zealand, crowned by an obelisk.",
      story: ["Before Europeans arrived, thousands of people lived on the terraced slopes of this cone. The lone pine that gave it its English name was attacked by protesters and removed in 2000; native trees were planted at the summit in 2016."],
      lookFor: ["The grave of Sir John Logan Campbell beside the obelisk"],
      visitMinutes: 45
    },
    "Matiatia Wharf": {
      blurb: "Where the ferry from downtown Auckland lands on Waiheke.",
      story: ["Waiheke is the second-largest island in the Hauraki Gulf. From the wharf, buses and taxis run to the village of Oneroa and the vineyards."],
      tip: "An island bus pass is the easiest way to get around.",
      visitMinutes: 10
    },
    Oneroa: {
      blurb: "Waiheke\u2019s main village, on a ridge above a sheltered beach.",
      story: ["Oneroa has caf\xE9s, galleries and a beach a short walk below the main street. Many of the island\u2019s wineries are a few minutes away by bus."],
      visitMinutes: 60
    },
    "Onetangi Beach": {
      blurb: "A long sandy beach on the island\u2019s north side.",
      story: ["Onetangi is the island\u2019s longest beach, with beachfront restaurants and calm water in summer."],
      visitMinutes: 60
    },
    "Waitomo Glowworm Caves": {
      blurb: "Limestone caves where thousands of glowworms light the ceiling like stars.",
      story: [
        "The caves were first explored in 1887 by the M\u0101ori chief Tane Tinorau and the English surveyor Fred Mace, who floated in on a raft. Descendants of Tinorau still work here.",
        "The glowworms are the larvae of a native fungus gnat. They hang sticky threads to catch insects drawn to their light."
      ],
      tip: "Photos aren\u2019t allowed in the glowworm grotto. Tours are timed; book ahead.",
      visitMinutes: 60
    },
    "Ruakuri Cave": {
      blurb: "A cave entered by a spiral ramp, with glowworms and limestone formations.",
      story: ["Ruakuri means \u201Cden of dogs\u201D, after wild dogs that once lived at the entrance. A walkway winds through its chambers, which you can visit on a longer guided tour."],
      visitMinutes: 120
    },
    "Te Puia": {
      blurb: "A geothermal valley with the Southern Hemisphere\u2019s biggest active geyser.",
      story: [
        "P\u014Dhutu geyser erupts once or twice an hour, sometimes up to 30 metres high. Around it are boiling mud pools and silica terraces.",
        "Te Puia is also home to the national schools of M\u0101ori carving and weaving, where you can watch students at work."
      ],
      lookFor: ["P\u014Dhutu erupting", "The carving school", "The kiwi house"],
      visitMinutes: 120
    },
    "Whakarewarewa Living M\u0101ori Village": {
      blurb: "A village where the T\u016Bhourangi Ng\u0101ti W\u0101hiao people live and cook with geothermal heat.",
      story: ["Families have lived among these hot springs for generations. Residents guide visitors through the village and show how food is cooked in steam boxes and boiling pools."],
      tip: "Try corn cooked in the hot pool.",
      visitMinutes: 75
    },
    "Kuirau Park": {
      blurb: "A free public park with steaming lakes and bubbling mud pools.",
      story: ["Thermal activity here is so lively that a hydrothermal eruption in 2001 threw mud and rocks across the park. Paths wind between fenced pools, and there are free hot foot baths."],
      visitMinutes: 30
    },
    "\u014Chinemutu": {
      blurb: "A lakeside M\u0101ori village with steam rising between the houses.",
      story: ["\u014Chinemutu is the home of Ng\u0101ti Whakaue. St Faith\u2019s Church, built in 1914, has a window where a figure of Christ in a M\u0101ori cloak seems to walk on the lake outside."],
      lookFor: ["The etched window in St Faith\u2019s Church", "The carved meeting house Tama-te-Kapua"],
      tip: "This is a living village: be respectful and don\u2019t enter the marae without an invitation.",
      visitMinutes: 30
    },
    "Government Gardens": {
      blurb: "Formal gardens around Rotorua\u2019s Tudor-style bath house.",
      story: ["Ng\u0101ti Whakaue gifted the land in the 1880s. The Bath House, opened in 1908 as a spa, became the Rotorua Museum; it has been closed for earthquake strengthening since 2016 but is still the town\u2019s most photographed building."],
      visitMinutes: 30
    },
    "The Redwoods": {
      blurb: "Giant Californian redwoods planted as an experiment over a century ago.",
      story: ["The trees were planted from 1901 to test which timbers would grow well in New Zealand. The redwoods thrived and now tower over walking and biking trails."],
      visitMinutes: 60
    },
    "Redwoods Treewalk": {
      blurb: "A walkway of suspension bridges strung between the redwoods.",
      story: ["The walkway runs about 20 metres above the forest floor. At night it is lit by lanterns designed by the New Zealand designer David Trubridge."],
      tip: "Go after dark for the lanterns.",
      visitMinutes: 45
    },
    "Polynesian Spa": {
      blurb: "Mineral hot pools on the edge of Lake Rotorua.",
      story: ["People have bathed in the springs here since the 1870s, when a priest said the water eased his arthritis. Today there are acidic and alkaline pools looking over the lake."],
      visitMinutes: 90
    },
    "Eat Streat": {
      blurb: "A covered street of restaurants at the lake end of Tutanekai Street.",
      story: ["Rotorua\u2019s main dining strip, with everything from M\u0101ori-inspired dishes to pizza."],
      visitMinutes: 75
    },
    "Hobbiton Movie Set": {
      blurb: "The Shire, built on a sheep farm for the Lord of the Rings and The Hobbit.",
      story: ["Peter Jackson\u2019s location scouts spotted the Alexander family farm in 1998. The set was rebuilt to last for The Hobbit films, with 44 hobbit holes, gardens and the Mill."],
      tip: "Visits are by guided tour only; book well ahead.",
      visitMinutes: 120
    },
    "The Green Dragon Inn": {
      blurb: "The Shire\u2019s pub, where tours end with a drink.",
      story: ["Built as a full working inn for the films, it serves ales and ginger beer brewed for the set."],
      visitMinutes: 20
    },
    "Wai-O-Tapu": {
      blurb: "The most colourful thermal area in New Zealand.",
      story: [
        "Wai-O-Tapu means \u201Csacred waters\u201D. The Champagne Pool, about 65 metres across and around 74\xB0C, is rimmed in orange from mineral deposits, and the Devil\u2019s Bath is a startling lime green.",
        "The Lady Knox Geyser is set off every morning at 10:15 with soap, a trick said to have been discovered by prisoners washing their clothes in it in the early 1900s."
      ],
      tip: "Arrive by 10 am to see Lady Knox, which is a short drive from the main entrance.",
      visitMinutes: 90
    },
    "Huka Falls": {
      blurb: "The Waikato River forced through a narrow gorge in a torrent of blue-white water.",
      story: ["The country\u2019s longest river narrows here from about 100 metres to around 15, pushing more than 200,000 litres a second over the falls."],
      tip: "The footbridge over the gorge is the best view.",
      visitMinutes: 30
    },
    "Lake Taup\u014D": {
      blurb: "New Zealand\u2019s largest lake, filling the crater of a supervolcano.",
      story: ["The lake fills a caldera formed by enormous eruptions; the most recent big one, around 1,800 years ago, was among the most violent in the world in the last 5,000 years."],
      lookFor: ["The Ng\u0101toroirangi rock carvings at Mine Bay, reached by boat"],
      visitMinutes: 45
    },
    "Te Papa": {
      blurb: "New Zealand\u2019s national museum, free and endlessly varied.",
      story: ["Te Papa Tongarewa opened on the waterfront in 1998. It covers the country\u2019s nature, history and art, and includes a working marae."],
      lookFor: ["The Gallipoli exhibition, with giant figures made by Weta Workshop", "The colossal squid"],
      visitMinutes: 120
    },
    "Oriental Bay": {
      blurb: "Wellington\u2019s city beach and promenade.",
      story: ["A short walk from the centre, the bay has a sandy beach, swimming platforms and pastel houses on the hill behind."],
      visitMinutes: 30
    },
    "Wellington Cable Car": {
      blurb: "A red funicular running up from Lambton Quay since 1902.",
      story: ["The cable car climbs to the suburb of Kelburn in about five minutes. At the top are a lookout and a small museum of its history."],
      visitMinutes: 30
    },
    "Wellington Botanic Garden": {
      blurb: "Hillside gardens with native forest and a formal rose garden.",
      story: ["Founded in 1868, the garden mixes protected native bush with exotic trees. Walk down from the cable car to the Lady Norwood Rose Garden."],
      visitMinutes: 60
    },
    "The Beehive": {
      blurb: "The round executive wing of New Zealand\u2019s Parliament.",
      story: ["Designed by the British architect Sir Basil Spence and built between 1969 and 1981, the Beehive houses the Prime Minister\u2019s and ministers\u2019 offices."],
      tip: "Free guided tours of Parliament leave from the visitor centre.",
      visitMinutes: 45
    },
    "Mount Victoria Lookout": {
      blurb: "A hilltop lookout over the city, harbour and airport.",
      story: ["The town belt forest on Mount Victoria was used for scenes in the first Lord of the Rings film, including the hobbits hiding from a Black Rider."],
      visitMinutes: 40
    },
    "Cuba Street": {
      blurb: "Wellington\u2019s bohemian street of caf\xE9s, bars and secondhand shops.",
      story: ["The pedestrian mall is famous for its Bucket Fountain, installed in 1969, which tips water unpredictably onto passers-by."],
      visitMinutes: 60
    },
    "ChristChurch Cathedral": {
      blurb: "The Gothic Revival cathedral at the city\u2019s heart, being rebuilt after the 2011 earthquake.",
      story: ["Designed by George Gilbert Scott and completed in 1904, the cathedral lost its spire in the February 2011 earthquake that killed 185 people. After years of debate it is being reinstated."],
      visitMinutes: 20
    },
    "Cardboard Cathedral": {
      blurb: "A temporary cathedral built from cardboard tubes by Shigeru Ban.",
      story: ["The Japanese architect, known for disaster-relief buildings, designed this A-frame church, which opened in 2013. Its triangular stained-glass end wall uses images from the old cathedral\u2019s rose window."],
      visitMinutes: 20
    },
    "New Regent Street": {
      blurb: "A pastel row of Spanish Mission-style shops from the 1930s, with a heritage tram running through.",
      story: ["Built in 1932 as one of the country\u2019s first pedestrian shopping streets, it was restored after the earthquakes."],
      visitMinutes: 20
    },
    "Riverside Market": {
      blurb: "An indoor food market by the Avon River.",
      story: ["Opened in 2019 as part of the rebuild, it gathers produce stalls, bakeries and eateries under one roof."],
      visitMinutes: 45
    },
    "Christchurch Botanic Gardens": {
      blurb: "One of the great gardens of New Zealand, wrapped in a bend of the Avon.",
      story: ["The gardens were founded in 1863 with the planting of an English oak to mark the marriage of Britain\u2019s Prince of Wales. Their conservatories, rose garden and huge old trees sit beside Hagley Park."],
      visitMinutes: 60
    },
    "Antigua Boat Sheds": {
      blurb: "Boat sheds from 1882 where punts set off down the Avon.",
      story: ["Punters in Edwardian dress pole flat-bottomed boats along the river past the Botanic Gardens, a nod to Christchurch\u2019s English roots."],
      visitMinutes: 45
    },
    Akaroa: {
      blurb: "A harbour village with French street names, settled in 1840.",
      story: ["French settlers arrived here in 1840, just after Britain claimed sovereignty. The village keeps French street names and colonial cottages inside the crater of an ancient volcano."],
      visitMinutes: 90
    },
    "Akaroa Harbour": {
      blurb: "A sheltered harbour where you can see the rare Hector\u2019s dolphin.",
      story: ["Hector\u2019s dolphins, among the smallest in the world, are found only in New Zealand. Harbour cruises often spot them."],
      visitMinutes: 120
    },
    "Skyline Queenstown": {
      blurb: "A gondola up Bob\u2019s Peak for the classic view over Lake Wakatipu.",
      story: ["The gondola rises about 450 metres above town. At the top are restaurants, a luge track and the view over the lake to The Remarkables."],
      visitMinutes: 90
    },
    "Queenstown Gardens": {
      blurb: "A peninsula park jutting into the lake beside town.",
      story: ["The gardens were set aside in the 1860s, soon after the gold rush began. They have lake views, a rose garden and a disc golf course."],
      visitMinutes: 40
    },
    "TSS Earnslaw": {
      blurb: "A coal-fired steamship that has sailed Lake Wakatipu since 1912.",
      story: ["Built to carry sheep, supplies and passengers to remote stations around the lake, the \u201CLady of the Lake\u201D now takes visitors to Walter Peak farm."],
      tip: "Watch the stokers in the engine room on the trip across.",
      visitMinutes: 120
    },
    Arrowtown: {
      blurb: "A gold-rush town of stone cottages and old trees, glorious in autumn.",
      story: ["Gold was found in the Arrow River in 1862, and a town sprang up almost overnight. Its main street keeps many of its original buildings."],
      tip: "Visit in April or early May for autumn colours.",
      visitMinutes: 60
    },
    "Arrowtown Chinese Settlement": {
      blurb: "Restored huts of the Chinese miners who came for the gold.",
      story: ["Chinese miners were invited to Otago from 1866 to rework the goldfields. They faced harsh prejudice; the restored huts and Ah Lum\u2019s store tell their story."],
      visitMinutes: 30
    },
    "Lakes District Museum": {
      blurb: "A small museum of the region\u2019s gold-rush history.",
      story: ["Housed in the old Bank of New Zealand building, it covers the miners, the Chinese settlement and early farming."],
      visitMinutes: 45
    },
    "Queenstown Bay": {
      blurb: "The town beach on Lake Wakatipu, busy and beautiful at sunset.",
      story: ["M\u0101ori legend says Lake Wakatipu fills the hollow left by a sleeping giant who was burned; the lake\u2019s level rises and falls by a few centimetres roughly every half hour, like a heartbeat."],
      visitMinutes: 30
    },
    Fergburger: {
      blurb: "Queenstown\u2019s famous burger joint.",
      story: ["Open almost around the clock, it has grown from a small shop into a pilgrimage stop for visitors."],
      tip: "Call ahead or order online to skip the queue.",
      visitMinutes: 30
    },
    "Mirror Lakes": {
      blurb: "Small lakes on the Milford Road that reflect the mountains on still mornings.",
      story: ["A short boardwalk beside the road; on a calm day the Earl Mountains appear upside down in the water."],
      visitMinutes: 15
    },
    "Homer Tunnel": {
      blurb: "A rough-hewn tunnel through the mountains on the way to Milford Sound.",
      story: ["Work began in the 1930s and the tunnel finally opened in the 1950s, linking Milford Sound to the rest of the country by road."],
      lookFor: ["Kea, cheeky mountain parrots, often waiting at the tunnel entrance"],
      visitMinutes: 15
    },
    "Milford Sound": {
      blurb: "A glacier-carved fiord of sheer cliffs and waterfalls.",
      story: ["Piopiotahi was carved by glaciers and is technically a fiord. Mitre Peak rises nearly 1,700 metres straight from the water, and after rain hundreds of temporary waterfalls pour down the cliffs."],
      tip: "Rain makes it more dramatic, not less. A cruise takes about two hours.",
      visitMinutes: 150
    },
    "That Wanaka Tree": {
      blurb: "A lone willow growing out of the lake, one of the most photographed trees in the world.",
      story: ["The tree is believed to have sprouted from a fence post decades ago. It stands a few metres offshore, with the mountains behind."],
      tip: "Please don\u2019t climb it; it was vandalised in 2020.",
      visitMinutes: 20
    },
    "W\u0101naka lakefront": {
      blurb: "A relaxed lakeside strip of caf\xE9s and beaches.",
      story: ["W\u0101naka is quieter than Queenstown, with easy walks along the shore and views to the mountains of Mount Aspiring National Park."],
      visitMinutes: 45
    },
    "Puzzling World": {
      blurb: "A leaning tower, a giant maze and rooms of optical illusions.",
      story: ["Opened in 1973, it began with the great maze and grew into a museum of illusions, including a room where water seems to flow uphill."],
      visitMinutes: 75
    },
    "Church of the Good Shepherd": {
      blurb: "A small stone church whose altar window frames the lake and mountains.",
      story: ["Built in 1935 for the Mackenzie Country\u2019s pioneer families, the church has a plain window behind the altar looking straight out to Lake Takap\u014D. Nearby is a bronze statue honouring the region\u2019s sheepdogs."],
      tip: "It\u2019s a working church; check opening times, and come back at night for the stars.",
      visitMinutes: 20
    },
    "Mount John Observatory": {
      blurb: "A hilltop observatory in one of the world\u2019s largest dark-sky reserves.",
      story: ["The University of Canterbury runs telescopes here. The Aoraki Mackenzie International Dark Sky Reserve was created in 2012 to protect the night sky from light pollution."],
      tip: "Book a night stargazing tour; bring warm clothes even in summer.",
      visitMinutes: 90
    },
    "Hooker Valley Track": {
      blurb: "A mostly flat walk over swing bridges to a lake below Aoraki / Mount Cook.",
      story: ["Aoraki, at about 3,724 metres, is New Zealand\u2019s highest mountain. The track ends at Hooker Lake, often dotted with icebergs from the glacier."],
      tip: "Allow about three hours return.",
      visitMinutes: 180
    },
    "Tasman Glacier viewpoint": {
      blurb: "A short climb to a view of New Zealand\u2019s longest glacier.",
      story: ["The Tasman Glacier has retreated quickly in recent decades, leaving a lake at its foot where icebergs calve."],
      visitMinutes: 45
    }
  };

  // src/lib/content/vietnam.ts
  var s2 = (name, lat, lng) => ({ name, lat, lng });
  var VN_AREAS = [
    /* Hanoi */
    {
      id: "han-oldquarter",
      city: "Hanoi",
      name: "Ho\xE0n Ki\u1EBFm Lake & the Old Quarter",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "The legendary lake, its island temple and the guild streets of the old merchant city.",
      sights: [s2("Ho\xE0n Ki\u1EBFm Lake", 21.0287, 105.8524), s2("Ng\u1ECDc S\u01A1n Temple", 21.0307, 105.8525), s2("Hanoi Old Quarter", 21.035, 105.85), s2("\u0110\u1ED3ng Xu\xE2n Market", 21.0383, 105.8494)]
    },
    {
      id: "han-badinh",
      city: "Hanoi",
      name: "Ba \u0110\xECnh & the Temple of Literature",
      hours: 4,
      parts: ["morning"],
      blurb: "Ho Chi Minh\u2019s mausoleum, a thousand-year-old pagoda and Vietnam\u2019s first university.",
      sights: [s2("Ho Chi Minh Mausoleum", 21.0368, 105.8346), s2("One Pillar Pagoda", 21.0359, 105.8336), s2("Imperial Citadel of Th\u0103ng Long", 21.034, 105.84), s2("Temple of Literature", 21.0294, 105.8355)]
    },
    {
      id: "han-westlake",
      city: "Hanoi",
      name: "West Lake temples",
      hours: 2,
      parts: ["afternoon", "morning"],
      blurb: "Hanoi\u2019s oldest pagoda on an islet, and a Taoist temple guarding the north of the city.",
      sights: [s2("Qu\xE1n Th\xE1nh Temple", 21.043, 105.837), s2("Tr\u1EA5n Qu\u1ED1c Pagoda", 21.0479, 105.8368)]
    },
    {
      id: "han-evening",
      city: "Hanoi",
      name: "Water puppets & the Old Quarter at night",
      hours: 3,
      parts: ["evening"],
      blurb: "A water puppet show, then fresh beer on plastic stools.",
      sights: [s2("Th\u0103ng Long Water Puppet Theatre", 21.0318, 105.8533), s2("Hanoi Night Market", 21.034, 105.851), s2("T\u1EA1 Hi\u1EC7n Street", 21.0352, 105.852)]
    },
    {
      id: "han-halong",
      city: "Hanoi",
      name: "H\u1EA1 Long Bay day trip",
      hours: 11,
      parts: ["morning"],
      fullDay: true,
      skipIfBooked: ["ha long", "halong", "lan ha"],
      blurb: "A cruise among thousands of limestone islands, about two and a half hours from Hanoi.",
      sights: [s2("H\u1EA1 Long Bay", 20.9101, 107.1839), s2("S\u1EEDng S\u1ED1t Cave", 20.845, 107.087), s2("Ti T\u1ED1p Island", 20.858, 107.089)]
    },
    {
      id: "han-ninhbinh",
      city: "Hanoi",
      name: "Ninh B\xECnh day trip",
      hours: 10,
      parts: ["morning"],
      fullDay: true,
      skipIfBooked: ["ninh binh", "trang an", "tam coc"],
      blurb: "Rowing boats through caves and rice fields between limestone peaks.",
      sights: [s2("Hoa L\u01B0 Ancient Capital", 20.286, 105.906), s2("Tr\xE0ng An", 20.253, 105.896), s2("M\xFAa Cave", 20.235, 105.935)]
    },
    /* Huế */
    {
      id: "hue-citadel",
      city: "Hue",
      name: "The Imperial City",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "The walled palace city of Vietnam\u2019s last emperors.",
      sights: [s2("Hu\u1EBF Flag Tower", 16.466, 107.579), s2("Hu\u1EBF Imperial City", 16.4698, 107.5786), s2("Th\xE1i H\xF2a Palace", 16.4683, 107.5779), s2("\u0110\xF4ng Ba Market", 16.472, 107.588)]
    },
    {
      id: "hue-tombs",
      city: "Hue",
      name: "Thi\xEAn M\u1EE5 Pagoda & the royal tombs",
      hours: 4,
      parts: ["afternoon", "morning"],
      blurb: "The riverside pagoda, then the emperors\u2019 tombs in the hills (best by taxi or motorbike).",
      sights: [s2("Thi\xEAn M\u1EE5 Pagoda", 16.4532, 107.5446), s2("Tomb of T\u1EF1 \u0110\u1EE9c", 16.4334, 107.5653), s2("Tomb of Minh M\u1EA1ng", 16.387, 107.57), s2("Tomb of Kh\u1EA3i \u0110\u1ECBnh", 16.399, 107.5904)]
    },
    {
      id: "hue-evening",
      city: "Hue",
      name: "The Perfume River at night",
      hours: 2,
      parts: ["evening"],
      blurb: "The lit-up bridge, a boat on the river and the walking street.",
      sights: [s2("Tr\u01B0\u1EDDng Ti\u1EC1n Bridge", 16.468, 107.59), s2("Perfume River", 16.4675, 107.5875), s2("Hu\u1EBF Walking Street", 16.469, 107.593)]
    },
    /* Hội An */
    {
      id: "hoi-oldtown",
      city: "Hoi An",
      name: "H\u1ED9i An Ancient Town",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "A perfectly preserved trading port of merchant houses, temples and the Japanese Bridge.",
      sights: [s2("Japanese Covered Bridge", 15.8771, 108.326), s2("T\u1EA5n K\xFD Old House", 15.8768, 108.3285), s2("Ph\xFAc Ki\u1EBFn Assembly Hall", 15.878, 108.33), s2("H\u1ED9i An Central Market", 15.8768, 108.332)]
    },
    {
      id: "hoi-evening",
      city: "Hoi An",
      name: "Lanterns on the Thu B\u1ED3n",
      hours: 2,
      parts: ["evening"],
      blurb: "Lantern-lit streets, a candle on the river and the night market.",
      sights: [s2("Thu B\u1ED3n River", 15.8762, 108.328), s2("An H\u1ED9i Night Market", 15.876, 108.326)]
    },
    {
      id: "hoi-countryside",
      city: "Hoi An",
      name: "Villages & An B\xE0ng Beach by bike",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "Cycle through herb gardens and rice paddies to the beach.",
      sights: [s2("Thanh H\xE0 Pottery Village", 15.879, 108.306), s2("Tr\xE0 Qu\u1EBF Vegetable Village", 15.9, 108.333), s2("An B\xE0ng Beach", 15.914, 108.342)]
    },
    {
      id: "hoi-myson",
      city: "Hoi An",
      name: "M\u1EF9 S\u01A1n Sanctuary",
      hours: 4,
      parts: ["morning"],
      skipIfBooked: ["my son"],
      blurb: "Jungle-covered Cham temple towers, an hour inland. Go early, before the heat.",
      sights: [s2("M\u1EF9 S\u01A1n Sanctuary", 15.764, 108.124)]
    },
    /* Đà Nẵng */
    {
      id: "dad-marble",
      city: "Da Nang",
      name: "Marble Mountains & the beach",
      hours: 3,
      parts: ["morning"],
      blurb: "Cave shrines inside marble hills, then the long sweep of My Khe Beach.",
      sights: [s2("Marble Mountains", 16.004, 108.263), s2("My Khe Beach", 16.06, 108.247)]
    },
    {
      id: "dad-sontra",
      city: "Da Nang",
      name: "S\u01A1n Tr\xE0 Peninsula & Lady Buddha",
      hours: 3,
      parts: ["afternoon"],
      blurb: "A giant white statue above the sea and a forest home to rare monkeys.",
      sights: [s2("Lady Buddha", 16.1, 108.278), s2("S\u01A1n Tr\xE0 Peninsula", 16.115, 108.265)]
    },
    {
      id: "dad-evening",
      city: "Da Nang",
      name: "Dragon Bridge & the H\xE0n River",
      hours: 2,
      parts: ["evening"],
      blurb: "The riverfront at night, and on weekends a bridge that breathes fire.",
      sights: [s2("H\xE0n Market", 16.068, 108.224), s2("H\xE0n River Bridge", 16.072, 108.226), s2("Dragon Bridge", 16.0612, 108.227)]
    },
    {
      id: "dad-bana",
      city: "Da Nang",
      name: "B\xE0 N\xE0 Hills & the Golden Bridge",
      hours: 8,
      parts: ["morning"],
      fullDay: true,
      skipIfBooked: ["ba na", "golden bridge"],
      blurb: "A cable car to a French hill station and the bridge held up by giant hands.",
      sights: [s2("Golden Bridge", 15.995, 107.996), s2("B\xE0 N\xE0 Hills French Village", 15.997, 107.988)]
    },
    /* Hồ Chí Minh City */
    {
      id: "sgn-colonial",
      city: "Ho Chi Minh City",
      name: "Colonial Saigon",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "The cathedral, the post office and the palace where the war ended.",
      sights: [s2("Independence Palace", 10.777, 106.6953), s2("Notre-Dame Cathedral Basilica of Saigon", 10.7798, 106.699), s2("Saigon Central Post Office", 10.7799, 106.7), s2("Saigon Opera House", 10.7766, 106.7031)]
    },
    {
      id: "sgn-market",
      city: "Ho Chi Minh City",
      name: "War Remnants Museum & B\u1EBFn Th\xE0nh",
      hours: 3,
      parts: ["afternoon", "morning"],
      blurb: "A sobering museum, the city\u2019s landmark market and the view from the skydeck.",
      sights: [s2("War Remnants Museum", 10.7795, 106.692), s2("B\u1EBFn Th\xE0nh Market", 10.7725, 106.698), s2("Bitexco Financial Tower", 10.7716, 106.7044)]
    },
    {
      id: "sgn-evening",
      city: "Ho Chi Minh City",
      name: "Saigon after dark",
      hours: 3,
      parts: ["evening"],
      blurb: "The pedestrian boulevard at dusk, then the city\u2019s loudest street.",
      sights: [s2("Nguy\u1EC5n Hu\u1EC7 Walking Street", 10.774, 106.704), s2("B\xF9i Vi\u1EC7n Street", 10.767, 106.693)]
    },
    {
      id: "sgn-cholon",
      city: "Ho Chi Minh City",
      name: "Ch\u1EE3 L\u1EDBn (Chinatown)",
      hours: 3,
      parts: ["morning"],
      blurb: "Incense-filled temples and the great wholesale market of the Chinese quarter.",
      sights: [s2("Thi\xEAn H\u1EADu Temple", 10.753, 106.661), s2("Cha Tam Church", 10.752, 106.654), s2("B\xECnh T\xE2y Market", 10.75, 106.651)]
    },
    {
      id: "sgn-cuchi",
      city: "Ho Chi Minh City",
      name: "C\u1EE7 Chi Tunnels",
      hours: 5,
      parts: ["morning"],
      skipIfBooked: ["cu chi"],
      blurb: "The tunnel network used by guerrilla fighters, about 90 minutes from the city.",
      sights: [s2("C\u1EE7 Chi Tunnels (B\u1EBFn \u0110\xECnh)", 11.062, 106.526)]
    },
    {
      id: "sgn-mekong",
      city: "Ho Chi Minh City",
      name: "Mekong Delta day trip",
      hours: 9,
      parts: ["morning"],
      fullDay: true,
      skipIfBooked: ["mekong"],
      blurb: "Boats through palm-lined canals, orchards and coconut workshops.",
      sights: [s2("V\u0129nh Tr\xE0ng Pagoda", 10.352, 106.383), s2("M\u1EF9 Tho", 10.36, 106.36), s2("B\u1EBFn Tre coconut canals", 10.243, 106.375)]
    }
  ];
  var VN_GUIDES = {
    "Ho\xE0n Ki\u1EBFm Lake": {
      blurb: "The \u201CLake of the Returned Sword\u201D at the heart of Hanoi.",
      story: [
        "Legend says that in the 15th century the emperor L\xEA L\u1EE3i was given a magic sword to drive out the Ming Chinese. After his victory, a golden turtle rose from this lake and took the sword back to its divine owner, giving the lake its name.",
        "The little Turtle Tower on an islet in the middle is a symbol of the city."
      ],
      tip: "On weekend evenings the streets around the lake close to traffic and fill with families.",
      visitMinutes: 30
    },
    "Ng\u1ECDc S\u01A1n Temple": {
      blurb: "The Temple of the Jade Mountain, on an island reached by a red wooden bridge.",
      story: ["The temple honours the scholar V\u0103n X\u01B0\u01A1ng, the god of literature, and Tr\u1EA7n H\u01B0ng \u0110\u1EA1o, the 13th-century general who defeated the Mongol invasions. You reach it over the arched red Th\xEA H\xFAc (\u201CMorning Sunlight\u201D) Bridge."],
      lookFor: ["The preserved body of one of the lake\u2019s giant turtles, displayed inside"],
      visitMinutes: 30
    },
    "Hanoi Old Quarter": {
      blurb: "A maze of streets each once named after the trade it specialised in.",
      story: [
        "Craft guilds settled here from the 13th century, each street selling one thing: H\xE0ng B\u1EA1c for silver, H\xE0ng Gai for hemp, H\xE0ng M\xE3 for paper offerings. Many streets still keep their trade.",
        "The narrow, deep \u201Ctube houses\u201D are said to be shaped that way because shops were once taxed by the width of their frontage."
      ],
      lookFor: ["H\xE0ng M\xE3 street, full of paper lanterns and votive offerings"],
      visitMinutes: 60
    },
    "\u0110\u1ED3ng Xu\xE2n Market": {
      blurb: "Hanoi\u2019s largest covered market, in a building first put up by the French.",
      story: ["The market opened in 1889. A fire in 1994 destroyed most of it, but the original fa\xE7ade was kept when it was rebuilt. Inside are three floors of everything from fabric to dried fruit."],
      visitMinutes: 40
    },
    "Ho Chi Minh Mausoleum": {
      blurb: "The granite tomb where Ho Chi Minh\u2019s embalmed body lies in state.",
      story: ["Ho Chi Minh died in 1969; he had asked to be cremated, but his body was preserved and the mausoleum, inspired by Lenin\u2019s in Moscow, was finished in 1975 on the square where he had declared independence in 1945."],
      tip: "Open mornings only and closed some weekdays; it also closes for a few months most years. Dress modestly, no shorts, and expect a quiet, guarded line.",
      visitMinutes: 60
    },
    "One Pillar Pagoda": {
      blurb: "A tiny wooden pagoda balanced on a single stone pillar, like a lotus on water.",
      story: ["Emperor L\xFD Th\xE1i T\xF4ng is said to have built it in 1049 after dreaming of the goddess of mercy seated on a lotus. The French destroyed it in 1954 as they left, and it was rebuilt soon after."],
      visitMinutes: 15
    },
    "Imperial Citadel of Th\u0103ng Long": {
      blurb: "The seat of Vietnamese power for over a thousand years.",
      story: ["Emperors ruled from here from the 11th century, and the site was later a military headquarters during the war with the United States. It became a UNESCO World Heritage site in 2010."],
      lookFor: ["The underground bunker where commanders directed the war", "Excavations of earlier palaces across the road"],
      visitMinutes: 60
    },
    "Temple of Literature": {
      blurb: "A Confucian temple from 1070 that became Vietnam\u2019s first university.",
      story: [
        "The temple was dedicated to Confucius in 1070, and the Imperial Academy opened here in 1076 to educate the sons of the elite.",
        "In its courtyards stand 82 stone stelae on the backs of stone turtles, carved with the names of scholars who passed the royal exams between 1442 and 1779."
      ],
      lookFor: ["The doctors\u2019 stelae on their turtles", "Students in graduation gowns taking photos"],
      tip: "Students rub the turtles\u2019 heads for luck; it\u2019s now discouraged to protect them.",
      visitMinutes: 45
    },
    "Qu\xE1n Th\xE1nh Temple": {
      blurb: "A Taoist temple that has guarded Hanoi\u2019s northern gate since the 11th century.",
      story: ["It is one of four temples built to protect the city from evil spirits. Inside sits a huge bronze statue of the guardian god Tr\u1EA5n V\u0169, cast in 1677."],
      visitMinutes: 20
    },
    "Tr\u1EA5n Qu\u1ED1c Pagoda": {
      blurb: "Hanoi\u2019s oldest pagoda, on a little island in West Lake.",
      story: ["Founded around 1,500 years ago on the banks of the Red River, the pagoda was moved to its islet in the 17th century. Its tall red stupa has a Buddha statue in each of its many windows."],
      tip: "Lovely at sunset; dress modestly.",
      visitMinutes: 20
    },
    "Th\u0103ng Long Water Puppet Theatre": {
      blurb: "A show of puppets dancing across water, an art born in the rice paddies.",
      story: ["Water puppetry dates back around a thousand years in the villages of the Red River Delta, where puppeteers performed in flooded fields. Here they stand waist-deep behind a bamboo screen, to live traditional music."],
      tip: "Shows are under an hour; book a few hours ahead.",
      visitMinutes: 60
    },
    "Hanoi Night Market": {
      blurb: "A weekend night market running north from the lake.",
      story: ["On Friday, Saturday and Sunday evenings, H\xE0ng \u0110\xE0o street and its neighbours close to traffic and fill with stalls selling clothes, souvenirs and snacks."],
      visitMinutes: 45
    },
    "T\u1EA1 Hi\u1EC7n Street": {
      blurb: "The Old Quarter\u2019s busiest corner for bia h\u01A1i, cheap fresh beer.",
      story: ["Bia h\u01A1i is light draught beer brewed daily and drunk the same day, served on tiny plastic stools spilling onto the pavement."],
      visitMinutes: 45
    },
    "H\u1EA1 Long Bay": {
      blurb: "Thousands of limestone islands rising from emerald water.",
      story: ["The name means \u201Cdescending dragon\u201D: legend says dragons sent to protect Vietnam spat out jewels that became these islands, walling the coast against invaders. The bay became a UNESCO World Heritage site in 1994."],
      tip: "Lan H\u1EA1 Bay, next door, is quieter if you have the choice.",
      visitMinutes: 240
    },
    "S\u1EEDng S\u1ED1t Cave": {
      blurb: "The \u201CSurprise Cave\u201D, one of the largest in H\u1EA1 Long Bay.",
      story: ["Its huge chambers are filled with stalactites and stalagmites; the name comes from the surprise of finding such a vast space behind a small entrance."],
      visitMinutes: 45
    },
    "Ti T\u1ED1p Island": {
      blurb: "A small island with a beach and a viewpoint over the bay.",
      story: ["It is named after the Soviet cosmonaut Gherman Titov, who visited with Ho Chi Minh in 1962. A climb of about 400 steps leads to the lookout."],
      visitMinutes: 60
    },
    "Hoa L\u01B0 Ancient Capital": {
      blurb: "Vietnam\u2019s capital in the 10th century, tucked among limestone peaks.",
      story: ["Hoa L\u01B0 was the capital of the \u0110inh and early L\xEA dynasties, from 968 until the court moved to Hanoi in 1010. Temples to two of its emperors remain."],
      visitMinutes: 45
    },
    "Tr\xE0ng An": {
      blurb: "A rowing-boat ride through caves and flooded valleys between karst towers.",
      story: ["Tr\xE0ng An became a UNESCO World Heritage site in 2014 for both its landscape and its archaeology. Its scenery appeared in the 2017 film Kong: Skull Island."],
      tip: "The boat ride takes two to three hours; bring a hat and water.",
      visitMinutes: 150
    },
    "M\xFAa Cave": {
      blurb: "A climb of about 500 steps to a dragon-topped viewpoint over rice fields.",
      story: ["From the top you look over the river and paddies of Tam C\u1ED1c, the landscape often called \u201CH\u1EA1 Long Bay on land\u201D."],
      tip: "Go late afternoon for the light, or early to avoid the heat.",
      visitMinutes: 60
    },
    "Hu\u1EBF Flag Tower": {
      blurb: "The tall flagpole on the citadel\u2019s southern ramparts.",
      story: ["The tower has stood since the early 19th century; it was where North Vietnamese forces raised their flag during the 1968 Battle of Hu\u1EBF."],
      visitMinutes: 10
    },
    "Hu\u1EBF Imperial City": {
      blurb: "The palace city of the Nguy\u1EC5n emperors, Vietnam\u2019s last dynasty.",
      story: [
        "Emperor Gia Long began building it in 1804 after uniting the country, and the Nguy\u1EC5n ruled from here until 1945. Moats and thick walls enclose palaces, temples and the Forbidden Purple City, once reserved for the emperor\u2019s family.",
        "Much was destroyed in the 1968 Battle of Hu\u1EBF. It became a UNESCO site in 1993 and restoration continues."
      ],
      tip: "Allow at least two hours; there is little shade, so go early.",
      visitMinutes: 120
    },
    "Th\xE1i H\xF2a Palace": {
      blurb: "The Hall of Supreme Harmony, the emperors\u2019 throne room.",
      story: ["Coronations and great court ceremonies were held here, with mandarins lined up in ranks in the courtyard in front."],
      visitMinutes: 20
    },
    "\u0110\xF4ng Ba Market": {
      blurb: "Hu\u1EBF\u2019s biggest market, on the river by the old town.",
      story: ["A busy market since the 19th century, good for conical hats and local food like b\xFAn b\xF2 Hu\u1EBF, the city\u2019s spicy beef noodle soup."],
      visitMinutes: 40
    },
    "Thi\xEAn M\u1EE5 Pagoda": {
      blurb: "A seven-storey pagoda tower on a hill above the Perfume River.",
      story: [
        "The pagoda was founded in 1601; its octagonal tower was added in 1844. It is still an active monastery.",
        "It keeps the car that carried the monk Th\xEDch Qu\u1EA3ng \u0110\u1EE9c to Saigon in 1963, where he burned himself to death in protest against the government\u2019s treatment of Buddhists."
      ],
      visitMinutes: 30
    },
    "Tomb of T\u1EF1 \u0110\u1EE9c": {
      blurb: "A tranquil complex of lakes and pavilions the emperor used as a retreat while he lived.",
      story: ["Built in the 1860s, it served as a palace where T\u1EF1 \u0110\u1EE9c wrote poetry. He was not actually buried here; his body lies in a secret place to protect it from grave robbers."],
      visitMinutes: 45
    },
    "Tomb of Minh M\u1EA1ng": {
      blurb: "A perfectly symmetrical tomb among lakes and pines.",
      story: ["Completed in the early 1840s, it lines up its gates, courtyards and temples along a single axis, surrounded by water and forest."],
      visitMinutes: 45
    },
    "Tomb of Kh\u1EA3i \u0110\u1ECBnh": {
      blurb: "An ornate hillside tomb mixing Vietnamese and European styles.",
      story: ["Built from 1920 to 1931 in concrete, it looks very different from the earlier tombs. The interior is covered in mosaics of glass and porcelain fragments."],
      visitMinutes: 40
    },
    "Tr\u01B0\u1EDDng Ti\u1EC1n Bridge": {
      blurb: "The French-built steel bridge across the Perfume River, lit in colours at night.",
      story: ["Built in 1899 and rebuilt after war damage, it is the symbol of Hu\u1EBF."],
      visitMinutes: 15
    },
    "Perfume River": {
      blurb: "The river that flows through Hu\u1EBF, said to be scented by flowers upstream.",
      story: ["The name is said to come from the fragrance of flowers falling into the water upriver. Dragon boats take visitors out at night to release candle lanterns."],
      visitMinutes: 60
    },
    "Hu\u1EBF Walking Street": {
      blurb: "A riverside pedestrian area with food stalls in the evening.",
      story: ["The streets by the river close to traffic in the evenings for street food and music."],
      visitMinutes: 45
    },
    "Japanese Covered Bridge": {
      blurb: "A small roofed bridge from the 1590s, the symbol of H\u1ED9i An.",
      story: [
        "H\u1ED9i An was a busy international port from the 15th to 19th centuries, trading with Japanese, Chinese and European merchants. The Japanese community is said to have built this bridge to connect their quarter with the Chinese one.",
        "A tiny temple is built into its side. It appears on the 20,000-\u0111\u1ED3ng banknote."
      ],
      lookFor: ["Statues of a dog at one end and a monkey at the other"],
      visitMinutes: 15
    },
    "T\u1EA5n K\xFD Old House": {
      blurb: "A merchant\u2019s house lived in by the same family for seven generations.",
      story: ["The house, about two centuries old, blends Vietnamese, Chinese and Japanese building styles. Marks on its walls show how high the river has flooded over the years."],
      visitMinutes: 20
    },
    "Ph\xFAc Ki\u1EBFn Assembly Hall": {
      blurb: "A temple and meeting hall built by traders from Fujian.",
      story: ["Chinese merchants built assembly halls to meet and worship; this one honours Thi\xEAn H\u1EADu, goddess of the sea, who protected sailors."],
      lookFor: ["The giant hanging incense coils, which burn for weeks"],
      visitMinutes: 20
    },
    "H\u1ED9i An Central Market": {
      blurb: "The riverside market, best for breakfast and fresh food.",
      story: ["The old town\u2019s market sells produce, fish and spices, with food stalls inside serving local dishes like cao l\u1EA7u noodles."],
      tip: "Go before 9 am for the liveliest market.",
      visitMinutes: 40
    },
    "Thu B\u1ED3n River": {
      blurb: "The river through H\u1ED9i An, covered in floating lanterns at night.",
      story: ["Silting of the river in the 19th century sent big ships to \u0110\xE0 N\u1EB5ng instead, which is why H\u1ED9i An\u2019s old town survived almost untouched. At night, boats take visitors out to float paper candle lanterns."],
      tip: "On full-moon nights the town dims its lights and the lanterns take over.",
      visitMinutes: 30
    },
    "An H\u1ED9i Night Market": {
      blurb: "A lantern-lit night market across the river from the old town.",
      story: ["Stalls of lanterns, snacks and souvenirs line the riverbank on An H\u1ED9i islet every evening."],
      visitMinutes: 40
    },
    "Thanh H\xE0 Pottery Village": {
      blurb: "A riverside village that has made pottery for centuries.",
      story: ["Thanh H\xE0 supplied the bricks and tiles that built H\u1ED9i An\u2019s old town. Families still work clay by hand, and the Terracotta Park shows miniature world landmarks."],
      visitMinutes: 45
    },
    "Tr\xE0 Qu\u1EBF Vegetable Village": {
      blurb: "Herb and vegetable gardens farmed the same way for generations.",
      story: ["Farmers here grow fragrant herbs for H\u1ED9i An\u2019s kitchens, fertilising with seaweed from the nearby lagoon. Several farms run cooking classes."],
      visitMinutes: 45
    },
    "An B\xE0ng Beach": {
      blurb: "A relaxed beach a short bike ride from town.",
      story: ["Lined with beach bars and loungers, it is the easiest beach from H\u1ED9i An."],
      visitMinutes: 90
    },
    "M\u1EF9 S\u01A1n Sanctuary": {
      blurb: "Ruined Hindu temple towers of the Champa kingdom, in a jungle valley.",
      story: [
        "From the 4th to the 13th centuries, the kings of Champa built brick temples here to the god Shiva. Their bricks were laid so precisely that how they were bonded is still debated.",
        "Many towers were destroyed by bombing in 1969. The site became a UNESCO World Heritage site in 1999."
      ],
      tip: "Go at opening time to beat the heat and the tour groups.",
      visitMinutes: 120
    },
    "Marble Mountains": {
      blurb: "Five marble and limestone hills full of caves and Buddhist shrines.",
      story: ["The hills are named after the five elements: metal, wood, water, fire and earth. The largest, Th\u1EE7y S\u01A1n, hides pagodas and cave shrines, the most impressive being Huy\u1EC1n Kh\xF4ng Cave."],
      tip: "There\u2019s a lift up Th\u1EE7y S\u01A1n; wear shoes with grip.",
      visitMinutes: 90
    },
    "My Khe Beach": {
      blurb: "A long city beach of fine sand.",
      story: ["American soldiers knew this stretch as China Beach during the war, when it was used for rest and recreation."],
      visitMinutes: 60
    },
    "Lady Buddha": {
      blurb: "A towering white statue of the goddess of mercy facing the sea.",
      story: ["The statue at Linh \u1EE8ng Pagoda stands about 67 metres tall and was completed in 2010, one of the tallest in Vietnam."],
      visitMinutes: 40
    },
    "S\u01A1n Tr\xE0 Peninsula": {
      blurb: "A forested mountain peninsula on the edge of the city.",
      story: ["The forest is home to the red-shanked douc langur, a colourful endangered monkey sometimes called the \u201Cqueen of primates\u201D."],
      tip: "Best explored by taxi or motorbike; the road is steep.",
      visitMinutes: 90
    },
    "H\xE0n Market": {
      blurb: "A busy central market near the river.",
      story: ["Two floors of food, fabric and dried goods; good for local snacks."],
      visitMinutes: 30
    },
    "H\xE0n River Bridge": {
      blurb: "A swing bridge that rotates to let ships pass.",
      story: ["Opened in 2000, it was the first swing bridge in Vietnam and a symbol of the city\u2019s growth."],
      visitMinutes: 10
    },
    "Dragon Bridge": {
      blurb: "A golden dragon-shaped bridge that breathes fire and water.",
      story: ["Opened in 2013, the 666-metre bridge is lit up every night. On Saturday and Sunday nights at 9 pm the dragon\u2019s head breathes fire, then sprays water."],
      tip: "Stand on the riverbank near the head; you may get splashed.",
      visitMinutes: 30
    },
    "Golden Bridge": {
      blurb: "A walkway held up by two giant stone hands, high in the mountains.",
      story: ["Opened in 2018 at B\xE0 N\xE0 Hills, the 150-metre bridge quickly became one of the most photographed places in Vietnam."],
      tip: "Go early; the cable cars get very busy by mid-morning.",
      visitMinutes: 30
    },
    "B\xE0 N\xE0 Hills French Village": {
      blurb: "A hill station the French founded in 1919, now a theme park.",
      story: ["French colonists came here to escape the coastal heat. The modern resort recreates a French village, reached by one of the world\u2019s longest cable cars."],
      visitMinutes: 180
    },
    "Independence Palace": {
      blurb: "The palace where the Vietnam War ended, preserved as it was in 1975.",
      story: [
        "The modernist building, by the architect Ng\xF4 Vi\u1EBFt Th\u1EE5, was finished in 1966 as the residence of South Vietnam\u2019s president.",
        "On 30 April 1975, a North Vietnamese tank crashed through its gates, marking the fall of Saigon. Its rooms, war room and basement bunker are kept unchanged."
      ],
      lookFor: ["The replica tanks on the lawn", "The basement command centre"],
      tip: "Also called Reunification Palace. It closes for lunch.",
      visitMinutes: 60
    },
    "Notre-Dame Cathedral Basilica of Saigon": {
      blurb: "A red-brick cathedral built by the French with bricks shipped from Marseille.",
      story: ["Construction ran from 1863 to 1880. The cathedral has been under a long restoration since 2017, so expect scaffolding."],
      visitMinutes: 15
    },
    "Saigon Central Post Office": {
      blurb: "A grand post office from the 1890s, still in use.",
      story: ["Built when Saigon was the capital of French Cochinchina, its vaulted hall has painted maps of the region and a large portrait of Ho Chi Minh."],
      tip: "You can still send a postcard from here.",
      visitMinutes: 20
    },
    "Saigon Opera House": {
      blurb: "A French colonial theatre from 1900.",
      story: ["Built for the French colonial community, it later housed South Vietnam\u2019s legislature and is a theatre again today."],
      tip: "The AO Show, a bamboo circus performance, is a good way to see inside.",
      visitMinutes: 15
    },
    "War Remnants Museum": {
      blurb: "A powerful, often harrowing museum about the war, told from the Vietnamese side.",
      story: ["Opened in 1975, it displays American aircraft and tanks outside and photographs inside, including the work of war photographers and the effects of Agent Orange."],
      tip: "Some galleries are very graphic. Allow time to sit afterwards.",
      visitMinutes: 90
    },
    "B\u1EBFn Th\xE0nh Market": {
      blurb: "The city\u2019s landmark market under a clock tower.",
      story: ["The current building opened in 1914 and its clock tower is one of the symbols of Saigon. Inside are clothes, souvenirs and a food court."],
      tip: "Prices start high; bargain politely.",
      visitMinutes: 45
    },
    "Bitexco Financial Tower": {
      blurb: "A lotus-bud-shaped skyscraper with a helipad and a skydeck.",
      story: ["At 262 metres, it was the city\u2019s tallest building when it opened in 2010. The Saigon Skydeck on the 49th floor looks over the river and the city."],
      visitMinutes: 45
    },
    "Nguy\u1EC5n Hu\u1EC7 Walking Street": {
      blurb: "A broad pedestrian boulevard running from City Hall to the river.",
      story: ["The boulevard was pedestrianised in 2015. At its head stands the ornate French-era City Hall with a statue of Ho Chi Minh in front; families gather here every evening."],
      lookFor: ["The Caf\xE9 Apartments building, an old block filled with caf\xE9s"],
      visitMinutes: 45
    },
    "B\xF9i Vi\u1EC7n Street": {
      blurb: "Saigon\u2019s noisy backpacker street, packed with bars after dark.",
      story: ["A pedestrian street at night, full of music, street food and plastic stools."],
      tip: "Keep phones and bags close.",
      visitMinutes: 45
    },
    "Thi\xEAn H\u1EADu Temple": {
      blurb: "A Cantonese temple to the goddess of the sea, full of hanging incense.",
      story: ["Built by Chinese immigrants in the 18th century, it honours Thi\xEAn H\u1EADu, protector of sailors. Its roof is crowded with ceramic figures from Chinese legends."],
      lookFor: ["The huge incense coils hanging from the ceiling"],
      visitMinutes: 30
    },
    "Cha Tam Church": {
      blurb: "A small church with a dramatic place in South Vietnam\u2019s history.",
      story: ["During the 1963 coup, President Ng\xF4 \u0110\xECnh Di\u1EC7m and his brother took refuge here before surrendering; they were killed soon after."],
      visitMinutes: 15
    },
    "B\xECnh T\xE2y Market": {
      blurb: "The great wholesale market of Chinatown.",
      story: ["Built in 1928 with money from the Chinese merchant Qu\xE1ch \u0110\xE0m, it supplies shops across the south. Its courtyard has a statue of its founder."],
      visitMinutes: 45
    },
    "C\u1EE7 Chi Tunnels (B\u1EBFn \u0110\xECnh)": {
      blurb: "Part of a vast tunnel network dug by guerrilla fighters.",
      story: ["The tunnels were begun in the 1940s against the French and greatly expanded during the war with the United States, eventually stretching for over 200 kilometres with kitchens, hospitals and meeting rooms underground."],
      tip: "You can crawl through a short section widened for visitors. It is hot and tight.",
      visitMinutes: 180
    },
    "V\u0129nh Tr\xE0ng Pagoda": {
      blurb: "A 19th-century pagoda mixing Asian and European styles, with giant Buddha statues.",
      story: ["Founded in the 19th century, it combines Vietnamese, Chinese, Khmer and French architecture, set among gardens and huge modern statues."],
      visitMinutes: 30
    },
    "M\u1EF9 Tho": {
      blurb: "The gateway town to the Mekong Delta.",
      story: ["From M\u1EF9 Tho, boats cross the wide Mekong to islands of fruit orchards, honey farms and small canals."],
      visitMinutes: 60
    },
    "B\u1EBFn Tre coconut canals": {
      blurb: "Narrow canals under water-coconut palms, explored by rowing boat.",
      story: ["B\u1EBFn Tre is famous for coconuts; workshops make coconut candy by hand, and small boats are paddled through the shaded canals."],
      visitMinutes: 90
    }
  };

  // src/lib/guides.ts
  var BASE_GUIDES = {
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
  var GUIDES = { ...BASE_GUIDES, ...NZ_GUIDES, ...VN_GUIDES };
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
    const first = stops.findIndex((s4) => s4.reservationId === planId);
    let last = first;
    while (first >= 0 && last + 1 < stops.length && stops[last + 1].reservationId === planId) last++;
    const ordered = first >= 0 ? stops.slice(first, last + 1) : [];
    const byKey = new Map(plan.sights.map((s4) => [`${plan.id}:${s4.id}`, s4]));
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
      unplaced: plan.sights.filter((s4) => !placed.has(s4.id)),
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
  var s3 = (name, lat, lng) => ({ name, lat, lng });
  var EUROPE_JAPAN = [
    /* Lisbon */
    {
      id: "lis-alfama",
      city: "Lisbon",
      name: "Alfama & the castle",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "Lisbon\u2019s oldest quarter: castle walls, tiled viewpoints and the cathedral.",
      sights: [s3("S\xE3o Jorge Castle", 38.7139, -9.1335), s3("Miradouro da Gra\xE7a", 38.7163, -9.1316), s3("Miradouro de Santa Luzia", 38.7118, -9.1302), s3("S\xE9 de Lisboa", 38.71, -9.1335)]
    },
    {
      id: "lis-baixa",
      city: "Lisbon",
      name: "Baixa & Chiado",
      hours: 3,
      parts: ["afternoon", "morning"],
      blurb: "The grand riverfront square, the iron lift and the elegant shopping streets above.",
      sights: [s3("Pra\xE7a do Com\xE9rcio", 38.7076, -9.1365), s3("Elevador de Santa Justa", 38.7121, -9.1394), s3("Carmo Convent", 38.712, -9.1406), s3("Livraria Bertrand", 38.7108, -9.1418)]
    },
    {
      id: "lis-belem",
      city: "Lisbon",
      name: "Bel\xE9m",
      hours: 4,
      parts: ["morning", "afternoon"],
      blurb: "Monuments of the Age of Discovery, and the original custard tarts.",
      sights: [s3("Jer\xF3nimos Monastery", 38.6979, -9.2068), s3("Past\xE9is de Bel\xE9m", 38.6975, -9.2032), s3("Bel\xE9m Tower", 38.6916, -9.216), s3("MAAT", 38.6958, -9.1945)]
    },
    {
      id: "lis-sunset",
      city: "Lisbon",
      name: "Bairro Alto at sunset",
      hours: 3,
      parts: ["evening"],
      blurb: "Two of the best sunset viewpoints, then the bars and fado houses of the upper town.",
      sights: [s3("Miradouro de Santa Catarina", 38.7096, -9.1474), s3("Miradouro de S\xE3o Pedro de Alc\xE2ntara", 38.7155, -9.1446), s3("Bairro Alto", 38.713, -9.145)]
    },
    {
      id: "lis-avenida",
      city: "Lisbon",
      name: "Gulbenkian & Avenida da Liberdade",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "A world-class private art collection, a hilltop park and Lisbon\u2019s grand boulevard.",
      sights: [s3("Calouste Gulbenkian Museum", 38.7372, -9.1545), s3("Parque Eduardo VII", 38.7286, -9.1527), s3("Avenida da Liberdade", 38.7197, -9.1453)]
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
      sights: [s3("Pena Palace", 38.7876, -9.3906), s3("Moorish Castle", 38.7925, -9.3893), s3("Sintra National Palace", 38.7976, -9.3906), s3("Quinta da Regaleira", 38.7963, -9.3962)]
    },
    /* Porto */
    {
      id: "opo-ribeira",
      city: "Porto",
      name: "Ribeira & the cathedral",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "Down through the medieval lanes from the cathedral to the river.",
      sights: [s3("S\xE9 do Porto", 41.1428, -8.6111), s3("Igreja de S\xE3o Francisco", 41.1409, -8.6159), s3("Pal\xE1cio da Bolsa", 41.1414, -8.6156), s3("Ribeira", 41.1406, -8.6133)]
    },
    {
      id: "opo-centre",
      city: "Porto",
      name: "Cl\xE9rigos, Lello & Aliados",
      hours: 3,
      parts: ["morning", "afternoon"],
      blurb: "The tile-covered station, the famous bookshop and the baroque tower.",
      sights: [s3("S\xE3o Bento Station", 41.1456, -8.6105), s3("Avenida dos Aliados", 41.1489, -8.611), s3("Livraria Lello", 41.1468, -8.6149), s3("Cl\xE9rigos Tower", 41.1457, -8.6142), s3("Igreja do Carmo", 41.1474, -8.6165)]
    },
    {
      id: "opo-bolhao",
      city: "Porto",
      name: "Bolh\xE3o & Santa Catarina",
      hours: 2,
      parts: ["morning", "afternoon"],
      blurb: "The market, a tiled chapel and a Belle \xC9poque caf\xE9 on the main shopping street.",
      sights: [s3("Mercado do Bolh\xE3o", 41.149, -8.6064), s3("Capela das Almas", 41.1494, -8.6062), s3("Majestic Caf\xE9", 41.1468, -8.6066)]
    },
    {
      id: "opo-gaia",
      city: "Porto",
      name: "Gaia & the port cellars",
      hours: 3,
      parts: ["afternoon"],
      skipIfBooked: ["port wine", "cellar"],
      blurb: "Across the bridge to the wine lodges along the riverfront.",
      sights: [s3("Dom Lu\xEDs I Bridge", 41.1399, -8.6094), s3("Cais de Gaia", 41.1375, -8.613)]
    },
    {
      id: "opo-sunset",
      city: "Porto",
      name: "Sunset over the Douro",
      hours: 2,
      parts: ["evening"],
      blurb: "Across the top of the bridge to the terraces with the best view of the old town.",
      sights: [s3("Dom Lu\xEDs I Bridge", 41.1399, -8.6094), s3("Jardim do Morro", 41.1383, -8.6091), s3("Serra do Pilar Monastery", 41.1385, -8.6085)]
    },
    {
      id: "opo-west",
      city: "Porto",
      name: "Gardens & the Atlantic",
      hours: 4,
      parts: ["afternoon"],
      blurb: "Hilltop gardens, then the historic tram out to where the river meets the sea.",
      sights: [s3("Jardins do Pal\xE1cio de Cristal", 41.1482, -8.6255), s3("Foz do Douro", 41.1496, -8.6762), s3("Serralves", 41.1596, -8.6597)]
    },
    /* Tokyo */
    {
      id: "tyo-shinjuku",
      city: "Tokyo",
      name: "Shinjuku by night",
      hours: 3,
      parts: ["evening"],
      blurb: "A free observatory over the city, then tiny bars and smoky lanes.",
      sights: [s3("Tokyo Metropolitan Government Building", 35.6896, 139.6917), s3("Omoide Yokocho", 35.693, 139.6995), s3("Golden Gai", 35.6938, 139.7046)]
    },
    {
      id: "tyo-tsukiji",
      city: "Tokyo",
      name: "Tsukiji & Ginza",
      hours: 3,
      parts: ["morning"],
      blurb: "Breakfast at the outer market, a garden by the bay, and Ginza\u2019s department stores.",
      sights: [s3("Tsukiji Outer Market", 35.6654, 139.7707), s3("Hama-rikyu Gardens", 35.66, 139.7631), s3("Ginza", 35.6717, 139.765)]
    },
    {
      id: "tyo-palace",
      city: "Tokyo",
      name: "Imperial Palace & Marunouchi",
      hours: 3,
      parts: ["afternoon", "morning"],
      blurb: "Castle moats and gardens in the middle of the business district.",
      sights: [s3("Imperial Palace East Gardens", 35.6852, 139.7528), s3("Nijubashi Bridge", 35.6797, 139.75), s3("Tokyo Station", 35.6812, 139.7671)]
    },
    {
      id: "tyo-asakusa",
      city: "Tokyo",
      name: "Asakusa & Ueno",
      hours: 4,
      parts: ["morning", "afternoon"],
      blurb: "Tokyo\u2019s oldest temple, its market street, and the museums of Ueno Park.",
      sights: [s3("Senso-ji", 35.7148, 139.7967), s3("Nakamise-dori", 35.7118, 139.7964), s3("Ueno Park", 35.7148, 139.7731), s3("Tokyo National Museum", 35.7188, 139.7765)]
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
      sights: [s3("Tsurugaoka Hachimangu", 35.3259, 139.5564), s3("Komachi-dori", 35.321, 139.553), s3("Hase-dera", 35.3127, 139.5334), s3("Kotoku-in Great Buddha", 35.3168, 139.5357)]
    },
    /* Fujikawaguchiko */
    {
      id: "fuji-chureito",
      city: "Fujikawaguchiko",
      name: "Chureito Pagoda & lake views",
      hours: 3,
      parts: ["morning"],
      blurb: "The classic view of Fuji behind a five-storey pagoda, best early in the day.",
      sights: [s3("Chureito Pagoda", 35.5011, 138.8016), s3("Kachi Kachi Ropeway", 35.505, 138.7686), s3("Oishi Park", 35.5225, 138.7536)]
    },
    {
      id: "fuji-west",
      city: "Fujikawaguchiko",
      name: "Saiko villages & caves",
      hours: 4,
      parts: ["afternoon", "morning"],
      blurb: "A rebuilt thatched village and lava caves on the quieter western lakes.",
      sights: [s3("Saiko Iyashi no Sato Nenba", 35.4986, 138.6872), s3("Fugaku Wind Cave", 35.4766, 138.667), s3("Narusawa Ice Cave", 35.4704, 138.6732)]
    }
  ];
  var AREAS = [...EUROPE_JAPAN, ...NZ_AREAS, ...VN_AREAS];
  var CITY_ALIASES = {
    "ha noi": "hanoi",
    saigon: "ho chi minh city",
    hcmc: "ho chi minh city",
    "ho chi minh": "ho chi minh city",
    "thanh pho ho chi minh": "ho chi minh city",
    "tp ho chi minh": "ho chi minh city",
    "tp hcm": "ho chi minh city",
    "district 1": "ho chi minh city",
    "quan 1": "ho chi minh city",
    "hoian": "hoi an",
    "hoi an city": "hoi an",
    danang: "da nang",
    "hue city": "hue",
    "thua thien hue": "hue",
    "auckland cbd": "auckland",
    "auckland central": "auckland",
    frankton: "queenstown",
    tekapo: "lake tekapo",
    takapo: "lake tekapo",
    "christchurch central": "christchurch",
    "te whanganui a tara": "wellington",
    "lisboa": "lisbon",
    "vila nova de gaia": "porto",
    "shinjuku": "tokyo",
    "shibuya": "tokyo",
    "fuji kawaguchiko": "fujikawaguchiko"
  };
  function cityKey(name) {
    const key = nameKey(name);
    return CITY_ALIASES[key] ?? key;
  }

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
  function reasonFor(run, part, busy = []) {
    const arrival = busy.filter((b) => b.after.startsWith("you arrive") && b.to <= run.from).pop();
    const after = run.prev?.after ?? arrival?.after;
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
    const planned = new Set(tripItems.flatMap((r) => r.kind === "sights" ? r.sights.map((s4) => nameKey(s4.name)) : []));
    const booked = tripItems.filter((r) => r.kind !== "sights").map((r) => nameKey(`${r.title} ${r.notes ?? ""}`)).join(" | ");
    const dismissed = new Set(opts.dismissed ?? []);
    const ideas = [...opts.extraAreas ?? [], ...AREAS];
    const usedAreas = /* @__PURE__ */ new Set();
    const dayTripCities = /* @__PURE__ */ new Set();
    const out = [];
    const pick = (city, date, part, free, fullDay) => {
      for (const area of ideas) {
        if (cityKey(area.city) !== cityKey(city) || !!area.fullDay !== fullDay || usedAreas.has(area.id)) continue;
        if (!fullDay && (!area.parts.includes(part) || area.hours * 60 > free + 30)) continue;
        if (dismissed.has(`${date}|${part}|${area.id}`)) continue;
        if (area.skipIfBooked?.some((w) => booked.includes(nameKey(w)))) continue;
        const sights = area.sights.filter((s4) => !planned.has(nameKey(s4.name)));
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
      const moving = !!lastNight?.place.city && !!day.stay?.place.city && cityKey(lastNight.place.city) !== cityKey(day.stay.place.city);
      const driving = moving && firstDeparture === 1440;
      const cityAt = (min) => {
        if (driving) return min < 780 ? lastNight?.place.city : min >= 1080 ? day.stay?.place.city : void 0;
        return min < firstDeparture ? lastNight?.place.city ?? day.stay?.place.city : day.stay?.place.city ?? lastNight?.place.city;
      };
      let budget = lastNight ? 2 : 1;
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
        budget -= part === "full-day" ? 2 : 1;
        usedAreas.add(found.area.id);
        found.sights.forEach((s4) => planned.add(nameKey(s4.name)));
        out.push({ key: `${day.date}|${part}|${found.area.id}`, dayIndex: i, date: day.date, part, city: city2, ...found, reason });
      };
      const wholeDay = longestFree(busy, 540, 1080);
      const city = cityAt(540);
      if (lastNight && day.stay && !moving && wholeDay.length >= 480 && open.has("morning") && open.has("afternoon") && city && !dayTripCities.has(cityKey(city))) {
        const found = pick(city, day.date, "full-day", wholeDay.length, true);
        if (found) {
          dayTripCities.add(cityKey(city));
          push("full-day", found.area.city, found, reasonFor(wholeDay, "full-day", busy));
          open.delete("morning");
          open.delete("afternoon");
        }
      }
      for (const p of lastNight ? SLOTS : ["afternoon", "evening", "morning"]) {
        if (budget <= 0) break;
        if (!open.has(p)) continue;
        const run = free.get(p);
        const c = cityAt(run.from);
        if (!c) continue;
        const found = pick(c, day.date, p, run.length, false);
        if (found) push(p, found.area.city, found, driving && p === "evening" ? `After the drive to ${found.area.city}` : lastNight ? reasonFor(run, p, busy) : `An easy first outing, ${reasonFor(run, p, busy).replace(/^Free a/, "a")}`);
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
      sights: sg.sights.map((s4, n) => ({ id: `${sg.area.id}-${n}`, name: s4.name, place: { name: s4.name, lat: s4.lat, lng: s4.lng } })),
      confidence: "manual"
    };
  }

  // src/lib/people.ts
  var same = (a, b) => a.localeCompare(b, void 0, { sensitivity: "base" }) === 0;
  function mergePeople(a, b) {
    const out = [...a];
    for (const n of b) if (!out.some((x) => same(x, n))) out.push(n);
    return out;
  }
  function tripPeople(items) {
    return items.reduce((acc, r) => mergePeople(acc, r.travelers ?? []), []);
  }
  function isFor(r, person) {
    return !r.travelers?.length || r.travelers.some((t) => same(t, person));
  }
  var firstName = (name) => name.split(" ")[0];
  function peopleLabel(names, everyone = []) {
    if (!names.length || everyone.length > 1 && everyone.every((p) => names.some((n) => same(n, p)))) return "Everyone";
    const f = names.map(firstName);
    return f.length === 1 ? f[0] : `${f.slice(0, -1).join(", ")} & ${f[f.length - 1]}`;
  }

  // src/lib/checks.ts
  var dayOf = (days, date) => {
    const i = days.findIndex((d) => d.date === date);
    return i < 0 ? 0 : i;
  };
  function tripChecks(days, reservations) {
    const ids = new Set(days.flatMap((d) => d.entries.map((e) => e.reservationId)));
    const items = reservations.filter((r) => ids.has(r.id));
    const legs = items.filter((r) => r.kind === "flight" || r.kind === "train");
    const cars = items.filter((r) => r.kind === "car");
    const out = [];
    const arrivalCity = (date) => {
      for (const r of [...legs].reverse()) {
        if (r.kind !== "flight" && r.kind !== "train") continue;
        if (datePart((r.end ?? r.start).local) !== date) continue;
        return r.arrival.city ?? airportCity(r.arrival.code);
      }
      return void 0;
    };
    const lastStayCity = (i) => {
      for (let j = i - 1; j >= 0; j--) if (days[j].stay) return days[j].stay.place.city;
      return void 0;
    };
    for (let i = 0; i < days.length; i++) {
      if (!days[i].missingStay) continue;
      const start = i;
      let city;
      for (let j = i; j < days.length && days[j].missingStay; j++) {
        city = arrivalCity(days[j].date) ?? city;
        i = j;
      }
      city ?? (city = lastStayCity(start) ?? days.slice(i + 1).find((d) => d.stay)?.stay?.place.city);
      out.push({ kind: "no-stay", dayIndex: start, dates: days.slice(start, i + 1).map((d) => d.date), city });
    }
    let prev;
    for (let i = 0; i < days.length; i++) {
      const city = days[i].stay?.place.city;
      if (!city) continue;
      if (prev && cityKey(prev) !== cityKey(city)) {
        const date = days[i].date;
        const moving = legs.some((r) => datePart(r.start.local) === date || r.end && datePart(r.end.local) === date);
        const driving = cars.some((r) => datePart(r.start.local) <= date && date <= datePart((r.end ?? r.start).local));
        if (!moving && !driving) out.push({ kind: "no-transfer", dayIndex: i, date, from: prev, to: city });
      }
      prev = city;
    }
    const people = tripPeople(items);
    if (people.length > 1) {
      for (const person of people) if (!legs.some((r) => isFor(r, person))) out.push({ kind: "no-flight", dayIndex: 0, person });
    }
    for (const r of items) {
      if (r.confidence !== "heuristic") continue;
      out.push({ kind: "review", dayIndex: dayOf(days, datePart(r.start.local)), reservationId: r.id, title: r.title });
    }
    return out.sort((a, b) => a.dayIndex - b.dayIndex);
  }

  // src/lib/inbox.ts
  var NEAR_DAYS = 1;
  function overlap(r, t) {
    const s4 = spanOf(r);
    const from = s4.start > addDays(t.startDate, -NEAR_DAYS) ? s4.start : addDays(t.startDate, -NEAR_DAYS);
    const to = s4.end < addDays(t.endDate, NEAR_DAYS) ? s4.end : addDays(t.endDate, NEAR_DAYS);
    return from <= to ? Math.round((Date.parse(to) - Date.parse(from)) / 864e5) + 1 : 0;
  }
  function suggestTrip(r, trips) {
    let best;
    let score = 0;
    for (const t of trips) {
      const o = overlap(r, t);
      if (o > score) {
        best = t;
        score = o;
      }
    }
    return best;
  }
  function inboxItems(imported, trips, dismissed = /* @__PURE__ */ new Set()) {
    const inTrips = new Set(trips.flatMap((t) => t.reservationIds));
    return imported.filter((r) => !inTrips.has(r.id) && !dismissed.has(r.id)).sort((a, b) => a.start.local.localeCompare(b.start.local)).map((reservation) => ({ reservation, trip: suggestTrip(reservation, trips) }));
  }
  function acceptReservation(r, me) {
    if ((r.kind === "flight" || r.kind === "train") && !r.travelers?.length) return { ...r, travelers: [me] };
    return r;
  }
  return __toCommonJS(lib_entry_exports);
})();
