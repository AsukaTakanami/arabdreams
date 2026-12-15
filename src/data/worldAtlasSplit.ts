import type { Feature, Geometry, Polygon, Position } from 'geojson';
import { feature as topoToGeo, merge as topoMerge } from 'topojson-client';
import type { GeometryCollection, GeometryObject, Topology } from 'topojson-specification';

export interface ColdWarGeoProperties {
  gameId: string;
  geoName: string;
}

export type ColdWarFeature = Feature<Geometry, ColdWarGeoProperties>;

const EXCLUDED_ISO = new Set(['010', '260']);

// Historical Cold War unions dissolved into single seamless borders via topojson.merge
const COLD_WAR_MERGES: Array<{
  gameId: string;
  label: string;
  isoIds: string[];
  names?: string[];
}> = [
  {
    gameId: 'ussr',
    label: 'Soviet Union',
    isoIds: [
      '643', '804', '112', '233', '428', '440', '498', '268',
      '051', '031', '398', '860', '795', '762', '417',
    ],
  },
  {
    gameId: 'yugoslavia',
    label: 'Yugoslavia',
    isoIds: ['688', '191', '705', '070', '807', '499'],
    names: ['Kosovo'],
  },
  {
    gameId: 'czechoslovakia',
    label: 'Czechoslovakia',
    isoIds: ['203', '703'],
  },
  {
    gameId: 'sudan',
    label: 'Sudan',
    isoIds: ['729', '728'],
  },
  {
    gameId: 'ethiopia',
    label: 'Ethiopia',
    isoIds: ['231', '232'],
  },
  {
    gameId: 'somalia',
    label: 'Somalia',
    isoIds: ['706'],
    names: ['Somaliland'],
  },
  {
    gameId: 'pakistan',
    label: 'Pakistan',
    isoIds: ['586', '050'],
  },
  {
    gameId: 'cyprus',
    label: 'Cyprus',
    isoIds: ['196'],
    names: ['N. Cyprus'],
  },
  {
    gameId: 'israel',
    label: 'Israel',
    isoIds: ['376', '275'],
  },
];

// Individual ISO numeric IDs -> separate game country IDs
export const INDIVIDUAL_ISO_TO_GAME_ID: Record<string, string> = {
  // North & Central America & Caribbean
  '124': 'canada',
  '304': 'greenland',
  '840': 'usa',
  '484': 'mexico',
  '192': 'cuba',
  '332': 'haiti',
  '214': 'dominican_republic',
  '388': 'jamaica',
  '044': 'bahamas',
  '630': 'puerto_rico',
  '780': 'trinidad_tobago',
  '320': 'guatemala',
  '084': 'belize',
  '340': 'honduras',
  '222': 'el_salvador',
  '558': 'nicaragua',
  '188': 'costa_rica',
  '591': 'panama',

  // South America
  '170': 'colombia',
  '862': 'venezuela',
  '328': 'guyana',
  '740': 'suriname',
  '218': 'ecuador',
  '604': 'peru',
  '068': 'bolivia',
  '076': 'brazil',
  '600': 'paraguay',
  '858': 'uruguay',
  '032': 'argentina',
  '152': 'chile',
  '238': 'falkland_islands',

  // Western, Northern, Central & Southern Europe
  '826': 'uk',
  '372': 'ireland',
  '352': 'iceland',
  '578': 'norway',
  '752': 'sweden',
  '246': 'finland',
  '208': 'denmark',
  '250': 'france',
  '724': 'spain',
  '620': 'portugal',
  '528': 'netherlands',
  '056': 'belgium',
  '442': 'luxembourg',
  '756': 'switzerland',
  '040': 'austria',
  '380': 'italy',
  '300': 'greece',

  // Eastern Bloc (separate states)
  '616': 'poland',
  '348': 'hungary',
  '642': 'romania',
  '100': 'bulgaria',
  '008': 'albania',

  // Middle East
  '792': 'turkey',
  '422': 'lebanon',
  '760': 'syria',
  '368': 'iraq',
  '414': 'kuwait',
  '364': 'iran',
  '400': 'jordan',
  '818': 'egypt',
  '682': 'saudi',
  '634': 'qatar',
  '784': 'uae',
  '512': 'oman',

  // North Africa
  '434': 'libya',
  '788': 'tunisia',
  '012': 'algeria',
  '504': 'morocco',
  '732': 'western_sahara',

  // Sub-Saharan Africa
  '478': 'mauritania',
  '466': 'mali',
  '562': 'niger',
  '148': 'chad',
  '686': 'senegal',
  '270': 'gambia',
  '624': 'guinea_bissau',
  '324': 'guinea',
  '694': 'sierra_leone',
  '430': 'liberia',
  '384': 'ivory_coast',
  '854': 'burkina_faso',
  '288': 'ghana',
  '768': 'togo',
  '204': 'benin',
  '566': 'nigeria',
  '120': 'cameroon',
  '140': 'central_african_rep',
  '226': 'equatorial_guinea',
  '266': 'gabon',
  '178': 'congo_brazzaville',
  '180': 'congo',
  '262': 'djibouti',
  '404': 'kenya',
  '800': 'uganda',
  '646': 'rwanda',
  '108': 'burundi',
  '834': 'tanzania',
  '024': 'angola',
  '894': 'zambia',
  '454': 'malawi',
  '508': 'mozambique',
  '716': 'zimbabwe',
  '516': 'namibia',
  '072': 'botswana',
  '710': 'south_africa',
  '426': 'lesotho',
  '748': 'eswatini',
  '450': 'madagascar',

  // Asia-Pacific
  '004': 'afghanistan',
  '356': 'india',
  '144': 'sri_lanka',
  '524': 'nepal',
  '064': 'bhutan',
  '156': 'china',
  '496': 'mongolia',
  '408': 'north_korea',
  '410': 'south_korea',
  '392': 'japan',
  '158': 'taiwan',
  '104': 'burma',
  '764': 'thailand',
  '418': 'laos',
  '116': 'cambodia',
  '458': 'malaysia',
  '096': 'brunei',
  '360': 'indonesia',
  '626': 'timor_leste',
  '608': 'philippines',
  '598': 'papua_new_guinea',
  '036': 'australia',
  '554': 'new_zealand',
  '242': 'fiji',
  '090': 'solomon_islands',
  '548': 'vanuatu',
  '540': 'new_caledonia',
};

function findClosestVertexIndex(ring: Position[], target: [number, number]): number {
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < ring.length; i++) {
    const dx = ring[i][0] - target[0];
    const dy = ring[i][1] - target[1];
    const d = dx * dx + dy * dy;
    if (d < bestDist) {
      bestDist = d;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function splitRingByTwoVertices(
  ring: Position[],
  ptA: [number, number],
  ptB: [number, number],
  interiorPathAtoB: Position[]
): [Position[], Position[]] {
  // Normalize closed ring (drop duplicate closing point)
  const pts = ring.length > 1 &&
    ring[0][0] === ring[ring.length - 1][0] &&
    ring[0][1] === ring[ring.length - 1][1]
    ? ring.slice(0, -1)
    : [...ring];

  const idxA = findClosestVertexIndex(pts, ptA);
  const idxB = findClosestVertexIndex(pts, ptB);

  const forwardArc: Position[] = [];
  let i = idxA;
  while (true) {
    forwardArc.push(pts[i]);
    if (i === idxB) break;
    i = (i + 1) % pts.length;
  }

  const backwardArc: Position[] = [];
  let j = idxB;
  while (true) {
    backwardArc.push(pts[j]);
    if (j === idxA) break;
    j = (j + 1) % pts.length;
  }

  const revInterior = [...interiorPathAtoB].reverse();
  const poly1 = [...forwardArc, ...revInterior, forwardArc[0]];
  const poly2 = [...backwardArc, ...interiorPathAtoB, backwardArc[0]];
  return [poly1, poly2];
}

function clipRingLatitude(ring: Position[], latThreshold: number, keepNorth: boolean): Position[] {
  const pts = ring.length > 1 &&
    ring[0][0] === ring[ring.length - 1][0] &&
    ring[0][1] === ring[ring.length - 1][1]
    ? ring.slice(0, -1)
    : [...ring];

  const isInside = (p: Position) => (keepNorth ? p[1] >= latThreshold : p[1] <= latThreshold);
  const intersect = (a: Position, b: Position): Position => {
    const dy = b[1] - a[1];
    if (Math.abs(dy) < 1e-9) return [a[0], latThreshold];
    const t = (latThreshold - a[1]) / dy;
    return [a[0] + t * (b[0] - a[0]), latThreshold];
  };

  const out: Position[] = [];
  for (let i = 0; i < pts.length; i++) {
    const curr = pts[i];
    const prev = pts[(i + pts.length - 1) % pts.length];
    const currIn = isInside(curr);
    const prevIn = isInside(prev);
    if (currIn) {
      if (!prevIn) out.push(intersect(prev, curr));
      out.push(curr);
    } else if (prevIn) {
      out.push(intersect(prev, curr));
    }
  }
  if (out.length >= 3) {
    out.push(out[0]);
  }
  return out;
}

function splitGermany(germanyFeature: Feature<Geometry>): [ColdWarFeature, ColdWarFeature] {
  const geom = germanyFeature.geometry as Polygon;
  const ring = geom.coordinates[0];
  // Split between Hof/Czech tripoint (12.24, 50.27) and Lübeck Bay (10.94, 54.01)
  // forwardArc along ring goes from index ~12 (12.24,50.27) -> Bavaria -> West -> Lübeck (10.94,54.01)
  // backwardArc goes from Lübeck (10.94,54.01) -> Mecklenburg -> Oder -> Saxony -> Hof (12.24,50.27)
  const innerGermanBorder: Position[] = [
    [11.35, 50.42],
    [10.72, 50.82],
    [10.12, 51.35],
    [10.65, 51.95],
    [10.95, 52.75],
    [10.62, 53.35],
  ];
  const [westRing, eastRing] = splitRingByTwoVertices(
    ring,
    [12.2383, 50.2662],
    [10.9387, 54.0084],
    innerGermanBorder
  );

  return [
    {
      type: 'Feature',
      properties: { gameId: 'west_germany', geoName: 'West Germany' },
      geometry: { type: 'Polygon', coordinates: [westRing] },
    },
    {
      type: 'Feature',
      properties: { gameId: 'east_germany', geoName: 'East Germany' },
      geometry: { type: 'Polygon', coordinates: [eastRing] },
    },
  ];
}

function splitYemen(yemenFeature: Feature<Geometry>): [ColdWarFeature, ColdWarFeature] {
  const geom = yemenFeature.geometry as Polygon;
  const ring = geom.coordinates[0];
  // Split between Oman/Saudi tripoint (52.00, 19.00) and Bab-el-Mandeb (43.48, 12.64)
  // forwardArc follows South Arabian coast from (52.00, 19.00) -> Aden -> (43.48, 12.64)
  // backwardArc follows Red Sea & North Saudi border from (43.48, 12.64) -> (52.00, 19.00)
  const northSouthBorder: Position[] = [
    [44.2, 13.35],
    [44.95, 13.95],
    [45.35, 14.85],
    [46.85, 16.35],
    [49.2, 17.7],
  ];
  const [southRing, northRing] = splitRingByTwoVertices(
    ring,
    [52.0007, 18.9995],
    [43.483, 12.6372],
    northSouthBorder
  );

  return [
    {
      type: 'Feature',
      properties: { gameId: 'south_yemen', geoName: 'South Yemen' },
      geometry: { type: 'Polygon', coordinates: [southRing] },
    },
    {
      type: 'Feature',
      properties: { gameId: 'north_yemen', geoName: 'North Yemen' },
      geometry: { type: 'Polygon', coordinates: [northRing] },
    },
  ];
}

function splitVietnam(vietnamFeature: Feature<Geometry>): [ColdWarFeature, ColdWarFeature] {
  const geom = vietnamFeature.geometry as Polygon;
  const ring = geom.coordinates[0];
  // 17th parallel (Ben Hai River)
  const northRing = clipRingLatitude(ring, 17.0, true);
  const southRing = clipRingLatitude(ring, 17.0, false);

  return [
    {
      type: 'Feature',
      properties: { gameId: 'north_vietnam', geoName: 'North Vietnam' },
      geometry: { type: 'Polygon', coordinates: [northRing] },
    },
    {
      type: 'Feature',
      properties: { gameId: 'south_vietnam', geoName: 'South Vietnam' },
      geometry: { type: 'Polygon', coordinates: [southRing] },
    },
  ];
}

export function buildColdWarGeoFeatures(topology: Topology): ColdWarFeature[] {
  const countriesObj = topology.objects.countries as GeometryCollection<{ name?: string }>;
  const allGeoms = countriesObj.geometries as Array<GeometryObject<{ name?: string }>>;
  const collection = topoToGeo(topology, countriesObj);

  const consumedIndices = new Set<number>();
  const result: ColdWarFeature[] = [];

  // 1. Dissolve Cold War unions (USSR, Yugoslavia, Czechoslovakia, Sudan, Ethiopia, Somalia, Pakistan, Cyprus, Israel)
  for (const mergeSpec of COLD_WAR_MERGES) {
    const matchedGeoms: Array<GeometryObject<{ name?: string }>> = [];
    allGeoms.forEach((g, idx) => {
      const idStr = g.id !== undefined ? String(g.id).padStart(3, '0') : '';
      const nameStr = (g.properties as { name?: string } | undefined)?.name ?? '';
      if (
        (idStr && mergeSpec.isoIds.includes(idStr)) ||
        (mergeSpec.names && mergeSpec.names.includes(nameStr))
      ) {
        matchedGeoms.push(g);
        consumedIndices.add(idx);
      }
    });

    if (matchedGeoms.length > 0) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mergedGeom = topoMerge(topology, matchedGeoms as any) as unknown as Geometry;
      result.push({
        type: 'Feature',
        properties: { gameId: mergeSpec.gameId, geoName: mergeSpec.label },
        geometry: mergedGeom,
      });
    }
  }

  // 2. Process individual & split Cold War borders
  collection.features.forEach((feat, idx) => {
    if (consumedIndices.has(idx)) return;
    const rawId = feat.id !== undefined ? String(feat.id).padStart(3, '0') : '';
    const nameStr = (feat.properties as { name?: string } | null)?.name ?? '';
    if (EXCLUDED_ISO.has(rawId)) return;

    if (rawId === '276' && feat.geometry.type === 'Polygon') {
      const [frg, gdr] = splitGermany(feat);
      result.push(frg, gdr);
      return;
    }

    if (rawId === '887' && feat.geometry.type === 'Polygon') {
      const [southY, northY] = splitYemen(feat);
      result.push(southY, northY);
      return;
    }

    if (rawId === '704' && feat.geometry.type === 'Polygon') {
      const [nViet, sViet] = splitVietnam(feat);
      result.push(nViet, sViet);
      return;
    }

    const gameId = INDIVIDUAL_ISO_TO_GAME_ID[rawId];
    if (gameId) {
      result.push({
        type: 'Feature',
        properties: { gameId, geoName: nameStr || gameId },
        geometry: feat.geometry,
      });
    }
  });

  return result;
}
