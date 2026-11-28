export interface IcsEventInput {
  uid: string;
  title: string;
  description: string;
  dateYmd: string; // YYYY-MM-DD
  startHourJst?: number;
  durationHours?: number;
}

function escapeIcsText(str: string): string {
  return str.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

/** RFC 5545 §3.1: fold content lines longer than 75 octets (never splitting a UTF-8 character). */
function foldIcsLine(line: string): string {
  const enc = new TextEncoder();
  if (enc.encode(line).length <= 75) return line;
  const parts: string[] = [];
  let current = '';
  let bytes = 0;
  let limit = 75;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (bytes + n > limit) {
      parts.push(current);
      current = '';
      bytes = 0;
      limit = 74; // continuation lines start with one space
    }
    current += ch;
    bytes += n;
  }
  if (current) parts.push(current);
  return parts.join('\r\n ');
}

function formatUtcStamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`;
}

/**
 * Generates an RFC 5545 compliant .ics calendar string (Asia/Tokyo JST = UTC+9)
 * for key Nenmatsu Jumbo 2026 milestones: Top Lucky Day, Draw Day, Payout Start.
 */
export function buildNenmatsuIcs(lang: 'vi' | 'ja' | 'en', extraLuckyDate?: string): string {
  const stamp = formatUtcStamp(new Date('2026-11-28T06:00:00Z'));

  const labels = {
    vi: {
      supremeTitle: 'Nenmatsu Jumbo 2026 — Ngày Vàng Đỉnh Cao (天赦日×一粒万倍日×甲子)',
      supremeDesc: 'Ngày đẹp nhất kỳ bán vé 2026! Khung giờ vàng: 11:00–13:00. Xem bản đồ quầy hợp duyên tại https://jumbo.chottoday.com',
      drawTitle: 'Quay số Nenmatsu Jumbo 2026 (第1134回) & Mini (第1135回)',
      drawDesc: 'Mở Ví Vé tại https://jumbo.chottoday.com để dò giải tự động ngay sau buổi quay thưởng trưa 31/12/2026!',
      payoutTitle: 'Bắt đầu đổi thưởng Nenmatsu Jumbo 2026',
      payoutDesc: 'Từ 50.000¥ trở xuống đổi tại quầy vé hoặc Mizuho; trên 50.000¥ đổi tại Ngân hàng Mizuho (trên 1 triệu¥ cần con dấu, trên 2 triệu¥ cần giấy tờ tùy thân). Hạn chót: 07/01/2028.',
      customTitle: 'Ngày lành mua Nenmatsu Jumbo 2026 (theo Thần số học)',
    },
    ja: {
      supremeTitle: '年末ジャンボ2026 最強開運日（天赦日×一粒万倍日×甲子）',
      supremeDesc: '2026年発売期間トップ1の吉日！赤口のため11:00〜13:00の購入がおすすめです。https://jumbo.chottoday.com',
      drawTitle: '年末ジャンボ宝くじ2026（第1134回）抽せん日',
      drawDesc: '12月31日の抽せん発表後、https://jumbo.chottoday.com のマイ宝くじ箱で簡単照合できます。',
      payoutTitle: '年末ジャンボ2026 当せん金支払開始日',
      payoutDesc: '5万円以下は売り場またはみずほ銀行、5万円超はみずほ銀行窓口へ（100万円超は印鑑、200万円超は本人確認書類が必要）。支払期限：2028年1月7日。',
      customTitle: '年末ジャンボ2026 おすすめ購入吉日',
    },
    en: {
      supremeTitle: 'Nenmatsu Jumbo 2026 — Supreme Lucky Day (Tensha × Ichiryū Manbaibi)',
      supremeDesc: 'Top #1 auspicious day of the 2026 sale season! Best window: 11:00–13:00 JST. https://jumbo.chottoday.com',
      drawTitle: 'Nenmatsu Jumbo 2026 (1134th) Live Draw Day',
      drawDesc: 'Open your Ticket Vault at https://jumbo.chottoday.com to auto-check results after the Dec 31 draw!',
      payoutTitle: 'Nenmatsu Jumbo 2026 Prize Claim Opens',
      payoutDesc: '¥50,000 or less at a booth or Mizuho; over ¥50,000 at Mizuho Bank (seal over ¥1M, photo ID over ¥2M). Deadline: Jan 7, 2028.',
      customTitle: 'Personalized Lucky Day — Nenmatsu Jumbo 2026',
    },
  }[lang];

  const events: IcsEventInput[] = [
    {
      uid: 'nenmatsu-2026-supreme@jumbo.chottoday.com',
      title: labels.supremeTitle,
      description: labels.supremeDesc,
      dateYmd: '2026-12-16',
      startHourJst: 11,
      durationHours: 2,
    },
    {
      uid: 'nenmatsu-2026-draw@jumbo.chottoday.com',
      title: labels.drawTitle,
      description: labels.drawDesc,
      dateYmd: '2026-12-31',
      startHourJst: 12,
      durationHours: 2,
    },
    {
      uid: 'nenmatsu-2027-payout@jumbo.chottoday.com',
      title: labels.payoutTitle,
      description: labels.payoutDesc,
      dateYmd: '2027-01-08',
      startHourJst: 9,
      durationHours: 2,
    },
  ];

  if (extraLuckyDate && extraLuckyDate !== '2026-12-16') {
    events.unshift({
      uid: `nenmatsu-2026-custom-${extraLuckyDate}@jumbo.chottoday.com`,
      title: labels.customTitle,
      description: labels.supremeDesc,
      dateYmd: extraLuckyDate,
      startHourJst: 11,
      durationHours: 2,
    });
  }

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Jumbo Enishi 2026//jumbo.chottoday.com//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    // Asia/Tokyo has no DST; define it so clients that do not know the TZID (e.g. Outlook) stay correct.
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Tokyo',
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0900',
    'TZOFFSETTO:+0900',
    'TZNAME:JST',
    'END:STANDARD',
    'END:VTIMEZONE',
  ];

  for (const ev of events) {
    const compact = ev.dateYmd.replace(/-/g, '');
    const startH = ev.startHourJst ?? 10;
    const endH = startH + (ev.durationHours ?? 1);
    const pad = (n: number) => String(n).padStart(2, '0');
    lines.push(
      'BEGIN:VEVENT',
      `UID:${ev.uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Asia/Tokyo:${compact}T${pad(startH)}0000`,
      `DTEND;TZID=Asia/Tokyo:${compact}T${pad(endH)}0000`,
      `SUMMARY:${escapeIcsText(ev.title)}`,
      `DESCRIPTION:${escapeIcsText(ev.description)}`,
      'END:VEVENT'
    );
  }

  lines.push('END:VCALENDAR');
  return lines.map(foldIcsLine).join('\r\n');
}
