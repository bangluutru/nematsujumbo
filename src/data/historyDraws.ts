import type { LotteryType } from './prize2026';

export interface HistoricalDraw {
  year: number;
  drawNumber: number;
  type: LotteryType;
  drawDate: string;
  firstPrizeYen: number;
  first: {
    group?: number; // exact 2-digit/3-digit group (Jumbo)
    groupLastDigit?: number; // group last digit (Mini)
    number: string; // 6-digit string 100000-199999
  };
  zenkogoYen: number;
  kumichigaiYen?: number;
  secondYen: number;
  second: Array<{
    group?: number;
    groupLastDigit?: number;
    allGroups?: boolean;
    number: string;
  }>;
  thirdYen: number;
  third: Array<{
    group?: number;
    groupLastDigit?: number;
    allGroups?: boolean;
    number?: string;
    lastDigits?: string;
  }>;
  fourthYen?: number;
  fourth?: Array<{
    groupLastDigit?: number;
    allGroups?: boolean;
    number?: string;
    lastDigits?: string;
  }>;
  fifthYen?: number;
  fifthLastDigits?: string[]; // e.g. last 3 or 2 digits
  sixthYen?: number;
  sixthLastDigits?: string[];
  seventhYen?: number;
  seventhLastDigits?: string[];
  status: 'official' | 'upcoming';
  sourceNote: string;
}

/**
 * Official Nenmatsu Jumbo winning numbers (2016–2025, 10 years verified)
 * plus Mini (2024–2025) and upcoming 2026 draw slot (Dec 31, 2026).
 */
export const HISTORICAL_DRAWS: HistoricalDraw[] = [
  {
    year: 2026,
    drawNumber: 1134,
    type: 'jumbo',
    drawDate: '2026-12-31',
    firstPrizeYen: 700_000_000,
    first: { group: 0, number: '------' },
    zenkogoYen: 150_000_000,
    kumichigaiYen: 100_000,
    secondYen: 100_000_000,
    second: [],
    thirdYen: 10_000_000,
    third: [],
    fourthYen: 1_000_000,
    fourth: [],
    fifthYen: 10_000,
    fifthLastDigits: [],
    sixthYen: 3_000,
    sixthLastDigits: [],
    seventhYen: 300,
    seventhLastDigits: [],
    status: 'upcoming',
    sourceNote: '第1134回全国自治宝くじ（2026年12月31日抽せん予定）',
  },
  {
    year: 2025,
    drawNumber: 1082,
    type: 'jumbo',
    drawDate: '2025-12-31',
    firstPrizeYen: 700_000_000,
    first: { group: 22, number: '146504' },
    zenkogoYen: 150_000_000,
    kumichigaiYen: 100_000,
    secondYen: 100_000_000,
    second: [{ group: 43, number: '127948' }],
    thirdYen: 10_000_000,
    third: [
      { group: 117, number: '172316' },
      { group: 12, number: '102159' },
      { group: 116, number: '148147' },
      { group: 171, number: '174097' },
    ],
    fourthYen: 1_000_000,
    fourth: [
      { groupLastDigit: 7, number: '114925' },
      { groupLastDigit: 2, number: '182568' },
    ],
    fifthYen: 10_000,
    fifthLastDigits: ['345', '819', '350'],
    sixthYen: 3_000,
    sixthLastDigits: ['02'],
    seventhYen: 300,
    seventhLastDigits: ['0'],
    status: 'official',
    sourceNote: 'みずほ銀行 第1082回全国自治宝くじ公式発表',
  },
  {
    year: 2024,
    drawNumber: 1031,
    type: 'jumbo',
    drawDate: '2024-12-31',
    firstPrizeYen: 700_000_000,
    first: { group: 110, number: '106348' },
    zenkogoYen: 150_000_000,
    kumichigaiYen: 100_000,
    secondYen: 10_000_000,
    second: [
      { group: 52, number: '151307' },
      { group: 49, number: '135439' },
      { group: 139, number: '167124' },
      { group: 65, number: '138164' },
      { group: 60, number: '122015' },
      { group: 46, number: '116185' },
      { group: 60, number: '110493' },
      { group: 84, number: '120749' },
    ],
    thirdYen: 1_000_000,
    third: [
      { allGroups: true, number: '103265' },
      { allGroups: true, number: '164169' },
    ],
    fourthYen: 50_000,
    fourth: [{ allGroups: true, lastDigits: '6135' }],
    fifthYen: 10_000,
    fifthLastDigits: ['896'],
    sixthYen: 3_000,
    sixthLastDigits: ['64'],
    seventhYen: 300,
    seventhLastDigits: ['6'],
    status: 'official',
    sourceNote: 'みずほ銀行 第1031回全国自治宝くじ公式発表',
  },
  {
    year: 2023,
    drawNumber: 984,
    type: 'jumbo',
    drawDate: '2023-12-31',
    firstPrizeYen: 700_000_000,
    first: { group: 6, number: '170850' },
    zenkogoYen: 150_000_000,
    kumichigaiYen: 100_000,
    secondYen: 10_000_000,
    second: [
      { group: 176, number: '174242' },
      { group: 9, number: '183389' },
      { group: 66, number: '157537' },
      { group: 3, number: '150029' },
      { group: 45, number: '189074' },
      { group: 199, number: '191970' },
      { group: 123, number: '183779' },
      { group: 38, number: '189679' },
    ],
    thirdYen: 1_000_000,
    third: [
      { allGroups: true, number: '157578' },
      { allGroups: true, number: '143205' },
    ],
    fourthYen: 50_000,
    fourth: [{ allGroups: true, lastDigits: '7600' }],
    fifthYen: 10_000,
    fifthLastDigits: ['209'],
    sixthYen: 3_000,
    sixthLastDigits: ['57'],
    seventhYen: 300,
    seventhLastDigits: ['2'],
    status: 'official',
    sourceNote: 'みずほ銀行 第984回全国自治宝くじ公式発表',
  },
  {
    year: 2022,
    drawNumber: 945,
    type: 'jumbo',
    drawDate: '2022-12-31',
    firstPrizeYen: 700_000_000,
    first: { group: 81, number: '128387' },
    zenkogoYen: 150_000_000,
    kumichigaiYen: 100_000,
    secondYen: 10_000_000,
    second: [
      { group: 128, number: '191810' },
      { group: 148, number: '192747' },
      { group: 11, number: '138467' },
      { group: 74, number: '171110' },
    ],
    thirdYen: 1_000_000,
    third: [
      { groupLastDigit: 7, number: '141254' },
      { groupLastDigit: 3, number: '161307' },
    ],
    fourthYen: 50_000,
    fourth: [{ allGroups: true, lastDigits: '1810' }],
    fifthYen: 10_000,
    fifthLastDigits: ['489', '325', '460'],
    sixthYen: 3_000,
    sixthLastDigits: ['96'],
    seventhYen: 300,
    seventhLastDigits: ['1'],
    status: 'official',
    sourceNote: 'みずほ銀行 第945回全国自治宝くじ公式発表',
  },
  {
    year: 2021,
    drawNumber: 905,
    type: 'jumbo',
    drawDate: '2021-12-31',
    firstPrizeYen: 700_000_000,
    first: { group: 181, number: '152869' },
    zenkogoYen: 150_000_000,
    kumichigaiYen: 100_000,
    secondYen: 10_000_000,
    second: [
      { group: 137, number: '199347' },
      { group: 51, number: '110418' },
      { group: 86, number: '112100' },
      { group: 103, number: '179399' },
    ],
    thirdYen: 1_000_000,
    third: [
      { groupLastDigit: 0, number: '190430' },
      { groupLastDigit: 5, number: '185262' },
    ],
    fourthYen: 50_000,
    fourth: [{ allGroups: true, lastDigits: '3916' }],
    fifthYen: 10_000,
    fifthLastDigits: ['051', '614', '760'],
    sixthYen: 3_000,
    sixthLastDigits: ['64'],
    seventhYen: 300,
    seventhLastDigits: ['4'],
    status: 'official',
    sourceNote: 'みずほ銀行 第905回全国自治宝くじ公式発表',
  },
  {
    year: 2020,
    drawNumber: 862,
    type: 'jumbo',
    drawDate: '2020-12-31',
    firstPrizeYen: 700_000_000,
    first: { group: 23, number: '150367' },
    zenkogoYen: 150_000_000,
    kumichigaiYen: 100_000,
    secondYen: 10_000_000,
    second: [
      { group: 3, number: '168523' },
      { group: 16, number: '199268' },
      { group: 86, number: '130041' },
      { group: 155, number: '191021' },
    ],
    thirdYen: 1_000_000,
    third: [
      { groupLastDigit: 0, number: '163008' },
      { groupLastDigit: 2, number: '114841' },
    ],
    fourthYen: 50_000,
    fourth: [{ allGroups: true, lastDigits: '9394' }],
    fifthYen: 10_000,
    fifthLastDigits: ['244', '364', '581'],
    sixthYen: 3_000,
    sixthLastDigits: ['30'],
    seventhYen: 300,
    seventhLastDigits: ['0'],
    status: 'official',
    sourceNote: 'みずほ銀行 第862回全国自治宝くじ公式発表',
  },
  {
    year: 2019,
    drawNumber: 818,
    type: 'jumbo',
    drawDate: '2019-12-31',
    firstPrizeYen: 700_000_000,
    first: { group: 39, number: '153893' },
    zenkogoYen: 150_000_000,
    kumichigaiYen: 100_000,
    secondYen: 10_000_000,
    second: [
      { group: 127, number: '153771' },
      { group: 112, number: '160975' },
      { group: 11, number: '141070' },
    ],
    thirdYen: 1_000_000,
    third: [
      { groupLastDigit: 6, number: '180568' },
      { groupLastDigit: 9, number: '191832' },
      { groupLastDigit: 6, number: '173801' },
      { groupLastDigit: 0, number: '151057' },
      { groupLastDigit: 4, number: '158441' },
    ],
    fourthYen: 100_000,
    fourth: [{ allGroups: true, lastDigits: '5223' }],
    fifthYen: 10_000,
    fifthLastDigits: ['214', '728'],
    sixthYen: 3_000,
    sixthLastDigits: ['11'],
    seventhYen: 300,
    seventhLastDigits: ['7'],
    status: 'official',
    sourceNote: 'みずほ銀行 第818回全国自治宝くじ公式発表',
  },
  {
    year: 2018,
    drawNumber: 770,
    type: 'jumbo',
    drawDate: '2018-12-31',
    firstPrizeYen: 700_000_000,
    first: { group: 96, number: '122234' },
    zenkogoYen: 150_000_000,
    kumichigaiYen: 100_000,
    secondYen: 10_000_000,
    second: [
      { group: 135, number: '186460' },
      { group: 29, number: '197327' },
      { group: 93, number: '131661' },
    ],
    thirdYen: 1_000_000,
    third: [
      { groupLastDigit: 3, number: '195345' },
      { groupLastDigit: 3, number: '139690' },
      { groupLastDigit: 4, number: '193003' },
      { groupLastDigit: 7, number: '111260' },
      { groupLastDigit: 9, number: '161433' },
    ],
    fourthYen: 100_000,
    fourth: [
      { allGroups: true, lastDigits: '9246' },
      { allGroups: true, lastDigits: '7311' },
    ],
    fifthYen: 10_000,
    fifthLastDigits: ['823'],
    sixthYen: 3_000,
    sixthLastDigits: ['13'],
    seventhYen: 300,
    seventhLastDigits: ['2'],
    status: 'official',
    sourceNote: 'みずほ銀行 第770回全国自治宝くじ公式発表',
  },
  {
    year: 2017,
    drawNumber: 731,
    type: 'jumbo',
    drawDate: '2017-12-31',
    firstPrizeYen: 700_000_000,
    first: { group: 165, number: '186859' },
    zenkogoYen: 150_000_000,
    kumichigaiYen: 300_000,
    secondYen: 10_000_000,
    second: [{ groupLastDigit: 4, number: '133153' }],
    thirdYen: 1_000_000,
    third: [{ allGroups: true, number: '194314' }],
    fourthYen: 100_000,
    fourth: [
      { allGroups: true, number: '184793' },
      { allGroups: true, number: '152618' },
      { allGroups: true, number: '144606' },
      { allGroups: true, number: '145961' },
      { allGroups: true, number: '100987' },
      { allGroups: true, number: '188864' },
      { allGroups: true, number: '193880' },
    ],
    fifthYen: 10_000,
    fifthLastDigits: ['973'],
    sixthYen: 3_000,
    sixthLastDigits: ['57'],
    seventhYen: 300,
    seventhLastDigits: ['5'],
    status: 'official',
    sourceNote: 'みずほ銀行 第731回全国自治宝くじ公式発表',
  },
  {
    year: 2016,
    drawNumber: 704,
    type: 'jumbo',
    drawDate: '2016-12-31',
    firstPrizeYen: 700_000_000,
    first: { group: 104, number: '167038' },
    zenkogoYen: 150_000_000,
    kumichigaiYen: 500_000,
    secondYen: 15_000_000,
    second: [{ groupLastDigit: 9, number: '180947' }],
    thirdYen: 1_000_000,
    third: [{ allGroups: true, number: '182421' }],
    fourthYen: 10_000,
    fourth: [{ allGroups: true, lastDigits: '382' }],
    fifthYen: 3_000,
    fifthLastDigits: ['98'],
    sixthYen: 300,
    sixthLastDigits: ['8'],
    status: 'official',
    sourceNote: 'みずほ銀行 第704回全国自治宝くじ公式発表',
  },
  // Mini verified draws (2025 & 2024)
  {
    year: 2025,
    drawNumber: 1083,
    type: 'mini',
    drawDate: '2025-12-31',
    firstPrizeYen: 30_000_000,
    first: { groupLastDigit: 1, number: '114597' },
    zenkogoYen: 10_000_000,
    secondYen: 1_000_000,
    second: [{ groupLastDigit: 2, number: '150935' }],
    thirdYen: 30_000,
    third: [
      { allGroups: true, lastDigits: '1012' },
      { allGroups: true, lastDigits: '1863' },
      { allGroups: true, lastDigits: '4885' },
    ],
    fourthYen: 10_000,
    fourth: [
      { allGroups: true, lastDigits: '015' },
      { allGroups: true, lastDigits: '850' },
      { allGroups: true, lastDigits: '860' },
    ],
    fifthYen: 3_000,
    fifthLastDigits: ['96'],
    sixthYen: 300,
    sixthLastDigits: ['3'],
    status: 'official',
    sourceNote: 'みずほ銀行 第1083回年末ジャンボミニ公式発表',
  },
  {
    year: 2024,
    drawNumber: 1032,
    type: 'mini',
    drawDate: '2024-12-31',
    firstPrizeYen: 30_000_000,
    first: { groupLastDigit: 1, number: '163258' },
    zenkogoYen: 10_000_000,
    secondYen: 1_000_000,
    second: [
      { allGroups: true, number: '136810' },
      { allGroups: true, number: '126759' },
      { allGroups: true, number: '115035' },
    ],
    thirdYen: 10_000,
    third: [{ allGroups: true, lastDigits: '888' }],
    fourthYen: 3_000,
    fourth: [{ allGroups: true, lastDigits: '30' }],
    fifthYen: 300,
    fifthLastDigits: ['2'],
    status: 'official',
    sourceNote: 'みずほ銀行 第1032回年末ジャンボミニ公式発表',
  },
];

export const OFFICIAL_JUMBO_DRAWS = HISTORICAL_DRAWS.filter(
  (d) => d.type === 'jumbo' && d.status === 'official'
);
