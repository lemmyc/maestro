# ADR-002: Font chữ

- Trạng thái: **Accepted** (2026-12-10)
- Người quyết: người dùng

## Bối cảnh

Hướng Belle Époque ban đầu dùng Alegreya. Người dùng chỉ định LINE Seed Sans. Kiểm tra bằng fontTools thì LINE Seed Sans v1.003 chỉ có 163 glyph Latin cơ bản và **thiếu toàn bộ 59 ký tự tiếng Việt** đã thử (kể cả ô, ê, Đ, ơ, ư).

## Quyết định

- **LINE Seed Sans** (Rg/Bd/XBd, woff2 khoảng 14KB mỗi file, SIL OFL): dùng cho tên app, chữ cái C–B và con số (class `.latin`).
- **Montserrat** (`@fontsource/montserrat`, subset latin + vietnamese, 400–700): dùng cho mọi chữ tiếng Việt, là font mặc định của `body`.
- Không trộn hai font trong cùng một từ.

## Hệ quả

- Tổng dung lượng font khoảng 120KB woff2, chỉ tải subset cần dùng.
- Khi thêm chữ Latin mới (vd. tên quãng tám "C4") thì gắn class `.latin`.
