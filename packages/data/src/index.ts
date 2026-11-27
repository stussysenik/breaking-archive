export interface SeedEvent {
  id: string;
  name: string;
  founded: number | null;
  origin: string | null;
  sourceUrl: string | null;
}

export interface SeedResult {
  year: number;
  eventId: string;
  category: string;
  winner: string;
  runnerUp: string;
  place: string;
  sourceUrl: string;
}

export interface SeedMedia {
  eventId: string;
  year: number;
  title: string;
  round: string;
}

const boty = 'https://en.wikipedia.org/wiki/Battle_of_the_Year';
const rbc1 = 'https://en.wikipedia.org/wiki/Red_Bull_BC_One';
const ibc = 'https://en.wikipedia.org/wiki/International_B-Boy_Championships';

export const events: SeedEvent[] = [
  { id: 'boty', name: 'battle of the year', founded: 1990, origin: 'germany', sourceUrl: boty },
  { id: 'ibe', name: 'the notorious ibe', founded: 1998, origin: 'netherlands', sourceUrl: null },
  { id: 'chelles', name: 'chelles battle pro', founded: 2001, origin: 'france', sourceUrl: null },
  { id: 'rbc1', name: 'red bull bc one', founded: 2004, origin: 'switzerland', sourceUrl: rbc1 },
  { id: 'r16', name: 'r-16 korea', founded: 2007, origin: 'south korea', sourceUrl: null },
  { id: 'ibc', name: 'international b-boy championships', founded: null, origin: null, sourceUrl: ibc },
  { id: 'ubc', name: 'uk b-boy championships', founded: null, origin: null, sourceUrl: null },
  { id: 'fss', name: 'freestyle session', founded: null, origin: null, sourceUrl: null },
  { id: 'wdsf', name: 'wdsf world breaking championship', founded: null, origin: null, sourceUrl: null },
];

type Row = readonly [number, string, string];
const rows = (eventId: string, category: string, place: string, sourceUrl: string, data: Row[]): SeedResult[] =>
  data.map(([year, winner, runnerUp]) => ({ year, eventId, category, winner, runnerUp, place, sourceUrl }));

const botyCrew: Row[] = [
  [1990, 'tdb', 'crazy force crew'], [1991, 'battle squad', 'tdb'], [1992, 'battle squad', 'second 2 none'],
  [1993, 'always rockin tuff', 'fresh force'], [1994, 'vlinke vuesse', 'enemy squad'], [1995, 'the family', 'enemy squad'],
  [1996, 'toys in effect', 'enemy squad'], [1997, 'style elements', 'south side rockers'], [1998, 'rock force', 'the family'],
  [1999, 'suicidal lifestyle', 'rock force'], [2000, 'flying steps', 'waseda breakers'], [2001, 'wanted', 'team ohh'],
  [2002, 'expression crew', 'vagabonds'], [2003, 'pockémon', 'expression crew'], [2004, 'gamblerz', 'fantastik armada'],
  [2005, 'last for one', 'ichigeki'], [2006, 'vagabonds', 'last for one'], [2007, 'extreme crew', 'turn phrase crew'],
  [2008, 'top 9', 't.i.p. crew'], [2009, 'gamblerz', 'top 9'], [2010, 'jinjo crew', 'mortal combat'],
  [2011, 'vagabonds', 'battle born'], [2012, 'vagabonds', 'flooriorz'], [2013, 'fusion mc', 'the ruggeds'],
  [2014, 'predatorz', 'fusion mc'], [2015, 'flooriorz', 'kienjuice'], [2016, 'flooriorz', 'melting force'],
  [2017, 'flooriorz', 'vagabonds'], [2018, 'jinjo crew', 'foundnation'], [2019, 'last squad', 'artistreet'],
  [2021, 'jinjo crew', 'the ruggeds'], [2022, 'the ruggeds', 'flooriorz'], [2023, 'predatorz', 'flow xl'],
  [2025, 'the ruggeds', 'foundnation'],
];

const botySolo: Row[] = [
  [2009, 'lilou', 'morris'], [2010, 'thesis', 'alkolil'], [2011, 'niek', 'vicious victor'], [2012, 'niek', 'hill'],
  [2013, 'menno', 'thesis'], [2014, 'alkolil', 'kleju'], [2015, 'menno', 'alkolil'], [2016, 'bruce almighty', 'nasso'],
  [2017, 'onel', 'mowgly'], [2018, 'dany', 'beetle'], [2019, 'zeku', 'pac pac'], [2023, 'phil wizard', 'onton'],
];

const botyBgirl: Row[] = [
  [2009, 'shie-chan and narumi', '—'], [2010, 'ayumi and micchan', '—'], [2011, 'eri fenesis and yurie', '—'],
  [2012, 'nao and nagi', '—'], [2013, 'kanami and myw', '—'], [2014, 'shie-chan and nagi', '—'],
  [2015, 'ayane and noa', '—'], [2016, 'ayu and ami', '—'], [2017, 'yasmin and miju', '—'],
  [2018, 'ayane', '—'], [2019, 'lil mami', '—'], [2023, 'ayumi and sarah bee', '—'],
];

type PlacedRow = readonly [number, string, string, string];
const placed = (eventId: string, category: string, sourceUrl: string, data: PlacedRow[]): SeedResult[] =>
  data.map(([year, winner, runnerUp, place]) => ({ year, eventId, category, winner, runnerUp, place, sourceUrl }));

const rbc1Solo: PlacedRow[] = [
  [2004, 'omar', 'might zulu kingz', 'biel, switzerland'], [2005, 'lilou', 'pockemon', 'berlin, germany'],
  [2006, 'hong 10', 'drifterz', 'são paulo, brazil'], [2007, 'ronnie', 'full force / super cr3w', 'johannesburg, south africa'],
  [2008, 'wing', 'jinjo', 'paris, france'], [2009, 'lilou', 'pockemon', 'new york city, united states'],
  [2010, 'neguin', 'tsunami all-stars', 'tokyo, japan'], [2011, 'roxrite', 'renegade rockers', 'moscow, russia'],
  [2012, 'mounir', 'vagabonds', 'rio de janeiro, brazil'], [2013, 'hong 10', 'drifterz / 7 commandoz', 'seoul, south korea'],
  [2014, 'menno', 'hustle kidz', 'paris, france'], [2015, 'victor', 'squadron / mf kidz', 'rome, italy'],
  [2016, 'issei', 'foundnation', 'nagoya, japan'], [2017, 'menno', 'hustle kidz', 'amsterdam, netherlands'],
  [2018, 'lil zoo', 'lhiba king zoo', 'zurich, switzerland'], [2019, 'menno', 'hustle kidz', 'mumbai, india'],
  [2020, 'shigekix', 'k.a.k.b.', 'salzburg, austria'], [2021, 'amir', 'predatorz', 'gdańsk, poland'],
  [2022, 'victor', 'squadron / mf kidz', 'new york city, united states'], [2023, 'hong 10', 'flow xl', 'paris, france'],
  [2024, 'menno', 'hustle kidz', 'rio de janeiro, brazil'], [2025, 'issin', 'body carnival', 'tokyo, japan'],
];

const rbc1Bgirl: PlacedRow[] = [
  [2018, 'ami', 'good foot crew', 'zurich, switzerland'], [2019, 'kastet', '3:16', 'mumbai, india'],
  [2020, 'kastet', '3:16', 'salzburg, austria'], [2021, 'logistx', 'underground flow', 'gdańsk, poland'],
  [2022, 'india', 'hustle kidz / heavyhitters', 'new york city, united states'], [2023, 'ami', 'good foot crew', 'paris, france'],
  [2024, 'india', 'hustle kidz / heavyhitters', 'rio de janeiro, brazil'], [2025, 'riko', 'one piece crew', 'tokyo, japan'],
];

const ibcRows: Row[] = [
  [1996, 'evo', '—'], [1997, 'evo', '—'], [1998, 'evo', '—'], [2001, 'sonic', '—'], [2002, 'super g', '—'],
  [2003, 'ruen', '—'], [2004, 'physicx', '—'], [2005, 'roxrite', '—'], [2006, 'mouse', '—'], [2007, 'menno', '—'],
  [2008, 'kosto', '—'], [2009, 'morris', '—'], [2010, 'flying buddha', '—'], [2011, 'morris', '—'],
  [2012, 'kareem', '—'], [2013, 'menno', '—'], [2014, 'lilou', '—'], [2016, 'sunni', '—'],
  [2017, 'sunni', '—'], [2019, 'kid karam', '—'],
];

export const results: SeedResult[] = [
  ...rows('boty', 'crew', 'montpellier / international', boty, botyCrew),
  ...rows('boty', 'solo', 'montpellier / international', boty, botySolo),
  ...rows('boty', 'b-girl', 'international', boty, botyBgirl),
  ...placed('rbc1', 'solo', rbc1, rbc1Solo),
  ...placed('rbc1', 'b-girl', rbc1, rbc1Bgirl),
  ...rows('ibc', 'solo', 'international', ibc, ibcRows),
];

export const media: SeedMedia[] = [
  { eventId: 'boty', year: 2005, title: 'battle of the year 2005 — world final', round: 'world final' },
  { eventId: 'boty', year: 2018, title: 'battle of the year 2018 — world final', round: 'world final' },
  { eventId: 'rbc1', year: 2019, title: 'red bull bc one 2019 — world final', round: 'world final' },
  { eventId: 'rbc1', year: 2023, title: 'red bull bc one 2023 — world final', round: 'world final' },
  { eventId: 'rbc1', year: 2025, title: 'red bull bc one 2025 — world final', round: 'world final' },
];

export const sourceUrls = { boty, rbc1, ibc };
