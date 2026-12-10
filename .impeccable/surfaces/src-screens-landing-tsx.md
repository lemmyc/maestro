---
version: 1
slug: "src-screens-landing-tsx"
primary_target: "src/screens/Landing.tsx"
related_targets: []
---

# Surface: Trang chủ (Landing)

Mode: Persuade. Khách là người lớn tự học piano (thường theo Méthode Rose), mở link trên điện thoại. Họ cần hiểu ngay Maestro là gì, thấy được giao diện thật, rồi vào học. Hiện chỉ có chương "Đọc nốt"; trang phải mở rộng được thêm bài học mà không phải sửa bố cục (người dùng dặn: "đừng bó buộc nó, mở rộng ra"). Landing thuần, không nhúng bài luyện.

## Direction contract

THESIS: Trang chủ là tờ chương trình của một buổi độc tấu đầu thế kỷ 20. Mỗi bài học là một chương đánh số La Mã có ký hiệu nhịp độ. Chương I "Đọc nốt" đang mở, các chương sau ghi "Dự định". Không dùng hero chia đôi chữ và ảnh, cũng không dùng hàng thẻ tính năng giống nhau.

OWN-WORLD: Thế giới Belle Époque của app: nền hồng phấn, mực tím than, hồng son, vàng nhũ, xô thơm, phím vòm 7 màu. Khung chương trình là viền đôi vàng nhũ (một nét dày, một nét mảnh). Số chương viết bằng LINE Seed màu hồng son, nhịp độ chữ nghiêng màu xô thơm đậm. Logo là chữ M viết tay một nét, có đuôi khóa sol.

STORY: Khách hiểu Maestro là chỗ tự học piano theo từng chương, vài phút mỗi ngày, có phương pháp rõ ràng (nốt mốc, lặp lại ngắt quãng, tốc độ). Họ tin vì thấy đúng giao diện thật của chương I và phần ghi chú phương pháp. Hành động chính là bấm "Vào học Đọc nốt". Hành động phụ là cài app ra màn hình chính.

FIRST VIEWPORT (390×844): Thanh trên có logo kèm chữ Maestro bên trái, nút "Vào học" bên phải. Khung chương trình viền đôi vàng chiếm phần còn lại: tiêu đề H1 "Tự học piano, từng chương một." cỡ khoảng 36px, câu dẫn 2 dòng, một nhánh dây leo làm đường kẻ trang trí. Mục "I · Đọc nốt · Allegretto · Đang mở" mở rộng sẵn, có hình khuông nhạc và phím vòm thật thu nhỏ, cùng nút chính "Vào học Đọc nốt" nằm trong vùng ngón cái. Mép dưới để lộ mục II.

FORM: Tờ chương trình (cấu trúc được bốc thăm dẫn đầu, số 5 trong danh sách 7 của tôi), chỉnh theo yêu cầu landing thuần và mở rộng được. seed:997a2d53e5cb3f38

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Phần còn lại của trang
1. Ghi chú chương trình (phương pháp): ba đoạn văn ngắn, mỗi đoạn kèm hình minh họa thật: khuông có 3 nốt mốc, chú giải lá/nụ/hoa của dây leo, thang tốc độ.
2. Đi cùng giáo trình: chỉnh dải nốt theo trang sách đang học.
3. Mang theo bên mình: cách cài PWA trên iPhone và Android; miễn phí, không tài khoản, chạy offline.
4. Kết trang: lời mời vào học, ghi nguồn font và Bravura.

Không bịa số liệu, nhận xét người dùng hay ngày ra mắt của các chương dự định.
