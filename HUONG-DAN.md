# Website DNN Trading – bộ file tĩnh

## Cấu trúc

| File | Trang |
|---|---|
| `index.html` | Trang chủ |
| `control-huyet-hoc-5tp.html` | QC cho máy huyết học 5TP (9 sản phẩm, đầy đủ danh sách model) |
| `control-huyet-hoc-3tp.html` | QC cho máy huyết học 3TP (4 sản phẩm) |
| `tai-lieu.html` | Bản thông số (Assay Sheet) + 26 hướng dẫn sử dụng |
| `lich-sx.html` | Lịch sản xuất |
| `control-huyet-hoc-qc-program.html` | R&D QC Program – CBC-Monitor2 |
| `lien-he.html` | Liên hệ |
| `assets/style.css`, `assets/main.js`, `assets/logo.webp` | Giao diện, menu điện thoại, ô tìm theo model, logo |
| `.nojekyll` | Để GitHub Pages phục vụ file nguyên trạng (file ẩn, cứ để kèm) |

Mọi link giữa các trang là link tương đối: chạy được khi mở trên máy, trên GitHub Pages và trên bất kỳ hosting nào.

## Đưa lên GitHub Pages

1. Giải nén file zip.
2. Vào repository trên GitHub → **Add file → Upload files**.
3. Kéo **toàn bộ nội dung bên trong** thư mục đã giải nén vào (gồm các file `.html` và thư mục `assets`), **không** kéo cả thư mục ngoài cùng.
   - Nếu đã có `index.html` cũ, GitHub sẽ ghi đè bằng bản mới.
4. Bấm **Commit changes**.
5. **Settings → Pages → Branch: main / (root) → Save** (nếu chưa bật).
6. Sau 1–2 phút, mở `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

## Lưu ý: tài liệu PDF vẫn nằm trên web cũ

- **Bản thông số (Assay Sheet)** mở thư mục Google Drive → không phụ thuộc web cũ.
- **26 file Hướng dẫn sử dụng** và **Lịch SX (4827.pdf)** hiện vẫn link về file PDF trên hosting WordPress cũ (`dnntrading.shop/wp-content/...`).
  Nếu trỏ tên miền dnntrading.shop sang GitHub Pages hoặc tắt hosting cũ, các link này sẽ hỏng.
  Trước khi chuyển tên miền: tải các file PDF về, đưa vào một thư mục (ví dụ `tai-lieu/`) trong repository, rồi sửa link trong `tai-lieu.html` và `lich-sx.html`.

## Sửa nội dung

- Mở file `.html` bằng VS Code / Notepad và sửa chữ trực tiếp.
- Đổi màu nhấn: trong `assets/style.css`, sửa `--accent:#C8102E`.
- Ô "Tìm control theo model máy" tìm trong thuộc tính `data-search` của từng sản phẩm. Khi thêm model mới, thêm cả vào danh sách model và vào `data-search`.
