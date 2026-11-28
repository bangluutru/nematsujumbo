export type Lang = 'vi' | 'ja' | 'en';

export interface TranslationDict {
  brand: {
    name: string;
    subtitle: string;
    seasonBadge: string;
    countdownPrefix: string;
    daysLeft: string;
  };
  nav: {
    numerology: string;
    map: string;
    history: string;
    lab: string;
    culture: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stat1Label: string;
    stat1Value: string;
    stat2Label: string;
    stat2Value: string;
    stat3Label: string;
    stat3Value: string;
  };
  disclaimer: {
    modalTitle: string;
    modalBody: string;
    bullet1: string;
    bullet2: string;
    bullet3: string;
    bullet4: string;
    acceptBtn: string;
    footerBar: string;
    readMoreBtn: string;
  };
  numerology: {
    sectionTitle: string;
    sectionSub: string;
    dobLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    budgetLabel: string;
    lotteryLabel: string;
    jumboOption: string;
    miniOption: string;
    shakeBtn: string;
    shakingBtn: string;
    resultBadge: string;
    lifePathLabel: string;
    masterBadge: string;
    personalYearLabel: string;
    universalYearNote: string;
    birthdayNumLabel: string;
    expressionLabel: string;
    ticketBoxTitle: string;
    ticketRealityNote: string;
    harmonyScoreLabel: string;
    digitSumLabel: string;
    parityLabel: string;
    mathTruthTitle: string;
    mathTruthBody: string;
    strategyTitle: string;
    strategyPack: string;
    strategyWindow: string;
    strategyLuckyDay: string;
    deityTitle: string;
    deityColor: string;
    deityDirection: string;
    deityRitual: string;
    bonusTitle: string;
    shareBtn: string;
    downloadingBtn: string;
    jumpToMapBtn: string;
    manekiNote: string;
  };
  map: {
    sectionTitle: string;
    sectionSub: string;
    locateBtn: string;
    locatingBtn: string;
    anchorLabel: string;
    prefFilterLabel: string;
    allPrefectures: string;
    sortKarmic: string;
    sortNearest: string;
    sortSacred: string;
    searchPlaceholder: string;
    compassTitle: string;
    eho2026Label: string;
    westLabel: string;
    deityDirLabel: string;
    karmicScore: string;
    distanceUnit: string;
    sacredBadge: string;
    googleMapsBtn: string;
    appleMapsBtn: string;
    nearbyFallbackBtn: string;
    officialMapBtn: string;
    osmNote: string;
    prefCountLabel: string;
    emptyState: string;
    breakdownDir: string;
    breakdownRep: string;
    breakdownNum: string;
    breakdownProx: string;
  };
  history: {
    sectionTitle: string;
    sectionSub: string;
    tabArchive: string;
    tabVault: string;
    tabStats: string;
    selectYear: string;
    lotteryType: string;
    prizeTierCol: string;
    amountCol: string;
    winningNumbersCol: string;
    ruleCol: string;
    upcomingNotice: string;
    chiSquareTitle: string;
    chiSquareDesc: string;
    chiSample: string;
    chiStat: string;
    chiVerdictUniform: string;
    chiVerdictSkew: string;
    sumDistributionNote: string;
    vaultTitle: string;
    vaultSub: string;
    vaultGroupLabel: string;
    vaultNumberLabel: string;
    vaultModeSingle: string;
    vaultModeRenban: string;
    vaultAddBtn: string;
    vaultCheckYearLabel: string;
    vaultEmpty: string;
    vaultHarmony: string;
    vaultTotalWon: string;
    vaultStatusWon: string;
    vaultStatusMiss: string;
    vaultStatusPending: string;
    vaultPrivacyNote: string;
    vaultDemoBtn: string;
    vaultClearBtn: string;
  };
  lab: {
    sectionTitle: string;
    sectionSub: string;
    simTitle: string;
    simTicketsLabel: string;
    simRunBtn: string;
    simRun50Btn: string;
    simSpent: string;
    simWon: string;
    simReturnRate: string;
    simHighest: string;
    simLegalNote: string;
    dreamTitle: string;
    dreamSub: string;
    dreamTaxFreeBadge: string;
    dreamAmount700: string;
    dreamAmount1000: string;
    dreamAmount30: string;
    prizeTableTitle: string;
  };
  culture: {
    sectionTitle: string;
    sectionSub: string;
    calendarTitle: string;
    calendarSub: string;
    icsBtn: string;
    legendSupreme: string;
    legendGreat: string;
    legendGood: string;
    legendCaution: string;
    pointSpeakTitle: string;
    pointSpeakSub: string;
    pointSpeakFullscreen: string;
    pointSpeakListen: string;
    storiesTitle: string;
    storiesSub: string;
    sourceLabel: string;
    taxGuideTitle: string;
    taxGuideItems: Array<{ title: string; body: string }>;
    glossaryTitle: string;
    glossaryItems: Array<{ term: string; reading: string; meaning: string }>;
  };
  common: {
    close: string;
    yen: string;
    tickets: string;
    windowPrefix: string;
    copy: string;
    copied: string;
    officialSite: string;
  };
}

export const DICT: Record<Lang, TranslationDict> = {
  vi: {
    brand: {
      name: 'Jumbo Enishi 2026',
      subtitle: 'ジャンボ縁 · La bàn Nenmatsu Jumbo',
      seasonBadge: 'Kỳ 第1134回 · 24/11 – 25/12/2026',
      countdownPrefix: 'Còn',
      daysLeft: 'ngày hết hạn mua vé 2026',
    },
    nav: {
      numerology: 'Thần Số & Quẻ',
      map: 'Bản Đồ 47 Tỉnh',
      history: 'Tra Cứu & Ví Vé',
      lab: 'Lab Xác Suất',
      culture: 'Lịch & Văn Hóa',
    },
    hero: {
      eyebrow: '年末ジャンボ宝くじ 2026 · GIẢI TRÍ · VĂN HÓA · TOÁN HỌC MINH BẠCH',
      title: 'Khám phá vận may cuối năm theo Thần số học & Bản đồ quầy vé hợp duyên toàn Nhật Bản',
      lead: 'Kết hợp Thần số học Pythagoras, kiểm định thống kê Chi-bình phương trên 10 năm kết quả thật, bản đồ quầy vé 47 tỉnh thành theo la bàn 恵方 2026 và kho chuyện thật vui vẻ tại Nhật.',
      ctaPrimary: 'Lắc quẻ Thần số học ngay',
      ctaSecondary: 'Tìm quầy vé hợp duyên',
      stat1Label: 'Giải Nhất + 前後賞 (2026)',
      stat1Value: '1 Tỷ ¥',
      stat2Label: 'Xác suất thật mỗi vé (1等)',
      stat2Value: '1 / 20.000.000',
      stat3Label: 'Ngày Vàng Top #1 mùa 2026',
      stat3Value: '16/12 (Thứ Tư)',
    },
    disclaimer: {
      modalTitle: 'Thông báo Giải trí & Miễn trừ Trách nhiệm',
      modalBody: 'Jumbo Enishi 2026 là ứng dụng giải trí và đồng hành văn hóa cuối năm tại Nhật Bản. Trước khi trải nghiệm, bạn vui lòng xác nhận:',
      bullet1: 'Minh bạch toán học: Mọi tờ vé Nenmatsu Jumbo 2026 đều có xác suất trúng Giải Nhất ngang nhau (1/20.000.000). Thần số học & chấm điểm Hợp duyên chỉ phục vụ mục đích giải trí.',
      bullet2: 'Không bán vé / Không mua hộ: Ứng dụng KHÔNG kinh doanh vé số, KHÔNG làm đại lý mua hộ (tuân thủ Luật 当せん金付証票法 Nhật Bản) và miễn trừ toàn bộ trách nhiệm tài chính.',
      bullet3: 'Riêng tư: Ngày sinh, họ tên và danh sách vé của bạn chỉ lưu trên trình duyệt (localStorage), không gửi lên máy chủ của chúng tôi. Lưu ý: trang dùng Cloudflare Web Analytics để đếm lượt truy cập ẩn danh (không cookie); bản đồ tải dữ liệu từ OpenFreeMap (máy chủ đó thấy địa chỉ IP và vùng bạn xem); nút chỉ đường mở Google/Apple Maps kèm tọa độ quầy vé và vị trí bạn nếu bạn đã bấm định vị.',
      bullet4: 'Chơi có trách nhiệm: Theo trang chính thức Takarakuji, người mua phải từ 20 tuổi trở lên. Xổ số không phải cách kiếm tiền; chỉ dùng số tiền bạn sẵn sàng mất. Nếu việc chơi gây khó khăn, hãy liên hệ trung tâm sức khỏe tâm thần địa phương (精神保健福祉センター) hoặc cơ sở tư vấn nghiện cờ bạc.',
      acceptBtn: 'Tôi đã hiểu — Bắt đầu khám phá',
      footerBar: 'Ứng dụng chỉ phục vụ giải trí & tìm hiểu văn hóa Nhật Bản · Không bán vé · Không đảm bảo trúng thưởng · Miễn trừ mọi trách nhiệm tài chính.',
      readMoreBtn: 'Chi tiết miễn trừ',
    },
    numerology: {
      sectionTitle: 'Động cơ Thần số học Pythagoras & Chiến lược mua thực chiến',
      sectionSub: 'Nhập ngày sinh để lắc quẻ Omikuji nhận vị Thần Tài bảo hộ trong Thất Phúc Thần, bộ số cân bằng thống kê và gợi ý cách mua thực tế tại quầy Nhật.',
      dobLabel: 'Ngày tháng năm sinh',
      nameLabel: 'Họ tên / Biệt danh (tùy chọn — tính thêm Số Biểu Đạt; chữ Nhật tính theo cách đơn giản, chỉ để vui)',
      namePlaceholder: 'Ví dụ: Nguyen Minh / 田中太郎',
      budgetLabel: 'Ngân sách giải trí dự kiến',
      lotteryLabel: 'Loại vé quan tâm',
      jumboOption: 'Nenmatsu Jumbo (1等 700M¥ · 1/20M)',
      miniOption: 'Jumbo Mini (1等 30M¥ · 1/1M — dễ trúng ×20)',
      shakeBtn: 'Lắc ống xăm Omikuji',
      shakingBtn: 'Đang gieo quẻ Thần Tài...',
      resultBadge: 'KẾT QUẢ QUẺ ĐỊNH MỆNH 2026',
      lifePathLabel: 'Số Chủ Đạo (Life Path)',
      masterBadge: 'Số Bậc Thầy',
      personalYearLabel: 'Năm Cá Nhân 2026',
      universalYearNote: 'Năm Thế Giới 2026 = 2+0+2+6 → 1',
      birthdayNumLabel: 'Số Ngày Sinh',
      expressionLabel: 'Số Biểu Đạt (Tên)',
      ticketBoxTitle: 'Bộ Số Định Mệnh Mô Phỏng (Cân bằng phân phối 100000–199999)',
      ticketRealityNote: 'Lưu ý thực tế tại Nhật: Vé Nenmatsu Jumbo in sẵn nên không tự chọn từng chữ số tại quầy. Hãy dùng bộ số này để so duyên với vé thật bạn mua ở mục “Ví Vé” hoặc áp dụng khi chơi Numbers 4 / Loto 6!',
      harmonyScoreLabel: 'Điểm Hài Hòa Thần Số',
      digitSumLabel: 'Tổng 6 chữ số (dải chuẩn 17–30)',
      parityLabel: 'Tỷ lệ Chẵn / Lẻ',
      mathTruthTitle: 'Sự thật xác suất toán học',
      mathTruthBody: 'Thuật toán tạo bộ số cân bằng quanh trung bình giải tích μ = 23.5 (chữ số đầu cố định là 1) để mang tính tham khảo khoa học, nhưng về mặt xác suất thuần túy, mỗi tờ vé hợp lệ trong 460 triệu vé năm 2026 đều có cơ hội trúng 1等 hệt nhau là 1/20.000.000.',
      strategyTitle: 'Chiến lược thực chiến bạn CHỌN ĐƯỢC tại quầy vé Nhật',
      strategyPack: 'Gói vé gợi ý',
      strategyWindow: 'Ô cửa (窓口) hợp mệnh',
      strategyLuckyDay: 'Ngày Vàng hợp mệnh nhất',
      deityTitle: 'Vị Thần Tài Bảo Hộ (七福神)',
      deityColor: 'Màu ví / phụ kiện hợp mệnh',
      deityDirection: 'Hướng cát lợi ưu tiên',
      deityRitual: 'Mẹo vui lưu giữ vé kiểu Nhật',
      bonusTitle: 'Cầu nối cho trò tự chọn số tại Nhật',
      shareBtn: 'Tải thẻ Omikuji 9:16 (PNG)',
      downloadingBtn: 'Đang vẽ thẻ PNG...',
      jumpToMapBtn: 'Tìm quầy theo hướng này',
      manekiNote: 'Mẹo văn hóa: Mèo Maneki-neko giơ tay PHẢI chiêu tài lộc (金運), giơ tay TRÁI chiêu khách & nhân duyên (人脈).',
    },
    map: {
      sectionTitle: 'Bản đồ Quầy vé 47 Tỉnh Thành & La bàn Hợp Duyên',
      sectionSub: 'Khám phá hệ thống Takarakuji Chance Center phủ trọn 47/47 tỉnh thành Nhật Bản. Bật định vị hoặc chọn thành phố gần bạn để tính góc phương vị so với 恵方 2026 (Nam-Đông-Nam 165°) và Hướng Tây tài lộc.',
      locateBtn: 'Định vị vị trí của tôi',
      locatingBtn: 'Đang lấy tọa độ GPS...',
      anchorLabel: 'Hoặc chọn nhanh thành phố xuất phát',
      prefFilterLabel: 'Lọc theo tỉnh thành (47/47)',
      allPrefectures: 'Toàn Nhật Bản (47 tỉnh)',
      sortKarmic: 'Hợp duyên nhất',
      sortNearest: 'Gần tôi nhất',
      sortSacred: 'Thánh địa nổ giải',
      searchPlaceholder: 'Tìm tên quầy, ga, thành phố (vd: Ginza, Umeda, Hakata)...',
      compassTitle: 'La bàn Cát Lợi 2026 từ vị trí của bạn',
      eho2026Label: '恵方 2026 (Nam-Đông-Nam · 165°)',
      westLabel: 'Hướng Tây Tài Lộc (西 · 270°)',
      deityDirLabel: 'Hướng Thần Bảo Hộ',
      karmicScore: 'Hợp duyên',
      distanceUnit: 'km',
      sacredBadge: 'Thánh địa',
      googleMapsBtn: 'Chỉ đường Google Maps',
      appleMapsBtn: 'Apple Maps',
      nearbyFallbackBtn: 'Tìm mọi quầy nhỏ quanh tôi (Google Maps)',
      officialMapBtn: 'Tra cứu Bản đồ Chính thức Takarakuji',
      osmNote: 'Mẹo: Tại Nhật, đi tàu điện qua Google Maps / Apple Maps chuẩn hơn đường bộ. Nếu bạn ở thị trấn nhỏ, bấm nút “Tìm mọi quầy nhỏ quanh tôi” để hiện 100% điểm bán lẻ gần nhất!',
      prefCountLabel: 'quầy hiển thị · phủ đủ 47/47 tỉnh thành',
      emptyState: 'Không có quầy nào khớp bộ lọc hiện tại — thử chọn “Toàn Nhật Bản” hoặc xóa từ khóa tìm kiếm.',
      breakdownDir: 'Phương vị',
      breakdownRep: 'Uy tín quầy',
      breakdownNum: 'Thần số địa danh',
      breakdownProx: 'Tiện di chuyển',
    },
    history: {
      sectionTitle: 'Tra cứu Kết quả 10 Năm (2016–2025) & Ví Dò Vé Tự Động',
      sectionSub: 'Dữ liệu chính thức từ Ngân hàng Mizuho qua 10 kỳ quay Nenmatsu Jumbo, biểu đồ kiểm định Chi-bình phương thật, và Ví lưu vé cá nhân để tự dò giải.',
      tabArchive: 'Bảng kết quả 2016–2026',
      tabVault: 'Ví Vé & Dò Giải Tự Động',
      tabStats: 'Kiểm định Thống kê χ²',
      selectYear: 'Chọn năm quay thưởng',
      lotteryType: 'Loại vé',
      prizeTierCol: 'Hạng giải',
      amountCol: 'Tiền thưởng',
      winningNumbersCol: 'Số trúng thưởng chính thức',
      ruleCol: 'Điều kiện trúng',
      upcomingNotice: 'Kỳ quay thứ 1134 (năm 2026) sẽ diễn ra vào trưa 31/12/2026. Hãy lưu vé của bạn vào “Ví Vé” ngay bây giờ để sẵn sàng dò kết quả trong 1 chạm!',
      chiSquareTitle: 'Kiểm định Chi-bình phương (χ²) trên dữ liệu 10 năm thật (2016–2025)',
      chiSquareDesc: 'Đếm tần suất thực tế các chữ số tự do 0–9 xuất hiện trong toàn bộ giải 1–7 của 10 kỳ quay Nenmatsu Jumbo (bỏ chữ số đầu cố định là 1).',
      chiSample: 'Tổng mẫu chữ số phân tích',
      chiStat: 'Giá trị χ² (df = 9, ngưỡng α=0.05 là 16.92)',
      chiVerdictUniform: 'Kết luận khoa học: Phân phối ĐỒNG ĐỀU (không có chữ số “ma thuật” nào vượt ngưỡng thống kê!).',
      chiVerdictSkew: 'Có độ dao động mẫu nhẹ, vẫn nằm trong biên ngẫu nhiên tự nhiên.',
      sumDistributionNote: 'Trung bình tổng 6 chữ số thực tế của Giải Nhất 10 năm qua',
      vaultTitle: 'Ví Vé Của Tôi (So duyên vé thật & Dò giải tự động)',
      vaultSub: 'Nhập mã 組 và 6 chữ số in trên tờ vé thật bạn vừa mua ở quầy — hỗ trợ thêm nhanh cả dãy 連番 10 tờ chỉ bằng 1 lần nhập!',
      vaultGroupLabel: 'Nhóm (組 · 1–200)',
      vaultNumberLabel: 'Số vé (6 số · 100000–199999)',
      vaultModeSingle: '1 tờ lẻ (バラ)',
      vaultModeRenban: 'Cả dãy 10 tờ (連番)',
      vaultAddBtn: 'Thêm vào Ví Vé',
      vaultCheckYearLabel: 'Dò thử với kỳ quay năm',
      vaultEmpty: 'Ví vé đang trống. Hãy nhập tờ vé thật của bạn hoặc bấm “Nạp bộ vé mẫu 2025” để thử tính năng tự động dò giải!',
      vaultHarmony: 'Hợp duyên DOB',
      vaultTotalWon: 'Tổng tiền trúng (kỳ đang chọn)',
      vaultStatusWon: 'TRÚNG GIẢI!',
      vaultStatusMiss: 'Chưa trúng kỳ này',
      vaultStatusPending: 'Chờ quay 31/12/2026',
      vaultPrivacyNote: 'Toàn bộ vé chỉ lưu cục bộ trong trình duyệt (localStorage), không tải lên máy chủ.',
      vaultDemoBtn: 'Nạp vé mẫu kỳ 2025 để thử dò',
      vaultClearBtn: 'Xóa sạch ví',
    },
    lab: {
      sectionTitle: 'Phòng Thí Nghiệm Xác Suất & Giả Lập “Nếu Trúng 700 Triệu ¥”',
      sectionSub: 'Trải nghiệm trực quan toán học xác suất theo đúng cơ cấu giải 2026 bằng mô phỏng Monte Carlo và quy đổi vui giấc mơ tỷ phú miễn thuế thu nhập tại Nhật.',
      simTitle: 'Quay thử Monte Carlo theo cơ cấu 2026 thật',
      simTicketsLabel: 'Chọn số lượng vé mua thử',
      simRunBtn: 'Quay thử 1 mùa ngay!',
      simRun50Btn: 'Mô phỏng 50 năm liên tiếp',
      simSpent: 'Chi phí mua vé',
      simWon: 'Tổng tiền trúng',
      simReturnRate: 'Tỷ lệ hoàn vốn',
      simHighest: 'Giải lớn nhất trúng được',
      simLegalNote: 'Theo Luật Xổ số Nhật Bản, tỷ lệ trả thưởng lý thuyết toàn quốc luôn nằm dưới 50% (khoảng 47–49.99%). Phần còn lại đóng góp cho ngân sách phúc lợi địa phương.',
      dreamTitle: 'Giả lập vui: Nếu trúng giải lớn tại Nhật thì mua được gì?',
      dreamSub: 'Điểm đặc biệt của Takarakuji Nhật Bản: Tiền trúng thưởng được MIỄN THUẾ THU NHẬP & THUẾ CƯ TRÚ 100%!',
      dreamTaxFreeBadge: '非課税 · Miễn thuế thu nhập',
      dreamAmount700: 'Giải Nhất Jumbo (700 triệu ¥)',
      dreamAmount1000: '1等 + 前後賞 (1 tỷ ¥)',
      dreamAmount30: 'Giải Nhất Mini (30 triệu ¥)',
      prizeTableTitle: 'Bảng so sánh cơ cấu giải thưởng chính thức 2026',
    },
    culture: {
      sectionTitle: 'Lịch Cát Nhật 2026, Thẻ Mua Vé & Kho Chuyện Thật Vui Vẻ',
      sectionSub: 'Đủ 32 ngày bán vé (24/11–25/12/2026) có cảnh báo bẫy 不成就日, thẻ chỉ màn hình mua vé cho người chưa rành tiếng Nhật, chuyện thật NTV và lưu ý tránh bẫy thuế tặng cho.',
      calendarTitle: 'Lịch Ngày Vàng & Cảnh Báo Ngày Xấu (24/11 – 25/12/2026)',
      calendarSub: 'Nhấn vào từng ngày để xem khung giờ đẹp. Đặc biệt chú ý 4 ngày 不成就日 (11/28, 12/06, 12/13, 12/21) thường bị nhầm với ngày đẹp!',
      icsBtn: 'Tải lịch nhắc .ICS (Ngày Vàng + 31/12 + 08/01)',
      legendSupreme: 'Top #1 Cực Đại',
      legendGreat: 'Đại Cát',
      legendGood: 'Ngày Tốt',
      legendCaution: 'Tránh (不成就日)',
      pointSpeakTitle: 'Thẻ Hội Thoại Point-and-Speak Tại Quầy Vé',
      pointSpeakSub: 'Chọn loại vé & số lượng rồi đưa thẳng màn hình cho nhân viên quầy xem — tự tin mua vé chuẩn như người bản xứ!',
      pointSpeakFullscreen: 'Phóng to đưa nhân viên xem',
      pointSpeakListen: 'Nghe phát âm tiếng Nhật',
      storiesTitle: 'Kho Chuyện Thật Vui Vẻ Nenmatsu Jumbo',
      storiesSub: 'Những giai thoại có thật được đài truyền hình & báo chí Nhật Bản ghi nhận — nhắc nhớ rằng niềm vui lớn nhất nằm ở tinh thần lạc quan dịp cuối năm.',
      sourceLabel: 'Nguồn tham khảo',
      taxGuideTitle: 'Cẩm nang Pháp lý & Tránh bẫy Thuế cho người Việt tại Nhật',
      taxGuideItems: [
        {
          title: '1. Miễn thuế thu nhập — NHƯNG cẩn thận Thuế Tặng Cho (贈与税)!',
          body: 'Tiền trúng Takarakuji được miễn 100% thuế thu nhập (所得税) và thuế cư trú (住民税). Tuy nhiên, nếu bạn mua chung cùng nhóm bạn/đồng nghiệp mà chỉ 1 người đi lãnh thưởng rồi chuyển khoản chia lại (>110 man/người/năm), sở thuế có thể đánh Thuế Tặng Cho lên tới 55%! Giải pháp: lập giấy ghi nhận đồng sở hữu (共同購入) và CÙNG NHAU đến Ngân hàng Mizuho nhận giấy chứng nhận đồng trúng thưởng.',
        },
        {
          title: '2. Đổi thưởng ở đâu & cần giấy tờ gì cho người nước ngoài?',
          body: 'Từ 08/01/2027: giải từ 50.000¥ trở xuống đổi được tại quầy Takarakuji hoặc chi nhánh Ngân hàng Mizuho (một số quầy chỉ nhận đến 10.000¥). Giải trên 50.000¥ đổi tại Mizuho (みずほ銀行); quầy có biển 10万円 nhận được đến 100.000¥. Giải trên 1.000.000¥ cần con dấu (印鑑) và mất khoảng 1 tuần; trên 2.000.000¥ cần thêm giấy tờ tùy thân (Thẻ lưu trú 在留カード, bằng lái…). Hạn đổi là 1 năm kể từ ngày bắt đầu chi trả (đến 07/01/2028). Luôn kiểm tra lại trên trang chính thức takarakuji-official.jp.',
        },
        {
          title: '3. Mua Online chính thức có được không?',
          body: 'Nếu bạn có thẻ tín dụng/tài khoản ngân hàng Nhật & địa chỉ tại Nhật, có thể đăng ký miễn phí tại 宝くじ公式サイト (takarakuji-official.jp) — hệ thống tự động dò giải và chuyển khoản tiền trúng thưởng không lo mất vé! Lưu ý: app này KHÔNG bán vé và KHÔNG thu phí mua hộ.',
        },
      ],
      glossaryTitle: 'Từ điển Thuật ngữ Văn hóa Nenmatsu Jumbo',
      glossaryItems: [
        { term: '連番', reading: 'Renban', meaning: '10 tờ cùng nhóm (組), số liên tiếp 0–9 — bắt buộc để săn 1等 + 前後賞 (1 tỷ ¥).' },
        { term: 'バラ', reading: 'Bara', meaning: '10 tờ khác nhóm, đủ đuôi 0–9 — vui hồi hộp khi dò từng tờ riêng lẻ.' },
        { term: '3連バラ', reading: 'San-renbara', meaning: '30 tờ (9.000¥) gồm 10 cụm 3 số liên tiếp — kết hợp ưu điểm của cả Bara và Renban.' },
        { term: '一粒万倍日', reading: 'Ichiryū Manbaibi', meaning: '“Một hạt thóc nảy vạn mầm” — ngày cát nhật gieo mầm tài lộc rất được chuộng tại Nhật.' },
        { term: '天赦日', reading: 'Tensha-nichi', meaning: '“Ngày Trời xá mọi điều” — cát nhật tối thượng nhất trong lịch Nhật (chỉ có 5–6 ngày/năm).' },
        { term: '不成就日', reading: 'Fujōju-bi', meaning: 'Ngày “việc khó thành” — dù trùng Đại An hay Ngày Dần, người Nhật vẫn hay tránh mua vé.' },
        { term: '恵方', reading: 'Eho', meaning: 'Phương vị của Thần Năm Mới (歳徳神) — năm 2026 là hướng Nam-Đông-Nam (165°).' },
        { term: '組違い賞', reading: 'Kumichigai-shō', meaning: 'Giải 100.000¥ khi trùng đủ 6 chữ số Giải Nhất nhưng khác mã Nhóm (組).' },
      ],
    },
    common: {
      close: 'Đóng',
      yen: '¥',
      tickets: 'tờ',
      windowPrefix: 'Ô cửa số',
      copy: 'Sao chép',
      copied: 'Đã sao chép',
      officialSite: 'Trang chủ Takarakuji',
    },
  },
  ja: {
    brand: {
      name: 'ジャンボ縁 2026',
      subtitle: 'Jumbo Enishi · 年末ジャンボ文化コンパニオン',
      seasonBadge: '第1134回 · 2026年11月24日〜12月25日',
      countdownPrefix: '発売終了まであと',
      daysLeft: '日',
    },
    nav: {
      numerology: '数秘・おみくじ',
      map: '全国47都道府県マップ',
      history: '過去結果・マイ宝くじ箱',
      lab: '確率ラボ',
      culture: '吉日・実話・ガイド',
    },
    hero: {
      eyebrow: '年末ジャンボ宝くじ 2026 · エンタメ・日本文化・確率リテラシー',
      title: '数秘術と恵方コンパスで楽しむ、全国47都道府県・年末ジャンボ案内アプリ',
      lead: 'ピタゴラス数秘術、過去10年間の当選番号カイ二乗検定、2026年の恵方（南南東165°）に基づく売り場「ご縁」マップ、マイ宝くじ自動照合、心温まる実話エピソードを日本語・ベトナム語・英語で。',
      ctaPrimary: 'おみくじを引いて占う',
      ctaSecondary: 'ご縁の売り場を探す',
      stat1Label: '1等・前後賞合わせて',
      stat1Value: '10億円',
      stat2Label: '1等（7億円）の真の確率',
      stat2Value: '1 / 20,000,000',
      stat3Label: '2026年 最強開運日',
      stat3Value: '12月16日（水）',
    },
    disclaimer: {
      modalTitle: 'エンタメ利用・免責事項のご確認',
      modalBody: '「ジャンボ縁 2026」は年末の運試しを楽しく演出する文化・娯楽アプリです。ご利用前に以下をご確認ください。',
      bullet1: '数学的透明性：2026年年末ジャンボの全4億6,000万枚において、1等の当選確率はすべて等しく2,000万分の1です。数秘やご縁スコアは娯楽目的です。',
      bullet2: '非販売・非代行：当アプリは宝くじの販売や購入代行を一切行いません（当せん金付証票法遵守）。購入・結果に伴う責任は負いかねます。',
      bullet3: 'プライバシー：生年月日・氏名・登録した宝くじ番号はお使いのブラウザ（localStorage）にのみ保存され、当方のサーバーへは送信されません。ただしアクセス数の集計にCloudflare Web Analytics（Cookieなし）を使用し、地図表示ではOpenFreeMapへ接続し（IPアドレスと表示範囲が先方に届きます）、経路案内ボタンはGoogle/Appleマップに売り場の座標（位置情報を許可した場合は現在地）を渡します。',
      bullet4: '無理のない購入を：宝くじ公式サイトの案内では、購入は20歳以上の方が対象です。宝くじは収入を得る手段ではありません。余裕資金の範囲でお楽しみください。ギャンブル等でお悩みの方は、お住まいの地域の精神保健福祉センター等にご相談ください。',
      acceptBtn: '同意してはじめる',
      footerBar: '本アプリは娯楽・文化情報提供を目的としています · 宝くじの販売・購入代行は行いません · 当選を保証するものではありません。',
      readMoreBtn: '免責事項の詳細',
    },
    numerology: {
      sectionTitle: 'ピタゴラス数秘術 × 店頭で買える実践戦略',
      sectionSub: '生年月日から守護七福神とラッキー番号を算出。年末ジャンボの「番号指定不可」ルールを踏まえ、店頭で実際に選べる買い方まで提案します。',
      dobLabel: '生年月日',
      nameLabel: 'お名前・ニックネーム（任意・表現数を追加計算。日本語は簡易方式で娯楽用）',
      namePlaceholder: '例：田中太郎 / Nguyen Minh',
      budgetLabel: 'ご予算の目安',
      lotteryLabel: '対象の宝くじ',
      jumboOption: '年末ジャンボ（1等7億円・確率1/2000万）',
      miniOption: '年末ジャンボミニ（1等3,000万円・確率20倍）',
      shakeBtn: 'おみくじ筒を振る',
      shakingBtn: 'ご縁を紡いでいます...',
      resultBadge: '2026年 運命のおみくじ結果',
      lifePathLabel: 'ライフパス数',
      masterBadge: 'マスターナンバー',
      personalYearLabel: '2026年 個人年数',
      universalYearNote: '2026年 社会年数 = 2+0+2+6 → 1',
      birthdayNumLabel: 'バースデー数',
      expressionLabel: '表現数（氏名）',
      ticketBoxTitle: '数秘・統計バランスモデル番号（100000〜199999）',
      ticketRealityNote: '※実務ポイント：年末ジャンボは印刷済みの普通くじのため、店頭で任意の6ケタ指定はできません。この番号は購入後の実券との「相性診断」や、数字選択式（ナンバーズ4・ロト6）の参考としてお楽しみください。',
      harmonyScoreLabel: '数秘調和スコア',
      digitSumLabel: '6ケタ合計（中央帯 17〜30）',
      parityLabel: '偶数 / 奇数バランス',
      mathTruthTitle: '確率のリアル',
      mathTruthBody: '先頭が必ず「1」である100000〜199999の理論平均（μ=23.5）付近に収まるバランス番号を生成していますが、数学的にはどの組・番号も1等確率は均等に1/20,000,000です。',
      strategyTitle: '売り場で実際に選べるおすすめ買い方戦略',
      strategyPack: 'おすすめセット',
      strategyWindow: 'おすすめ窓口番号',
      strategyLuckyDay: '相性ベスト吉日',
      deityTitle: 'あなたの守護神（七福神）',
      deityColor: 'ラッキーカラー',
      deityDirection: '吉方位',
      deityRitual: '縁起の良い保管メモ',
      bonusTitle: '数字選択式くじ向けボーナス',
      shareBtn: '9:16 おみくじ画像を保存 (PNG)',
      downloadingBtn: '画像生成中...',
      jumpToMapBtn: 'この方位の売り場を見る',
      manekiNote: '豆知識：招き猫は「右手挙げ」が金運招福、「左手挙げ」が人脈・千客万来を招くと言われます。',
    },
    map: {
      sectionTitle: '全国47都道府県 売り場マップ & ご縁コンパス',
      sectionSub: '北海道から沖縄まで全47都道府県の主要チャンスセンター・聖地を網羅。現在地や主要駅からの方位を計測し、2026年恵方（南南東165°）や西方位との相性を診断します。',
      locateBtn: '現在地から探す',
      locatingBtn: '位置情報を取得中...',
      anchorLabel: 'または出発都市を選択',
      prefFilterLabel: '都道府県フィルター（全47）',
      allPrefectures: '全国すべて（47都道府県）',
      sortKarmic: 'ご縁スコア順',
      sortNearest: '距離が近い順',
      sortSacred: '高額当せん聖地順',
      searchPlaceholder: '売り場名・駅名・市区町村で検索（例：銀座、梅田、博多）...',
      compassTitle: '現在地からの2026年 開運コンパス',
      eho2026Label: '2026年 恵方（南南東・165°）',
      westLabel: '金運の西（270°）',
      deityDirLabel: '守護神の方位',
      karmicScore: 'ご縁度',
      distanceUnit: 'km',
      sacredBadge: '聖地',
      googleMapsBtn: 'Googleマップ経路',
      appleMapsBtn: 'Appleマップ',
      nearbyFallbackBtn: '周辺の全売り場をGoogleマップで探す',
      officialMapBtn: '宝くじ公式サイト 売り場検索',
      osmNote: '電車・徒歩の乗り換え案内はGoogleマップ／Appleマップ連携が最も正確です。郊外の最寄り売場は「周辺の全売り場」ボタンからすぐに見つかります。',
      prefCountLabel: '件表示中 · 全47都道府県カバー',
      emptyState: '条件に一致する売り場がありません。フィルターを「全国すべて」に戻してお試しください。',
      breakdownDir: '方位一致',
      breakdownRep: '聖地実績',
      breakdownNum: '地名数秘',
      breakdownProx: 'アクセス',
    },
    history: {
      sectionTitle: '過去10年（2016〜2025）当選番号 & マイ宝くじ箱',
      sectionSub: 'みずほ銀行公式発表に基づく過去10回分のアーカイブ、実データによるカイ二乗検定、そして購入した実券を保存・自動照合できるツール。',
      tabArchive: '歴代当選番号',
      tabVault: 'マイ宝くじ箱・自動照合',
      tabStats: 'χ² 統計検証',
      selectYear: '抽せん年を選択',
      lotteryType: 'くじ種別',
      prizeTierCol: '等級',
      amountCol: '当せん金額',
      winningNumbersCol: '公式当せん番号',
      ruleCol: '当せん条件',
      upcomingNotice: '第1134回（2026年）の抽せんは2026年12月31日予定です。今のうちに「マイ宝くじ箱」へ登録しておけば大晦日にワンタップで照合できます！',
      chiSquareTitle: '過去10年（2016〜2025）自由桁のカイ二乗（χ²）適合度検定',
      chiSquareDesc: '10年分の1等〜7等に現れた0〜9の自由桁（先頭固定の1を除く）の出現回数を実集計し、均等分布かどうかを統計検定しています。',
      chiSample: '検証した総桁サンプル数',
      chiStat: 'カイ二乗統計量 χ²（自由度9・有意水準5%臨界値 16.92）',
      chiVerdictUniform: '統計的結論：均等分布と整合（特定の数字に偏りは見られません）。',
      chiVerdictSkew: '標本上のわずかな揺らぎはありますが、自然な偶然の範囲内です。',
      sumDistributionNote: '過去10年間の1等6ケタ合計の実測平均',
      vaultTitle: 'マイ宝くじ箱（実券の相性診断 & ワンタップ照合）',
      vaultSub: '売り場で購入した組と番号を入力すると、あなたの生年月日とのご縁度を採点し、過去回や2026年結果と自動照合できます（連番10枚一括入力対応）。',
      vaultGroupLabel: '組（1〜200）',
      vaultNumberLabel: '番号（6ケタ 100000〜199999）',
      vaultModeSingle: 'バラ1枚入力',
      vaultModeRenban: '連番10枚まとめて入力',
      vaultAddBtn: 'マイ箱に保存',
      vaultCheckYearLabel: '照合する抽せん回',
      vaultEmpty: 'まだ券が登録されていません。実券を入力するか「2025年デモ券を追加」で照合をお試しください。',
      vaultHarmony: '生年月日相性',
      vaultTotalWon: '照合合計金額',
      vaultStatusWon: 'ご当せん！',
      vaultStatusMiss: '今回ははずれ',
      vaultStatusPending: '12/31抽せん待ち',
      vaultPrivacyNote: '登録番号はお使いの端末内（localStorage）にのみ保存されます。',
      vaultDemoBtn: '2025年デモ券で照合を試す',
      vaultClearBtn: 'すべて削除',
    },
    lab: {
      sectionTitle: '確率シミュレーションラボ & 「もし7億円当たったら？」',
      sectionSub: '2026年公式賞金構成に基づくモンテカルロ実験で期待値と夢を楽しく体感できます。',
      simTitle: '2026年公式確率 モンテカルロ抽選シミュレーター',
      simTicketsLabel: 'テスト購入枚数',
      simRunBtn: '1回抽せんしてみる',
      simRun50Btn: '50年分まとめて実験',
      simSpent: '購入金額',
      simWon: '獲得賞金合計',
      simReturnRate: '還元率',
      simHighest: '最高獲得等級',
      simLegalNote: '当せん金付証票法により宝くじの理論還元率は50%未満に設定されており、収益金は全国の公共事業や地域振興に役立てられています。',
      dreamTitle: 'お楽しみ換算：もし高額当せんしたら？',
      dreamSub: '日本の宝くじ当せん金は「所得税・住民税 非課税」！まるごと受け取れます。',
      dreamTaxFreeBadge: '所得税・住民税 非課税',
      dreamAmount700: 'ジャンボ1等（7億円）',
      dreamAmount1000: '1等＋前後賞（10億円）',
      dreamAmount30: 'ミニ1等（3,000万円）',
      prizeTableTitle: '2026年 ジャンボ vs ミニ 公式賞金・確率比較',
    },
    culture: {
      sectionTitle: '2026年 開運吉日カレンダー・指さし会話・実話集',
      sectionSub: '11/24〜12/25の全32日間の吉日と「不成就日」の注意喚起、外国人向け店頭指さしカード、心温まる実話、贈与税の注意点まで完全網羅。',
      calendarTitle: '2026年 発売期間32日間 吉日＆不成就日カレンダー',
      calendarSub: '12月16日（水）は天赦日×一粒万倍日×甲子の最強日！一方、11/28・12/6・12/13・12/21は不成就日にご注意ください。',
      icsBtn: '.ICSカレンダーに登録（吉日・抽せん・換金開始）',
      legendSupreme: '最強開運日',
      legendGreat: '超おすすめ',
      legendGood: '吉日',
      legendCaution: '不成就日（注意）',
      pointSpeakTitle: '売り場で使える 3言語 指さし注文カード',
      pointSpeakSub: '日本在住の外国人やご家族と一緒に楽しめる注文カード。大きく表示してそのまま店員さんに見せられます。',
      pointSpeakFullscreen: '画面に大きく表示する',
      pointSpeakListen: '日本語音声で聞く',
      storiesTitle: '年末ジャンボ 心温まる実話エピソード',
      storiesSub: 'テレビや報道で紹介された実話の数々。「300円で夢を楽しむ」日本ならではの年末文化をお楽しみください。',
      sourceLabel: '出典',
      taxGuideTitle: '知っておきたい換金ルールと贈与税の注意点',
      taxGuideItems: [
        {
          title: '1. 当せん金は非課税、でも「共同購入の分配」は贈与税に注意！',
          body: '宝くじの当せん金自体には所得税・住民税はかかりません。ただしグループで共同購入し代表者1名が受け取ってから分配すると、年間110万円超の部分に贈与税が課されるリスクがあります。高額当選時は必ず全員でみずほ銀行へ行き「共同当せん証明書」を受け取りましょう。',
        },
        {
          title: '2. 換金場所・本人確認書類・1年の期限',
          body: '2027年1月8日から換金可能です。5万円以下は宝くじ売り場またはみずほ銀行本支店（一部の売り場は1万円以下のみ）、5万円超はみずほ銀行本支店、10万円マークのある売り場は10万円以下まで受け取れます。100万円超はご印鑑が必要（約1週間）、200万円超は本人確認書類（運転免許証・在留カード等）も必要です。支払期限は支払開始日から1年（2028年1月7日まで）。最新情報は宝くじ公式サイトでご確認ください。',
        },
        {
          title: '3. 宝くじ公式サイトでのネット購入',
          body: '売り場へ行けない場合、宝くじ公式サイト（takarakuji-official.jp）なら24時間購入でき、抽せん結果も自動確認・口座振込されて紛失の心配がありません。',
        },
      ],
      glossaryTitle: '年末ジャンボ文化 用語ミニ辞典',
      glossaryItems: [
        { term: '連番', reading: 'れんばん', meaning: '同組・連続番号の10枚セット。1等と前後賞の同時狙いに必須。' },
        { term: 'バラ', reading: 'ばら', meaning: '異なる10組・下1ケタ0〜9揃いの10枚。1枚ずつめくる楽しさが人気。' },
        { term: '3連バラ', reading: 'さんれんばら', meaning: '3枚連番×10組の30枚セット。バラ感覚で前後賞も同時に狙える。' },
        { term: '一粒万倍日', reading: 'いちりゅうまんばいび', meaning: '一粒の籾が万倍に実る吉日。宝くじ購入の定番開運日。' },
        { term: '天赦日', reading: 'てんしゃにち', meaning: '天が万物の罪を赦す暦上最上の大吉日（年5〜6回のみ）。' },
        { term: '不成就日', reading: 'ふじょうじゅび', meaning: '何事も成就しないとされる凶日。大安や寅の日と重なる日もあるため要確認。' },
        { term: '恵方', reading: 'えほう', meaning: 'その年の歳徳神がいる吉方位。2026年は南南東（約165°）。' },
        { term: '組違い賞', reading: 'くみちがいしょう', meaning: '1等と同番号だが組が異なる場合に当たる10万円の賞。' },
      ],
    },
    common: {
      close: '閉じる',
      yen: '円',
      tickets: '枚',
      windowPrefix: '窓口番号',
      copy: 'コピー',
      copied: 'コピー済み',
      officialSite: '宝くじ公式サイト',
    },
  },
  en: {
    brand: {
      name: 'Jumbo Enishi 2026',
      subtitle: 'ジャンボ縁 · Nenmatsu Jumbo Companion',
      seasonBadge: 'Draw #1134 · Nov 24 – Dec 25, 2026',
      countdownPrefix: '',
      daysLeft: 'days left to buy 2026 tickets',
    },
    nav: {
      numerology: 'Numerology',
      map: '47-Pref Map',
      history: 'Archive & Vault',
      lab: 'Odds Lab',
      culture: 'Calendar & Lore',
    },
    hero: {
      eyebrow: 'NENMATSU JUMBO 2026 · ENTERTAINMENT · JAPANESE CULTURE · REAL MATH',
      title: 'Discover Your Year-End Lucky Blueprint & Karmic Booths Across All 47 Prefectures',
      lead: 'Combining Pythagorean numerology, a real Chi-square test across 10 years of official draws, a 47-prefecture booth compass aligned to 2026 Eho (165° SSE), a personal ticket vault, and true Japanese stories.',
      ctaPrimary: 'Shake Your Omikuji',
      ctaSecondary: 'Explore Karmic Map',
      stat1Label: '1st + Adjacent Jackpot',
      stat1Value: '¥1 Billion',
      stat2Label: 'True 1st Prize Odds',
      stat2Value: '1 / 20,000,000',
      stat3Label: 'Top #1 Lucky Day 2026',
      stat3Value: 'Dec 16 (Wed)',
    },
    disclaimer: {
      modalTitle: 'Entertainment & Legal Disclaimer',
      modalBody: 'Jumbo Enishi 2026 is a lighthearted cultural & educational companion for Japan’s year-end lottery season. Please confirm:',
      bullet1: 'Mathematical honesty: Every valid 2026 Nenmatsu Jumbo ticket has the exact same 1-in-20,000,000 chance of winning 1st Prize. Numerology and Karmic Scores are purely for fun.',
      bullet2: 'No ticket sales or proxy buying: This webapp does NOT sell tickets or act as a purchasing agent (in compliance with Japanese lottery law) and disclaims all financial liability.',
      bullet3: 'Privacy: Your birth date, name and saved tickets stay in your browser (localStorage) and are not sent to our servers. Note: the site uses Cloudflare Web Analytics for anonymous, cookie-free visit counts; the map loads data from OpenFreeMap (that server sees your IP address and the area you view), and the directions buttons open Google/Apple Maps with the booth coordinates, plus your location if you used the locate button.',
      bullet4: 'Play responsibly: According to the official Takarakuji site, buyers must be 20 or older. A lottery is not a way to earn money; only spend what you can afford to lose. If gambling is a problem for you, contact a local mental-health or gambling-addiction support service.',
      acceptBtn: 'I Understand — Explore App',
      footerBar: 'For entertainment & cultural exploration only · Not affiliated with Takarakuji · No ticket sales · Equal mathematical odds apply to every ticket.',
      readMoreBtn: 'Full disclaimer',
    },
    numerology: {
      sectionTitle: 'Pythagorean Numerology & Real-World Counter Strategy',
      sectionSub: 'Enter your birth date to shake an Omikuji fortune revealing your guardian deity among the Seven Lucky Gods, balanced signature numbers, and real choices you can make at a Japanese booth.',
      dobLabel: 'Date of Birth',
      nameLabel: 'Name / Nickname (optional — adds Expression Number; Japanese characters use a simplified fun method)',
      namePlaceholder: 'e.g., Alex Tanaka / Nguyen Minh',
      budgetLabel: 'Fun Entertainment Budget',
      lotteryLabel: 'Preferred Draw',
      jumboOption: 'Nenmatsu Jumbo (1st ¥700M · 1 in 20M)',
      miniOption: 'Jumbo Mini (1st ¥30M · 1 in 1M — 20× higher odds)',
      shakeBtn: 'Shake Omikuji Cylinder',
      shakingBtn: 'Drawing your fortune...',
      resultBadge: 'YOUR 2026 OMIKUJI FORTUNE',
      lifePathLabel: 'Life Path Number',
      masterBadge: 'Master Number',
      personalYearLabel: '2026 Personal Year',
      universalYearNote: '2026 Universal Year = 2+0+2+6 → 1',
      birthdayNumLabel: 'Birthday Number',
      expressionLabel: 'Expression Number',
      ticketBoxTitle: 'Signature Balanced Ticket (Distribution-filtered 100000–199999)',
      ticketRealityNote: 'Japan Reality Note: Nenmatsu Jumbo tickets are pre-printed—you cannot pick exact 6-digit numbers at the booth. Use this signature to score your real purchased tickets in “Ticket Vault”, or apply it to Numbers 4 / Loto 6!',
      harmonyScoreLabel: 'Numerology Harmony',
      digitSumLabel: '6-Digit Sum (central band 17–30)',
      parityLabel: 'Even / Odd Ratio',
      mathTruthTitle: 'Transparent Probability Note',
      mathTruthBody: 'Our engine centers digit sums around the exact analytical mean μ = 23.5 (since the leading digit is always 1). Mathematically, however, every single one of 460M tickets carries identical 1-in-20,000,000 odds.',
      strategyTitle: 'Actionable Choices You CAN Make at a Japanese Counter',
      strategyPack: 'Recommended Pack',
      strategyWindow: 'Lucky Counter Window (窓口)',
      strategyLuckyDay: 'Best Auspicious Day',
      deityTitle: 'Guardian Lucky Deity (七福神)',
      deityColor: 'Lucky Wallet Accent',
      deityDirection: 'Preferred Bearing',
      deityRitual: 'Japanese Ticket Ritual Tip',
      bonusTitle: 'Self-Pick Lottery Bonus Bridge',
      shareBtn: 'Download 9:16 Omikuji Card (PNG)',
      downloadingBtn: 'Rendering PNG...',
      jumpToMapBtn: 'Find booths in this direction',
      manekiNote: 'Culture note: A Maneki-neko raising its RIGHT paw invites wealth (金運); its LEFT paw invites people & customers (人脈).',
    },
    map: {
      sectionTitle: 'Nationwide 47-Prefecture Booth Map & Karmic Compass',
      sectionSub: 'Browse curated Takarakuji Chance Centers across all 47 prefectures. Share location or pick a hub city to calculate real bearings against 2026 Eho (165° SSE) and Wealth West (270°).',
      locateBtn: 'Use My Location',
      locatingBtn: 'Getting GPS coordinates...',
      anchorLabel: 'Or pick a departure hub city',
      prefFilterLabel: 'Filter by Prefecture (47/47)',
      allPrefectures: 'All Japan (47 Prefectures)',
      sortKarmic: 'Best Karmic Match',
      sortNearest: 'Nearest First',
      sortSacred: 'Famous Jackpot Shrines',
      searchPlaceholder: 'Search booth, station, or city (e.g. Ginza, Umeda, Hakata)...',
      compassTitle: 'Live 2026 Fortune Compass from Your Origin',
      eho2026Label: '2026 Eho (SSE · 165°)',
      westLabel: 'Wealth West (270°)',
      deityDirLabel: 'Deity Bearing',
      karmicScore: 'Karmic Match',
      distanceUnit: 'km',
      sacredBadge: 'Sacred Hub',
      googleMapsBtn: 'Google Maps Transit',
      appleMapsBtn: 'Apple Maps',
      nearbyFallbackBtn: 'Find All Tiny Booths Near Me (Google Maps)',
      officialMapBtn: 'Official Takarakuji Map',
      osmNote: 'Tip: Transit routing via Google/Apple Maps beats car-only paths in Japan. In smaller towns, tap “Find All Tiny Booths Near Me” to reveal every neighborhood kiosk!',
      prefCountLabel: 'booths shown · 47/47 prefectures covered',
      emptyState: 'No booths match your filter—try switching to “All Japan” or clearing your search query.',
      breakdownDir: 'Bearing',
      breakdownRep: 'Track Record',
      breakdownNum: 'Place Number',
      breakdownProx: 'Proximity',
    },
    history: {
      sectionTitle: '10-Year Draw Archive (2016–2025) & Auto Ticket Vault',
      sectionSub: 'Verified official Mizuho Bank winning numbers across 10 draws, live Chi-square uniformity verification, and a private browser vault to auto-check your tickets.',
      tabArchive: 'Official Archive',
      tabVault: 'Ticket Vault & Auto-Check',
      tabStats: 'χ² Statistical Audit',
      selectYear: 'Select Draw Year',
      lotteryType: 'Draw Series',
      prizeTierCol: 'Prize Tier',
      amountCol: 'Payout',
      winningNumbersCol: 'Official Winning Numbers',
      ruleCol: 'Matching Rule',
      upcomingNotice: 'Draw #1134 (2026) takes place on Dec 31, 2026. Save your purchased packs in the Ticket Vault now for 1-click checking on New Year’s Eve!',
      chiSquareTitle: 'Pearson Chi-Square (χ²) Uniformity Test on 10 Real Draws (2016–2025)',
      chiSquareDesc: 'Counts actual occurrences of free digits 0–9 across Tiers 1–7 from 10 official Nenmatsu Jumbo draws (excluding the fixed leading “1”).',
      chiSample: 'Total Free Digits Analyzed',
      chiStat: 'Chi-Square Stat χ² (df = 9, α=0.05 threshold = 16.92)',
      chiVerdictUniform: 'Statistical verdict: Consistent with UNIFORM randomness (no “hot” magic digit beats chance).',
      chiVerdictSkew: 'Mild sample fluctuation within natural random variance.',
      sumDistributionNote: 'Observed 10-year 1st Prize 6-digit sum mean',
      vaultTitle: 'My Ticket Vault (Harmony Score & Auto-Checker)',
      vaultSub: 'Enter the Group (組) and 6-digit number from your real tickets—supports 1-click entry of a full 10-ticket Renban pack!',
      vaultGroupLabel: 'Group (組 · 1–200)',
      vaultNumberLabel: '6-Digit Number (100000–199999)',
      vaultModeSingle: 'Single Ticket (Bara)',
      vaultModeRenban: '10-Ticket Pack (Renban)',
      vaultAddBtn: 'Save to Vault',
      vaultCheckYearLabel: 'Test / Check Against Draw',
      vaultEmpty: 'Your vault is empty. Add your real tickets or click “Load 2025 Demo Tickets” to test the auto-checker!',
      vaultHarmony: 'DOB Harmony',
      vaultTotalWon: 'Total Prize Matched',
      vaultStatusWon: 'WINNER!',
      vaultStatusMiss: 'No match this draw',
      vaultStatusPending: 'Awaiting Dec 31 Draw',
      vaultPrivacyNote: 'Saved strictly in your browser (localStorage)—never uploaded anywhere.',
      vaultDemoBtn: 'Load 2025 Demo Tickets',
      vaultClearBtn: 'Clear Vault',
    },
    lab: {
      sectionTitle: 'Interactive Probability Lab & “What If You Won ¥700M?”',
      sectionSub: 'Run a true-odds 2026 Monte Carlo simulation to feel real return ratios, then playfully convert tax-free jackpot prizes into everyday dreams.',
      simTitle: '2026 True-Odds Monte Carlo Simulator',
      simTicketsLabel: 'Tickets to simulate',
      simRunBtn: 'Run 1 Season Draw',
      simRun50Btn: 'Simulate 50 Years',
      simSpent: 'Total Spent',
      simWon: 'Total Won',
      simReturnRate: 'Return Rate',
      simHighest: 'Highest Tier Hit',
      simLegalNote: 'Under Japanese law, theoretical national lottery payout is capped just under 50%, with remaining proceeds funding local public welfare projects.',
      dreamTitle: 'Playful Dream Converter: If You Hit the Jackpot in Japan',
      dreamSub: 'Good news in Japan: Official Takarakuji winnings are 100% EXEMPT from income & residence taxes!',
      dreamTaxFreeBadge: 'Tax-Free Income in Japan',
      dreamAmount700: 'Jumbo 1st Prize (¥700M)',
      dreamAmount1000: '1st + Adjacent (¥1B)',
      dreamAmount30: 'Mini 1st Prize (¥30M)',
      prizeTableTitle: 'Official 2026 Prize & Odds Comparison (Jumbo vs Mini)',
    },
    culture: {
      sectionTitle: '2026 Auspicious Calendar, Counter Cards & True Stories',
      sectionSub: 'All 32 sale days (Nov 24–Dec 25, 2026) with Fujōju-bi traps flagged, Point-and-Speak Japanese counter cards, verified stories, and gift-tax guidance for residents.',
      calendarTitle: '32-Day Auspicious & Caution Calendar (Nov 24 – Dec 25, 2026)',
      calendarSub: 'Dec 16 (Wed) is the rarest triple-lucky day of 2026! Watch out for 4 Fujōju-bi traps (Nov 28, Dec 6, Dec 13, Dec 21) that overlap with lucky labels.',
      icsBtn: 'Download .ICS Reminders (Lucky Day + Dec 31 + Jan 8)',
      legendSupreme: 'Top #1 Supreme',
      legendGreat: 'Super Lucky',
      legendGood: 'Good Day',
      legendCaution: 'Caution (不成就日)',
      pointSpeakTitle: 'Point-and-Speak Japanese Counter Card',
      pointSpeakSub: 'Configure your pack and show your phone screen directly to the booth clerk—zero Japanese anxiety!',
      pointSpeakFullscreen: 'Enlarge for Booth Clerk',
      pointSpeakListen: 'Play Japanese Audio',
      storiesTitle: 'True Heartwarming Nenmatsu Jumbo Stories',
      storiesSub: 'Real episodes documented by Japanese TV & press celebrating the cheerful year-end spirit.',
      sourceLabel: 'Source',
      taxGuideTitle: 'Essential Tax & Prize-Claim Guide for Foreign Residents',
      taxGuideItems: [
        {
          title: '1. Tax-Free Winnings — BUT Watch Out for Gift Tax (贈与税)!',
          body: 'Japanese lottery prizes are 100% exempt from income & residence taxes. However, if you buy in a group pool with coworkers/friends and one person claims and distributes shares over ¥1.1M/year, Gift Tax (up to 55%) can apply! Always keep a co-purchase record and visit Mizuho Bank together for a joint winning certificate.',
        },
        {
          title: '2. Where to Claim & Required ID Documents',
          body: 'From Jan 8, 2027: prizes of ¥50,000 or less can be claimed at a Takarakuji booth or a Mizuho Bank branch (some booths only handle up to ¥10,000). Larger prizes go to Mizuho; booths with a 10万円 mark pay up to ¥100,000. Over ¥1M you need your personal seal (印鑑) and about a week; over ¥2M you also need photo ID (driving licence, Residence Card, etc.). Claims expire 1 year after the payout start date (Jan 7, 2028). Always confirm on takarakuji-official.jp.',
        },
        {
          title: '3. Official Online Purchase Option',
          body: 'Residents with a Japanese payment method can register free at takarakuji-official.jp for automatic draw checking and direct bank payout without risking lost paper slips.',
        },
      ],
      glossaryTitle: 'Nenmatsu Jumbo Cultural Glossary',
      glossaryItems: [
        { term: '連番', reading: 'Renban', meaning: '10 consecutive numbers in the same group—required to catch 1st + Adjacent prizes (¥1B).' },
        { term: 'バラ', reading: 'Bara', meaning: '10 mixed groups with endings 0–9—great for slip-by-slip suspense.' },
        { term: '3連バラ', reading: 'San-renbara', meaning: '30 tickets (¥9,000) of ten 3-number runs—combines Bara variety with Adjacent eligibility.' },
        { term: '一粒万倍日', reading: 'Ichiryū Manbaibi', meaning: '“One grain multiplies ten-thousandfold”—beloved auspicious buying day.' },
        { term: '天赦日', reading: 'Tensha-nichi', meaning: '“Heaven pardons all”—the highest auspicious day on the Japanese calendar (5–6/year).' },
        { term: '不成就日', reading: 'Fujōju-bi', meaning: '“Day of unfulfilled outcomes”—avoided even when overlapping Taian or Tiger Day.' },
        { term: '恵方', reading: 'Eho', meaning: 'Annual direction of the New Year fortune deity—165° South-Southeast in 2026.' },
        { term: '組違い賞', reading: 'Kumichigai-shō', meaning: '¥100,000 prize for matching all 6 digits of 1st Prize in a different Group.' },
      ],
    },
    common: {
      close: 'Close',
      yen: '¥',
      tickets: 'tickets',
      windowPrefix: 'Window #',
      copy: 'Copy',
      copied: 'Copied',
      officialSite: 'Takarakuji Official',
    },
  },
};

export function formatYen(amount: number, lang: Lang): string {
  if (lang === 'ja') {
    if (amount >= 100_000_000) {
      const oku = amount / 100_000_000;
      return `${Number.isInteger(oku) ? oku : oku.toFixed(1)}億円`;
    }
    if (amount >= 10_000 && amount % 10_000 === 0) {
      return `${(amount / 10_000).toLocaleString('ja-JP')}万円`;
    }
    return `${amount.toLocaleString('ja-JP')}円`;
  }
  if (lang === 'vi') {
    if (amount >= 1_000_000_000) return `${(amount / 1_000_000_000).toFixed(amount % 1_000_000_000 === 0 ? 0 : 1)} tỷ ¥`;
    if (amount >= 1_000_000) return `${(amount / 1_000_000).toLocaleString('vi-VN')} triệu ¥`;
    return `${amount.toLocaleString('vi-VN')} ¥`;
  }
  if (amount >= 1_000_000_000) return `¥${(amount / 1_000_000_000).toFixed(amount % 1_000_000_000 === 0 ? 0 : 1)}B`;
  if (amount >= 1_000_000) return `¥${(amount / 1_000_000).toLocaleString('en-US')}M`;
  return `¥${amount.toLocaleString('en-US')}`;
}
