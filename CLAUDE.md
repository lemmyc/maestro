# Maestro

App tự học piano (PWA, ưu tiên điện thoại), bắt đầu bằng luyện đọc nốt khóa sol và khóa fa theo Méthode Rose.

## Đọc trước khi làm
1. `aidd/README.md`: cách làm việc theo session.
2. `aidd/roadmap.md` và file mới nhất trong `aidd/sessions/`.
3. `PRODUCT.md` (sản phẩm) và `aidd/design/design-plan.md` (thiết kế).
4. Đổi tính năng: sửa `aidd/spec/` trước rồi mới code.

## Lệnh
- `pnpm dev`: dev server (có `--host` để mở trên điện thoại cùng mạng Wi-Fi)
- `pnpm test`: unit test (Vitest)
- `pnpm typecheck` và `pnpm build`

## Quy ước
- Tài liệu viết tiếng Việt. Code và commit viết tiếng Anh.
- Chữ tiếng Việt dùng Montserrat (mặc định). Chữ Latin và con số dùng LINE Seed Sans qua class `.latin` (xem ADR-002).
- Màu và kích thước lấy từ token trong `src/styles/tokens.css`, không viết hex trực tiếp vào component.
- Màu riêng của từng nốt chỉ tô trên phím, không bao giờ tô lên khuông.
- Thiết kế đi theo hướng Belle Époque. Sửa giao diện thì đọc `.impeccable/surfaces/` trước.
