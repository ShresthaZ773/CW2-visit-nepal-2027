window.NE = window.NE || {};

NE.DESTINATIONS = [
 {id:'kathmandu',n:'Kathmandu',r:'Kathmandu Valley · UNESCO heritage',lat:27.7172,lon:85.3240,elev:1400,cat:['heritage','culture'],
  f:[['Listed','UNESCO 1979'],['Elevation','1,400 m'],['Stupa','Boudhanath'],['Best months','Oct–Nov, Mar–Apr']],
  see:['Boudhanath Stupa and its ring of prayer wheels','Swayambhunath, the hilltop stupa above the city','Durbar Square temples and the Kumari house','Pashupatinath temple and the Bagmati ghats'],
  q:'Boudhanath stupa Kathmandu',prompt:'Golden-hour aerial photograph of Boudhanath Stupa in Kathmandu, prayer flags radiating from the white dome, pilgrims circling, warm haze over the valley, Himalaya faint on the horizon, shot on medium format, National Geographic documentary style, no text'},
 {id:'patan',n:'Patan',r:'Lalitpur · City of fine arts',lat:27.6727,lon:85.3253,elev:1350,cat:['heritage','culture'],
  f:[['Listed','UNESCO 1979'],['Landmark','Krishna Mandir'],['Craft','Metal casting'],['Best months','Oct–Nov, Mar–Apr']],
  see:['Patan Durbar Square and Krishna Mandir','Patan Museum in the old palace','The Golden Temple (Hiranya Varna Mahavihar)','Bronze and copper workshops in the lanes'],
  q:'Patan Durbar Square',prompt:'Patan Durbar Square at blue hour, carved Newar pagoda temples lit by oil lamps, stone Krishna Mandir in the centre, locals sitting on temple steps, long exposure, cinematic travel photography'},
 {id:'bhaktapur',n:'Bhaktapur',r:'Medieval Newar city',lat:27.6710,lon:85.4298,elev:1401,cat:['heritage','culture','food'],
  f:[['Listed','UNESCO 1979'],['Landmark','Nyatapola temple'],['Craft','Pottery Square'],['Best months','Oct–Nov, Mar–Apr']],
  see:['Durbar Square’s 55-window palace','Nyatapola, the five-storey temple','Potters shaping clay in Pottery Square','Juju dhau, Bhaktapur’s famous king curd'],
  q:'Bhaktapur Nyatapola temple',prompt:'Nyatapola five-tiered pagoda in Bhaktapur Taumadhi Square, morning mist, red brick and carved timber, a potter carrying clay pots in the foreground, soft natural light, editorial travel photograph'},
 {id:'everest',n:'Everest',r:'Khumbu · Sagarmatha National Park',lat:27.9881,lon:86.9250,elev:5364,cat:['adventure','nature','heritage'],
  f:[['Summit','8,849 m'],['Base camp','5,364 m'],['Gateway','Namche Bazaar'],['Best months','Mar–May, Oct–Nov']],
  see:['Namche Bazaar, the Sherpa market town','Tengboche Monastery below Ama Dablam','The Khumbu Glacier and Everest Base Camp','Kala Patthar, the classic Everest viewpoint'],
  q:'Mount Everest Khumbu',prompt:'Mount Everest and Nuptse at sunrise seen from Kala Patthar, alpenglow on the summit pyramid, trekker silhouette in the foreground, crisp thin air, ultra-wide landscape, National Geographic style'},
 {id:'pokhara',n:'Pokhara',r:'Phewa Lake · Annapurna views',lat:28.2096,lon:83.9856,elev:822,cat:['nature','adventure'],
  f:[['Lake','Phewa'],['Elevation','822 m'],['Sunrise point','Sarangkot'],['Best months','Oct–Nov, Mar–Apr']],
  see:['Phewa Lake boating to Tal Barahi temple','Sunrise on Annapurna from Sarangkot','The World Peace Pagoda above the lake','Davis Falls and Gupteshwor Cave'],
  q:'Phewa Lake Pokhara Machapuchare',prompt:'Wooden doonga boats on Phewa Lake at dawn with Machapuchare reflected in still water, paragliders in the sky, pastel light, serene luxury travel photography'},
 {id:'annapurna',n:'Annapurna',r:'Base camp · Sanctuary',lat:28.5302,lon:83.8780,elev:4130,cat:['adventure','nature'],
  f:[['Altitude','4,130 m'],['Sanctuary','Annapurna'],['Trek','7–10 days'],['Best months','Mar–May, Oct–Nov']],
  see:['The ring of peaks in the Annapurna Sanctuary','Machapuchare, the Fishtail peak','Ghandruk’s Gurung stone villages','Hot springs at Jhinu Danda'],
  q:'Annapurna base camp',prompt:'Annapurna Base Camp under a starry sky, teahouse lights glowing, Annapurna I massif lit by moonlight, Milky Way overhead, astro-landscape photograph'},
 {id:'mustang',n:'Upper Mustang',r:'Lo Manthang · Sky caves',lat:29.1827,lon:83.9563,elev:3840,cat:['culture','adventure'],
  f:[['Altitude','3,840 m'],['Walled city','Lo Manthang'],['Permit','Restricted area'],['Best months','May–Oct']],
  see:['Lo Manthang’s walled town and royal palace','Sky caves cut into red cliffs','Ghar Gompa, an ancient monastery','Tiji festival masked dances in spring'],
  q:'Lo Manthang Upper Mustang',prompt:'Red and ochre eroded cliffs of Upper Mustang with ancient sky caves, a lone horse rider on a dusty trail, deep blue sky, high desert light, documentary photography'},
 {id:'muktinath',n:'Muktinath',r:'Sacred pilgrim temple',lat:28.8167,lon:83.8717,elev:3710,cat:['culture'],
  f:[['Altitude','3,710 m'],['Sacred to','Hindus & Buddhists'],['Flame','Jwala Mai'],['Best months','Mar–Jun, Sep–Nov']],
  see:['The Muktinath temple above the Kali Gandaki valley','108 water spouts at Muktidhara','The Jwala Mai eternal flame','Views toward Dhaulagiri and Thorong La'],
  q:'Muktinath temple Mustang',prompt:'Pilgrims beneath the 108 bronze water spouts of Muktinath temple, prayer flags, snowy peaks behind, spray catching sunlight, respectful documentary photograph'},
 {id:'langtang',n:'Langtang',r:'Valley of glaciers',lat:28.2115,lon:85.5626,elev:3870,cat:['adventure','nature'],
  f:[['Altitude','3,870 m'],['Peak','Langtang Lirung 7,227 m'],['Trek','7–9 days'],['Best months','Mar–May, Oct–Nov']],
  see:['Kyanjin Gompa and its yak cheese','Rhododendron forests in the lower valley','Glaciers under Langtang Lirung','Tamang villages and prayer flags'],
  q:'Langtang valley Kyanjin Gompa',prompt:'Kyanjin Gompa village in Langtang valley, yaks grazing, glacier-carved valley walls, prayer flags in the wind, clear autumn light, landscape photograph'},
 {id:'chitwan',n:'Chitwan',r:'Terai · UNESCO national park',lat:27.5291,lon:84.3542,elev:150,cat:['wildlife','nature','heritage'],
  f:[['Listed','UNESCO 1984'],['Wildlife','Rhino & tiger'],['Safari','Jeep & canoe'],['Best months','Oct–Mar']],
  see:['One-horned rhinos on a jeep safari','Canoe rides on the Rapti River','Over 500 bird species in the park','Tharu villages and stick dance evenings'],
  q:'Chitwan national park rhino',prompt:'Greater one-horned rhinoceros wading through tall elephant grass in Chitwan National Park at sunset, golden backlight, mist over the Rapti river, wildlife photography telephoto'},
 {id:'bardia',n:'Bardia',r:'Wild Terai · Karnali River',lat:28.3900,lon:81.5000,elev:150,cat:['wildlife','nature'],
  f:[['Park','Bardiya National Park'],['Wildlife','Tiger & rhino'],['River','Karnali'],['Best months','Oct–Apr']],
  see:['Tigers and rhinos in the Karnali floodplain','Gharial crocodiles along the river','Wild elephants and deer in the grassland','Tharu villages at the park edge'],
  q:'Bardia national park Nepal tiger',prompt:'Bengal tiger walking along a sandy riverbank in Bardiya National Park, early morning haze, sal forest behind, wildlife photography, natural colours'},
 {id:'lumbini',n:'Lumbini',r:'Birthplace of the Buddha',lat:27.4833,lon:83.2760,elev:150,cat:['heritage','culture'],
  f:[['Born here','The Buddha'],['Listed','UNESCO 1997'],['Pillar','Ashoka, 249 BCE'],['Best months','Oct–Mar']],
  see:['The Maya Devi Temple and marker stone','The Ashoka pillar from 249 BCE','The Sacred Garden and Puskarini pond','Monasteries built by countries around the world'],
  q:'Lumbini Maya Devi temple',prompt:'Maya Devi Temple and the Sacred Garden in Lumbini at dawn, monks in maroon robes walking past the Puskarini pond, butter lamps, calm spiritual atmosphere, fine-art travel photograph'},
 {id:'janakpur',n:'Janakpur',r:'Mithila · Temple city',lat:26.7288,lon:85.9263,elev:74,cat:['culture','heritage'],
  f:[['Temple','Janaki Mandir'],['Built','1910'],['Art','Mithila painting'],['Best months','Oct–Mar']],
  see:['Janaki Mandir, the ornate white temple','Ponds and ghats around the old city','Mithila painting in village homes','Vivah Panchami, the Ram and Sita wedding festival'],
  q:'Janaki Mandir Janakpur',prompt:'Janaki Mandir in Janakpur glowing white at dusk with devotees and marigold garlands, Mughal-Rajput domes, festival lights, vibrant cultural photography'},
 {id:'rara',n:'Rara Lake',r:'Far West · National park',lat:29.5280,lon:82.0870,elev:2990,cat:['nature','adventure'],
  f:[['Altitude','2,990 m'],['Lake','Nepal’s largest'],['Park','Rara National Park'],['Best months','Apr–May, Sep–Nov']],
  see:['Rara Lake’s deep blue water','Pine and spruce forest around the shore','Himalayan wildlife in the national park','Quiet trails far from the crowds'],
  q:'Rara Lake Nepal',prompt:'Rara Lake with sapphire water ringed by blue pine forest and snow-dusted ridges, a lone wooden boat, crisp autumn light, remote wilderness landscape photograph'},
 {id:'bandipur',n:'Bandipur',r:'Newar hill town',lat:27.9394,lon:84.4088,elev:1030,cat:['culture','food'],
  f:[['Altitude','1,030 m'],['Town','Newar bazaar'],['Cave','Siddha Gupha'],['Best months','Oct–Apr']],
  see:['Car-free Newar bazaar and stone streets','Tundikhel viewpoint over the Himalaya','Siddha Gupha cave','Old shopfronts and tea houses'],
  q:'Bandipur Nepal bazaar',prompt:'Car-free stone street of Bandipur with restored Newar townhouses, flower boxes, morning tea being served, Himalaya above the rooftops, charming travel photograph'}
];

NE.UNESCO = [
 {id:'u-kv',n:'Kathmandu Valley',type:'Cultural',year:1979,dest:'kathmandu',
  d:'Seven monument zones in one inscription: the Durbar Squares of Kathmandu, Patan and Bhaktapur, the stupas of Swayambhunath and Boudhanath, and the temples of Pashupatinath and Changu Narayan.',
  q:'Kathmandu Durbar Square',prompt:'Wide editorial photograph of Kathmandu Durbar Square pagodas at sunrise, pigeons lifting off the stone steps, soft mist, heritage architecture detail'},
 {id:'u-sag',n:'Sagarmatha National Park',type:'Natural',year:1979,dest:'everest',
  d:'The Everest region, with Everest, Lhotse and Cho Oyu, glaciers, deep valleys and the Sherpa homeland around Namche Bazaar and Tengboche.',
  q:'Sagarmatha national park Ama Dablam',prompt:'Ama Dablam rising above Tengboche Monastery, rhododendron forest in bloom, prayer flags, morning light, alpine landscape photograph'},
 {id:'u-chi',n:'Chitwan National Park',type:'Natural',year:1984,dest:'chitwan',
  d:'Nepal’s first national park, in the Terai lowlands. One of the last strongholds of the greater one-horned rhinoceros and home to Bengal tigers.',
  q:'Chitwan national park',prompt:'Mist over the Rapti river in Chitwan at dawn, a dugout canoe, sal forest, grey heron in flight, tranquil nature photograph'},
 {id:'u-lum',n:'Lumbini',type:'Cultural',year:1997,dest:'lumbini',
  d:'The birthplace of Siddhartha Gautama, the Buddha. The Ashokan pillar of 249 BCE records the emperor’s pilgrimage here.',
  q:'Lumbini Nepal',prompt:'The Ashoka pillar at Lumbini wrapped in prayer flags, monks offering prayers, soft morning light, respectful documentary photograph'}
];

NE.FESTIVALS = [
 {id:'dashain',n:'Dashain',when:'Sep–Oct',m:[9,10],where:'Nationwide',
  d:'Nepal’s longest festival, 15 days honouring the goddess Durga. Families gather, elders give tika and jamara, and bamboo swings and kites fill the sky.',
  q:'Dashain festival Nepal tika',prompt:'Nepali family exchanging red tika and green jamara during Dashain, elder blessing a child, warm interior light, intimate cultural photography'},
 {id:'tihar',n:'Tihar (Deepawali)',when:'Oct–Nov',m:[10,11],where:'Nationwide',
  d:'Five days of lights honouring crows, dogs, cows and Laxmi, the goddess of wealth, ending with Bhai Tika between brothers and sisters.',
  q:'Tihar festival Nepal lights',prompt:'Kathmandu courtyard during Tihar glowing with oil lamps and marigold garlands, rangoli at the doorway, children singing deusi-bhailo, night festival photography'},
 {id:'holi',n:'Holi (Fagu Purnima)',when:'Mar',m:[3],where:'Nationwide',
  d:'The festival of colour. Hills celebrate a day before the Terai. Expect water balloons and coloured powder in Basantapur.',
  q:'Holi festival Kathmandu',prompt:'Clouds of coloured powder at Holi in Basantapur Square, joyful crowd, pagodas behind, high shutter speed, vibrant festival photograph'},
 {id:'indra',n:'Indra Jatra',when:'Sep',m:[9],where:'Kathmandu',
  d:'Eight days of masked dances and chariots in Kathmandu Durbar Square. The living goddess Kumari is carried through the old city.',
  q:'Indra Jatra Kathmandu',prompt:'Masked Lakhe dancer performing during Indra Jatra in Kathmandu Durbar Square at dusk, crowds, oil lamps, dramatic festival photograph'},
 {id:'bisket',n:'Bisket Jatra',when:'Apr',m:[4],where:'Bhaktapur',
  d:'Bhaktapur’s new-year festival. Neighbourhoods tug a towering chariot through the squares and raise a ceremonial pole.',
  q:'Bisket Jatra Bhaktapur chariot',prompt:'Huge wooden chariot pulled through Bhaktapur Taumadhi Square during Bisket Jatra, crowds on temple steps, dust and energy, festival photojournalism'},
 {id:'losar',n:'Losar',when:'Dec–Mar',m:[12,1,2,3],where:'Himalaya & Kathmandu',
  d:'Three new-year festivals: Tamu Lhosar (Gurung) in December, Sonam Lhosar (Tamang) and Gyalpo Lhosar (Sherpa, Tibetan) in early spring.',
  q:'Losar Boudhanath',prompt:'Sherpa families in traditional dress celebrating Gyalpo Losar around Boudhanath, new prayer flags being raised, festive morning light'},
 {id:'buddha',n:'Buddha Jayanti',when:'Apr–May',m:[4,5],where:'Lumbini, Boudha, Swayambhu',
  d:'The full moon that marks the Buddha’s birth, enlightenment and passing. Butter lamps and processions at the great stupas.',
  q:'Buddha Jayanti Swayambhunath',prompt:'Thousands of butter lamps at Swayambhunath on Buddha Jayanti night, monks chanting, warm candlelight, spiritual photography'},
 {id:'teej',n:'Teej',when:'Aug–Sep',m:[8,9],where:'Nationwide · Pashupatinath',
  d:'Women dress in red, fast, sing and dance for marital happiness. Pashupatinath fills with colour.',
  q:'Teej festival Nepal women red',prompt:'Women in red saris dancing and singing during Teej at Pashupatinath, glass bangles, joyful expressions, colourful cultural photograph'},
 {id:'chhath',n:'Chhath',when:'Oct–Nov',m:[10,11],where:'Terai · Janakpur',
  d:'Offerings to the setting and rising sun at rivers and ponds. One of the most moving sights of the Terai.',
  q:'Chhath festival Janakpur',prompt:'Devotees standing waist-deep in a pond offering to the rising sun during Chhath in Janakpur, baskets of fruit, golden reflections, documentary photograph'},
 {id:'mani',n:'Mani Rimdu',when:'Oct–Nov',m:[10,11],where:'Tengboche, Khumbu',
  d:'Masked cham dances by monks at Tengboche Monastery, beneath Ama Dablam. Dates vary; check with the monastery for public viewing arrangements.',
  q:'Mani Rimdu Tengboche',prompt:'Monks in brocade costumes and painted masks performing cham dance in Tengboche Monastery courtyard, Ama Dablam behind, Himalayan festival photograph'},
 {id:'tiji',n:'Tiji',when:'May',m:[5],where:'Lo Manthang, Mustang',
  d:'A three-day ritual in the walled city celebrating victory over a demon, with masked monastic dances.',
  q:'Tiji festival Lo Manthang',prompt:'Masked monastic dancers in Lo Manthang square during Tiji festival, mud-brick walls, locals in chuba watching, high-altitude light'},
 {id:'shivaratri',n:'Maha Shivaratri',when:'Feb–Mar',m:[2,3],where:'Pashupatinath',
  d:'Sadhus and pilgrims from across South Asia gather at Pashupatinath for the night of Shiva.',
  q:'Maha Shivaratri Pashupatinath',prompt:'Ash-covered sadhus and fires at Pashupatinath on Maha Shivaratri night, temple roofs glowing, smoke and lamplight, respectful documentary photograph'}
];

NE.FOODS = [
 {id:'dalbhat',n:'Dal bhat tarkari',origin:'Nationwide',d:'Lentil soup, rice and seasonal curry with pickles. Eaten twice a day and refilled free in most teahouses: the trekker’s fuel.',q:'dal bhat Nepal',prompt:'Overhead photograph of a brass thali of Nepali dal bhat with greens, achar, papad and curry on a wooden table, natural window light, food editorial'},
 {id:'momo',n:'Momo',origin:'Kathmandu & Himalaya',d:'Steamed dumplings filled with buffalo, chicken or vegetables, served with a tomato-sesame achar.',q:'momo dumplings Nepal',prompt:'Steaming plate of Nepali momos with tomato-sesame achar, bamboo steamer, steam rising, moody dark background, food photography'},
 {id:'samaybaji',n:'Samay baji',origin:'Newar',d:'A ritual Newar platter of beaten rice, roasted meat, black soybeans, egg and ginger, served at festivals.',q:'samay baji Newari food',prompt:'Traditional Newari samay baji platter on a leaf plate, beaten rice, choila, black soybeans, boiled egg, clay cup of aila, top-down food editorial'},
 {id:'yomari',n:'Yomari',origin:'Newar · Yomari Punhi',d:'Fish-shaped rice-flour dumplings filled with molasses and sesame, made for the December full moon.',q:'yomari Nepal',prompt:'Handmade yomari dumplings with chaku filling on a brass plate, soft winter light, close-up food photography'},
 {id:'selroti',n:'Sel roti',origin:'Hills · Tihar',d:'A sweet ring-shaped rice bread fried at home for Tihar and Dashain.',q:'sel roti Nepal',prompt:'Golden sel roti rings being fried in a wok over a wood fire, festive kitchen, warm light, documentary food photograph'},
 {id:'thakali',n:'Thakali thali',origin:'Thak Khola, Mustang',d:'A refined dal bhat set from the Kali Gandaki: buckwheat, ghee, gundruk, and local meat or vegetable curries.',q:'Thakali thali',prompt:'Elegant Thakali thali in polished brass bowls, ghee, gundruk, buckwheat dhindo, mountain lodge interior, luxury food styling'},
 {id:'dhindo',n:'Dhindo & gundruk',origin:'Hills & mountains',d:'A thick millet or buckwheat porridge eaten with fermented leafy-green gundruk soup.',q:'dhindo gundruk',prompt:'Rustic bowl of buckwheat dhindo with gundruk soup and chilli pickle, clay kitchen, smoky light, authentic food photograph'},
 {id:'jujudhau',n:'Juju dhau',origin:'Bhaktapur',d:'“King curd”: rich sweet yoghurt set in clay pots. Buy it fresh in Bhaktapur.',q:'juju dhau Bhaktapur',prompt:'Clay pot of creamy juju dhau king curd on a Bhaktapur shop counter, brick backdrop, natural light, artisan food photograph'},
 {id:'thukpa',n:'Thukpa',origin:'Sherpa & Tibetan',d:'A hearty noodle soup that warms trekkers in the high teahouses.',q:'thukpa noodle soup',prompt:'Bowl of steaming thukpa noodle soup in a Himalayan teahouse, yak-dung stove, window with snowy peaks, cosy food photograph'},
 {id:'chiya',n:'Chiya',origin:'Nationwide',d:'Milky spiced tea, sold at every corner for a few rupees.',q:'Nepali milk tea chiya',prompt:'Glass of milky chiya being poured from height at a roadside tea stall, steam, morning street life, candid photograph'}
];

NE.COMMUNITIES = [
 {id:'newar',n:'Newar',region:'Kathmandu Valley, Bandipur',d:'Builders of the valley’s temples and cities, known for their jatras, metalwork, wood carving and food culture.',q:'Newar culture Bhaktapur',prompt:'Newar woodcarver at work on a temple strut in Bhaktapur, intricate carving, natural light, portrait of craftsmanship'},
 {id:'sherpa',n:'Sherpa',region:'Khumbu, Solukhumbu',d:'Buddhist mountain people of the Everest region, famed for mountaineering and monastery life.',q:'Sherpa village Khumbu',prompt:'Sherpa village of Khumjung with stone houses and green roofs below Ama Dablam, potato fields, prayer wheels, environmental portrait'},
 {id:'gurung',n:'Gurung',region:'Annapurna foothills',d:'Hill people of Ghandruk and Sikles, known for Gurkha service, Tamu Lhosar and village homestays.',q:'Ghandruk Gurung village',prompt:'Ghandruk Gurung village with slate roofs and stone paths, Annapurna South behind, villager in traditional dress, homestay travel photography'},
 {id:'magar',n:'Magar',region:'Mid-hills, west and central',d:'One of Nepal’s largest Indigenous peoples, with a rich tradition of folk dance and song.',q:'Magar village Nepal',prompt:'Magar village terraces on a mid-hill ridge at sunset, millet fields, families gathered, warm documentary photograph'},
 {id:'tharu',n:'Tharu',region:'Terai: Chitwan to Bardia',d:'Indigenous people of the lowland plains, known for mud-walled houses, stick dance and fishing traditions.',q:'Tharu village Chitwan',prompt:'Tharu house with painted mud walls in a Terai village near Chitwan, women in traditional dress, golden afternoon light, cultural photograph'},
 {id:'tamang',n:'Tamang',region:'Langtang, hills around Kathmandu',d:'Buddhist hill people known for damphu drum music and Sonam Lhosar.',q:'Tamang heritage trail',prompt:'Tamang elder playing a damphu drum in a Langtang village, prayer flags, stone houses, portrait'},
 {id:'rai',n:'Rai (Kirat)',region:'Eastern hills',d:'Rai communities of eastern Nepal have diverse languages, Sakela dance traditions and oral heritage. Limbu (Yakthung) has its own separate profile.',q:'Sakela dance Kirat',prompt:'Circle of Rai dancers performing Sakela in an eastern Nepal village, traditional attire, drums, joyful community photograph'},
 {id:'thakali-people',n:'Thakali',region:'Kali Gandaki valley',d:'Traders and innkeepers of the old salt route, famous for the Thakali kitchen.',q:'Marpha village Mustang',prompt:'Whitewashed Thakali houses and apple orchards of Marpha, Kali Gandaki valley, Nilgiri peak behind, travel photograph'},
 {id:'maithil',n:'Maithil',region:'Janakpur, eastern Terai',d:'Keepers of Mithila painting, Chhath and the Vivah Panchami festival.',q:'Mithila painting Janakpur',prompt:'Maithil woman painting a Mithila mural on a clay wall in Janakpur, bright natural pigments, detail of the artwork, cultural portrait'},
 {id:'chhetri',n:'Chhetri (Kshetri)',region:'Western and central hills; nationwide',d:'A major Khas-Arya community with Nepali-speaking heritage, regional food and dress traditions, and diverse contemporary livelihoods.',q:'Chhetri Nepali traditional clothing',prompt:'Illustrative Nepali hill attire: daura-suruwal and gunyu cholo; shared traditions, not a documentary portrait'}
];

NE.CLOTHING = [
 {id:'daura',n:'Daura-suruwal & Dhaka topi',who:'Men · national dress',d:'A tied, eight-string tunic over fitted trousers, worn with a waistcoat and the patterned Dhaka topi cap.',q:'daura suruwal dhaka topi',prompt:'Studio portrait of a man in Nepali daura-suruwal, waistcoat and Dhaka topi, neutral backdrop, soft fashion lighting, respectful'},
 {id:'gunyu',n:'Gunyu cholo',who:'Women · hills',d:'A wrapped sari-style skirt with a cross-tied blouse and patuka sash, worn at festivals and ceremonies.',q:'gunyu cholo Nepal',prompt:'Portrait of a Nepali woman in gunyu cholo with a patuka sash and gold jewellery, terraced hills behind, natural light'},
 {id:'haku',n:'Haku patasi',who:'Newar women',d:'A black sari with a red border, worn at Newar jatras and ceremonies.',q:'haku patasi Newar',prompt:'Newar women in black haku patasi with red borders carrying offerings during a jatra in Bhaktapur, documentary photograph'},
 {id:'bakkhu',n:'Bakkhu (chuba)',who:'Sherpa & Himalayan peoples',d:'A warm wrap-around robe tied at the waist. Women add a striped pangden apron.',q:'Sherpa traditional dress',prompt:'Sherpa woman in a chuba robe and striped pangden apron outside a stone house in Khumbu, Himalayan light, environmental portrait'},
 {id:'dhaka',n:'Dhaka fabric',who:'Weaving · Palpa & Terhathum',d:'A hand-loomed geometric textile used for topi caps, shawls and modern fashion.',q:'dhaka fabric weaving',prompt:'Close-up of hands weaving colourful geometric Dhaka fabric on a wooden loom, macro textile photography'},
 {id:'tharudress',n:'Tharu attire',who:'Tharu women',d:'Bright skirts, embroidered blouses and heavy silver jewellery, seen in Tharu stick dances.',q:'Tharu traditional dress',prompt:'Tharu women in bright embroidered traditional dress and silver jewellery performing a dance in a Terai village, motion, colour'}
];

NE.STATS = {
  arrivals:[[2018,1173072],[2019,1197191],[2020,230085],[2021,150962],[2022,614869],[2023,1014882],[2024,1147548],[2025,1158459]],
  markets2025:[['India',292438],['United States',112316],['China',58684],['United Kingdom',57545],['Bangladesh',49357],['Australia',37550],['Sri Lanka',30243],['Thailand',30227],['Germany',24763]],
  facts:[['8 of 14','8,000 m peaks in Nepal'],['4','UNESCO World Heritage inscriptions'],['US$623 m','Tourism earnings, 2024'],['59–8,849 m','Elevation range']],
  source:'Nepal Tourism Board / Ministry of Culture, Tourism & Civil Aviation, as reported Jan 2026'
};

NE.EDITORIAL = [
 {id:'ed-1',title:'Khumbu: monastery life and Himalayan stories',tag:'Festivals · Khumbu',dest:'everest',body:'Mani Rimdu falls on the tenth Tibetan lunar month, usually October or November. Public dance dates vary; consult the monastery and an experienced local guide for safe travel arrangements.',q:'Tengboche monastery'},
 {id:'ed-2',title:'A Newar food walk through Kathmandu Valley',tag:'Food · Heritage',dest:'bhaktapur',body:'Start with juju dhau near Nyatapola, try bara and chatamari in the side lanes, and finish with samay baji at a family-run bhojanalaya. Go late morning, when the potters are working in Pottery Square.',q:'Bhaktapur street food'},
 {id:'ed-3',title:'Responsible wildlife watching in Chitwan',tag:'Wildlife',dest:'chitwan',body:'Choose jeep or walking safaris with licensed naturalists, follow your naturalist’s wildlife-distance guidance, and skip elephant-back rides. Community-run Tharu homestays keep tourism income in the buffer-zone villages.',q:'Chitwan safari jeep'}
];

NE.TRIPS = {
 7:[['Days 1–2','Kathmandu: Durbar Square, Boudhanath, Swayambhunath'],['Days 3–4','Pokhara: lakeside, sunrise at Sarangkot'],['Days 5–7','Chitwan: safari, river and village walks']],
 12:[['Days 1–3','Kathmandu, Patan and Bhaktapur'],['Days 4–6','Pokhara and the Annapurna foothills'],['Days 7–9','Chitwan safari'],['Days 10–12','Lumbini, then fly out']],
 21:[['Days 1–3','Kathmandu, permits and gear'],['Days 4–17','Everest Base Camp trek, including the Lukla flights'],['Days 18–19','Chitwan'],['Days 20–21','Lumbini']]
};

NE.SECTION_PROMPTS = {
 hero:'Ultra-wide cinematic photograph of the Himalaya at golden hour from a ridge above Kathmandu Valley, prayer flags in the foreground catching light, layered blue ridgelines, low clouds in the valley, luxury tourism campaign, 21:9, no text',
 festivals:'Night-time festival scene in an old Newar square, thousands of oil lamps, marigold garlands, motion blur of dancers, rich crimson and gold palette, editorial photography',
 food:'Top-down luxury food spread of Nepali dishes in brass vessels on dark wood: dal bhat, momo, samay baji, sel roti, chiya, soft directional light',
 communities:'Respectful environmental portraits collage of Nepali people from mountain, hill and Terai communities in everyday settings, natural light, documentary style',
 clothing:'Fashion-editorial portrait of traditional Nepali textiles: Dhaka weave, haku patasi, daura-suruwal, against a carved Newar timber window',
 unesco:'Aerial drone photograph of Kathmandu Durbar Square at sunrise, pagoda roofs and courtyards, soft mist, heritage architecture',
 stories:'Traveller writing in a leather journal in a Himalayan teahouse, window view of snow peaks, warm lamplight, storytelling mood',
 stats:'Abstract topographic contour map of Nepal rendered in deep navy and gold lines, subtle glow, data visualisation background',
 auth:'Soft-focus Himalayan dawn with prayer flags, calm minimal composition with negative space on the left for a form, luxury travel campaign',
 dashboard:'Flat-lay of a travel planning desk: map of Nepal, passport, prayer beads, camera, Dhaka-fabric notebook, warm morning light'
};

;

NE.DESTINATIONS.push(...[{"id":"ghandruk","n":"Ghandruk","r":"Kaski · Annapurna foothills","lat":28.376,"lon":83.807,"elev":1940,"cat":["nature","culture"],"f":[["Region","Annapurna"],["Village","Ghandruk"],["Visit","Local museum"],["Travel","Confirm road and weather conditions"]],"see":["Gurung Museum and village lanes","Annapurna South views","Traditional stone houses and terraces"],"q":"Ghandruk Nepal","d":"A hillside village overlooking the Annapurna range, with local homestays and a museum of Gurung heritage. Ask before entering private property or photographing people."},{"id":"ilam","n":"Ilam","r":"Koshi · Eastern tea country","lat":26.911,"lon":87.928,"elev":1200,"cat":["nature","culture","food"],"f":[["Region","Koshi Province"],["Specialty","Orthodox tea"],["Nearby","Kanyam and Mai Pokhari"],["Travel","Check local road conditions"]],"see":["Kanyam tea gardens","Mai Pokhari wetland","Shree Antu viewpoint"],"q":"Ilam Nepal","d":"Eastern hill country with tea estates, market towns and forests. Visit a tea producer that welcomes guests and arrange local transport in advance."},{"id":"tansen","n":"Tansen (Palpa)","r":"Lumbini Province · Historic hill town","lat":27.866,"lon":83.546,"elev":1350,"cat":["culture","heritage"],"f":[["District","Palpa"],["Craft","Dhaka weaving"],["Landmark","Tansen Durbar"],["Nearby","Rani Mahal"]],"see":["Tansen Durbar and historic bazaar","Srinagar hill viewpoint","Rani Mahal on the Kali Gandaki"],"q":"Tansen Nepal","d":"A historic hill market town with Newar architecture, textile shops and metalcraft. Explore on foot with local advice and check transport to Rani Mahal separately."}]);
NE.FOODS.push(...[{"id":"dhikri","n":"Dhikri","origin":"Tharu · Terai","d":"Steamed rice-flour dumplings prepared in different shapes, especially for festivals such as Maghi. Often enjoyed with savory accompaniments.","q":"Dhikri Tharu Nepal"},{"id":"chatamari","n":"Chatamari","origin":"Newar · Kathmandu Valley","d":"A rice-flour crepe served plain or with seasoned vegetable, egg or meat toppings, with variations across Newar kitchens.","q":"Chatamari Newar food"}]);
NE.COMMUNITIES.push({"id":"limbu","n":"Limbu (Yakthung)","region":"Eastern hills","d":"A distinct Indigenous community with Yakthung language heritage, Mundhum oral traditions, weaving and music. Families live across Nepal and the diaspora.","q":"Limbu people Nepal"});
 
NE.installCulture = function(ctx){
 const {V, $, $$, esc, main, MONTHS, JOURNEYS, dest, head, ph, card, detailURL, titleLink, favBtn, saveBtn, cardPreview, after, hotelLinks} = ctx;




const DETAIL_GROUPS = {
 destination: ['Destinations','destinations',NE.DESTINATIONS], unesco:['UNESCO heritage','heritage',NE.UNESCO],
 festival:['Festivals','festivals',NE.FESTIVALS], food:['Traditional foods','food',NE.FOODS],
 community:['Ethnic communities','communities',NE.COMMUNITIES], clothing:['Traditional clothing','clothing',NE.CLOTHING],
 story:['Travel stories','stories',NE.EDITORIAL]
};
 
const VIDEOS = {
"ghandruk":{"id":"AoO9a9iUKRM","title":"Ghandruk Village Vlog · Parikrama","start":0,"context":false},
"ilam":{"id":"eeYWQiwhUeY","title":"Trying local food & drinks in Ilam, Nepal · Tim Tense","start":3915,"context":true},
"tansen":{"id":"vyldmkCh9kY","title":"Tansen PALPA · Hemanta Rai Official","start":0,"context":false},
"dhikri":{"id":"sQelGE7TncI","title":"Dhikri · LI-BIRD community recipe","start":0,"context":false},
"chatamari":{"id":"72GqfhCyl8M","title":"Chatamari · Yummy Food World","start":0,"context":false},
"limbu":{"id":"P4zSBeYKJbw","title":"The Samsogha Mundhum · Jhuma Limbu","start":0,"context":true},

  chhetri:{id:'ylElUsUJtro',title:'Traditional Dresses of Nepali Communities · Prakash Chhetry',start:0,context:true,story:'Filmed at the sixth Asian Rural Tourism Festival in Kakarvitta, this cultural presentation includes Chhetri clothing alongside the traditional dress of other communities. It offers a visual comparison of attire; the written Chhetri profile provides the community-specific history, food and language. English audio and captions are not verified.'},
  "kathmandu": {
    "id": "1yT154rlGUA",
    "title": "Magical First Day in Kathmandu · Flora and Note",
    "start": 0
  },
  "patan": {
    "id": "9o1Z96hRhDo",
    "title": "Patan Nepal Walking Tour · Shopping Street to Durbar Square",
    "start": 0
  },
  "bhaktapur": {
    "id": "D96VkohreQk",
    "title": "Bhaktapur: heritage, pottery and Newar food · Hop On The Map",
    "start": 0
  },
  "everest": {
    "id": "wsutzqbRIJM",
    "title": "Everest Base Camp trek documentary · Magical Nepal",
    "start": 0
  },
  "pokhara": {
    "id": "Sss_HnDk14A",
    "title": "Pokhara travel guide · Ghumakkad Diary",
    "start": 0
  },
  "annapurna": {
    "id": "w0Xrn5a5b1g",
    "title": "A Journey to Nepal’s Most Beautiful Trek · Annapurna Base Camp",
    "start": 0
  },
  "mustang": {
    "id": "Dm-nn0dwY38",
    "title": "Kingdom of Lo Manthang · TRAVERART",
    "start": 0
  },
  "muktinath": {
    "id": "WRpZVeCiipE",
    "title": "Muktinath Nepal · Journeys With Shan",
    "start": 0
  },
  "langtang": {
    "id": "ukDiXudtnlM",
    "title": "Nepal’s Hidden Valley: Langtang documentary · Drew & Isabelle",
    "start": 0
  },
  "chitwan": {
    "id": "AFiiWtyUKIw",
    "title": "Nepal Safari Adventure: Chitwan National Park and Tharu Culture",
    "start": 0
  },
  "bardia": {
    "id": "8YWIG0KDQC8",
    "title": "Bardiya National Park jungle safari · BIMOCHAN",
    "start": 0
  },
  "lumbini": {
    "id": "Yumt5RsTyzY",
    "title": "Lumbini sacred garden and international monasteries · Tim Tense",
    "start": 3783,
    "end": 5087
  },
  "janakpur": {
    "id": "1hcapCsaVJA",
    "title": "Janaki Mandir and Janakpur Yatra vlog",
    "start": 0
  },
  "rara": {
    "id": "ChpIlc8bqko",
    "title": "Rara Lake travel guide · Hemanta Rai",
    "start": 0
  },
  "bandipur": {
    "id": "v5SbkV2KVpU",
    "title": "Bandipur heritage streets · Walk In Progress 4K (natural sound, no commentary)",
    "start": 687,
    "end": 2202
  },
  "u-kv": {
    "id": "0sGEz7tQWPg",
    "title": "7 UNESCO World Heritage Sites of Kathmandu Valley · Nepal Tourism TV",
    "start": 0
  },
  "u-sag": {
    "id": "xYq5gj_iMt8",
    "title": "Sagarmatha National Park · UNESCO/NHK",
    "start": 0
  },
  "u-chi": {
    "id": "_5Rwt12xnyo",
    "title": "Wildlife Abounds in Chitwan National Park · Natural Habitat Adventures",
    "start": 0
  },
  "u-lum": {
    "id": "rsDpDvuXGjo",
    "title": "Towards a sustainable Lumbini, the birthplace of Lord Buddha · UNESCO",
    "start": 0
  },
  "dashain": {
    "id": "H8AIMt-l_Iw",
    "title": "Living Dashain with my Nepali family",
    "start": 0
  },
  "tihar": {
    "id": "pYflrMhxERU",
    "title": "Celebrating Tihar in Kathmandu",
    "start": 0
  },
  "holi": {
    "id": "1RUKoR4vtac",
    "title": "Holi celebration in Nepal",
    "start": 0
  },
  "indra": {
    "id": "oc_3r2c4FFQ",
    "title": "Indra Jatra festival vlog",
    "start": 0
  },
  "bisket": {
    "id": "Cohbiz2lOQI",
    "title": "Bisket Jatra · Nepal Tourism Board",
    "start": 0
  },
  "teej": {
    "id": "eao9o3gIo6c",
    "title": "Pashupatinath Teej Festival 2026",
    "start": 0
  },
  "chhath": {
    "id": "npVcvqN9r_E",
    "title": "Janakpur’s Chhath Festival celebration",
    "start": 0
  },
  "buddha": {
    "id": "Qp3OdEp7UeA",
    "title": "Buddha Jayanti in Lumbini",
    "start": 0
  },
  "losar": {
    "id": "AzjE1sIjhfk",
    "title": "Gyalpo Lhosar · Nepalese Sherpa New Year",
    "start": 0
  },
  "mani": {
    "id": "xChXucl3Icc",
    "title": "Mani Rimdu Festival in Tengboche, Nepal",
    "start": 0
  },
  "tiji": {
    "id": "dqvxwkBoMWY",
    "title": "Tiji Festival in Lo Manthang · nepāla360",
    "start": 0
  },
  "shivaratri": {
    "id": "J4mtdNHdi_Q",
    "title": "Devotees offer prayers at Pashupatinath on Maha Shivaratri",
    "start": 0
  },
  "dalbhat": {
    "id": "Gh6nRPk9UiM",
    "title": "Authentic Nepali thali · PrashantCooks",
    "start": 0
  },
  "momo": {
    "id": "f3fVkkK5zog",
    "title": "Newari-style momo · Chef Suni",
    "start": 0
  },
  "selroti": {
    "id": "N8DvAP54Pho",
    "title": "Sel Roti · Project Food Nepal",
    "start": 0
  },
  "samaybaji": {
    "id": "jKB9Wf1zzDI",
    "title": "Samay Baji | Nepali Food Recipe · Anup Kitchen",
    "start": 0
  },
  "yomari": {
    "id": "de33NMp_8pE",
    "title": "Traditional Newari Yomari Recipe · Gharko Mitho Khana",
    "start": 0
  },
  "thakali": {
    "id": "MLvK-9pVv0c",
    "title": "Thakali Khana Set Recipe · Balkrishna Cooking",
    "start": 0
  },
  "dhindo": {
    "id": "9qnMNTn0ijU",
    "title": "Dhido and gundruk · Chef Suni",
    "start": 0
  },
  "jujudhau": {
    "id": "cvViQLGgiGs",
    "title": "Homemade JuJu Dhau Recipe · King of Yogurt",
    "start": 0
  },
  "thukpa": {
    "id": "j8MBuFxYpgA",
    "title": "Nepali-style thukpa · Chef Suni",
    "start": 0
  },
  "chiya": {
    "id": "LO0k9rmKneI",
    "title": "Nepali milk tea · Yummy Food World",
    "start": 0
  },
  "newar": {
    "id": "Dx6TaUz7oHM",
    "title": "The Essence of Newa · Niti Shah",
    "start": 0
  },
  "sherpa": {
    "id": "B-G-H_u9_LQ",
    "title": "Land of the Sherpas · Life Under Mount Everest",
    "start": 0
  },
  "gurung": {
    "id": "6wBXc30wcbY",
    "title": "Cultures of the Himalayas: Gurung people · TRAVERART",
    "start": 0
  },
  "magar": {
    "id": "VH3TxR5CRxs",
    "title": "Magar traditional clothing and ornaments · Suraj Magar",
    "start": 0
  },
  "tharu": {
    "id": "lQqE9CHt_Gw",
    "title": "Tharu Community of Dang · Niti Shah",
    "start": 0
  },
  "tamang": {
    "id": "YQhVysIe_wI",
    "title": "Tamang identity, tradition and cultural grandeur",
    "start": 0
  },
  "rai": {
    "id": "2cvapmRoT6U",
    "title": "Kirat history · Rai, Limbu, Yakkha and Sunwar",
    "start": 0
  },
  "thakali-people": {
    "id": "BHWr-J2kypU",
    "title": "Thakali of Thak Khola · Niti Shah",
    "start": 0
  },
  "maithil": {
    "id": "kx3NEfO_ZNw",
    "title": "Maithils of Janakpur · Niti Shah",
    "start": 0
  },
  "daura": {
    "id": "9pwlgCKw0_A",
    "title": "How to wear Daura Suruwal · janak creation",
    "start": 0
  },
  "gunyu": {
    "id": "k2hwUyLUOig",
    "title": "Gunyo Choli cultural ceremony · Sabiya Subba",
    "start": 0
  },
  "haku": {
    "id": "CWb8Pe2Pmwo",
    "title": "Making Haku Patasi Saree and Wearing Newari Dress",
    "start": 0
  },
  "bakkhu": {
    "id": "ESyK2BtdZ6s",
    "title": "Sherpa Traditional Costumes · Sherpa language",
    "start": 0
  },
  "dhaka": {
    "id": "EfZaTeNUtbY",
    "title": "How handwoven Dhaka fabric in Nepal is made",
    "start": 0
  },
  "tharudress": {
    "id": "hgsko4YDppQ",
    "title": "Wearing Traditional Tharu Dress · Cultural Vlog",
    "start": 0
  }
};
const STORY_FILMS = {
 'ed-1':{id:'gL0HQ8IoT4M',title:'Trek to Everest Base Camp · Travel Our World',start:541,end:1790,story:'Follow Martin’s journey through the Khumbu, from Tengboche Monastery to the villages and mountain landscapes beyond. The film gives context to the Buddhist heritage and community life of the region; it is not footage of the Mani Rimdu festival itself. The festival has its own page.'},
 'ed-2':{id:'NDcwniy4NYs',title:'Ultimate Nepal Street Food · Carrie Chen',start:0,end:1392,story:'A food-market journey through Kathmandu introduces momo, Newar bara and sweet yomari. Meet the everyday food culture of the valley through its vendors and kitchens. The film takes place in Kathmandu rather than specifically in Bhaktapur.'},
 'ed-3':{id:'wzlIuiuF9XQ',title:'We Found Wild Rhinos in the Jungle · Global Travel Stories',start:0,end:1516,story:'Discover the connection between the Tharu communities and Chitwan’s forest and river habitats. The selected chapters introduce village life, cultural dance and the park’s remarkable wildlife. This is a travel account, not an endorsement of every animal encounter shown; responsible viewing respects wildlife distance.'}
};
Object.assign(VIDEOS,STORY_FILMS);
VIDEOS.yomari={id:'de33NMp_8pE',title:'Traditional Newari Yomari Recipe · Gharko Mitho Khana',start:0,story:'Yomari is a rice-flour dumpling associated with the Newar harvest celebration Yomari Punhi. This recipe demonstrates the dough, pointed shape and sweet chaku or khuwa fillings, connecting a family kitchen tradition to the festival.'};
function filmDuration(v){const seconds=v.end-(v.start||0);return Math.floor(seconds/60)+'m '+String(seconds%60).padStart(2,'0')+'s';}
function filmStory(v){return v?.story?'<div class="film-story"><span class="eyebrow">The story behind the film</span><p>'+esc(v.story)+'</p></div>':'';}

const DETAILS = {
 kathmandu:'Nepal’s capital sits within a valley of historic settlements. Its markets, courtyards and sacred buildings reveal the coexistence of Hindu and Buddhist traditions. The old city is a good starting point for learning about Newar architecture and craftsmanship.',
 patan:'Also called Lalitpur, Patan developed as a center of art, architecture and religious life. Its palace square combines brick buildings, carved timber and stone temples; the museum helps visitors understand the work of generations of artisans.',
 bhaktapur:'Bhaktapur preserves the atmosphere of a historic Newar city through its brick lanes, communal squares and traditional craft workshops. Pottery and woodcarving remain visible parts of daily life, while its food traditions include sweet juju dhau.',
 everest:'The Khumbu region is the homeland of Sherpa communities and contains some of the highest mountain landscapes on Earth. Villages, Buddhist monasteries and glaciers are central to its identity. High-altitude travel requires professional planning and appropriate safety precautions.',
 pokhara:'Pokhara is a lakeside city at the foot of the Annapurna range. Phewa Lake and views of Machhapuchhre are particularly recognizable. Its museums, old bazaar and peaceful lakeside neighborhoods make it more than a gateway to the mountains.',
 annapurna:'The Annapurna region spans forested foothills, farming villages and alpine landscapes. Local communities and teahouses form part of the region’s living heritage. The sanctuary is surrounded by major Himalayan peaks.',
 mustang:'Upper Mustang lies in the Himalayan rain shadow. Its dry cliffs, walled settlements and Buddhist monasteries reflect centuries of cross-Himalayan trade and cultural exchange. Lo Manthang remains a major historic center.',
 muktinath:'Muktinath is a sacred destination for Hindu and Buddhist pilgrims. Its water spouts and the nearby Jwala Mai shrine are important features of the temple complex. The surrounding valley is known for its dramatic dry mountain scenery.',
 langtang:'Langtang combines alpine meadows, forests and glacial landscapes north of Kathmandu. Tamang communities and Buddhist traditions shape the villages of the valley, including Kyanjin Gompa.',
 chitwan:'Chitwan protects riverine forest, grasslands and wetlands in the southern plains. The park is internationally known for conservation of the greater one-horned rhinoceros and other wildlife. Visitors should respect park rules and observe animals at a safe distance with authorized guides.',
 bardia:'Bardiya National Park protects a broad lowland ecosystem of forest, rivers and open grasslands. It is an important habitat for tigers, rhinos and other species. Wildlife sightings vary and responsible viewing prioritizes animal welfare.',
 lumbini:'Lumbini is recognized as the birthplace of Siddhartha Gautama, the Buddha. The archaeological remains around Maya Devi Temple and the Ashoka Pillar connect the Sacred Garden to centuries of pilgrimage. Monasteries from many countries reflect its international significance.',
 janakpur:'Janakpur is closely associated with Mithila culture and the story of Sita in the Ramayana. Janaki Mandir, sacred ponds, festivals and Mithila painting give the city its distinctive cultural identity.',
 rara:'Rara Lake is a remote mountain lake within a protected landscape in western Nepal. Conifer forests and seasonal colors frame the water. Conservation matters in this sensitive ecosystem, so visitors should follow park guidance.',
 bandipur:'Bandipur’s historic bazaar preserves traditional Newar houses on a ridge above the Marsyangdi valley. Formerly a trading settlement, the town is known for its pedestrian streets, views and small guesthouses.',
 dalbhat:'A typical plate brings together rice, lentils, vegetables and achar. Ingredients and seasoning vary by household and region; the combination is an everyday staple rather than a single fixed recipe.',
 momo:'Momos are dumplings with many regional variations. Steamed and pan-fried versions are common, alongside jhol momo served with a flavorful broth. Fillings may include vegetables or meat.',
 samaybaji:'This ceremonial assortment is associated with Newar festivals and gatherings. Beaten rice is accompanied by contrasting textures and flavors, including roasted beans, spiced dishes and pickles. The exact platter varies by family and occasion.',
 yomari:'The distinctive pointed dumpling is made from rice flour. Sweet fillings often include chaku, a concentrated molasses-like sweetener, with sesame, or khuwa. It is particularly associated with Yomari Punhi.',
 selroti:'Sel roti is a ring-shaped rice bread, crisp on the outside and slightly soft inside. Families often share it during festivals and visits, alongside tea or savory accompaniments.',
 thakali:'Thakali meals combine rice or other grains with lentils, greens, curry and pickles. The tradition reflects the foodways of the Kali Gandaki region, and many restaurants across Nepal now serve their own versions.',
 dhindo:'Dhindo is a thick grain-based staple with a soft, dense texture. Millet, maize or buckwheat are commonly used. Gundruk, a preserved leafy vegetable, brings a distinctive sour flavor to the meal.',
 jujudhau:'The name means king curd. This sweet, rich yogurt is associated with Bhaktapur, where clay vessels help create its characteristic texture. Traditional shops sell it as a dessert or snack.',
 thukpa:'Thukpa is a noodle soup with Himalayan roots. Vegetables, herbs and optional meat are served in a warm broth; recipes differ across Nepal and neighboring regions.',
 chiya:'Chiya is a familiar part of Nepali hospitality. Milk tea is commonly flavored with spices such as ginger or cardamom, although many households prefer a simpler preparation. Tea shops are everyday gathering places.',
 newar:'Newar communities have longstanding connections to the Kathmandu Valley and its historic urban settlements. Nepal Bhasa, religious processions, music, craft traditions and distinctive foodways are important parts of Newar heritage. Practices differ among families and localities.',
 sherpa:'Sherpa communities have deep roots in the eastern Himalaya, particularly Solu and Khumbu. Tibetan Buddhist institutions, Sherpa language and local festivals are important cultural traditions. Modern Sherpa life is diverse, extending well beyond tourism and mountaineering.',
 gurung:'Gurung, or Tamu, communities are strongly associated with the central hills and Annapurna region. Languages, music, dance and Tamu Lhosar are important expressions of heritage, with practices varying from village to village.',
 magar:'Magar communities live in many parts of Nepal, particularly the central and western hills. Magar languages, oral traditions, songs and dances reflect diverse local histories. Modern livelihoods and customs vary widely.',
 tharu:'Tharu communities have longstanding ties to Nepal’s Terai plains. Their languages, regional dress, agriculture, art and dance traditions vary across the lowlands. Maghi is an important occasion for many Tharu families.',
 tamang:'Tamang communities are associated with the hills surrounding Kathmandu and the central Himalayan region. Damphu music, Sonam Lhosar, Tamang language and Buddhist traditions are well-known parts of their cultural heritage.',
 rai:'Rai and Limbu are distinct peoples within the wider Kirat cultural landscape of eastern Nepal. Their languages, oral traditions and festivals are diverse; Sakela is associated particularly with Rai communities, while Limbu traditions include their own ceremonies and script.',
 'thakali-people':'Thakali communities have historic roots in the Thak Khola area along the Kali Gandaki. Trade, hospitality and local cuisine are important aspects of their heritage. Marpha and neighboring settlements offer examples of the region’s architecture and agriculture.',
 maithil:'Maithil communities are connected to the wider Mithila region of Nepal and India. Maithili language, festivals and painting traditions are important cultural expressions. In Janakpur, Mithila art remains a living creative practice.',
};
const DETAIL_SOURCE={destination:'https://ntb.gov.np/en',unesco:'https://whc.unesco.org/en/statesparties/np',festival:'https://www.pashupati.gov.np/festivals/',food:'https://ntb.gov.np/en/plan-your-trip/about-nepal/culture',community:'https://ntb.gov.np/en/plan-your-trip/about-nepal/people',clothing:'https://uk.nepalembassy.gov.np/pages/culture-and-society-of-nepal/',story:'https://ntb.gov.np/en'};
const CULTURE_GUIDE = {"kathmandu": ["Historic palace squares, Buddhist stupas and Hindu temples make the capital a center of living heritage.", "Momo, Newar bara, samay baji and street-side chiya.", "Indra Jatra, Dashain, Tihar and Buddha Jayanti.", "Nepali and Nepal Bhasa (Newar); many other languages are spoken."], "patan": ["Krishna Mandir, the palace museum and generations of metal and wood artisans distinguish Lalitpur.", "Newar choila, bara, chatamari and beaten rice.", "Rato Machhindranath Jatra, local Buddhist processions and Tihar.", "Nepal Bhasa and Nepali, among others."], "bhaktapur": ["Brick lanes, Nyatapola Temple, pottery and carved windows preserve a distinctive urban heritage.", "Juju dhau, samay baji, bara and yomari.", "Bisket Jatra, Gai Jatra and Yomari Punhi.", "Nepal Bhasa and Nepali."], "everest": ["Sagarmatha, glaciers, Sherpa villages and Buddhist monasteries define the Khumbu landscape.", "Thukpa, potato dishes, Tibetan-style bread and tea.", "Mani Rimdu, Gyalpo Losar and Dumje in Sherpa communities.", "Sherpa and Nepali; English is used in tourism."], "pokhara": ["Phewa Lake, Machhapuchhre views and the old bazaar sit between lakes and foothills.", "Dal bhat, freshwater fish, momo and Gurung or Thakali dishes.", "Tamu Lhosar, Dashain, Tihar and local temple celebrations.", "Nepali, Gurung (Tamu Kyi) and other community languages."], "annapurna": ["A varied landscape of terraced foothills, forest and high mountain sanctuaries.", "Dal bhat, millet dishes, local vegetables and teahouse soups.", "Tamu Lhosar in Gurung villages, and other local festivals.", "Gurung, Magar, Nepali and other regional languages."], "mustang": ["Lo Manthang, ancient monasteries and wind-carved cliffs reflect trans-Himalayan history.", "Buckwheat, barley, noodle soups and dried apple products.", "Tiji and Losar, with monastery ceremonies.", "Lowa (Lo dialects of Tibetan), Nepali and other local varieties."], "muktinath": ["A pilgrimage site shared by Hindu and Buddhist traditions, known for its water spouts and sacred flame.", "Thakali meals, buckwheat dishes and apples from the Kali Gandaki region.", "Janai Purnima pilgrimage, Dashain and regional Buddhist observances.", "Nepali, local Tibetan-related varieties and Thakali in the wider district."], "langtang": ["Glacial valleys, forests, Kyanjin Gompa and Tamang heritage create a distinctive landscape.", "Yak cheese, potato dishes, dal bhat and noodle soup.", "Sonam Lhosar and Buddhist monastery ceremonies.", "Tamang, Nepali and Tibetan-related varieties in some villages."], "chitwan": ["Riverine forest and grasslands shelter rhinos, deer and diverse birdlife.", "Tharu dhikri, ghonghi in some households, fish and rice meals.", "Maghi, Jitiya in some communities and Tharu cultural dances.", "Tharu varieties, Nepali and other Terai languages."], "bardia": ["The Karnali floodplain and sal forests protect important wildlife habitat.", "Tharu rice dishes, dhikri, seasonal fish and vegetables.", "Maghi and local Tharu celebrations.", "Tharu varieties, Nepali and other local languages."], "lumbini": ["Maya Devi Temple, Ashoka Pillar and international monasteries connect the site to Buddhist history.", "Terai rice and lentil dishes, roti and seasonal sweets.", "Buddha Jayanti and monastery observances; nearby communities also celebrate Hindu festivals.", "Nepali, Awadhi, Bhojpuri and other languages; pilgrims speak many languages."], "janakpur": ["Janaki Mandir, sacred ponds and Mithila art make the city a major cultural center.", "Dahi-chura, tarua, sweets, rice and lentil dishes.", "Vivah Panchami, Chhath, Ram Navami and Holi.", "Maithili and Nepali; Hindi is also understood by many."], "rara": ["Nepal’s largest lake lies among conifer forests and protected mountain landscapes.", "Local grains, beans, potatoes and seasonal vegetables.", "Dashain, Tihar and local Deuda song and dance traditions in the wider Karnali region.", "Nepali and regional Khas speech varieties."], "bandipur": ["A preserved hilltop trading town with Newar houses and a pedestrian bazaar.", "Newar snacks, dal bhat, local vegetables and tea.", "Indra Jatra traditions, Dashain, Tihar and local community festivals.", "Nepali, Nepal Bhasa, Magar and Gurung in the wider area."], "newar": ["Urban craftsmanship, shared courtyards, music and both Hindu and Buddhist traditions.", "Samay baji, yomari, bara, choila and juju dhau.", "Indra Jatra, Bisket Jatra, Mha Puja and Yomari Punhi.", "Nepal Bhasa (Newar language); many also speak Nepali."], "sherpa": ["Mountain communities with monastery traditions, weaving and a long history of trade and guiding.", "Thukpa, shapta-style dishes, potatoes and butter tea.", "Gyalpo Losar, Mani Rimdu and Dumje.", "Sherpa, a Tibetic language; Nepali is also common."], "gurung": ["Tamu village traditions, Rodhi social gatherings, music and collective dances.", "Dal bhat, millet foods, seasonal greens and sel roti.", "Tamu Lhosar and local community ceremonies; other festivals vary.", "Gurung (Tamu Kyi) and Nepali."], "magar": ["A diverse Indigenous people with regional music, dance and oral traditions, including Sorathi and Kaura.", "Millet, maize, rice, beans, greens and regional dishes.", "Maghe Sankranti is important in many Magar communities; other celebrations vary.", "Magar Dhut, Kham and other Magar language varieties, as well as Nepali."], "tharu": ["Indigenous Terai communities with distinctive house decoration, agricultural traditions and dance.", "Dhikri (steamed rice-flour food), rice, fish and regional vegetable dishes.", "Maghi, Jitiya in some communities and local harvest observances.", "Several Tharu language varieties, plus Nepali and other regional languages."], "tamang": ["Damphu drum music, Tamang Selo songs, oral history and Buddhist traditions.", "Grain dishes, potatoes, vegetables and noodles in some regions.", "Sonam Lhosar and local Buddhist ceremonies.", "Tamang varieties and Nepali."], "rai": ["Rai and Limbu are distinct Kirat peoples with diverse oral traditions, music and ritual practices.", "Millet, rice, seasonal greens and regional foods such as kinema.", "Rai Sakela (Udhauli and Ubhauli); Limbu Chasok Tangnam is a distinct harvest festival.", "Many Rai languages, such as Bantawa and Chamling; Limbu (Yakthungpan) and Nepali."], "thakali-people": ["Thak Khola trading heritage, whitewashed settlements, hospitality and cuisine.", "Thakali khana, buckwheat, gundruk and apple products.", "Lha Phewa, a periodic Thakali ritual festival, and other regional celebrations.", "Thakali (Tamhaang varieties) and Nepali."], "maithil": ["Mithila painting, Maithili literature, ritual art and family ceremonies.", "Dahi-chura, tarua, rice, dal, and sweets such as thekua.", "Chhath, Vivah Panchami, Sama Chakeva and Holi.", "Maithili, alongside Nepali and other regional languages."], "dalbhat": ["An everyday meal with rice and lentil soup; side dishes change with region and season.", "Rice, dal, greens, curry and achar; optional meat or other sides.", "Everyday lunches and family meals; also served at gatherings.", "Dal means lentils and bhat means cooked rice in Nepali."], "momo": ["A versatile dumpling found in homes, cafes and street stalls.", "Dough filled with vegetables or meat, served steamed or fried with achar; jhol versions include broth.", "An everyday snack or shared meal rather than one specific festival food.", "Commonly called momo in Nepali; the dish has Himalayan connections."], "samaybaji": ["A ceremonial Newar platter combining contrasting tastes and textures.", "Chiura, black soybeans, choila, egg, ginger, greens and pickles; versions vary.", "Jatras, family ceremonies and religious feasts.", "The name belongs to Nepal Bhasa food traditions."], "yomari": ["A pointed steamed sweet associated with the rice harvest and Newar heritage.", "Rice-flour shell filled with chaku and sesame or khuwa.", "Yomari Punhi, traditionally observed on a full moon in winter.", "Yomari is a Nepal Bhasa name."], "selroti": ["A ring-shaped rice bread, associated with hospitality and festive home cooking.", "Rice batter, sugar and oil; often served with tea or savory sides.", "Tihar, Dashain, weddings and family visits.", "Sel roti is the common Nepali name."], "thakali": ["A carefully balanced set meal rooted in Kali Gandaki food culture.", "Rice, dal, greens, gundruk, curry, ghee and achar; individual menus differ.", "Everyday meals and hospitality, not limited to one festival.", "The name refers to the Thakali community; menus often use Nepali."], "dhindo": ["A dense, soft grain staple with a distinctive texture.", "Millet, maize or buckwheat flour; served with gundruk soup, greens or achar.", "Common in everyday hill meals; seasonal accompaniments vary.", "Dhindo and gundruk are familiar Nepali food terms."], "jujudhau": ["Bhaktapur’s celebrated sweet yogurt, traditionally set in earthen vessels.", "Milk and starter culture, often sweetened; clay pots help shape its texture.", "Newar feasts, family gatherings and everyday dessert.", "Juju dhau means king curd in Nepal Bhasa."], "thukpa": ["A comforting noodle soup with Tibetan and Himalayan roots.", "Noodles, broth, vegetables, herbs and optional meat.", "Everyday meals, especially in colder regions; not tied to a single festival.", "Thukpa is a Tibetan-derived food name used in Nepal."], "chiya": ["An everyday expression of hospitality, shared in homes and tea shops.", "Tea leaves, milk, water and optional sugar, ginger or cardamom.", "Daily visits, conversations and family gatherings.", "Chiya is the Nepali word for tea."], "u-kv": ["Seven monument zones preserve palace squares, temples and stupas.", "Newar ceremonial foods and local snacks.", "Indra Jatra, Bisket Jatra, Buddha Jayanti and other local observances.", "Nepal Bhasa, Nepali and many other languages."], "u-sag": ["High Himalayan ecosystems and Sherpa cultural landscapes surround Everest.", "Potatoes, noodles, soups and tea.", "Mani Rimdu, Dumje and Gyalpo Losar.", "Sherpa and Nepali."], "u-chi": ["Protected grasslands, wetlands and forests are vital to rhino conservation.", "Tharu dishes and Terai rice meals in neighboring villages.", "Maghi and local Tharu celebrations outside the park.", "Tharu varieties, Nepali and other languages."], "u-lum": ["Archaeological remains and the Ashoka Pillar mark a sacred Buddhist pilgrimage site.", "Terai meals and diverse monastery or visitor cuisines.", "Buddha Jayanti and prayer ceremonies.", "Awadhi, Bhojpuri, Nepali and many pilgrim languages."], "dashain": ["A major Hindu festival honoring Durga and family ties.", "Family feasts, rice dishes and sel roti.", "Elders give tika, jamara and blessings; practices differ.", "Nepali and many community languages."], "tihar": ["A festival of lights and family relationships.", "Sel roti, sweets and fruit offerings.", "Diyas, rangoli, Deusi-Bhailo, Kukur Tihar and Bhai Tika; Newar Mha Puja has its own significance.", "Nepali, Nepal Bhasa and others."], "holi": ["A spring festival celebrating color and renewal.", "Sweets, snacks and shared festive meals.", "Colored powders, music and community gatherings; dates vary by region.", "Nepali, Maithili, Bhojpuri and others."], "indra": ["A Kathmandu Valley jatra with the Kumari procession and masked dances.", "Newar festive dishes such as samay baji.", "Lakhe dances, chariots and ritual displays.", "Nepal Bhasa and Nepali."], "bisket": ["Bhaktapur’s spring New Year jatra centers on ritual chariots and neighborhood traditions.", "Newar feasts, beaten rice and local snacks.", "Chariot processions and ceremonial pole rituals.", "Nepal Bhasa and Nepali."], "losar": ["New Year celebrations are distinct among Gurung, Tamang, Sherpa and other Himalayan peoples.", "Festive breads, dumplings and regional meals.", "Family gatherings, blessings, music and fresh prayer flags in some traditions.", "Gurung, Tamang, Sherpa and other community languages."], "buddha": ["A Buddhist observance commemorating the Buddha.", "Offerings and vegetarian meals are common in some settings.", "Prayers, lamps, processions and monastery gatherings.", "Nepali and many Buddhist liturgical and community languages."], "teej": ["A Hindu festival associated with devotion to Shiva and Parvati and women's gatherings.", "Dar feasts before observances; customs vary.", "Red clothing, songs, dance and prayers. Participation and fasting are personal choices.", "Nepali and other local languages."], "chhath": ["A sun-centered devotional festival particularly important in Mithila and the Terai.", "Thekua, fruit and other ritual offerings.", "Family prayers and offerings to the setting and rising sun.", "Maithili, Bhojpuri, Nepali and others."], "mani": ["A Sherpa Buddhist monastery festival featuring ritual performance.", "Regional breads, soups and tea in nearby settlements.", "Prayers, blessings and masked cham dances.", "Sherpa and Tibetan liturgical traditions."], "tiji": ["A monastery festival in Lo Manthang with ritual dances and community participation.", "Barley, buckwheat and local festive foods.", "Masked performances and prayers following local Buddhist traditions.", "Lowa and Tibetan liturgical traditions."], "shivaratri": ["A Hindu festival dedicated to Shiva, with Pashupatinath as an important gathering place.", "Fruit, milk and other offerings; customs differ.", "Temple worship, chanting and overnight prayers.", "Nepali, Sanskrit in liturgy and other community languages."], "daura": ["The tied tunic, fitted trousers and topi form a recognizable Nepali formal ensemble.", "Food is not specific to this clothing tradition.", "Formal events, weddings and cultural occasions.", "Nepali clothing terms; worn by people of diverse backgrounds."], "gunyu": ["A wrapped garment, blouse and sash associated with Nepali hill dress traditions.", "No single food is specific to this dress.", "Family ceremonies, festivals and cultural events.", "Nepali garment names; regional variations occur."], "haku": ["The black fabric and red edging distinguish a familiar Newar textile tradition.", "Newar feasts such as samay baji may accompany events.", "Jatras, cultural gatherings and ceremonies.", "Nepal Bhasa and Nepali."], "bakkhu": ["A wrap robe suited to Himalayan climates, with varied fabrics and accessories.", "Himalayan meals such as thukpa are part of the wider context.", "Losar, family ceremonies and cultural gatherings.", "Sherpa and other Tibetic languages; garment names vary."], "dhaka": ["Geometric woven patterns are used in caps, shawls and other clothing.", "No single dish is associated with the fabric itself.", "Formal dress, ceremonies and cultural events.", "Dhaka is a familiar textile term in Nepali."], "tharudress": ["Regional Tharu dress traditions feature varied textiles, ornaments and styles.", "Tharu foods such as dhikri may be served at gatherings.", "Maghi, dances and community events; regional styles differ.", "Tharu language varieties and Nepali."], "ed-1": ["Tengboche’s religious festival links mountain landscapes and Sherpa living heritage.", "Local breads, potato dishes, noodle soups and tea.", "Mani Rimdu includes blessings and masked cham dances.", "Sherpa and Nepali."], "ed-2": ["Bhaktapur’s food traditions coexist with pottery, brick streets and heritage temples.", "Juju dhau, bara, chatamari and samay baji.", "Newar jatras and Yomari Punhi are part of the wider food culture.", "Nepal Bhasa and Nepali."], "ed-3": ["Chitwan’s forests and floodplains support wildlife and neighboring communities.", "Tharu rice foods and regional vegetables.", "Maghi and cultural gatherings in surrounding communities.", "Tharu varieties and Nepali."]};
const ORIGINS = {"kathmandu": "Settlements in the valley developed around agriculture, trade and sacred sites. The Licchavi era left inscriptions and temples; medieval Malla rulers supported palace squares and public festivals. After the eighteenth-century unification, Kathmandu became the capital of the expanding state.", "patan": "Patan grew as a historic settlement of artisans, merchants and Buddhist monastic communities. Its Malla-era palace and temples reflect royal patronage, while craft knowledge was passed through workshops and families.", "bhaktapur": "Bhaktapur emerged as an important medieval Newar city and later a Malla royal capital. Its brick streets, communal squares and artisan neighborhoods developed through trade, farming and temple patronage. Pottery and festivals continue to connect the present city to its past.", "everest": "Khumbu developed around Sherpa settlements, cross-Himalayan exchange and Buddhist institutions. International mountaineering expanded in the twentieth century, notably after the 1953 Everest ascent. Sagarmatha National Park was established in 1976 to conserve the landscape.", "pokhara": "Pokhara grew as a trading settlement connecting the hills to routes toward Tibet and the plains. Roads, aviation and trekking tourism transformed the lakeside town during the twentieth century; lakes and mountain views remain central to its identity.", "annapurna": "The mountain valleys sustained farming, herding and exchange long before recreational trekking. International attention increased with the 1950 ascent of Annapurna I. Community-based conservation and trekking services later helped shape the modern visitor experience.", "mustang": "Upper Mustang’s settlements were linked to trade across the Himalayan rain shadow. Lo became a historic kingdom centered on Lo Manthang in the fifteenth century, with monasteries, fortified houses and Tibetan Buddhist traditions shaping its identity.", "muktinath": "The site developed as a place of pilgrimage through Hindu traditions of Vishnu and Himalayan Buddhist sacred geography. Its water and natural flame became religious symbols; the precise beginnings of worship are not known.", "langtang": "Langtang’s mountain communities developed livelihoods through farming, herding and Himalayan exchange. Buddhist monasteries and Tamang traditions shaped settlement life. The national park was established in 1976; communities rebuilt following the 2015 earthquake.", "chitwan": "The Terai forests were historically used by local communities including Tharu people and later by royal hunting parties. Nepal established Chitwan National Park in 1973, marking a shift toward formal wildlife conservation.", "bardia": "Bardiya’s floodplains and forests supported local settlement and livelihoods long before formal protection. A protected reserve developed in the twentieth century and became a national park in 1988, helping preserve habitats for tigers and other wildlife.", "lumbini": "Buddhist tradition identifies Lumbini as the birthplace of Siddhartha Gautama. The pillar erected by Emperor Ashoka in the third century BCE records his visit. Archaeology and pilgrimage continue to shape the site, which became a World Heritage property in 1997.", "janakpur": "Janakpur draws its sacred identity from the Ramayana tradition of King Janaka and Sita. The present Janaki Mandir was completed in the early twentieth century. Pilgrimage, Maithili literature and household painting traditions developed across the wider Mithila region.", "rara": "The lake is part of the Himalayan landscape shaped over geological time. Nearby communities have long depended on farming and pastoral livelihoods. National park protection began in 1976, preserving the lake and forest ecosystem.", "bandipur": "Bandipur developed as a hill market on trade routes between the lowlands and Himalayan regions. Newar merchants contributed its characteristic architecture. As road networks shifted trade elsewhere, historic buildings survived and later became part of its tourism revival.", "u-kv": "Licchavi inscriptions, medieval Malla patronage and later rulers left successive layers of sacred and civic architecture. The seven monument zones were grouped in a World Heritage inscription in 1979.", "u-sag": "The high mountain landscape predates human settlement; Sherpa communities built distinctive villages and Buddhist institutions over generations. National park protection began in 1976 and UNESCO inscription followed in 1979.", "u-chi": "Chitwan was designated Nepal’s first national park in 1973, following habitat loss and wildlife decline. Its World Heritage inscription in 1984 recognized the importance of its lowland ecosystem.", "u-lum": "Ashoka’s third-century BCE inscription gives historical evidence of pilgrimage at Lumbini. Later archaeological work and international Buddhist initiatives helped preserve the site; UNESCO inscribed it in 1997.", "dashain": "Dashain draws on Hindu autumn worship of Durga and stories of victory over evil. Over generations royal, agricultural and family observances developed into regional forms of blessings, tika and reunions. There is no single documented founding date.", "tihar": "Tihar is related to the wider Hindu festival of lights. Nepal’s distinct observances honor animals, Lakshmi and sibling relationships; Newar Mha Puja coincides with this season. Stories of Yama and Yamuna explain Bhai Tika in religious tradition.", "holi": "Holi developed from spring festivities and Hindu narratives of Prahlad and Holika, alongside Krishna traditions. Local celebrations evolved around color, music and the seasonal change; dates and customs differ between hills and plains.", "indra": "Indra Jatra is rooted in Kathmandu Valley’s worship of Indra, rain and harvest. The festival grew through medieval urban traditions; the Kumari chariot procession was added in the eighteenth century under Malla patronage.", "bisket": "Bisket Jatra developed through Bhaktapur’s New Year and deity processions. Local legends explain its name and ritual poles in different ways. Chariots and communal gatherings reflect centuries of living Newar tradition rather than a securely dated single beginning.", "losar": "Losar means New Year in Tibetan-related traditions. Sherpa, Tamang and Gurung communities observe distinct calendars and customs; agricultural seasons, Buddhist ritual and community gatherings shaped their different New Year celebrations.", "buddha": "Buddha Jayanti commemorates events associated in Buddhist traditions with the Buddha’s life, including birth, awakening and passing. Full-moon observances developed across Buddhist communities and continue at stupas, monasteries and Lumbini.", "teej": "Teej draws on Hindu traditions of Parvati and Shiva, including stories of Parvati’s devotion. Women’s gatherings, singing and seasonal celebrations developed in varied regional forms; contemporary participants interpret these traditions in different ways.", "chhath": "Chhath is a longstanding sun-worship tradition in the Mithila and wider Gangetic regions. Offerings at sunrise and sunset express gratitude and devotion. Religious narratives connect it to ancient figures, but its exact historical start is uncertain.", "mani": "Mani Rimdu grew from Tibetan Buddhist ritual traditions and was established in Khumbu monasteries in the twentieth century. Prayers, symbolic masked dances and blessings transmit religious teachings to community members and visitors.", "tiji": "Tiji in Lo Manthang is associated with Tibetan Buddhist stories of Dorje Jono overcoming forces of disorder. The annual ritual was supported by the historic kingdom of Lo and monastery communities. Its precise original date is uncertain.", "shivaratri": "Maha Shivaratri developed through Hindu worship of Shiva and traditions of night prayer. At Pashupatinath, the festival reflects longstanding pilgrimage to the sacred Bagmati River and Shiva temple complex.", "dalbhat": "Rice cultivation and lentil cooking have long histories across South Asia. In Nepal, locally available grains, legumes, vegetables and pickles shaped a flexible everyday meal; its combination has no single known inventor.", "momo": "Momo reflects Himalayan dumpling traditions and exchange with Tibet. Migration, trading communities and urban food businesses helped popularize Nepali variants such as buff momo, vegetable momo and jhol momo.", "samaybaji": "Samay baji developed in Newar ceremonial foodways, where beaten rice and complementary dishes are shared during rituals, family events and festivals. The platter varies by locality and occasion, and no single founding recipe is documented.", "yomari": "Yomari is linked to Newar rice-harvest celebrations and the full-moon festival Yomari Punhi. Local legends describe its invention in the valley, but the precise origin is not established. Its shape and sweet filling remain part of festive household practice.", "selroti": "Rice-based ring breads developed through household cooking and festival hospitality in Nepal’s hills and beyond. Sel roti became especially associated with Tihar and Dashain; its exact date of invention is unknown.", "thakali": "Thakali foodways developed in the Thak Khola trade corridor, blending local grains, preserved vegetables and ingredients carried along Himalayan routes. Inns and later urban restaurants made the style of meal widely known.", "dhindo": "Millet, maize and buckwheat were practical staples where rice was less accessible. Cooking flour into a thick paste and fermenting greens for storage grew from household adaptations to season and altitude.", "jujudhau": "Bhaktapur’s dairy artisans developed a local tradition of setting rich yogurt in porous clay vessels. The name means king curd, but royal origin stories should be understood as local tradition rather than a proven date of invention.", "thukpa": "Thukpa belongs to Tibetan and Himalayan noodle-soup traditions. Trade, migration and mountain households spread varied recipes; vegetables, meat and grain products reflect local availability.", "chiya": "Tea spread across South Asia through trade and plantation cultivation, and Nepali tea production expanded from the nineteenth century. Milk tea became a familiar household and street-stall custom rather than a single fixed traditional recipe.", "newar": "Newar identity developed through centuries of settlement, trade and religious life in the Kathmandu Valley. Licchavi and Malla-era urban institutions, Buddhist monasteries and Hindu temples supported distinctive crafts, Nepal Bhasa and ritual calendars.", "sherpa": "Sherpa communities trace historical connections to Tibetan-speaking Himalayan populations, with settlement in Solu-Khumbu over several centuries. Pastoralism, trade and Buddhist institutions shaped local culture; modern tourism added new livelihoods.", "gurung": "Gurung (Tamu) communities developed village societies in the central Himalayan foothills. Farming, herding, oral histories and ritual specialists shaped local traditions. Military service and migration later expanded their global connections.", "magar": "Magar communities have deep roots in the central and western hills, with diverse languages and oral histories. Regional polities, farming and community rituals shaped identity before and after Nepal’s unification; no single origin describes all Magar groups.", "tharu": "Tharu communities have longstanding ties to the Terai and its river, forest and agricultural landscapes. Distinct regional communities developed their own languages, housing, foodways and festivals. Twentieth-century land and settlement changes altered many livelihoods.", "tamang": "Tamang communities developed distinctive cultures across the central Himalayan hills and valleys. Tibetan-related language traditions, village agriculture, Buddhist ritual and oral music developed over generations; origin traditions differ among communities.", "rai": "Rai and Limbu identities are distinct within the Kirat heritage of eastern Nepal. Oral traditions including Mundhum, clan histories and agricultural cycles shaped local practices. Their languages and ceremonies vary; no single origin account covers both peoples.", "thakali-people": "Thakali communities developed around the Kali Gandaki’s Thak Khola settlements and trade between Tibet and the south. Commerce, inns, agriculture and religious institutions shaped community identity; migration later spread Thakali cuisine and businesses.", "maithil": "Maithil culture developed across the historic Mithila region, connecting Nepal and India. Maithili literature, religious narratives, household painting and seasonal festivals have been transmitted through families and community institutions.", "chhetri": "Chhetri (Kshetri) identity developed through Khas-speaking societies in the western Himalayan hills and historical regional states. As Nepal unified in the eighteenth century, Khas-Arya communities spread through administration, agriculture and migration. Chhetri is a diverse caste/community category, not a single uniform lineage or lifestyle.", "daura": "The tied tunic and fitted trousers developed from hill clothing traditions, becoming associated with official national dress in the twentieth century. Dhaka topi and waistcoats are common complements; styles and meanings have changed over time.", "gunyu": "Wrapped garments, fitted blouses and waist sashes developed in hill clothing traditions over generations. Gunyu cholo is linked to ceremonies in some families as well as festive dress; there is no single documented origin.", "haku": "The black cotton sari with red edging developed within Newar textile and ceremonial traditions. It remains a visible expression of community identity, especially at processions and gatherings, with variations in styling.", "bakkhu": "The Himalayan wrap robe developed in cold mountain environments where layered fabric offered warmth and flexibility. Tibetan-related clothing traditions shaped its use across several Himalayan communities, with local changes in fabric and adornment.", "dhaka": "Dhaka weaving reflects geometric handloom traditions; workshops in places such as Palpa and Terhathum helped develop distinctive Nepali patterns and markets. Caps, shawls and contemporary garments continue to adapt the textile.", "tharudress": "Tharu dress developed within diverse Terai communities, reflecting local fabrics, climate, jewelry traditions and occasions. Styles differ substantially across regions, so the pictured example represents one interpretation rather than a universal costume.", "ed-1": "Khumbu’s trade and monastery traditions preceded modern trekking. Mani Rimdu became a regular community observance in the twentieth century; visitors today encounter both long-established religious life and newer tourism services.", "ed-2": "Bhaktapur’s medieval urban culture supported specialized artisans, farmers and food sellers. Ritual meals and household recipes gradually became part of the city’s modern food walks and market experiences.", "ed-3": "Chitwan’s historical forests and Tharu settlements predate tourism. National park establishment in 1973 led to a conservation-based visitor economy; modern guided safaris coexist with local communities and habitat protection."};
function originsSection(it){const text=ORIGINS[it.id];return text?'<section class="origin-panel"><span class="eyebrow">Origins &amp; history</span><h2>How it began</h2><p>'+esc(text)+'</p><p class="small muted">Historical overview · oral traditions and documented history may differ. <a href="https://trade.ntb.gov.np/know-nepal/nepals-history/" target="_blank" rel="noopener noreferrer">Nepal history</a> · <a href="https://ntb.gov.np/en/plan-your-trip/about-nepal/culture" target="_blank" rel="noopener noreferrer">Cultural background</a>.</p></section>':'';}
function cultureGuide(it,type){if(type==='community')return communityGuide(it);const f=CULTURE_GUIDE[it.id];if(!f)return '';const labels=type==='food'?['What makes this food special','Ingredients and serving style','When people enjoy it','Name and language']:['What makes it special','Food and local specialties','Celebrations and traditions','Languages spoken or associated'];return '<section class="culture-guide"><h2>Culture & local knowledge</h2><div class="culture-grid">'+f.map((value,i)=>'<div class="culture-fact"><span class="eyebrow">'+(i+1).toString().padStart(2,'0')+'</span><h3>'+labels[i]+'</h3><p>'+esc(value)+'</p></div>').join('')+'</div><p class="small muted">Examples are regional and illustrative; language, foods and celebrations vary by household and individual.</p><p class="small muted">Background reading: <a href="https://ntb.gov.np/en/plan-your-trip/about-nepal/people" target="_blank" rel="noopener noreferrer">Nepal Tourism Board – People</a> · <a href="https://ntb.gov.np/en/plan-your-trip/about-nepal/culture" target="_blank" rel="noopener noreferrer">Culture</a> · <a href="https://whc.unesco.org/en/statesparties/np" target="_blank" rel="noopener noreferrer">UNESCO</a>.</p></section>';}
CULTURE_GUIDE.chhetri=['Khas-Arya heritage, regional oral traditions and family ceremonies connect Chhetri communities across Nepal.','Dal bhat, vegetable or meat curry, achar, kheer and sel roti are familiar foods shared with other Nepali communities.','Many households celebrate Dashain, Tihar and Maghe Sankranti; customs differ by region and family.','Nepali (Khas Kura), commonly written in Devanagari; regional varieties and multilingual households are common.'];
DETAILS.chhetri='Chhetri (Kshetri) is a caste/community category with historic ties to Khas-speaking societies in Nepal’s hills. Contemporary Chhetri families live across the country. Food, language, dress and religious observances differ by region, family and individual choice.';

const COMMUNITY_PROFILES = {"newar": [["samaybaji", "yomari"], "Samay baji brings beaten rice, legumes, spiced sides and other foods together for ceremonies; yomari is a steamed rice-flour sweet associated with the winter harvest.", "Nepal Bhasa (Newar)", "A Sino-Tibetan language with a long literary tradition. Nepal Bhasa is written in several scripts, including Devanagari and historic Newa scripts; Nepali is also widely used.", ["haku", "newar"], "Haku patasi is a black wrap with a red border associated with Newar women’s ceremonial dress. Men may wear tapalan or suruwal, waistcoats and a cap. Styles differ between towns and occasions."], "sherpa": [["thukpa", "momo"], "Noodle soup, potato-based meals, Tibetan-style breads and dumplings reflect mountain farming and trade. Butter tea is a traditional warming drink; recipes vary.", "Sherpa", "A Tibetic language spoken in Solu and Khumbu and beyond. Tibetan-script traditions are important in Buddhist religious life; many speakers also use Nepali.", ["bakkhu", "sherpa"], "A wrap-around bakkhu or chuba provides warmth. A striped pangden apron is traditionally associated with married women in some Himalayan communities. Wool and layered fabrics suit cold climates."], "gurung": [["dalbhat", "selroti"], "Rice, lentils, seasonal vegetables, millet and festival rice bread are examples of foods in the central hills. Sel roti is often shared at gatherings.", "Gurung (Tamu Kyi)", "A Tamangic language with regional forms and oral traditions. Many Gurung speakers also use Nepali; language use differs across generations.", ["gurung"], "Ceremonial outfits may include a blouse, wrapped skirt, shawl, sash and bead or gold ornaments for women, and a shirt or bhoto, wrap or trousers and topi for men. Local textiles and accessories vary."], "magar": [["dhindo", "dalbhat"], "Millet, maize and rice are common staples, with beans, vegetables and fermented greens. Dhindo with gundruk is an example shared across Nepal’s hill communities.", "Magar languages", "Magar Dhut and Magar Kham are distinct language varieties within the wider Magar linguistic heritage; Kaike is also associated with some Magar communities. Nepali is commonly used.", ["magar"], "Some Magar ceremonial outfits feature a bhoto or shirt, kachhad or trousers, waistcoat and topi for men; women may wear a cholo, wrap skirt, sash and ornaments. Dress varies between Kham and other regional communities."], "tharu": [["dalbhat"], "Steamed dhikri made from rice flour, fish, local greens and rice dishes are associated with Tharu foodways. The illustrated dal bhat is a shared regional meal, not a photograph of dhikri.", "Tharu languages", "Tharu includes several related Indo-Aryan varieties, such as Dangaura and Chitwania. Nepali and other plains languages are also spoken; there is no single uniform Tharu dialect.", ["tharudress", "tharu"], "Dress differs among Tharu regions. Festive clothing may include embroidered blouses, bright or white skirts, draped fabric and silver jewelry; men may wear a dhoti or other regional garments."], "tamang": [["dhindo", "thukpa"], "Millet and maize preparations, potatoes, vegetables and noodle soup are examples of hill and Himalayan food traditions. Festive dishes depend on household and locality.", "Tamang", "A Tamangic language with eastern and western varieties. Oral songs and stories, including traditions connected with Tamang Selo, help sustain language and cultural knowledge. Nepali is also widely used.", ["tamang"], "A wrap skirt, blouse, shawl or apron, sash and bead ornaments appear in some ceremonial styles; men may wear a traditional shirt, waistcoat and topi or other regional clothing. No one outfit represents all Tamang people."], "rai": [["dhindo", "dalbhat"], "Rice, millet, greens and kinema (fermented soybeans) are examples of eastern hill food traditions. Rai and Limbu recipes and celebrations are distinct, and the pictures show shared staples rather than kinema.", "Rai languages & Limbu (Yakthungpan)", "Rai is an umbrella identity that includes numerous languages, such as Bantawa and Chamling. Limbu is distinct and has the Sirijanga writing tradition. Nepali is also used across the region.", ["rai"], "Rai and Limbu ceremonial clothing is diverse. Women may wear wrapped garments, blouses, shawls and jewelry; men may wear tied tunics, wraps, waistcoats or caps. The existing image is a broad Kirat-inspired illustration, not a uniform for both peoples."], "thakali-people": [["thakali", "dhindo"], "Thakali khana combines rice or buckwheat, lentils, greens, achar and optional meat. Buckwheat snacks and apple products also reflect the Kali Gandaki region.", "Thakali (Tamhaang)", "Thakali is a Tamangic language associated with the Thak Khola area. Nepali is also common, and language practices differ among settlements and families.", ["thakali-people"], "Traditional festive outfits may include layered wraps, blouses, shawls, waistcoats and ornaments, influenced by Himalayan trade and local textile traditions. The garments shown are an artistic interpretation."], "maithil": [["dalbhat", "selroti"], "Dahi-chura (curd and beaten rice), tarua (fried vegetables), lentils, rice and thekua are familiar Mithila foods. The pictures illustrate shared rice dishes and rice bread, not thekua or tarua.", "Maithili", "An Indo-Aryan language of the Mithila region, commonly written in Devanagari, with a historic Tirhuta script tradition. It has rich poetry, songs and literature. Nepali and other languages are also spoken.", ["maithil"], "Saris, blouses, shawls and ornaments are familiar women’s ceremonial dress; men may wear dhoti, kurta, gamchha and a traditional head covering. Mithila-inspired motifs in the artwork are decorative interpretations."], "chhetri": [["dalbhat", "selroti"], "Dal bhat with tarkari and achar is a familiar everyday meal. Sel roti, kheer and festive curries may be prepared for visits, weddings or Dashain and Tihar. These foods are shared with many other Nepali communities.", "Nepali (Khas Kura)", "An Indo-Aryan language normally written in Devanagari. Regional speech includes western hill varieties, and many families are multilingual. Nepali is also Nepal’s official language.", ["daura", "gunyu"], "Men may wear daura-suruwal, a waistcoat and a Dhaka or black topi for formal occasions. Women may wear gunyu cholo, fariya or sari, with a sash and regional jewelry. These dress traditions are shared with other communities and vary by family."]};
const COMMUNITY_IMAGE_LABELS={dalbhat:'Dal bhat (shared rice and lentil meal)',selroti:'Sel roti (rice bread)',dhindo:'Dhindo and greens',thukpa:'Thukpa noodle soup',momo:'Momo dumplings',samaybaji:'Samay baji',yomari:'Yomari',thakali:'Thakali khana',haku:'Haku patasi',bakkhu:'Bakkhu / chuba',daura:'Daura-suruwal and topi',gunyu:'Gunyu cholo',tharudress:'Tharu ceremonial attire'};
function communityImage(id){const label=COMMUNITY_IMAGE_LABELS[id]||((NE.COMMUNITIES.find(x=>x.id===id)?.n||id)+' inspired dress');return '<figure class="community-figure"><img src="images/'+esc(id)+'.jpg" alt="'+esc(label)+'; AI illustration" loading="lazy"><figcaption>'+esc(label)+'</figcaption></figure>';}
function communityGuide(it){if(it.id==='limbu')return '<section class="community-guide"><h2>Food, language &amp; traditional dress</h2><p class="small muted">Illustrated examples, not documentary photographs. Traditions vary by locality, family and individual.</p><section class="community-topic"><span class="eyebrow">01 · Cuisine</span><h3>Traditional food</h3><div class="community-pictures"></div><p>Kinema (fermented soybeans), rice, millet and seasonal greens are examples of eastern hill food traditions; recipes vary by family and locality.</p><a class="more" href="#/food">Explore Nepal’s traditional foods →</a></section><section class="community-topic"><span class="eyebrow">02 · Language</span><h3>Yakthungpan</h3><p>Yakthungpan is a distinct language with the Sirijanga script tradition. Limbu identity and language heritage continue in Nepal and across the diaspora.</p></section><section class="community-topic"><span class="eyebrow">03 · Attire</span><h3>Traditional dress</h3><div class="community-pictures attire">'+[['limbu','Limbu traditional dress']].map(([id,label])=>communityImage(id,label)).join('')+'</div><p>Mekhli wrapped dress, shawls, woven Dhaka cloth and jewelry are examples of ceremonial attire. Men’s formal dress may include tied tunics, shawls and caps, depending on locality and occasion.</p></section><section class="community-topic"><span class="eyebrow">04 · Read &amp; Watch</span><h3>Music &amp; oral tradition</h3><p>The video above highlights one musical and oral-tradition expression related to Mundhum. It does not represent every aspect of Limbu life.</p><a class="more" href="https://www.youtube.com/watch?v=P4zSBeYKJbw" target="_blank" rel="noopener noreferrer">Watch the featured Limbu video ↗</a></section></section>';const f=CULTURE_GUIDE[it.id],p=COMMUNITY_PROFILES[it.id];if(!f||!p)return '';const [foods,food,language,lang,dresses,dress]=p;return '<section class="community-guide"><h2>Food, language &amp; traditional dress</h2><p class="small muted">Illustrated examples, not documentary photographs. Traditions vary by locality, family and individual.</p><section class="community-topic"><span class="eyebrow">01 · Cuisine</span><h3>Traditional food</h3><div class="community-pictures">'+foods.map(communityImage).join('')+'</div><p>'+esc(food)+'</p><a class="more" href="#/food">Explore Nepal’s traditional foods →</a></section><section class="community-topic"><span class="eyebrow">02 · Language</span><h3>'+esc(language)+'</h3><figure class="community-language"><img src="images/languages/'+esc(it.id)+'.svg" alt="Language heritage: '+esc(language)+'" loading="lazy"><figcaption>Language heritage graphic</figcaption></figure><p>'+esc(lang)+'</p></section><section class="community-topic"><span class="eyebrow">03 · Attire</span><h3>Traditional dress</h3><div class="community-pictures attire">'+dresses.map(communityImage).join('')+'</div><p>'+esc(dress)+'</p><a class="more" href="#/clothing">Explore traditional clothing →</a></section><section class="community-topic"><span class="eyebrow">04 · Celebrations</span><h3>Festivals &amp; cultural life</h3><p>'+esc(f[0])+' '+esc(f[2])+'</p><a class="more" href="#/festivals">Explore festivals →</a></section><p class="small muted">Background: <a href="https://ntb.gov.np/plan-your-trip/about-nepal/people" target="_blank" rel="noopener">Nepal Tourism Board</a> · <a href="https://uk.nepalembassy.gov.np/pages/culture-and-society-of-nepal/" target="_blank" rel="noopener">Embassy of Nepal</a> · <a href="https://doi.org/10.3389/fsoc.2026.1870335" target="_blank" rel="noopener">Food traditions research</a>. For Chhetri attire: <a href="https://nepaldesk.com/info/chhetri" target="_blank" rel="noopener">Nepal Desk</a>.</p></section>';}


Object.assign(CULTURE_GUIDE,{"ghandruk":["Gurung village and Annapurna views","Village meals and seasonal produce","Local customs and museum heritage","Gurung and Nepali, among others"],"ilam":["Tea cultivation and eastern hill scenery","Tea, rice and regional foods","Local market and community celebrations","Nepali and regional languages"],"tansen":["Historic bazaar and palace","Regional hill meals","Textile and metalcraft traditions","Nepali, Nepal Bhasa and other languages"],"dhikri":["Rice-flour dumplings","Steamed rice flour; shapes and accompaniments vary","Maghi and other family gatherings","Tharu food traditions"],"chatamari":["Rice-flour crepe","Rice batter and optional toppings","Feasts and ordinary meals","Newar / Nepal Bhasa food heritage"],"limbu":["Mundhum, music and oral knowledge","Kinema and eastern hill staples","Chasok Tangnam and other local observances","Yakthungpan and other languages"]});
const CULTURAL_EXAMPLES = {"newar":{"dress":"Haku patasi (black wrap with red border), cholo (blouse), patuka sash; tapalan tunic and suruwal trousers in some men’s ceremonial styles.","tools":"Potter’s wheel, woodcarving hand tools, metal casting molds.","music":"Dhime double-headed drum and bhusya cymbals accompany some processions.","livelihood":"Historic examples include farming, trade, pottery and metalwork.","photos":[["Newar people","Newar people"],["Haku patasi","Haku patasi"],["Dhime drum","Dhime"],["Potter’s wheel","Potter's wheel"],["Chatamari","Chatamari"],["Yomari","Yomari"]]},"sherpa":{"dress":"Chuba or bakkhu robe, wool layers, striped pangden apron in some married women’s ceremonial dress, and regional hats.","tools":"Spinning and weaving implements, butter churn, woven carrying baskets.","music":"Drums, cymbals and long ceremonial horns in Buddhist monastery contexts.","livelihood":"Historic examples include potato farming, herding and Himalayan trade; tourism is another important regional livelihood.","photos":[["Sherpa people","Sherpa people"],["Chuba robe","Chuba"],["Pangden apron","Pangden"],["Butter churn","Butter churn"],["Thukpa","Thukpa"]]},"gurung":{"dress":"Ghalek shoulder cloth, cholo blouse, wrapped skirt and ornaments; bhoto shirt and kachhad wrap in some ceremonial styles.","tools":"Textile looms, woven baskets and agricultural implements.","music":"Madal and singing in regional dance gatherings, including Ghatu and Sorathi traditions.","livelihood":"Farming, pastoral work, weaving and military service have historical associations in some communities.","photos":[["Gurung people","Gurung people"],["Gurung traditional clothing","Gurung people"],["Madal drum","Madal"],["Handloom","Loom"],["Sel roti","Sel roti"]]},"magar":{"dress":"Bhoto, kachhad, waistcoat and topi; cholo, wrapped skirt, sash and jewelry in some local ceremonial styles.","tools":"Handloom, baskets and farming implements.","music":"Madal and folk singing are associated with Maruni and other regional performances.","livelihood":"Historic farming, textile crafts and military service are examples, not required occupations.","photos":[["Magar people","Magars"],["Magar dress examples","Magars"],["Madal","Madal"],["Handloom","Loom"],["Dhindo","Dhindo"]]},"tharu":{"dress":"Regional embroidered blouses, draped skirts or wraps, silver jewelry; dhoti and other garments vary across Tharu communities.","tools":"Baskets, pottery, fishing baskets and rice-processing utensils.","music":"Madal drums and sticks used as dance props in some public performances.","livelihood":"Historic rice cultivation, fishing and craft traditions; contemporary work spans all sectors.","photos":[["Tharu people","Tharu people"],["Tharu clothing","Tharu people"],["Basket weaving","Basket weaving"],["Dhikri","Dhikri"],["Madal","Madal"]]},"tamang":{"dress":"Ceremonial shawls, wrap skirts, cholo, head cloths and bead ornaments; shirts, vests and caps in some regional styles.","tools":"Weaving implements and woven baskets.","music":"Damphu frame drum accompanies Tamang Selo music.","livelihood":"Agriculture, livestock, transport and crafts are historical regional examples.","photos":[["Tamang people","Tamang people"],["Damphu","Damphu"],["Tamang dress examples","Tamang people"],["Thukpa","Thukpa"]]},"rai":{"dress":"Rai and Limbu are distinct identities; garments vary by locality. Examples include wraps, blouses, sashes and ornaments; see the separate Limbu guide for Yakthung examples.","tools":"Woven baskets, farming implements and textile looms.","music":"Dhol and cymbals in some Sakela performances; Limbu chyabrung is covered separately.","livelihood":"Historic farming, weaving and regional trade, with diverse modern careers.","photos":[["Rai people","Rai people"],["Sakela dance","Sakela"],["Dhol drum","Dhol"],["Kinema","Kinema"]]},"thakali-people":{"dress":"Layered wraps, blouses, shawls, waistcoats and jewelry; regional Himalayan trade has influenced textiles.","tools":"Looms, kitchen utensils and grain processing tools.","music":"Regional folk songs and ceremonial music; instruments vary by village.","livelihood":"Historic trade along the Kali Gandaki, farming and hospitality.","photos":[["Thakali people","Thakali people"],["Marpha village","Marpha, Nepal"],["Handloom","Loom"],["Thakali meal","Thakali cuisine"]]},"maithil":{"dress":"Sari, blouse and regional jewelry; dhoti, kurta and shawl in some ceremonial styles. Mithila is a regional linguistic culture, not a single census caste.","tools":"Paintbrushes, natural pigment tools, clay cooking vessels and textile implements.","music":"Dholak and songs at weddings and other gatherings.","livelihood":"Historic farming, trade, painting and crafts; careers are individually chosen.","photos":[["Maithil culture","Mithila (region)"],["Mithila painting","Madhubani art"],["Dholak drum","Dholak"],["Sari","Sari"],["Thekua","Thekua"]]},"chhetri":{"dress":"Daura-suruwal, waistcoat and topi; gunyu cholo, patuka and regional saris or jewelry are shared hill dress traditions, not exclusive to Chhetri people.","tools":"Traditional farming implements, baskets and textile tools.","music":"Madal and other instruments are shared in regional folk traditions.","livelihood":"Historic examples include farming, administration and military service; no occupation defines Chhetri identity.","photos":[["Daura-suruwal","Daura-Suruwal"],["Dhaka topi","Dhaka topi"],["Gunyu cholo","Gunyu cholo"],["Madal","Madal"],["Sel roti","Sel roti"]]},"limbu":{"dress":"Mekhli wrapped dress, shawls, woven Dhaka cloth and jewelry; tied tunics and caps appear in some men’s ceremonial styles.","tools":"Textile looms and weaving implements; Silam Sakma is a cultural symbol.","music":"Chyabrung drum and songs associated with Dhan Naach and Mundhum traditions.","livelihood":"Historical agriculture, weaving and trade; modern careers are diverse.","photos":[["Limbu people","Limbu people"],["Chyabrung drum","Chyabrung"],["Dhaka cloth","Dhaka fabric"],["Kinema","Kinema"],["Limbu traditional dress","Limbu people"]]}};
const CENSUS_NAMES = ["Aathpahariya","Amat","Badhaee/Badhee","Badi","Bahing","Bangali","Baniyan","Bankariya","Bantar/Sardar","Bantawa","Baraee","Baram/Baramu","Beldar","Bhote","Bhumihar","Bin","Bishwokarma","Bote","Brahman - Hill","Brahman - Tarai","Byasi/Sauka","Chai/Khulaut","Chamar/Harijan/Ram","Chamling","Chepang/Praja","Chettri","Chhantyal/Chhantel","Chidimar","Chumba/Nubri","Danuwar","Darai","Dev","Dhandi","Dhankar/Dharikar","Dhanuk","Dhimal","Dhobi","Dhunia","Dolpo","Dom","Done","Dura","Dusadh/Pasawan/Pasi","Gaderi/Bhediyar","Gaine","Gangai","Ghale","Gharti/Bhujel","Gondh/Gond","Gurung","Hajam/Thakur","Halkhor","Haluwai","Hayu","Hyolmo/Yholmopa","Jirel","Kahar","Kalar","Kalwar","Kamar","Kanu","Karmarong","Kathabaniyan","Kayastha","Kewarat","Kewat","Khaling","Khatik","Khatwe","Khawas","Kisan","Koche","Kori","Kulung","Kumal","Kumhar","Kurmi","Kushwaha","Kusunda","Lepcha","Lhomi","Lhopa","Lodh","Lohar","Loharung","Magar","Majhi","Mali","Mallaha","Marwadi","Meche","Mewahang","Mijar","Mugal/Mugum","Munda","Musahar","Musalman","Nachhiring","Natuwa","Newa (Newar)","Nuniya","Nurang","Oraon/Kudukh","Pahari","Pariyar","Patharkatt/Kushwadiya","Phree","Pun","Punjabi/Sikh","Rai","Rajbansi","Rajbhar","Rajdhob","Raji","Rajput","Ranatharu","Rauniyar","Raute","Sampang","Santhal","Sanyasi/Dasnami","Sarbaria","Sherpa","Sonar","Sundi","Sunuwar","Surel","Tajpuriya","Tamang","Tatma/Tatwa","Teli","Thakali","Thakuri","Thami","Tharu","Thulung","Topkegola","Walung","Yadav","Yakkha","Yakthung/Limbu","Yamphu"];
const PROFILE_LINKS = {"Chettri":"chhetri","Newa (Newar)":"newar","Magar":"magar","Tharu":"tharu","Tamang":"tamang","Rai":"rai","Gurung":"gurung","Yakthung/Limbu":"limbu","Sherpa":"sherpa","Thakali":"thakali-people"};
const censusSource='https://censusresults.nsonepal.gov.np/downloads/caste-ethnicity?type=report';
const cultureSource='https://ntb.gov.np/en/things-to-do/cultural-tours';
const LOCAL_MEDIA_MAP={
  'newar people':'newar','newar culture':'newar','haku patasi':'haku','samay baji':'samaybaji','yomari':'yomari',
  'sherpa people':'sherpa','bakkhu':'bakkhu','thukpa':'thukpa',
  'gurung people':'gurung','gunyu cholo':'gunyu','sel roti':'selroti',
  'magar culture':'magar','dhaka topi':'dhaka','dhindo':'dhindo',
  'tharu people':'tharu','tharu dress':'tharudress','dhikri':'dhikri',
  'tamang people':'tamang','damphu drum':'tamang',
  'rai culture':'rai','dhaka cloth':'dhaka',
  'maithil culture':'maithil','mithila painting':'maithil',
  'daura-suruwal':'daura','madal':'chhetri','gunyu cholo':'gunyu',
  'limbu people':'limbu','limbu traditional dress':'limbu',
  'thakali culture':'thakali-people','thakali meal':'thakali'
};
function resolveLocalMediaId(label,title){
  const key=(String(label||title||'').toLowerCase().trim());
  if(LOCAL_MEDIA_MAP[key])return LOCAL_MEDIA_MAP[key];
  const compact=key.replace(/[^a-z0-9]+/g,'');
  return Object.values(LOCAL_MEDIA_MAP).find(v=>v.replace(/[^a-z0-9]+/g,'')===compact)||null;
}
function culturePhotoGrid(items){
  const cards=(items||[]).map(([label,title])=>{const id=resolveLocalMediaId(label,title);return id?'<article class="tg-photo"><div class="tg-photo-placeholder"><img src="images/'+esc(id)+'.jpg" alt="'+esc(label)+'; local illustration" loading="lazy"></div><h3>'+esc(label)+'</h3><p class="small muted">Local bundled image.</p></article>':'';}).filter(Boolean).join('');
  return cards?'<div class="tg-photo-grid">'+cards+'</div>':'<p class="small muted">Only bundled local images are shown here. Additional Wikimedia placeholders were removed to avoid broken or unavailable photos.</p>';
}
function expandedCulture(it){const p=CULTURAL_EXAMPLES[it.id];if(!p)return '';return '<section class="community-guide"><h2>Explore living culture</h2><p class="guide-note">Nepal is home to many communities, languages, faiths and traditions. No community is more or less valuable than another. Identity never determines a person’s job, skills or beliefs. The examples below describe traditions, not rules for individuals.</p><div class="culture-grid">'+[['Clothing and accessories',p.dress],['Everyday objects and craft tools',p.tools],['Music and instruments',p.music],['Historical livelihoods',p.livelihood],['Life today','People work in education, healthcare, business, technology, agriculture, arts, public service and many other fields. No career is reserved for any ethnic group.']].map(([k,v])=>'<article class="culture-fact"><h3>'+esc(k)+'</h3><p>'+esc(v)+'</p></article>').join('')+'</div><h2>Photographs and object references</h2><p class="muted small">Only locally bundled images are shown below so the page stays clean and avoids unavailable external media.</p>'+culturePhotoGrid(p.photos)+(it.id==='newar'?'<p><a class="btn sm" href="'+detailURL('food','chatamari')+'">Read &amp; Watch: Chatamari →</a></p>':it.id==='tharu'?'<p><a class="btn sm" href="'+detailURL('food','dhikri')+'">Read &amp; Watch: Dhikri →</a></p>':'')+'<p class="small muted"><a href="'+cultureSource+'" target="_blank" rel="noopener">Nepal Tourism Board cultural tours</a> · <a href="https://uk.nepalembassy.gov.np/pages/culture-and-society-of-nepal/" target="_blank" rel="noopener">Embassy of Nepal</a></p></section>';}
function censusDirectory(mode){return '<section class="wrap sect community-directory"><span class="eyebrow">Inclusive directory</span><h2>Explore Nepal’s caste and ethnic communities</h2><p>2021 census reference: 142 named groups. This searchable list includes census spellings and names that may overlap or differ from preferred self-identification. The official census is the primary reference; the directory does not assign a costume, food or job to an entire community.</p><label>Search the directory <input id="censusSearch" type="search" placeholder="Search any community…" autocomplete="off"></label><p id="censusCount" aria-live="polite">'+CENSUS_NAMES.length+' listed names</p><div class="census-grid">'+CENSUS_NAMES.map(n=>{const id=PROFILE_LINKS[n];return '<details class="census-entry" data-community-name="'+esc(n.toLowerCase())+'"><summary>'+esc(n)+'</summary><div>'+(id?'<a class="btn sm" href="'+detailURL('community',id)+'">Open cultural profile →</a>':'<p>Detailed community-reviewed profile not yet available. Use the research links below to explore clothing, food, music, language and history; individual traditions and occupations vary.</p>')+'<a class="btn ghost sm" href="https://www.youtube.com/results?search_query='+encodeURIComponent(n+' Nepal community culture documentary')+'" target="_blank" rel="noopener noreferrer">Read &amp; Watch: find documentary ↗</a><a href="'+censusSource+'" target="_blank" rel="noopener noreferrer">Official census reference ↗</a></div></details>';}).join('')+'</div><p class="small muted">Source: <a href="'+censusSource+'" target="_blank" rel="noopener noreferrer">National Statistics Office, NPHC 2021</a>; cross-reference <a href="https://en.wikipedia.org/wiki/Ethnic_groups_in_Nepal" target="_blank" rel="noopener">public census table</a>. Some preferred names and spellings may differ. Maithil is also presented as a regional cultural profile.</p></section>';}
function mountCensus(){const input=$('#censusSearch');if(!input)return;input.addEventListener('input',()=>{let count=0;$$('.census-entry').forEach(el=>{const visible=el.dataset.communityName.includes(input.value.trim().toLowerCase());el.hidden=!visible;if(visible)count++;});$('#censusCount').textContent=count+' matching names';});}
const foodWiki={dalbhat:'Dal bhat',momo:'Momo (food)',samaybaji:'Samay Baji',yomari:'Yomari',selroti:'Sel roti',thakali:'Thakali cuisine',dhindo:'Dhindo',jujudhau:'Juju dhau',thukpa:'Thukpa',chiya:'Nepali tea',dhikri:'Dhikri',chatamari:'Chatamari'};
function foodGallery(it){return '<section class="community-guide"><h2>See the dish</h2><p class="small muted">Bundled local food images are shown below so the page does not depend on unavailable external photographs.</p><figure class="local-food-photo"><img src="images/'+it.id+'.jpg" alt="'+esc(it.n)+' · local illustration" loading="lazy"><figcaption>Local image for '+esc(it.n)+'; recipes and presentation vary.</figcaption></figure><p class="small muted">Ask about allergies, dietary needs and ingredients before ordering.</p></section>';}

function getDetail(r){return DETAIL_GROUPS[r.params.get('type')]?.[2].find(x=>x.id===r.arg);}
function videoQuery(it,type){return (it.n||it.title)+' Nepal '+({food:'traditional food recipe',community:'community culture documentary',clothing:'traditional dress textile',festival:'festival traditions',destination:'travel guide',unesco:'world heritage documentary',story:'travel documentary'}[type]||'');}
 
let ytApiPromise;
function getYouTubeAPI(){
 if(window.YT && typeof YT.Player==='function') return Promise.resolve(YT);
 if(ytApiPromise) return ytApiPromise;
 ytApiPromise=new Promise((resolve,reject)=>{
  const previous=window.onYouTubeIframeAPIReady;
  const timer=setTimeout(()=>reject(new Error('YouTube connection timed out')),15000);
  window.onYouTubeIframeAPIReady=()=>{clearTimeout(timer);if(typeof previous==='function')previous();resolve(window.YT);};
  const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.async=true;
  script.onerror=()=>{clearTimeout(timer);reject(new Error('YouTube connection failed'));};document.head.append(script);
 }).catch(e=>{ytApiPromise=null;throw e;});return ytApiPromise;
}
function videoMarkup(v){
 const params=new URLSearchParams({rel:'0',playsinline:'1',controls:'1',enablejsapi:'1',hl:'en',cc_lang_pref:'en',cc_load_policy:'1'});
 if(/^https?:$/.test(location.protocol))params.set('origin',location.origin);
 if(v.start)params.set('start',String(v.start)); if(v.end)params.set('end',String(v.end));
 const url='https://www.youtube.com/embed/'+encodeURIComponent(v.id)+'?'+params.toString();
 return '<div class="video-instance"><div class="yt detail-yt"><iframe data-youtube-frame src="'+esc(url)+'" title="'+esc(v.title)+'" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><p class="video-credit">'+(v.context?'Related footage · ':'')+esc(v.title)+(v.end?' · '+filmDuration(v)+' selected chapter(s)':'')+'</p><p class="yt-status" role="status" aria-live="polite">'+(location.protocol==='file:'?'Open this website using Live Server, then try again.':'Connecting to YouTube…')+'</p><button class="btn ghost sm" type="button" data-retry-video>Retry player</button><a class="btn ghost sm" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v='+esc(v.id)+'">Watch on YouTube ↗</a></div>';
}
const VIDEO_ERRORS={2:'Invalid video ID. Choose another video.',5:'YouTube could not play this video in your browser. Try refreshing or another video.',100:'This video is unavailable or private. Choose another video.',101:'The uploader does not permit embedded playback. Choose another video.',150:'The uploader does not permit embedded playback. Choose another video.',153:'YouTube did not receive the referring website. Open through Live Server and check browser or network settings.'};
function setupVideoPlayers(root=document){
 root.querySelectorAll('.video-instance').forEach(box=>{
  if(box.dataset.bound)return;box.dataset.bound='1';
  const frame=box.querySelector('iframe'), status=box.querySelector('.yt-status');let player=null,attempt=0;
  const original=frame.src;
  function connect(){const run=++attempt;if(location.protocol==='file:')return;
   status.textContent='Connecting to YouTube…';
   getYouTubeAPI().then(api=>{if(!box.isConnected||run!==attempt)return;
    let ready=false;const timeout=setTimeout(()=>{if(box.isConnected&&run===attempt&&!ready)status.textContent='Player has not responded. Check the internet connection or retry.';},15000);
    player=new api.Player(frame,{events:{onReady:()=>{ready=true;clearTimeout(timeout);if(run===attempt)status.textContent='Player loaded. Press play to watch here.';},onStateChange:e=>{if(run===attempt&&e.data===1)status.textContent='Playing on this website.';},onError:e=>{ready=true;clearTimeout(timeout);if(run!==attempt)return;status.textContent=VIDEO_ERRORS[e.data]||'YouTube playback failed. Retry or choose another video.';const details=box.closest('.video-panel')?.querySelector('.video-alternative');if(details)details.open=true;else status.textContent=status.textContent.replace(/Choose another video\.|or choose another video\.|or another video\./gi,'Retry or check availability with the uploader.');}}});
   }).catch(()=>{if(box.isConnected&&run===attempt)status.textContent='Could not connect to YouTube. Check your internet connection, then retry.';});
  }
  box.querySelector('[data-retry-video]').onclick=()=>{if(player){try{player.stopVideo();}catch{}}const fresh=frame.cloneNode(false);fresh.removeAttribute('id');fresh.src=original;const replacement=box.cloneNode(true);replacement.removeAttribute('data-bound');replacement.querySelector('iframe').replaceWith(fresh);attempt++;box.replaceWith(replacement);setupVideoPlayers(replacement.parentElement);};
  connect();
 });
}
function videoSection(it,type,compact=false){
 const v=VIDEOS[it.id];
 return '<details class="video-panel culture-watch'+(compact?' compact':'')+'"'+(compact?'':' open')+'><summary class="watch-heading"><span aria-hidden="true">▶</span> Watch &amp; learn: '+esc(it.n||it.title)+'</summary><div data-video-player>'+(v?videoMarkup(v):'<p>No reviewed video is available for this topic yet.</p><a href="https://www.youtube.com/results?search_query='+encodeURIComponent(videoQuery(it,type))+'" target="_blank" rel="noopener noreferrer">Find related videos on YouTube ↗</a>')+'</div>'+filmStory(v)+(v?'<a class="btn ghost sm" href="https://www.youtube.com/watch?v='+esc(v.id)+'" target="_blank" rel="noopener noreferrer">Open the same video on YouTube ↗</a>':'')+'<p class="small muted">Subject-specific selected footage; where a film covers a wider region, the written guide supplies context. Original audio and English captions when available. Live playback and caption availability vary.</p></details>';
}
function parseVideoID(raw){const input=raw.trim();if(/^[\w-]{11}$/.test(input))return input;try{const u=new URL(input);if(!['http:','https:'].includes(u.protocol))return null;let id='';if(u.hostname==='youtu.be')id=u.pathname.split('/')[1];else if(['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com'].includes(u.hostname))id=u.searchParams.get('v')||u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})(?:\/|$)/)?.[1];return /^[\w-]{11}$/.test(id||'')?id:null;}catch{return null;}}
function bindVideo(root,it,type){
 const player=root.querySelector('[data-video-player]'),form=root.querySelector('.video-form');if(!player||!form)return;
 const backup=root.querySelector('[data-backup-video]');if(backup)backup.onclick=()=>{player.innerHTML=videoMarkup({id:backup.dataset.backupVideo,title:backup.dataset.backupTitle,context:false});setupVideoPlayers(root);};
 const full=root.querySelector('[data-full-video]');if(full)full.onclick=()=>{const v={...VIDEOS[it.id]};delete v.end;delete v.start;player.innerHTML=videoMarkup(v);setupVideoPlayers(root);full.hidden=true;};
 form.onsubmit=e=>{e.preventDefault();const id=parseVideoID(form.elements.youtube.value);const err=form.querySelector('.video-error');if(!id){err.textContent='Enter a valid YouTube video URL or 11-character video ID.';return;}const reserved={'KAhyJqSoz-g':'bhaktapur','wLHecyvaLeU':'yomari','R3ZrS8lHVrU':'indra'};const owner=Object.keys(VIDEOS).find(key=>VIDEOS[key].id===id)||reserved[id];if(owner&&owner!==it.id){err.textContent='This video is already assigned to another topic. Choose a video about this page only.';return;}err.textContent='';player.innerHTML=videoMarkup({id,title:'Selected YouTube video'});setupVideoPlayers(root);if(full)full.hidden=true;};
}
V.destinations={title:'Destinations',render:()=>head('Discover Nepal','Explore the destinations','Discover heritage cities, lakes, mountains and wildlife across Nepal.',dest('pokhara'))+'<section class="wrap sect"><div class="grid g3">'+NE.DESTINATIONS.map(d=>card(d,'destination',esc(d.r),esc(d.see.slice(0,2).join(' · ')))).join('')+'</div></section>'};
V.detail={title:'Discover Nepal',render(r){const type=r.params.get('type'), group=DETAIL_GROUPS[type], it=getDetail(r);if(!it||!group)return '<section class="wrap sect"><h1>Page not found</h1><a class="btn" href="#/">Return home</a></section>';const name=it.n||it.title, meta=it.r||it.origin||it.region||it.who||it.where||it.tag||it.type||'', d=type==='destination'?it:it.dest?dest(it.dest):null;
 const others=group[2].filter(x=>x.id!==it.id);const index=group[2].indexOf(it), next=group[2][(index+1)%group[2].length], prev=group[2][(index+group[2].length-1)%group[2].length];
 const info=type==='destination'?'<dl class="facts guide-facts">'+it.f.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl><h2>What makes it special</h2><ul class="see">'+it.see.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':type==='festival'?'<dl class="facts guide-facts"><div><dt>Usual season</dt><dd>'+esc(it.when)+'</dd></div><div><dt>Where</dt><dd>'+esc(it.where)+'</dd></div></dl><p class="guide-note">Festival dates and local customs vary. Confirm details with local organizers before visiting.</p>':type==='unesco'?'<dl class="facts guide-facts"><div><dt>Inscription</dt><dd>'+it.year+'</dd></div><div><dt>Classification</dt><dd>'+esc(it.type)+'</dd></div></dl>':type==='community'?'<p class="guide-note">This is an introductory overview, not a description of every member of the community. Clothing and practices vary by region, generation and individual preference. Existing cover artwork is illustrative, not a verified community portrait.</p>':type==='clothing'?'<p class="guide-note">Dress varies by locality, event and personal preference. The clothing examples are illustrative, not definitive references.</p>':type==='food'?'<p class="guide-note">Ingredients and preparation differ by household and region. Ask about ingredients if you have food allergies.</p>':'';
 return '<section class="wrap guide'+(type==='clothing'?' dress-guide':'')+'"><nav class="crumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><a href="#/'+group[1]+'">'+group[0]+'</a><span>/</span><span aria-current="page">'+esc(name)+'</span></nav><div class="guide-heading guide-page-title"><span class="eyebrow">'+group[0]+' · Nepal Explorer</span><h1>'+esc(name)+'</h1><p class="lede">'+esc(meta)+'</p></div><div class="guide-feature">'+videoSection(it,type)+'</div>'+(['ghandruk','ilam','tansen'].includes(it.id)?'<p class="small muted">AI-generated destination illustration · not a documentary photograph.</p>':'')+'<div class="acts guide-actions">'+(type==='story'?'':favBtn(type,it.id,name))+(d?'<a class="btn" href="#/explore/'+d.id+'">Explore satellite map →</a>'+saveBtn(d.id,d.n):'')+'</div><div class="guide-columns guide-reading"><article class="guide-copy">'+ph(it,'guide-image guide-reading-image')+'<span class="eyebrow">Discover the story</span><h2>About '+esc(name)+'</h2><p>'+esc(it.d||it.body||DETAILS[it.id]||'')+'</p>'+(DETAILS[it.id]&&(it.d||it.body)?'<p>'+esc(DETAILS[it.id])+'</p>':'')+info+(type==='destination'&&NE.guide?NE.guide.galleryMarkup(it):'')+originsSection(it)+cultureGuide(it,type)+(type==='community'?expandedCulture(it):type==='food'?foodGallery(it):'')+(d?hotelLinks(d):'')+'<p class="small muted">Further reading: <a href="'+DETAIL_SOURCE[type]+'" target="_blank" rel="noopener noreferrer">'+(type==='unesco'?'UNESCO World Heritage Centre':'Cultural and tourism reference')+' ↗</a></p>'+'</article></div><div class="guide-next"><a class="btn ghost" href="'+detailURL(type,prev.id)+'">← '+esc(prev.n||prev.title)+'</a><a class="btn ghost" href="#/'+group[1]+'">All '+group[0].toLowerCase()+'</a><a class="btn" href="'+detailURL(type,next.id)+'">'+esc(next.n||next.title)+' →</a></div><h2 class="related-title">Keep exploring</h2><div class="grid g3">'+others.slice(0,3).map(x=>'<article class="related-card"><a class="related-link" href="'+detailURL(type,x.id)+'">'+ph(x)+'<h3>'+esc(x.n||x.title)+'</h3><span class="more">Read &amp; watch →</span></a>'+cardPreview(x,type)+'</article>').join('')+'</div></section>';
 },mount(r){const it=getDetail(r);if(it)bindVideo(main,it,r.params.get('type'));NE.guide?.mountGallery(main);}};

const SCENIC_VIDEO={id:'4OiXfDdbtnM',title:'Nepal 4K – Scenic Relaxation Film With Calming Music · Scenic Relaxation',start:0};
V.discover={title:'Explore Nepal',render:()=>'<section class="wrap guide discover-film"><nav class="crumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><span aria-current="page">Explore Nepal</span></nav><div class="guide-heading guide-page-title"><span class="eyebrow">Welcome to Nepal</span><h1>See Nepal before you go</h1><p class="lede">A cinematic introduction to Nepal’s mountains, cities and landscapes.</p></div><div class="guide-feature"><div class="video-panel">'+videoMarkup(SCENIC_VIDEO)+'</div></div><article class="guide-copy"><h2>From the Himalayas to the valley</h2><p>Watch real travel footage from Scenic Relaxation with the creator’s original music. See the landscapes, then explore the destinations on the map.</p></article><div class="cta"><a class="btn" href="#/explore">Explore satellite map →</a><a class="btn ghost" href="#/destinations">Discover destinations</a></div></section>'};

 
V.heritage = { title: 'UNESCO World Heritage', render: () => head('UNESCO World Heritage', 'Four inscriptions, one small country', 'Nepal has two cultural and two natural World Heritage properties. The Kathmandu Valley inscription alone covers seven monument zones within a short drive of each other.', NE.UNESCO[0])
  + '<section class="wrap sect"><div class="heritage">' + NE.UNESCO.map(u => '<article class="h-card reveal linked-card" data-detail="'+detailURL('unesco',u.id)+'">'+ph(u)+'<div class="h-b"><div class="card-top"><span class="eyebrow">'+u.type+' · Inscribed '+u.year+'</span>'+favBtn('unesco', u.id, u.n)+'</div><h2>'+titleLink('unesco',u)+'</h2><p>'+u.d+'</p><div class="acts"><a class="btn sm" href="'+detailURL('unesco',u.id)+'">Read & watch</a><a class="btn sm" href="#/explore/'+u.dest+'">Fly there on the globe</a>'+saveBtn(u.dest, u.n)+'</div>'+cardPreview(u,'unesco')+'</div></article>').join('') + '</div>'
  + '<p class="note glass">The seven Kathmandu Valley zones: Kathmandu, Patan and Bhaktapur Durbar Squares; Swayambhunath; Boudhanath; Pashupatinath; Changu Narayan. A combined ticket is not available: each charges its own entry fee.</p></section>' };

let festMonth = 0;
const festGrid = () => { const list = festMonth ? NE.FESTIVALS.filter(f => f.m.includes(festMonth)) : NE.FESTIVALS;
  return list.length ? list.map(f => card(f, 'festival', f.when + ' · ' + esc(f.where), f.d)).join('') : '<p class="empty">No major festivals listed for this month.</p>'; };
V.festivals = { title: 'Festivals', render: () => head('Culture · Festivals', 'A year that runs on the moon', 'Most Nepali festivals follow the lunar calendar, so their dates shift each year. Use the months below as a guide, then confirm exact dates before you book.', NE.FESTIVALS[3])
  + '<section class="wrap sect"><div class="chips months" role="group" aria-label="Filter by month"><button class="chip" data-m="0" aria-pressed="'+(festMonth===0)+'">All</button>'+MONTHS.map((m,i) => '<button class="chip" data-m="'+(i+1)+'" aria-pressed="'+(festMonth===i+1)+'">'+m+'</button>').join('')+'</div><div class="grid g3" id="festGrid">'+festGrid()+'</div></section>',
  mount(){ $('.months').onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; festMonth = +b.dataset.m; $$('.months .chip').forEach(c => c.setAttribute('aria-pressed', c === b)); $('#festGrid').innerHTML = festGrid(); after($('#festGrid')); }; } };

V.food = { title: 'Traditional foods', render: () => head('Culture · Food', 'Taste the valley, the hills and the Himalaya', 'Nepali food changes with altitude and community: Newar feasts in the valley, Thakali sets on the old salt route, Sherpa soups in the high teahouses.', NE.FOODS[0])
  + '<section class="wrap sect"><div class="grid g3">'+NE.FOODS.map(f => card(f, 'food', esc(f.origin), f.d)).join('')+'</div><p class="note glass">Eat where locals queue, choose freshly cooked dishes on treks, and drink treated or boiled water. Many teahouses refill dal bhat for free.</p></section>' };

V.communities = {title:'Ethnic communities',render:()=>head('Culture · People','The people who make Nepal','Explore detailed community guides, clothing, music, food and a searchable national directory.',NE.COMMUNITIES[1])+'<section class="wrap sect"><div class="community-toolbar"><h2>Meet Nepal’s communities</h2><label>Find a community <input id="communitySearch" type="search" placeholder="Search Chhetri, Newar, Sherpa…"></label><p id="communityCount" aria-live="polite">'+NE.COMMUNITIES.length+' communities</p></div><div class="grid g3" id="communityGrid">'+[...NE.COMMUNITIES].sort((a,b)=>(a.id==='chhetri'?-1:b.id==='chhetri'?1:0)).map(c=>card(c,'community',esc(c.region),c.d).replace('card reveal linked-card','card linked-card')).join('')+'</div><p class="note glass">Traditions vary by region and family. Ask before photographing people and respect local customs.</p></section>'+censusDirectory('community'),mount(){mountCensus();const input=$('#communitySearch');input.oninput=()=>{let n=0;$$('#communityGrid .card').forEach(c=>{const show=c.textContent.toLowerCase().includes(input.value.trim().toLowerCase());c.hidden=!show;if(show)n++;});$('#communityCount').textContent=n+' communities';};}};

V.clothing = { title: 'Traditional clothing', render: () => head('Culture · Dress', 'Woven identity', 'Dress in Nepal signals region, community and occasion. You will see it most at festivals, weddings and in hill and mountain villages.', NE.CLOTHING[0])
  + '<section class="wrap sect"><div class="grid g3">'+NE.CLOTHING.map(c => card(c, 'clothing', esc(c.who), c.d)).join('')+'</div><h2>Clothing by community</h2><div class="culture-grid">'+NE.COMMUNITIES.map(c=>'<article class="culture-fact"><h3>'+esc(c.n)+'</h3><p>'+esc(CULTURAL_EXAMPLES[c.id]?.dress||'Community-reviewed details pending.')+'</p><a class="btn sm" href="'+detailURL('community',c.id)+'">Explore dress and photos →</a></article>').join('')+'</div></section>'+censusDirectory('clothing'),mount:mountCensus };

V.adventure = { title: 'Wildlife & adventure', render: () => head('Wildlife & adventure', 'From jungle floor to the roof of the world', 'Nepal climbs from about 59 m in the Terai to 8,849 m at the summit of Everest. Few countries pack this much range into a single trip.', dest('everest'))
  + '<section class="wrap sect"><div class="sect-h"><span class="eyebrow">Journeys</span><h2>Six ways into the wild</h2></div><div class="list">'
  + JOURNEYS.map(j => '<article class="row glass reveal"><div><h3><a class="card-title-link" href="'+detailURL('destination',j[2])+'">'+j[0]+'</a></h3><span class="eyebrow">'+j[1]+'</span></div><p>'+j[3]+'</p><div class="acts"><a class="btn ghost sm" href="#/explore/'+j[2]+'">On the globe</a>'+saveBtn(j[2], j[0])+'</div></article>').join('')
  + '</div></section><section class="wrap sect"><div class="sect-h"><span class="eyebrow">Wildlife</span><h2>National parks of the Terai</h2></div><div class="grid g2">'
  + ['chitwan','bardia'].map(dest).map(d => card(d, 'destination', esc(d.r), d.see.slice(0,2).join('. ') + '.', '<a class="more" href="#/explore/'+d.id+'">Open on the globe →</a>')).join('')
  + '</div></section><section class="wrap sect needs"><div class="glass"><h3>Permits</h3><p>Trekking areas and national parks need permits. Restricted areas such as Upper Mustang require a licensed agency and a guide.</p></div><div class="glass"><h3>Altitude</h3><p>Above 3,000 m, climb slowly, add rest days and know the signs of altitude sickness. Descend if symptoms worsen.</p></div><div class="glass"><h3>Insurance</h3><p>Choose a policy that covers trekking at your planned altitude and helicopter evacuation.</p></div></section>' };

V.stories = { title: 'Travel stories', async render(){
  const pub = await NE.db.journal.publicStories();
  return head('Stories', 'Travel stories', 'Field notes from our editors and journal entries that travellers have chosen to share.', NE.EDITORIAL[0])
   + '<section class="wrap sect"><div class="sect-h"><span class="eyebrow">From the editors</span><h2>Travel stories on film</h2><p>Curated 15–30 minute documentary selections, with original audio and stories from Nepal.</p></div><div class="grid g3">'
   + NE.EDITORIAL.map(st => '<article class="card reveal"><div class="story-player">'+videoMarkup(VIDEOS[st.id])+'</div><div class="card-b"><span class="eyebrow">'+esc(st.tag)+'</span><h3>'+titleLink('story',st)+'</h3><p>'+esc(st.body)+'</p>'+filmStory(VIDEOS[st.id])+'<a class="more" href="'+detailURL('story',st.id)+'">Read &amp; watch →</a><a class="more" href="#/explore/'+st.dest+'">See '+esc(dest(st.dest).n)+' →</a>'+cardPreview(st,'story')+'</div></article>').join('')
   + '</div></section><section class="wrap sect"><div class="sect-h row"><div><span class="eyebrow">From travellers</span><h2>Shared journals</h2></div><a class="btn ghost" href="#/dashboard/journal">Write yours</a></div>'
   + (pub.length ? '<div class="grid g2">'+pub.map(j => '<article class="story glass reveal"><span class="eyebrow">'+esc(j.date)+(j.destId && dest(j.destId)?' · '+dest(j.destId).n:'')+'</span><h3>'+esc(j.title)+'</h3><p>'+esc(j.body).replace(/\n/g,'<br>')+'</p><small>By '+esc(j.author)+'</small></article>').join('')+'</div>'
      : '<p class="empty glass">No shared journals yet. Write an entry in your dashboard and tick “Share as a travel story” to publish it here.</p>')
   + '</section>';
}};

 return {DETAIL_GROUPS, VIDEOS, ORIGINS, CULTURE_GUIDE, getDetail, videoSection, bindVideo, setupVideoPlayers};
};


