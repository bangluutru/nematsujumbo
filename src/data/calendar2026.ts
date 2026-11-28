export type DayRating = 'supreme' | 'great' | 'good' | 'normal' | 'caution';

export type AuspiciousTag =
  | 'tensha'        // 天赦日
  | 'ichiryu'       // 一粒万倍日
  | 'kinoene'       // 甲子
  | 'taian'         // 大安
  | 'tora'          // 寅の日
  | 'mi'            // 巳の日
  | 'tsuchinoto_mi' // 己巳の日
  | 'fujoju'        // 不成就日 (caution)
  | 'launch'        // 発売日
  | 'final';        // 最終日

export interface SaleCalendarDay {
  date: string; // YYYY-MM-DD
  dayOfMonth: number;
  month: 11 | 12;
  weekdayIndex: number; // 0=Sun..6=Sat
  rokuyo: '先勝' | '友引' | '先負' | '仏滅' | '大安' | '赤口';
  tags: AuspiciousTag[];
  rating: DayRating;
  recommendedWindow?: string;
  note: {
    vi: string;
    ja: string;
    en: string;
  };
}

/**
 * Complete 32-day Nenmatsu Jumbo 2026 sale calendar (Nov 24 – Dec 25, 2026).
 * Includes verified Japanese Rokuyō, Ichiryū Manbaibi, Tensha-nichi, Tora-no-hi,
 * Mi-no-hi, Kinoene, and explicit Fujōju-bi (不成就日) caution traps.
 *
 * Verified anchor dates (2026):
 * - Nov 24 (Tue): 先勝, 寅の日 (Launch Day)
 * - Nov 27 (Fri): 仏滅, 巳の日
 * - Nov 28 (Sat): 大安 + 不成就日 (Caution!)
 * - Dec 01 (Tue): 友引, 一粒万倍日
 * - Dec 02 (Wed): 先負, 一粒万倍日
 * - Dec 06 (Sun): 先勝, 寅の日 + 不成就日 (Caution trap!)
 * - Dec 09 (Wed): 大安, 巳の日
 * - Dec 13 (Sun): 先負, 不成就日 (Caution!)
 * - Dec 15 (Tue): 大安, 一粒万倍日
 * - Dec 16 (Wed): 赤口, 天赦日 + 一粒万倍日 + 甲子 (TOP #1 Supreme Day 2026!)
 * - Dec 18 (Fri): 友引, 寅の日
 * - Dec 21 (Mon): 大安, 己巳の日 + 不成就日 (Caution trap!)
 * - Dec 25 (Fri): 先負, Final Sale Day
 */
export const SALE_CALENDAR_2026: SaleCalendarDay[] = [
  {
    date: '2026-11-24', month: 11, dayOfMonth: 24, weekdayIndex: 2, rokuyo: '先勝',
    tags: ['launch', 'tora'], rating: 'good', recommendedWindow: '09:00–13:00',
    note: {
      vi: 'Ngày mở bán toàn quốc trùng Ngày Dần (寅の日) — "tiền đi rồi quay về", hợp mua buổi sáng.',
      ja: '全国発売初日×寅の日。先勝のため午前中〜昼前の購入が縁起良し。',
      en: 'Nationwide launch day coinciding with Tiger Day (Tora-no-hi) — great morning start.',
    },
  },
  {
    date: '2026-11-25', month: 11, dayOfMonth: 25, weekdayIndex: 3, rokuyo: '友引',
    tags: [], rating: 'normal',
    note: {
      vi: 'Ngày Hữu Dẫn — tránh giờ chính Ngọ (11:00–13:00), sáng hoặc chiều đều ổn.',
      ja: '友引。正午（11〜13時）を避けて朝または夕方の購入がおすすめ。',
      en: 'Tomobiki — favorable in morning or late afternoon; skip midday.',
    },
  },
  {
    date: '2026-11-26', month: 11, dayOfMonth: 26, weekdayIndex: 4, rokuyo: '先負',
    tags: [], rating: 'normal',
    note: {
      vi: 'Ngày Tiên Phụ — thuận lợi hơn vào buổi chiều sau 14:00.',
      ja: '先負。午後に運気が上向く日。',
      en: 'Senbu — calmer fortune in the afternoon.',
    },
  },
  {
    date: '2026-11-27', month: 11, dayOfMonth: 27, weekdayIndex: 5, rokuyo: '仏滅',
    tags: ['mi'], rating: 'normal',
    note: {
      vi: 'Ngày Tỵ (巳の日 — gắn với nữ thần Benzaiten) nhưng trùng 仏滅.',
      ja: '弁財天ゆかりの巳の日ですが仏滅と重なります。',
      en: 'Serpent Day (Benzaiten) paired with Butsumetsu.',
    },
  },
  {
    date: '2026-11-28', month: 11, dayOfMonth: 28, weekdayIndex: 6, rokuyo: '大安',
    tags: ['taian', 'fujoju'], rating: 'caution',
    note: {
      vi: 'Lưu ý: Tuy là Đại An nhưng trùng 不成就日 (ngày bất thành tựu) — nên chờ 01/12!',
      ja: '注意：大安ですが「不成就日」と重なるため、12月1〜2日まで待つのがおすすめ。',
      en: 'Caution trap: Taian overlaps with Fujōju-bi — consider waiting for Dec 1–2.',
    },
  },
  {
    date: '2026-11-29', month: 11, dayOfMonth: 29, weekdayIndex: 0, rokuyo: '赤口',
    tags: [], rating: 'normal',
    note: {
      vi: 'Ngày Xích Khẩu — nếu mua nên chọn khung chính Ngọ 11:00–13:00.',
      ja: '赤口。買うなら正午前後（11〜13時）のみ吉。',
      en: 'Shakkō — only midday (11:00–13:00) is considered auspicious.',
    },
  },
  {
    date: '2026-11-30', month: 11, dayOfMonth: 30, weekdayIndex: 1, rokuyo: '先勝',
    tags: [], rating: 'normal',
    note: {
      vi: 'Khép lại tháng 11 — chuẩn bị cho 2 ngày Một Hạt Nảy Vạn Mầm đầu tháng 12.',
      ja: '11月最終日。翌日から一粒万倍日が2日連続で巡ってきます。',
      en: 'End of November — two consecutive Ichiryū Manbaibi days arrive next.',
    },
  },
  {
    date: '2026-12-01', month: 12, dayOfMonth: 1, weekdayIndex: 2, rokuyo: '友引',
    tags: ['ichiryu'], rating: 'good', recommendedWindow: '09:00–11:00 / 15:00–18:00',
    note: {
      vi: '一粒万倍日 đầu tháng 12 — ngày tốt gần nhất để gieo mầm tài lộc cuối năm.',
      ja: '12月最初の一粒万倍日。種まき・買い始めにぴったりの好日。',
      en: 'First Ichiryū Manbaibi of December — an auspicious early-month buy.',
    },
  },
  {
    date: '2026-12-02', month: 12, dayOfMonth: 2, weekdayIndex: 3, rokuyo: '先負',
    tags: ['ichiryu'], rating: 'good', recommendedWindow: '13:00–18:00',
    note: {
      vi: '一粒万倍日 liên tiếp ngày thứ 2 — rất thuận tiện mua vào buổi chiều tan làm.',
      ja: '2日連続の一粒万倍日。先負なので午後の仕事帰りがベスト。',
      en: 'Second straight Ichiryū Manbaibi — ideal for an afternoon stop after work.',
    },
  },
  {
    date: '2026-12-03', month: 12, dayOfMonth: 3, weekdayIndex: 4, rokuyo: '仏滅',
    tags: [], rating: 'normal',
    note: {
      vi: 'Ngày Phật Diệt — ngày thường để lên kế hoạch chọn quầy hợp duyên.',
      ja: '仏滅。売り場リサーチや予算決めに充てる日。',
      en: 'Butsumetsu — a good day to research booths rather than buy.',
    },
  },
  {
    date: '2026-12-04', month: 12, dayOfMonth: 4, weekdayIndex: 5, rokuyo: '大安',
    tags: ['taian'], rating: 'good',
    note: {
      vi: 'Ngày Đại An (大安) trọn vẹn không vướng ngày xấu — thích hợp mua cuối tuần sớm.',
      ja: '凶日の重ならない素直な大安。金曜の買い出しにも安心。',
      en: 'Clean Taian day without negative overlaps — calm, lucky Friday.',
    },
  },
  {
    date: '2026-12-05', month: 12, dayOfMonth: 5, weekdayIndex: 6, rokuyo: '赤口',
    tags: [], rating: 'normal',
    note: {
      vi: 'Thứ Bảy Xích Khẩu — nếu ghé quầy nên đi khung 11:00–13:00.',
      ja: '赤口の土曜日。正午前後（11〜13時）が吉時間帯。',
      en: 'Saturday Shakkō — aim for 11:00–13:00 if visiting a booth.',
    },
  },
  {
    date: '2026-12-06', month: 12, dayOfMonth: 6, weekdayIndex: 0, rokuyo: '先勝',
    tags: ['tora', 'fujoju'], rating: 'caution',
    note: {
      vi: 'CẢNH BÁO BẪY LỊCH: Là Ngày Dần (寅の日) nhưng trùng 不成就日 — dân Nhật thường tránh!',
      ja: '要注意：寅の日ですが「不成就日」が重なるため、吉日狙いの方は避ける傾向あり。',
      en: 'Calendar trap: Tiger Day overlaps with Fujōju-bi — traditionally avoided for big wishes.',
    },
  },
  {
    date: '2026-12-07', month: 12, dayOfMonth: 7, weekdayIndex: 1, rokuyo: '友引',
    tags: [], rating: 'normal',
    note: {
      vi: 'Ngày đầu tuần bình an, không vướng ngày xấu.',
      ja: '穏やかな友引。正午を避ければ良好。',
      en: 'Steady Tomobiki start to the week.',
    },
  },
  {
    date: '2026-12-08', month: 12, dayOfMonth: 8, weekdayIndex: 2, rokuyo: '先負',
    tags: [], rating: 'normal',
    note: {
      vi: 'Ngày chuẩn bị trước ngày Đại An × Ngày Tỵ (09/12).',
      ja: '先負。翌日の「大安×巳の日」に向けた準備日。',
      en: 'Senbu — calm day before tomorrow’s Taian × Serpent Day.',
    },
  },
  {
    date: '2026-12-09', month: 12, dayOfMonth: 9, weekdayIndex: 3, rokuyo: '大安',
    tags: ['taian', 'mi'], rating: 'great', recommendedWindow: 'All day (09:00–19:00)',
    note: {
      vi: 'Đại An × Ngày Tỵ (巳の日) — ngày tài vận gắn với Nữ thần Benzaiten, đẹp cả ngày!',
      ja: '大安×巳の日。弁財天の金運パワーと大安が重なる非常に良い買い日。',
      en: 'Taian × Serpent Day (Mi-no-hi) — blessed by Benzaiten all day long!',
    },
  },
  {
    date: '2026-12-10', month: 12, dayOfMonth: 10, weekdayIndex: 4, rokuyo: '赤口',
    tags: [], rating: 'normal',
    note: {
      vi: 'Ngày thường — có thể đợi đợt siêu đại cát 15–16/12.',
      ja: '赤口。15〜16日の最強連日に備えても◎。',
      en: 'Shakkō — you can wait for the mega-lucky Dec 15–16 window.',
    },
  },
  {
    date: '2026-12-11', month: 12, dayOfMonth: 11, weekdayIndex: 5, rokuyo: '先勝',
    tags: [], rating: 'normal',
    note: {
      vi: 'Thứ Sáu Tiên Thắng — mua trước 14:00 thuận lợi.',
      ja: '先勝。午前〜昼前の購入向き。',
      en: 'Senshō — morning hours are preferred.',
    },
  },
  {
    date: '2026-12-12', month: 12, dayOfMonth: 12, weekdayIndex: 6, rokuyo: '友引',
    tags: [], rating: 'normal',
    note: {
      vi: 'Thứ Bảy Hữu Dẫn — hợp đi dạo phố, ngắm đèn Noel và ghé quầy sáng hoặc chiều.',
      ja: '友引の土曜日。年末イルミネーション散策がてらの購入にも。',
      en: 'Saturday Tomobiki — pleasant weekend stroll outside noon.',
    },
  },
  {
    date: '2026-12-13', month: 12, dayOfMonth: 13, weekdayIndex: 0, rokuyo: '先負',
    tags: ['fujoju'], rating: 'caution',
    note: {
      vi: 'Ngày 不成就日 — khuyên tránh mua, chỉ còn 2 ngày nữa là tới đợt cát nhật đỉnh cao!',
      ja: '不成就日。2日後から最強の吉日ラッシュが始まるため温存がおすすめ。',
      en: 'Fujōju-bi — better to skip; the peak lucky days begin in just 2 days!',
    },
  },
  {
    date: '2026-12-14', month: 12, dayOfMonth: 14, weekdayIndex: 1, rokuyo: '仏滅',
    tags: [], rating: 'normal',
    note: {
      vi: 'Ngày Phật Diệt — ngày nghỉ trước siêu chuỗi cát nhật 15/12 & 16/12.',
      ja: '仏滅。翌15日・16日の超吉日に備える前日。',
      en: 'Butsumetsu — rest day right before the Dec 15–16 peak.',
    },
  },
  {
    date: '2026-12-15', month: 12, dayOfMonth: 15, weekdayIndex: 2, rokuyo: '大安',
    tags: ['taian', 'ichiryu'], rating: 'great', recommendedWindow: 'All day (09:00–19:00)',
    note: {
      vi: 'ĐẠI CÁT #2: Đại An × 一粒万倍日 — đẹp trọn vẹn cả ngày, không phải lo khung giờ xấu!',
      ja: '超おすすめ②：大安×一粒万倍日。時間帯を気にせず一日中安心して買える良日。',
      en: 'Top #2 Day: Taian × Ichiryū Manbaibi — auspicious all day with no bad hours.',
    },
  },
  {
    date: '2026-12-16', month: 12, dayOfMonth: 16, weekdayIndex: 3, rokuyo: '赤口',
    tags: ['tensha', 'ichiryu', 'kinoene'], rating: 'supreme', recommendedWindow: '11:00–13:00 (Best!)',
    note: {
      vi: 'TOP #1 CỰC ĐẠI 2026: 天赦日 × 一粒万倍日 × 甲子 hội tụ! Nên mua giờ Ngọ 11:00–13:00 (hợp 赤口).',
      ja: '2026年最強の開運日（TOP 1）：天赦日×一粒万倍日×甲子のトリプル吉日！赤口のため11〜13時が最強。',
      en: 'TOP #1 SUPREME DAY OF 2026: Tensha-nichi × Ichiryū Manbaibi × Kinoene! Best hour: 11:00–13:00.',
    },
  },
  {
    date: '2026-12-17', month: 12, dayOfMonth: 17, weekdayIndex: 4, rokuyo: '先勝',
    tags: [], rating: 'normal',
    note: {
      vi: 'Ngày Tiên Thắng — quầy vé đỡ đông hơn sau ngày 16/12.',
      ja: '先勝。16日の大混雑が落ち着き買いやすい日。',
      en: 'Senshō — shorter queues after Dec 16 peak.',
    },
  },
  {
    date: '2026-12-18', month: 12, dayOfMonth: 18, weekdayIndex: 5, rokuyo: '友引',
    tags: ['tora'], rating: 'great', recommendedWindow: '09:00–11:00 / 15:00–19:00',
    note: {
      vi: 'Ngày Dần (寅の日) × Hữu Dẫn — ngày đẹp cuối cùng không vướng 不成就日 trước hạn chót!',
      ja: '寅の日×友引。発売終盤で不成就日の重ならない貴重な金運吉日！',
      en: 'Tiger Day × Tomobiki — the final clean money-luck day before sales close!',
    },
  },
  {
    date: '2026-12-19', month: 12, dayOfMonth: 19, weekdayIndex: 6, rokuyo: '先負',
    tags: [], rating: 'normal',
    note: {
      vi: 'Cuối tuần cuối cùng của kỳ bán vé — phù hợp mua buổi chiều.',
      ja: '発売最後の週末（土曜）。午後の購入がおすすめ。',
      en: 'Final weekend Saturday — good afternoon errand.',
    },
  },
  {
    date: '2026-12-20', month: 12, dayOfMonth: 20, weekdayIndex: 0, rokuyo: '仏滅',
    tags: [], rating: 'normal',
    note: {
      vi: 'Chủ Nhật cuối kỳ bán vé — nhiều quầy lớn đông khách xếp hàng.',
      ja: '発売最後の日曜日。有名売り場は行列に注意。',
      en: 'Final Sunday before sales end — popular booths can be busy.',
    },
  },
  {
    date: '2026-12-21', month: 12, dayOfMonth: 21, weekdayIndex: 1, rokuyo: '大安',
    tags: ['taian', 'tsuchinoto_mi', 'fujoju'], rating: 'caution',
    note: {
      vi: 'CẢNH BÁO BẪY LỊCH: 己巳の日 × 大安 (tưởng cực đẹp) nhưng lại trùng 不成就日!',
      ja: '要注意：60日に一度の己巳の日×大安ですが「不成就日」が重なります。気になる方は他日へ。',
      en: 'Calendar trap: Rare Tsuchinoto-Mi × Taian overlaps with Fujōju-bi — mind the mixed omen.',
    },
  },
  {
    date: '2026-12-22', month: 12, dayOfMonth: 22, weekdayIndex: 2, rokuyo: '赤口',
    tags: [], rating: 'normal',
    note: {
      vi: 'Đông Chí (冬至) — còn 3 ngày nữa hết hạn bán vé toàn quốc.',
      ja: '冬至。年末ジャンボ発売終了まで残り3日。',
      en: 'Winter Solstice (Tōji) — 3 days left before sales close.',
    },
  },
  {
    date: '2026-12-23', month: 12, dayOfMonth: 23, weekdayIndex: 3, rokuyo: '先勝',
    tags: [], rating: 'normal',
    note: {
      vi: 'Còn 2 ngày cuối — mua buổi sáng trước khi các quầy lớn cháy vé 連番.',
      ja: '残り2日。人気売り場では売り切れ前に午前中の購入が安心。',
      en: '2 days left — buy early before popular booths run low on packs.',
    },
  },
  {
    date: '2026-12-24', month: 12, dayOfMonth: 24, weekdayIndex: 4, rokuyo: '友引',
    tags: [], rating: 'normal',
    note: {
      vi: 'Đêm Giáng Sinh — quà Noel vui vẻ 10 tờ vé số cho gia đình/bạn bè!',
      ja: 'クリスマスイブ。ちょっとした遊び心ギフトにも人気。',
      en: 'Christmas Eve — a playful seasonal gift idea!',
    },
  },
  {
    date: '2026-12-25', month: 12, dayOfMonth: 25, weekdayIndex: 5, rokuyo: '先負',
    tags: ['final'], rating: 'good', recommendedWindow: 'Until counter closes / 23:50 online',
    note: {
      vi: 'NGÀY CUỐI CÙNG BÁN VÉ 2026! Quầy thường đóng sớm (18:30–19:00), mua online mở tới 23:50.',
      ja: '2026年発売最終日！店頭は夕方終了が多く、ネット購入は23:50頃まで。',
      en: 'FINAL SALE DAY 2026! Physical booths close early; official online runs until ~23:50 JST.',
    },
  },
];

export const TOP_LUCKY_DAYS_2026 = SALE_CALENDAR_2026.filter(
  (d) => d.rating === 'supreme' || d.rating === 'great'
);
