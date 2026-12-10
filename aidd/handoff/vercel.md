# Bàn giao: nối Vercel (người dùng tự làm, một lần)

Máy chưa cài Vercel CLI và chưa có token, nên dùng **Vercel Git Integration**: mỗi lần push lên `main` Vercel tự deploy production, mỗi PR có một bản preview. Không cần secret nào trong repo.

## Các bước

1. Vào https://vercel.com/new và đăng nhập bằng GitHub.
2. **Import Git Repository** → chọn repo `lemmyc/maestro` (private) (nếu không thấy repo, cấp quyền cho Vercel GitHub App tại "Adjust GitHub App Permissions").
3. Vercel tự nhận Vite. Kiểm tra lại:
   - Framework Preset: **Vite**
   - Build Command: `pnpm build`
   - Output Directory: `dist`
   - Install Command: `pnpm install`
4. Bấm **Deploy**.
5. (Tùy chọn) Settings → Domains: đổi tên miền `*.vercel.app` cho dễ nhớ.

## Sau khi nối xong

- Gửi lại URL production để ghi vào `aidd/roadmap.md` và README.
- Mở URL trên điện thoại → Chia sẻ → "Thêm vào màn hình chính" để cài PWA.

## Ghi chú

- `vercel.json` trong repo sẽ đặt header cache cho service worker (`sw.js` không cache) để PWA cập nhật đúng.
- Lúc nào muốn deploy từ terminal thì: `pnpm add -g vercel` rồi `vercel login`.
