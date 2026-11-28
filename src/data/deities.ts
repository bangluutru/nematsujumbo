export type DeityId =
  | 'ebisu'
  | 'daikokuten'
  | 'benzaiten'
  | 'bishamonten'
  | 'fukurokuju'
  | 'jurojin'
  | 'hotei';

export interface DeityProfile {
  id: DeityId;
  kanji: string;
  kana: string;
  name: {
    vi: string;
    ja: string;
    en: string;
  };
  title: {
    vi: string;
    ja: string;
    en: string;
  };
  image: string;
  lifePaths: number[];
  luckyColor: {
    hex: string;
    vi: string;
    ja: string;
    en: string;
  };
  preferredDirectionDeg: number; // 0=N, 90=E, 165=SSE (Eho 2026), 270=W
  preferredDirectionLabel: {
    vi: string;
    ja: string;
    en: string;
  };
  symbolItem: {
    vi: string;
    ja: string;
    en: string;
  };
  blessing: {
    vi: string;
    ja: string;
    en: string;
  };
  ritualTip: {
    vi: string;
    ja: string;
    en: string;
  };
}

export const SHICHIFUKUJIN: Record<DeityId, DeityProfile> = {
  ebisu: {
    id: 'ebisu',
    kanji: '恵比寿',
    kana: 'えびす',
    name: { vi: 'Thần Ebisu (Huệ Bỉ Thọ)', ja: '恵比寿', en: 'Ebisu' },
    title: {
      vi: 'Thần Tài Thương Mại & Cơ Hội Bất Ngờ',
      ja: '商売繁盛・大漁満足の神',
      en: 'Deity of Commerce & Unexpected Catch',
    },
    image: '/images/deities/ebisu.jpg',
    lifePaths: [1, 8],
    luckyColor: { hex: '#C82829', vi: 'Đỏ son Cá Tráp', ja: '鯛の朱色', en: 'Sea-Bream Vermilion' },
    preferredDirectionDeg: 165,
    preferredDirectionLabel: { vi: 'Nam-Đông-Nam (恵方 2026)', ja: '南南東（2026年恵方）', en: 'South-Southeast (2026 Eho)' },
    symbolItem: { vi: 'Cần câu tre & Cá tráp đỏ (鯛)', ja: '釣竿と赤い鯛', en: 'Bamboo fishing rod & red Tai bream' },
    blessing: {
      vi: 'Người tiên phong mạnh mẽ — vận may năm 2026 đến từ sự chủ động nắm bắt cơ hội đúng thời khắc.',
      ja: '切り拓く力を持つあなたへ。2026年は思い立った吉日の行動が大きな「大漁」を引き寄せます。',
      en: 'A bold trailblazer — your 2026 luck blossoms when you cast your line on a well-chosen auspicious day.',
    },
    ritualTip: {
      vi: 'Cất tờ vé cùng một đồng 5 Yên (ご縁) sáng bóng ở ngăn thẳng của ví màu ấm.',
      ja: 'きれいな五円玉と一緒に、宝くじを折らずに財布のお札入れへ大切に保管しましょう。',
      en: 'Keep tickets flat beside a shiny 5-yen coin (go-en) in a clean bill sleeve.',
    },
  },
  daikokuten: {
    id: 'daikokuten',
    kanji: '大黒天',
    kana: 'だいこくてん',
    name: { vi: 'Thần Daikokuten (Đại Hắc Thiên)', ja: '大黒天', en: 'Daikokuten' },
    title: {
      vi: 'Thần Sung Túc & Búa Vàng Chiêu Tài',
      ja: '金運招福・五穀豊穣の神',
      en: 'Deity of Abundance & Golden Mallet',
    },
    image: '/images/deities/daikokuten.jpg',
    lifePaths: [4, 22],
    luckyColor: { hex: '#C68B00', vi: 'Vàng kim Búa Gỗ', ja: '小槌の黄金色', en: 'Mallet Antique Gold' },
    preferredDirectionDeg: 270,
    preferredDirectionLabel: { vi: 'Hướng Tây (Tài lộc)', ja: '西（金運方位）', en: 'West (Wealth Bearing)' },
    symbolItem: { vi: 'Búa gỗ vàng (打ち出の小槌) & Bao gạo', ja: '打ち出の小槌と米俵', en: 'Golden mallet & rice bales' },
    blessing: {
      vi: 'Bền bỉ tích lũy như bao gạo đầy — mỗi hạt giống gieo trong ngày 一粒万倍日 sẽ nhân bội niềm vui.',
      ja: '堅実な積み重ねが福を呼ぶ星回り。一粒万倍日に蒔いた小さな夢が豊かに実る一年です。',
      en: 'Steady foundations multiply joy — seeds planted on Ichiryū Manbaibi bring lasting warmth.',
    },
    ritualTip: {
      vi: 'Cất vé trong phong bì màu vàng/trắng đặt ở nơi yên tĩnh, hướng về phía Tây trong phòng.',
      ja: '黄色または白い封筒に入れ、部屋の西側の静かで暗い場所にそっと保管するのが縁起良し。',
      en: 'Store tickets in a yellow or white envelope in a quiet, dark spot toward the West side of your room.',
    },
  },
  benzaiten: {
    id: 'benzaiten',
    kanji: '弁財天',
    kana: 'べんざいてん',
    name: { vi: 'Nữ Thần Benzaiten (Biện Tài Thiên)', ja: '弁財天', en: 'Benzaiten' },
    title: {
      vi: 'Nữ Thần Tài Vận, Dòng Chảy & Nghệ Thuật',
      ja: '財運・知恵・芸能の女神',
      en: 'Goddess of Wealth Flow & Artistry',
    },
    image: '/images/deities/benzaiten.jpg',
    lifePaths: [3, 6],
    luckyColor: { hex: '#1E4068', vi: 'Xanh chàm Dòng Nước', ja: '清流の藍色', en: 'Sacred Stream Indigo' },
    preferredDirectionDeg: 165,
    preferredDirectionLabel: { vi: 'Nam-Đông-Nam (恵方 2026)', ja: '南南東（2026年恵方）', en: 'South-Southeast (2026 Eho)' },
    symbolItem: { vi: 'Đàn Tỳ bà (琵琶) & Bạch xà (Ngày Tỵ)', ja: '琵琶と白蛇（巳の日）', en: 'Biwa lute & white serpent (Mi-no-hi)' },
    blessing: {
      vi: 'Trực giác tinh tế và năng lượng sáng tạo — ngày Tỵ (巳の日 09/12) đặc biệt cộng hưởng với bạn.',
      ja: '感性とご縁が花開く運気。弁財天と縁深い「巳の日（12月9日）」の開運アクションが好相性です。',
      en: 'Intuition and graceful flow lead your luck — Serpent Day (Mi-no-hi, Dec 9) resonates strongly with you.',
    },
    ritualTip: {
      vi: 'Giữ ví gọn gàng không hóa đơn cũ trước khi đi mua vé; tiền tài thích nơi sạch sẽ, thông thoáng.',
      ja: '購入前に財布のレシートを整理しましょう。弁財天の財運は清らかな流れを好みます。',
      en: 'Declutter old receipts from your wallet before visiting the booth; clean spaces invite smooth flow.',
    },
  },
  bishamonten: {
    id: 'bishamonten',
    kanji: '毘沙門天',
    kana: 'びしゃもんてん',
    name: { vi: 'Thần Bishamonten (Tỳ Sa Môn Thiên)', ja: '毘沙門天', en: 'Bishamonten' },
    title: {
      vi: 'Hộ Pháp Thắng Lợi & Khí Phách Bạch Hổ',
      ja: '勝負運・開運厄除の守護神',
      en: 'Guardian of Victory & Courage',
    },
    image: '/images/deities/bishamonten.jpg',
    lifePaths: [5, 11],
    luckyColor: { hex: '#1D6B4F', vi: 'Xanh tùng Bền Vững', ja: '常磐の松葉色', en: 'Evergreen Pine' },
    preferredDirectionDeg: 0,
    preferredDirectionLabel: { vi: 'Hướng Bắc (Hộ pháp)', ja: '北（守護方位）', en: 'North (Guardian Bearing)' },
    symbolItem: { vi: 'Bảo tháp vàng & Ngày Dần (寅の日)', ja: '宝塔と寅の日', en: 'Golden pagoda & Tiger Day (Tora-no-hi)' },
    blessing: {
      vi: 'Tinh thần bứt phá và nhanh nhạy — ngày Dần (寅の日 18/12) mang điềm lành "hổ đi ngàn dặm rồi quay về".',
      ja: '決断力と勝負強さが光る時。千里行って千里戻る「寅の日（12月18日）」は金運の追い風に。',
      en: 'Sharp decisiveness shines — Tiger Day (Dec 18) carries the folk omen that money spent returns swiftly.',
    },
    ritualTip: {
      vi: 'Ưu tiên mua gói 3連バラ hoặc chọn ô cửa sáng sủa tại các quầy đông vui quanh ga lớn.',
      ja: '活気のある駅近売り場や「3連バラ」のワクワク感があなたの勝負運にぴったりです。',
      en: 'Vibrant station booths and a 3-Renbara pack match your adventurous energy.',
    },
  },
  fukurokuju: {
    id: 'fukurokuju',
    kanji: '福禄寿',
    kana: 'ふくろくじゅ',
    name: { vi: 'Thần Fukurokuju (Phúc Lộc Thọ)', ja: '福禄寿', en: 'Fukurokuju' },
    title: {
      vi: 'Thần Trí Tuệ, Phúc Đức & Tài Lộc Cân Bằng',
      ja: '幸福・財禄・長寿の知恵神',
      en: 'Deity of Wisdom, Fortune & Balance',
    },
    image: '/images/deities/fukurokuju.jpg',
    lifePaths: [7],
    luckyColor: { hex: '#1E4068', vi: 'Xanh chàm Đêm Đông', ja: '冬夜の深藍', en: 'Winter Night Indigo' },
    preferredDirectionDeg: 165,
    preferredDirectionLabel: { vi: 'Nam-Đông-Nam (恵方 2026)', ja: '南南東（2026年恵方）', en: 'South-Southeast (2026 Eho)' },
    symbolItem: { vi: 'Trượng cuộn thư & Chim Hạc trắng', ja: '巻物の杖と白鶴', en: 'Scroll staff & white crane' },
    blessing: {
      vi: 'Tư duy sâu sắc và điềm tĩnh — bạn yêu thích sự minh bạch của xác suất và biết tận hưởng niềm vui cuối năm thông minh.',
      ja: '深い洞察と落ち着きの持ち主。確率を楽しみながら知的に年末の運試しを味わえるタイプです。',
      en: 'Thoughtful and calm — you appreciate true statistics while savoring the seasonal joy of the draw.',
    },
    ritualTip: {
      vi: 'Cất tờ vé cạnh cuốn sách bạn yêu thích trên giá cao để đón tinh thần tĩnh tại đêm Giao thừa.',
      ja: 'お気に入りの本と一緒に目線より高い棚に置くと、大晦日まで心穏やかに待てます。',
      en: 'Place your ticket beside a favorite book on a high shelf as a serene countdown ritual.',
    },
  },
  jurojin: {
    id: 'jurojin',
    kanji: '寿老人',
    kana: 'じゅろうじん',
    name: { vi: 'Thần Jurōjin (Thọ Lão Nhân)', ja: '寿老人', en: 'Jurōjin' },
    title: {
      vi: 'Thần Bình An, Hòa Hợp & Duyên Lành',
      ja: '延命長寿・家内安全の賢神',
      en: 'Sage of Longevity & Harmony',
    },
    image: '/images/deities/jurojin.jpg',
    lifePaths: [2, 9],
    luckyColor: { hex: '#9E1B1C', vi: 'Đỏ thẫm Đào Tiên', ja: '寿桃の茜色', en: 'Longevity Peach Crimson' },
    preferredDirectionDeg: 270,
    preferredDirectionLabel: { vi: 'Hướng Tây (An hòa)', ja: '西（調和の方位）', en: 'West (Harmony Bearing)' },
    symbolItem: { vi: 'Quả đào tiên & Hươu sao', ja: '不老の桃と牡鹿', en: 'Longevity peach & spotted deer' },
    blessing: {
      vi: 'Trái tim ấm áp gắn kết mọi người — niềm vui nhân đôi khi đi mua vé cùng gia đình hoặc đồng nghiệp.',
      ja: '人との和を大切にするあなた。家族や仲間と笑顔で楽しむ年末ジャンボが一番の開運法です。',
      en: 'Warmth and connection amplify your luck — sharing the excitement with loved ones is your best charm.',
    },
    ritualTip: {
      vi: 'Nếu mua chung nhóm bạn/đồng nghiệp, nhớ ghi tên đồng sở hữu (共同購入) để tránh thuế tặng cho!',
      ja: 'グループで共同購入する場合は、贈与税対策として購入者全員の記録を残しておくと安心です。',
      en: 'If buying in a group pool, record co-ownership clearly so any prize avoids Japan’s gift tax.',
    },
  },
  hotei: {
    id: 'hotei',
    kanji: '布袋尊',
    kana: 'ほていそん',
    name: { vi: 'Thần Hotei (Bố Đại Tôn)', ja: '布袋尊', en: 'Hotei' },
    title: {
      vi: 'Thần Hoan Hỉ, Bao Báu Vật & Niềm Vui Trọn Vẹn',
      ja: '笑門来福・円満成就の神',
      en: 'Deity of Laughter & Overflowing Joy',
    },
    image: '/images/deities/hotei.jpg',
    lifePaths: [33],
    luckyColor: { hex: '#C68B00', vi: 'Vàng nắng Hoan Hỉ', ja: '福笑いの山吹色', en: 'Joyful Yamabuki Gold' },
    preferredDirectionDeg: 165,
    preferredDirectionLabel: { vi: 'Nam-Đông-Nam (恵方 2026)', ja: '南南東（2026年恵方）', en: 'South-Southeast (2026 Eho)' },
    symbolItem: { vi: 'Túi vải khổng lồ & Quạt tròn Uchiwa', ja: '大きな布袋と団扇', en: 'Treasure cloth sack & uchiwa fan' },
    blessing: {
      vi: '“Tiếu môn lai phúc” — nụ cười rạng rỡ chính là thỏi nam châm hút vận may kỳ diệu nhất dịp cuối năm.',
      ja: '「笑う門には福来る」。おおらかな笑顔で年末のひとときを楽しむあなたに豊かな福が舞い込みます。',
      en: '“Fortune comes to a laughing gate” — your cheerful spirit turns year-end dreams into pure delight.',
    },
    ritualTip: {
      vi: 'Mua vé với tâm thế vui vẻ như một món quà Tết — dù trúng 300¥ hay 700 triệu ¥ đều là niềm vui trọn vẹn!',
      ja: '300円でも7億円でも笑顔で楽しむ心持ちが、布袋尊の最大の開運アクションです。',
      en: 'Treat your ticket as a joyful holiday wish — whether ¥300 or ¥700M, savor the smile!',
    },
  },
};

export const DEITY_LIST: DeityProfile[] = Object.values(SHICHIFUKUJIN);

export function getDeityByLifePath(lifePath: number): DeityProfile {
  const found = DEITY_LIST.find((d) => d.lifePaths.includes(lifePath));
  return found ?? SHICHIFUKUJIN.hotei;
}
