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
    addDays: () => addDays,
    buildTimeline: () => buildTimeline,
    currentOrNextTrip: () => currentOrNextTrip,
    datePart: () => datePart,
    daysBetween: () => daysBetween,
    demoReservations: () => demoReservations,
    formatDay: () => formatDay,
    formatRange: () => formatRange,
    formatTime: () => formatTime,
    groupIntoTrips: () => groupIntoTrips,
    today: () => today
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
        departure: { code: "EWR", name: "Newark Liberty International" },
        arrival: { code: "LIS", name: "Lisbon Humberto Delgado" },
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
        place: { name: "Memmo Alfama", address: "Travessa Merceeiras 27, Lisbon", city: "Lisbon" },
        start: { local: `${d(1)}T15:00` },
        end: { local: `${d(4)}T11:00` },
        confirmation: "4821-993",
        provider: "Booking.com",
        confidence: "manual"
      },
      {
        id: "demo_tour",
        kind: "activity",
        title: "Sintra & Pena Palace day tour",
        place: { name: "Meeting point: Pra\xE7a do Com\xE9rcio" },
        start: { local: `${d(2)}T09:00` },
        end: { local: `${d(2)}T17:00` },
        provider: "GetYourGuide",
        confidence: "manual"
      },
      {
        id: "demo_dinner",
        kind: "restaurant",
        title: "Taberna da Rua das Flores",
        place: { name: "Taberna da Rua das Flores", address: "R. das Flores 103, Lisbon" },
        start: { local: `${d(2)}T20:00` },
        notes: "Party of 2",
        confidence: "manual"
      },
      {
        id: "demo_train",
        kind: "train",
        title: "AP 133 Lisboa Oriente \u2192 Porto Campanh\xE3",
        trainNumber: "AP 133",
        departure: { name: "Lisboa Oriente", city: "Lisbon" },
        arrival: { name: "Porto Campanh\xE3", city: "Porto" },
        start: { local: `${d(4)}T12:39` },
        end: { local: `${d(4)}T15:28` },
        provider: "CP",
        confidence: "manual"
      },
      {
        id: "demo_hotel_porto",
        kind: "lodging",
        title: "The Lodge Hotel",
        place: { name: "The Lodge Hotel", address: "R. do Choupelo 250, Vila Nova de Gaia", city: "Porto" },
        start: { local: `${d(4)}T16:00` },
        end: { local: `${d(6)}T12:00` },
        confirmation: "HX-55102",
        confidence: "manual"
      },
      {
        id: "demo_wine",
        kind: "activity",
        title: "Port wine cellar tasting",
        place: { name: "Graham's Lodge" },
        start: { local: `${d(5)}T15:30` },
        confidence: "manual"
      },
      {
        id: "demo_car",
        kind: "car",
        title: "Sixt \xB7 VW Golf",
        provider: "Sixt",
        pickup: { name: "Porto Airport (OPO)", code: "OPO" },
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
        departure: { code: "OPO", name: "Porto Francisco S\xE1 Carneiro" },
        arrival: { code: "EWR", name: "Newark Liberty International" },
        start: { local: `${d(6)}T15:15` },
        end: { local: `${d(6)}T18:40` },
        confirmation: "K7QX2P",
        confidence: "manual"
      }
    ];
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
  return __toCommonJS(lib_entry_exports);
})();
