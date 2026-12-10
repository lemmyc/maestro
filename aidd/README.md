# AIDD: AI-Driven Development cho Maestro

Thư mục này là bộ nhớ của dự án: thứ gì AI hoặc người cần để tiếp tục mà không phải hỏi lại đều nằm ở đây. Code chỉ cho biết app *đang làm gì*. Thư mục này ghi *vì sao*, *định làm gì tiếp* và *đã học được gì*.

## Cấu trúc

| Đường dẫn | Chứa gì | Khi nào cập nhật |
|---|---|---|
| `spec/app-spec.md` | Spec chức năng: màn hình, luồng, tiêu chí chấp nhận | Khi thêm hoặc đổi tính năng, **trước** khi code |
| `spec/learning-method.md` | Phương pháp học: nốt mốc, lặp lại ngắt quãng, tốc độ | Khi đổi thuật toán luyện |
| `spec/staff-model.md` | Mô hình khuông nhạc: vị trí, dòng/khe, dải nốt | Khi đổi cách vẽ hoặc tính nốt |
| `design/design-plan.md` | Kế hoạch thiết kế: hướng hình ảnh, màn hình, quy tắc UX | Sau mỗi vòng chọn hoặc review thiết kế |
| `decisions/ADR-xxx-*.md` | Quyết định kiến trúc, mỗi file một quyết định | Khi chọn công nghệ hoặc cách làm khó đảo ngược |
| `roadmap.md` | Các mốc lớn và backlog | Đầu và cuối mỗi session |
| `improvements.md` | Nhật ký cải tiến: điều học được, việc nên làm khác đi | Cuối mỗi session (phần Retro) |
| `sessions/Sxxx-YYYY-MM-DD-*.md` | Biên bản từng session làm việc | Trong và cuối session |
| `handoff/` | Hướng dẫn việc người dùng tự làm (vd. Vercel) | Khi có việc cần bàn giao |

Ngoài thư mục này còn có `PRODUCT.md` ở gốc dự án: hồ sơ sản phẩm cho skill impeccable. `DESIGN.md` sẽ có sau khi xây xong giao diện đầu tiên.

## Vòng lặp mỗi session

1. **Mở đầu**: đọc `roadmap.md`, session gần nhất và `improvements.md`. Tạo file session mới từ `sessions/_template.md` với mục tiêu cụ thể.
2. **Spec trước, code sau**: tính năng mới phải có mặt trong `spec/` với tiêu chí chấp nhận rõ ràng.
3. **Làm từng bước nhỏ**: mỗi bước kết thúc bằng thứ chạy được và đã kiểm tra.
4. **Ghi quyết định**: chọn gì khó đảo ngược thì viết một ADR.
5. **Kết thúc**: ghi lại việc đã xong, việc dở dang và bước tiếp theo trong file session; thêm bài học vào `improvements.md`; cập nhật `roadmap.md`.

## Quy ước

- Tài liệu viết tiếng Việt. Code, tên biến và commit viết tiếng Anh.
- Session đánh số tăng dần: `S001`, `S002`, ...
- ADR đánh số tăng dần và không xóa. Quyết định bị thay thì đánh dấu `Superseded by ADR-xxx`.
