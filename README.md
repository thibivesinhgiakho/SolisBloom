# Solis Bloom — Website Từ Điển Ý Nghĩa & Câu Chuyện Các Loài Hoa

Website tĩnh chuẩn SEO (HTML5 + CSS3 + Vanilla JS — tải siêu nhanh, miễn phí hosting 100% trên **GitHub Pages**), đồng bộ nhận diện xanh rêu – hoa hướng dương may mắn với kênh Pinterest (`@solisbloomflora`), Threads và Instagram.

## 1. Các tính năng đã có sẵn trong bản Demo
- **Trang chủ (`index.html`):**
  - **Hero Vườn Hoa Hướng Dương 360° (WebGL thuần — không cần thư viện ngoài):** Nền xanh rêu chuyển mượt sang cánh đồng hướng dương nắng vàng; cho phép kéo chuột/vuốt tay xoay 360° ngắm cả khu vườn, bật chế độ **Toàn cảnh 360°** (có zoom con lăn), dừng/chạy tự xoay và chạm vào các **điểm nổi kể chuyện hoa 3D** xoay theo góc nhìn.
  - **Hệ thống họa tiết thực vật học toàn trang (`ornaments.js`):** Đường phân cách cành hoa – hướng dương mạ vàng, viền góc cổ điển trên thẻ nội dung, họa tiết khắc nét hoa chìm nền giấy kem và hiệu ứng hạt nắng lấp lánh nhẹ nhàng.
  - **Công cụ #1 — Tra cứu Hoa 12 Tháng Sinh:** Chọn nhanh Tháng 1 → Tháng 12 xem ý nghĩa, sự tích, khí chất và sao chép lời chúc sinh nhật.
  - **Công cụ #2 — Bộ lọc Chọn Hoa theo Cảm Xúc & Người Nhận:** Gợi ý 3 loài hoa phù hợp kèm câu viết thiệp mẫu (copy 1 chạm) & lưu ý tránh hiểu nhầm.
  - **Thư viện Hồ Sơ Loài Hoa:** Tìm kiếm + lọc theo 4 trụ cột nội dung.
  - Kết nối trực tiếp tới Pinterest, Threads & Instagram của **Solis Bloom**.
- **Trang bài viết SEO đầu tiên (`ho-so-loai-hoa/y-nghia-hoa-luu-ly.html`):**
  - Chuẩn checklist SEO 8 bước: Breadcrumb, bảng Hồ sơ nhanh, truyền thuyết, lời chúc copy nhanh, FAQ Accordion + JSON-LD Schema (`Article` & `FAQPage`), và thẻ lưu Pin Pinterest trực tiếp.

---

## 2. Cách đăng Website lên GitHub Pages miễn phí (5 phút)

1. Tạo một repository mới trên [GitHub](https://github.com/new) ở chế độ **Public** (ví dụ đặt tên: `solis-bloom`).
2. Tải toàn bộ file & thư mục bên trong `03_Ma_Nguon_Web/` lên nhánh `main` của repository đó (có thể kéo-thả trực tiếp bằng nút **Add file → Upload files** ngay trên web GitHub, hoặc dùng `git push`).
3. Vào **Settings → Pages** của repository:
   - Mục **Build and deployment → Source:** chọn `Deploy from a branch`.
   - Mục **Branch:** chọn `main` và thư mục `/ (root)` → bấm **Save**.
4. Chờ 1–2 phút, GitHub sẽ cấp link chạy thật miễn phí dạng `https://<ten-github>.github.io/solis-bloom/`.

---

## 3. Cách gắn tên miền riêng sau khi bạn mua miền (VD: `solisbloom.com`)

1. Tại trang quản lý DNS của nhà cung cấp tên miền (Cloudflare, Namecheap, Porkbun, MatBao…), thêm 4 bản ghi **A Record** trỏ `@` về IP của GitHub Pages:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
   - Và thêm 1 bản ghi **CNAME** cho `www` trỏ về `<ten-github>.github.io`.
2. Vào lại **Settings → Pages → Custom domain** trên GitHub, nhập tên miền của bạn (VD: `solisbloom.com`) → bấm **Save** và tích chọn **Enforce HTTPS** (chứng chỉ SSL xanh hoàn toàn miễn phí).
3. Cập nhật lại link tên miền thật trong `robots.txt` và `sitemap.xml`, sau đó gửi `sitemap.xml` lên **Google Search Console** và xác minh Website (**Claim Site**) trên Pinterest!
