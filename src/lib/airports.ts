/** A small lookup so trips can be named "Lisbon" rather than "LIS". Extend as needed. */
const AIRPORT_CITIES: Record<string, string> = {
  ATL: 'Atlanta', AUS: 'Austin', BOS: 'Boston', DEN: 'Denver', DFW: 'Dallas', DCA: 'Washington',
  IAD: 'Washington', EWR: 'New York', JFK: 'New York', LGA: 'New York', LAS: 'Las Vegas',
  LAX: 'Los Angeles', MIA: 'Miami', MSP: 'Minneapolis', ORD: 'Chicago', PDX: 'Portland',
  PHL: 'Philadelphia', PHX: 'Phoenix', SAN: 'San Diego', SEA: 'Seattle', SFO: 'San Francisco',
  SJC: 'San Jose', OAK: 'Oakland', HNL: 'Honolulu', OGG: 'Maui', ANC: 'Anchorage',
  YVR: 'Vancouver', YYZ: 'Toronto', YUL: 'Montreal', MEX: 'Mexico City', CUN: 'Cancún',
  LHR: 'London', LGW: 'London', CDG: 'Paris', ORY: 'Paris', AMS: 'Amsterdam', FRA: 'Frankfurt',
  MUC: 'Munich', BER: 'Berlin', ZRH: 'Zurich', VIE: 'Vienna', FCO: 'Rome', MXP: 'Milan',
  VCE: 'Venice', BCN: 'Barcelona', MAD: 'Madrid', LIS: 'Lisbon', OPO: 'Porto', DUB: 'Dublin',
  EDI: 'Edinburgh', CPH: 'Copenhagen', ARN: 'Stockholm', OSL: 'Oslo', KEF: 'Reykjavík',
  ATH: 'Athens', IST: 'Istanbul', DXB: 'Dubai', DOH: 'Doha', DEL: 'Delhi', BOM: 'Mumbai',
  SIN: 'Singapore', HKG: 'Hong Kong', BKK: 'Bangkok', NRT: 'Tokyo', HND: 'Tokyo', KIX: 'Osaka',
  ICN: 'Seoul', TPE: 'Taipei', PEK: 'Beijing', PVG: 'Shanghai', SYD: 'Sydney', MEL: 'Melbourne',
  AKL: 'Auckland', GRU: 'São Paulo', EZE: 'Buenos Aires', LIM: 'Lima', BOG: 'Bogotá',
  CPT: 'Cape Town', JNB: 'Johannesburg', CAI: 'Cairo', RAK: 'Marrakesh',
};

export function airportCity(code?: string): string | undefined {
  return code ? AIRPORT_CITIES[code.toUpperCase()] : undefined;
}
