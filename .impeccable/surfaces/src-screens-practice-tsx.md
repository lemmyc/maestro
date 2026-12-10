---
version: 1
slug: "src-screens-practice-tsx"
primary_target: "src/screens/Practice.tsx"
related_targets: []
---

# Surface: Màn Luyện (Practice)

Mode: Operate. Người học lớn tuổi tự học Méthode Rose, trên điện thoại, một tay, lượt ngắn 2–3 phút. Việc chính: nhìn nốt, bấm đáp án (tên nốt hoặc dòng/khe), nhận phản hồi ngay. Các trạng thái: đang hỏi, đúng, sai kèm giải thích, hết lượt.

Người dùng chọn sau 2 lần bốc lại, lý do: hai hướng đầu "cứng quá, không mềm mại như âm nhạc".

## Direction contract

THESIS: Mỗi câu hỏi là một bìa bản nhạc in đá Belle Époque (Paris khoảng 1900, cùng thời Méthode Rose): một nhánh dây leo Art Nouveau màu vàng nhũ uốn vào ôm lấy khuông nhạc. Không dùng lối quen của ngành: thẻ trắng giữa màn hình cộng lưới nút xanh dương.

OWN-WORLD: Nền hồng phấn in đá #F4E4E1, mực tím than #2F2A35, hồng đỏ son #B44C5E (thương hiệu, trạng thái sai), xanh xô thơm #7F9C83 (phím, trạng thái đúng), vàng nhũ #D9B26A (dây leo). Màu phẳng thật, không giả vân giấy. Chữ (người dùng chỉ định): LINE Seed Sans cho chữ Latin (tên app, chữ cái C–B, con số), Montserrat cho mọi chữ tiếng Việt. LINE Seed không có dấu tiếng Việt nên không trộn hai font trong một từ. Phím đáp án dạng vòm: đỉnh tròn, chân bo mềm. Theo yêu cầu người dùng, mỗi nốt có màu phấn riêng (Đô hồng #E9B8BE, Rê mơ #F0C9A4, Mi vàng bơ #EBD9A0, Fa xô thơm #BFD3BE, Sol xanh trời #B9CFE0, La oải hương #CFC3E3, Si mận #DDB7CC), chỉ tô trên phím, không bao giờ tô lên nốt trên khuông. Phím Dòng và phím Khe (dạng bài Vị trí) là hai nhóm hình dáng khác nhau: Dòng có một gạch ngang qua giữa vòm, Khe để trống. Khuông nhạc nét mực mảnh, đầu nốt elip nghiêng.

STORY: Mở app là thấy ngay một nốt trên khuông. Bấm đáp án. Đúng: phím phủ màu xô thơm, dây leo mọc thêm một lá, câu kế hiện ra. Sai: phím chọn bị gạch hồng son, phím đúng phủ xô thơm, một dòng giải thích theo nốt mốc, người học bấm Tiếp. Hết lượt: toàn bộ nhánh dây leo là bản tóm tắt buổi luyện.

FIRST VIEWPORT (390×844): Hàng trên cùng có chữ "Maestro" LINE Seed ExtraBold màu hồng son cỡ 28px bên trái, bộ đếm câu bên phải. Dòng dưới là dạng bài và khóa, chữ nghiêng xanh xô thơm. Dây leo vàng nhũ đi từ mép phải phía trên vòng xuống ngang giữa trái, mỗi câu mọc thêm một đốt. Khuông nhạc tràn ngang màn hình, cao khoảng 170px, ở khoảng 1/3 trên. Câu hỏi Montserrat 600 cỡ 22px. Bàn phím 4+3 phím vòm cao 74px nằm trong vùng ngón cái ở nửa dưới (thao tác chính). Dòng phản hồi ở đáy.

Signature interaction: dây leo là thanh tiến độ. Mỗi câu nối thêm một đốt: lá xô thơm cho câu đúng và nhanh, nụ vàng nhũ cho câu đúng mà chậm, hoa hồng son cho câu sai. Nét mọc dần (stroke-dashoffset) trong khoảng 300ms ease-out. Khi bật reduced-motion thì hiện ngay, không chạy hiệu ứng.

FORM: Hướng Belle Époque, ứng viên số 1 trong danh sách tự lập của lượt bốc lại 1 (thẻ IMPECCABLE’S PICK, người dùng chọn). seed:d367e080dfb8e74b

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Chưa quyết
- Bản tối cho buổi tối: chưa làm ở prototype.
- Bố cục phím cho dạng bài Vị trí khi dải nốt có dòng phụ.
