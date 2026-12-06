# VN Defence Expo 2026 — Trung tâm Tiếng Anh Quốc phòng & Đối ngoại (Web & iOS PWA Offline)

Ứng dụng web tĩnh (chạy **100% offline**, không phụ thuộc CDN ngoài) phục vụ ôn luyện và tác nghiệp tiếng Anh tại **Triển lãm Quốc phòng quốc tế Việt Nam 2026** (10–13/12/2026, Sân bay Gia Lâm, Hà Nội).

## Nội dung & Tính năng nổi bật (Bản hoàn thiện v10 — Đầy đủ Giai đoạn 1, 2 & 3)
- **14 Kịch bản Mô phỏng Hội thoại (Role-play) có bộ lọc 4 vai trò**: bổ sung 4 kịch bản thực chiến chuyên sâu 2026 (`ATA Carnet & Vũ khí vô hiệu hóa / Tần số RF`, `Đàm phán B2B Chuyển giao công nghệ ToT / EUC / ILS-MRO`, `Nghi thức Quân hàm Hải quân OF-5 / Chuẩn tướng OF-6 & Đa văn hóa Halal/Đông Á`, `Xử lý cấp cứu dị ứng nặng, chuyển viện BV TWQĐ 108, báo Lãnh sự & niêm phong thẻ VIP`).
- **80 Câu Trắc nghiệm kiểm tra phân theo 4 Vai trò (mỗi vai trò 20 câu)**: `Sĩ quan Liên lạc & VIP (20)`, `Gian hàng & B2B (20)`, `Quầy Thông tin & SOS (20)`, `Quân sự, Đơn vị & Viết tắt (20)`, hỗ trợ chọn `10 câu / 20 câu / Toàn bộ bộ lọc`, lưu điểm cao nhất theo từng vai trò và nút **Nghe phát âm mẫu** ngay trên câu hỏi.
- **10 Đoạn Thuyết minh 30 giây (Elevator Pitch) — Khí tài Việt Nam 2026**: bao phủ toàn diện từ Tổng quan Expo 2026 đến `PTH-01`, `Xe tăng nhẹ T-1`, `XCB-01 & XTC-02`, `VCS-01 Trường Sơn`, `S-125-VT & Radar 3D`, `UAV / UUV`, `Z181 C-UAS & CMOS`, `STV-380/215 (Z111)` và `VR MiG-21 / SDR / Văn hóa Việt Nam gấm hoa`, kèm **minh họa kỹ thuật SVG**, thông số công khai, **lưu ý bảo mật**, từ khóa bấm nghe ngay, tốc độ `1.0x / 0.75x`, **Tập nói** và **Giơ thẻ**.
- **Minh họa & Chú thích nâng cao**: **Cấp hiệu Quân hàm trực quan SVG** cho 31 cấp bậc (VN + Hải quân + NATO OF-6 + VIP), **Sơ đồ Phân cấp Biên chế Quân đội 9 bậc kèm ký hiệu NATO APP-6**, **10 “Bẫy Phát âm” Quân sự – Đối ngoại** (`Colonel`, `Lieutenant US/UK`, `Army Corps`, `Attaché`, `ATA Carnet`...) và **Sơ đồ Mặt bằng Sân bay Gia Lâm 2026 chuẩn trục Đường băng 02/20 (Bắc–Nam)** với đầy đủ 7 phân khu chính thức (gồm Khu Trải nghiệm QP 11.000 m², Khán đài biểu diễn & 2 cổng vào/ra Tạ Đông Trung) kết nối 3 Quầy.
- **300 thuật ngữ chuyên ngành không trùng lặp** (16 chuyên ngành), **126 mẫu câu thực chiến**, **15 thẻ SOS**, **12 Thẻ Giơ màn hình 6 ngôn ngữ** (Nga, Trung, Pháp, Nhật, Hàn, Ả Rập RTL), **Chế độ Trực chiến 1 chạm (Live Field Mode)**, **Giơ thẻ Xoay ngược 180° + Quick Slate + Wake Lock**, **Sổ trực lọc theo Quầy & đồng bộ 8 Hotline sang 3 Quầy**, **Tìm kiếm toàn cục (`Ctrl+K`) nhảy thẳng tới mục gốc** (bao gồm Pitch, Bẫy phát âm, Đa văn hóa & 14 Role-play), và **Sao lưu / Khôi phục JSON (v10)**.


## Cách đưa lên GitHub Pages (3 bước)
1. Tạo một repository mới trên GitHub (ví dụ `vn-defence-expo-2026`).
2. Giải nén file ZIP và tải **toàn bộ các file/thư mục bên trong** (`index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`, `assets/`, `README.md`) lên nhánh `main` của repository.
3. Vào **Settings → Pages → Build and deployment → Source: Deploy from a branch**, chọn nhánh `main` và thư mục `/ (root)`, bấm **Save**. Sau khoảng 1 phút, ứng dụng sẽ hoạt động tại `https://<ten-tai-khoan>.github.io/<ten-repo>/`.

## Cách cài đặt như ứng dụng trên iPhone / iPad (iOS Offline)
1. Mở đường dẫn GitHub Pages bằng trình duyệt **Safari** trên iPhone/iPad (mở lần đầu khi có mạng để Service Worker lưu toàn bộ dữ liệu offline vào máy).
2. Chạm nút **Chia sẻ (Share)** ở thanh dưới cùng → chọn **Thêm vào MH chính (Add to Home Screen)** → bấm **Thêm**.
3. Biểu tượng **VN Defence 26** sẽ xuất hiện trên màn hình chính và mở toàn màn hình, hoạt động bình thường ngay cả khi mất mạng hoặc nghẽn 4G tại Sân bay Gia Lâm.
