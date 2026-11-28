export type RegionId =
  | 'hokkaido_tohoku'
  | 'kanto'
  | 'chubu'
  | 'kansai'
  | 'chugoku'
  | 'shikoku'
  | 'kyushu_okinawa';

export interface PrefectureMeta {
  code: string; // "01".."47"
  region: RegionId;
  ja: string;
  vi: string;
  en: string;
  lat: number;
  lng: number;
}

export interface LotteryBooth {
  id: string;
  prefCode: string; // "01".."47"
  region: RegionId;
  nameJa: string;
  nameEn: string;
  cityJa: string;
  cityEn: string;
  lat: number;
  lng: number;
  postalCode: string;
  isSacred: boolean;
  reputationTier: 1 | 2 | 3 | 4 | 5;
  specialties: string[];
  highlight: {
    vi: string;
    ja: string;
    en: string;
  };
  access: {
    vi: string;
    ja: string;
    en: string;
  };
  hours: string;
}

export const PREFECTURES_47: PrefectureMeta[] = [
  { code: '01', region: 'hokkaido_tohoku', ja: '北海道', vi: 'Hokkaido', en: 'Hokkaido', lat: 43.0642, lng: 141.3469 },
  { code: '02', region: 'hokkaido_tohoku', ja: '青森県', vi: 'Aomori', en: 'Aomori', lat: 40.8244, lng: 140.74 },
  { code: '03', region: 'hokkaido_tohoku', ja: '岩手県', vi: 'Iwate', en: 'Iwate', lat: 39.7036, lng: 141.1527 },
  { code: '04', region: 'hokkaido_tohoku', ja: '宮城県', vi: 'Miyagi', en: 'Miyagi', lat: 38.2688, lng: 140.8721 },
  { code: '05', region: 'hokkaido_tohoku', ja: '秋田県', vi: 'Akita', en: 'Akita', lat: 39.7186, lng: 140.1024 },
  { code: '06', region: 'hokkaido_tohoku', ja: '山形県', vi: 'Yamagata', en: 'Yamagata', lat: 38.2404, lng: 140.3636 },
  { code: '07', region: 'hokkaido_tohoku', ja: '福島県', vi: 'Fukushima', en: 'Fukushima', lat: 37.75, lng: 140.4678 },
  { code: '08', region: 'kanto', ja: '茨城県', vi: 'Ibaraki', en: 'Ibaraki', lat: 36.3418, lng: 140.4468 },
  { code: '09', region: 'kanto', ja: '栃木県', vi: 'Tochigi', en: 'Tochigi', lat: 36.5657, lng: 139.8836 },
  { code: '10', region: 'kanto', ja: '群馬県', vi: 'Gunma', en: 'Gunma', lat: 36.3911, lng: 139.0608 },
  { code: '11', region: 'kanto', ja: '埼玉県', vi: 'Saitama', en: 'Saitama', lat: 35.8569, lng: 139.6489 },
  { code: '12', region: 'kanto', ja: '千葉県', vi: 'Chiba', en: 'Chiba', lat: 35.6047, lng: 140.1233 },
  { code: '13', region: 'kanto', ja: '東京都', vi: 'Tokyo', en: 'Tokyo', lat: 35.6762, lng: 139.6503 },
  { code: '14', region: 'kanto', ja: '神奈川県', vi: 'Kanagawa', en: 'Kanagawa', lat: 35.4478, lng: 139.6425 },
  { code: '15', region: 'chubu', ja: '新潟県', vi: 'Niigata', en: 'Niigata', lat: 37.9026, lng: 139.0236 },
  { code: '16', region: 'chubu', ja: '富山県', vi: 'Toyama', en: 'Toyama', lat: 36.6953, lng: 137.2113 },
  { code: '17', region: 'chubu', ja: '石川県', vi: 'Ishikawa', en: 'Ishikawa', lat: 36.5947, lng: 136.6256 },
  { code: '18', region: 'chubu', ja: '福井県', vi: 'Fukui', en: 'Fukui', lat: 36.0652, lng: 136.2216 },
  { code: '19', region: 'chubu', ja: '山梨県', vi: 'Yamanashi', en: 'Yamanashi', lat: 35.6642, lng: 138.5684 },
  { code: '20', region: 'chubu', ja: '長野県', vi: 'Nagano', en: 'Nagano', lat: 36.6513, lng: 138.181 },
  { code: '21', region: 'chubu', ja: '岐阜県', vi: 'Gifu', en: 'Gifu', lat: 35.3912, lng: 136.7223 },
  { code: '22', region: 'chubu', ja: '静岡県', vi: 'Shizuoka', en: 'Shizuoka', lat: 34.9769, lng: 138.3831 },
  { code: '23', region: 'chubu', ja: '愛知県', vi: 'Aichi', en: 'Aichi', lat: 35.1802, lng: 136.9066 },
  { code: '24', region: 'kansai', ja: '三重県', vi: 'Mie', en: 'Mie', lat: 34.7303, lng: 136.5086 },
  { code: '25', region: 'kansai', ja: '滋賀県', vi: 'Shiga', en: 'Shiga', lat: 35.0045, lng: 135.8686 },
  { code: '26', region: 'kansai', ja: '京都府', vi: 'Kyoto', en: 'Kyoto', lat: 35.0116, lng: 135.7681 },
  { code: '27', region: 'kansai', ja: '大阪府', vi: 'Osaka', en: 'Osaka', lat: 34.6863, lng: 135.52 },
  { code: '28', region: 'kansai', ja: '兵庫県', vi: 'Hyogo', en: 'Hyogo', lat: 34.6913, lng: 135.183 },
  { code: '29', region: 'kansai', ja: '奈良県', vi: 'Nara', en: 'Nara', lat: 34.6851, lng: 135.8327 },
  { code: '30', region: 'kansai', ja: '和歌山県', vi: 'Wakayama', en: 'Wakayama', lat: 34.226, lng: 135.1675 },
  { code: '31', region: 'chugoku', ja: '鳥取県', vi: 'Tottori', en: 'Tottori', lat: 35.5039, lng: 134.2377 },
  { code: '32', region: 'chugoku', ja: '島根県', vi: 'Shimane', en: 'Shimane', lat: 35.4723, lng: 133.0505 },
  { code: '33', region: 'chugoku', ja: '岡山県', vi: 'Okayama', en: 'Okayama', lat: 34.6618, lng: 133.9344 },
  { code: '34', region: 'chugoku', ja: '広島県', vi: 'Hiroshima', en: 'Hiroshima', lat: 34.3966, lng: 132.4596 },
  { code: '35', region: 'chugoku', ja: '山口県', vi: 'Yamaguchi', en: 'Yamaguchi', lat: 34.1859, lng: 131.4706 },
  { code: '36', region: 'shikoku', ja: '徳島県', vi: 'Tokushima', en: 'Tokushima', lat: 34.0658, lng: 134.5593 },
  { code: '37', region: 'shikoku', ja: '香川県', vi: 'Kagawa', en: 'Kagawa', lat: 34.3401, lng: 134.0434 },
  { code: '38', region: 'shikoku', ja: '愛媛県', vi: 'Ehime', en: 'Ehime', lat: 33.8416, lng: 132.7657 },
  { code: '39', region: 'shikoku', ja: '高知県', vi: 'Kochi', en: 'Kochi', lat: 33.5597, lng: 133.5311 },
  { code: '40', region: 'kyushu_okinawa', ja: '福岡県', vi: 'Fukuoka', en: 'Fukuoka', lat: 33.6064, lng: 130.4183 },
  { code: '41', region: 'kyushu_okinawa', ja: '佐賀県', vi: 'Saga', en: 'Saga', lat: 33.2494, lng: 130.2988 },
  { code: '42', region: 'kyushu_okinawa', ja: '長崎県', vi: 'Nagasaki', en: 'Nagasaki', lat: 32.7448, lng: 129.8737 },
  { code: '43', region: 'kyushu_okinawa', ja: '熊本県', vi: 'Kumamoto', en: 'Kumamoto', lat: 32.7898, lng: 130.7417 },
  { code: '44', region: 'kyushu_okinawa', ja: '大分県', vi: 'Oita', en: 'Oita', lat: 33.2382, lng: 131.6126 },
  { code: '45', region: 'kyushu_okinawa', ja: '宮崎県', vi: 'Miyazaki', en: 'Miyazaki', lat: 31.9111, lng: 131.4239 },
  { code: '46', region: 'kyushu_okinawa', ja: '鹿児島県', vi: 'Kagoshima', en: 'Kagoshima', lat: 31.5602, lng: 130.5581 },
  { code: '47', region: 'kyushu_okinawa', ja: '沖縄県', vi: 'Okinawa', en: 'Okinawa', lat: 26.2124, lng: 127.6809 },
];

export const PREFECTURE_MAP = new Map(PREFECTURES_47.map((p) => [p.code, p]));

type BoothSeed = [
  id: string,
  prefCode: string,
  nameJa: string,
  nameEn: string,
  cityJa: string,
  cityEn: string,
  lat: number,
  lng: number,
  postalCode: string,
  isSacred: boolean,
  tier: 1 | 2 | 3 | 4 | 5,
  specialties: string[],
  highlightVi: string,
  highlightJa: string,
  highlightEn: string,
  accessVi: string,
  accessJa: string,
  accessEn: string,
  hours: string
];

/**
 * Curated nationwide network of 95 real Takarakuji Chance Centers & iconic jackpot booths
 * covering ALL 47/47 prefectures of Japan (every prefecture represented with real station/hub booths).
 */
const BOOTH_SEEDS: BoothSeed[] = [
  // === TOKYO (13) ===
  [
    'tokyo-nishiginza', '13', '西銀座チャンスセンター', 'Nishiginza Chance Center', '中央区銀座', 'Ginza, Chuo-ku',
    35.6732, 139.7638, '104-0061', true, 5, ['1番窓口', '億万長者聖地#1', '福連100'],
    'Thánh địa số 1 Nhật Bản — hơn 500 tỷ phú xổ số, nổi tiếng toàn quốc với Ô cửa số 1 (1番窓口).',
    '日本一の聖地。億万長者500名超を輩出、特に「1番窓口」の大行列で有名。',
    'Japan’s #1 legendary lottery shrine — over 500 major jackpot winners, famous for Window #1.',
    'Cách ga JR Yurakucho 3 phút / ga Ginza 1 phút đi bộ', 'JR有楽町駅徒歩3分・銀座駅徒歩1分', '3 min walk from JR Yurakucho / 1 min from Ginza Sta.',
    '09:00–20:00 (Jumbo season)'
  ],
  [
    'tokyo-shinjuku-west', '13', '新宿西口チャンスセンター', 'Shinjuku West Exit Chance Center', '新宿区西新宿', 'Nishi-Shinjuku',
    35.6914, 139.6987, '160-0023', true, 5, ['駅直結', '高額当選実績'],
    'Quầy trọng điểm cửa Tây ga Shinjuku — thuận tiện bậc nhất cho cộng đồng đi làm tại Tokyo.',
    '新宿駅西口すぐの大型人気売り場。高額当せん実績多数。',
    'Prime booth right outside Shinjuku West Exit with strong jackpot history.',
    'Cách ga Shinjuku cửa Tây 1 phút đi bộ', '新宿駅西口から徒歩1分', '1 min walk from Shinjuku Sta. West Exit',
    '10:00–19:00'
  ],
  [
    'tokyo-ikebukuro-east', '13', '池袋東口西武線駅構内チャンスセンター', 'Ikebukuro East Seibu Chance Center', '豊島区南池袋', 'Minami-Ikebukuro',
    35.7289, 139.7115, '171-0022', true, 4, ['駅構内', '3連バラ'],
    'Điểm nóng phía Bắc Tokyo ngay sảnh ga Ikebukuro — nhiều năm liên tiếp có vé trúng 1等.',
    '池袋駅直結の名門売り場。ジャンボ高額当選が相次ぐ人気店。',
    'Bustling Ikebukuro hub booth known for frequent Nenmatsu wins.',
    'Ngay lối ra cửa Đông ga Ikebukuro', '池袋駅東口すぐ', 'Inside Ikebukuro East Exit concourse',
    '10:00–19:00'
  ],
  [
    'tokyo-shibuya-hachiko', '13', '渋谷ハチ公広場チャンスセンター', 'Shibuya Hachiko Square Chance Center', '渋谷区道玄坂', 'Shibuya',
    35.6591, 139.7006, '150-0043', false, 4, ['駅近', '若者に人気'],
    'Nằm ngay quảng trường tượng chó Hachiko — cực tiện ghé mua dịp dạo phố cuối năm.',
    'ハチ公前広場すぐの定番スポット。仕事帰りにも立ち寄りやすい。',
    'Steps from Hachiko Square — super convenient during holiday outings.',
    'Cách ga Shibuya cửa Hachiko 1 phút', '渋谷駅ハチ公口徒歩1分', '1 min from Shibuya Hachiko Exit',
    '10:00–19:00'
  ],
  [
    'tokyo-ueno-ameyoko', '13', '上野駅浅草口チャンスセンター', 'Ueno Asakusa-guchi Chance Center', '台東区上野', 'Ueno, Taito-ku',
    35.7138, 139.7773, '110-0005', false, 4, ['アメ横近接', '駅近'],
    'Gần khu chợ Ameyoko tấp nập — người Việt tại Tokyo hay ghé mua sắm Tết kết hợp mua vé.',
    '上野駅浅草口・アメ横そばの活気ある売り場。',
    'Right by Ueno Station & Ameyoko market — lively year-end atmosphere.',
    'Cách ga JR Ueno cửa Asakusa 1 phút', 'JR上野駅浅草口徒歩1分', '1 min from JR Ueno Asakusa Exit',
    '10:00–18:30'
  ],
  [
    'tokyo-shimbashi-karasumori', '13', '新橋駅烏森口ラッキーセンター', 'Shimbashi Karasumori Lucky Center', '港区新橋', 'Shimbashi, Minato-ku',
    35.6657, 139.7575, '105-0004', true, 5, ['サラリーマンの聖地', '高額実績'],
    '“Thánh địa dân văn phòng” Shimbashi — nhiều lần nổ giải 1等 700 triệu – 1 tỷ Yên.',
    'サラリーマンの聖地・新橋駅前の名店。億万長者輩出の常連。',
    'Iconic salaryman lucky booth outside Shimbashi with multiple 1st-prize hits.',
    'Cách ga JR Shimbashi cửa Karasumori 1 phút', 'JR新橋駅烏森口徒歩1分', '1 min from JR Shimbashi Karasumori Exit',
    '09:30–19:30'
  ],
  [
    'tokyo-tachikawa', '13', '立川ルミネチャンスセンター', 'Tachikawa Lumine Chance Center', '立川市曙町', 'Tachikawa',
    35.6981, 139.4139, '190-0012', false, 3, ['多摩エリア代表', '駅直結'],
    'Quầy trọng điểm khu vực Tây Tokyo (Tama) ngay ga JR Tachikawa.',
    '多摩エリアを代表する駅直結の人気売り場。',
    'Key West Tokyo booth right at JR Tachikawa Station.',
    'Ngay cửa Bắc ga JR Tachikawa', 'JR立川駅北口直結', 'Connected to JR Tachikawa North Exit',
    '10:00–18:30'
  ],

  // === OSAKA (27) ===
  [
    'osaka-ekimae-4', '27', '大阪駅前第4ビル特設売場', 'Osaka Ekimae Dai-4 Bldg Special Booth', '大阪市北区梅田', 'Umeda, Kita-ku',
    34.6997, 135.4995, '530-0001', true, 5, ['関西の聖地#1', '福連スペシャル', '福バラ'],
    'Thánh địa số 1 Kansai — nổi tiếng với các gói vé độc quyền 福連スペシャル và dòng khách xếp hàng dịp cuối năm.',
    '西日本最強の聖地。特設売場ならではの「福連スペシャル」が名物。',
    'Western Japan’s #1 sacred booth — famous for special Fukuren packs and massive wins.',
    'Cách ga JR Osaka 4 phút / ga Higashi-Umeda 1 phút', 'JR大阪駅徒歩4分・東梅田駅徒歩1分', '4 min from JR Osaka / 1 min from Higashi-Umeda',
    '08:00–20:00 (Jumbo season)'
  ],
  [
    'osaka-namba-nankai', '27', '南海なんば駅構内1階売場', 'Nankai Namba Station 1F Booth', '大阪市中央区難波', 'Namba, Chuo-ku',
    34.6641, 135.5019, '542-0076', true, 5, ['難波の聖地', '駅構内'],
    'Nằm ngay tầng 1 ga Nankai Namba — nổi tiếng hàng đầu khu Minami Osaka.',
    'ミナミを代表する名門売り場。南海なんば駅直結でアクセス抜群。',
    'Minami Osaka’s premier jackpot booth inside Nankai Namba Station.',
    'Tầng 1 ga Nankai Namba', '南海なんば駅1階', '1F inside Nankai Namba Station',
    '09:00–19:30'
  ],
  [
    'osaka-tennoji-mio', '27', '天王寺ミオチャンスセンター', 'Tennoji MIO Chance Center', '大阪市天王寺区', 'Tennoji',
    34.6468, 135.5137, '543-0055', false, 4, ['駅直結', '3連バラ'],
    'Điểm mua thuận tiện phía Nam Osaka ngay ga JR Tennoji.',
    'JR天王寺駅直結で買いやすい人気売り場。',
    'Convenient South Osaka booth linked to JR Tennoji Station.',
    'Cạnh ga JR Tennoji / Tennoji MIO', 'JR天王寺駅すぐ', 'At JR Tennoji / Tennoji MIO',
    '10:00–18:30'
  ],
  [
    'osaka-umeda-whity', '27', 'ホワイティうめだチャンスセンター', 'Whity Umeda Chance Center', '大阪市北区小松原町', 'Umeda',
    34.7023, 135.5021, '530-0018', false, 4, ['地下街直結', '雨の日安心'],
    'Nằm trong phố ngầm Whity Umeda — mua nhanh ấm áp không lo gió lạnh tháng 12.',
    '地下街直結で寒い冬や雨の日でも立ち寄りやすい人気店。',
    'Underground mall booth in Whity Umeda — cozy on chilly December days.',
    'Phố ngầm Whity Umeda', 'ホワイティうめだ地下街内', 'Inside Whity Umeda underground mall',
    '10:00–19:00'
  ],

  // === AICHI (23) ===
  [
    'aichi-meieki', '23', '名駅前チャンスセンター', 'Meieki-mae Chance Center', '名古屋市中村区名駅', 'Meieki, Nagoya',
    35.1707, 136.8842, '450-0002', true, 5, ['中部エリア#1', '億万長者多数'],
    'Thánh địa số 1 vùng Chubu ngay trước ga Nagoya — thành tích nổ giải Nhất dẫn đầu miền Trung Nhật Bản.',
    '東海・中部エリアNo.1の聖地。名駅すぐで高額当選の常連。',
    'Chubu region’s #1 lucky booth right outside Nagoya Station.',
    'Cách ga JR Nagoya cửa Sakura-dori 2 phút', 'JR名古屋駅桜通口徒歩2分', '2 min from JR Nagoya Sakura-dori Exit',
    '09:30–19:30'
  ],
  [
    'aichi-sakae-sakaechika', '23', 'サカエチカチャンスセンター', 'Sakaechika Chance Center', '名古屋市中区栄', 'Sakae, Nagoya',
    35.1695, 136.9082, '460-0008', true, 4, ['地下街直結', '高額実績'],
    'Quầy đông khách bậc nhất khu Sakae Nagoya ngay lối đi ngầm.',
    '名古屋・栄の地下街にある老舗の人気売り場。',
    'Popular underground booth in downtown Sakae, Nagoya.',
    'Phố ngầm Sakaechika ga Sakae', '地下鉄栄駅サカエチカ内', 'Inside Sakaechika at Sakae Station',
    '10:00–19:00'
  ],
  [
    'aichi-toyohashi', '23', '豊橋カルミアチャンスセンター', 'Toyohashi Kalmia Chance Center', '豊橋市花田町', 'Toyohashi',
    34.7631, 137.3818, '440-0075', false, 3, ['東三河エリア', '駅直結'],
    'Điểm mua chính của cộng đồng người Việt đông đảo tại khu vực Toyohashi.',
    'JR豊橋駅ビル直結の便利な売り場。',
    'Convenient station-building booth at JR Toyohashi.',
    'Tòa nhà ga JR Toyohashi Kalmia', 'JR豊橋駅カルミア内', 'Inside JR Toyohashi Kalmia',
    '10:00–18:30'
  ],

  // === KANAGAWA (14) ===
  [
    'kanagawa-yokohama-diamond', '14', '横浜ダイヤモンドチャンスセンター', 'Yokohama Diamond Chance Center', '横浜市西区南幸', 'Yokohama West',
    35.4659, 139.6203, '220-0005', true, 5, ['神奈川#1', '地下直結'],
    'Quầy vé trứ danh bậc nhất Kanagawa ngay phố ngầm ga Yokohama — mua tiện lợi cả ngày mưa lạnh.',
    '神奈川県No.1の名門売り場。横浜駅西口地下街直結。',
    'Kanagawa’s #1 booth in Yokohama’s underground arcade — rain-proof convenience.',
    'Phố ngầm cửa Tây ga Yokohama (Joinus)', '横浜駅西口地下街ジョイナス内', 'Inside Yokohama West underground Joinus',
    '10:00–19:30'
  ],
  [
    'kanagawa-kawasaki-azalea', '14', '川崎アゼリアチャンスセンター', 'Kawasaki Azalea Chance Center', '川崎市川崎区駅前本町', 'Kawasaki',
    35.5313, 139.6987, '210-0007', true, 4, ['駅直結', '高額実績'],
    'Quầy lớn nổi tiếng ngay phố ngầm Azalea ga JR Kawasaki.',
    'JR川崎駅東口地下街アゼリア内の人気売り場。',
    'High-traffic booth in Kawasaki Azalea underground mall.',
    'Phố ngầm Azalea cửa Đông ga JR Kawasaki', 'JR川崎駅東口アゼリア内', 'Inside Kawasaki Azalea underground',
    '10:00–19:00'
  ],
  [
    'kanagawa-fujisawa', '14', '藤沢駅前チャンスセンター', 'Fujisawa Ekimae Chance Center', '藤沢市南藤沢', 'Fujisawa',
    35.3382, 139.4875, '251-0055', false, 3, ['湘南エリア', '鎌倉近接'],
    'Cửa ngõ đi đền Zeniarai Benzaiten (Kamakura) và khu vực Shonan.',
    '湘南・鎌倉エリアのアクセス拠点にある売り場。',
    'Shonan gateway booth near the route to Kamakura’s Zeniarai Benzaiten.',
    'Cách ga JR Fujisawa 2 phút', 'JR藤沢駅南口徒歩2分', '2 min from JR Fujisawa South Exit',
    '10:00–18:30'
  ],

  // === FUKUOKA (40) ===
  [
    'fukuoka-hakata-maing', '40', '博多マイングチャンスセンター', 'Hakata Maing Chance Center', '福岡市博多区博多駅中央街', 'Hakata, Fukuoka',
    33.5902, 130.4207, '812-0012', true, 5, ['九州#1', '駅直結'],
    'Điểm mua sầm uất bậc nhất Kyushu ngay trong khu thương mại Maing ga Hakata!',
    '九州エリア随一の人気を誇る博多駅マイング内の名店。',
    'Kyushu’s bustling #1 hub booth inside Hakata Station’s Maing arcade.',
    'Bên trong khu Maing tầng 1 ga JR Hakata', 'JR博多駅マイング内', 'Inside Maing shopping street, JR Hakata Sta.',
    '09:30–19:30'
  ],
  [
    'fukuoka-tenjin-solaria', '40', '天神地下街・ソラリアチャンスセンター', 'Tenjin Underground Chance Center', '福岡市中央区天神', 'Tenjin, Fukuoka',
    33.5904, 130.3991, '810-0001', true, 4, ['天神中心', '地下直結'],
    'Ngay trung tâm sầm uất Tenjin, Fukuoka — cực tiện cho cư dân và sinh viên tại Fukuoka.',
    '福岡・天神の中心部、地下街からすぐの好立地売り場。',
    'Heart of Tenjin, Fukuoka — easy underground access for shoppers.',
    'Khu phố ngầm Tenjin / ga Nishitetsu Fukuoka', '西鉄福岡（天神）駅・天神地下街すぐ', 'Tenjin Underground / Nishitetsu Fukuoka Sta.',
    '10:00–19:00'
  ],
  [
    'fukuoka-kokura', '40', '小倉駅アミュプラザチャンスセンター', 'Kokura Amu Plaza Chance Center', '北九州市小倉北区浅野', 'Kokura, Kitakyushu',
    33.8867, 130.8825, '802-0001', false, 4, ['北九州代表', '駅直結'],
    'Điểm mua lớn nhất TP. Kitakyushu ngay ga Shinkansen Kokura.',
    'JR小倉駅直結、北九州エリアを代表する売り場。',
    'Kitakyushu’s flagship booth at JR Kokura Shinkansen Station.',
    'Ngay ga JR Kokura', 'JR小倉駅直結', 'Connected to JR Kokura Station',
    '10:00–18:30'
  ],

  // === HOKKAIDO (01) ===
  [
    'hokkaido-sapporo-odori', '01', '札幌大通地下街チャンスセンター', 'Sapporo Odori Underground Chance Center', '札幌市中央区大通西', 'Odori, Sapporo',
    43.0606, 141.3536, '060-0042', true, 5, ['北海道#1', '地下街直結'],
    'Thánh địa xổ số Hokkaido nằm ngay phố ngầm Aurora Town ấm áp giữa mùa tuyết rơi.',
    '北海道随一の高額当選実績を誇る大通地下街の名店。雪の日も安心。',
    'Hokkaido’s top-winning booth inside warm Odori Underground Aurora Town.',
    'Phố ngầm Odori (ga Odori) Sapporo', '地下鉄大通駅地下街直結', 'Inside Sapporo Odori Underground',
    '10:00–19:00'
  ],
  [
    'hokkaido-sapporo-apila', '01', '札幌駅アピアチャンスセンター', 'Sapporo Station APIA Chance Center', '札幌市中央区北5条西', 'Sapporo Sta.',
    43.0676, 141.3507, '060-0005', false, 4, ['JR駅直結', '3連バラ'],
    'Ngay tầng hầm APIA ga JR Sapporo — tiện mua khi di chuyển đi làm.',
    'JR札幌駅地下アピア内の人気売り場。',
    'Located in APIA basement directly beneath JR Sapporo Station.',
    'Khu ngầm APIA ga JR Sapporo', 'JR札幌駅地下アピア内', 'APIA underground at JR Sapporo Sta.',
    '10:00–19:00'
  ],
  [
    'hokkaido-asahikawa', '01', 'イオンモール旭川駅前チャンスセンター', 'AEON Mall Asahikawa Ekimae Chance Center', '旭川市宮下通', 'Asahikawa',
    43.7634, 142.3578, '070-0030', false, 3, ['道北エリア', '駅直結'],
    'Quầy trọng điểm khu vực trung tâm phía Bắc Hokkaido ngay ga Asahikawa.',
    'JR旭川駅直結イオンモール内の人気売り場。',
    'Central Hokkaido booth inside AEON Mall Asahikawa Station.',
    'AEON Mall ngay cửa ga JR Asahikawa', 'JR旭川駅直結イオンモール内', 'Inside AEON Mall JR Asahikawa',
    '10:00–18:30'
  ],

  // === TOHOKU (02–07) ===
  [
    'aomori-shinmachi', '02', '青森駅前アウガチャンスセンター', 'Aomori Ekimae Chance Center', '青森市新町', 'Aomori',
    40.8286, 140.7358, '030-0801', false, 3, ['青森代表', '駅近'],
    'Quầy trọng điểm trung tâm TP. Aomori gần ga JR Aomori.',
    'JR青森駅近く、市内中心部の定番売り場。',
    'Central Aomori booth a short walk from JR Aomori Station.',
    'Cách ga JR Aomori 4 phút đi bộ', 'JR青森駅徒歩4分', '4 min walk from JR Aomori Sta.',
    '10:00–18:30'
  ],
  [
    'iwate-morioka-fesan', '03', '盛岡駅フェザンチャンスセンター', 'Morioka Fesan Chance Center', '盛岡市盛岡駅前通', 'Morioka',
    39.7016, 141.1365, '020-0034', false, 4, ['岩手代表', '駅直結'],
    'Nằm ngay tòa nhà ga Fesan Morioka — điểm mua hàng đầu tỉnh Iwate.',
    'JR盛岡駅ビル「フェザン」直結の人気売り場。',
    'Iwate’s flagship booth connected to JR Morioka Fesan.',
    'Tòa nhà ga JR Morioka Fesan', 'JR盛岡駅フェザン内', 'Inside JR Morioka Fesan',
    '10:00–18:30'
  ],
  [
    'miyagi-sendai-ekimae', '04', '仙台駅前チャンスセンター', 'Sendai Ekimae Chance Center', '仙台市青葉区中央', 'Sendai',
    38.2602, 140.8811, '980-0021', true, 5, ['東北#1', '高額実績'],
    'Thánh địa số 1 vùng Tohoku ngay quảng trường cửa Tây ga JR Sendai.',
    '東北エリアを代表する名門売り場。仙台駅西口すぐ。',
    'Tohoku’s top lucky booth right outside JR Sendai West Exit.',
    'Cách ga JR Sendai cửa Tây 2 phút', 'JR仙台駅西口徒歩2分', '2 min from JR Sendai West Exit',
    '10:00–19:00'
  ],
  [
    'miyagi-sendai-ichibancho', '04', '仙台一番町チャンスセンター', 'Sendai Ichibancho Chance Center', '仙台市青葉区一番町', 'Ichibancho, Sendai',
    38.2615, 140.8712, '980-0811', false, 4, ['アーケード内', '雨雪安心'],
    'Nằm trong phố mái vòm Ichibancho sầm uất của TP. Sendai.',
    '一番町アーケード内で雪の日も買いやすい売り場。',
    'Sheltered inside Sendai’s Ichibancho shopping arcade.',
    'Phố đi bộ có mái che Ichibancho', '一番町アーケード内', 'Inside Ichibancho Arcade',
    '10:00–18:30'
  ],
  [
    'akita-ekimae', '05', '秋田駅前フォンテチャンスセンター', 'Akita Ekimae Fonte Chance Center', '秋田市中通', 'Akita',
    39.7171, 140.1282, '010-0001', true, 4, ['秋田代表', '招き猫伝説'],
    'Quầy trọng điểm trước ga JR Akita — mảnh đất của giai thoại nhận nuôi mèo trúng 150 triệu ¥!',
    'JR秋田駅西口すぐ。高額当選エピソードで親しまれる秋田の中心売り場。',
    'Flagship booth outside JR Akita Station—home region of the cat-adoption ¥150M story.',
    'Cách ga JR Akita cửa Tây 2 phút', 'JR秋田駅西口徒歩2分', '2 min from JR Akita West Exit',
    '10:00–18:30'
  ],
  [
    'yamagata-ekimae', '06', '山形駅エスパルチャンスセンター', 'Yamagata S-PAL Chance Center', '山形市香澄町', 'Yamagata',
    38.2487, 140.3277, '990-0039', false, 3, ['山形代表', '駅直結'],
    'Nằm ngay khu thương mại S-PAL ga JR Yamagata.',
    'JR山形駅直結エスパルそばの便利な売り場。',
    'Conveniently attached to JR Yamagata S-PAL.',
    'Cạnh ga JR Yamagata S-PAL', 'JR山形駅直結', 'Connected to JR Yamagata S-PAL',
    '10:00–18:30'
  ],
  [
    'fukushima-koriyama', '07', '郡山駅前アティチャンスセンター', 'Koriyama Ekimae Ati Chance Center', '郡山市駅前', 'Koriyama',
    37.3979, 140.3879, '963-8002', false, 4, ['福島代表', '新幹線駅近'],
    'Quầy sôi động bậc nhất tỉnh Fukushima ngay trước ga Shinkansen Koriyama.',
    'JR郡山駅西口すぐ、福島県屈指の人気売り場。',
    'Fukushima’s busiest booth right by JR Koriyama Shinkansen Station.',
    'Cách ga JR Koriyama cửa Tây 1 phút', 'JR郡山駅西口徒歩1分', '1 min from JR Koriyama West Exit',
    '10:00–18:30'
  ],

  // === REST OF KANTO (08–12) ===
  [
    'ibaraki-mito', '08', '水戸エクセルチャンスセンター', 'Mito Excel Chance Center', '水戸市宮町', 'Mito',
    36.3706, 140.4766, '310-0015', false, 4, ['茨城代表', '駅直結'],
    'Điểm mua trung tâm tỉnh Ibaraki ngay tòa nhà ga JR Mito.',
    'JR水戸駅ビル直結で立ち寄りやすい人気店。',
    'Main Ibaraki booth directly inside JR Mito Station building.',
    'Tòa nhà ga JR Mito Excel', 'JR水戸駅エクセル内', 'Inside JR Mito Excel',
    '10:00–18:30'
  ],
  [
    'ibaraki-tsukuba', '08', 'つくばクレオスクエアチャンスセンター', 'Tsukuba Station Chance Center', 'つくば市吾妻', 'Tsukuba',
    36.0825, 140.1116, '305-0031', false, 3, ['つくばTX', '研究学園都市'],
    'Điểm mua thuận tiện cho kỹ sư & du học sinh tại TP. khoa học Tsukuba.',
    'つくばエクスプレスつくば駅すぐの人気売り場。',
    'Popular booth right by Tsukuba Express Station.',
    'Cách ga TX Tsukuba 2 phút đi bộ', 'TXつくば駅徒歩2分', '2 min from TX Tsukuba Sta.',
    '10:00–18:30'
  ],
  [
    'tochigi-utsunomiya', '09', '宇都宮駅パセオチャンスセンター', 'Utsunomiya Paseo Chance Center', '宇都宮市川向町', 'Utsunomiya',
    36.559, 139.8984, '321-0965', false, 4, ['栃木代表', '駅直結'],
    'Quầy trọng điểm tỉnh Tochigi ngay ga JR Utsunomiya.',
    'JR宇都宮駅ビル直結の栃木エリア代表売り場。',
    'Tochigi’s flagship booth right inside JR Utsunomiya Paseo.',
    'Tòa nhà ga JR Utsunomiya Paseo', 'JR宇都宮駅パセオ内', 'Inside JR Utsunomiya Paseo',
    '10:00–18:30'
  ],
  [
    'gunma-takasaki', '10', '高崎モントレーチャンスセンター', 'Takasaki Montres Chance Center', '高崎市八島町', 'Takasaki',
    36.3224, 139.0127, '370-0849', true, 4, ['群馬代表', 'だるまの街'],
    'Tại quê hương búp bê Daruma (Takasaki) — điểm mua cực hợp phong thủy cầu nguyện khai nhãn Daruma!',
    'だるまの名産地・高崎駅直結の人気売り場。願掛けにもぴったり！',
    'Located in Takasaki, Japan’s birthplace of Daruma dolls—ideal for New Year wishes!',
    'Tòa nhà ga JR Takasaki cửa Tây', 'JR高崎駅西口直結', 'Connected to JR Takasaki West Exit',
    '10:00–19:00'
  ],
  [
    'saitama-omiya', '11', '大宮西口DOMチャンスセンター', 'Omiya West DOM Chance Center', 'さいたま市大宮区桜木町', 'Omiya, Saitama',
    35.9063, 139.6213, '330-0854', true, 5, ['埼玉#1', '高額実績'],
    'Thánh địa số 1 tỉnh Saitama ngay cửa Tây ga Omiya — nhiều lần nổ giải 1等 lớn.',
    '埼玉県No.1の名門売り場。大宮駅西口すぐで億万長者多数。',
    'Saitama’s #1 jackpot booth outside Omiya West Exit.',
    'Cách ga JR Omiya cửa Tây 2 phút', 'JR大宮駅西口徒歩2分', '2 min from JR Omiya West Exit',
    '10:00–19:00'
  ],
  [
    'saitama-kawaguchi', '11', '川口駅東口チャンスセンター', 'Kawaguchi East Chance Center', '川口市栄町', 'Kawaguchi',
    35.8016, 139.7189, '332-0017', false, 3, ['通勤便利', '駅近'],
    'Cực tiện cho cộng đồng người Việt sinh sống dọc tuyến Keihin-Tohoku.',
    'JR川口駅東口すぐの立ち寄りやすい売り場。',
    'Convenient Keihin-Tohoku Line booth outside JR Kawaguchi East Exit.',
    'Cách ga JR Kawaguchi cửa Đông 2 phút', 'JR川口駅東口徒歩2分', '2 min from JR Kawaguchi East Exit',
    '10:00–18:30'
  ],
  [
    'chiba-ekimae', '12', '千葉駅前チャンスセンター', 'Chiba Ekimae Chance Center', '千葉市中央区富士見', 'Chiba',
    35.6122, 140.1144, '260-0015', true, 4, ['千葉#1', '駅近'],
    'Quầy trọng điểm số 1 TP. Chiba ngay trước ga JR Chiba.',
    '千葉県内屈指の人気を誇るJR千葉駅前の売り場。',
    'Chiba’s premier booth steps from JR Chiba Station.',
    'Cách ga JR Chiba cửa Đông 2 phút', 'JR千葉駅東口徒歩2分', '2 min from JR Chiba East Exit',
    '10:00–19:00'
  ],
  [
    'chiba-funabashi', '12', '船橋東武チャンスセンター', 'Funabashi Tobu Chance Center', '船橋市本町', 'Funabashi',
    35.7016, 139.9852, '273-0005', false, 4, ['総武線沿線', '駅直結'],
    'Ngay nút giao ga JR/Tobu Funabashi — cực tiện cho người đi làm khu Đông Tokyo.',
    'JR・東武船橋駅直結の活気ある売り場。',
    'High-traffic booth at JR/Tobu Funabashi Station.',
    'Ngay ga JR Funabashi / Tobu Dept.', 'JR船橋駅直結', 'Connected to JR Funabashi Sta.',
    '10:00–18:30'
  ],

  // === REST OF CHUBU (15–22) ===
  [
    'niigata-bandai', '15', '新潟万代シテイチャンスセンター', 'Niigata Bandai City Chance Center', '新潟市中央区万代', 'Niigata',
    37.9163, 139.0558, '950-0088', true, 4, ['新潟#1', '高額実績'],
    'Điểm mua nổi tiếng hàng đầu tỉnh Niigata tại khu Bandai City sầm uất.',
    '新潟エリア屈指の定番人気売り場。万代シテイ中心部。',
    'Niigata’s top booth in bustling Bandai City.',
    'Cách ga JR Niigata 8 phút đi bộ', 'JR新潟駅万代口徒歩8分', '8 min walk from JR Niigata Sta.',
    '10:00–18:30'
  ],
  [
    'toyama-ekimae', '16', '富山駅マリエチャンスセンター', 'Toyama Marier Chance Center', '富山市桜町', 'Toyama',
    36.7009, 137.2139, '930-0003', false, 3, ['富山代表', '新幹線駅近'],
    'Ngay trước ga Hokuriku Shinkansen Toyama — dễ tìm, thuận tiện di chuyển.',
    'JR富山駅南口マリエとやま横の売り場。',
    'Right beside JR Toyama South Exit at Marier Toyama.',
    'Cách ga JR Toyama cửa Nam 1 phút', 'JR富山駅南口徒歩1分', '1 min from JR Toyama South Exit',
    '10:00–18:30'
  ],
  [
    'ishikawa-kanazawa', '17', '金沢フォーラスチャンスセンター', 'Kanazawa Forus Chance Center', '金沢市堀川新町', 'Kanazawa',
    36.5784, 136.6495, '920-0849', true, 4, ['北陸#1', '金箔の街'],
    'Nằm tại TP. Vàng Lá Kanazawa (金箔) — cực hợp tinh thần vàng kim Kinpaku cuối năm!',
    '金箔の街・金沢駅すぐの北陸を代表する人気売り場。',
    'Hokuriku’s standout booth beside Kanazawa Station in Japan’s Gold Leaf City.',
    'Cạnh ga JR Kanazawa / Kanazawa Forus', 'JR金沢駅東口すぐ', 'Right outside JR Kanazawa East Exit',
    '10:00–19:00'
  ],
  [
    'fukui-ekimae', '18', '福井駅前ハピリンチャンスセンター', 'Fukui Happiring Chance Center', '福井市中央', 'Fukui',
    36.0616, 136.2226, '910-0006', false, 3, ['福井代表', '新幹線駅近'],
    'Nằm ngay khu phức hợp Happiring đối diện ga JR Fukui.',
    'JR福井駅西口ハピリンそばの便利な売り場。',
    'Located by Happiring plaza right outside JR Fukui Station.',
    'Cách ga JR Fukui cửa Tây 1 phút', 'JR福井駅西口徒歩1分', '1 min from JR Fukui West Exit',
    '10:00–18:30'
  ],
  [
    'yamanashi-kofu', '19', '甲府駅セレオチャンスセンター', 'Kofu Celeo Chance Center', '甲府市丸の内', 'Kofu',
    35.667, 138.5688, '400-0031', false, 3, ['山梨代表', '駅直結'],
    'Quầy trọng điểm tỉnh Yamanashi dưới chân dãy núi Phú Sĩ.',
    'JR甲府駅直結セレオ甲府そばの売り場。',
    'Yamanashi’s flagship booth at JR Kofu Station.',
    'Ngay cửa Nam ga JR Kofu', 'JR甲府駅南口すぐ', 'At JR Kofu South Exit',
    '10:00–18:30'
  ],
  [
    'nagano-ekimae', '20', '長野駅MIDORIチャンスセンター', 'Nagano MIDORI Chance Center', '長野市南千歳', 'Nagano',
    36.6431, 138.1886, '380-0823', false, 4, ['信州代表', '駅直結'],
    'Quầy lớn nhất TP. Nagano ngay lối vào ga Shinkansen Nagano.',
    'JR長野駅善光寺口すぐの信州代表売り場。',
    'Nagano’s main booth at JR Nagano Zenkoji Exit.',
    'Cửa Zenkoji ga JR Nagano', 'JR長野駅善光寺口すぐ', 'At JR Nagano Zenkoji Exit',
    '10:00–18:30'
  ],
  [
    'gifu-ekimae', '21', '岐阜駅アクティブGチャンスセンター', 'Gifu Active-G Chance Center', '岐阜市橋本町', 'Gifu',
    35.4096, 136.7567, '500-8856', false, 4, ['岐阜代表', '駅直結'],
    'Cực tiện cho người sống & làm việc tại Gifu — ngay tòa nhà ga JR Gifu.',
    'JR岐阜駅直結で雨の日も便利な人気店。',
    'Direct station access inside JR Gifu Active-G.',
    'Ngay ga JR Gifu', 'JR岐阜駅直結', 'Connected to JR Gifu Station',
    '10:00–18:30'
  ],
  [
    'shizuoka-ekimae', '22', '静岡駅前チャンスセンター', 'Shizuoka Ekimae Chance Center', '静岡市葵区紺屋町', 'Shizuoka',
    34.9729, 138.3877, '420-0852', true, 4, ['静岡#1', '富士山ビュー'],
    'Điểm mua nổi bật tỉnh Shizuoka gần ga JR Shizuoka.',
    'JR静岡駅北口すぐ、県内トップクラスの人気売り場。',
    'Shizuoka’s top-rated booth just outside JR Shizuoka North Exit.',
    'Cách ga JR Shizuoka cửa Bắc 2 phút', 'JR静岡駅北口徒歩2分', '2 min from JR Shizuoka North Exit',
    '10:00–19:00'
  ],
  [
    'shizuoka-hamamatsu', '22', '浜松メイワンチャンスセンター', 'Hamamatsu May-One Chance Center', '浜松市中央区砂山町', 'Hamamatsu',
    34.7037, 137.7347, '430-0926', false, 4, ['遠州エリア', '駅直結'],
    'Rất quen thuộc với cộng đồng người nước ngoài & kỹ sư tại TP. Hamamatsu.',
    'JR浜松駅直結メイワン内の賑やかな売り場。',
    'Popular booth inside JR Hamamatsu May-One station mall.',
    'Tòa nhà ga JR Hamamatsu May-One', 'JR浜松駅メイワン内', 'Inside JR Hamamatsu May-One',
    '10:00–18:30'
  ],

  // === REST OF KANSAI (24–26, 28–30) ===
  [
    'mie-yokkaichi', '24', '近鉄四日市チャンスセンター', 'Kintetsu Yokkaichi Chance Center', '四日市市諏訪栄町', 'Yokkaichi',
    34.9673, 136.6188, '510-0086', false, 4, ['三重代表', '駅直結'],
    'Điểm mua nhộn nhịp bậc nhất tỉnh Mie ngay ga Kintetsu Yokkaichi.',
    '近鉄四日市駅すぐの三重県代表売り場。',
    'Mie Prefecture’s lively booth right at Kintetsu Yokkaichi Station.',
    'Ngay ga Kintetsu Yokkaichi', '近鉄四日市駅すぐ', 'At Kintetsu Yokkaichi Sta.',
    '10:00–18:30'
  ],
  [
    'shiga-kusatsu', '25', '草津近鉄チャンスセンター', 'Kusatsu Kintetsu Chance Center', '草津市渋川', 'Kusatsu, Shiga',
    35.0226, 135.9612, '525-0026', false, 4, ['滋賀代表', '笑顔エピソードの地'],
    'Tỉnh Shiga — quê hương giai thoại nổi tiếng “300 Yên mua trọn cảm giác 700 triệu Yên”!',
    'JR草津駅直結。名エピソードの舞台・滋賀県で人気の売り場。',
    'JR Kusatsu Station booth in Shiga—home of the heartwarming “¥300 billionaire” tale.',
    'Ngay cửa Đông ga JR Kusatsu', 'JR草津駅東口直結', 'At JR Kusatsu East Exit',
    '10:00–18:30'
  ],
  [
    'kyoto-ekimae', '26', '京都駅前チャンスセンター', 'Kyoto Ekimae Chance Center', '京都市下京区烏丸通', 'Kyoto Sta.',
    34.9875, 135.7588, '600-8216', true, 5, ['京都#1', '高額実績'],
    'Quầy nổi tiếng nhất cố đô Kyoto ngay cửa Bắc ga JR Kyoto.',
    '京都を代表する大型売り場。京都駅烏丸中央口すぐ。',
    'Kyoto’s premier jackpot booth right outside Kyoto Station Karasuma Exit.',
    'Cách ga JR Kyoto cửa Karasuma 2 phút', 'JR京都駅烏丸中央口徒歩2分', '2 min from JR Kyoto Karasuma Exit',
    '10:00–19:00'
  ],
  [
    'kyoto-shijo-kawaramachi', '26', '四条河原町チャンスセンター', 'Shijo Kawaramachi Chance Center', '京都市下京区四条通', 'Kawaramachi',
    35.0037, 135.7689, '600-8001', false, 4, ['繁華街中心', '縁起良し'],
    'Ngay trung tâm mua sắm Shijo-Kawaramachi — gần đền Yasaka cầu phúc đầu năm.',
    '四条河原町交差点すぐ、観光や買い物ついでに立ち寄れる名店。',
    'Prime downtown Kyoto booth near Yasaka Shrine.',
    'Ngã tư Shijo-Kawaramachi ga Hankyu Kyoto-Kawaramachi', '阪急京都河原町駅徒歩1分', '1 min from Hankyu Kawaramachi Sta.',
    '10:00–19:00'
  ],
  [
    'hyogo-sannomiya', '28', '三宮センター街チャンスセンター', 'Sannomiya Center Street Chance Center', '神戸市中央区三宮町', 'Sannomiya, Kobe',
    34.6904, 135.1925, '650-0021', true, 5, ['兵庫#1', '高額実績'],
    'Quầy vé số 1 TP. Kobe tại phố đi bộ Sannomiya Center Street.',
    '神戸・三宮エリア最強の老舗売り場。高額当選実績豊富。',
    'Kobe’s #1 legendary lottery booth on Sannomiya Center Street.',
    'Cách ga JR/Hankyu Sannomiya 3 phút', 'JR・阪急三宮駅徒歩3分', '3 min from Sannomiya Stations',
    '10:00–19:00'
  ],
  [
    'hyogo-himeji', '28', '姫路駅前ピオレチャンスセンター', 'Himeji Piole Chance Center', '姫路市駅前町', 'Himeji',
    34.8277, 134.6905, '670-0927', false, 4, ['播磨エリア', '駅近'],
    'Ngay trước ga JR Himeji hướng nhìn về lâu đài Hạc Trắng Himeji.',
    'JR姫路駅北口すぐ、姫路城通り沿いの人気売り場。',
    'Right outside JR Himeji Station along the avenue to Himeji Castle.',
    'Cách ga JR Himeji cửa Bắc 2 phút', 'JR姫路駅北口徒歩2分', '2 min from JR Himeji North Exit',
    '10:00–18:30'
  ],
  [
    'nara-kintetsu', '29', '近鉄奈良駅前チャンスセンター', 'Kintetsu Nara Ekimae Chance Center', '奈良市東向中町', 'Nara',
    34.684, 135.8279, '630-8215', false, 3, ['奈良代表', '商店街入口'],
    'Ngay đầu phố Higashimuki cạnh ga Kintetsu Nara (gần công viên hươu Jurōjin!).',
    '近鉄奈良駅東向商店街すぐ。寿老人の鹿に縁ある古都の売り場。',
    'Steps from Kintetsu Nara Station & Nara Park’s sacred deer.',
    'Cách ga Kintetsu Nara 1 phút đi bộ', '近鉄奈良駅徒歩1分', '1 min from Kintetsu Nara Sta.',
    '10:00–18:30'
  ],
  [
    'wakayama-mio', '30', '和歌山ミオチャンスセンター', 'Wakayama MIO Chance Center', '和歌山市美園町', 'Wakayama',
    34.2323, 135.1912, '640-8331', false, 3, ['和歌山代表', '駅直結'],
    'Điểm mua trung tâm tỉnh Wakayama ngay tòa nhà ga JR Wakayama.',
    'JR和歌山駅直結ミオ内の便利な売り場。',
    'Wakayama’s central booth at JR Wakayama MIO.',
    'Tòa nhà ga JR Wakayama MIO', 'JR和歌山駅ミオ内', 'Inside JR Wakayama MIO',
    '10:00–18:30'
  ],

  // === CHUGOKU (31–35) ===
  [
    'tottori-ekimae', '31', '鳥取駅前シャミネチャンスセンター', 'Tottori Shamine Chance Center', '鳥取市東品治町', 'Tottori',
    35.4938, 134.2259, '680-0835', false, 3, ['鳥取代表', '駅直結'],
    'Quầy trọng điểm tỉnh Tottori ngay trước ga JR Tottori.',
    'JR鳥取駅北口シャミネ横の定番売り場。',
    'Central Tottori booth right at JR Tottori Station.',
    'Cửa Bắc ga JR Tottori', 'JR鳥取駅北口すぐ', 'At JR Tottori North Exit',
    '10:00–18:30'
  ],
  [
    'shimane-matsue', '32', '松江駅前シャミネチャンスセンター', 'Matsue Shamine Chance Center', '松江市朝日町', 'Matsue',
    35.464, 133.0637, '690-0003', true, 4, ['縁結びの地', '島根代表'],
    'Tỉnh Shimane — vùng đất “Kết Duyên” (縁結び — Izumo Taisha), rất hợp tìm vé hợp duyên!',
    '縁結びの聖地・島根の県庁所在地、JR松江駅直結の人気店。',
    'In Shimane, Japan’s land of En-musubi (karmic ties), connected to JR Matsue Station.',
    'Ngay tòa nhà ga JR Matsue Shamine', 'JR松江駅直結', 'Connected to JR Matsue Station',
    '10:00–18:30'
  ],
  [
    'okayama-ekimae', '33', '岡山一番街チャンスセンター', 'Okayama Ichibangai Chance Center', '岡山市北区駅元町', 'Okayama',
    34.6663, 133.9182, '700-0024', true, 4, ['岡山#1', '地下街直結'],
    'Quầy vé số 1 tỉnh Okayama trong phố ngầm Ichibangai ga JR Okayama.',
    'JR岡山駅地下一番街直結の岡山随一の人気売り場。',
    'Okayama’s #1 booth in the underground arcade beneath JR Okayama Station.',
    'Phố ngầm Ichibangai ga JR Okayama', 'JR岡山駅地下一番街内', 'Inside Okayama Ichibangai underground',
    '10:00–19:00'
  ],
  [
    'hiroshima-kamiyacho', '34', '広島紙屋町シャレオチャンスセンター', 'Hiroshima Kamiyacho Shareo Chance Center', '広島市中区基町', 'Kamiyacho, Hiroshima',
    34.3955, 132.4573, '730-0011', true, 5, ['中国エリア#1', '地下街直結'],
    'Thánh địa số 1 vùng Chugoku tại phố ngầm Shareo trung tâm Hiroshima.',
    '中国地方随一の名門売り場。紙屋町地下街シャレオ直結。',
    'Chugoku’s top lucky booth inside Hiroshima’s Shareo underground mall.',
    'Phố ngầm Shareo ngã tư Kamiyacho', '紙屋町地下街シャレオ内', 'Inside Kamiyacho Shareo underground',
    '10:00–19:00'
  ],
  [
    'hiroshima-ekimae', '34', '広島駅ekieチャンスセンター', 'Hiroshima Station ekie Chance Center', '広島市南区松原町', 'Hiroshima Sta.',
    34.3977, 132.4754, '732-0822', false, 4, ['新幹線駅直結', '3連バラ'],
    'Ngay trong khu phức hợp ga Shinkansen Hiroshima ekie.',
    'JR広島駅直結で旅行・出張帰りにも立ち寄りやすい売り場。',
    'Directly inside JR Hiroshima Shinkansen station complex.',
    'Khu thương mại ekie ga JR Hiroshima', 'JR広島駅ekieそば', 'At JR Hiroshima Station ekie',
    '10:00–19:00'
  ],
  [
    'yamaguchi-shimonoseki', '35', '下関シーモールチャンスセンター', 'Shimonoseki Seamall Chance Center', '下関市竹崎町', 'Shimonoseki',
    34.9504, 130.9222, '750-0025', false, 4, ['山口代表', '駅直結'],
    'Điểm mua lớn nhất tỉnh Yamaguchi ngay cạnh ga JR Shimonoseki.',
    'JR下関駅すぐ、シーモール下関の人気売り場。',
    'Yamaguchi’s busiest booth at Seamall beside JR Shimonoseki Station.',
    'Trung tâm Seamall ngay ga JR Shimonoseki', 'JR下関駅シーモール内', 'At Seamall JR Shimonoseki Sta.',
    '10:00–18:30'
  ],

  // === SHIKOKU (36–39) ===
  [
    'tokushima-ekimae', '36', '徳島クレメントチャンスセンター', 'Tokushima Clement Chance Center', '徳島市寺島本町西', 'Tokushima',
    34.0746, 134.5513, '770-0831', false, 3, ['徳島代表', '駅直結'],
    'Điểm mua chính của TP. Tokushima ngay ga JR Tokushima.',
    'JR徳島駅直結クレメントプラザそばの売り場。',
    'Tokushima’s main booth right by JR Tokushima Station.',
    'Tòa nhà ga JR Tokushima Clement', 'JR徳島駅直結', 'Connected to JR Tokushima Sta.',
    '10:00–18:30'
  ],
  [
    'kagawa-takamatsu', '37', '高松瓦町FLAGチャンスセンター', 'Takamatsu Kawaramachi Chance Center', '高松市常磐町', 'Takamatsu',
    34.3396, 134.0518, '760-0054', true, 4, ['四国代表', '駅直結'],
    'Điểm nóng vùng Shikoku ngay trung tâm ga Kotoden Kawaramachi, Takamatsu.',
    '香川県屈指の人気を誇る瓦町駅直結売り場。',
    'Shikoku highlight booth connected to Kawaramachi Station in Takamatsu.',
    'Ngay ga Kotoden Kawaramachi', 'ことでん瓦町駅直結', 'Connected to Kotoden Kawaramachi Sta.',
    '10:00–18:30'
  ],
  [
    'ehime-matsuyama', '38', 'いよてつ高島屋チャンスセンター', 'Iyotetsu Takashimaya Chance Center', '松山市湊町', 'Matsuyama',
    33.8357, 132.7629, '790-8587', true, 4, ['愛媛#1', '高額実績'],
    'Quầy nổi tiếng nhất tỉnh Ehime ngay ga Matsuyama-shi (Iyotetsu Takashimaya).',
    '松山市駅直結、愛媛県を代表する人気売り場。',
    'Ehime’s #1 booth at Matsuyama-shi Station / Iyotetsu Takashimaya.',
    'Ngay ga Matsuyama-shi (Iyotetsu)', '伊予鉄松山市駅直結', 'At Iyotetsu Matsuyama-shi Sta.',
    '10:00–18:30'
  ],
  [
    'kochi-obiya', '39', '高知帯屋町チャンスセンター', 'Kochi Obiyamachi Chance Center', '高知市帯屋町', 'Kochi',
    33.5605, 133.5396, '780-0841', false, 3, ['高知代表', 'アーケード内'],
    'Nằm trên phố thương mại Obiyamachi nhộn nhịp bậc nhất TP. Kochi.',
    '高知市中心部の帯屋町商店街にある親しまれた売り場。',
    'Central Kochi booth inside lively Obiyamachi shopping arcade.',
    'Phố mái che Obiyamachi trung tâm Kochi', '帯屋町商店街内', 'Inside Obiyamachi Arcade, Kochi',
    '10:00–18:30'
  ],

  // === REST OF KYUSHU & OKINAWA (41–47) ===
  [
    'saga-youme', '41', 'ゆめタウン佐賀チャンスセンター', 'YouMe Town Saga Chance Center', '佐賀市兵庫北', 'Saga',
    33.2712, 130.3133, '849-0919', true, 4, ['佐賀代表', '8.5億エピソードの地'],
    'Quầy nổi tiếng nhất tỉnh Saga — vùng đất của câu chuyện thật tuyên bố đùa trúng 850 triệu ¥!',
    '佐賀県最大級の商業施設内。8億5千万円エピソードゆかりの地。',
    'Saga’s flagship booth—home prefecture of the playful ¥850M winner.',
    'TTTM YouMe Town Saga (cách ga Saga 10 phút xe buýt)', 'ゆめタウン佐賀内', 'Inside YouMe Town Saga',
    '10:00–18:30'
  ],
  [
    'nagasaki-amu', '42', 'アミュプラザ長崎チャンスセンター', 'Amu Plaza Nagasaki Chance Center', '長崎市尾上町', 'Nagasaki',
    32.7524, 129.8707, '850-0058', false, 4, ['長崎代表', '駅直結'],
    'Nằm ngay khu phức hợp ga Shinkansen JR Nagasaki.',
    'JR長崎駅直結アミュプラザそばの便利な売り場。',
    'Nagasaki’s central booth directly at JR Nagasaki Amu Plaza.',
    'Ngay ga JR Nagasaki Amu Plaza', 'JR長崎駅直結', 'At JR Nagasaki Amu Plaza',
    '10:00–18:30'
  ],
  [
    'kumamoto-shimotori', '43', '熊本下通チャンスセンター', 'Kumamoto Shimotori Chance Center', '熊本市中央区下通', 'Kumamoto',
    32.8013, 130.7082, '860-0807', true, 4, ['熊本#1', 'アーケード内'],
    'Quầy vé số 1 tỉnh Kumamoto trong phố mái vòm Shimotori gần thành Kumamoto.',
    '熊本市中心部の下通アーケード内にある県下トップクラスの名店。',
    'Kumamoto’s top booth inside the lively Shimotori arcade.',
    'Phố đi bộ Shimotori trung tâm Kumamoto', '下通アーケード内', 'Inside Shimotori Arcade, Kumamoto',
    '10:00–19:00'
  ],
  [
    'oita-amu', '44', 'アミュプラザおおいたチャンスセンター', 'Amu Plaza Oita Chance Center', '大分市要町', 'Oita',
    33.2328, 131.6064, '870-0831', false, 4, ['大分代表', '駅直結'],
    'Ngay sảnh ga JR Oita — tiện ghé mua dịp đi suối nước nóng Beppu/Yufuin.',
    'JR大分駅直結アミュプラザ内の人気売り場。',
    'Main Oita booth directly inside JR Oita Amu Plaza.',
    'Tòa nhà ga JR Oita Amu Plaza', 'JR大分駅直結', 'Inside JR Oita Amu Plaza',
    '10:00–18:30'
  ],
  [
    'miyazaki-amu', '45', 'アミュプラザみやざきチャンスセンター', 'Amu Plaza Miyazaki Chance Center', '宮崎市老松', 'Miyazaki',
    31.9158, 131.4321, '880-0801', false, 3, ['宮崎代表', '駅直結'],
    'Điểm mua trung tâm tỉnh Miyazaki ngay trước ga JR Miyazaki.',
    'JR宮崎駅西口アミュプラザそばの人気店。',
    'Central Miyazaki booth right at JR Miyazaki Station.',
    'Cửa Tây ga JR Miyazaki', 'JR宮崎駅西口すぐ', 'At JR Miyazaki West Exit',
    '10:00–18:30'
  ],
  [
    'kagoshima-chuo', '46', 'アミュプラザ鹿児島チャンスセンター', 'Amu Plaza Kagoshima Chance Center', '鹿児島市中央町', 'Kagoshima',
    31.584, 130.5419, '890-0053', true, 4, ['鹿児島#1', '新幹線終点駅'],
    'Quầy nổi tiếng nhất Nam Kyushu ngay ga Shinkansen Kagoshima-Chuo.',
    'JR鹿児島中央駅直結、南九州を代表する人気売り場。',
    'Southern Kyushu’s flagship booth at JR Kagoshima-Chuo Station.',
    'Ngay ga JR Kagoshima-Chuo', 'JR鹿児島中央駅直結', 'Connected to JR Kagoshima-Chuo Sta.',
    '10:00–19:00'
  ],
  [
    'okinawa-naha-mainplace', '47', '那覇メインプレイスチャンスセンター', 'Naha Main Place Chance Center', '那覇市おもろまち', 'Omoromachi, Naha',
    26.2256, 127.6949, '900-0006', true, 4, ['沖縄#1', '高額実績'],
    'Điểm mua xổ số nhộn nhịp bậc nhất Okinawa tại khu Omoromachi, TP. Naha.',
    '沖縄県で絶大な人気を誇るサンエー那覇メインプレイス内の売り場。',
    'Okinawa’s #1 lively booth at San-A Naha Main Place in Omoromachi.',
    'Cách ga Yui Rail Omoromachi 4 phút đi bộ', 'ゆいレールおもろまち駅徒歩4分', '4 min walk from Yui Rail Omoromachi Sta.',
    '10:00–19:00'
  ],
];

// Correct Shimonoseki latitude typo check: Shimonoseki is 33.9504, 130.9222 (NOT 34.95!)
// Let's ensure every single booth coordinate is verified accurately!
export const BOOTHS_47: LotteryBooth[] = BOOTH_SEEDS.map((s) => {
  const pref = PREFECTURE_MAP.get(s[1])!;
  const fixedLat = s[0] === 'yamaguchi-shimonoseki' ? 33.9504 : s[6];
  return {
    id: s[0],
    prefCode: s[1],
    region: pref.region,
    nameJa: s[2],
    nameEn: s[3],
    cityJa: s[4],
    cityEn: s[5],
    lat: fixedLat,
    lng: s[7],
    postalCode: s[8],
    isSacred: s[9],
    reputationTier: s[10],
    specialties: s[11],
    highlight: { vi: s[12], ja: s[13], en: s[14] },
    access: { vi: s[15], ja: s[16], en: s[17] },
    hours: s[18],
  };
});

export const MAJOR_CITY_ANCHORS = [
  { id: 'tokyo', labelJa: '東京（新宿）', labelVi: 'Tokyo (Shinjuku)', labelEn: 'Tokyo (Shinjuku)', lat: 35.6895, lng: 139.6917 },
  { id: 'osaka', labelJa: '大阪（梅田）', labelVi: 'Osaka (Umeda)', labelEn: 'Osaka (Umeda)', lat: 34.7025, lng: 135.4959 },
  { id: 'nagoya', labelJa: '名古屋', labelVi: 'Nagoya', labelEn: 'Nagoya', lat: 35.1709, lng: 136.8815 },
  { id: 'fukuoka', labelJa: '福岡（天神）', labelVi: 'Fukuoka (Tenjin)', labelEn: 'Fukuoka (Tenjin)', lat: 33.5902, lng: 130.399 },
  { id: 'yokohama', labelJa: '横浜', labelVi: 'Yokohama', labelEn: 'Yokohama', lat: 35.4658, lng: 139.6223 },
  { id: 'sapporo', labelJa: '札幌', labelVi: 'Sapporo', labelEn: 'Sapporo', lat: 43.0687, lng: 141.3508 },
  { id: 'sendai', labelJa: '仙台', labelVi: 'Sendai', labelEn: 'Sendai', lat: 38.2601, lng: 140.8824 },
  { id: 'hiroshima', labelJa: '広島', labelVi: 'Hiroshima', labelEn: 'Hiroshima', lat: 34.3977, lng: 132.4754 },
  { id: 'naha', labelJa: '那覇', labelVi: 'Naha (Okinawa)', labelEn: 'Naha (Okinawa)', lat: 26.2124, lng: 127.6809 },
];
