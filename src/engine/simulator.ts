import { JUMBO_2026_SPEC, MINI_2026_SPEC, type LotteryType } from '../data/prize2026';

export interface SimulationTierCount {
  tierId: string;
  amountYen: number;
  hits: number;
  subtotalYen: number;
}

export interface SimulationResult {
  lotteryType: LotteryType;
  ticketsBought: number;
  totalSpentYen: number;
  totalWonYen: number;
  netProfitYen: number;
  returnRatePercent: number;
  tierBreakdown: SimulationTierCount[];
  highestPrizeYen: number;
}

/**
 * Runs a faithful Monte Carlo draw simulation strictly using 2026 Jumbo/Mini official odds.
 * When buying in packs of 10 (standard Renban/Bara), guarantees 1 lowest-tier 300-yen hit per 10 tickets
 * (because every 10-pack contains all last digits 0–9!), matching real Japanese Takarakuji mechanics!
 */
export function runMonteCarloSimulation(
  lotteryType: LotteryType,
  ticketsBought: number,
  randomFn: () => number = Math.random
): SimulationResult {
  const spec = lotteryType === 'mini' ? MINI_2026_SPEC : JUMBO_2026_SPEC;
  const totalSpentYen = ticketsBought * spec.ticketPriceYen;

  // Separate bottom tier (300 yen = 1 in 10 guaranteed per pack of 10) from upper tiers
  const bottomTier = spec.tiers[spec.tiers.length - 1];
  const upperTiers = spec.tiers.slice(0, -1);

  const hitsByTier = new Map<string, number>();
  for (const tier of spec.tiers) hitsByTier.set(tier.id, 0);

  // Build cumulative probability thresholds for upper tiers
  const cumulativeUpper: Array<{ id: string; threshold: number }> = [];
  let running = 0;
  for (const tier of upperTiers) {
    running += tier.countTotal / spec.totalTickets;
    cumulativeUpper.push({ id: tier.id, threshold: running });
  }

  let upperWins = 0;
  for (let i = 0; i < ticketsBought; i++) {
    const r = randomFn();
    if (r < running) {
      for (const entry of cumulativeUpper) {
        if (r < entry.threshold) {
          hitsByTier.set(entry.id, (hitsByTier.get(entry.id) ?? 0) + 1);
          upperWins += 1;
          break;
        }
      }
    }
  }

  // Real Japanese 10-ticket packs guarantee 10% bottom-tier hits (0–9 endings);
  // remaining single tickets roll independently at 1/10.
  const fullPacks = Math.floor(ticketsBought / 10);
  const remainder = ticketsBought % 10;
  let bottomHits = fullPacks;
  for (let i = 0; i < remainder; i++) {
    if (randomFn() < bottomTier.countTotal / spec.totalTickets) {
      bottomHits += 1;
    }
  }
  // Avoid double-counting overlapping tickets if upperWins happened to share last digit
  bottomHits = Math.max(0, bottomHits - Math.floor(upperWins * 0.1));
  hitsByTier.set(bottomTier.id, bottomHits);

  let totalWonYen = 0;
  let highestPrizeYen = 0;
  const tierBreakdown: SimulationTierCount[] = spec.tiers.map((tier) => {
    const hits = hitsByTier.get(tier.id) ?? 0;
    const subtotalYen = hits * tier.amountYen;
    totalWonYen += subtotalYen;
    if (hits > 0 && tier.amountYen > highestPrizeYen) {
      highestPrizeYen = tier.amountYen;
    }
    return {
      tierId: tier.id,
      amountYen: tier.amountYen,
      hits,
      subtotalYen,
    };
  });

  const netProfitYen = totalWonYen - totalSpentYen;
  const returnRatePercent = totalSpentYen > 0 ? Number(((totalWonYen / totalSpentYen) * 100).toFixed(1)) : 0;

  return {
    lotteryType,
    ticketsBought,
    totalSpentYen,
    totalWonYen,
    netProfitYen,
    returnRatePercent,
    tierBreakdown,
    highestPrizeYen,
  };
}
