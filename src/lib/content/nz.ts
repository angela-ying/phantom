/** New Zealand: area ideas and walking-tour guides, bundled so suggestions need no network calls. */

import type { AreaIdea, AreaSight } from '@/lib/areas';
import type { SightGuide } from '@/lib/types';

const s = (name: string, lat: number, lng: number): AreaSight => ({ name, lat, lng });

export const NZ_AREAS: AreaIdea[] = [
  /* Auckland */
  {
    id: 'akl-waterfront', city: 'Auckland', name: 'Waterfront & Sky Tower', hours: 3, parts: ['afternoon', 'morning'],
    blurb: 'Up the Sky Tower, then along the harbour from Britomart to Wynyard Quarter.',
    sights: [s('Sky Tower', -36.8485, 174.7621), s('Britomart', -36.8442, 174.7682), s('Viaduct Harbour', -36.8433, 174.759), s('Wynyard Quarter', -36.8402, 174.7568)],
  },
  {
    id: 'akl-domain', city: 'Auckland', name: 'Auckland Museum & Parnell', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'The best Māori and Pacific collection anywhere, the Domain glasshouses and Parnell’s villas.',
    sights: [s('Auckland War Memorial Museum', -36.8604, 174.7778), s('Auckland Domain Wintergardens', -36.8615, 174.774), s('Parnell', -36.856, 174.779)],
  },
  {
    id: 'akl-volcanoes', city: 'Auckland', name: 'Mount Eden & One Tree Hill', hours: 3, parts: ['afternoon', 'morning'],
    blurb: 'Two of Auckland’s volcanic cones, with views over the whole isthmus.',
    sights: [s('Maungawhau / Mount Eden', -36.8767, 174.764), s('Cornwall Park', -36.896, 174.784), s('Maungakiekie / One Tree Hill', -36.9003, 174.783)],
  },
  {
    id: 'akl-waiheke', city: 'Auckland', name: 'Waiheke Island day trip', hours: 8, parts: ['morning'], fullDay: true, skipIfBooked: ['waiheke'],
    blurb: 'A 40-minute ferry to beaches, vineyards and a relaxed island village.',
    sights: [s('Matiatia Wharf', -36.7795, 174.9905), s('Oneroa', -36.786, 175.009), s('Onetangi Beach', -36.787, 175.071)],
  },
  {
    id: 'akl-waitomo', city: 'Auckland', name: 'Waitomo Glowworm Caves day trip', hours: 9, parts: ['morning'], fullDay: true, skipIfBooked: ['waitomo'],
    blurb: 'A boat ride under a ceiling of glowworms, two and a half hours south of the city.',
    sights: [s('Waitomo Glowworm Caves', -38.261, 175.104), s('Ruakuri Cave', -38.269, 175.083)],
  },

  /* Rotorua */
  {
    id: 'rot-tepuia', city: 'Rotorua', name: 'Te Puia & Whakarewarewa', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'Geysers, boiling mud and a Māori village where people still cook in the hot pools.',
    sights: [s('Te Puia', -38.163, 176.25), s('Whakarewarewa Living Māori Village', -38.162, 176.256)],
  },
  {
    id: 'rot-lakefront', city: 'Rotorua', name: 'Lakefront & Government Gardens', hours: 2, parts: ['afternoon', 'morning'],
    blurb: 'The Tudor-style bath house, free steaming mud pools and a lakeside Māori village.',
    sights: [s('Kuirau Park', -38.1335, 176.2425), s('Ōhinemutu', -38.13, 176.248), s('Government Gardens', -38.1395, 176.258)],
  },
  {
    id: 'rot-redwoods', city: 'Rotorua', name: 'The Redwoods', hours: 2, parts: ['morning', 'afternoon', 'evening'],
    blurb: 'A forest of giant Californian redwoods with a lantern-lit walkway in the treetops.',
    sights: [s('The Redwoods', -38.158, 176.274), s('Redwoods Treewalk', -38.1586, 176.2745)],
  },
  {
    id: 'rot-evening', city: 'Rotorua', name: 'Hot pools & Eat Streat', hours: 3, parts: ['evening'],
    blurb: 'A soak in lakeside mineral pools, then dinner on the town’s restaurant street.',
    sights: [s('Polynesian Spa', -38.137, 176.259), s('Eat Streat', -38.137, 176.253)],
  },
  {
    id: 'rot-hobbiton', city: 'Rotorua', name: 'Hobbiton day trip', hours: 6, parts: ['morning'], fullDay: true, skipIfBooked: ['hobbiton'],
    blurb: 'The Shire from the Lord of the Rings films, on a working farm an hour away.',
    sights: [s('Hobbiton Movie Set', -37.8721, 175.6828), s('The Green Dragon Inn', -37.8718, 175.6833)],
  },
  {
    id: 'rot-taupo', city: 'Rotorua', name: 'Wai-O-Tapu & Taupō day trip', hours: 8, parts: ['morning'], fullDay: true, skipIfBooked: ['wai-o-tapu', 'waiotapu'],
    blurb: 'Technicolour thermal pools, then the roaring Huka Falls and New Zealand’s biggest lake.',
    sights: [s('Wai-O-Tapu', -38.356, 176.37), s('Huka Falls', -38.649, 176.089), s('Lake Taupō', -38.6857, 176.0702)],
  },

  /* Taupō */
  {
    id: 'tpo-falls', city: 'Taupō', name: 'Huka Falls & the lakefront', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'The Waikato River forced through a narrow gorge, and the lake that fills a volcano.',
    sights: [s('Huka Falls', -38.649, 176.089), s('Lake Taupō', -38.6857, 176.0702)],
  },

  /* Wellington */
  {
    id: 'wlg-tepapa', city: 'Wellington', name: 'Te Papa & the waterfront', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'The national museum, then the harbour walk round to Oriental Bay.',
    sights: [s('Te Papa', -41.2905, 174.782), s('Oriental Bay', -41.292, 174.791)],
  },
  {
    id: 'wlg-cablecar', city: 'Wellington', name: 'Cable car, Botanic Garden & Parliament', hours: 3, parts: ['afternoon', 'morning'],
    blurb: 'Ride up to the gardens, walk down through the roses, finish at the Beehive.',
    sights: [s('Wellington Cable Car', -41.2852, 174.7761), s('Wellington Botanic Garden', -41.282, 174.768), s('The Beehive', -41.2785, 174.7762)],
  },
  {
    id: 'wlg-evening', city: 'Wellington', name: 'Mount Victoria & Cuba Street', hours: 3, parts: ['evening'],
    blurb: 'Sunset over the harbour from the lookout, then dinner on the city’s liveliest street.',
    sights: [s('Mount Victoria Lookout', -41.2963, 174.7943), s('Cuba Street', -41.295, 174.7745)],
  },

  /* Christchurch */
  {
    id: 'chc-centre', city: 'Christchurch', name: 'The rebuilt city centre', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'How the city came back after the 2011 earthquake, from the cathedral to the river.',
    sights: [s('ChristChurch Cathedral', -43.531, 172.637), s('Cardboard Cathedral', -43.5335, 172.643), s('New Regent Street', -43.529, 172.639), s('Riverside Market', -43.532, 172.634)],
  },
  {
    id: 'chc-gardens', city: 'Christchurch', name: 'Botanic Gardens & the Avon', hours: 2, parts: ['afternoon', 'morning'],
    blurb: 'A punt down the river past one of the finest gardens in the country.',
    sights: [s('Christchurch Botanic Gardens', -43.5305, 172.621), s('Antigua Boat Sheds', -43.535, 172.624)],
  },
  {
    id: 'chc-akaroa', city: 'Christchurch', name: 'Akaroa day trip', hours: 8, parts: ['morning'], fullDay: true, skipIfBooked: ['akaroa'],
    blurb: 'A French-flavoured harbour village in an old volcano, with dolphins in the bay.',
    sights: [s('Akaroa', -43.8037, 172.968), s('Akaroa Harbour', -43.83, 172.95)],
  },

  /* Queenstown */
  {
    id: 'zqn-town', city: 'Queenstown', name: 'Skyline & the lakefront', hours: 3, parts: ['afternoon', 'morning'],
    blurb: 'Up the gondola for the view, then the gardens and the old steamship on the lake.',
    sights: [s('Skyline Queenstown', -45.031, 168.657), s('Queenstown Gardens', -45.037, 168.662), s('TSS Earnslaw', -45.033, 168.659)],
  },
  {
    id: 'zqn-arrowtown', city: 'Queenstown', name: 'Arrowtown', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'A gold-rush town 20 minutes away, with the restored huts of its Chinese miners.',
    sights: [s('Arrowtown', -44.941, 168.832), s('Arrowtown Chinese Settlement', -44.94, 168.829), s('Lakes District Museum', -44.9415, 168.833)],
  },
  {
    id: 'zqn-evening', city: 'Queenstown', name: 'Sunset on Queenstown Bay', hours: 2, parts: ['evening'],
    blurb: 'The bay beach at golden hour, then the town’s famous burger.',
    sights: [s('Queenstown Bay', -45.033, 168.661), s('Fergburger', -45.0322, 168.6585)],
  },
  {
    id: 'zqn-milford', city: 'Queenstown', name: 'Milford Sound day trip', hours: 12, parts: ['morning'], fullDay: true, skipIfBooked: ['milford'],
    blurb: 'A long, spectacular drive through Fiordland to the most famous fiord in the country.',
    sights: [s('Mirror Lakes', -45.038, 168.045), s('Homer Tunnel', -44.767, 168.079), s('Milford Sound', -44.6414, 167.8974)],
  },

  /* Wānaka */
  {
    id: 'wka-lake', city: 'Wanaka', name: 'Lake Wānaka & the famous tree', hours: 3, parts: ['morning', 'afternoon', 'evening'],
    blurb: 'The lakefront, the willow that grows in the water, and a house of optical illusions.',
    sights: [s('That Wanaka Tree', -44.699, 169.118), s('Wānaka lakefront', -44.697, 169.137), s('Puzzling World', -44.699, 169.16)],
  },

  /* Takapō / Lake Tekapo */
  {
    id: 'tek-stars', city: 'Lake Tekapo', name: 'Church of the Good Shepherd & the stars', hours: 3, parts: ['evening', 'afternoon'],
    blurb: 'A stone chapel on a turquoise lake, and some of the darkest skies on Earth.',
    sights: [s('Church of the Good Shepherd', -44.005, 170.485), s('Mount John Observatory', -43.986, 170.465)],
  },
  {
    id: 'tek-aoraki', city: 'Lake Tekapo', name: 'Aoraki / Mount Cook day trip', hours: 8, parts: ['morning'], fullDay: true,
    blurb: 'A flat walk to a glacier lake beneath New Zealand’s highest mountain.',
    sights: [s('Hooker Valley Track', -43.718, 170.093), s('Tasman Glacier viewpoint', -43.69, 170.165)],
  },
];

export const NZ_GUIDES: Record<string, SightGuide> = {
  'Sky Tower': {
    blurb: 'Auckland’s 328-metre needle, with a glass floor and a view of the whole region.',
    story: ['Opened in 1997, the tower was for years the tallest freestanding structure in the Southern Hemisphere. From the main deck you can see the harbour, the islands of the Hauraki Gulf and the volcanic cones that dot the city.'],
    lookFor: ['The glass floor panels on the main observation level', 'People leaping off the SkyJump, a cable-controlled base jump'],
    tip: 'Go just before sunset to see the city by day and by night.',
    visitMinutes: 60,
  },
  Britomart: {
    blurb: 'A few blocks of restored Victorian and Edwardian warehouses around the old Chief Post Office.',
    story: ['Britomart grew up on land reclaimed from the harbour in the 19th century. Its brick warehouses were restored from the 2000s into shops, bars and restaurants, and the 1912 Chief Post Office became the entrance to the city’s main train station.'],
    visitMinutes: 30,
  },
  'Viaduct Harbour': {
    blurb: 'The marina rebuilt for Auckland’s first America’s Cup defence.',
    story: ['The old commercial basin was transformed in the late 1990s to host the America’s Cup in 2000, which New Zealand had won in 1995. Superyachts, bars and the New Zealand Maritime Museum now line the water.'],
    lookFor: ['The New Zealand Maritime Museum on the eastern side'],
    visitMinutes: 30,
  },
  'Wynyard Quarter': {
    blurb: 'A former industrial wharf turned into Auckland’s waterfront playground.',
    story: ['Fuel tanks and fishing sheds once filled this wharf. Since 2011 it has opened up to the public, with old silos kept as landmarks, a lifting bridge and restaurants by the fish market.'],
    lookFor: ['Silo Park, where old cement silos host outdoor films in summer'],
    visitMinutes: 40,
  },
  'Auckland War Memorial Museum': {
    blurb: 'A neoclassical war memorial on a hilltop, holding the world’s finest Māori and Pacific collections.',
    story: [
      'The museum opened in its current building in 1929 as a memorial to Aucklanders who died in the First World War. Its halls of remembrance list the names of the fallen.',
      'Downstairs, the Māori court holds Hotunui, a fully carved meeting house from the 1870s, and Te Toki a Tapiri, a war canoe carved from a single tōtara tree.',
    ],
    lookFor: ['Hotunui, the carved meeting house', 'The daily Māori cultural performance'],
    visitMinutes: 120,
  },
  'Auckland Domain Wintergardens': {
    blurb: 'Two early 20th-century glasshouses, one tropical and one temperate, around a courtyard pool.',
    story: ['The Domain is Auckland’s oldest park, built around an old volcanic crater. The Wintergardens’ Victorian-style glasshouses face each other across a sunken courtyard and fernery.'],
    visitMinutes: 30,
  },
  Parnell: {
    blurb: 'One of Auckland’s oldest suburbs, full of wooden villas, cafés and boutiques.',
    story: ['Parnell was settled from the 1840s. Its main street keeps many colonial-era buildings, and nearby are the Holy Trinity Cathedral and the Parnell Rose Gardens.'],
    tip: 'The rose gardens are at their best from November to March.',
    visitMinutes: 45,
  },
  'Maungawhau / Mount Eden': {
    blurb: 'Auckland’s highest volcanic cone, with a deep grassy crater and 360° views.',
    story: ['Maungawhau is one of about 50 volcanoes in the Auckland volcanic field. Its slopes still show the terraces of a Māori pā (fortified village). The crater is sacred, so walk around its rim, not into it.'],
    tip: 'Cars are no longer allowed to the top; walk up from the base in about 20 minutes.',
    visitMinutes: 45,
  },
  'Cornwall Park': {
    blurb: 'A farm park in the middle of the city, with sheep grazing under the trees.',
    story: ['Sir John Logan Campbell, often called the father of Auckland, gave the park to the people of New Zealand in 1901. It is still a working farm.'],
    visitMinutes: 30,
  },
  'Maungakiekie / One Tree Hill': {
    blurb: 'The largest pā site in New Zealand, crowned by an obelisk.',
    story: ['Before Europeans arrived, thousands of people lived on the terraced slopes of this cone. The lone pine that gave it its English name was attacked by protesters and removed in 2000; native trees were planted at the summit in 2016.'],
    lookFor: ['The grave of Sir John Logan Campbell beside the obelisk'],
    visitMinutes: 45,
  },
  'Matiatia Wharf': {
    blurb: 'Where the ferry from downtown Auckland lands on Waiheke.',
    story: ['Waiheke is the second-largest island in the Hauraki Gulf. From the wharf, buses and taxis run to the village of Oneroa and the vineyards.'],
    tip: 'An island bus pass is the easiest way to get around.',
    visitMinutes: 10,
  },
  Oneroa: {
    blurb: 'Waiheke’s main village, on a ridge above a sheltered beach.',
    story: ['Oneroa has cafés, galleries and a beach a short walk below the main street. Many of the island’s wineries are a few minutes away by bus.'],
    visitMinutes: 60,
  },
  'Onetangi Beach': {
    blurb: 'A long sandy beach on the island’s north side.',
    story: ['Onetangi is the island’s longest beach, with beachfront restaurants and calm water in summer.'],
    visitMinutes: 60,
  },
  'Waitomo Glowworm Caves': {
    blurb: 'Limestone caves where thousands of glowworms light the ceiling like stars.',
    story: [
      'The caves were first explored in 1887 by the Māori chief Tane Tinorau and the English surveyor Fred Mace, who floated in on a raft. Descendants of Tinorau still work here.',
      'The glowworms are the larvae of a native fungus gnat. They hang sticky threads to catch insects drawn to their light.',
    ],
    tip: 'Photos aren’t allowed in the glowworm grotto. Tours are timed; book ahead.',
    visitMinutes: 60,
  },
  'Ruakuri Cave': {
    blurb: 'A cave entered by a spiral ramp, with glowworms and limestone formations.',
    story: ['Ruakuri means “den of dogs”, after wild dogs that once lived at the entrance. A walkway winds through its chambers, which you can visit on a longer guided tour.'],
    visitMinutes: 120,
  },
  'Te Puia': {
    blurb: 'A geothermal valley with the Southern Hemisphere’s biggest active geyser.',
    story: [
      'Pōhutu geyser erupts once or twice an hour, sometimes up to 30 metres high. Around it are boiling mud pools and silica terraces.',
      'Te Puia is also home to the national schools of Māori carving and weaving, where you can watch students at work.',
    ],
    lookFor: ['Pōhutu erupting', 'The carving school', 'The kiwi house'],
    visitMinutes: 120,
  },
  'Whakarewarewa Living Māori Village': {
    blurb: 'A village where the Tūhourangi Ngāti Wāhiao people live and cook with geothermal heat.',
    story: ['Families have lived among these hot springs for generations. Residents guide visitors through the village and show how food is cooked in steam boxes and boiling pools.'],
    tip: 'Try corn cooked in the hot pool.',
    visitMinutes: 75,
  },
  'Kuirau Park': {
    blurb: 'A free public park with steaming lakes and bubbling mud pools.',
    story: ['Thermal activity here is so lively that a hydrothermal eruption in 2001 threw mud and rocks across the park. Paths wind between fenced pools, and there are free hot foot baths.'],
    visitMinutes: 30,
  },
  'Ōhinemutu': {
    blurb: 'A lakeside Māori village with steam rising between the houses.',
    story: ['Ōhinemutu is the home of Ngāti Whakaue. St Faith’s Church, built in 1914, has a window where a figure of Christ in a Māori cloak seems to walk on the lake outside.'],
    lookFor: ['The etched window in St Faith’s Church', 'The carved meeting house Tama-te-Kapua'],
    tip: 'This is a living village: be respectful and don’t enter the marae without an invitation.',
    visitMinutes: 30,
  },
  'Government Gardens': {
    blurb: 'Formal gardens around Rotorua’s Tudor-style bath house.',
    story: ['Ngāti Whakaue gifted the land in the 1880s. The Bath House, opened in 1908 as a spa, became the Rotorua Museum; it has been closed for earthquake strengthening since 2016 but is still the town’s most photographed building.'],
    visitMinutes: 30,
  },
  'The Redwoods': {
    blurb: 'Giant Californian redwoods planted as an experiment over a century ago.',
    story: ['The trees were planted from 1901 to test which timbers would grow well in New Zealand. The redwoods thrived and now tower over walking and biking trails.'],
    visitMinutes: 60,
  },
  'Redwoods Treewalk': {
    blurb: 'A walkway of suspension bridges strung between the redwoods.',
    story: ['The walkway runs about 20 metres above the forest floor. At night it is lit by lanterns designed by the New Zealand designer David Trubridge.'],
    tip: 'Go after dark for the lanterns.',
    visitMinutes: 45,
  },
  'Polynesian Spa': {
    blurb: 'Mineral hot pools on the edge of Lake Rotorua.',
    story: ['People have bathed in the springs here since the 1870s, when a priest said the water eased his arthritis. Today there are acidic and alkaline pools looking over the lake.'],
    visitMinutes: 90,
  },
  'Eat Streat': {
    blurb: 'A covered street of restaurants at the lake end of Tutanekai Street.',
    story: ['Rotorua’s main dining strip, with everything from Māori-inspired dishes to pizza.'],
    visitMinutes: 75,
  },
  'Hobbiton Movie Set': {
    blurb: 'The Shire, built on a sheep farm for the Lord of the Rings and The Hobbit.',
    story: ['Peter Jackson’s location scouts spotted the Alexander family farm in 1998. The set was rebuilt to last for The Hobbit films, with 44 hobbit holes, gardens and the Mill.'],
    tip: 'Visits are by guided tour only; book well ahead.',
    visitMinutes: 120,
  },
  'The Green Dragon Inn': {
    blurb: 'The Shire’s pub, where tours end with a drink.',
    story: ['Built as a full working inn for the films, it serves ales and ginger beer brewed for the set.'],
    visitMinutes: 20,
  },
  'Wai-O-Tapu': {
    blurb: 'The most colourful thermal area in New Zealand.',
    story: [
      'Wai-O-Tapu means “sacred waters”. The Champagne Pool, about 65 metres across and around 74°C, is rimmed in orange from mineral deposits, and the Devil’s Bath is a startling lime green.',
      'The Lady Knox Geyser is set off every morning at 10:15 with soap, a trick said to have been discovered by prisoners washing their clothes in it in the early 1900s.',
    ],
    tip: 'Arrive by 10 am to see Lady Knox, which is a short drive from the main entrance.',
    visitMinutes: 90,
  },
  'Huka Falls': {
    blurb: 'The Waikato River forced through a narrow gorge in a torrent of blue-white water.',
    story: ['The country’s longest river narrows here from about 100 metres to around 15, pushing more than 200,000 litres a second over the falls.'],
    tip: 'The footbridge over the gorge is the best view.',
    visitMinutes: 30,
  },
  'Lake Taupō': {
    blurb: 'New Zealand’s largest lake, filling the crater of a supervolcano.',
    story: ['The lake fills a caldera formed by enormous eruptions; the most recent big one, around 1,800 years ago, was among the most violent in the world in the last 5,000 years.'],
    lookFor: ['The Ngātoroirangi rock carvings at Mine Bay, reached by boat'],
    visitMinutes: 45,
  },
  'Te Papa': {
    blurb: 'New Zealand’s national museum, free and endlessly varied.',
    story: ['Te Papa Tongarewa opened on the waterfront in 1998. It covers the country’s nature, history and art, and includes a working marae.'],
    lookFor: ['The Gallipoli exhibition, with giant figures made by Weta Workshop', 'The colossal squid'],
    visitMinutes: 120,
  },
  'Oriental Bay': {
    blurb: 'Wellington’s city beach and promenade.',
    story: ['A short walk from the centre, the bay has a sandy beach, swimming platforms and pastel houses on the hill behind.'],
    visitMinutes: 30,
  },
  'Wellington Cable Car': {
    blurb: 'A red funicular running up from Lambton Quay since 1902.',
    story: ['The cable car climbs to the suburb of Kelburn in about five minutes. At the top are a lookout and a small museum of its history.'],
    visitMinutes: 30,
  },
  'Wellington Botanic Garden': {
    blurb: 'Hillside gardens with native forest and a formal rose garden.',
    story: ['Founded in 1868, the garden mixes protected native bush with exotic trees. Walk down from the cable car to the Lady Norwood Rose Garden.'],
    visitMinutes: 60,
  },
  'The Beehive': {
    blurb: 'The round executive wing of New Zealand’s Parliament.',
    story: ['Designed by the British architect Sir Basil Spence and built between 1969 and 1981, the Beehive houses the Prime Minister’s and ministers’ offices.'],
    tip: 'Free guided tours of Parliament leave from the visitor centre.',
    visitMinutes: 45,
  },
  'Mount Victoria Lookout': {
    blurb: 'A hilltop lookout over the city, harbour and airport.',
    story: ['The town belt forest on Mount Victoria was used for scenes in the first Lord of the Rings film, including the hobbits hiding from a Black Rider.'],
    visitMinutes: 40,
  },
  'Cuba Street': {
    blurb: 'Wellington’s bohemian street of cafés, bars and secondhand shops.',
    story: ['The pedestrian mall is famous for its Bucket Fountain, installed in 1969, which tips water unpredictably onto passers-by.'],
    visitMinutes: 60,
  },
  'ChristChurch Cathedral': {
    blurb: 'The Gothic Revival cathedral at the city’s heart, being rebuilt after the 2011 earthquake.',
    story: ['Designed by George Gilbert Scott and completed in 1904, the cathedral lost its spire in the February 2011 earthquake that killed 185 people. After years of debate it is being reinstated.'],
    visitMinutes: 20,
  },
  'Cardboard Cathedral': {
    blurb: 'A temporary cathedral built from cardboard tubes by Shigeru Ban.',
    story: ['The Japanese architect, known for disaster-relief buildings, designed this A-frame church, which opened in 2013. Its triangular stained-glass end wall uses images from the old cathedral’s rose window.'],
    visitMinutes: 20,
  },
  'New Regent Street': {
    blurb: 'A pastel row of Spanish Mission-style shops from the 1930s, with a heritage tram running through.',
    story: ['Built in 1932 as one of the country’s first pedestrian shopping streets, it was restored after the earthquakes.'],
    visitMinutes: 20,
  },
  'Riverside Market': {
    blurb: 'An indoor food market by the Avon River.',
    story: ['Opened in 2019 as part of the rebuild, it gathers produce stalls, bakeries and eateries under one roof.'],
    visitMinutes: 45,
  },
  'Christchurch Botanic Gardens': {
    blurb: 'One of the great gardens of New Zealand, wrapped in a bend of the Avon.',
    story: ['The gardens were founded in 1863 with the planting of an English oak to mark the marriage of Britain’s Prince of Wales. Their conservatories, rose garden and huge old trees sit beside Hagley Park.'],
    visitMinutes: 60,
  },
  'Antigua Boat Sheds': {
    blurb: 'Boat sheds from 1882 where punts set off down the Avon.',
    story: ['Punters in Edwardian dress pole flat-bottomed boats along the river past the Botanic Gardens, a nod to Christchurch’s English roots.'],
    visitMinutes: 45,
  },
  Akaroa: {
    blurb: 'A harbour village with French street names, settled in 1840.',
    story: ['French settlers arrived here in 1840, just after Britain claimed sovereignty. The village keeps French street names and colonial cottages inside the crater of an ancient volcano.'],
    visitMinutes: 90,
  },
  'Akaroa Harbour': {
    blurb: 'A sheltered harbour where you can see the rare Hector’s dolphin.',
    story: ['Hector’s dolphins, among the smallest in the world, are found only in New Zealand. Harbour cruises often spot them.'],
    visitMinutes: 120,
  },
  'Skyline Queenstown': {
    blurb: 'A gondola up Bob’s Peak for the classic view over Lake Wakatipu.',
    story: ['The gondola rises about 450 metres above town. At the top are restaurants, a luge track and the view over the lake to The Remarkables.'],
    visitMinutes: 90,
  },
  'Queenstown Gardens': {
    blurb: 'A peninsula park jutting into the lake beside town.',
    story: ['The gardens were set aside in the 1860s, soon after the gold rush began. They have lake views, a rose garden and a disc golf course.'],
    visitMinutes: 40,
  },
  'TSS Earnslaw': {
    blurb: 'A coal-fired steamship that has sailed Lake Wakatipu since 1912.',
    story: ['Built to carry sheep, supplies and passengers to remote stations around the lake, the “Lady of the Lake” now takes visitors to Walter Peak farm.'],
    tip: 'Watch the stokers in the engine room on the trip across.',
    visitMinutes: 120,
  },
  Arrowtown: {
    blurb: 'A gold-rush town of stone cottages and old trees, glorious in autumn.',
    story: ['Gold was found in the Arrow River in 1862, and a town sprang up almost overnight. Its main street keeps many of its original buildings.'],
    tip: 'Visit in April or early May for autumn colours.',
    visitMinutes: 60,
  },
  'Arrowtown Chinese Settlement': {
    blurb: 'Restored huts of the Chinese miners who came for the gold.',
    story: ['Chinese miners were invited to Otago from 1866 to rework the goldfields. They faced harsh prejudice; the restored huts and Ah Lum’s store tell their story.'],
    visitMinutes: 30,
  },
  'Lakes District Museum': {
    blurb: 'A small museum of the region’s gold-rush history.',
    story: ['Housed in the old Bank of New Zealand building, it covers the miners, the Chinese settlement and early farming.'],
    visitMinutes: 45,
  },
  'Queenstown Bay': {
    blurb: 'The town beach on Lake Wakatipu, busy and beautiful at sunset.',
    story: ['Māori legend says Lake Wakatipu fills the hollow left by a sleeping giant who was burned; the lake’s level rises and falls by a few centimetres roughly every half hour, like a heartbeat.'],
    visitMinutes: 30,
  },
  Fergburger: {
    blurb: 'Queenstown’s famous burger joint.',
    story: ['Open almost around the clock, it has grown from a small shop into a pilgrimage stop for visitors.'],
    tip: 'Call ahead or order online to skip the queue.',
    visitMinutes: 30,
  },
  'Mirror Lakes': {
    blurb: 'Small lakes on the Milford Road that reflect the mountains on still mornings.',
    story: ['A short boardwalk beside the road; on a calm day the Earl Mountains appear upside down in the water.'],
    visitMinutes: 15,
  },
  'Homer Tunnel': {
    blurb: 'A rough-hewn tunnel through the mountains on the way to Milford Sound.',
    story: ['Work began in the 1930s and the tunnel finally opened in the 1950s, linking Milford Sound to the rest of the country by road.'],
    lookFor: ['Kea, cheeky mountain parrots, often waiting at the tunnel entrance'],
    visitMinutes: 15,
  },
  'Milford Sound': {
    blurb: 'A glacier-carved fiord of sheer cliffs and waterfalls.',
    story: ['Piopiotahi was carved by glaciers and is technically a fiord. Mitre Peak rises nearly 1,700 metres straight from the water, and after rain hundreds of temporary waterfalls pour down the cliffs.'],
    tip: 'Rain makes it more dramatic, not less. A cruise takes about two hours.',
    visitMinutes: 150,
  },
  'That Wanaka Tree': {
    blurb: 'A lone willow growing out of the lake, one of the most photographed trees in the world.',
    story: ['The tree is believed to have sprouted from a fence post decades ago. It stands a few metres offshore, with the mountains behind.'],
    tip: 'Please don’t climb it; it was vandalised in 2020.',
    visitMinutes: 20,
  },
  'Wānaka lakefront': {
    blurb: 'A relaxed lakeside strip of cafés and beaches.',
    story: ['Wānaka is quieter than Queenstown, with easy walks along the shore and views to the mountains of Mount Aspiring National Park.'],
    visitMinutes: 45,
  },
  'Puzzling World': {
    blurb: 'A leaning tower, a giant maze and rooms of optical illusions.',
    story: ['Opened in 1973, it began with the great maze and grew into a museum of illusions, including a room where water seems to flow uphill.'],
    visitMinutes: 75,
  },
  'Church of the Good Shepherd': {
    blurb: 'A small stone church whose altar window frames the lake and mountains.',
    story: ['Built in 1935 for the Mackenzie Country’s pioneer families, the church has a plain window behind the altar looking straight out to Lake Takapō. Nearby is a bronze statue honouring the region’s sheepdogs.'],
    tip: 'It’s a working church; check opening times, and come back at night for the stars.',
    visitMinutes: 20,
  },
  'Mount John Observatory': {
    blurb: 'A hilltop observatory in one of the world’s largest dark-sky reserves.',
    story: ['The University of Canterbury runs telescopes here. The Aoraki Mackenzie International Dark Sky Reserve was created in 2012 to protect the night sky from light pollution.'],
    tip: 'Book a night stargazing tour; bring warm clothes even in summer.',
    visitMinutes: 90,
  },
  'Hooker Valley Track': {
    blurb: 'A mostly flat walk over swing bridges to a lake below Aoraki / Mount Cook.',
    story: ['Aoraki, at about 3,724 metres, is New Zealand’s highest mountain. The track ends at Hooker Lake, often dotted with icebergs from the glacier.'],
    tip: 'Allow about three hours return.',
    visitMinutes: 180,
  },
  'Tasman Glacier viewpoint': {
    blurb: 'A short climb to a view of New Zealand’s longest glacier.',
    story: ['The Tasman Glacier has retreated quickly in recent decades, leaving a lake at its foot where icebergs calve.'],
    visitMinutes: 45,
  },
};
