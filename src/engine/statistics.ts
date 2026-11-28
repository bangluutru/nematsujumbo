import { OFFICIAL_JUMBO_DRAWS, type HistoricalDraw } from '../data/historyDraws';

/**
 * Exact analytical properties for Nenmatsu Jumbo 6-digit ticket numbers (100000–199999).
 * Because the leading digit is ALWAYS 1, the sum S = 1 + d2 + d3 + d4 + d5 + d6 has:
 * - Minimum = 1, Maximum = 46
 * - Mean mu = 1 + 5 * 4.5 = 23.5
 * - Variance = 5 * 8.25 = 41.25 -> Standard deviation sigma ≈ 6.4226
 * - Central ~68% band (mu ± 1*sigma): [17, 30]
 */
export const TICKET_SUM_STATS = {
  min: 1,
  max: 46,
  mean: 23.5,
  stdDev: Math.sqrt(41.25),
  centralLow: 17,
  centralHigh: 30,
};

export interface ChiSquareReport {
  sampleSizeDigits: number;
  drawsAnalyzed: number;
  observedCounts: number[]; // length 10 for digits 0..9
  expectedPerDigit: number;
  chiSquareStat: number;
  degreesOfFreedom: number;
  criticalValue05: number; // df=9, alpha=0.05 -> 16.919
  isUniformAt05: boolean;
  historicalFirstSumAvg: number;
}

export interface GeneratedTicket {
  group: number; // 1..200 (Jumbo) or 1..100 (Mini)
  groupFormatted: string; // e.g. "022組" or "22組"
  number: string; // 6-digit string "100000"–"199999"
  digitSum: number;
  evenCount: number;
  oddCount: number;
  zScoreSum: number;
  passesStatisticalBalance: boolean;
}

/**
 * Collect free (non-fixed-leading-1) digits across all 10 official historical Jumbo draws
 * (1st, 2nd, 3rd, 4th, 5th, 6th, 7th prize digits) and run a real Pearson chi-square test.
 */
export function computeHistoricalChiSquare(draws: HistoricalDraw[] = OFFICIAL_JUMBO_DRAWS): ChiSquareReport {
  const counts = Array<number>(10).fill(0);
  let firstSumTotal = 0;
  let firstCount = 0;

  const tallyDigits = (str: string, skipLeadingOne = false) => {
    const startIdx = skipLeadingOne && str.length === 6 && str[0] === '1' ? 1 : 0;
    for (let i = startIdx; i < str.length; i++) {
      const code = str.charCodeAt(i) - 48;
      if (code >= 0 && code <= 9) {
        counts[code] += 1;
      }
    }
  };

  for (const draw of draws) {
    if (draw.status !== 'official') continue;
    if (/^\d{6}$/.test(draw.first.number)) {
      tallyDigits(draw.first.number, true);
      let s = 0;
      for (const ch of draw.first.number) s += Number(ch);
      firstSumTotal += s;
      firstCount += 1;
    }
    for (const item of draw.second) tallyDigits(item.number, true);
    for (const item of draw.third) {
      if (item.number) tallyDigits(item.number, true);
      if (item.lastDigits) tallyDigits(item.lastDigits, false);
    }
    for (const item of draw.fourth ?? []) {
      if (item.number) tallyDigits(item.number, true);
      if (item.lastDigits) tallyDigits(item.lastDigits, false);
    }
    for (const d of draw.fifthLastDigits ?? []) tallyDigits(d, false);
    for (const d of draw.sixthLastDigits ?? []) tallyDigits(d, false);
    for (const d of draw.seventhLastDigits ?? []) tallyDigits(d, false);
  }

  const total = counts.reduce((a, b) => a + b, 0);
  const expected = total / 10;
  let chi2 = 0;
  if (expected > 0) {
    for (const obs of counts) {
      chi2 += ((obs - expected) ** 2) / expected;
    }
  }

  const criticalValue05 = 16.919; // Pearson Chi-Square critical value for df = 9, p = 0.05
  return {
    sampleSizeDigits: total,
    drawsAnalyzed: firstCount,
    observedCounts: counts,
    expectedPerDigit: expected,
    chiSquareStat: Number(chi2.toFixed(2)),
    degreesOfFreedom: 9,
    criticalValue05,
    isUniformAt05: chi2 < criticalValue05,
    historicalFirstSumAvg: firstCount > 0 ? Number((firstSumTotal / firstCount).toFixed(1)) : 23.5,
  };
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hasExcessiveRepeat(numStr: string): boolean {
  // Reject 3+ identical consecutive digits (e.g., 144456) or 4+ total of any single digit
  if (/(\d)\1\1/.test(numStr)) return true;
  const freq = new Map<string, number>();
  for (const ch of numStr) {
    const next = (freq.get(ch) ?? 0) + 1;
    if (next >= 4) return true;
    freq.set(ch, next);
  }
  return false;
}

/**
 * Generates a deterministic 6-digit ticket (100000–199999) + group (01–maxGroup)
 * seeded from Pythagorean digits and filtered through the exact central distribution
 * (sum in [17, 30], even/odd ratio 3:3 or 4:2, no excessive consecutive repeats).
 */
export function generateBalancedLuckyTicket(
  seed: number,
  seedDigits: number[],
  maxGroup = 200
): GeneratedTicket {
  const rng = mulberry32(seed);
  const group = Math.floor(rng() * maxGroup) + 1;

  for (let attempt = 0; attempt < 250; attempt++) {
    const digits: number[] = [1]; // Leading digit is always 1 on Nenmatsu Jumbo
    for (let pos = 1; pos < 6; pos++) {
      // Blend Pythagorean seed digits with deterministic PRNG
      if (pos <= 2 && attempt < 40 && rng() < 0.55) {
        const chosen = seedDigits[(pos + attempt) % seedDigits.length] % 10;
        digits.push(chosen);
      } else {
        digits.push(Math.floor(rng() * 10));
      }
    }

    const numStr = digits.join('');
    const digitSum = digits.reduce((a, b) => a + b, 0);
    const evenCount = digits.filter((d) => d % 2 === 0).length;
    const oddCount = 6 - evenCount;

    const inCentralBand =
      digitSum >= TICKET_SUM_STATS.centralLow && digitSum <= TICKET_SUM_STATS.centralHigh;
    const balancedParity = evenCount >= 2 && evenCount <= 4;

    if (inCentralBand && balancedParity && !hasExcessiveRepeat(numStr)) {
      return {
        group,
        groupFormatted: `${String(group).padStart(2, '0')}組`,
        number: numStr,
        digitSum,
        evenCount,
        oddCount,
        zScoreSum: Number(((digitSum - TICKET_SUM_STATS.mean) / TICKET_SUM_STATS.stdDev).toFixed(2)),
        passesStatisticalBalance: true,
      };
    }
  }

  // Deterministic guaranteed fallback inside exact central band
  const fallbackNumber = '146258';
  return {
    group,
    groupFormatted: `${String(group).padStart(2, '0')}組`,
    number: fallbackNumber,
    digitSum: 26,
    evenCount: 4,
    oddCount: 2,
    zScoreSum: 0.39,
    passesStatisticalBalance: true,
  };
}

/**
 * Fun "Ticket Harmony Score" (0–100) comparing a user's REAL purchased physical ticket
 * against their Pythagorean seed digits & statistical balance.
 */
export function scoreRealTicketHarmony(
  ticketNumber: string,
  ticketGroup: number,
  seedDigits: number[],
  lifePath: number
): {
  score: number;
  digitSum: number;
  matchingSeedCount: number;
  groupResonance: boolean;
} {
  const digits = ticketNumber.split('').map(Number);
  const digitSum = digits.reduce((a, b) => a + b, 0);
  const uniqueSeeds = new Set(seedDigits.map((d) => d % 10));
  const matchingSeedCount = digits.filter((d) => uniqueSeeds.has(d)).length;
  const reducedTicket = ((digitSum - 1) % 9) + 1;
  const reducedLife = lifePath > 9 ? ((lifePath - 1) % 9) + 1 : lifePath;
  const groupResonance = ticketGroup % 9 === reducedLife % 9 || ticketGroup % 10 === reducedLife % 10;

  let score = 58;
  score += Math.min(20, matchingSeedCount * 5);
  if (digitSum >= TICKET_SUM_STATS.centralLow && digitSum <= TICKET_SUM_STATS.centralHigh) {
    score += 8;
  }
  if (reducedTicket === reducedLife) score += 8;
  if (groupResonance) score += 6;

  return {
    score: Math.min(99, score),
    digitSum,
    matchingSeedCount,
    groupResonance,
  };
}
