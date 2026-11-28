import type { LotteryBooth } from '../data/booths47';
import { pythagoreanReduce } from './numerology';

export const EHO_2026_DEG = 165; // South-Southeast (南南東やや南) for 2026 (丙午)
export const WEALTH_WEST_DEG = 270; // Traditional Japanese Feng Shui wealth direction (西)

export const TAKARAKUJI_OFFICIAL_MAP_URL = 'https://www.takarakuji-official.jp/map/';

export interface GeoPoint {
  lat: number;
  lng: number;
  label?: string;
}

export interface ScoredBooth {
  booth: LotteryBooth;
  distanceKm: number;
  bearingDeg: number;
  compassSector: 'N' | 'NE' | 'E' | 'SE' | 'SSE' | 'S' | 'SW' | 'W' | 'NW';
  karmicScore: number; // 0..100
  directionMatchType: 'eho2026' | 'wealthWest' | 'deity' | 'general';
  breakdown: {
    directionPoints: number; // max 40
    reputationPoints: number; // max 30
    numerologyPoints: number; // max 20
    proximityPoints: number; // max 10
  };
}

const toRad = (deg: number) => (deg * Math.PI) / 180;
const toDeg = (rad: number) => (rad * 180) / Math.PI;

/**
 * Great-circle Haversine distance in kilometers.
 */
export function haversineKm(a: GeoPoint, b: GeoPoint): number {
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h = sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLng * sinLng;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * Initial compass bearing in degrees [0, 360) from point A to point B.
 * 0° = North, 90° = East, 165° = SSE (2026 Eho), 180° = South, 270° = West.
 */
export function calculateBearingDeg(from: GeoPoint, to: GeoPoint): number {
  const lat1 = toRad(from.lat);
  const lat2 = toRad(to.lat);
  const dLng = toRad(to.lng - from.lng);
  const y = Math.sin(dLng) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

export function angularDiffDeg(a: number, b: number): number {
  const diff = Math.abs(((a - b + 540) % 360) - 180);
  return diff;
}

export function bearingToCompassSector(deg: number): ScoredBooth['compassSector'] {
  const norm = ((deg % 360) + 360) % 360;
  if (norm >= 152 && norm <= 178) return 'SSE'; // Highlight 2026 Eho zone!
  if (norm >= 337.5 || norm < 22.5) return 'N';
  if (norm < 67.5) return 'NE';
  if (norm < 112.5) return 'E';
  if (norm < 152) return 'SE';
  if (norm < 202.5) return 'S';
  if (norm < 247.5) return 'SW';
  if (norm < 292.5) return 'W';
  return 'NW';
}

function postalNumerologyDigit(postalCode: string): number {
  const digits = postalCode.replace(/\D/g, '');
  let sum = 0;
  for (const ch of digits) sum += Number(ch);
  return pythagoreanReduce(sum || 1, false);
}

/**
 * Scores a booth's "Karmic Match" (0–100) relative to user's origin, Life Path, and Guardian Deity bearing.
 */
export function scoreBoothKarmicMatch(
  booth: LotteryBooth,
  origin: GeoPoint,
  lifePath = 7,
  deityDirectionDeg = EHO_2026_DEG
): ScoredBooth {
  const distanceKm = haversineKm(origin, { lat: booth.lat, lng: booth.lng });
  const bearingDeg = calculateBearingDeg(origin, { lat: booth.lat, lng: booth.lng });
  const compassSector = bearingToCompassSector(bearingDeg);

  // 1. Direction Harmony (max 40 pts)
  const diffEho = angularDiffDeg(bearingDeg, EHO_2026_DEG);
  const diffWest = angularDiffDeg(bearingDeg, WEALTH_WEST_DEG);
  const diffDeity = angularDiffDeg(bearingDeg, deityDirectionDeg);

  const minDiff = Math.min(diffEho, diffWest, diffDeity);
  let directionMatchType: ScoredBooth['directionMatchType'] = 'general';
  if (minDiff <= 38) {
    if (diffEho === minDiff) directionMatchType = 'eho2026';
    else if (diffDeity === minDiff) directionMatchType = 'deity';
    else directionMatchType = 'wealthWest';
  }
  const directionPoints = Math.round(Math.max(8, 40 - (minDiff / 180) * 32));

  // 2. Sacred Booth Reputation (max 30 pts)
  const reputationPoints = booth.reputationTier * 5 + (booth.isSacred ? 5 : 0);

  // 3. Place Numerology Resonance (max 20 pts)
  const placeNum = postalNumerologyDigit(booth.postalCode);
  const lpSingle = pythagoreanReduce(lifePath, false);
  const numDelta = Math.min(Math.abs(placeNum - lpSingle), 9 - Math.abs(placeNum - lpSingle));
  const numerologyPoints = Math.max(6, 20 - numDelta * 3);

  // 4. Proximity Convenience (max 10 pts)
  const proximityPoints =
    distanceKm <= 3 ? 10 : distanceKm <= 15 ? 8 : distanceKm <= 50 ? 6 : distanceKm <= 180 ? 4 : 2;

  const karmicScore = Math.min(
    99,
    directionPoints + reputationPoints + numerologyPoints + proximityPoints
  );

  return {
    booth,
    distanceKm: Number(distanceKm.toFixed(1)),
    bearingDeg: Math.round(bearingDeg),
    compassSector,
    karmicScore,
    directionMatchType,
    breakdown: {
      directionPoints,
      reputationPoints,
      numerologyPoints,
      proximityPoints,
    },
  };
}

export function buildGoogleMapsDirectionsUrl(booth: LotteryBooth, origin?: GeoPoint): string {
  const dest = encodeURIComponent(`${booth.nameJa} ${booth.lat},${booth.lng}`);
  const originPart = origin ? `&origin=${origin.lat},${origin.lng}` : '';
  return `https://www.google.com/maps/dir/?api=1${originPart}&destination=${dest}&travelmode=transit`;
}

export function buildAppleMapsDirectionsUrl(booth: LotteryBooth): string {
  const q = encodeURIComponent(booth.nameJa);
  return `https://maps.apple.com/?daddr=${booth.lat},${booth.lng}&q=${q}&dirflg=r`;
}

export function buildGoogleMapsNearbyLotteryUrl(origin?: GeoPoint): string {
  if (origin) {
    return `https://www.google.com/maps/search/${encodeURIComponent('宝くじ売り場')}/@${origin.lat},${origin.lng},14z`;
  }
  return `https://www.google.com/maps/search/${encodeURIComponent('宝くじチャンスセンター')}`;
}
