# Vercel

**Trạng thái:** đã nối xong (S002, 2026-12-10).

- Production: https://maestro-eta-puce.vercel.app
- Project Vercel: `maestro` (tài khoản `lemmyc`), nối Git với repo `lemmyc/maestro` (public).
- Mỗi lần push lên `main`, Vercel tự deploy production. Mỗi PR có một bản preview.
- Vercel tự nhận Vite: build `pnpm build`, output `dist`.
- `vercel.json` rewrite mọi đường dẫn (trừ `assets/` và favicon) về `index.html` để router phía client chạy được `/doc-not`.

## Bí mật và file cục bộ

- `vercel link` tạo `.vercel/` (projectId, orgId) và `.env.local` (`VERCEL_OIDC_TOKEN`, hết hạn sau khoảng 12 giờ). Cả hai đều nằm trong `.gitignore` (`.vercel`, `.env*`, `*.local`). Không bao giờ commit chúng.
- Repo không cần secret nào để build.

## Lệnh hay dùng (CLI đã cài global)

- `vercel deploy --prod`: deploy thủ công từ máy, ít khi cần vì đã có Git integration.
- `vercel env pull`: làm mới `.env.local` khi token hết hạn (chỉ cần nếu dùng tính năng cần token).
- `vercel ls`: xem các lần deploy.

## Sau này

- Settings → Domains: đổi tên miền cho dễ nhớ.
- Khi làm PWA: thêm header `Cache-Control: no-cache` cho `sw.js` trong `vercel.json`.
- Mở URL trên điện thoại → Chia sẻ → "Thêm vào màn hình chính".
