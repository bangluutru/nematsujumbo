# Jumbo Enishi 2026 (`ジャンボ縁 2026`) — `jumbo.chottoday.com`

Ứng dụng web giải trí và đồng hành văn hóa đa ngôn ngữ (**Tiếng Việt · 日本語 · English**) cho mùa **年末ジャンボ宝くじ 2026 (`第1134回`)** và **年末ジャンボミニ 2026 (`第1135回`)**.

## Tính năng nổi bật

1. **Động cơ Thần số học Pythagoras & Chiến lược mua thực chiến**:
   - Tính chuẩn Số Chủ Đạo (giữ Master Numbers `11 / 22 / 33`), Năm Thế Giới 2026 (`1`), Năm Cá Nhân 2026, Tháng Cá Nhân 12/2026 và Số Biểu Đạt (tùy chọn).
   - Ánh xạ sang **trọn bộ 7 vị Thất Phúc Thần (`七福神`)** kèm tranh minh họa Risograph độc bản.
   - Tách bạch rõ giữa **Bộ số cân bằng thống kê** (tổng 6 chữ số quanh trung bình giải tích $\mu = 23.5$, dải `[17, 30]`) với **Chiến lược chọn được thật tại quầy Nhật** (`連番`, `バラ`, `3連バラ`, `福連100`, ô cửa `窓口`, ngày vàng) và minh bạch xác suất thật (`1 / 20.000.000`).
   - Nghi thức lắc ống xăm Omikuji tương tác & xuất ảnh thẻ dọc **9:16 PNG (1080×1920)** hoàn toàn trên trình duyệt.
2. **Bản đồ 47 Tỉnh Thành & La bàn Hợp Duyên (MapLibre GL JS)**:
   - Phủ đủ **47/47 tỉnh thành** Nhật Bản với hệ thống Chance Center trọng điểm & "Thánh địa nổ giải", kèm định vị GPS, chọn nhanh thành phố, la bàn SVG xoay theo **恵方 2026 (`165° 南南東`)** và **Hướng Tây tài lộc (`270°`)**, chỉ đường 1 chạm sang Google Maps (Transit) / Apple Maps và nút tìm mọi quầy nhỏ gần nhất.
3. **Tra cứu 10 Năm (`2016–2025`), Kiểm định $\chi^2$ & Ví Vé Tự Dò (`localStorage`)**:
   - Bảng kết quả chính thức 10 kỳ quay (Mizuho Bank) cho Jumbo & Mini, biểu đồ kiểm định Chi-bình phương thật trên toàn bộ chữ số tự do, và Ví Vé cá nhân (hỗ trợ nhập nhanh 1 dãy `連番` 10 tờ) tự động dò giải & chấm độ hợp duyên với ngày sinh.
4. **Phòng Thí Nghiệm Xác Suất Monte Carlo & Giả lập 700 triệu ¥**:
   - Quay thử theo đúng cơ cấu giải 2026 (`第1134回` / `第1135回`) và quy đổi vui giải thưởng miễn thuế thu nhập tại Nhật (`非課税`).
5. **Lịch Cát Nhật 32 Ngày (`24/11–25/12/2026`), Point-and-Speak & Kho Chuyện Thật**:
   - Đánh dấu ngày siêu đại cát **16/12 (`天赦日×一粒万倍日×甲子`)** cùng cảnh báo 4 ngày bẫy **`不成就日` (`11/28`, `12/06`, `12/13`, `12/21`)**, xuất lịch `.ics`, thẻ hội thoại chỉ màn hình tại quầy + giọng đọc Nhật, 6 chuyện thật có nguồn kiểm chứng và cẩm nang tránh bẫy **Thuế Tặng Cho (`贈与税`)**.
6. **Ngôn ngữ thiết kế độc bản "Washi & Shinkō" & Bộ 24 Icon SVG tự vẽ**:
   - 100% icon SVG tự thiết kế (mèo Maneki-neko chuẩn giơ tay phải chiêu tài, Torii, Daruma, búa vàng, cá tráp đỏ, đồng 5 Yên, quạt xếp, la bàn Eho...) + 8 tranh minh họa Risograph Washi đồng nhất.

## Phát triển & Triển khai (Cloudflare Pages)

```bash
pnpm install
pnpm typecheck
pnpm test       # Kiểm thử toán học, Chi-square, dò vé, 47 tỉnh thành & i18n
pnpm dev        # Chạy local dev server
pnpm build      # Build production tại dist/
pnpm preview    # Xem trước bản production
```

Deploy tĩnh lên **Cloudflare Pages** với thư mục build `dist` và lệnh build `pnpm build`.
