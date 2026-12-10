# Kế hoạch thiết kế

> Hướng hình ảnh đã chốt (S001): **Belle Époque**, tức bìa bản nhạc in đá ở Paris khoảng năm 1900, cùng thời Méthode Rose ra đời.
> Hợp đồng hướng thiết kế chi tiết nằm ở `.impeccable/surfaces/src-screens-practice-tsx.md`. Đó là thứ impeccable dùng để review, đừng sửa lệch khỏi nó mà không cập nhật.

## Đã chọn như thế nào

| Vòng | Kết quả |
|---|---|
| Lượt 1 | Musica Viva (poster Thụy Sĩ), Vở ô ly mực tím, Chuẩn ngành. Người dùng thấy **"cứng quá, không mềm mại như âm nhạc"** |
| Lượt 2 | Fuga (tranh Paul Klee), Belle Époque, App ấm áp, Chuẩn ngành. Người dùng bấm bốc lại |
| Hỏi lại | Người dùng chốt **Belle Époque** sau khi xem bản phác thật |
| Bổ sung | Mỗi phím đáp án một style riêng; font LINE Seed Sans và Montserrat |

Bài học: người dùng muốn **mềm, trữ tình, có chất nhạc cổ điển**. Hướng nào có lưới cứng, chữ grotesk đậm hay nền tối gắt thì loại.

## Logo (S002)

- Vòng 1: M vòm đôi, M nét bút có nốt tròn ở cuối, huy hiệu. Người dùng thích nét bút nhưng không thích nốt tròn.
- Vòng 2: nhạc trưởng nét đều (3 biến thể). Người dùng thấy "nhìn không ra chất nhạc trưởng" và yêu cầu tìm tham khảo.
- Tham khảo: tranh mực Milein Cosman (Toscanini, Karajan), logo LSO, bộ nhận diện "The Conductor" của Pentagram. Rút ra: chất nhạc trưởng nằm ở cử chỉ, nét bút dày mỏng và chi tiết (tóc, áo frac, đũa).
- Vòng 3: 6 hướng vẽ bằng nét giả ngòi dẹt. Người dùng chọn **"Tóc bay"** (mặt nghiêng, tóc thành lọn Art Nouveau, mắt nhắm, cổ áo, tay giơ đũa).
- Vòng 4: người dùng gửi ảnh mẫu (icon nền tím chuyển vàng, nhạc trưởng nét vàng, sóng âm, bàn phím phía dưới; phím đen trong ảnh sai). Đã thử dựng lại bằng vector với phím đen sinh theo đúng quy luật nhóm 2–3, nhưng người dùng thấy chưa đẹp và **tạm ngưng: người dùng tự tạo ảnh logo**.
- **Trạng thái hiện tại:** "Tóc bay" là logo tạm. Khi người dùng gửi ảnh thì thay vào `Logo.tsx`, `public/favicon.svg` và icon PWA.
- **Quy tắc cho mọi hình phím đàn:** phím đen chỉ nằm sau Đô, Rê, Fa, Sol, La (nhóm 2 rồi nhóm 3), không có phím đen giữa Mi–Fa và Si–Đô. Nên sinh hình bằng code từ quy luật này thay vì vẽ tay.
- Code: `src/components/Logo.tsx` (`LogoMark`, `Wordmark`). Dưới 64px thì nét đậm hơn để logo không nhạt bên cạnh chữ. `public/favicon.svg` dựng từ cùng các nét.

## Trang chủ (S002)

- Landing thuần, mở rộng được. Bố cục **Tờ chương trình**: mỗi bài học là một chương trong `src/content/chapters.ts` (I Đọc nốt đang mở; II–V dự định). Thêm chương mới bằng cách thêm một mục vào danh sách.
- Các phần: khung chương trình (H1, danh sách chương), Ghi chú chương trình (3 ý phương pháp có hình minh họa thật), Theo trang sách, Cài lên máy, kết trang.
- Đường dẫn: `/` là trang chủ, `/doc-not` là chương I. `vercel.json` rewrite về `index.html`.
- Hợp đồng thiết kế: `.impeccable/surfaces/src-screens-landing-tsx.md`.
- Bộ dò impeccable vẫn báo "nền màu kem". Đây là lựa chọn có chủ đích (nền hồng phấn in đá) và không ghi miễn trừ được theo giá trị màu.

## Hệ hình ảnh

- **Màu**: nền hồng phấn #F4E4E1, mực #2F2A35, hồng son #B44C5E (chữ #9A3A4C), xô thơm #7F9C83 (đậm #4A6650), vàng nhũ #D9B26A. Token ở `src/styles/tokens.css`.
- **Màu phím theo nốt**: Đô hồng, Rê mơ, Mi vàng bơ, Fa xô thơm, Sol xanh trời, La oải hương, Si mận. Chỉ tô trên phím, **không bao giờ** tô lên nốt trên khuông, để người học không đoán nốt bằng màu.
- **Chữ**: LINE Seed Sans (Latin: tên app, C–B, con số), Montserrat (mọi chữ tiếng Việt).
- **Hình dáng**: phím vòm (đỉnh tròn, chân bo nhẹ) có viền vòm trong như khung tranh in. Phím Dòng có gạch ngang, phím Khe để trống.
- **Điểm nhấn**: dây leo vàng nhũ là thanh tiến độ. Câu đúng và nhanh mọc lá xô thơm, đúng mà chậm ra nụ vàng, sai nở hoa hồng son.
- **Chuyển động**: dây mọc 320ms ease-out, nốt hiện mờ dần 180ms, sheet trượt lên 280ms. Khi bật reduced-motion thì tắt hết.

## Màn hình

| Màn | Trạng thái | Ghi chú |
|---|---|---|
| Luyện: tên nốt | đang hỏi, đúng (tự sang câu sau 0,5 giây), sai (giải thích kèm nút Tiếp) | Phím mờ đi khi phản hồi, chỉ phím đúng nổi lên |
| Luyện: dòng/khe | như trên | Hàng Trên/Dưới chỉ hiện khi dải nốt có vị trí ngoài khuông |
| Kết quả | có nốt yếu / không có nốt yếu / 0 câu đúng | Liệt kê tối đa 4 nốt yếu |
| Sheet cài đặt | dạng bài, khóa, dải nốt (mức gợi ý và chỉnh từng bậc, khuông xem trước), số câu | Đổi cài đặt sẽ bắt đầu lượt mới |

## Quy tắc UX (ui-ux-pro-max và impeccable craft floor)

- Vùng chạm từ 44px trở lên; phím tên nốt cao 76px, nằm trong vùng ngón cái ở nửa dưới.
- Tương phản: chữ chính 11:1, chữ phụ 5.6:1, chữ trên phím màu phấn từ 7.8:1. Đã đo.
- Đúng/sai không dựa riêng vào màu: có thêm ✓/✕ vẽ bằng SVG, gạch chữ, và viền.
- Khuông nhạc không bao giờ xê dịch hay đổi cỡ giữa các câu. Dòng kẻ khớp đúng điểm ảnh.
- Phím tắt trên máy tính: C–B hoặc 1–7 để trả lời, Enter để sang câu tiếp.

## Việc thiết kế còn mở

- Bản tối cho lúc tập buổi tối cạnh đàn.
- Bàn phím đàn mini trong phần phản hồi khi sai (F6 trong spec).
- Icon PWA và màn splash.
- Màn Tiến độ (bản đồ thành thạo từng nốt).
- Cuối M1: chạy finish review của impeccable và viết `DESIGN.md`.
