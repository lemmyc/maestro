# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite + React + TypeScript, PWA qua `vite-plugin-pwa`, khuông nhạc vẽ bằng SVG tự viết (không dùng VexFlow cho MVP, vì chỉ cần 1 nốt trên 1 khuông), dữ liệu lưu trên máy (localStorage/IndexedDB), không có backend. Code trên GitHub, deploy tĩnh lên Vercel (người dùng tự nối Vercel). Lý do và chi tiết: `aidd/decisions/ADR-001-tech-stack.md`.

## Users

Một người lớn tự học piano theo giáo trình Méthode Rose (hiện ở khoảng trang 20). Luyện trên điện thoại, những lúc rảnh ngắn trong ngày hoặc ngồi cạnh đàn trước khi tập. Việc cần làm: đọc tên nốt trên khóa sol và khóa fa nhanh và chắc, để không phải dừng lại đếm dòng khi tập bài trong sách.

## Product Purpose

Maestro là nơi tự học piano theo từng chương, sẽ mở rộng dần (tiết tấu, đọc hai khuông, quãng và hợp âm, chơi cùng đàn thật). Chương đầu tiên luyện đọc nốt: app hiện một nốt trên khuông, người học chọn tên nốt trong 7 nút, app chấm ngay, đo thời gian và cho những nốt sai hoặc chậm quay lại nhiều hơn. Đạt mục tiêu khi người học đọc đúng mọi nốt trong dải đã chọn, mỗi nốt dưới khoảng 2 giây, và nới dải nốt dần theo tiến độ trong sách.

## Positioning

Đi theo giáo trình người học đang dùng, không theo giáo trình của app: dải nốt chỉnh được cho khớp trang đang học trong Méthode Rose, và tên nốt dùng Đô Rê Mi như trong sách, kèm chữ cái C D E. Là công cụ riêng cho một người, không có tài khoản, quảng cáo hay gamification ồn ào.

## Operating Context

- Dùng chủ yếu trên điện thoại, cầm bằng một tay, cài như PWA ra màn hình chính; phải chạy offline.
- Mỗi lượt ngắn (khoảng 20 nốt, 2–3 phút), lặp lại nhiều lần trong ngày.
- Đi kèm sách Méthode Rose và đàn thật; app không thay sách.

## Capabilities and Constraints

- MVP: khóa sol, khóa fa, và chế độ trộn hai khóa. Khuông nhạc vẽ đúng chuẩn ký âm: 5 dòng, 4 khe, khóa nhạc, dòng kẻ phụ.
- Hai dạng bài, đều trả lời bằng cách bấm nút (không có chế độ lật thẻ tự chấm):
  1. **Tên nốt**: bấm 1 trong 7 tên nốt.
  2. **Vị trí nốt**: nốt nằm trên dòng mấy hay khe mấy (đếm từ dưới lên: dòng 1–5, khe 1–4), hoặc dòng kẻ phụ / khe phụ trên hay dưới khuông.
- Tên nốt hiển thị: Đô, Rê, Mi, Fa, Sol, La, Si là chính, chữ cái C D E F G A B nhỏ bên cạnh.
- Dải nốt của từng khóa người học tự chỉnh được (nốt thấp nhất và cao nhất, có cả dòng kẻ phụ), có các mức gợi ý sẵn.
- Lưu lịch sử và độ thành thạo từng nốt trên máy.
- Chưa quyết định: nốt thăng/giáng, nhận diện qua micro hoặc MIDI, đồng bộ nhiều máy.

## Brand Commitments

Tên sản phẩm: Maestro. Giao diện tiếng Việt.

Logo: nhạc trưởng nghiêng mặt, tóc bay thành lọn Art Nouveau, mắt nhắm, giơ đũa vàng; vẽ bằng nét giả bút ngòi dẹt màu hồng son (`src/components/Logo.tsx`). Người dùng chọn qua 3 vòng phương án.

Font do người dùng chỉ định: **LINE Seed Sans** (seed.line.me) cho chữ Latin, **Montserrat** cho tiếng Việt.

## Evidence on Hand

Chưa có nội dung, ảnh hay số liệu thật. Không được bịa nhận xét người dùng, con số thống kê hay trích nội dung có bản quyền của Méthode Rose.

## Product Principles

1. Đi theo sách: dải nốt và cách gọi tên nốt theo Méthode Rose và tiến độ của người học.
2. Trang chủ giới thiệu, còn mỗi bài học có đường dẫn riêng (vd. `/doc-not`) và mở ra là luyện được ngay. App cài trên điện thoại sẽ mở thẳng vào bài học.
3. Nhanh và đúng đều quan trọng: thời gian trả lời là một thước đo chính, không chỉ đúng hay sai.
4. Sai thì dạy lại ngay: hiện đáp án đúng, vị trí trên phím đàn và nốt mốc gần nhất.
5. Yên lặng và tập trung: không âm thanh hay hiệu ứng ăn mừng làm phân tâm.

## Accessibility & Inclusion

Nút chạm tối thiểu 44px, dùng được bằng một tay, chữ đọc rõ ngoài trời, không dùng riêng màu để báo đúng hay sai, tôn trọng `prefers-reduced-motion`.
