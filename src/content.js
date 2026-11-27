// ─────────────────────────────────────────────────────────────────────────────
// All editable text lives here. Change names, the outro message, prices etc.
// ─────────────────────────────────────────────────────────────────────────────

export const PEOPLE = {
  her: 'Amanda',
  // Shown in the outro signature. Change to your name if you like.
  signature: 'Your co-pilot, forever',
};

export const TITLE = {
  line1: "Amanda's",
  line2: 'Aurora Quest',
  sub: 'A 30th-birthday road trip map',
};

export const START = {
  id: 'stockholm',
  name: 'Stockholm',
  label: 'START',
};

export const LOCATIONS = [
  {
    id: 'abisko',
    name: 'Abisko',
    tagline: 'Aurora Sky Station · Mt Nuolja',
    region: 'Abisko National Park, Lapland',
    icon: 'skystation',
    labelOffset: [-62, 6],
    route: ['stockholm', 'uppsala', 'gavle', 'soderhamn', 'hudiksvall', 'sundsvall', 'harnosand', 'ornskoldsvik',
      'umea', 'skelleftea', 'pitea', 'lulea', 'tore', 'overkalix', 'gallivare', 'svappavaara', 'kiruna', 'abisko'],
    drive: { km: 1330, hours: 16, minutes: 0, via: 'E4 along the coast, then E10 past Kiruna' },
    stops: ['Sundsvall', 'Umeå', 'Luleå', 'Kiruna'],
    famousFor:
      'Often called the best place on Earth to see the northern lights. A local microclimate, the “Blue Hole of Abisko”, tears an opening in the clouds above lake Torneträsk even when the rest of Lapland is overcast.',
    focus:
      'Pure aurora. Everything here is built around the sky: an evening chairlift up Mt Nuolja to the Aurora Sky Station, guided viewing, Lapland dinners by candlelight, and a national park with no light pollution.',
    services: [
      { icon: 'lift', title: 'Night Visit to Aurora Sky Station', text: '≈20 min open chairlift up Nuolja, guided viewing, warm drinks & northern delicacies. Last lift down 01:00. From 1,295 SEK.' },
      { icon: 'dinner', title: 'Northern Light Dinner', text: 'Four-course set menu inspired by Lapland, served 900 m up at the station. Overalls & boots included. From 2,395 SEK.' },
      { icon: 'bed', title: 'STF Abisko Turiststation', text: 'Hotel rooms, cabins and hostel beds right at the park entrance, with sauna and Restaurant Kungsleden.' },
      { icon: 'husky', title: 'Dog sledding & snowshoeing', text: 'Day tours through the national park with local partners. Ice climbing and ski touring on request.' },
      { icon: 'lavvu', title: 'Lavvu plan B', text: 'If the wind closes the lift, the evening moves to a cosy Sámi lavvu in the park. Aurora still welcome.' },
    ],
    season: 'Aurora season 19 Oct 2026 – 27 Mar 2027 · best mid-Nov to mid-Mar',
    daylight: 'Mid-January: the sun has just returned, ~3 h of blue twilight, ~20 h of darkness.',
    reviews: [
      { name: 'Daisy', source: 'Space.com', stars: 5, text: 'I saw the lights on all three nights of my stay. On a night with a poor forecast the Blue Hole still cleared a window to the stars.' },
      { name: 'Visitor', source: 'Wanderlog', stars: 5, text: 'The most amazing part of the trip was definitely taking the chairlift through the dark to the top of the mountain.' },
      { name: 'Visitor', source: 'Reviews.co.uk', stars: 4, text: 'The booking was a bit confusing, but we got lucky and saw lights on our night, so that made the entire experience worth it.' },
      { name: 'Visitor', source: 'Wanderlog', stars: 5, text: 'Staff were friendly and accommodating, providing warm clothing and serving warm drinks at the station.' },
    ],
    links: [
      { label: 'auroraskystation.se', href: 'https://auroraskystation.se' },
      { label: 'STF Abisko Turiststation', href: 'https://www.swedishtouristassociation.com/facilities/stf-abisko-turiststation/' },
    ],
    coords: '68.35° N, 18.83° E',
    palette: { a: '#54f0b0', b: '#2ad5ff' },
  },
  {
    id: 'jukkasjarvi',
    name: 'Icehotel',
    tagline: 'Jukkasjärvi · Torne river',
    region: 'Jukkasjärvi, 17 km east of Kiruna',
    icon: 'icehotel',
    labelOffset: [26, 6],
    route: ['stockholm', 'uppsala', 'gavle', 'soderhamn', 'hudiksvall', 'sundsvall', 'harnosand', 'ornskoldsvik',
      'umea', 'skelleftea', 'pitea', 'lulea', 'tore', 'overkalix', 'gallivare', 'svappavaara', 'jukkasjarvi'],
    drive: { km: 1245, hours: 14, minutes: 30, via: 'E4 to Luleå, then E10 towards Kiruna' },
    stops: ['Sundsvall', 'Umeå', 'Luleå', 'Gällivare'],
    famousFor:
      'The original ice hotel, built new every winter since 1989 from ice harvested on the Torne river. Far north of the Arctic Circle, with wide open river ice where the aurora reflects below as well as above.',
    focus:
      'Art and arctic living. Sleep at −5 °C in a hand-carved Art Suite, toast in a glass made of ice, then follow a snowmobile trail to a wilderness spot where the sky does its thing.',
    services: [
      { icon: 'ice', title: 'Art Suites & ice rooms', text: 'ICEHOTEL 37 opens 11 Dec 2026. Each suite is designed by hand-picked artists. Warm chalets and hotel rooms available too.' },
      { icon: 'snowmobile', title: 'Northern lights snowmobile safari', text: 'Evening ride to a wilderness viewpoint with dinner in a cabin. Also by dog sled or on an aurora photography tour.' },
      { icon: 'bar', title: 'Icebar & ICEHOTEL 365', text: 'Ice-glass cocktails in the Icebar, plus year-round ice suites kept frozen by solar power in summer.' },
      { icon: 'carve', title: 'Ice sculpting class', text: 'Chisel your own ice art under guidance. Cross-country skiing and husky kennel visits nearby.' },
      { icon: 'dinner', title: 'The Old Homestead restaurant', text: 'Arctic ingredients, open 11 Dec 2026 – 28 Mar 2027. Morning wake-up with hot lingonberry juice and a sauna.' },
    ],
    season: 'Winter hotel 11 Dec 2026 – April 2027',
    daylight: 'Mid-January: ~2–3 h of pastel daylight, long blue hours, dark by 15:00.',
    reviews: [
      { name: 'Gregory', source: 'Hotels.com · 8/10', stars: 4, text: 'Ice sculptures in every room are amazing. We also had a good night to take pictures of the northern lights.' },
      { name: 'Michelin Guide', source: 'Editorial', stars: 5, text: 'The circle of ice: the hotel that melts every year and returns, re-imagined, every December.' },
      { name: 'Guests', source: 'Travelocity · 9.0/10', stars: 5, text: 'Memorable one-of-a-kind stay. The breakfast buffet and the warm lounge after a cold night are highlights.' },
      { name: 'The Week', source: 'Review', stars: 5, text: 'The world’s coolest destination. The lights are famously fickle, but the place itself is worth the trip.' },
    ],
    links: [{ label: 'icehotel.com', href: 'https://www.icehotel.com' }],
    coords: '67.85° N, 20.60° E',
    palette: { a: '#8fe3ff', b: '#b07cff' },
  },
  {
    id: 'harads',
    name: 'Treehotel',
    tagline: 'Harads · Lule river valley',
    region: 'Harads, 90 km north-west of Luleå',
    icon: 'treehotel',
    labelOffset: [-64, 6],
    route: ['stockholm', 'uppsala', 'gavle', 'soderhamn', 'hudiksvall', 'sundsvall', 'harnosand', 'ornskoldsvik',
      'umea', 'skelleftea', 'pitea', 'lulea', 'boden', 'harads'],
    drive: { km: 1000, hours: 11, minutes: 30, via: 'E4 to Luleå, then road 97 via Boden' },
    stops: ['Gävle', 'Sundsvall', 'Umeå', 'Luleå'],
    famousFor:
      'Seven design tree-rooms suspended 4–6 m up in the pine forest above the Lule river. Just below the Arctic Circle, with dark skies and a north-facing aurora window built into the biggest room.',
    focus:
      'Design and quiet. Mirrorcube, UFO, Bird’s Nest, Blue Cone, Dragonfly, Biosphere and Snøhetta’s 7th Room. Nights are for the sauna, the forest and whatever the sky decides.',
    services: [
      { icon: 'tree', title: 'Seven unique tree-rooms', text: 'Mirrorcube (16 m², for two) to the 7th Room, which sleeps five with a lounge, pellet stove and north-facing aurora window.' },
      { icon: 'sauna', title: 'Tree Sauna & hot tub', text: 'A sauna up in the trees with an outdoor tub on the hillside. The best seat in the house when the sky turns green.' },
      { icon: 'snowmobile', title: 'Northern lights snowmobile tour', text: 'Out after dark across the frozen Lule river, with a candle-lit dinner in a heated tipi on the ice.' },
      { icon: 'camera', title: 'Aurora photography workshop', text: 'Learn to shoot the lights. Dog sledding, ice fishing and snowshoe treks on request.' },
      { icon: 'dinner', title: 'Britta’s Guesthouse', text: 'Check-in, breakfast and a restaurant focused on wild game and local ingredients. Transfer from Luleå airport 1,850 SEK/vehicle.' },
    ],
    season: 'Open all year · aurora Sept – March',
    daylight: 'Mid-January: ~4 h of low golden daylight, then a long, dark, star-filled night.',
    reviews: [
      { name: 'Guest', source: 'Traveloka', stars: 5, text: 'The Mirrorcube, our final destination, was camouflaged by the forest reflections and surpassed all of our expectations.' },
      { name: 'Guest', source: 'Traveloka', stars: 5, text: 'We were lucky enough to see the northern lights, right from the room.' },
      { name: 'Guest', source: 'Trip.com', stars: 4, text: 'The 7th Room and the Biosphere are very well designed and innovative. Breakfast was simple, the rooms unforgettable.' },
      { name: 'Guests', source: 'Expedia · 9.2/10', stars: 5, text: '45 of 68 guests gave it a perfect 10. Praise for the design and the silence of the forest.' },
    ],
    links: [{ label: 'treehotel.se', href: 'https://treehotel.se' }],
    coords: '66.07° N, 20.97° E',
    palette: { a: '#b6ff8a', b: '#54f0b0' },
  },
];

// Calendar month: January 2027 (month index is 0-based).
export const CALENDAR = { year: 2027, month: 0 };

export const OUTRO = {
  heading: 'Happy 30th, Amanda',
  lines: [
    'Thirty trips around the sun,',
    'and now one trip up to where the sky dances.',
    'Pack warm socks and your best bad jokes.',
    'The car is charged. The route is yours.',
    'I will drive. You chase the lights.',
  ],
  closing: 'See you under the aurora.',
};

export const UI = {
  giftHint: 'Tap to open',
  mapHint: 'Tap a destination to check in',
  back: 'Back to map',
  choose: 'Choose this one',
  pickDate: 'Pick a date',
  confirmDate: 'Confirm date',
  lockIn: 'Lock it in',
  change: 'Change something',
  resetTitle: 'Start over?',
  resetText: 'This clears your destination and date, re-wraps the gift and starts from the beginning.',
  resetYes: 'Yes, start over',
  resetNo: 'Keep going',
};
