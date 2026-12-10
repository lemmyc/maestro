# Spec ứng dụng (MVP v0.1: Luyện đọc nốt)

> Nguồn sự thật cho tính năng. Đổi spec ở đây trước khi đổi code.
> Liên quan: [staff-model.md](staff-model.md), [learning-method.md](learning-method.md), [../../PRODUCT.md](../../PRODUCT.md)

## Phạm vi MVP

| # | Tính năng | Ưu tiên |
|---|---|---|
| F1 | Màn luyện: hiện 1 nốt trên khuông, bấm đáp án, chấm ngay | Must |
| F2 | Dạng bài **Tên nốt** (7 nút Đô…Si, có chữ cái C…B nhỏ) | Must |
| F3 | Dạng bài **Vị trí nốt** (dòng/khe, kể cả dòng phụ) | Must |
| F4 | Chọn khóa: Sol / Fa / Trộn | Must |
| F5 | Cấu hình dải nốt cho từng khóa, có mức gợi ý | Must |
| F6 | Phản hồi khi sai: đáp án đúng, nốt mốc gần nhất, vị trí trên phím đàn | Must |
| F7 | Kết quả cuối lượt: số câu đúng, thời gian TB, các nốt yếu | Must |
| F8 | Lưu tiến độ trên máy, chọn câu theo lặp lại ngắt quãng | Must |
| F9 | PWA: cài ra màn hình chính, chạy offline | Must |
| F10 | Màn tiến độ: bản đồ thành thạo từng nốt | Should |
| F11 | Rung nhẹ khi trả lời (Vibration API, tắt được) | Could |

Ngoài phạm vi v0.1: thăng/giáng, nhịp, micro/MIDI, tài khoản, đồng bộ.

## Màn hình

0. **Trang chủ** (`/`): landing giới thiệu kèm danh sách chương, lấy từ `src/content/chapters.ts`.
1. **Luyện đọc nốt** (`/doc-not`): mở ra là vào luyện ngay với cấu hình gần nhất.
2. **Kết quả** (cuối lượt): tóm tắt, nút "Luyện tiếp", nút "Luyện nốt yếu".
3. **Cài đặt luyện** (sheet trượt từ dưới lên, mở từ màn Luyện): dạng bài, khóa, dải nốt, số câu, ngưỡng tốc độ.
4. **Tiến độ** (`/progress`, Should): bản đồ nốt theo mức thuộc.

## Tiêu chí chấp nhận

### F1, F2: Luyện tên nốt
- Mở app thì thấy ngay khuông có khóa và một nốt. Đồng hồ bắt đầu chạy khi nốt hiện ra.
- Bấm đúng: nút sáng trạng thái đúng (màu + biểu tượng ✓, không chỉ dùng màu), khoảng 400 ms sau sang câu kế.
- Bấm sai: nút chọn báo sai, nút đúng được làm nổi, hiện panel phản hồi F6; người học tự bấm "Tiếp".
- Đáp án có dạng `Đô` kèm `C` nhỏ.

### F3: Vị trí nốt
- Nút trả lời gồm Dòng 1–5 và Khe 1–4. Khi dải nốt có dòng phụ thì thêm nhóm "Phụ trên / Phụ dưới" (cách bố trí chốt trong vòng thiết kế).
- Chấm giống F1.

### F4, F5: Khóa và dải nốt
- Ở chế độ Trộn, mỗi câu chọn ngẫu nhiên khóa sol hoặc khóa fa, mỗi khóa dùng dải riêng của nó.
- Chỉnh dải bằng cách chọn nốt thấp nhất và cao nhất trên một khuông xem trước. Dải không được rỗng.
- Đổi cấu hình thì giữ nguyên tiến độ của các thẻ cũ.

### F6: Phản hồi khi sai
- Hiện tên đúng, tên vị trí (vd. "Dòng 3"), nốt mốc gần nhất và số bậc, và phím được tô trên bàn phím mini 2 quãng tám.

### F8: Lưu trữ
- Tắt app mở lại vẫn còn tiến độ và cấu hình. Không cần mạng.

### F9: PWA
- Lighthouse báo installable. Chạy offline sau lần tải đầu. Có icon và splash.

## Dữ liệu (lưu trên máy)

```ts
type Clef = 'treble' | 'bass';
type Drill = 'name' | 'position';
interface Card { clef: Clef; step: number; drill: Drill; box: 1|2|3|4|5; avgMs: number | null; seen: number; correct: number; lastSeen: number }
interface Settings { drill: Drill; clefMode: Clef | 'mixed'; range: Record<Clef, { low: number; high: number }>; sessionLength: 10|20|40; fluentMs: number; haptics: boolean }
interface SessionLog { at: number; drill: Drill; clefMode: string; total: number; correct: number; avgMs: number }
```

Key lưu: `maestro:v1:*`. Có số version để migrate.
