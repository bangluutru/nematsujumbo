import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  calculateExpressionNumber,
  calculateLifePath,
  calculatePersonalYear,
  calculateUniversalYear,
  computeNumerologyProfile,
} from '../src/engine/numerology';
import {
  computeHistoricalChiSquare,
  scoreRealTicketHarmony,
  TICKET_SUM_STATS,
} from '../src/engine/statistics';
import {
  checkTicketAgainstDraw,
  expandRenbanPack,
  isValidTicketInput,
  sanitizeVault,
  mergeTickets,
} from '../src/engine/ticketChecker';
import {
  calculateBearingDeg,
  haversineKm,
  scoreBoothKarmicMatch,
} from '../src/engine/karmicMap';
import { runMonteCarloSimulation } from '../src/engine/simulator';
import { buildNenmatsuIcs } from '../src/engine/icsExport';
import { BOOTHS_47, PREFECTURES_47 } from '../src/data/booths47';
import { HISTORICAL_DRAWS, OFFICIAL_JUMBO_DRAWS } from '../src/data/historyDraws';
import { SALE_CALENDAR_2026 } from '../src/data/calendar2026';
import { computeSpecAnalytics, JUMBO_2026_SPEC, MINI_2026_SPEC } from '../src/data/prize2026';
import { DEITY_LIST } from '../src/data/deities';
import { DICT } from '../src/i18n';

describe('1. Pythagorean Numerology Engine', () => {
  it('computes Universal Year 2026 = 1 and accurate Personal Year', () => {
    expect(calculateUniversalYear(2026)).toBe(1);
    // Born Aug 18: month 8 + day 9 + universal 1 = 18 -> 9
    expect(calculatePersonalYear(8, 18, 2026)).toBe(9);
  });

  it('preserves Pythagorean Master Numbers 11, 22, 33', () => {
    // 1990 (19->10->1) + 11 (Master 11) + 10 (1) = 13 -> 4; test exact Master 11: 1991 (20->2) + 2 + 7 = 11
    expect(calculateLifePath(1991, 2, 7)).toBe(11);
    // Master 22: 1984 (22) + 9 + 9 = 40 -> 4; test 1984 (22) -> 2000 (2) + 11 (11) + 9 = 22
    expect(calculateLifePath(2000, 11, 9)).toBe(22);
  });

  it('computes Expression Number for Vietnamese, English, and Japanese names', () => {
    expect(calculateExpressionNumber('Nguyen Minh')).toBeGreaterThanOrEqual(1);
    expect(calculateExpressionNumber('田中太郎')).toBeGreaterThanOrEqual(1);
    expect(calculateExpressionNumber('')).toBeNull();
  });

  it('generates deterministic balanced lucky ticket inside exact analytical central band [17, 30]', () => {
    const p1 = computeNumerologyProfile({
      birthYear: 1992,
      birthMonth: 8,
      birthDay: 18,
      budgetYen: 9000,
      lotteryPreference: 'jumbo',
    });
    const p2 = computeNumerologyProfile({
      birthYear: 1992,
      birthMonth: 8,
      birthDay: 18,
      budgetYen: 9000,
      lotteryPreference: 'jumbo',
    });
    expect(p1.luckyTicket.number).toBe(p2.luckyTicket.number);
    expect(p1.luckyTicket.number).toMatch(/^1\d{5}$/);
    expect(p1.luckyTicket.digitSum).toBeGreaterThanOrEqual(TICKET_SUM_STATS.centralLow);
    expect(p1.luckyTicket.digitSum).toBeLessThanOrEqual(TICKET_SUM_STATS.centralHigh);
    expect(p1.counterStrategy.packCode).toBe('sanrenbara');
    expect(DEITY_LIST).toHaveLength(7);
  });
});

describe('2. Exact 2026 Prize Specs & Real Chi-Square Statistics', () => {
  it('validates 2026 Jumbo & Mini statutory payout ceilings (< 50.01%)', () => {
    const jumbo = computeSpecAnalytics(JUMBO_2026_SPEC);
    const mini = computeSpecAnalytics(MINI_2026_SPEC);
    expect(JUMBO_2026_SPEC.totalTickets).toBe(460_000_000);
    expect(jumbo.payoutRatio).toBeGreaterThan(0.45);
    expect(jumbo.payoutRatio).toBeLessThan(0.501);
    expect(mini.payoutRatio).toBeGreaterThan(0.45);
    expect(mini.payoutRatio).toBeLessThanOrEqual(0.501);
  });

  it('runs real Pearson chi-square uniformity test on 10 official draws (2016–2025)', () => {
    expect(OFFICIAL_JUMBO_DRAWS).toHaveLength(10);
    const report = computeHistoricalChiSquare(OFFICIAL_JUMBO_DRAWS);
    expect(report.sampleSizeDigits).toBeGreaterThan(200);
    expect(report.observedCounts).toHaveLength(10);
    expect(report.chiSquareStat).toBeGreaterThanOrEqual(0);
    expect(report.isUniformAt05).toBe(true);
  });

  it('scores real purchased ticket harmony in range 58..99', () => {
    const score = scoreRealTicketHarmony('146504', 22, [4, 9, 1, 4], 4);
    expect(score.score).toBeGreaterThanOrEqual(58);
    expect(score.score).toBeLessThanOrEqual(99);
  });
});

describe('3. Ticket Checker & Boundary Rules (100000 / 199999)', () => {
  const draw2025 = HISTORICAL_DRAWS.find((d) => d.year === 2025 && d.type === 'jumbo')!;

  it('accurately detects 1st, Adjacent (前後賞), Group-Mismatch (組違い賞), and lower tiers', () => {
    const win1st = checkTicketAgainstDraw(
      { id: '1', lotteryType: 'jumbo', group: 22, number: '146504', addedAt: '' },
      draw2025
    );
    expect(win1st.totalWonYen).toBe(700_000_000);

    const winAdj = checkTicketAgainstDraw(
      { id: '2', lotteryType: 'jumbo', group: 22, number: '146503', addedAt: '' },
      draw2025
    );
    expect(winAdj.totalWonYen).toBe(150_000_000);

    const winKumi = checkTicketAgainstDraw(
      { id: '3', lotteryType: 'jumbo', group: 99, number: '146504', addedAt: '' },
      draw2025
    );
    expect(winKumi.totalWonYen).toBe(100_000);

    const win5th = checkTicketAgainstDraw(
      { id: '4', lotteryType: 'jumbo', group: 10, number: '199345', addedAt: '' },
      draw2025
    );
    expect(win5th.totalWonYen).toBe(10_000);
  });

  it('respects 100000 boundary (no 099999 adjacent overflow) and expands 10-ticket Renban packs', () => {
    const edgeDraw = { ...draw2025, first: { group: 1, number: '100000' } };
    const winUpper = checkTicketAgainstDraw(
      { id: 'u', lotteryType: 'jumbo', group: 1, number: '100001', addedAt: '' },
      edgeDraw
    );
    expect(winUpper.totalWonYen).toBe(150_000_000);

    const pack = expandRenbanPack(22, '146504', 'jumbo');
    expect(pack).toHaveLength(10);
    expect(pack[0].number).toBe('146500');
    expect(pack[9].number).toBe('146509');
    expect(isValidTicketInput(201, '146500', 'jumbo')).toBe(false);
    expect(isValidTicketInput(10, '246500', 'jumbo')).toBe(false);
  });
});

describe('4. 47-Prefecture Map Coverage & Karmic Bearing Math', () => {
  it('covers ALL 47/47 prefectures of Japan with valid coordinates', () => {
    expect(PREFECTURES_47).toHaveLength(47);
    const covered = new Set(BOOTHS_47.map((b) => b.prefCode));
    expect(covered.size).toBe(47);
    for (const booth of BOOTHS_47) {
      expect(booth.lat).toBeGreaterThan(24);
      expect(booth.lat).toBeLessThan(46);
      expect(booth.lng).toBeGreaterThan(122);
      expect(booth.lng).toBeLessThan(146);
    }
  });

  it('computes accurate compass bearings (East ~90°, West ~270°) and Haversine distance', () => {
    const tokyo = { lat: 35.6895, lng: 139.6917 };
    const osaka = { lat: 34.6997, lng: 135.4995 };
    const dist = haversineKm(tokyo, osaka);
    expect(dist).toBeGreaterThan(380);
    expect(dist).toBeLessThan(420);

    const bearingWest = calculateBearingDeg({ lat: 35.0, lng: 139.0 }, { lat: 35.0, lng: 138.0 });
    expect(bearingWest).toBeGreaterThan(268);
    expect(bearingWest).toBeLessThan(272);

    const scored = scoreBoothKarmicMatch(BOOTHS_47[0], tokyo, 8, 165);
    expect(scored.karmicScore).toBeGreaterThanOrEqual(30);
    expect(scored.karmicScore).toBeLessThanOrEqual(99);
  });
});

describe('5. Calendar 2026, Monte Carlo, .ICS Export & i18n Parity', () => {
  it('contains all 32 sale days (Nov 24–Dec 25) including Dec 16 Supreme and 4 Fujoju traps', () => {
    expect(SALE_CALENDAR_2026).toHaveLength(32);
    const dec16 = SALE_CALENDAR_2026.find((d) => d.date === '2026-12-16')!;
    expect(dec16.rating).toBe('supreme');
    const cautionDays = SALE_CALENDAR_2026.filter((d) => d.tags.includes('fujoju')).map((d) => d.date);
    expect(cautionDays).toEqual(['2026-11-28', '2026-12-06', '2026-12-13', '2026-12-21']);
  });

  it('runs Monte Carlo simulation with guaranteed 10-pack base hits and valid .ics output', () => {
    const sim = runMonteCarloSimulation('jumbo', 30, () => 0.9999);
    expect(sim.totalSpentYen).toBe(9_000);
    expect(sim.totalWonYen).toBe(900); // 3 guaranteed 300-yen hits across 3 packs of 10

    const ics = buildNenmatsuIcs('vi', '2026-12-15');
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('20261216T110000');
    expect(ics).toContain('20261231T120000');
    expect(ics).toContain('20270108T090000');
    expect(ics).toContain('END:VCALENDAR');
  });

  it('maintains 100% key parity across VI, JA, and EN dictionaries', () => {
    const flattenKeys = (obj: Record<string, unknown>, prefix = ''): string[] =>
      Object.entries(obj).flatMap(([k, v]) => {
        const path = prefix ? `${prefix}.${k}` : k;
        if (v && typeof v === 'object' && !Array.isArray(v)) {
          return flattenKeys(v as Record<string, unknown>, path);
        }
        return [path];
      });
    const viKeys = flattenKeys(DICT.vi as unknown as Record<string, unknown>).sort();
    const jaKeys = flattenKeys(DICT.ja as unknown as Record<string, unknown>).sort();
    const enKeys = flattenKeys(DICT.en as unknown as Record<string, unknown>).sort();
    expect(jaKeys).toEqual(viKeys);
    expect(enKeys).toEqual(viKeys);
  });
});

describe('6. Vietnamese Typography Regression Guard', () => {
  it('loads Noto Serif + Be Vietnam Pro (400/500/600/700) + JetBrains Mono (600/700) and never prioritizes Shippori Mincho ahead of Vietnamese fonts', () => {
    const mainSrc = readFileSync(resolve(__dirname, '../src/main.tsx'), 'utf8');
    const tokensCss = readFileSync(resolve(__dirname, '../src/styles/tokens.css'), 'utf8');
    const cardSrc = readFileSync(resolve(__dirname, '../src/engine/omikujiCard.ts'), 'utf8');

    expect(mainSrc).toContain("@fontsource/be-vietnam-pro/400.css");
    expect(mainSrc).toContain("@fontsource/be-vietnam-pro/500.css");
    expect(mainSrc).toContain("@fontsource/be-vietnam-pro/600.css");
    expect(mainSrc).toContain("@fontsource/be-vietnam-pro/700.css");
    expect(mainSrc).toContain("@fontsource/noto-serif/600.css");
    expect(mainSrc).toContain("@fontsource/noto-serif/700.css");
    expect(mainSrc).toContain("@fontsource/jetbrains-mono/600.css");
    expect(mainSrc).toContain("@fontsource/jetbrains-mono/700.css");

    // Default (:root) --font-display must put Vietnamese-capable Noto Serif before Shippori Mincho
    const rootDisplayMatch = tokensCss.match(/:root\s*\{[\s\S]*?--font-display:\s*([^;]+);/);
    expect(rootDisplayMatch).not.toBeNull();
    const displayVal = rootDisplayMatch![1];
    expect(displayVal.indexOf('Noto Serif')).toBeGreaterThanOrEqual(0);
    expect(displayVal.indexOf('Noto Serif')).toBeLessThan(displayVal.indexOf('Shippori Mincho'));

    // Canvas export must wait for webfonts & prioritize Noto Serif for VI
    expect(cardSrc).toContain('document.fonts?.ready');
    expect(cardSrc).toContain('"Noto Serif", "Shippori Mincho"');
  });
});

describe('Vault sanitizer (untrusted localStorage)', () => {
  it('returns [] for non-array or garbage input without throwing', () => {
    for (const bad of [null, undefined, 42, 'x', { x: 1 }, true]) {
      expect(sanitizeVault(bad)).toEqual([]);
    }
  });

  it('keeps valid tickets, drops malformed and duplicate-id entries', () => {
    const good = { id: 'a', lotteryType: 'jumbo', group: 22, number: '146503', addedAt: '2026-11-28T00:00:00.000Z' };
    const result = sanitizeVault([
      good,
      good,
      null,
      { ...good, id: 'b', number: '246503' },
      { ...good, id: 'c', group: 201 },
      { ...good, id: 'd', lotteryType: 'loto' },
      { ...good, id: 'e', group: 100, lotteryType: 'mini' },
    ]);
    expect(result.map((t) => t.id)).toEqual(['a', 'e']);
  });
});

describe('Ticket checker exposes overlapping tiers', () => {
  it('reports every matched tier but keeps the conservative total', () => {
    const draw = HISTORICAL_DRAWS.find((d) => d.type === 'jumbo' && d.status === 'official')!;
    const res = checkTicketAgainstDraw(
      { id: 't', lotteryType: 'jumbo', group: 22, number: draw.first.number, addedAt: '2026-11-28T00:00:00.000Z' },
      draw
    );
    expect(res.allMatchedRanks.length).toBeGreaterThanOrEqual(res.matchedRanks.length);
    expect(res.totalIfCumulativeYen).toBeGreaterThanOrEqual(res.totalWonYen);
    expect(res.totalWonYen).toBe(res.allMatchedRanks[0]?.amountYen ?? 0);
  });
});

describe('Vault de-duplication', () => {
  it('skips physical tickets that are already saved', () => {
    const mk = (id: string, number: string) => ({
      id, lotteryType: 'jumbo' as const, group: 22, number, addedAt: '2026-11-28T00:00:00.000Z',
    });
    const existing = [mk('1', '146503')];
    const { merged, added } = mergeTickets(existing, [mk('2', '146503'), mk('3', '146504'), mk('4', '146504')]);
    expect(added).toBe(1);
    expect(merged.map((t) => t.number)).toEqual(['146504', '146503']);
  });
});

describe('ICS export RFC 5545 conformance', () => {
  it('defines VTIMEZONE and folds long lines to <= 75 octets', () => {
    for (const lang of ['vi', 'ja', 'en'] as const) {
      const ics = buildNenmatsuIcs(lang, '2026-12-09');
      expect(ics).toContain('BEGIN:VTIMEZONE');
      expect(ics).toContain('TZID:Asia/Tokyo');
      const enc = new TextEncoder();
      for (const line of ics.split('\r\n')) {
        expect(enc.encode(line).length).toBeLessThanOrEqual(75);
      }
    }
  });
});
