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
    id: 'hogakusten',
    name: 'Höga Kusten',
    tagline: 'Hornöberget · Skuleberget · the sea',
    region: 'Höga Kusten, Ångermanland',
    icon: 'highcoast',
    labelOffset: [22, 2],
    pinOffset: [22, -46],
    route: ['stockholm', 'uppsala', 'gavle', 'soderhamn', 'hudiksvall', 'sundsvall', 'harnosand', 'hornoberget'],
    drive: { km: 445, hours: 4, minutes: 50, via: 'E4 all the way, over the High Coast Bridge' },
    stops: ['Gävle', 'Hudiksvall', 'Sundsvall', 'Härnösand'],
    famousFor:
      'A UNESCO World Heritage coast where the land is still rising out of the sea. The highest coastline in the world, almost no light pollution, and when the sky turns green it does so twice: once above you and once in the black water of the Bothnian Sea.',
    focus:
      'Sea, cliffs and silence. A hotel on top of Hornöberget looking straight down on the High Coast Bridge, Skuleberget and the national park half an hour north, hot tubs by the water and a coast that is at its darkest in January.',
    services: [
      { icon: 'sauna', title: 'Hotell Höga Kusten', text: 'On Hornöberget above the Ångermanälven and the lit-up High Coast Bridge. Outdoor hot tub with the view, sauna, gym, restaurant and a big breakfast buffet.' },
      { icon: 'tree', title: 'Skuleberget & FriluftsByn', text: 'Winter hike up the 286 m Skuleberget to the Toppstuga cabin, 35 min north in Docksta. Vinterparken opens in February.' },
      { icon: 'pin', title: 'Skuleskogen National Park', text: 'Winter hiking among the red cliffs and Slåttdalsskrevan. The Naturum Höga Kusten car park is ploughed all winter.' },
      { icon: 'ice', title: 'Lappudden Friluftscenter', text: 'Wood-fired sauna and outdoor hot tub by the sea in Nordingrå. Winter glamping nearby with dinner, sauna and snowshoes included.' },
      { icon: 'bar', title: 'High Coast Distillery', text: 'Whisky tasting at the distillery in Bjärtrå on the river, 20 minutes from the hotel. Someone else drives home.' },
    ],
    season: 'Darkest and best Nov – Feb · Vinterparken Feb – Mar',
    daylight: 'Mid-January: sunrise 09:15, sunset 14:45. About 16 h of real darkness.',
    reviews: [
      { name: 'Guest', source: 'Expedia · 8.8/10, 657 reviews', stars: 5, text: 'The location is perfect for excursions in Höga Kusten, with an incredible view of the High Coast Bridge.' },
      { name: 'Guest', source: 'Hotels.com · 8.6/10', stars: 5, text: 'The outdoor hot tub has breathtaking views of the surrounding landscape. Breakfast buffet is included.' },
      { name: 'Guest', source: 'Expedia', stars: 4, text: 'A bit dated and the dinner menu is short, but the view and the breakfast make up for it.' },
      { name: 'Guests', source: 'Trip.com · 8.5/10', stars: 4, text: 'Quiet, scenic and right on the E4. A good base for the whole High Coast.' },
    ],
    links: [
      { label: 'hogakusten.com', href: 'https://www.hogakusten.com/en/hornoberget' },
      { label: 'Hotell Höga Kusten', href: 'https://www.hotellhogakusten.se' },
    ],
    coords: '62.80° N, 17.93° E',
    palette: { a: '#54f0b0', b: '#2ad5ff' },
  },
  {
    id: 'jarvso',
    name: 'Järvsö',
    tagline: 'Hälsingland · Ljusnan valley',
    region: 'Järvsö, Hälsingland',
    icon: 'skihill',
    labelOffset: [20, 10],
    pinOffset: [-28, -48],
    route: ['stockholm', 'uppsala', 'gavle', 'soderhamn', 'tonnebro', 'bollnas', 'jarvso'],
    drive: { km: 290, hours: 3, minutes: 30, via: 'E4 to Tönnebro, then road 83' },
    stops: ['Uppsala', 'Gävle', 'Söderhamn', 'Bollnäs'],
    famousFor:
      'Hälsingland’s winter village: the ski hill named Sweden’s ski resort of the year 2024, a Nordic wildlife park with lynx and wolverine, UNESCO-listed decorated farmhouses, and a wide river valley with dark skies to the north.',
    focus:
      'Cosy and active. Ski in the evening under the lights, meet the animals at Järvzoo, sleep in a 1905 spa hotel and step outside at night: the valley faces north and the lights, when they come, rise over the forest.',
    services: [
      { icon: 'lift', title: 'Järvsöbacken', text: '23 runs and 9 lifts, named Swedish ski resort of the year 2024. Evening skiing, rentals and ski school for beginners.' },
      { icon: 'husky', title: 'Järvzoo', text: 'Nordic wildlife park open in winter: lynx, wolverine, wolf, reindeer, moose and brown bear on a 3 km boardwalk through the forest.' },
      { icon: 'bed', title: 'Hotell Järvsöbaden', text: 'Classic wooden hotel from 1905 with bright traditional rooms, a spa at reduced price for guests and a well-loved kitchen. Book dinner ahead.' },
      { icon: 'camera', title: 'Hälsingegårdar', text: 'UNESCO World Heritage farmhouses with painted interiors in the villages around Järvsö. Some open on request in winter.' },
      { icon: 'snowmobile', title: 'Upplev Järvsö', text: 'Local guides for snowshoe walks, winter adventures and cross-country tracks all around the village.' },
    ],
    season: 'Ski season Dec – April · darkest skies Dec – Jan',
    daylight: 'Mid-January: sunrise 09:00, sunset 15:00. About 15 h of darkness.',
    reviews: [
      { name: 'Guest', source: 'Hotels.com · 8.8/10', stars: 5, text: 'Staff were very friendly, the location very beautiful and clean. They cooked for me at no extra cost after a late arrival.' },
      { name: 'Guests', source: 'Expedia · 9.0/10', stars: 5, text: 'Bright traditional rooms, a lovely old building and a spa you can use at a reduced price.' },
      { name: 'Vi Bilägare', source: 'Travel feature', stars: 5, text: 'Järvsö: a winter land with wild notes. Skiing, animals and Hälsingland food in one small village.' },
      { name: 'Ski industry', source: 'Årets Skidanläggning 2024', stars: 5, text: 'Järvsöbacken was named Swedish ski resort of the year for 2024.' },
    ],
    links: [
      { label: 'jarvso.se', href: 'https://www.jarvso.se' },
      { label: 'Hotell Järvsöbaden', href: 'https://www.jarvsobaden.se' },
    ],
    coords: '61.72° N, 16.17° E',
    palette: { a: '#b6ff8a', b: '#54f0b0' },
  },
  {
    id: 'orsa',
    name: 'Fryksås',
    tagline: 'Orsa · Grönklitt · Dalarna',
    region: 'Fryksås fäbod, above Orsa',
    icon: 'fabod',
    labelOffset: [-64, 2],
    pinOffset: [-4, -50],
    route: ['stockholm', 'enkoping', 'sala', 'avesta', 'hedemora', 'borlange', 'leksand', 'rattvik', 'mora', 'orsa', 'fryksas'],
    drive: { km: 330, hours: 4, minutes: 10, via: 'E18 to Enköping, then road 70 along Siljan' },
    stops: ['Enköping', 'Avesta', 'Borlänge', 'Rättvik', 'Mora'],
    famousFor:
      'One of Sweden’s oldest and largest fäbod villages, 500 m up on the hillside above lake Orsa with a view south over Siljan. Next door: Orsa Grönklitt and the Nordic predator park. Up here the village lights are below you and the sky is wide open.',
    focus:
      'Dalarna at its most atmospheric. Timber cabins, torch-lit sleigh rides, game stew by the fire, bears and wolves next door, and a hillside that looks north over nothing but forest.',
    services: [
      { icon: 'bed', title: 'Fryksås Hotell & Gestgifveri', text: 'Historic inn in the fäbod village, 10 minutes from Orsa Grönklitt and connected to the cross-country trails. Member of Historic Hotels of Europe.' },
      { icon: 'husky', title: 'Orsa Rovdjurspark', text: 'The Nordic predator park: brown bear, wolf, lynx, wolverine and more, open all year round.' },
      { icon: 'snowmobile', title: 'Torch-lit sleigh ride', text: 'Horse and sleigh through the forest from Grönklitt to Fryksås for a game stew dinner, then back under the stars. Dog sledding also on offer.' },
      { icon: 'lift', title: 'Orsa Grönklitt', text: 'Ski area with evening skiing, a floating sauna on the lake and groomed cross-country tracks that start at the hotel door.' },
      { icon: 'tree', title: 'Trollskogen & Siljan', text: 'Snowshoe walks in the troll forest, and Mora, Rättvik and Tällberg along lake Siljan for day trips.' },
    ],
    season: 'Winter season Dec – April · sleigh rides on request',
    daylight: 'Mid-January: sunrise 08:55, sunset 15:05. About 15 h of darkness.',
    reviews: [
      { name: 'Guest', source: 'Expedia · 9.0/10, 141 reviews', stars: 5, text: 'We got a room with a view over lake Orsa and Siljan to the south, and it was magical.' },
      { name: 'Guest', source: 'Hotels.com', stars: 5, text: 'Dinner was as good as it gets, with fantastic service. Fantastic views from the hotel.' },
      { name: 'Guest', source: 'Expedia', stars: 4, text: 'The room was small and breakfast simple, but the quality was good and the view makes up for everything.' },
      { name: 'Historic Hotels of Europe', source: 'Editorial', stars: 5, text: 'A genuine fäbod inn in one of Sweden’s oldest summer-pasture villages.' },
    ],
    links: [
      { label: 'fryksashotell.se', href: 'https://www.fryksashotell.se' },
      { label: 'orsagronklitt.se', href: 'https://www.orsagronklitt.se/en/' },
    ],
    coords: '61.18° N, 14.55° E',
    palette: { a: '#8fe3ff', b: '#b07cff' },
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
