# ADR-001: Tech stack

- Trạng thái: **Accepted** (2026-12-10)
- Người quyết: AI (người dùng giao quyền chọn)

## Bối cảnh

Web app chạy tốt trên điện thoại và cài được như PWA. Một người dùng, không có backend, deploy tự động từ GitHub lên Vercel. Thứ khó nhất là vẽ khuông nhạc đúng chuẩn và tương tác mượt.

## Quyết định

| Phần | Chọn | Lý do |
|---|---|---|
| Build | **Vite** | Khởi động nhanh, ra file tĩnh, Vercel nhận diện sẵn |
| UI | **React + TypeScript** | Phổ biến, AI viết tốt, type giúp mô hình nốt khỏi lỗi |
| PWA | **vite-plugin-pwa** (Workbox) | Sinh manifest và service worker, hỗ trợ offline và nhắc cập nhật |
| Khuông nhạc | **SVG tự vẽ**, khóa nhạc lấy path từ Bravura (SMuFL, SIL OFL) | Chỉ cần 1 nốt trên 1 khuông. VexFlow nặng (~1 MB) và khó tùy biến hình ảnh |
| Style | **CSS thuần + custom properties (tokens)**, CSS Modules | Kiểm soát hoàn toàn hệ thiết kế, không phụ thuộc framework style |
| State | React state + một store nhỏ lưu vào localStorage | Dữ liệu nhỏ (dưới 100 KB), không cần IndexedDB ở v0.1 |
| Routing | Không dùng router lib ở v0.1 (2–3 màn) | Giữ bundle nhỏ. Thêm khi cần |
| Test | **Vitest** cho logic (mô hình nốt, chọn thẻ). Playwright sau | Logic nốt phải đúng 100% |
| Package | **pnpm** | Đã có trên máy |
| Deploy | GitHub → **Vercel** (Git integration, preview cho mỗi PR) | Người dùng tự nối một lần, xem `handoff/vercel.md` |

## Hệ quả

- Không có server, nên không có secret runtime nào. Vercel chỉ build `pnpm build` ra `dist/`.
- Muốn đồng bộ nhiều máy sau này thì cần một ADR mới (vd. Supabase).
- Phiên bản thư viện cụ thể chốt lúc scaffold, ghi trong `package.json`.
