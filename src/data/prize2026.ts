export type LotteryType = 'jumbo' | 'mini';

export interface PrizeTier {
  id: string;
  rankLabel: {
    ja: string;
    vi: string;
    en: string;
  };
  amountYen: number;
  countTotal: number;
  countPerUnit: number;
  ruleSummary: {
    ja: string;
    vi: string;
    en: string;
  };
}

export interface LotterySpec {
  type: LotteryType;
  drawNumber: number;
  year: number;
  title: {
    ja: string;
    vi: string;
    en: string;
  };
  ticketPriceYen: number;
  units: number;
  ticketsPerUnit: number;
  totalTickets: number;
  groupsPerUnit: number;
  saleStart: string;
  saleEnd: string;
  drawDate: string;
  payoutStart: string;
  payoutDeadline: string;
  maxCombinedPrizeYen: number;
  tiers: PrizeTier[];
}

export const JUMBO_2026_SPEC: LotterySpec = {
  type: 'jumbo',
  drawNumber: 1134,
  year: 2026,
  title: {
    ja: '年末ジャンボ宝くじ（第1134回全国自治宝くじ）',
    vi: 'Nenmatsu Jumbo 2026 (Kỳ quay thứ 1134)',
    en: 'Nenmatsu Jumbo 2026 (1134th National Lottery)',
  },
  ticketPriceYen: 300,
  units: 23,
  ticketsPerUnit: 20_000_000,
  totalTickets: 460_000_000,
  groupsPerUnit: 200,
  saleStart: '2026-11-24',
  saleEnd: '2026-12-25',
  drawDate: '2026-12-31',
  payoutStart: '2027-01-08',
  payoutDeadline: '2028-01-07',
  maxCombinedPrizeYen: 1_000_000_000,
  tiers: [
    {
      id: 'first',
      rankLabel: { ja: '1等', vi: 'Giải Nhất', en: '1st Prize' },
      amountYen: 700_000_000,
      countTotal: 23,
      countPerUnit: 1,
      ruleSummary: {
        ja: '組・番号完全一致',
        vi: 'Trùng chính xác cả Nhóm (組) và 6 chữ số',
        en: 'Exact match of Group (Kumi) and 6-digit number',
      },
    },
    {
      id: 'zenkogo',
      rankLabel: { ja: '1等の前後賞', vi: 'Giải Trước/Sau Giải Nhất (前後賞)', en: '1st Adjacent Prize' },
      amountYen: 150_000_000,
      countTotal: 46,
      countPerUnit: 2,
      ruleSummary: {
        ja: '1等と同組で前後の番号',
        vi: 'Cùng Nhóm (組) với Giải Nhất, số liền trước hoặc liền sau (±1)',
        en: 'Same Group as 1st Prize, number ±1',
      },
    },
    {
      id: 'kumichigai',
      rankLabel: { ja: '1等の組違い賞', vi: 'Giải Khác Nhóm Giải Nhất (組違い賞)', en: '1st Group-Mismatch Prize' },
      amountYen: 100_000,
      countTotal: 4_577,
      countPerUnit: 199,
      ruleSummary: {
        ja: '1等と組違い同番号',
        vi: 'Khác Nhóm (組) nhưng trùng đúng 6 chữ số Giải Nhất',
        en: 'Different Group, exact 6-digit match with 1st Prize',
      },
    },
    {
      id: 'second',
      rankLabel: { ja: '2等', vi: 'Giải Nhì', en: '2nd Prize' },
      amountYen: 100_000_000,
      countTotal: 23,
      countPerUnit: 1,
      ruleSummary: {
        ja: '組・番号完全一致',
        vi: 'Trùng chính xác cả Nhóm (組) và 6 chữ số',
        en: 'Exact match of Group and 6-digit number',
      },
    },
    {
      id: 'third',
      rankLabel: { ja: '3等', vi: 'Giải Ba', en: '3rd Prize' },
      amountYen: 10_000_000,
      countTotal: 46,
      countPerUnit: 2,
      ruleSummary: {
        ja: '組・番号完全一致',
        vi: 'Trùng chính xác cả Nhóm (組) và 6 chữ số',
        en: 'Exact match of Group and 6-digit number',
      },
    },
    {
      id: 'fourth',
      rankLabel: { ja: '4等', vi: 'Giải Tư', en: '4th Prize' },
      amountYen: 1_000_000,
      countTotal: 1_380,
      countPerUnit: 60,
      ruleSummary: {
        ja: '組下1ケタ・番号一致',
        vi: 'Trùng đuôi 1 chữ số của Nhóm và đủ 6 chữ số',
        en: 'Last digit of Group + exact 6-digit match',
      },
    },
    {
      id: 'fifth',
      rankLabel: { ja: '5等', vi: 'Giải Năm', en: '5th Prize' },
      amountYen: 10_000,
      countTotal: 1_380_000,
      countPerUnit: 60_000,
      ruleSummary: {
        ja: '各組共通 下3ケタ一致（3通り）',
        vi: 'Mọi nhóm, trùng 3 chữ số cuối (3 bộ số)',
        en: 'All Groups, last 3 digits match (3 winning endings)',
      },
    },
    {
      id: 'sixth',
      rankLabel: { ja: '6等', vi: 'Giải Sáu', en: '6th Prize' },
      amountYen: 3_000,
      countTotal: 4_600_000,
      countPerUnit: 200_000,
      ruleSummary: {
        ja: '各組共通 下2ケタ一致',
        vi: 'Mọi nhóm, trùng 2 chữ số cuối',
        en: 'All Groups, last 2 digits match',
      },
    },
    {
      id: 'seventh',
      rankLabel: { ja: '7等', vi: 'Giải Bảy (Hoàn vốn)', en: '7th Prize (Break-even)' },
      amountYen: 300,
      countTotal: 46_000_000,
      countPerUnit: 2_000_000,
      ruleSummary: {
        ja: '各組共通 下1ケタ一致',
        vi: 'Mọi nhóm, trùng 1 chữ số cuối (10% tổng vé)',
        en: 'All Groups, last 1 digit match (10% of tickets)',
      },
    },
  ],
};

export const MINI_2026_SPEC: LotterySpec = {
  type: 'mini',
  drawNumber: 1135,
  year: 2026,
  title: {
    ja: '年末ジャンボミニ（第1135回全国自治宝くじ）',
    vi: 'Nenmatsu Jumbo Mini 2026 (Kỳ quay thứ 1135)',
    en: 'Nenmatsu Jumbo Mini 2026 (1135th National Lottery)',
  },
  ticketPriceYen: 300,
  units: 15,
  ticketsPerUnit: 10_000_000,
  totalTickets: 150_000_000,
  groupsPerUnit: 100,
  saleStart: '2026-11-24',
  saleEnd: '2026-12-25',
  drawDate: '2026-12-31',
  payoutStart: '2027-01-08',
  payoutDeadline: '2028-01-07',
  maxCombinedPrizeYen: 50_000_000,
  tiers: [
    {
      id: 'first',
      rankLabel: { ja: '1等', vi: 'Giải Nhất', en: '1st Prize' },
      amountYen: 30_000_000,
      countTotal: 150,
      countPerUnit: 10,
      ruleSummary: {
        ja: '組下1ケタ・番号一致',
        vi: 'Trùng đuôi 1 chữ số Nhóm và đủ 6 chữ số (gấp 20× tỷ lệ Jumbo)',
        en: 'Last digit of Group + 6-digit match (20× higher odds than Jumbo)',
      },
    },
    {
      id: 'zenkogo',
      rankLabel: { ja: '1等の前後賞', vi: 'Giải Trước/Sau Giải Nhất', en: '1st Adjacent Prize' },
      amountYen: 10_000_000,
      countTotal: 300,
      countPerUnit: 20,
      ruleSummary: {
        ja: '1等と同組で前後の番号',
        vi: 'Cùng Nhóm Giải Nhất, số liền trước hoặc liền sau (±1)',
        en: 'Same Group as 1st Prize, number ±1',
      },
    },
    {
      id: 'second',
      rankLabel: { ja: '2等', vi: 'Giải Nhì', en: '2nd Prize' },
      amountYen: 1_000_000,
      countTotal: 150,
      countPerUnit: 10,
      ruleSummary: {
        ja: '組下1ケタ・番号一致',
        vi: 'Trùng đuôi 1 chữ số Nhóm và đủ 6 chữ số',
        en: 'Last digit of Group + exact 6-digit match',
      },
    },
    {
      id: 'third',
      rankLabel: { ja: '3等', vi: 'Giải Ba', en: '3rd Prize' },
      amountYen: 30_000,
      countTotal: 45_000,
      countPerUnit: 3_000,
      ruleSummary: {
        ja: '各組共通 下4ケタ一致（3通り）',
        vi: 'Mọi nhóm, trùng 4 chữ số cuối (3 bộ số)',
        en: 'All Groups, last 4 digits match (3 winning endings)',
      },
    },
    {
      id: 'fourth',
      rankLabel: { ja: '4等', vi: 'Giải Tư', en: '4th Prize' },
      amountYen: 10_000,
      countTotal: 450_000,
      countPerUnit: 30_000,
      ruleSummary: {
        ja: '各組共通 下3ケタ一致（3通り）',
        vi: 'Mọi nhóm, trùng 3 chữ số cuối (3 bộ số)',
        en: 'All Groups, last 3 digits match (3 winning endings)',
      },
    },
    {
      id: 'fifth',
      rankLabel: { ja: '5等', vi: 'Giải Năm', en: '5th Prize' },
      amountYen: 3_000,
      countTotal: 1_500_000,
      countPerUnit: 100_000,
      ruleSummary: {
        ja: '各組共通 下2ケタ一致',
        vi: 'Mọi nhóm, trùng 2 chữ số cuối',
        en: 'All Groups, last 2 digits match',
      },
    },
    {
      id: 'sixth',
      rankLabel: { ja: '6等', vi: 'Giải Sáu (Hoàn vốn)', en: '6th Prize (Break-even)' },
      amountYen: 300,
      countTotal: 15_000_000,
      countPerUnit: 1_000_000,
      ruleSummary: {
        ja: '各組共通 下1ケタ一致',
        vi: 'Mọi nhóm, trùng 1 chữ số cuối (10% tổng vé)',
        en: 'All Groups, last 1 digit match (10% of tickets)',
      },
    },
  ],
};

export function computeSpecAnalytics(spec: LotterySpec) {
  const totalSalesYen = spec.totalTickets * spec.ticketPriceYen;
  const totalPayoutYen = spec.tiers.reduce((acc, t) => acc + t.amountYen * t.countTotal, 0);
  const expectedReturnPerTicketYen = totalPayoutYen / spec.totalTickets;
  const payoutRatio = totalPayoutYen / totalSalesYen;
  return {
    totalSalesYen,
    totalPayoutYen,
    expectedReturnPerTicketYen,
    payoutRatio,
  };
}
