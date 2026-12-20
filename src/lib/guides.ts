/**
 * Built-in walking-tour notes for well-known sights, matched by name.
 * Sights not covered here can get a guide written for them on demand.
 */

import type { Sight, SightGuide } from '@/lib/types';

const GUIDES: Record<string, SightGuide> = {
  /* ---------- Lisbon ---------- */
  'Miradouro de Santa Luzia': {
    blurb: 'A tiled terrace looking down over the rooftops of Alfama to the river.',
    story: [
      'This little garden belongs to the church of Santa Luzia, which was for centuries linked to the Knights of Malta. The wall facing the street carries two azulejo panels worth stopping for. One shows Praça do Comércio as it looked before the 1755 earthquake. The other shows Christian knights storming the Moorish castle during the Siege of Lisbon in 1147.',
      'Below you is Alfama, the oldest quarter of the city and the only one that largely survived the earthquake. Its tangle of lanes still follows the layout of the Moorish town.',
    ],
    lookFor: [
      'The white dome of the National Pantheon (Santa Engrácia) and the twin towers of São Vicente de Fora to the left',
      'The bougainvillea-covered pergola, best in late spring',
    ],
    tip: 'The neighbouring Largo das Portas do Sol has the wider view and a café terrace. Both are on the Tram 28 line.',
    visitMinutes: 20,
  },
  'Sé de Lisboa': {
    blurb: 'Lisbon’s cathedral, a fortress-like church begun right after the city was taken from the Moors.',
    story: [
      'Work began in 1147, the year Afonso Henriques, the first king of Portugal, captured Lisbon with the help of crusaders on their way to the Holy Land. It was built on the site of the main mosque. The twin crenellated towers look more like a castle than a church because it had to be ready to defend itself.',
      'Earthquakes in the 14th century and in 1755 brought down parts of it, so you’ll see Romanesque, Gothic and later styles side by side. Saint Anthony of Lisbon (better known as Anthony of Padua) is said to have been baptised in its font in 1195; he was born a few steps away.',
    ],
    lookFor: [
      'The rose window above the entrance',
      'The cloister, where excavations have uncovered Roman streets and the walls of Moorish buildings',
    ],
    tip: 'Tram 28 rattles past the front door. Wait for one to frame your photo.',
    visitMinutes: 30,
  },
  'Time Out Market': {
    blurb: 'Lisbon’s old riverside market hall, now a food hall run with local chefs.',
    story: [
      'The domed Mercado da Ribeira opened in 1882 at Cais do Sodré and has supplied the city with fish, fruit and flowers ever since. The traditional market still trades in one half of the building in the mornings.',
      'In 2014 the other half became a food hall curated by a city magazine, with stalls from well-known Lisbon cooks and bakers under one roof.',
    ],
    lookFor: ['The traditional market stalls on the other side of the building, before noon'],
    tip: 'Long shared tables fill up from 1 pm and 8 pm. Come a little earlier or later.',
    visitMinutes: 60,
  },
  'Jerónimos Monastery': {
    blurb: 'King Manuel I’s great monastery, paid for by the spice trade and built where Vasco da Gama set sail.',
    story: [
      'King Manuel I founded the monastery in 1501 on the spot where Vasco da Gama and his crew had spent their last night ashore before sailing to India in 1497. It was funded by a tax on the profits of the new sea trade with Africa and Asia. The Hieronymite monks who lived here were charged with praying for the king’s soul and for sailors.',
      'The building is the finest example of the Manueline style: Gothic forms covered in maritime carving such as twisted ropes, sea creatures, coral and armillary spheres, the king’s emblem. It came through the 1755 earthquake largely intact. Vasco da Gama and the poet Luís de Camões, who told the story of his voyage, are buried inside the church.',
    ],
    lookFor: [
      'The south portal facing the street, with Henry the Navigator standing between the doors',
      'The two-storey cloister, where every column is carved differently',
      'Vasco da Gama’s tomb just inside the church entrance, on the left',
    ],
    tip: 'The church is free; the cloister needs a ticket, and it’s closed on Mondays. Book a time slot ahead to skip the line.',
    visitMinutes: 75,
  },
  'Pastéis de Belém': {
    blurb: 'The bakery that has made the original custard tart since 1837.',
    story: [
      'When Portugal dissolved its religious orders in 1834, the monks of Jerónimos next door started selling sweet pastries to get by. Their recipe passed to a sugar refinery owner who opened this shop in 1837.',
      'The recipe is still a secret, kept by a handful of master bakers who work in a locked room. Elsewhere in Portugal the tart is called a pastel de nata; only here is it a pastel de Belém.',
    ],
    lookFor: ['The blue-and-white tiled rooms that run far back from the counter'],
    tip: 'The takeaway line moves fast. For a table, walk past the counter into the back rooms. Add cinnamon and powdered sugar from the shakers.',
    visitMinutes: 30,
  },
  'Belém Tower': {
    blurb: 'A small fortress that guarded the mouth of the Tagus in the Age of Discovery.',
    story: [
      'Built between 1514 and 1519 by the military architect Francisco de Arruda, the tower defended the river entrance to Lisbon and was the ceremonial gateway for ships leaving on voyages of discovery. It originally stood on a rock in the river; the shoreline has since moved out to meet it.',
      'Later it served as a customs post, a lighthouse and a prison. Together with Jerónimos it has been a UNESCO World Heritage site since 1983.',
    ],
    lookFor: [
      'A carved rhinoceros head under the west watchtower, thought to be the rhino sent to King Manuel I from India in 1515, the same animal Dürer famously drew',
      'Moorish-style watchtowers with ribbed domes on each corner',
    ],
    tip: 'The spiral stair is one-way at a time, with traffic lights. The outside and the riverside walk are free and often the best part.',
    visitMinutes: 45,
  },
  'LX Factory': {
    blurb: 'A 19th-century factory complex turned into shops, studios and restaurants.',
    story: [
      'In 1846 a textile company built a large spinning and weaving mill here in Alcântara, then an industrial district. Printers and other industries later filled the buildings, and the area fell into decline in the late 20th century.',
      'Since 2008 the complex has been reused for independent shops, design studios and places to eat, under the arches of the 25 de Abril Bridge.',
    ],
    lookFor: ['The Ler Devagar bookshop, inside an old printing hall, with a printing press and a flying-bicycle sculpture'],
    tip: 'Livelier from late afternoon. On Sundays there’s a small market.',
    visitMinutes: 60,
  },
  'São Jorge Castle': {
    blurb: 'The Moorish hilltop castle where Lisbon began.',
    story: [
      'People have lived on this hill since at least the 7th century BC. The walls you see were built by the Moors, who held Lisbon for about four centuries until Afonso Henriques captured it in 1147.',
      'It became a royal palace until King Manuel I moved to a new palace by the river in the early 1500s. It was dedicated to Saint George at the end of the 14th century, after Portugal’s alliance with England. Badly damaged in 1755, it was heavily restored in the 1940s.',
    ],
    lookFor: [
      'The view from the ramparts over Baixa and the river',
      'The archaeological site with the remains of Moorish houses',
      'Peacocks wandering the gardens',
    ],
    tip: 'Go at opening time or late afternoon. Lines peak around midday.',
    visitMinutes: 75,
  },
  'Miradouro da Graça': {
    blurb: 'A pine-shaded viewpoint beside the Graça church, with the castle straight ahead.',
    story: [
      'The terrace (officially named after the poet Sophia de Mello Breyner Andresen) sits in front of the church and convent of Graça, founded by Augustinian friars in the 13th century.',
      'From here you look across at the castle, down over Baixa and Mouraria, and out to the 25 de Abril Bridge. Locals come for the kiosk and the sunset.',
    ],
    lookFor: ['The even higher Miradouro da Senhora do Monte, a five-minute walk uphill'],
    tip: 'Best at sunset; it gets busy, so arrive a little early for a spot on the wall.',
    visitMinutes: 20,
  },
  'Tram 28 (Martim Moniz)': {
    blurb: 'Lisbon’s most famous tram line, winding through the old hills in vintage cars.',
    story: [
      'Electric trams have run in Lisbon since 1901. Line 28 climbs from Martim Moniz through Graça, Alfama, Baixa and Estrela to Campo de Ourique, on streets far too steep and narrow for modern trams.',
      'The yellow cars are 1930s designs, refurbished in the 1990s, and still have their wooden interiors.',
    ],
    tip: 'Board at the Martim Moniz terminus early in the morning to get a seat. Keep an eye on bags; pickpockets work this line.',
    visitMinutes: 45,
  },
  'Praça do Comércio': {
    blurb: 'The grand riverfront square rebuilt after the 1755 earthquake.',
    story: [
      'For over two centuries the royal Ribeira Palace stood here, until the earthquake, tsunami and fires of 1 November 1755 destroyed it along with much of the city. The Marquis of Pombal rebuilt the whole lower town on a grid, with this square open to the river as its front door. Locals still call it Terreiro do Paço, “palace yard”.',
      'In 1908 King Carlos I and his heir were assassinated in the square, two years before Portugal became a republic.',
    ],
    lookFor: [
      'The bronze statue of King José I on horseback, by Machado de Castro',
      'The Rua Augusta Arch, finished in 1875; you can go up to the top',
      'The Cais das Colunas, marble steps down into the river',
    ],
    visitMinutes: 20,
  },
  'Elevador de Santa Justa': {
    blurb: 'A neo-Gothic iron lift from 1902 linking Baixa to the Carmo hill.',
    story: [
      'Often credited to Gustave Eiffel, the lift was in fact designed by Raoul Mesnier du Ponsard, an engineer born in Porto to French parents. It opened in 1902, powered by steam, and switched to electricity a few years later.',
      'It carries passengers 45 metres up to Largo do Carmo, next to the roofless Carmo Convent, left as a ruin after the 1755 earthquake.',
    ],
    lookFor: ['The Carmo Convent ruins at the top'],
    tip: 'The line can take an hour. You can reach the viewing platform free by walking up to Largo do Carmo and crossing the walkway.',
    visitMinutes: 20,
  },
  'Bairro Alto': {
    blurb: 'A 16th-century grid of lanes that becomes Lisbon’s nightlife district after dark.',
    story: [
      'The “upper quarter” was laid out from the early 1500s as Lisbon grew rich from trade, with straight streets on the hill. It came through the 1755 earthquake better than the lower town.',
      'In the 19th and 20th centuries it was home to newspapers and printing presses. Today it is quiet by day and crowded with bars and fado houses at night.',
    ],
    lookFor: ['The São Pedro de Alcântara viewpoint at the top of the Glória funicular'],
    tip: 'Come back after 10 pm to see it busy.',
    visitMinutes: 45,
  },
  MAAT: {
    blurb: 'A riverside museum of art, architecture and technology with a walkable roof.',
    story: [
      'The low, curved building by the architect Amanda Levete opened in 2016, clad in white ceramic tiles that catch the light off the river.',
      'It is paired with the red-brick Tejo Power Station next door, which generated electricity for Lisbon for much of the 20th century and now shows its original machinery.',
    ],
    lookFor: ['The roof walkway, open even when you don’t visit the exhibitions'],
    visitMinutes: 60,
  },
  'Oceanário de Lisboa': {
    blurb: 'One of Europe’s largest aquariums, built for Expo ’98.',
    story: [
      'The 1998 World Expo took the oceans as its theme and turned an old industrial riverfront into Parque das Nações. The aquarium, designed by Peter Chermayeff, was its centrepiece.',
      'A huge central tank represents the open ocean, surrounded by four habitats for the Atlantic, Pacific, Indian and Antarctic oceans.',
    ],
    lookFor: ['The sunfish in the central tank', 'The sea otters in the Pacific habitat'],
    visitMinutes: 120,
  },

  /* ---------- Porto ---------- */
  'São Bento Station': {
    blurb: 'A working train station whose entrance hall is covered in 20,000 painted tiles.',
    story: [
      'The station opened in 1916 on the site of a Benedictine convent, which gave it its name. Between 1905 and 1916 the painter Jorge Colaço covered the hall in blue-and-white azulejos.',
      'The large panels show turning points in Portuguese history: the arrival of King João I and Philippa of Lancaster in Porto in 1387, and the conquest of Ceuta in 1415. Smaller scenes show country life, and a coloured frieze along the top tells the history of transport.',
    ],
    lookFor: ['The coloured frieze running around the top of the hall, ending with the arrival of the train'],
    tip: 'It’s free and open all day; morning light is best.',
    visitMinutes: 15,
  },
  'Livraria Lello': {
    blurb: 'A neo-Gothic bookshop from 1906, famous for its forked red staircase.',
    story: [
      'The brothers José and António Lello opened the shop in 1906. The façade is neo-Gothic; inside, carved wood, a stained-glass ceiling and a curving red staircase make it one of the most photographed shops in the world.',
      'It is often said to have inspired Hogwarts, since J. K. Rowling lived in Porto in the early 1990s, but she has said she never visited it.',
    ],
    lookFor: ['The stained-glass skylight with the shop’s motto, “Decus in Labore” (dignity in work)'],
    tip: 'Entry needs a ticket, best booked online for a time slot. The price counts toward a book.',
    visitMinutes: 30,
  },
  'Clérigos Tower': {
    blurb: 'The baroque bell tower that has been Porto’s landmark since the 1760s.',
    story: [
      'The Italian-born architect Nicolau Nasoni, who shaped much of baroque Porto, designed the church in the 1730s and the tower, finished in 1763. At about 75 metres it was among the tallest structures in the country and served as a landmark for ships coming up the Douro.',
      'Nasoni is believed to be buried in the church, at his own request.',
    ],
    lookFor: ['The view over the old town and river from the top, after a climb of a couple of hundred narrow steps'],
    tip: 'Sunset slots sell out; book ahead.',
    visitMinutes: 45,
  },
  Ribeira: {
    blurb: 'Porto’s medieval riverfront, where wine boats once unloaded.',
    story: [
      'The narrow, colourful houses along the Douro are the heart of the historic centre, a UNESCO World Heritage site since 1996. For centuries this quay was the city’s busiest trading spot.',
      'Flat-bottomed rabelo boats carried barrels of port wine down the river from the vineyards of the Douro Valley to the cellars across the water in Vila Nova de Gaia. A few are still moored there.',
    ],
    lookFor: ['The rabelo boats moored on the Gaia side', 'Casa do Infante, where Henry the Navigator is said to have been born in 1394'],
    visitMinutes: 30,
  },
  'Dom Luís I Bridge': {
    blurb: 'A double-deck iron bridge from 1886 by a former partner of Gustave Eiffel.',
    story: [
      'The engineer Théophile Seyrig had worked with Eiffel on Porto’s Maria Pia railway bridge. His own design won the competition for this road bridge, which opened in 1886. Its 172-metre arch was the longest of its kind in the world at the time.',
      'The lower deck carries cars and pedestrians at river level; the upper deck now carries the metro and is open to people walking across, high above the water.',
    ],
    lookFor: ['The Serra do Pilar monastery terrace at the Gaia end of the upper deck, the best view of the city'],
    tip: 'Cross the upper deck at sunset, then take the cable car or the steps down to the Gaia waterfront.',
    visitMinutes: 30,
  },
  'Palácio da Bolsa': {
    blurb: 'Porto’s 19th-century stock exchange, with a dazzling Moorish-revival hall.',
    story: [
      'The city’s merchants began building it in 1842 on the ruins of the São Francisco convent, which burned in 1832 during the civil war between Liberals and Absolutists.',
      'Its rooms show off the wealth of the port wine trade. The highlight is the Arab Room, modelled on the Alhambra in Granada and covered in gold leaf.',
    ],
    lookFor: ['The Arab Room at the end of the tour', 'The glass-roofed Hall of Nations'],
    tip: 'Visits are by guided tour only; book a slot.',
    visitMinutes: 45,
  },
  'Igreja do Carmo': {
    blurb: 'A baroque church whose side wall is one huge azulejo panel.',
    story: [
      'Built in the mid-18th century, the church is best known for the tile panel on its side wall, added in 1912, which tells the story of the founding of the Carmelite order.',
      'It stands almost against the older Carmelitas church. Between them is a house only about a metre wide, said to have kept the monks’ and nuns’ churches from sharing a wall.',
    ],
    lookFor: ['The narrow hidden house between the two church façades'],
    visitMinutes: 20,
  },
  'Mercado do Bolhão': {
    blurb: 'Porto’s traditional market, in a grand early-20th-century hall.',
    story: [
      'The two-level market building dates from the early 20th century and has been the city’s main fresh market ever since. It reopened in 2022 after a long restoration that kept its iron-and-stone structure.',
    ],
    tip: 'Go in the morning, when the fish and produce stalls are busiest.',
    visitMinutes: 40,
  },
  'Jardins do Palácio de Cristal': {
    blurb: 'Romantic hilltop gardens with peacocks and views up the Douro.',
    story: [
      'The gardens were laid out in the 1860s around a glass-and-iron exhibition palace inspired by London’s Crystal Palace. The palace was demolished in 1951 and replaced by the domed pavilion you see now.',
    ],
    lookFor: ['The terraces on the river side, looking toward the bridges'],
    visitMinutes: 40,
  },
  Serralves: {
    blurb: 'A contemporary art museum by Álvaro Siza in a large park with an art deco villa.',
    story: [
      'The pink art deco Casa de Serralves was built in the 1930s for a count. The white museum next to it, by the Porto architect Álvaro Siza, opened in 1999 and is one of Portugal’s leading museums of contemporary art.',
    ],
    tip: 'Leave time for the park, which is huge and includes a treetop walkway.',
    visitMinutes: 120,
  },
  'Foz do Douro': {
    blurb: 'The seaside neighbourhood where the Douro meets the Atlantic.',
    story: [
      'Once a fishing village and then a summer resort for Porto’s wealthy, Foz has a long promenade, beaches, and a breakwater with the Felgueiras lighthouse where Atlantic waves crash over the pier.',
    ],
    tip: 'Get there on the historic tram line 1, which runs along the river from near Ribeira.',
    visitMinutes: 60,
  },
};

/** Names are matched without accents, case or punctuation. */
export const nameKey = (name: string) =>
  name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const BY_KEY = new Map(Object.entries(GUIDES).map(([name, g]) => [nameKey(name), g]));
const ALIASES: Record<string, string> = {
  'lisbon cathedral': 'Sé de Lisboa',
  'castelo de sao jorge': 'São Jorge Castle',
  'torre de belem': 'Belém Tower',
  'mosteiro dos jeronimos': 'Jerónimos Monastery',
  'torre dos clerigos': 'Clérigos Tower',
  'ponte luis i': 'Dom Luís I Bridge',
  'tram 28': 'Tram 28 (Martim Moniz)',
};

export function guideFor(sight: Pick<Sight, 'name' | 'guide'>): SightGuide | undefined {
  if (sight.guide) return sight.guide;
  const key = nameKey(sight.name);
  return BY_KEY.get(key) ?? (ALIASES[key] ? GUIDES[ALIASES[key]] : undefined);
}
