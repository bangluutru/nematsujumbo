export interface TrueStory {
  id: string;
  prefecture: { vi: string; ja: string; en: string };
  prizeHighlight: { vi: string; ja: string; en: string };
  title: { vi: string; ja: string; en: string };
  summary: { vi: string; ja: string; en: string };
  body: { vi: string; ja: string; en: string };
  quote?: { vi: string; ja: string; en: string };
  sourceName: string;
  sourceUrl: string;
  tag: 'humor' | 'serendipity' | 'culture';
}

export const TRUE_STORIES: TrueStory[] = [
  {
    id: 'shiga-300yen-billionaire',
    prefecture: { vi: 'Tỉnh Shiga', ja: '滋賀県', en: 'Shiga Prefecture' },
    prizeHighlight: { vi: '300 ¥ → Cảm giác 700 triệu ¥', ja: '300円で「7億円の夢」', en: '¥300 → Feeling of ¥700M' },
    title: {
      vi: '“Chỉ với 300 Yên, tôi đã nếm trọn cảm giác tỷ phú 700 triệu Yên”',
      ja: '「300円で7億円当選者の気分を味わえたから大満足」',
      en: '“For Just ¥300, I Lived the Full Thrill of Winning ¥700 Million”',
    },
    summary: {
      vi: 'Giai thoại huyền thoại trên đài Nippon TV về gia đình ông Takei dò nhầm tờ giấy chép tay ngày Tết.',
      ja: '日本テレビ『ザ！世界仰天ニュース』で紹介され話題になった滋賀県の武井さん一家の実話。',
      en: 'The famous Nippon TV episode of the Takei family who misread a handwritten result note on New Year’s Day.',
    },
    body: {
      vi: 'Vào dịp Tết năm đó, người bố trong gia đình ông Takei ở Shiga chép tay kết quả quay thưởng từ tivi ra giấy để cả nhà cùng dò. Không ngờ ông chép nhầm dòng khiến cả gia đình vỡ òa nhảy cẫng vì tưởng trúng sạch Giải Nhất, Giải Nhì lẫn Giải Ba! Sau vài phút lên kế hoạch mua nhà, mua xe và gọi điện khoe người thân, cả nhà kiểm tra lại mới phát hiện thực tế chỉ trúng Giải Bảy 300 Yên. Thay vì buồn bã, ông bố cười sảng khoái nói câu khiến cả nước Nhật yêu mến.',
      ja: 'お正月にテレビの当選番号を手書きメモに写して家族で照合したところ、なんと1等・2等・3等が続々的中！家じゅうが大歓声に包まれ、数分間は夢の億万長者気分を満喫しました。しかし冷静に公式番号を確認するとメモの書き間違いで、実際の当選金は7等の300円。それでもお父さんは落ち込むどころか満面の笑顔で名言を残しました。',
      en: 'On New Year’s Day in Shiga, Mr. Takei copied the televised winning numbers by hand for a family ticket-check. A slip in his notes made it look like they had hit 1st, 2nd, AND 3rd prizes simultaneously! After several euphoric minutes of cheering and dreaming, they double-checked the official list and realized they had actually won ¥300. Rather than feeling down, he laughed and delivered a line Japan fell in love with.',
    },
    quote: {
      vi: 'Chỉ với 300 Yên, tôi đã được nếm trải trọn vẹn cảm giác của người trúng 700 triệu Yên — như vậy là quá lời rồi!',
      ja: 'たった300円で、7億円当たった人の気分を完璧に味わえたんだから、もう十分元は取ったよ！',
      en: 'For just 300 yen, I got to experience the complete joy of a 700-million-yen winner—that’s the best bargain ever!',
    },
    sourceName: '日本テレビ ザ！世界仰天ニュース (NTV)',
    sourceUrl: 'https://www.ntv.co.jp/gyoten/articles/324cmcsh8l62m48508h.html',
    tag: 'humor',
  },
  {
    id: 'osaka-backpack-700m',
    prefecture: { vi: 'Tỉnh Osaka', ja: '大阪府', en: 'Osaka Prefecture' },
    prizeHighlight: { vi: '700 triệu ¥ (1等)', ja: '1等 7億円', en: '¥700M (1st Prize)' },
    title: {
      vi: 'Bỏ quên tờ vé 700 triệu Yên dưới đáy ba lô suốt nhiều ngày',
      ja: 'リュックの底に7億円の当たり券を忘れたまま過ごした20代女性',
      en: 'Forgot a ¥700 Million Winning Ticket at the Bottom of Her Backpack',
    },
    summary: {
      vi: 'Chỉ mở ba lô dò vé khi bạn nhắn tin than chỉ trúng 300 Yên, cô gái ngoài 20 tuổi ở Osaka ngỡ ngàng trúng Giải Nhất.',
      ja: '友人からの「300円しか当たらなかった」というLINEをきっかけに確認して発覚。',
      en: 'Only checked her forgotten tickets after a friend texted complaining about winning just ¥300.',
    },
    body: {
      vi: 'Một cô gái ngoài 20 tuổi tại Osaka mua 10 vé 連番 và 10 vé バラ dịp cuối năm rồi nhét vào ngăn nhỏ trong ba lô đi làm và quên bẵng cả ngày quay số 31/12. Sang đầu năm mới, khi bạn thân nhắn tin than thở “năm nay lại chỉ gỡ được 300 Yên”, cô mới sực nhớ lôi xấp vé nhàu nhĩ ra dò thử — và bàng hoàng khi từng chữ số trùng khít Giải Nhất 700 triệu Yên.',
      ja: '大阪の20代女性は連番10枚・バラ10枚を購入後、通勤用リュックに入れたまま大晦日の抽選すら失念。年明けに友人から「300円だけだった〜」と連絡が来て初めて取り出して確認したところ、まさかの1等7億円に的中していたという実話です。',
      en: 'A woman in her 20s in Osaka bought 10 Renban and 10 Bara tickets, tucked them into her commuter backpack, and completely forgot about New Year’s Eve. Days later, a friend messaged groaning about winning only ¥300. Prompted to rummage through her bag, she checked her crumpled pack—and discovered she was holding the ¥700M 1st Prize.',
    },
    sourceName: 'Fukubiyori — 高額当選者実話まとめ',
    sourceUrl: 'https://note.com/fukubiyori/n/n039b9779adb2',
    tag: 'serendipity',
  },
  {
    id: 'saga-playful-declaration',
    prefecture: { vi: 'Tỉnh Saga', ja: '佐賀県', en: 'Saga Prefecture' },
    prizeHighlight: { vi: '850 triệu ¥ (1等 + 前後賞)', ja: '1等＋前後賞 8億5千万円', en: '¥850M (1st + Adjacent)' },
    title: {
      vi: 'Tuyên bố đùa “Năm nay tôi sẽ trúng!” rồi trúng thật 850 triệu Yên',
      ja: '「今年こそ当たる！」と冗談で宣言したら8億5千万円が的中',
      en: 'Jokingly Declared “I’m Winning This Year!” — And Won ¥850 Million',
    },
    summary: {
      vi: 'Người đàn ông ngoài 60 tuổi ở Saga làm theo mẹo vui trên TV: mạnh miệng tuyên bố trước và cất vé hướng Tây.',
      ja: 'テレビで見た「言霊」のジンクスを半分冗談で実践した佐賀県の60代男性。',
      en: 'A man in his 60s in Saga playfully tried a TV good-luck tip: speak it aloud and store tickets facing West.',
    },
    body: {
      vi: 'Sau khi xem chương trình giải trí bàn về “ngôn linh” (言霊 — sức mạnh lời nói tích cực), một người đàn ông ngoài 60 tuổi tại tỉnh Saga vừa cười vừa tuyên bố với mọi người xung quanh: “Năm nay tôi trúng lớn cho xem!”, rồi cất xấp vé vào chiếc túi mới đặt ở góc hướng Tây trong nhà. Kết quả cuối năm, ông trúng cả Giải Nhất 700 triệu Yên lẫn một giải 前後賞 150 triệu Yên!',
      ja: 'テレビ番組の開運特集をきっかけに、周囲へ冗談交じりに「今年は絶対に当たる！」と宣言し、新調したバッグに宝くじを入れて西側に置いていた佐賀県の60代男性。なんと1等7億円と前後賞1億5千万円の計8億5千万円を手にする結果となりました。',
      en: 'Inspired by a lighthearted TV segment on kotodama (positive words), a man in his 60s in Saga joked to everyone around him, “This is my year to hit the jackpot!” He tucked his tickets inside a new bag placed on the west side of his home—and ended up winning both 1st Prize (¥700M) and an Adjacent Prize (¥150M).',
    },
    sourceName: 'Fukubiyori — 高額当選者実話まとめ',
    sourceUrl: 'https://note.com/fukubiyori/n/n039b9779adb2',
    tag: 'serendipity',
  },
  {
    id: 'akita-cat-switch',
    prefecture: { vi: 'Tỉnh Akita', ja: '秋田県', en: 'Akita Prefecture' },
    prizeHighlight: { vi: '150 triệu ¥ (前後賞)', ja: '前後賞 1億5千万円', en: '¥150M (Adjacent Prize)' },
    title: {
      vi: 'Đổi từ “team chó” sang nhận nuôi mèo và trúng 150 triệu Yên',
      ja: '犬派から保護猫を迎えた年に前後賞1億5千万円',
      en: 'Switched from “Dog Person” to Adopting a Cat—Then Won ¥150 Million',
    },
    summary: {
      vi: 'Nghe chuyện quầy vé in dấu chân mèo nổi tiếng linh nghiệm, người phụ nữ ở Akita nhận nuôi một bé mèo và đón lộc lớn.',
      ja: '猫の足跡がついた売り場の噂を聞き、縁あって猫を迎えた秋田県女性の心温まる実話。',
      en: 'After hearing lore about a lucky booth with cat pawprints in concrete, an Akita woman adopted a cat and hit ¥150M.',
    },
    body: {
      vi: 'Vốn là người trung thành với “team yêu chó”, một phụ nữ tại Akita tình cờ nghe truyền thuyết về quầy vé có dấu chân mèo in trên nền xi măng thường xuyên nổ giải lớn. Cùng năm đó, có duyên gặp một chú mèo nhỏ cần tìm chủ, chị quyết định đón bé về nhà — và bất ngờ trúng ngay giải 前後賞 150 triệu Yên trong mùa Nenmatsu Jumbo!',
      ja: 'ずっと犬派だった秋田県の女性が、「コンクリートに猫の足跡がある売り場は当たる」という微笑ましい逸話を知り、たまたま縁のあった猫を迎え入れたその年。年末ジャンボで見事に前後賞1億5千万円に当選し、まさに生きた招き猫になったと話題になりました。',
      en: 'A lifelong dog lover in Akita heard a charming local rumor about a lucky lottery booth with cat pawprints set in its concrete floor. That very year, she felt a spark with a rescue cat and brought it home—only to win ¥150 million in the Nenmatsu Jumbo draw, turning her new pet into a real-life Maneki-neko.',
    },
    sourceName: 'Fukubiyori — 高額当選者実話まとめ',
    sourceUrl: 'https://note.com/fukubiyori/n/n039b9779adb2',
    tag: 'serendipity',
  },
  {
    id: 'nishiginza-window-1',
    prefecture: { vi: 'Tokyo (Ginza)', ja: '東京都中央区', en: 'Tokyo (Ginza)' },
    prizeHighlight: { vi: '500+ tỷ phú (億万長者)', ja: '億万長者500名以上輩出', en: '500+ Billion-Yen Era Winners' },
    title: {
      vi: 'Bí ẩn hàng người xếp hàng 4 tiếng chỉ để mua tại “Ô cửa số 1” Nishiginza',
      ja: 'なぜ4時間並んでも「西銀座1番窓口」で買いたくなるのか？',
      en: 'Why People Queue 4 Hours for “Window #1” at Nishiginza Chance Center',
    },
    summary: {
      vi: 'Hiệu ứng thống kê thú vị: vì sao quầy vé nổi tiếng nhất Nhật Bản luôn nổ giải lớn nhiều hơn nơi khác?',
      ja: '日本一の聖地・西銀座チャンスセンターの秘密を確率と文化の両面から読み解く。',
      en: 'The fascinating statistical and cultural secret behind Japan’s most iconic lottery window.',
    },
    body: {
      vi: 'Mỗi độ tháng 12, trước Nishiginza Chance Center (ga Yurakucho/Ginza), dòng người kiên nhẫn xếp hàng 2–4 tiếng chỉ để bước vào “1番窓口” (Ô cửa số 1) dù các ô khác ngay bên cạnh vắng hơn nhiều. Về mặt toán học, mỗi tờ vé tại ô số 1 vẫn có xác suất 1/20.000.000 hệt như quầy nhỏ ở quê; nhưng vì nơi đây bán ra lượng vé khổng lồ nhất toàn Nhật Bản nên tổng số giải Nhất nổ ra cũng nhiều nhất — tạo nên một lễ hội cuối năm rộn ràng có một không hai!',
      ja: '毎年12月、有楽町駅そばの西銀座チャンスセンターでは「1番窓口」だけに数時間待ちの行列ができます。数学的にはどの窓口でも1枚あたりの確率は同じ2000万分の1ですが、圧倒的な販売枚数ゆえに当選本数も日本一。行列そのものが年末の風物詩・お祭りとして愛されています。',
      en: 'Every December near Yurakucho Station, shoppers happily wait hours specifically for Window #1 at Nishiginza Chance Center while neighboring windows have shorter lines. Statistically, every ticket has the exact same 1-in-20M odds—yet because Nishiginza sells more tickets than anywhere else in Japan, it naturally produces the most jackpot winners, turning the queue itself into a beloved year-end festival.',
    },
    sourceName: '宝くじ公式・各種報道アーカイブ',
    sourceUrl: 'https://www.takarakuji-official.jp/map/',
    tag: 'culture',
  },
  {
    id: 'zeniarai-benzaiten',
    prefecture: { vi: 'Kanagawa (Kamakura)', ja: '神奈川県鎌倉市', en: 'Kanagawa (Kamakura)' },
    prizeHighlight: { vi: 'Tục rửa tiền cầu tài', ja: '銭洗弁財天の縁起文化', en: 'Money-Washing Tradition' },
    title: {
      vi: 'Tục rửa tiền xu trong hang đá Kamakura trước ngày đi mua vé số',
      ja: '鎌倉・銭洗弁財天で「種銭」を清める日本ならではの縁起担ぎ',
      en: 'Washing Coins in Kamakura’s Cave Shrine Before Buying Tickets',
    },
    summary: {
      vi: 'Nhiều người Nhật ghé đền Zeniarai Benzaiten vào Ngày Tỵ (巳の日) để rửa đồng tiền mua vé với niềm tin “tiền nhân gấp bội”.',
      ja: '巳の日に霊水でお金を洗って使うと何倍にもなって返るという鎌倉の伝統文化。',
      en: 'On Serpent Days, visitors wash yen bills and coins in spring water at Zeniarai Benzaiten to spend cleanly.',
    },
    body: {
      vi: 'Tại ngôi đền nằm sâu trong vách đá Kamakura (Zeniarai Benzaiten Ugafuku), du khách xếp tiền vào rổ tre nhỏ, múc nước suối thiêng rưới lên rồi lau khô. Điểm thú vị nhất của phong tục này là: tiền đã rửa KHÔNG dùng để cất chết trong tủ, mà nên dùng để lưu thông vào việc tốt hoặc mua một món quà đầu năm vui vẻ (như vài tờ Nenmatsu Jumbo) để dòng chảy tài lộc luôn chuyển động.',
      ja: '鎌倉の岩窟に佇む銭洗弁財天宇賀福神社では、ざるにお金を入れて霊水で清める習わしがあります。面白いのは「洗ったお金はしまい込まず、気持ちよく使うことで巡り巡って返ってくる」とされる点。年末ジャンボの購入資金として楽しむ人も多い人気スポットです。',
      en: 'Tucked inside a rock tunnel in Kamakura, Zeniarai Benzaiten Shrine invites visitors to rinse bills and coins in spring water using small bamboo baskets. The charming twist of the tradition is that washed money isn’t meant to be hoarded—it’s meant to be spent cheerfully (such as on a holiday gift or a few Nenmatsu Jumbo tickets) to keep good fortune circulating.',
    },
    sourceName: '鎌倉観光・七福神文化ガイド',
    sourceUrl: 'https://thegate12.com/jp/article/655',
    tag: 'culture',
  },
];
