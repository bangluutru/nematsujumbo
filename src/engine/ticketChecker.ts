import type { HistoricalDraw } from '../data/historyDraws';
import type { LotteryType } from '../data/prize2026';

export interface UserTicket {
  id: string;
  lotteryType: LotteryType;
  group: number; // 1..200 (Jumbo) or 1..100 (Mini)
  number: string; // 6-digit string 100000..199999
  note?: string;
  addedAt: string;
}

export interface TicketMatchResult {
  ticket: UserTicket;
  drawYear: number;
  drawNumber: number;
  status: 'won' | 'miss' | 'pending';
  matchedRanks: Array<{
    rankKey: 'first' | 'zenkogo' | 'kumichigai' | 'second' | 'third' | 'fourth' | 'fifth' | 'sixth' | 'seventh';
    amountYen: number;
  }>;
  /** Every tier the ticket matches, highest first (informational). */
  allMatchedRanks: TicketMatchResult['matchedRanks'];
  /** Highest single tier — conservative figure shown as the win amount. */
  totalWonYen: number;
  /** Sum of all matched tiers; only valid if cumulative payout is confirmed. */
  totalIfCumulativeYen: number;
}

export function ticketKey(t: Pick<UserTicket, 'lotteryType' | 'group' | 'number'>): string {
  return `${t.lotteryType}:${t.group}:${t.number}`;
}

export function newTicketId(): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  } catch {
    // fall through
  }
  return `t-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Prepends `incoming` to `existing`, skipping physical tickets (type+group+number) already saved. */
export function mergeTickets(
  existing: UserTicket[],
  incoming: UserTicket[]
): { merged: UserTicket[]; added: number } {
  const seen = new Set(existing.map(ticketKey));
  const fresh: UserTicket[] = [];
  for (const t of incoming) {
    const k = ticketKey(t);
    if (seen.has(k)) continue;
    seen.add(k);
    fresh.push(t);
  }
  return { merged: [...fresh, ...existing], added: fresh.length };
}

export function isValidTicketInput(group: number, numberStr: string, type: LotteryType): boolean {
  const maxGroup = type === 'mini' ? 100 : 200;
  if (!Number.isInteger(group) || group < 1 || group > maxGroup) return false;
  return /^1\d{5}$/.test(numberStr);
}

/**
 * Parses untrusted persisted vault data (localStorage) into a clean ticket list.
 * Anything that is not an array, and any malformed entry, is dropped instead of throwing.
 */
export function sanitizeVault(raw: unknown): UserTicket[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: UserTicket[] = [];
  for (const item of raw) {
    if (typeof item !== 'object' || item === null) continue;
    const t = item as Record<string, unknown>;
    const type = t.lotteryType;
    if (type !== 'jumbo' && type !== 'mini') continue;
    if (typeof t.group !== 'number' || typeof t.number !== 'string') continue;
    if (!isValidTicketInput(t.group, t.number, type)) continue;
    const id = typeof t.id === 'string' && t.id ? t.id : `${type}-${t.group}-${t.number}-${out.length}`;
    if (seen.has(id) || seen.has(ticketKey({ lotteryType: type, group: t.group, number: t.number }))) continue;
    seen.add(id);
    seen.add(ticketKey({ lotteryType: type, group: t.group, number: t.number }));
    out.push({
      id,
      lotteryType: type,
      group: t.group,
      number: t.number,
      note: typeof t.note === 'string' ? t.note.slice(0, 80) : undefined,
      addedAt: typeof t.addedAt === 'string' ? t.addedAt : new Date(0).toISOString(),
    });
  }
  return out;
}

/**
 * Expands a standard 10-ticket Renban (連番) pack starting at `startNumber` (ending in 0).
 */
export function expandRenbanPack(
  group: number,
  startNumberStr: string,
  lotteryType: LotteryType,
  note?: string
): UserTicket[] {
  const baseNum = Number(startNumberStr);
  if (!isValidTicketInput(group, startNumberStr, lotteryType)) return [];
  // Align to start of 10-ticket block if needed (e.g., 146500..146509)
  const blockStart = Math.floor(baseNum / 10) * 10;
  const now = new Date().toISOString();
  const tickets: UserTicket[] = [];
  for (let i = 0; i < 10; i++) {
    const num = String(blockStart + i);
    tickets.push({
      id: newTicketId(),
      lotteryType,
      group,
      number: num,
      note,
      addedAt: now,
    });
  }
  return tickets;
}

/**
 * Checks a single physical ticket against any official HistoricalDraw (Jumbo or Mini).
 * Handles exact boundaries for 前後賞 (100000 has no 099999; 199999 has no 200000) and 組違い賞.
 */
export function checkTicketAgainstDraw(ticket: UserTicket, draw: HistoricalDraw): TicketMatchResult {
  if (draw.status === 'upcoming') {
    return {
      ticket,
      drawYear: draw.year,
      drawNumber: draw.drawNumber,
      status: 'pending',
      matchedRanks: [],
      allMatchedRanks: [],
      totalWonYen: 0,
      totalIfCumulativeYen: 0,
    };
  }

  const matchedRanks: TicketMatchResult['matchedRanks'] = [];
  const tNum = Number(ticket.number);
  const fNum = Number(draw.first.number);
  const groupMatchesFirst =
    draw.first.group !== undefined
      ? ticket.group === draw.first.group
      : draw.first.groupLastDigit !== undefined
        ? ticket.group % 10 === draw.first.groupLastDigit
        : false;

  // 1st Prize (1等)
  if (groupMatchesFirst && ticket.number === draw.first.number) {
    matchedRanks.push({ rankKey: 'first', amountYen: draw.firstPrizeYen });
  } else {
    // Adjacent Prize (前後賞): same group AND ±1 within valid 100000..199999 bounds
    const isAdjacent =
      (fNum > 100000 && tNum === fNum - 1) || (fNum < 199999 && tNum === fNum + 1);
    if (groupMatchesFirst && isAdjacent) {
      matchedRanks.push({ rankKey: 'zenkogo', amountYen: draw.zenkogoYen });
    }
    // Group Mismatch Prize (組違い賞 — Jumbo only)
    if (draw.kumichigaiYen && !groupMatchesFirst && ticket.number === draw.first.number) {
      matchedRanks.push({ rankKey: 'kumichigai', amountYen: draw.kumichigaiYen });
    }
  }

  // 2nd Prize (2等)
  const hitSecond = draw.second.some((rule) => {
    const groupOk =
      rule.allGroups ||
      (rule.group !== undefined && ticket.group === rule.group) ||
      (rule.groupLastDigit !== undefined && ticket.group % 10 === rule.groupLastDigit);
    return groupOk && ticket.number === rule.number;
  });
  if (hitSecond) {
    matchedRanks.push({ rankKey: 'second', amountYen: draw.secondYen });
  }

  // 3rd Prize (3等)
  const hitThird = draw.third.some((rule) => {
    const groupOk =
      rule.allGroups ||
      (rule.group !== undefined && ticket.group === rule.group) ||
      (rule.groupLastDigit !== undefined && ticket.group % 10 === rule.groupLastDigit);
    if (!groupOk) return false;
    if (rule.number) return ticket.number === rule.number;
    if (rule.lastDigits) return ticket.number.endsWith(rule.lastDigits);
    return false;
  });
  if (hitThird) {
    matchedRanks.push({ rankKey: 'third', amountYen: draw.thirdYen });
  }

  // 4th Prize (4等)
  if (draw.fourthYen && draw.fourth) {
    const hitFourth = draw.fourth.some((rule) => {
      const groupOk =
        rule.allGroups ||
        (rule.groupLastDigit !== undefined && ticket.group % 10 === rule.groupLastDigit);
      if (!groupOk) return false;
      if (rule.number) return ticket.number === rule.number;
      if (rule.lastDigits) return ticket.number.endsWith(rule.lastDigits);
      return false;
    });
    if (hitFourth) {
      matchedRanks.push({ rankKey: 'fourth', amountYen: draw.fourthYen });
    }
  }

  // 5th Prize (5等)
  if (draw.fifthYen && draw.fifthLastDigits?.some((tail) => ticket.number.endsWith(tail))) {
    matchedRanks.push({ rankKey: 'fifth', amountYen: draw.fifthYen });
  }

  // 6th Prize (6等)
  if (draw.sixthYen && draw.sixthLastDigits?.some((tail) => ticket.number.endsWith(tail))) {
    matchedRanks.push({ rankKey: 'sixth', amountYen: draw.sixthYen });
  }

  // 7th Prize (7等)
  if (draw.seventhYen && draw.seventhLastDigits?.some((tail) => ticket.number.endsWith(tail))) {
    matchedRanks.push({ rankKey: 'seventh', amountYen: draw.seventhYen });
  }

  // NOTE: the official pages we could read do not state whether one ticket winning several tiers
  // is paid cumulatively. `totalWonYen` is therefore the conservative figure (highest single tier);
  // `allMatchedRanks` / `totalIfCumulativeYen` expose the full picture so the UI can flag the gap.
  const sorted = [...matchedRanks].sort((a, b) => b.amountYen - a.amountYen);
  const topWin = sorted.length > 0 ? [sorted[0]] : [];
  const totalWonYen = topWin.reduce((acc, r) => acc + r.amountYen, 0);
  const totalIfCumulativeYen = sorted.reduce((acc, r) => acc + r.amountYen, 0);

  return {
    ticket,
    drawYear: draw.year,
    drawNumber: draw.drawNumber,
    status: topWin.length > 0 ? 'won' : 'miss',
    matchedRanks: topWin,
    allMatchedRanks: sorted,
    totalWonYen,
    totalIfCumulativeYen,
  };
}
