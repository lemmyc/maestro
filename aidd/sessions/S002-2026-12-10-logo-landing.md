# S002: Logo và trang chủ (2026-12-10)

## Mục tiêu
- Thiết kế logo Maestro theo hướng nghệ thuật.
- Làm trang chủ (landing) trước khi vào app.

## Đã làm
- Logo, qua 3 vòng phương án (chi tiết ở `aidd/design/design-plan.md`):
  - Chốt hướng **Tóc bay**: nhạc trưởng nghiêng mặt, nét giả bút ngòi dẹt.
  - Trước khi vẽ vòng 3 đã tìm tham khảo trên web: Milein Cosman, logo LSO, Pentagram.
- Bố cục trang chủ:
  - Bốc thăm ra 3 cấu trúc: Tờ chương trình, Bìa nhạc, Hành trình dây leo.
  - Người dùng muốn "landing thuần, mở rộng được, đừng bó buộc", nên chọn Tờ chương trình, mỗi bài học là một chương.
- Code:
  - `Landing.tsx` và `chapters.ts`.
  - `router.tsx` (cho `/` và `/doc-not`).
  - `Logo.tsx` và `VineRule.tsx`.
  - `vercel.json` và favicon mới.
  - Màn luyện: logo bấm được để về trang chủ.
- Kiểm tra:
  - Typecheck sạch, 7 test pass.
  - Đã chụp toàn trang ở 390 và 1440px.
  - Bộ dò impeccable: sửa chữ lẻ cuối đoạn; miễn trừ Montserrat (font người dùng chỉ định); "nền màu kem" là chủ đích.

## Quyết định
- Trang chủ ở `/`, bài học ở đường dẫn riêng. PRODUCT.md đã sửa nguyên tắc 2 cho khớp.
- Các chương II–V ghi "Dự định", không hứa ngày ra mắt.

## Logo: tạm ngưng
- Người dùng gửi ảnh mẫu icon (nhạc trưởng vàng trên nền tím, bàn phím bị sai phím đen) và nhờ dựng lại bằng vector. Bản dựng có phím đúng nhưng người dùng thấy xấu, nên **tạm ngưng: người dùng tự tạo ảnh**.
- Logo "Tóc bay" giữ làm logo tạm trên trang.

## Dở dang
- Chờ ảnh logo từ người dùng, rồi thay vào Logo, favicon, icon PWA.
- Chưa có repo GitHub (chờ người dùng đồng ý).
- PWA (manifest, icon từ logo, offline). Khi có PWA thì đặt `start_url` là `/doc-not`.
- Chưa chạy finish review của impeccable và chưa viết `DESIGN.md`.

## Bước tiếp theo
1. Người dùng xem trang chủ và logo.
2. Tạo repo và push, người dùng nối Vercel. **Xong:** repo `lemmyc/maestro` (public); Vercel CLI cài global, project `maestro` nối GitHub, deploy production tại https://maestro-eta-puce.vercel.app (`/` và `/doc-not` trả 200, không bật Deployment Protection).
3. PWA và icon.

## Retro
- Tốt: tìm và xem ảnh tham khảo thật giúp logo vượt từ "hình que" lên có hồn.
- Nên khác: với logo, nên tìm tham khảo trước khi vẽ vòng đầu tiên.
