/**
 * Ready-made area ideas per city: groups of sights that make a good walk together.
 * Coordinates are approximate. Cities without ideas here can get some written on demand.
 */

import { NZ_AREAS } from '@/lib/content/nz';
import { VN_AREAS } from '@/lib/content/vietnam';
import { nameKey } from '@/lib/guides';

export type SlotPart = 'morning' | 'afternoon' | 'evening';

export interface AreaSight {
  name: string;
  lat: number;
  lng: number;
}

export interface AreaIdea {
  id: string;
  city: string;
  name: string;
  blurb: string;
  /** Parts of the day it suits best, in order of preference. */
  parts: SlotPart[];
  hours: number;
  /** Needs a whole day (day trips). */
  fullDay?: boolean;
  /** Skip the idea if a booking on the trip mentions any of these (e.g. a tour already booked). */
  skipIfBooked?: string[];
  sights: AreaSight[];
}

const s = (name: string, lat: number, lng: number): AreaSight => ({ name, lat, lng });

const EUROPE_JAPAN: AreaIdea[] = [
  /* Lisbon */
  {
    id: 'lis-alfama', city: 'Lisbon', name: 'Alfama & the castle', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'Lisbon’s oldest quarter: castle walls, tiled viewpoints and the cathedral.',
    sights: [s('São Jorge Castle', 38.7139, -9.1335), s('Miradouro da Graça', 38.7163, -9.1316), s('Miradouro de Santa Luzia', 38.7118, -9.1302), s('Sé de Lisboa', 38.71, -9.1335)],
  },
  {
    id: 'lis-baixa', city: 'Lisbon', name: 'Baixa & Chiado', hours: 3, parts: ['afternoon', 'morning'],
    blurb: 'The grand riverfront square, the iron lift and the elegant shopping streets above.',
    sights: [s('Praça do Comércio', 38.7076, -9.1365), s('Elevador de Santa Justa', 38.7121, -9.1394), s('Carmo Convent', 38.712, -9.1406), s('Livraria Bertrand', 38.7108, -9.1418)],
  },
  {
    id: 'lis-belem', city: 'Lisbon', name: 'Belém', hours: 4, parts: ['morning', 'afternoon'],
    blurb: 'Monuments of the Age of Discovery, and the original custard tarts.',
    sights: [s('Jerónimos Monastery', 38.6979, -9.2068), s('Pastéis de Belém', 38.6975, -9.2032), s('Belém Tower', 38.6916, -9.216), s('MAAT', 38.6958, -9.1945)],
  },
  {
    id: 'lis-sunset', city: 'Lisbon', name: 'Bairro Alto at sunset', hours: 3, parts: ['evening'],
    blurb: 'Two of the best sunset viewpoints, then the bars and fado houses of the upper town.',
    sights: [s('Miradouro de Santa Catarina', 38.7096, -9.1474), s('Miradouro de São Pedro de Alcântara', 38.7155, -9.1446), s('Bairro Alto', 38.713, -9.145)],
  },
  {
    id: 'lis-avenida', city: 'Lisbon', name: 'Gulbenkian & Avenida da Liberdade', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'A world-class private art collection, a hilltop park and Lisbon’s grand boulevard.',
    sights: [s('Calouste Gulbenkian Museum', 38.7372, -9.1545), s('Parque Eduardo VII', 38.7286, -9.1527), s('Avenida da Liberdade', 38.7197, -9.1453)],
  },
  {
    id: 'lis-sintra', city: 'Lisbon', name: 'Sintra day trip', hours: 8, parts: ['morning'], fullDay: true, skipIfBooked: ['sintra'],
    blurb: 'Fairy-tale palaces in the hills, 40 minutes by train from Rossio.',
    sights: [s('Pena Palace', 38.7876, -9.3906), s('Moorish Castle', 38.7925, -9.3893), s('Sintra National Palace', 38.7976, -9.3906), s('Quinta da Regaleira', 38.7963, -9.3962)],
  },

  /* Porto */
  {
    id: 'opo-ribeira', city: 'Porto', name: 'Ribeira & the cathedral', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'Down through the medieval lanes from the cathedral to the river.',
    sights: [s('Sé do Porto', 41.1428, -8.6111), s('Igreja de São Francisco', 41.1409, -8.6159), s('Palácio da Bolsa', 41.1414, -8.6156), s('Ribeira', 41.1406, -8.6133)],
  },
  {
    id: 'opo-centre', city: 'Porto', name: 'Clérigos, Lello & Aliados', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'The tile-covered station, the famous bookshop and the baroque tower.',
    sights: [s('São Bento Station', 41.1456, -8.6105), s('Avenida dos Aliados', 41.1489, -8.611), s('Livraria Lello', 41.1468, -8.6149), s('Clérigos Tower', 41.1457, -8.6142), s('Igreja do Carmo', 41.1474, -8.6165)],
  },
  {
    id: 'opo-bolhao', city: 'Porto', name: 'Bolhão & Santa Catarina', hours: 2, parts: ['morning', 'afternoon'],
    blurb: 'The market, a tiled chapel and a Belle Époque café on the main shopping street.',
    sights: [s('Mercado do Bolhão', 41.149, -8.6064), s('Capela das Almas', 41.1494, -8.6062), s('Majestic Café', 41.1468, -8.6066)],
  },
  {
    id: 'opo-gaia', city: 'Porto', name: 'Gaia & the port cellars', hours: 3, parts: ['afternoon'], skipIfBooked: ['port wine', 'cellar'],
    blurb: 'Across the bridge to the wine lodges along the riverfront.',
    sights: [s('Dom Luís I Bridge', 41.1399, -8.6094), s('Cais de Gaia', 41.1375, -8.613)],
  },
  {
    id: 'opo-sunset', city: 'Porto', name: 'Sunset over the Douro', hours: 2, parts: ['evening'],
    blurb: 'Across the top of the bridge to the terraces with the best view of the old town.',
    sights: [s('Dom Luís I Bridge', 41.1399, -8.6094), s('Jardim do Morro', 41.1383, -8.6091), s('Serra do Pilar Monastery', 41.1385, -8.6085)],
  },
  {
    id: 'opo-west', city: 'Porto', name: 'Gardens & the Atlantic', hours: 4, parts: ['afternoon'],
    blurb: 'Hilltop gardens, then the historic tram out to where the river meets the sea.',
    sights: [s('Jardins do Palácio de Cristal', 41.1482, -8.6255), s('Foz do Douro', 41.1496, -8.6762), s('Serralves', 41.1596, -8.6597)],
  },

  /* Tokyo */
  {
    id: 'tyo-shinjuku', city: 'Tokyo', name: 'Shinjuku by night', hours: 3, parts: ['evening'],
    blurb: 'A free observatory over the city, then tiny bars and smoky lanes.',
    sights: [s('Tokyo Metropolitan Government Building', 35.6896, 139.6917), s('Omoide Yokocho', 35.693, 139.6995), s('Golden Gai', 35.6938, 139.7046)],
  },
  {
    id: 'tyo-tsukiji', city: 'Tokyo', name: 'Tsukiji & Ginza', hours: 3, parts: ['morning'],
    blurb: 'Breakfast at the outer market, a garden by the bay, and Ginza’s department stores.',
    sights: [s('Tsukiji Outer Market', 35.6654, 139.7707), s('Hama-rikyu Gardens', 35.66, 139.7631), s('Ginza', 35.6717, 139.765)],
  },
  {
    id: 'tyo-palace', city: 'Tokyo', name: 'Imperial Palace & Marunouchi', hours: 3, parts: ['afternoon', 'morning'],
    blurb: 'Castle moats and gardens in the middle of the business district.',
    sights: [s('Imperial Palace East Gardens', 35.6852, 139.7528), s('Nijubashi Bridge', 35.6797, 139.75), s('Tokyo Station', 35.6812, 139.7671)],
  },
  {
    id: 'tyo-asakusa', city: 'Tokyo', name: 'Asakusa & Ueno', hours: 4, parts: ['morning', 'afternoon'],
    blurb: 'Tokyo’s oldest temple, its market street, and the museums of Ueno Park.',
    sights: [s('Senso-ji', 35.7148, 139.7967), s('Nakamise-dori', 35.7118, 139.7964), s('Ueno Park', 35.7148, 139.7731), s('Tokyo National Museum', 35.7188, 139.7765)],
  },
  {
    id: 'tyo-kamakura', city: 'Tokyo', name: 'Kamakura day trip', hours: 8, parts: ['morning'], fullDay: true, skipIfBooked: ['kamakura'],
    blurb: 'The Great Buddha, seaside temples and the old shogun capital, an hour from Tokyo.',
    sights: [s('Tsurugaoka Hachimangu', 35.3259, 139.5564), s('Komachi-dori', 35.321, 139.553), s('Hase-dera', 35.3127, 139.5334), s('Kotoku-in Great Buddha', 35.3168, 139.5357)],
  },

  /* Fujikawaguchiko */
  {
    id: 'fuji-chureito', city: 'Fujikawaguchiko', name: 'Chureito Pagoda & lake views', hours: 3, parts: ['morning'],
    blurb: 'The classic view of Fuji behind a five-storey pagoda, best early in the day.',
    sights: [s('Chureito Pagoda', 35.5011, 138.8016), s('Kachi Kachi Ropeway', 35.505, 138.7686), s('Oishi Park', 35.5225, 138.7536)],
  },
  {
    id: 'fuji-west', city: 'Fujikawaguchiko', name: 'Saiko villages & caves', hours: 4, parts: ['afternoon', 'morning'],
    blurb: 'A rebuilt thatched village and lava caves on the quieter western lakes.',
    sights: [s('Saiko Iyashi no Sato Nenba', 35.4986, 138.6872), s('Fugaku Wind Cave', 35.4766, 138.667), s('Narusawa Ice Cave', 35.4704, 138.6732)],
  },
];

export const AREAS: AreaIdea[] = [...EUROPE_JAPAN, ...NZ_AREAS, ...VN_AREAS];

/** Other names hotels and emails use for the same place (compared without accents or case). */
const CITY_ALIASES: Record<string, string> = {
  'ha noi': 'hanoi',
  saigon: 'ho chi minh city',
  hcmc: 'ho chi minh city',
  'ho chi minh': 'ho chi minh city',
  'thanh pho ho chi minh': 'ho chi minh city',
  'tp ho chi minh': 'ho chi minh city',
  'tp hcm': 'ho chi minh city',
  'district 1': 'ho chi minh city',
  'quan 1': 'ho chi minh city',
  'hoian': 'hoi an',
  'hoi an city': 'hoi an',
  danang: 'da nang',
  'hue city': 'hue',
  'thua thien hue': 'hue',
  'auckland cbd': 'auckland',
  'auckland central': 'auckland',
  frankton: 'queenstown',
  tekapo: 'lake tekapo',
  takapo: 'lake tekapo',
  'christchurch central': 'christchurch',
  'te whanganui a tara': 'wellington',
  'lisboa': 'lisbon',
  'vila nova de gaia': 'porto',
  'shinjuku': 'tokyo',
  'shibuya': 'tokyo',
  'fuji kawaguchiko': 'fujikawaguchiko',
};

/** A comparable key for a city name, so "Hà Nội", "Hanoi" and "HANOI" all match. */
export function cityKey(name: string): string {
  const key = nameKey(name);
  return CITY_ALIASES[key] ?? key;
}
