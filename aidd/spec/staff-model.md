# Mô hình khuông nhạc

## Bậc (step)

Mỗi vị trí trên khuông là một **bậc** nguyên `s`, với `s = 0` là **dòng 1** (dòng dưới cùng). Bậc chẵn nằm trên dòng, bậc lẻ nằm ở khe.

| s | Vị trí | Khóa sol | Khóa fa |
|---|---|---|---|
| 12 | Dòng kẻ phụ trên 2 | Đô6 (C6) | Mi4 (E4) |
| 11 | Khe trên dòng phụ trên 1 | Si5 (B5) | Rê4 (D4) |
| 10 | Dòng kẻ phụ trên 1 | La5 (A5) | Đô4 (C4), **Đô giữa** |
| 9 | Khe trên dòng 5 | Sol5 (G5) | Si3 (B3) |
| 8 | Dòng 5 | Fa5 (F5) | La3 (A3) |
| 7 | Khe 4 | Mi5 (E5) | Sol3 (G3) |
| 6 | Dòng 4 | Rê5 (D5) | Fa3 (F3), **mốc khóa fa** |
| 5 | Khe 3 | Đô5 (C5) | Mi3 (E3) |
| 4 | Dòng 3 | Si4 (B4) | Rê3 (D3) |
| 3 | Khe 2 | La4 (A4) | Đô3 (C3) |
| 2 | Dòng 2 | Sol4 (G4), **mốc khóa sol** | Si2 (B2) |
| 1 | Khe 1 | Fa4 (F4) | La2 (A2) |
| 0 | Dòng 1 | Mi4 (E4) | Sol2 (G2) |
| -1 | Khe dưới dòng 1 | Rê4 (D4) | Fa2 (F2) |
| -2 | Dòng kẻ phụ dưới 1 | Đô4 (C4), **Đô giữa** | Mi2 (E2) |
| -3 | Khe dưới dòng phụ dưới 1 | Si3 (B3) | Rê2 (D2) |
| -4 | Dòng kẻ phụ dưới 2 | La3 (A3) | Đô2 (C2) |

Công thức: nốt = nốt gốc của khóa (dòng 1) cộng `s` bậc nốt trắng. Gốc khóa sol là Mi4, gốc khóa fa là Sol2. Số quãng tám theo chuẩn quốc tế (Đô giữa = C4). Méthode Rose bản tiếng Pháp gọi Đô giữa là Do3; app ghi rõ chữ "Đô giữa" để khỏi nhầm.

## Dòng kẻ phụ

- `s ≥ 10` và chẵn, hoặc `s ≤ -2` và chẵn: nốt nằm trên dòng kẻ phụ. Vẽ mọi dòng phụ từ khuông tới nốt.
- `s` lẻ ngoài khuông (`s ≥ 9` hoặc `s ≤ -1`): nốt ở khe. Chỉ vẽ các dòng phụ nằm giữa khuông và nốt (`s = 9` và `s = -1` không có dòng phụ nào).

## Tên vị trí (dạng bài "Vị trí nốt")

Đếm từ dưới lên: dòng 1–5, khe 1–4. Ngoài khuông dùng "dòng phụ trên/dưới N" và "khe trên dòng 5", "khe dưới dòng 1", "khe trên/dưới dòng phụ N".

## Dải nốt (cấu hình)

Mỗi khóa có `lowStep` và `highStep`. Các mức gợi ý:

| Mức | Khóa sol | Khóa fa |
|---|---|---|
| Trong khuông | s 0..8 | s 0..8 |
| Trong khuông và 2 khe sát | s -1..9 | s -1..9 |
| +1 dòng phụ | s -2..10 | s -2..10 |
| +2 dòng phụ | s -4..12 | s -4..12 |

Người học chỉnh tay được từng đầu dải. Mức mặc định chờ người học xác nhận dựa theo trang đang học (khoảng trang 20).

## Vẽ (SVG)

- Khoảng cách dòng là `gap`; cả khuông dùng đơn vị theo `gap` để co giãn được.
- Đầu nốt: hình elip nghiêng khoảng -20°, rộng ≈ 1.3·gap, cao ≈ gap. MVP dùng nốt tròn (không có đuôi) để chỉ còn đọc cao độ.
- Khóa sol và khóa fa: path SVG lấy từ font nhạc SMuFL (Bravura, giấy phép SIL OFL), nhúng sẵn làm path, không tải font khi chạy.
- Khóa sol cuộn quanh dòng 2. Hai chấm của khóa fa kẹp dòng 4.
