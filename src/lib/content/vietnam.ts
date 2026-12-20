/** Vietnam: area ideas and walking-tour guides, bundled so suggestions need no network calls. */

import type { AreaIdea, AreaSight } from '@/lib/areas';
import type { SightGuide } from '@/lib/types';

const s = (name: string, lat: number, lng: number): AreaSight => ({ name, lat, lng });

export const VN_AREAS: AreaIdea[] = [
  /* Hanoi */
  {
    id: 'han-oldquarter', city: 'Hanoi', name: 'Hoàn Kiếm Lake & the Old Quarter', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'The legendary lake, its island temple and the guild streets of the old merchant city.',
    sights: [s('Hoàn Kiếm Lake', 21.0287, 105.8524), s('Ngọc Sơn Temple', 21.0307, 105.8525), s('Hanoi Old Quarter', 21.035, 105.85), s('Đồng Xuân Market', 21.0383, 105.8494)],
  },
  {
    id: 'han-badinh', city: 'Hanoi', name: 'Ba Đình & the Temple of Literature', hours: 4, parts: ['morning'],
    blurb: 'Ho Chi Minh’s mausoleum, a thousand-year-old pagoda and Vietnam’s first university.',
    sights: [s('Ho Chi Minh Mausoleum', 21.0368, 105.8346), s('One Pillar Pagoda', 21.0359, 105.8336), s('Imperial Citadel of Thăng Long', 21.034, 105.84), s('Temple of Literature', 21.0294, 105.8355)],
  },
  {
    id: 'han-westlake', city: 'Hanoi', name: 'West Lake temples', hours: 2, parts: ['afternoon', 'morning'],
    blurb: 'Hanoi’s oldest pagoda on an islet, and a Taoist temple guarding the north of the city.',
    sights: [s('Quán Thánh Temple', 21.043, 105.837), s('Trấn Quốc Pagoda', 21.0479, 105.8368)],
  },
  {
    id: 'han-evening', city: 'Hanoi', name: 'Water puppets & the Old Quarter at night', hours: 3, parts: ['evening'],
    blurb: 'A water puppet show, then fresh beer on plastic stools.',
    sights: [s('Thăng Long Water Puppet Theatre', 21.0318, 105.8533), s('Hanoi Night Market', 21.034, 105.851), s('Tạ Hiện Street', 21.0352, 105.852)],
  },
  {
    id: 'han-halong', city: 'Hanoi', name: 'Hạ Long Bay day trip', hours: 11, parts: ['morning'], fullDay: true, skipIfBooked: ['ha long', 'halong', 'lan ha'],
    blurb: 'A cruise among thousands of limestone islands, about two and a half hours from Hanoi.',
    sights: [s('Hạ Long Bay', 20.9101, 107.1839), s('Sửng Sốt Cave', 20.845, 107.087), s('Ti Tốp Island', 20.858, 107.089)],
  },
  {
    id: 'han-ninhbinh', city: 'Hanoi', name: 'Ninh Bình day trip', hours: 10, parts: ['morning'], fullDay: true, skipIfBooked: ['ninh binh', 'trang an', 'tam coc'],
    blurb: 'Rowing boats through caves and rice fields between limestone peaks.',
    sights: [s('Hoa Lư Ancient Capital', 20.286, 105.906), s('Tràng An', 20.253, 105.896), s('Múa Cave', 20.235, 105.935)],
  },

  /* Huế */
  {
    id: 'hue-citadel', city: 'Hue', name: 'The Imperial City', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'The walled palace city of Vietnam’s last emperors.',
    sights: [s('Huế Flag Tower', 16.466, 107.579), s('Huế Imperial City', 16.4698, 107.5786), s('Thái Hòa Palace', 16.4683, 107.5779), s('Đông Ba Market', 16.472, 107.588)],
  },
  {
    id: 'hue-tombs', city: 'Hue', name: 'Thiên Mụ Pagoda & the royal tombs', hours: 4, parts: ['afternoon', 'morning'],
    blurb: 'The riverside pagoda, then the emperors’ tombs in the hills (best by taxi or motorbike).',
    sights: [s('Thiên Mụ Pagoda', 16.4532, 107.5446), s('Tomb of Tự Đức', 16.4334, 107.5653), s('Tomb of Minh Mạng', 16.387, 107.57), s('Tomb of Khải Định', 16.399, 107.5904)],
  },
  {
    id: 'hue-evening', city: 'Hue', name: 'The Perfume River at night', hours: 2, parts: ['evening'],
    blurb: 'The lit-up bridge, a boat on the river and the walking street.',
    sights: [s('Trường Tiền Bridge', 16.468, 107.59), s('Perfume River', 16.4675, 107.5875), s('Huế Walking Street', 16.469, 107.593)],
  },

  /* Hội An */
  {
    id: 'hoi-oldtown', city: 'Hoi An', name: 'Hội An Ancient Town', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'A perfectly preserved trading port of merchant houses, temples and the Japanese Bridge.',
    sights: [s('Japanese Covered Bridge', 15.8771, 108.326), s('Tấn Ký Old House', 15.8768, 108.3285), s('Phúc Kiến Assembly Hall', 15.878, 108.33), s('Hội An Central Market', 15.8768, 108.332)],
  },
  {
    id: 'hoi-evening', city: 'Hoi An', name: 'Lanterns on the Thu Bồn', hours: 2, parts: ['evening'],
    blurb: 'Lantern-lit streets, a candle on the river and the night market.',
    sights: [s('Thu Bồn River', 15.8762, 108.328), s('An Hội Night Market', 15.876, 108.326)],
  },
  {
    id: 'hoi-countryside', city: 'Hoi An', name: 'Villages & An Bàng Beach by bike', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'Cycle through herb gardens and rice paddies to the beach.',
    sights: [s('Thanh Hà Pottery Village', 15.879, 108.306), s('Trà Quế Vegetable Village', 15.9, 108.333), s('An Bàng Beach', 15.914, 108.342)],
  },
  {
    id: 'hoi-myson', city: 'Hoi An', name: 'Mỹ Sơn Sanctuary', hours: 4, parts: ['morning'], skipIfBooked: ['my son'],
    blurb: 'Jungle-covered Cham temple towers, an hour inland. Go early, before the heat.',
    sights: [s('Mỹ Sơn Sanctuary', 15.764, 108.124)],
  },

  /* Đà Nẵng */
  {
    id: 'dad-marble', city: 'Da Nang', name: 'Marble Mountains & the beach', hours: 3, parts: ['morning'],
    blurb: 'Cave shrines inside marble hills, then the long sweep of My Khe Beach.',
    sights: [s('Marble Mountains', 16.004, 108.263), s('My Khe Beach', 16.06, 108.247)],
  },
  {
    id: 'dad-sontra', city: 'Da Nang', name: 'Sơn Trà Peninsula & Lady Buddha', hours: 3, parts: ['afternoon'],
    blurb: 'A giant white statue above the sea and a forest home to rare monkeys.',
    sights: [s('Lady Buddha', 16.1, 108.278), s('Sơn Trà Peninsula', 16.115, 108.265)],
  },
  {
    id: 'dad-evening', city: 'Da Nang', name: 'Dragon Bridge & the Hàn River', hours: 2, parts: ['evening'],
    blurb: 'The riverfront at night, and on weekends a bridge that breathes fire.',
    sights: [s('Hàn Market', 16.068, 108.224), s('Hàn River Bridge', 16.072, 108.226), s('Dragon Bridge', 16.0612, 108.227)],
  },
  {
    id: 'dad-bana', city: 'Da Nang', name: 'Bà Nà Hills & the Golden Bridge', hours: 8, parts: ['morning'], fullDay: true, skipIfBooked: ['ba na', 'golden bridge'],
    blurb: 'A cable car to a French hill station and the bridge held up by giant hands.',
    sights: [s('Golden Bridge', 15.995, 107.996), s('Bà Nà Hills French Village', 15.997, 107.988)],
  },

  /* Hồ Chí Minh City */
  {
    id: 'sgn-colonial', city: 'Ho Chi Minh City', name: 'Colonial Saigon', hours: 3, parts: ['morning', 'afternoon'],
    blurb: 'The cathedral, the post office and the palace where the war ended.',
    sights: [s('Independence Palace', 10.777, 106.6953), s('Notre-Dame Cathedral Basilica of Saigon', 10.7798, 106.699), s('Saigon Central Post Office', 10.7799, 106.7), s('Saigon Opera House', 10.7766, 106.7031)],
  },
  {
    id: 'sgn-market', city: 'Ho Chi Minh City', name: 'War Remnants Museum & Bến Thành', hours: 3, parts: ['afternoon', 'morning'],
    blurb: 'A sobering museum, the city’s landmark market and the view from the skydeck.',
    sights: [s('War Remnants Museum', 10.7795, 106.692), s('Bến Thành Market', 10.7725, 106.698), s('Bitexco Financial Tower', 10.7716, 106.7044)],
  },
  {
    id: 'sgn-evening', city: 'Ho Chi Minh City', name: 'Saigon after dark', hours: 3, parts: ['evening'],
    blurb: 'The pedestrian boulevard at dusk, then the city’s loudest street.',
    sights: [s('Nguyễn Huệ Walking Street', 10.774, 106.704), s('Bùi Viện Street', 10.767, 106.693)],
  },
  {
    id: 'sgn-cholon', city: 'Ho Chi Minh City', name: 'Chợ Lớn (Chinatown)', hours: 3, parts: ['morning'],
    blurb: 'Incense-filled temples and the great wholesale market of the Chinese quarter.',
    sights: [s('Thiên Hậu Temple', 10.753, 106.661), s('Cha Tam Church', 10.752, 106.654), s('Bình Tây Market', 10.75, 106.651)],
  },
  {
    id: 'sgn-cuchi', city: 'Ho Chi Minh City', name: 'Củ Chi Tunnels', hours: 5, parts: ['morning'], skipIfBooked: ['cu chi'],
    blurb: 'The tunnel network used by guerrilla fighters, about 90 minutes from the city.',
    sights: [s('Củ Chi Tunnels (Bến Đình)', 11.062, 106.526)],
  },
  {
    id: 'sgn-mekong', city: 'Ho Chi Minh City', name: 'Mekong Delta day trip', hours: 9, parts: ['morning'], fullDay: true, skipIfBooked: ['mekong'],
    blurb: 'Boats through palm-lined canals, orchards and coconut workshops.',
    sights: [s('Vĩnh Tràng Pagoda', 10.352, 106.383), s('Mỹ Tho', 10.36, 106.36), s('Bến Tre coconut canals', 10.243, 106.375)],
  },
];

export const VN_GUIDES: Record<string, SightGuide> = {
  'Hoàn Kiếm Lake': {
    blurb: 'The “Lake of the Returned Sword” at the heart of Hanoi.',
    story: [
      'Legend says that in the 15th century the emperor Lê Lợi was given a magic sword to drive out the Ming Chinese. After his victory, a golden turtle rose from this lake and took the sword back to its divine owner, giving the lake its name.',
      'The little Turtle Tower on an islet in the middle is a symbol of the city.',
    ],
    tip: 'On weekend evenings the streets around the lake close to traffic and fill with families.',
    visitMinutes: 30,
  },
  'Ngọc Sơn Temple': {
    blurb: 'The Temple of the Jade Mountain, on an island reached by a red wooden bridge.',
    story: ['The temple honours the scholar Văn Xương, the god of literature, and Trần Hưng Đạo, the 13th-century general who defeated the Mongol invasions. You reach it over the arched red Thê Húc (“Morning Sunlight”) Bridge.'],
    lookFor: ['The preserved body of one of the lake’s giant turtles, displayed inside'],
    visitMinutes: 30,
  },
  'Hanoi Old Quarter': {
    blurb: 'A maze of streets each once named after the trade it specialised in.',
    story: [
      'Craft guilds settled here from the 13th century, each street selling one thing: Hàng Bạc for silver, Hàng Gai for hemp, Hàng Mã for paper offerings. Many streets still keep their trade.',
      'The narrow, deep “tube houses” are said to be shaped that way because shops were once taxed by the width of their frontage.',
    ],
    lookFor: ['Hàng Mã street, full of paper lanterns and votive offerings'],
    visitMinutes: 60,
  },
  'Đồng Xuân Market': {
    blurb: 'Hanoi’s largest covered market, in a building first put up by the French.',
    story: ['The market opened in 1889. A fire in 1994 destroyed most of it, but the original façade was kept when it was rebuilt. Inside are three floors of everything from fabric to dried fruit.'],
    visitMinutes: 40,
  },
  'Ho Chi Minh Mausoleum': {
    blurb: 'The granite tomb where Ho Chi Minh’s embalmed body lies in state.',
    story: ['Ho Chi Minh died in 1969; he had asked to be cremated, but his body was preserved and the mausoleum, inspired by Lenin’s in Moscow, was finished in 1975 on the square where he had declared independence in 1945.'],
    tip: 'Open mornings only and closed some weekdays; it also closes for a few months most years. Dress modestly, no shorts, and expect a quiet, guarded line.',
    visitMinutes: 60,
  },
  'One Pillar Pagoda': {
    blurb: 'A tiny wooden pagoda balanced on a single stone pillar, like a lotus on water.',
    story: ['Emperor Lý Thái Tông is said to have built it in 1049 after dreaming of the goddess of mercy seated on a lotus. The French destroyed it in 1954 as they left, and it was rebuilt soon after.'],
    visitMinutes: 15,
  },
  'Imperial Citadel of Thăng Long': {
    blurb: 'The seat of Vietnamese power for over a thousand years.',
    story: ['Emperors ruled from here from the 11th century, and the site was later a military headquarters during the war with the United States. It became a UNESCO World Heritage site in 2010.'],
    lookFor: ['The underground bunker where commanders directed the war', 'Excavations of earlier palaces across the road'],
    visitMinutes: 60,
  },
  'Temple of Literature': {
    blurb: 'A Confucian temple from 1070 that became Vietnam’s first university.',
    story: [
      'The temple was dedicated to Confucius in 1070, and the Imperial Academy opened here in 1076 to educate the sons of the elite.',
      'In its courtyards stand 82 stone stelae on the backs of stone turtles, carved with the names of scholars who passed the royal exams between 1442 and 1779.',
    ],
    lookFor: ['The doctors’ stelae on their turtles', 'Students in graduation gowns taking photos'],
    tip: 'Students rub the turtles’ heads for luck; it’s now discouraged to protect them.',
    visitMinutes: 45,
  },
  'Quán Thánh Temple': {
    blurb: 'A Taoist temple that has guarded Hanoi’s northern gate since the 11th century.',
    story: ['It is one of four temples built to protect the city from evil spirits. Inside sits a huge bronze statue of the guardian god Trấn Vũ, cast in 1677.'],
    visitMinutes: 20,
  },
  'Trấn Quốc Pagoda': {
    blurb: 'Hanoi’s oldest pagoda, on a little island in West Lake.',
    story: ['Founded around 1,500 years ago on the banks of the Red River, the pagoda was moved to its islet in the 17th century. Its tall red stupa has a Buddha statue in each of its many windows.'],
    tip: 'Lovely at sunset; dress modestly.',
    visitMinutes: 20,
  },
  'Thăng Long Water Puppet Theatre': {
    blurb: 'A show of puppets dancing across water, an art born in the rice paddies.',
    story: ['Water puppetry dates back around a thousand years in the villages of the Red River Delta, where puppeteers performed in flooded fields. Here they stand waist-deep behind a bamboo screen, to live traditional music.'],
    tip: 'Shows are under an hour; book a few hours ahead.',
    visitMinutes: 60,
  },
  'Hanoi Night Market': {
    blurb: 'A weekend night market running north from the lake.',
    story: ['On Friday, Saturday and Sunday evenings, Hàng Đào street and its neighbours close to traffic and fill with stalls selling clothes, souvenirs and snacks.'],
    visitMinutes: 45,
  },
  'Tạ Hiện Street': {
    blurb: 'The Old Quarter’s busiest corner for bia hơi, cheap fresh beer.',
    story: ['Bia hơi is light draught beer brewed daily and drunk the same day, served on tiny plastic stools spilling onto the pavement.'],
    visitMinutes: 45,
  },
  'Hạ Long Bay': {
    blurb: 'Thousands of limestone islands rising from emerald water.',
    story: ['The name means “descending dragon”: legend says dragons sent to protect Vietnam spat out jewels that became these islands, walling the coast against invaders. The bay became a UNESCO World Heritage site in 1994.'],
    tip: 'Lan Hạ Bay, next door, is quieter if you have the choice.',
    visitMinutes: 240,
  },
  'Sửng Sốt Cave': {
    blurb: 'The “Surprise Cave”, one of the largest in Hạ Long Bay.',
    story: ['Its huge chambers are filled with stalactites and stalagmites; the name comes from the surprise of finding such a vast space behind a small entrance.'],
    visitMinutes: 45,
  },
  'Ti Tốp Island': {
    blurb: 'A small island with a beach and a viewpoint over the bay.',
    story: ['It is named after the Soviet cosmonaut Gherman Titov, who visited with Ho Chi Minh in 1962. A climb of about 400 steps leads to the lookout.'],
    visitMinutes: 60,
  },
  'Hoa Lư Ancient Capital': {
    blurb: 'Vietnam’s capital in the 10th century, tucked among limestone peaks.',
    story: ['Hoa Lư was the capital of the Đinh and early Lê dynasties, from 968 until the court moved to Hanoi in 1010. Temples to two of its emperors remain.'],
    visitMinutes: 45,
  },
  'Tràng An': {
    blurb: 'A rowing-boat ride through caves and flooded valleys between karst towers.',
    story: ['Tràng An became a UNESCO World Heritage site in 2014 for both its landscape and its archaeology. Its scenery appeared in the 2017 film Kong: Skull Island.'],
    tip: 'The boat ride takes two to three hours; bring a hat and water.',
    visitMinutes: 150,
  },
  'Múa Cave': {
    blurb: 'A climb of about 500 steps to a dragon-topped viewpoint over rice fields.',
    story: ['From the top you look over the river and paddies of Tam Cốc, the landscape often called “Hạ Long Bay on land”.'],
    tip: 'Go late afternoon for the light, or early to avoid the heat.',
    visitMinutes: 60,
  },
  'Huế Flag Tower': {
    blurb: 'The tall flagpole on the citadel’s southern ramparts.',
    story: ['The tower has stood since the early 19th century; it was where North Vietnamese forces raised their flag during the 1968 Battle of Huế.'],
    visitMinutes: 10,
  },
  'Huế Imperial City': {
    blurb: 'The palace city of the Nguyễn emperors, Vietnam’s last dynasty.',
    story: [
      'Emperor Gia Long began building it in 1804 after uniting the country, and the Nguyễn ruled from here until 1945. Moats and thick walls enclose palaces, temples and the Forbidden Purple City, once reserved for the emperor’s family.',
      'Much was destroyed in the 1968 Battle of Huế. It became a UNESCO site in 1993 and restoration continues.',
    ],
    tip: 'Allow at least two hours; there is little shade, so go early.',
    visitMinutes: 120,
  },
  'Thái Hòa Palace': {
    blurb: 'The Hall of Supreme Harmony, the emperors’ throne room.',
    story: ['Coronations and great court ceremonies were held here, with mandarins lined up in ranks in the courtyard in front.'],
    visitMinutes: 20,
  },
  'Đông Ba Market': {
    blurb: 'Huế’s biggest market, on the river by the old town.',
    story: ['A busy market since the 19th century, good for conical hats and local food like bún bò Huế, the city’s spicy beef noodle soup.'],
    visitMinutes: 40,
  },
  'Thiên Mụ Pagoda': {
    blurb: 'A seven-storey pagoda tower on a hill above the Perfume River.',
    story: [
      'The pagoda was founded in 1601; its octagonal tower was added in 1844. It is still an active monastery.',
      'It keeps the car that carried the monk Thích Quảng Đức to Saigon in 1963, where he burned himself to death in protest against the government’s treatment of Buddhists.',
    ],
    visitMinutes: 30,
  },
  'Tomb of Tự Đức': {
    blurb: 'A tranquil complex of lakes and pavilions the emperor used as a retreat while he lived.',
    story: ['Built in the 1860s, it served as a palace where Tự Đức wrote poetry. He was not actually buried here; his body lies in a secret place to protect it from grave robbers.'],
    visitMinutes: 45,
  },
  'Tomb of Minh Mạng': {
    blurb: 'A perfectly symmetrical tomb among lakes and pines.',
    story: ['Completed in the early 1840s, it lines up its gates, courtyards and temples along a single axis, surrounded by water and forest.'],
    visitMinutes: 45,
  },
  'Tomb of Khải Định': {
    blurb: 'An ornate hillside tomb mixing Vietnamese and European styles.',
    story: ['Built from 1920 to 1931 in concrete, it looks very different from the earlier tombs. The interior is covered in mosaics of glass and porcelain fragments.'],
    visitMinutes: 40,
  },
  'Trường Tiền Bridge': {
    blurb: 'The French-built steel bridge across the Perfume River, lit in colours at night.',
    story: ['Built in 1899 and rebuilt after war damage, it is the symbol of Huế.'],
    visitMinutes: 15,
  },
  'Perfume River': {
    blurb: 'The river that flows through Huế, said to be scented by flowers upstream.',
    story: ['The name is said to come from the fragrance of flowers falling into the water upriver. Dragon boats take visitors out at night to release candle lanterns.'],
    visitMinutes: 60,
  },
  'Huế Walking Street': {
    blurb: 'A riverside pedestrian area with food stalls in the evening.',
    story: ['The streets by the river close to traffic in the evenings for street food and music.'],
    visitMinutes: 45,
  },
  'Japanese Covered Bridge': {
    blurb: 'A small roofed bridge from the 1590s, the symbol of Hội An.',
    story: [
      'Hội An was a busy international port from the 15th to 19th centuries, trading with Japanese, Chinese and European merchants. The Japanese community is said to have built this bridge to connect their quarter with the Chinese one.',
      'A tiny temple is built into its side. It appears on the 20,000-đồng banknote.',
    ],
    lookFor: ['Statues of a dog at one end and a monkey at the other'],
    visitMinutes: 15,
  },
  'Tấn Ký Old House': {
    blurb: 'A merchant’s house lived in by the same family for seven generations.',
    story: ['The house, about two centuries old, blends Vietnamese, Chinese and Japanese building styles. Marks on its walls show how high the river has flooded over the years.'],
    visitMinutes: 20,
  },
  'Phúc Kiến Assembly Hall': {
    blurb: 'A temple and meeting hall built by traders from Fujian.',
    story: ['Chinese merchants built assembly halls to meet and worship; this one honours Thiên Hậu, goddess of the sea, who protected sailors.'],
    lookFor: ['The giant hanging incense coils, which burn for weeks'],
    visitMinutes: 20,
  },
  'Hội An Central Market': {
    blurb: 'The riverside market, best for breakfast and fresh food.',
    story: ['The old town’s market sells produce, fish and spices, with food stalls inside serving local dishes like cao lầu noodles.'],
    tip: 'Go before 9 am for the liveliest market.',
    visitMinutes: 40,
  },
  'Thu Bồn River': {
    blurb: 'The river through Hội An, covered in floating lanterns at night.',
    story: ['Silting of the river in the 19th century sent big ships to Đà Nẵng instead, which is why Hội An’s old town survived almost untouched. At night, boats take visitors out to float paper candle lanterns.'],
    tip: 'On full-moon nights the town dims its lights and the lanterns take over.',
    visitMinutes: 30,
  },
  'An Hội Night Market': {
    blurb: 'A lantern-lit night market across the river from the old town.',
    story: ['Stalls of lanterns, snacks and souvenirs line the riverbank on An Hội islet every evening.'],
    visitMinutes: 40,
  },
  'Thanh Hà Pottery Village': {
    blurb: 'A riverside village that has made pottery for centuries.',
    story: ['Thanh Hà supplied the bricks and tiles that built Hội An’s old town. Families still work clay by hand, and the Terracotta Park shows miniature world landmarks.'],
    visitMinutes: 45,
  },
  'Trà Quế Vegetable Village': {
    blurb: 'Herb and vegetable gardens farmed the same way for generations.',
    story: ['Farmers here grow fragrant herbs for Hội An’s kitchens, fertilising with seaweed from the nearby lagoon. Several farms run cooking classes.'],
    visitMinutes: 45,
  },
  'An Bàng Beach': {
    blurb: 'A relaxed beach a short bike ride from town.',
    story: ['Lined with beach bars and loungers, it is the easiest beach from Hội An.'],
    visitMinutes: 90,
  },
  'Mỹ Sơn Sanctuary': {
    blurb: 'Ruined Hindu temple towers of the Champa kingdom, in a jungle valley.',
    story: [
      'From the 4th to the 13th centuries, the kings of Champa built brick temples here to the god Shiva. Their bricks were laid so precisely that how they were bonded is still debated.',
      'Many towers were destroyed by bombing in 1969. The site became a UNESCO World Heritage site in 1999.',
    ],
    tip: 'Go at opening time to beat the heat and the tour groups.',
    visitMinutes: 120,
  },
  'Marble Mountains': {
    blurb: 'Five marble and limestone hills full of caves and Buddhist shrines.',
    story: ['The hills are named after the five elements: metal, wood, water, fire and earth. The largest, Thủy Sơn, hides pagodas and cave shrines, the most impressive being Huyền Không Cave.'],
    tip: 'There’s a lift up Thủy Sơn; wear shoes with grip.',
    visitMinutes: 90,
  },
  'My Khe Beach': {
    blurb: 'A long city beach of fine sand.',
    story: ['American soldiers knew this stretch as China Beach during the war, when it was used for rest and recreation.'],
    visitMinutes: 60,
  },
  'Lady Buddha': {
    blurb: 'A towering white statue of the goddess of mercy facing the sea.',
    story: ['The statue at Linh Ứng Pagoda stands about 67 metres tall and was completed in 2010, one of the tallest in Vietnam.'],
    visitMinutes: 40,
  },
  'Sơn Trà Peninsula': {
    blurb: 'A forested mountain peninsula on the edge of the city.',
    story: ['The forest is home to the red-shanked douc langur, a colourful endangered monkey sometimes called the “queen of primates”.'],
    tip: 'Best explored by taxi or motorbike; the road is steep.',
    visitMinutes: 90,
  },
  'Hàn Market': {
    blurb: 'A busy central market near the river.',
    story: ['Two floors of food, fabric and dried goods; good for local snacks.'],
    visitMinutes: 30,
  },
  'Hàn River Bridge': {
    blurb: 'A swing bridge that rotates to let ships pass.',
    story: ['Opened in 2000, it was the first swing bridge in Vietnam and a symbol of the city’s growth.'],
    visitMinutes: 10,
  },
  'Dragon Bridge': {
    blurb: 'A golden dragon-shaped bridge that breathes fire and water.',
    story: ['Opened in 2013, the 666-metre bridge is lit up every night. On Saturday and Sunday nights at 9 pm the dragon’s head breathes fire, then sprays water.'],
    tip: 'Stand on the riverbank near the head; you may get splashed.',
    visitMinutes: 30,
  },
  'Golden Bridge': {
    blurb: 'A walkway held up by two giant stone hands, high in the mountains.',
    story: ['Opened in 2018 at Bà Nà Hills, the 150-metre bridge quickly became one of the most photographed places in Vietnam.'],
    tip: 'Go early; the cable cars get very busy by mid-morning.',
    visitMinutes: 30,
  },
  'Bà Nà Hills French Village': {
    blurb: 'A hill station the French founded in 1919, now a theme park.',
    story: ['French colonists came here to escape the coastal heat. The modern resort recreates a French village, reached by one of the world’s longest cable cars.'],
    visitMinutes: 180,
  },
  'Independence Palace': {
    blurb: 'The palace where the Vietnam War ended, preserved as it was in 1975.',
    story: [
      'The modernist building, by the architect Ngô Viết Thụ, was finished in 1966 as the residence of South Vietnam’s president.',
      'On 30 April 1975, a North Vietnamese tank crashed through its gates, marking the fall of Saigon. Its rooms, war room and basement bunker are kept unchanged.',
    ],
    lookFor: ['The replica tanks on the lawn', 'The basement command centre'],
    tip: 'Also called Reunification Palace. It closes for lunch.',
    visitMinutes: 60,
  },
  'Notre-Dame Cathedral Basilica of Saigon': {
    blurb: 'A red-brick cathedral built by the French with bricks shipped from Marseille.',
    story: ['Construction ran from 1863 to 1880. The cathedral has been under a long restoration since 2017, so expect scaffolding.'],
    visitMinutes: 15,
  },
  'Saigon Central Post Office': {
    blurb: 'A grand post office from the 1890s, still in use.',
    story: ['Built when Saigon was the capital of French Cochinchina, its vaulted hall has painted maps of the region and a large portrait of Ho Chi Minh.'],
    tip: 'You can still send a postcard from here.',
    visitMinutes: 20,
  },
  'Saigon Opera House': {
    blurb: 'A French colonial theatre from 1900.',
    story: ['Built for the French colonial community, it later housed South Vietnam’s legislature and is a theatre again today.'],
    tip: 'The AO Show, a bamboo circus performance, is a good way to see inside.',
    visitMinutes: 15,
  },
  'War Remnants Museum': {
    blurb: 'A powerful, often harrowing museum about the war, told from the Vietnamese side.',
    story: ['Opened in 1975, it displays American aircraft and tanks outside and photographs inside, including the work of war photographers and the effects of Agent Orange.'],
    tip: 'Some galleries are very graphic. Allow time to sit afterwards.',
    visitMinutes: 90,
  },
  'Bến Thành Market': {
    blurb: 'The city’s landmark market under a clock tower.',
    story: ['The current building opened in 1914 and its clock tower is one of the symbols of Saigon. Inside are clothes, souvenirs and a food court.'],
    tip: 'Prices start high; bargain politely.',
    visitMinutes: 45,
  },
  'Bitexco Financial Tower': {
    blurb: 'A lotus-bud-shaped skyscraper with a helipad and a skydeck.',
    story: ['At 262 metres, it was the city’s tallest building when it opened in 2010. The Saigon Skydeck on the 49th floor looks over the river and the city.'],
    visitMinutes: 45,
  },
  'Nguyễn Huệ Walking Street': {
    blurb: 'A broad pedestrian boulevard running from City Hall to the river.',
    story: ['The boulevard was pedestrianised in 2015. At its head stands the ornate French-era City Hall with a statue of Ho Chi Minh in front; families gather here every evening.'],
    lookFor: ['The Café Apartments building, an old block filled with cafés'],
    visitMinutes: 45,
  },
  'Bùi Viện Street': {
    blurb: 'Saigon’s noisy backpacker street, packed with bars after dark.',
    story: ['A pedestrian street at night, full of music, street food and plastic stools.'],
    tip: 'Keep phones and bags close.',
    visitMinutes: 45,
  },
  'Thiên Hậu Temple': {
    blurb: 'A Cantonese temple to the goddess of the sea, full of hanging incense.',
    story: ['Built by Chinese immigrants in the 18th century, it honours Thiên Hậu, protector of sailors. Its roof is crowded with ceramic figures from Chinese legends.'],
    lookFor: ['The huge incense coils hanging from the ceiling'],
    visitMinutes: 30,
  },
  'Cha Tam Church': {
    blurb: 'A small church with a dramatic place in South Vietnam’s history.',
    story: ['During the 1963 coup, President Ngô Đình Diệm and his brother took refuge here before surrendering; they were killed soon after.'],
    visitMinutes: 15,
  },
  'Bình Tây Market': {
    blurb: 'The great wholesale market of Chinatown.',
    story: ['Built in 1928 with money from the Chinese merchant Quách Đàm, it supplies shops across the south. Its courtyard has a statue of its founder.'],
    visitMinutes: 45,
  },
  'Củ Chi Tunnels (Bến Đình)': {
    blurb: 'Part of a vast tunnel network dug by guerrilla fighters.',
    story: ['The tunnels were begun in the 1940s against the French and greatly expanded during the war with the United States, eventually stretching for over 200 kilometres with kitchens, hospitals and meeting rooms underground.'],
    tip: 'You can crawl through a short section widened for visitors. It is hot and tight.',
    visitMinutes: 180,
  },
  'Vĩnh Tràng Pagoda': {
    blurb: 'A 19th-century pagoda mixing Asian and European styles, with giant Buddha statues.',
    story: ['Founded in the 19th century, it combines Vietnamese, Chinese, Khmer and French architecture, set among gardens and huge modern statues.'],
    visitMinutes: 30,
  },
  'Mỹ Tho': {
    blurb: 'The gateway town to the Mekong Delta.',
    story: ['From Mỹ Tho, boats cross the wide Mekong to islands of fruit orchards, honey farms and small canals.'],
    visitMinutes: 60,
  },
  'Bến Tre coconut canals': {
    blurb: 'Narrow canals under water-coconut palms, explored by rowing boat.',
    story: ['Bến Tre is famous for coconuts; workshops make coconut candy by hand, and small boats are paddled through the shaded canals.'],
    visitMinutes: 90,
  },
};
