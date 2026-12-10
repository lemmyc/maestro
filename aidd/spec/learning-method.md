# Phương pháp học

Mục tiêu: nhìn nốt là ra tên ngay, không phải đếm dòng từ dưới lên. Ba ý chính:

## 1. Nốt mốc (landmark notes)

Học thuộc thật chắc vài nốt mốc, rồi đọc các nốt khác bằng khoảng cách tới mốc gần nhất:

- **Sol4**: dòng 2 khóa sol (chỗ khóa sol cuộn quanh).
- **Fa3**: dòng 4 khóa fa (nằm giữa hai chấm của khóa fa).
- **Đô giữa (C4)**: dòng phụ dưới 1 của khóa sol, dòng phụ trên 1 của khóa fa.

Khi trả lời sai, app hiện nốt mốc gần nhất và khoảng cách tới nó (vd. "Sol mốc, lên 2 bậc → Si"). Như vậy mỗi lần sai cũng dạy lại một lần.

## 2. Lặp lại ngắt quãng và có trọng số

Mỗi **thẻ** là một cặp (khóa, bậc, dạng bài). Mỗi thẻ có:

- `box` 1–5 (kiểu hộp Leitner). Trả lời đúng và nhanh thì lên một hộp; đúng nhưng chậm thì giữ nguyên; sai thì về hộp 1.
- `avgMs`: thời gian trả lời trung bình động (EMA) của các lần đúng.
- `lastSeen`: thời điểm gặp gần nhất.

Chọn thẻ tiếp theo theo trọng số: hộp thấp, chậm và lâu chưa gặp thì nặng hơn. Không lặp lại đúng nốt vừa hiện ở câu ngay sau. Đây là heuristic đơn giản, đủ cho một bộ thẻ nhỏ (dưới 50 thẻ mỗi dạng bài). Nếu sau này thiếu thì xét FSRS.

## 3. Tốc độ là thước đo

- Ngưỡng **thành thạo** mặc định: đúng trong dưới 2 giây (chỉnh được).
- Một thẻ được tính là **thuộc** khi ở hộp 4 trở lên và `avgMs` dưới ngưỡng.
- Màn kết quả hiện nốt nào chậm nhất và sai nhiều nhất, không chỉ hiện điểm.

## Nhịp luyện

- Một lượt: 20 câu (chỉnh được 10/20/40), khoảng 2–3 phút.
- Câu sai được đưa lại trong cùng lượt sau 3–5 câu.
- Khi gần hết dải hiện tại đã thuộc, app *gợi ý* nới dải (thêm một bậc), không tự nới.

## Thứ tự gợi ý theo sách

Méthode Rose dạy khóa sol trước, khóa fa sau, mở dần từ quanh Đô giữa. Cách dùng app đi theo: luyện khóa sol trong dải sách đang dùng, tới khóa fa, rồi trộn hai khóa. Dải nốt cụ thể cho từng trang do người học tự chỉnh; app không chép nội dung sách.
