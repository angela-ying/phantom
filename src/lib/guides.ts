/**
 * Built-in walking-tour notes for well-known sights, matched by name.
 * Sights not covered here can get a guide written for them on demand.
 */

import { NZ_GUIDES } from '@/lib/content/nz';
import { VN_GUIDES } from '@/lib/content/vietnam';
import type { Sight, SightGuide } from '@/lib/types';

const BASE_GUIDES: Record<string, SightGuide> = {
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

  'Carmo Convent': {
    blurb: 'A Gothic church left roofless by the 1755 earthquake, kept as a ruin ever since.',
    story: [
      'The convent was founded in 1389 by Nuno Álvares Pereira, the commander who won the Battle of Aljubarrota for Portugal four years earlier. Its church was one of the largest in Lisbon.',
      'On the morning of 1 November 1755, All Saints’ Day, the earthquake brought the roof down during Mass. The bare arches were never rebuilt and now frame the sky; an archaeological museum fills the old chancel.',
      'The square outside, Largo do Carmo, is where the 1974 Carnation Revolution came to a head: the prime minister had taken refuge in the barracks here and surrendered that afternoon.',
    ],
    lookFor: ['The open nave, best in late-afternoon light', 'The barracks on the square, scene of the 1974 surrender'],
    visitMinutes: 30,
  },
  'Livraria Bertrand': {
    blurb: 'Recognised as the oldest bookshop in the world still trading, open since 1732.',
    story: [
      'Bertrand opened in 1732 and moved to this spot on Rua Garrett after the 1755 earthquake. It has sold books here through monarchy, dictatorship and democracy, and counted many of Portugal’s writers as regulars.',
    ],
    lookFor: ['The certificate near the entrance naming it the oldest operating bookshop'],
    tip: 'Café A Brasileira, with its bronze statue of the poet Fernando Pessoa, is a few doors up the street.',
    visitMinutes: 15,
  },
  'Miradouro de São Pedro de Alcântara': {
    blurb: 'A two-level garden terrace looking across the city to the castle.',
    story: [
      'This viewpoint sits at the top of the Glória funicular, which has climbed the hill from Restauradores since 1885. From the terrace you look straight across the Baixa valley to the castle and the Graça hill.',
    ],
    lookFor: ['The tiled map on the balustrade naming what you can see'],
    tip: 'Ride the Glória funicular up and walk down into Bairro Alto afterwards.',
    visitMinutes: 20,
  },
  'Miradouro de Santa Catarina': {
    blurb: 'A relaxed hilltop terrace over the river and the 25 de Abril Bridge.',
    story: [
      'The terrace is watched over by a statue of Adamastor, the storm giant of the Cape of Good Hope from Camões’s epic poem about Vasco da Gama’s voyage. Below are the docks and the red suspension bridge, opened in 1966 and renamed for the 1974 revolution.',
    ],
    tip: 'A favourite spot for locals at sunset; grab a drink at the kiosk.',
    visitMinutes: 20,
  },
  'Pena Palace': {
    blurb: 'A brightly painted Romantic palace on a hilltop above Sintra.',
    story: [
      'King Ferdinand II, husband of Queen Maria II, bought the ruins of a 16th-century monastery on this peak in 1838 and turned it into a fantasy summer palace, mixing Gothic, Manueline and Moorish styles in yellow and red.',
      'It was a royal residence until the monarchy fell in 1910. The surrounding park, planted with trees from around the world, is part of the Sintra cultural landscape listed by UNESCO in 1995.',
    ],
    lookFor: ['The Triton arch over the entrance', 'The rooms left as they were when the royal family last stayed'],
    tip: 'Book a timed ticket and arrive at opening; the bus up from town fills fast.',
    visitMinutes: 120,
  },
  'Moorish Castle': {
    blurb: 'Battlements that snake along the ridge above Sintra.',
    story: [
      'The walls were built during the Moorish period to guard the territory around Sintra, and passed to Portugal’s first king, Afonso Henriques, after he took Lisbon in 1147. Long abandoned, they were restored in the 19th century by Ferdinand II, who was building Pena Palace on the next peak.',
    ],
    tip: 'Walk the walls for views of Pena Palace and, on clear days, the Atlantic.',
    visitMinutes: 75,
  },
  'Sintra National Palace': {
    blurb: 'The best-preserved medieval royal palace in Portugal, crowned by two giant chimneys.',
    story: [
      'Kings lived here on and off from the 15th century to the 19th. The two white conical chimneys belong to the kitchen and have become the symbol of the town.',
      'Inside, the Magpie Room ceiling is covered in painted magpies. The story goes that King João I was caught kissing a lady-in-waiting and had the birds painted to mock the court’s gossip.',
    ],
    lookFor: ['The Magpie Room', 'The Coats of Arms Room, with its domed ceiling of noble crests'],
    visitMinutes: 60,
  },
  'Quinta da Regaleira': {
    blurb: 'A mysterious 20th-century estate with towers, grottoes and an initiation well.',
    story: [
      'A wealthy collector, António Augusto Carvalho Monteiro, had the estate built in the early 1900s by the Italian architect Luigi Manini, filled with symbols drawn from alchemy, the Knights Templar and Freemasonry.',
    ],
    lookFor: ['The Initiation Well, a spiral staircase that descends into tunnels and grottoes'],
    tip: 'Walk down the well, then follow the tunnels out to the lake.',
    visitMinutes: 90,
  },

  'Calouste Gulbenkian Museum': {
    blurb: 'An oil magnate’s superb private collection, from ancient Egypt to Lalique jewellery.',
    story: [
      'Calouste Gulbenkian, an Armenian businessman who made his fortune in oil, spent his last years in Lisbon and left his collection to a foundation in the city when he died in 1955. The museum opened in 1969.',
      'The collection is small enough to see in an hour or two but covers thousands of years, from Egyptian sculpture and Islamic ceramics to French paintings and Art Nouveau jewellery by René Lalique.',
    ],
    lookFor: ['The Lalique room at the end of the visit', 'The modernist gardens around the building'],
    visitMinutes: 90,
  },
  'Parque Eduardo VII': {
    blurb: 'A long formal park climbing the hill above the city, with a view down to the river.',
    story: [
      'The park is named after King Edward VII of Britain, who visited Lisbon in 1903 to reaffirm the old alliance between the two countries. From the top you look straight down the Avenida da Liberdade to the river.',
    ],
    lookFor: ['The Estufa Fria, a shaded garden of ferns and ponds on the west side'],
    visitMinutes: 30,
  },
  'Avenida da Liberdade': {
    blurb: 'Lisbon’s grand tree-lined boulevard, laid out in the 1880s on the Paris model.',
    story: [
      'The avenue replaced an older public garden and was built in the 1880s as a broad Parisian-style boulevard, with patterned stone pavements, gardens and kiosks between its lanes.',
    ],
    lookFor: ['The black-and-white Portuguese pavement patterns underfoot'],
    visitMinutes: 30,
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
  'Sé do Porto': {
    blurb: 'Porto’s fortress-like cathedral on the hilltop where the city began.',
    story: [
      'Begun in the 12th century in the Romanesque style, the cathedral was reworked over the centuries; the baroque architect Nicolau Nasoni added the side loggia. King João I married Philippa of Lancaster here in 1387, sealing Portugal’s alliance with England.',
    ],
    lookFor: ['The Gothic cloister lined with blue-and-white tile panels', 'The view over the old town rooftops from the terrace'],
    visitMinutes: 40,
  },
  'Igreja de São Francisco': {
    blurb: 'A plain Gothic church hiding one of the most lavish gilded interiors in Portugal.',
    story: [
      'The Franciscan church dates from the 14th century. In the 17th and 18th centuries its walls and ceilings were covered in carved wood gilded with gold leaf from Brazil, so thickly that the church no longer holds services and is visited as a museum.',
    ],
    lookFor: ['The Tree of Jesse altarpiece, tracing Christ’s ancestry in gilded wood', 'The catacombs under the floor'],
    visitMinutes: 40,
  },
  'Avenida dos Aliados': {
    blurb: 'Porto’s grand central avenue, closed by the City Hall tower.',
    story: [
      'Laid out in the early 20th century and named for the Allies of the First World War, the avenue is lined with granite and marble buildings. City Hall, with its tall clock tower, stands at the top.',
    ],
    visitMinutes: 15,
  },
  'Capela das Almas': {
    blurb: 'A small chapel wrapped from top to bottom in blue-and-white tiles.',
    story: [
      'The chapel dates from the 18th century; the tiles that cover its outside walls were added in 1929 and show scenes from the lives of Saint Francis of Assisi and Saint Catherine.',
    ],
    tip: 'The best photo is from across Rua de Santa Catarina.',
    visitMinutes: 10,
  },
  'Majestic Café': {
    blurb: 'A Belle Époque café from 1921 with mirrors, carved wood and leather seats.',
    story: [
      'The café opened in 1921 on Rua de Santa Catarina and became a meeting place for Porto’s writers and artists. After a period of decline it was restored in the 1990s to its original look.',
    ],
    tip: 'Pricey for a coffee, but worth it once. Expect a short queue.',
    visitMinutes: 30,
  },
  'Cais de Gaia': {
    blurb: 'The riverfront lined with the port wine lodges.',
    story: [
      'Port wine was aged and shipped from Vila Nova de Gaia rather than Porto itself. From the 17th and 18th centuries, British merchants set up many of the lodges here, and their names still hang on the roofs.',
    ],
    tip: 'Most lodges offer tours and tastings; booking an afternoon slot ahead is wise.',
    visitMinutes: 60,
  },
  'Jardim do Morro': {
    blurb: 'A sloping garden at the Gaia end of the bridge, popular at sunset.',
    story: [
      'The garden looks straight across the river at the Ribeira and the old town. At sunset it fills with people watching the light change on the city.',
    ],
    tip: 'The Gaia cable car leaves from just below and runs down to the river.',
    visitMinutes: 20,
  },
  'Serra do Pilar Monastery': {
    blurb: 'A round monastery church above the river with the best view of Porto.',
    story: [
      'The monastery was built in the 16th and 17th centuries and is unusual for its circular church and cloister. In 1809 the Duke of Wellington used it as a lookout before crossing the Douro to drive Napoleon’s army out of Porto.',
    ],
    visitMinutes: 20,
  },

  /* ---------- Tokyo ---------- */
  'Tokyo Metropolitan Government Building': {
    blurb: 'City hall towers with free observation decks 202 metres up.',
    story: [
      'Designed by Kenzo Tange and completed in 1991, the twin towers house Tokyo’s government. The observatories on the 45th floor are free and look out over the whole city.',
    ],
    lookFor: ['Mount Fuji to the west on a clear day, usually in the morning or in winter'],
    visitMinutes: 40,
  },
  'Omoide Yokocho': {
    blurb: 'Narrow lanes of tiny yakitori stalls beside Shinjuku Station.',
    story: [
      'The alleys grew out of a black market after the Second World War. Today they are packed with counters seating a handful of people each, grilling skewers over charcoal.',
    ],
    tip: 'Many places seat under ten people; look for an empty stool and squeeze in.',
    visitMinutes: 60,
  },
  'Golden Gai': {
    blurb: 'Around 200 tiny bars crammed into six narrow alleys.',
    story: [
      'The low wooden buildings date from the decades after the war and survived the redevelopment that rebuilt the rest of Shinjuku. Each bar has its own theme and regulars; many fit only a few customers.',
    ],
    tip: 'Some bars charge a cover or welcome regulars only. Look for signs saying visitors are welcome.',
    visitMinutes: 60,
  },
  'Tsukiji Outer Market': {
    blurb: 'Hundreds of food stalls and kitchen shops around Tokyo’s old fish market.',
    story: [
      'The famous wholesale fish market moved to Toyosu in 2018, but the outer market stayed: a few blocks of stalls selling seafood, tamagoyaki, knives and kitchenware to cooks and visitors.',
    ],
    tip: 'Go early in the morning; many stalls close by early afternoon.',
    visitMinutes: 75,
  },
  'Hama-rikyu Gardens': {
    blurb: 'A shogun’s seaside garden with a pond fed by the tides of Tokyo Bay.',
    story: [
      'This was once a garden and duck-hunting ground of the Tokugawa shoguns. Its pond still rises and falls with seawater from the bay, with skyscrapers rising behind the pines.',
    ],
    lookFor: ['The teahouse on the island in the pond, serving matcha and sweets'],
    visitMinutes: 60,
  },
  Ginza: {
    blurb: 'Tokyo’s most elegant shopping district, named after a silver mint.',
    story: [
      'The name means “silver mint”, after the mint the shogunate set up here in the early 17th century. Ginza became the city’s showcase for Western-style buildings and department stores.',
    ],
    lookFor: ['The Wako clock tower on the main crossing'],
    tip: 'On weekend afternoons the main street, Chuo-dori, is closed to cars.',
    visitMinutes: 60,
  },
  'Imperial Palace East Gardens': {
    blurb: 'Gardens on the grounds of Edo Castle, the shoguns’ seat for over 250 years.',
    story: [
      'The Imperial Palace stands on the site of Edo Castle, home of the Tokugawa shoguns. The East Gardens cover the castle’s innermost circles; the moats, walls and huge stone base of the vanished main keep remain.',
    ],
    lookFor: ['The stone foundation of the main keep, which you can climb'],
    tip: 'Free entry; usually closed on Mondays and Fridays.',
    visitMinutes: 60,
  },
  'Nijubashi Bridge': {
    blurb: 'The bridges at the palace’s main gate, Tokyo’s classic postcard view.',
    story: [
      'From the plaza in front of the palace you see the stone bridge in front and the iron bridge behind it, leading to the main gate, with the white Fushimi turret of the old castle above the moat.',
    ],
    visitMinutes: 15,
  },
  'Tokyo Station': {
    blurb: 'A red-brick station from 1914, restored to its original domes.',
    story: [
      'The Marunouchi building, designed by Tatsuno Kingo, opened in 1914. Wartime bombing destroyed its domes; a restoration completed in 2012 brought them back.',
    ],
    lookFor: ['The ceilings of the two domed halls, decorated with eagles and zodiac animals'],
    visitMinutes: 20,
  },
  'Senso-ji': {
    blurb: 'Tokyo’s oldest temple, founded around a statue pulled from the river.',
    story: [
      'Legend says two fishermen brothers found a small statue of Kannon, the goddess of mercy, in the Sumida River in the year 628, and the temple was built to house it. Much of it was destroyed in 1945 and rebuilt after the war.',
    ],
    lookFor: ['The giant red lantern of the Kaminarimon (Thunder Gate)', 'The incense burner in front of the main hall, where people wave smoke over themselves for good health'],
    tip: 'Early morning or after dark is far quieter, and the buildings are lit at night.',
    visitMinutes: 45,
  },
  'Nakamise-dori': {
    blurb: 'The shopping street leading up to Senso-ji, lined with snack and souvenir stalls.',
    story: [
      'Shops have lined the approach to the temple since the Edo period. The street runs from the Thunder Gate to the inner Hozomon gate.',
    ],
    tip: 'Try ningyo-yaki, small sponge cakes filled with red bean paste.',
    visitMinutes: 30,
  },
  'Ueno Park': {
    blurb: 'One of Japan’s first public parks, home to museums, a zoo and temples.',
    story: [
      'The park opened in 1873 on land that had belonged to the great Kan’ei-ji temple, much of which burned in the Battle of Ueno in 1868. It is now Tokyo’s busiest cherry-blossom spot.',
    ],
    lookFor: ['The statue of Saigo Takamori walking his dog, near the south entrance'],
    visitMinutes: 45,
  },
  'Tokyo National Museum': {
    blurb: 'Japan’s oldest and largest museum, full of samurai armour, scrolls and ceramics.',
    story: [
      'Founded in 1872, the museum holds the country’s largest collection of Japanese art and antiquities. The main building covers Japanese art in chronological order.',
    ],
    tip: 'Pick one building; the whole museum takes more than a day.',
    visitMinutes: 120,
  },
  'Meiji Jingu': {
    blurb: 'A forest shrine to Emperor Meiji in the middle of the city.',
    story: [
      'The shrine was completed in 1920 to honour Emperor Meiji and Empress Shoken. Its forest was planted with around 100,000 trees donated from across Japan, and has grown into a quiet woodland.',
    ],
    lookFor: ['The giant wooden torii gates', 'The wall of sake barrels offered to the shrine'],
    visitMinutes: 45,
  },
  'Takeshita Street': {
    blurb: 'Harajuku’s narrow lane of youth fashion, crêpes and candy-coloured shops.',
    story: ['For decades this short street has been the centre of Tokyo’s teenage street fashion.'],
    tip: 'Very crowded on weekends; weekday mornings are easier.',
    visitMinutes: 30,
  },
  'Shibuya Crossing': {
    blurb: 'The famous scramble crossing, where every light sends hundreds of people across.',
    story: [
      'When the lights turn red for cars, people cross in every direction at once. Next to the station stands the statue of Hachiko, the dog who waited here for his owner every day for about ten years after the owner’s death in 1925.',
    ],
    lookFor: ['The Hachiko statue by the station exit'],
    tip: 'Watch from above at Shibuya Sky or a café overlooking the crossing.',
    visitMinutes: 20,
  },
  'Tokyo Skytree': {
    blurb: 'The tallest tower in the world at 634 metres.',
    story: ['Opened in 2012 as a broadcasting tower, it has two observation decks at 350 and 450 metres.'],
    tip: 'Go on a clear day, ideally near sunset.',
    visitMinutes: 75,
  },

  /* ---------- Kamakura ---------- */
  'Tsurugaoka Hachimangu': {
    blurb: 'Kamakura’s great shrine, the spiritual heart of Japan’s first shogunate.',
    story: [
      'The shrine was moved to this site in 1180 by Minamoto no Yoritomo, who went on to found the Kamakura shogunate, the first warrior government of Japan. The town grew up around the long avenue leading to it.',
    ],
    lookFor: ['The raised walkway lined with cherry trees down the middle of the approach'],
    visitMinutes: 45,
  },
  'Komachi-dori': {
    blurb: 'A busy street of snack shops and crafts from the station toward the shrine.',
    story: ['The lane runs parallel to the shrine approach and is the place to try local snacks like whitebait crackers and sweet potato treats.'],
    visitMinutes: 30,
  },
  'Hase-dera': {
    blurb: 'A hillside temple with a tall wooden Kannon and a view over the sea.',
    story: [
      'The temple houses a gilded wooden statue of the eleven-headed Kannon, about nine metres tall. Its gardens and terraces look out over Kamakura and the bay.',
    ],
    lookFor: ['The rows of small jizo statues', 'The view of the sea from the observation terrace'],
    visitMinutes: 45,
  },
  'Kotoku-in Great Buddha': {
    blurb: 'A 13th-century bronze Buddha, over 11 metres tall, sitting in the open air.',
    story: [
      'The bronze Amida Buddha was cast in the mid-13th century. It once sat inside a great hall, but the hall was destroyed in the 15th century, reputedly by a tsunami, and the Buddha has sat outdoors ever since.',
    ],
    tip: 'For a small fee you can step inside the statue.',
    visitMinutes: 30,
  },

  /* ---------- Fuji Five Lakes ---------- */
  'Chureito Pagoda': {
    blurb: 'A five-storey pagoda framing Mount Fuji, the classic Japan view.',
    story: [
      'The pagoda stands on the hillside above the Arakura Sengen Shrine and was built in 1963 as a memorial to the war dead. The view of Fuji behind it is one of the most photographed in the country.',
    ],
    tip: 'Go early morning, when Fuji is most often clear. Expect about 400 steps up.',
    visitMinutes: 60,
  },
  'Kachi Kachi Ropeway': {
    blurb: 'A short cable car up Mount Tenjo for views of Fuji and Lake Kawaguchi.',
    story: [
      'The ropeway is named after the folk tale “Kachi-kachi Yama”, about a rabbit taking revenge on a mischievous tanuki, which is set on this mountain. Statues of the two characters wait at the top.',
    ],
    visitMinutes: 45,
  },
  'Oishi Park': {
    blurb: 'Flower fields on the north shore with Fuji across the lake.',
    story: ['The park is planted with seasonal flowers: lavender in early summer and fiery red kochia bushes in autumn, all with Fuji rising behind the lake.'],
    visitMinutes: 40,
  },
  'Lake Kawaguchi shore walk': {
    blurb: 'An easy walk along the lake with Fuji’s reflection on calm days.',
    story: ['Lake Kawaguchi is the most visited of the Fuji Five Lakes, formed when lava flows from Fuji dammed the valleys around its base.'],
    visitMinutes: 60,
  },
  'Saiko Iyashi no Sato Nenba': {
    blurb: 'A village of thatched farmhouses rebuilt as craft workshops.',
    story: [
      'A typhoon and landslide in 1966 destroyed the original village here. It was rebuilt with traditional thatched houses that now host craft workshops, small museums and tea houses, with Fuji behind.',
    ],
    visitMinutes: 60,
  },
  'Fugaku Wind Cave': {
    blurb: 'A lava tube in the Aokigahara forest that stays cool all year.',
    story: [
      'The cave was formed by lava from Fuji’s great eruption of 864, which also created the dense Aokigahara forest. It stays near freezing year-round and was once used to store silkworm cocoons and seeds.',
    ],
    tip: 'Bring a layer; it’s cold inside even in summer.',
    visitMinutes: 30,
  },
  'Narusawa Ice Cave': {
    blurb: 'A lava cave where ice columns survive all summer.',
    story: ['Like the nearby Wind Cave, it formed when lava from Fuji cooled on the outside while still flowing inside. Ice fills its lower chamber year-round.'],
    tip: 'The passages are low; expect to crouch.',
    visitMinutes: 30,
  },
};

const GUIDES: Record<string, SightGuide> = { ...BASE_GUIDES, ...NZ_GUIDES, ...VN_GUIDES };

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
  'convento do carmo': 'Carmo Convent',
  'porto cathedral': 'Sé do Porto',
  'sensoji': 'Senso-ji',
  'meiji shrine': 'Meiji Jingu',
  'great buddha of kamakura': 'Kotoku-in Great Buddha',
};

export function guideFor(sight: Pick<Sight, 'name' | 'guide'>): SightGuide | undefined {
  if (sight.guide) return sight.guide;
  const key = nameKey(sight.name);
  return BY_KEY.get(key) ?? (ALIASES[key] ? GUIDES[ALIASES[key]] : undefined);
}
