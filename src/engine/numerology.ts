import { getDeityByLifePath, type DeityProfile } from '../data/deities';
import { TOP_LUCKY_DAYS_2026, type SaleCalendarDay } from '../data/calendar2026';
import type { LotteryType } from '../data/prize2026';
import { generateBalancedLuckyTicket, type GeneratedTicket } from './statistics';

export type PackStrategyCode = 'renban' | 'bara' | 'sanrenbara' | 'fukuren100';

export interface NumerologyInput {
  birthYear: number;
  birthMonth: number;
  birthDay: number;
  fullName?: string;
  budgetYen: 3000 | 9000 | 30000;
  lotteryPreference: LotteryType;
  targetYear?: number;
}

export interface CounterStrategy {
  recommendedLottery: LotteryType;
  packCode: PackStrategyCode;
  packNameJa: string;
  ticketCount: number;
  estimatedCostYen: number;
  suggestedWindowNumber: number; // e.g., 1, 3, 7 at multi-window booths
  recommendedLuckyDay: SaleCalendarDay;
  reason: {
    vi: string;
    ja: string;
    en: string;
  };
}

export interface NumerologyProfile {
  input: NumerologyInput;
  lifePath: number; // 1–9 or Master 11, 22, 33
  isMasterNumber: boolean;
  birthdayNumber: number; // 1–9 or 11, 22
  universalYear: number; // 2026 -> 2+0+2+6 = 10 -> 1
  personalYear: number; // Reduce(birthDay + birthMonth + universalYear)
  personalMonthDec: number; // Reduce(personalYear + 12)
  expressionNumber: number | null; // Optional from fullName (Pythagorean A=1..I=9)
  seedDigits: number[];
  harmonyScore: number; // 78..97 fun resonance index
  deity: DeityProfile;
  luckyTicket: GeneratedTicket;
  loto6Bonus: number[]; // 6 unique numbers 1..43 for users who want to pick numbers directly
  numbers4Bonus: string; // 4-digit string for Numbers 4
  counterStrategy: CounterStrategy;
}

const MASTER_NUMBERS = new Set([11, 22, 33]);

export function sumDigits(n: number): number {
  let x = Math.abs(Math.trunc(n));
  let s = 0;
  while (x > 0) {
    s += x % 10;
    x = Math.floor(x / 10);
  }
  return s;
}

/**
 * Standard Pythagorean reduction preserving Master Numbers 11, 22, 33.
 */
export function pythagoreanReduce(n: number, preserveMaster = true): number {
  let current = Math.abs(Math.trunc(n));
  while (current > 9) {
    if (preserveMaster && MASTER_NUMBERS.has(current)) {
      return current;
    }
    current = sumDigits(current);
  }
  return current;
}

/**
 * Pythagorean Life Path via component reduction (Day + Month + Year) —
 * preserves intermediate Master Numbers like 11, 22, 33 faithfully.
 */
export function calculateLifePath(year: number, month: number, day: number): number {
  const y = pythagoreanReduce(year, true);
  const m = pythagoreanReduce(month, true);
  const d = pythagoreanReduce(day, true);
  return pythagoreanReduce(y + m + d, true);
}

/**
 * Universal Year: sum of target year digits (2026 -> 2+0+2+6 = 10 -> 1).
 */
export function calculateUniversalYear(targetYear = 2026): number {
  return pythagoreanReduce(targetYear, false);
}

/**
 * Personal Year: Reduce(birthDay + birthMonth + UniversalYear).
 */
export function calculatePersonalYear(month: number, day: number, targetYear = 2026): number {
  const universal = calculateUniversalYear(targetYear);
  const raw = pythagoreanReduce(month, false) + pythagoreanReduce(day, false) + universal;
  return pythagoreanReduce(raw, false);
}

/**
 * Pythagorean letter value (A=1..I=9, J=1..R=9, S=1..Z=8), stripping diacritics.
 */
export function calculateExpressionNumber(name?: string): number | null {
  if (!name || !name.trim()) return null;
  const normalized = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toUpperCase();
  let sum = 0;
  let letterCount = 0;
  for (const ch of normalized) {
    const code = ch.charCodeAt(0);
    if (code >= 65 && code <= 90) {
      sum += ((code - 65) % 9) + 1;
      letterCount += 1;
    } else if (code >= 0x3040 && code <= 0x9fff) {
      // Support Japanese Hiragana/Katakana/Kanji deterministically via Unicode point fold
      sum += ((code % 9) + 1);
      letterCount += 1;
    }
  }
  if (letterCount === 0) return null;
  return pythagoreanReduce(sum, true);
}

function chooseCounterStrategy(
  lifePath: number,
  personalYear: number,
  budgetYen: 3000 | 9000 | 30000,
  preference: LotteryType
): CounterStrategy {
  // Deterministic lucky window suggestion (1, 3, 5, or 7 — Nishiginza famous windows!)
  const famousWindows = [1, 3, 5, 7];
  const suggestedWindowNumber = famousWindows[(lifePath + personalYear) % famousWindows.length];

  // Pick best lucky day matching deity / numerology affinity
  const topDays = TOP_LUCKY_DAYS_2026;
  const supremeDay = topDays.find((d) => d.date === '2026-12-16') ?? topDays[0];
  const dec9 = topDays.find((d) => d.date === '2026-12-09') ?? supremeDay;
  const dec18 = topDays.find((d) => d.date === '2026-12-18') ?? supremeDay;
  const dec15 = topDays.find((d) => d.date === '2026-12-15') ?? supremeDay;

  let recommendedLuckyDay = supremeDay;
  if (lifePath === 3 || lifePath === 6) recommendedLuckyDay = dec9; // Benzaiten -> Mi-no-hi
  else if (lifePath === 5 || lifePath === 11) recommendedLuckyDay = dec18; // Bishamonten -> Tora-no-hi
  else if (lifePath === 2 || lifePath === 9) recommendedLuckyDay = dec15; // Taian x Ichiryu all-day harmony
  else recommendedLuckyDay = supremeDay; // Top #1 Dec 16

  if (budgetYen >= 30000) {
    return {
      recommendedLottery: preference,
      packCode: 'fukuren100',
      packNameJa: '福連100（ふくれん100）',
      ticketCount: 100,
      estimatedCostYen: 30000,
      suggestedWindowNumber,
      recommendedLuckyDay,
      reason: {
        vi: 'Phủ trọn đủ 100 đuôi số 00–99 (chắc chắn ăn tối thiểu Giải Sáu 3.000¥ + 10 Giải Bảy 3.000¥) mà vẫn giữ trọn cơ hội ăn kép 1等 + 前後賞.',
        ja: '下2ケタ00〜99を全網羅しつつ10枚連番で前後賞も同時に狙える上級者向けセットです。',
        en: 'Covers every 2-digit ending (00–99) for guaranteed base returns while keeping full 1st + Adjacent jackpot eligibility.',
      },
    };
  }

  if (budgetYen >= 9000) {
    return {
      recommendedLottery: preference,
      packCode: 'sanrenbara',
      packNameJa: '3連バラ（さんれんばら）',
      ticketCount: 30,
      estimatedCostYen: 9000,
      suggestedWindowNumber,
      recommendedLuckyDay,
      reason: {
        vi: 'Gói “ngon-bổ” nhất tầm 9.000¥: gồm 10 cụm 3 số liên tiếp khác nhóm — vừa có cảm giác dò hồi hộp như Bara, vừa ăn trọn 1等 + 前後賞!',
        ja: 'バラのドキドキ感と「1等＋前後賞同時狙い」を両立できる一番人気の30枚買いです。',
        en: 'The sweet-spot 30-ticket combo: ten 3-number consecutive mini-runs across groups, giving Bara suspense PLUS full Adjacent-prize eligibility.',
      },
    };
  }

  // 3,000 Yen (10 tickets): choose Renban vs Bara based on Pythagorean personality
  const favorsRenban = [1, 4, 8, 11, 22].includes(lifePath);
  if (favorsRenban) {
    return {
      recommendedLottery: preference,
      packCode: 'renban',
      packNameJa: '連番（れんばん）10枚',
      ticketCount: 10,
      estimatedCostYen: 3000,
      suggestedWindowNumber,
      recommendedLuckyDay,
      reason: {
        vi: 'Số Chủ Đạo của bạn có khí chất quyết đoán, thích cú hích lớn — gói 連番 10 tờ (3.000¥) giúp bạn săn trọn bộ 1等 + 前後賞 cùng lúc.',
        ja: '勝負強さを持つあなたの数秘には、1等と前後賞の同時当選を狙える「連番10枚」が好相性です。',
        en: 'Your decisive Life Path suits a big swing — 10 consecutive Renban tickets (¥3,000) unlock 1st + Adjacent Prize synergy.',
      },
    };
  }

  return {
    recommendedLottery: preference,
    packCode: 'bara',
    packNameJa: 'バラ 10枚',
    ticketCount: 10,
    estimatedCostYen: 3000,
    suggestedWindowNumber,
    recommendedLuckyDay,
    reason: {
      vi: 'Số Chủ Đạo của bạn hợp niềm vui bất ngờ từng khoảnh khắc — gói バラ 10 tờ (10 nhóm khác nhau, đủ đuôi 0–9) giúp dò từng tờ cực vui.',
      ja: '1枚ずつめくるワクワク感を楽しめるあなたの数秘には、異なる10組が揃う「バラ10枚」がぴったり。',
      en: 'Your playful Life Path enjoys suspense on every slip — 10 mixed Bara tickets span 10 different groups with endings 0–9.',
    },
  };
}

function generateLoto6Bonus(seed: number): number[] {
  const picked = new Set<number>();
  let state = (seed ^ 0x5f3759df) >>> 0;
  while (picked.size < 6) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    picked.add((state % 43) + 1);
  }
  return Array.from(picked).sort((a, b) => a - b);
}

export function computeNumerologyProfile(input: NumerologyInput): NumerologyProfile {
  const targetYear = input.targetYear ?? 2026;
  const lifePath = calculateLifePath(input.birthYear, input.birthMonth, input.birthDay);
  const birthdayNumber = pythagoreanReduce(input.birthDay, true);
  const universalYear = calculateUniversalYear(targetYear);
  const personalYear = calculatePersonalYear(input.birthMonth, input.birthDay, targetYear);
  const personalMonthDec = pythagoreanReduce(personalYear + 12, false);
  const expressionNumber = calculateExpressionNumber(input.fullName);

  const seedDigits = [
    lifePath > 9 ? sumDigits(lifePath) : lifePath,
    birthdayNumber > 9 ? sumDigits(birthdayNumber) : birthdayNumber,
    personalYear,
    personalMonthDec,
  ];

  // Combine all numerology inputs into a stable 32-bit integer seed
  const baseSeed =
    input.birthYear * 10000 +
    input.birthMonth * 100 +
    input.birthDay +
    lifePath * 997 +
    personalYear * 313 +
    (expressionNumber ?? 0) * 131 +
    (input.lotteryPreference === 'mini' ? 7919 : 0);

  const luckyTicket = generateBalancedLuckyTicket(
    baseSeed,
    seedDigits,
    input.lotteryPreference === 'mini' ? 100 : 200
  );

  // Fun harmony score 81..97 based on statistical centrality + numerology resonance
  const centralityDelta = Math.abs(luckyTicket.digitSum - 23.5);
  const centralityBonus = Math.max(0, Math.round(12 - centralityDelta * 1.4));
  const masterBonus = MASTER_NUMBERS.has(lifePath) ? 3 : 0;
  const harmonyScore = Math.min(98, 82 + centralityBonus + masterBonus);

  const deity = getDeityByLifePath(lifePath);
  const counterStrategy = chooseCounterStrategy(
    lifePath,
    personalYear,
    input.budgetYen,
    input.lotteryPreference
  );

  const loto6Bonus = generateLoto6Bonus(baseSeed);
  const numbers4Bonus = luckyTicket.number.slice(2, 6);

  return {
    input,
    lifePath,
    isMasterNumber: MASTER_NUMBERS.has(lifePath),
    birthdayNumber,
    universalYear,
    personalYear,
    personalMonthDec,
    expressionNumber,
    seedDigits,
    harmonyScore,
    deity,
    luckyTicket,
    loto6Bonus,
    numbers4Bonus,
    counterStrategy,
  };
}
