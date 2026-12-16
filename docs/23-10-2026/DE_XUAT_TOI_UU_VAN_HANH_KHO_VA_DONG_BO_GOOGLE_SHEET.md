# ĐỀ XUẤT GIẢI PHÁP TỐI ƯU HÓA VẬN HÀNH KHO VÀ ĐỒNG BỘ DỰ PHÒNG GOOGLE SHEET
**Dự án:** Hệ thống Quản trị & Vận hành Rau Sạch Trần Gia  
**Ngày lập:** 23/10/2026  
**Trạng thái:** Bản đề xuất phương án kiến trúc (Chờ phê duyệt trước khi triển khai)

---

## I. TỔNG QUAN & BỐI CẢNH SỰ CỐ CA SÁNG

### 1. Đặc thù vận hành của kho Rau Sạch Trần Gia
- **Khung giờ cao điểm (00h00 – 06h30 sáng):**
  - Khách hàng (nhà hàng, bếp ăn, siêu thị) hoàn tất chốt đơn hàng ngày (trung bình 150 - 200+ đơn, hàng ngàn dòng sản phẩm tươi sống).
  - Nhà cung cấp (NCC) giao hàng về kho tập trung lúc 02h00 - 04h00 sáng.
  - Tổ kho thực hiện: Kiểm đếm nhập hàng -> Cân chia hàng theo từng sọt/túi -> In hàng loạt phiếu giao hàng / phiếu xuất kho.
  - 05h30 - 06h30 sáng: Toàn bộ lái xe bốc hàng lên xe tải/xe máy để xuất bến giao hàng.
- **Tính chất bắt buộc:** Hàng rau củ quả là mặt hàng tươi sống, hạn giao hàng cực kỳ khắt khe (phải có mặt trước giờ mở cửa bếp ăn). Mọi sự chậm trễ trong khâu in phiếu hoặc chia hàng đều dẫn đến nguy cơ vỡ tiến độ giao, khách từ chối nhận hàng và phát sinh thiệt hại lớn.

### 2. Điểm nghẽn rủi ro của hệ thống hiện tại
- Toàn bộ hoạt động kho đang phụ thuộc **100% vào Cloud VPS (`180.93.3.104`)** và đường truyền cáp quang Internet tại kho.
- **Hệ quả khi xảy ra sự cố:**
  - Nếu Cloud VPS bị quá tải (CPU/RAM/DB Connection nghẽn do nhiều máy cùng xuất báo cáo và in ấn) HOẶC đường truyền Internet tại kho gặp trục trặc (đứt cáp quang, modem treo, nhà mạng chập chờn):
  - **Toàn bộ kho bị tê liệt:** Không xem được danh sách đơn, không biết số lượng từng loại rau cần chia, không in được phiếu giao hàng cho tài xế.

---

## II. ĐỀ XUẤT 1: HỆ THỐNG EDGE NODE CHẠY NỘI BỘ TẠI KHO (LOCAL-FIRST OFFLINE PROCESSING)

### 1. Ý tưởng cốt lõi
Đặt 1 máy tính làm **Edge Server nội bộ** ngay tại văn phòng kho. Toàn bộ máy tính chia hàng, máy cân và máy in hóa đơn/phiếu giao hàng tại kho kết nối trực tiếp với máy này qua mạng LAN nội bộ (tốc độ Gigabit, phản hồi tức thì < 5ms).

```
 [ Khách hàng / Quản lý từ xa ]
              │
              ▼
   ┌──────────────────────┐
   │   Cloud Server VPS   │  (180.93.3.104)
   │  Postgres + Backend  │
   └──────────┬───────────┘
              │  ▲
   Internet   │  │  Background Sync Service (2 chiều)
              ▼  │
   ┌──────────────────────┐
   │  Edge Server Tại Kho │  (Chạy Mini PC / Máy bàn LAN: 192.168.1.200)
   │  Postgres + Backend  │
   └──────────┬───────────┘
              │
   Mạng LAN   ├───────────────┬───────────────┐
              ▼               ▼               ▼
        [ Máy Cân / Kho ] [ Máy Soạn Đơn ] [ Máy In Phiếu LAN ]
```

### 2. Cấu hình phần cứng đề xuất
- **Thiết bị:** 1 máy tính để bàn hoặc Mini PC (Intel Core i5 thế hệ 10 trở lên hoặc AMD Ryzen 5, RAM 16GB - 32GB, ổ SSD NVMe 512GB).
- **Bộ lưu điện (UPS):** 1 bộ lưu điện nhỏ (khoảng 1.000VA - 1.500VA) đảm bảo mất điện lưới kho vẫn chạy được 30-45 phút để in nốt các đơn quan trọng.

### 3. Cơ chế đồng bộ dữ liệu hai chiều (Bidirectional Sync)
1. **Chiều Kéo (Cloud -> Local Kho):**
   - Từ 21h00 đến 03h00 sáng, một tiến trình chạy nền liên tục kéo các đơn hàng mới tạo, đơn cập nhật và thông tin NCC từ Cloud về database nội bộ tại kho (qua API polling mỗi 30 giây hoặc Postgres Logical Replication).
   - Đến 03h00 sáng, 100% dữ liệu đơn hàng cần xử lý trong ngày đã nằm trọn vẹn tại bộ nhớ máy chủ nội bộ.
2. **Xử lý độc lập tại kho:**
   - Trong suốt ca làm việc (03h00 - 06h30 sáng), nhân viên kho truy cập địa chỉ nội bộ: `http://192.168.1.200:4301`.
   - Mọi thao tác: Tra cứu đơn, cân hàng thực tế, in hàng loạt phiếu xuất kho gửi trực tiếp lệnh in tới máy in LAN trong chớp mắt.
   - **Hoàn toàn không cần Internet:** Kể cả khi cáp quang bị đứt hoặc Cloud VPS tắt ngúm, kho vẫn chạy 100% công suất.
3. **Chiều Đẩy (Local Kho -> Cloud):**
   - Số lượng thực giao, giờ in phiếu, trạng thái đơn "Đã giao / Đang giao" được lưu tại kho.
   - Background worker đẩy dữ liệu này lên Cloud VPS khi có mạng Internet. Nếu mất mạng, hệ thống tự động lưu vào hàng đợi (Queue) và đồng bộ trả lời ngay khi mạng khôi phục.

### 4. Đánh giá Ưu & Nhược điểm
- **Ưu điểm:**
  - Tối ưu hiệu năng tuyệt đối: Thao tác in phiếu tức thì, không có độ trễ mạng.
  - Bảo vệ quy trình cốt lõi của kho khỏi bất kỳ sự cố hạ tầng Internet bên ngoài.
- **Nhược điểm:**
  - Cần chuẩn bị 1 máy tính chuyên dụng tại kho và thiết lập mạng LAN cố định.

---

## III. ĐỀ XUẤT 2: KÊNH DỰ PHÒNG & ĐIỀU PHỐI GOOGLE SHEET (REAL-TIME LIVE-SYNC)

Dự án hiện tại đã tích hợp sẵn thư viện `googleapis` trong backend NestJS. Giải pháp này biến Google Sheet thành một **bảng điều phối trực quan, mở được trên mọi thiết bị và đóng vai trò phao cứu sinh 99.99%**.

### 1. Kiến trúc luồng đồng bộ
- **Đồng bộ tự động (Auto-Sync Service):**
  - Backend NestJS kích hoạt service đồng bộ mỗi khi có đơn hàng mới / đơn thay đổi (hoặc theo chu kỳ 1 - 2 phút/lần).
  - Sử dụng Service Account (Google Service Account đã có sẵn cấu hình OAuth/Drive) để ghi dữ liệu trực tiếp vào Google Spreadsheet Master.
- **Khả năng truy cập:**
  - Mọi nhân viên điều phối, quản lý kho, tài xế đều có thể mở file trên điện thoại (qua 3G/4G), máy tính bảng hoặc máy tính mà không cần truy cập vào web server nội bộ.

```
 [ Database Postgres ]
          │
          ▼ (Event Trigger / Cron 1 phút)
 [ Google Sheets Sync Service ] (NestJS + googleapis)
          │
          ▼ (Google Sheets API v4)
 ┌──────────────────────────────────────────────────────────────┐
 │               GOOGLE SPREADSHEET VẬN HÀNH KHO                │
 ├──────────────────────────────────────────────────────────────┤
 │  [Tab 1] TỔNG HỢP CHIA HÀNG THEO RAU (Tổ soạn hàng)         │
 │  [Tab 2] CHI TIẾT ĐƠN HÀNG & PHÂN TUYẾN XE (Tài xế/Giao nhận)│
 │  [Tab 3] FORM IN PHIẾU GIAO HÀNG TỰ ĐỘNG (Template in nhanh) │
 │  [Tab 4] CẬP NHẬT THỰC XUẤT & ĐỒNG BỘ NGƯỢC (Reverse Sync)   │
 └──────────────────────────────────────────────────────────────┘
```

### 2. Chi tiết 4 Tab mẫu chuẩn hóa theo quy trình kho

#### Tab 1: "TỔNG HỢP CHIA HÀNG THEO RAU" (Tổ soạn hàng)
- Bảng tự động gộp toàn bộ đơn trong ngày theo từng mặt hàng rau củ quả:
  | STT | Mã SP | Tên Sản Phẩm | ĐVT | Tổng Khách Đặt | SL Đã Đặt NCC | Tồn Kho | Ghi Chú Chia Hàng |
  | :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
  | 1 | I100260 | Đậu hủ miếng trắng | Miếng | 310.00 | 310.00 | 0.00 | Chia theo sọt |
  | 2 | I100008 | Bắp mỹ trái (Loại 1) | Trái | 271.00 | 500.00 | 851.00 | Đủ hàng |
  | 3 | I100207 | Xà lách lolo xanh | Kg | 192.50 | 185.00 | 85.45 | Ưu tiên đơn A, B |
- **Lợi ích:** Nhân viên chia hàng chỉ cần mở đúng 1 tab này là biết ngay tổng lượng hàng về và cân chia cho các đơn, không phải lật từng đơn hàng.

#### Tab 2: "DANH SÁCH ĐƠN & PHÂN TUYẾN GIAO HÀNG" (Điều phối & Tài xế)
- Danh sách đơn hàng được sắp xếp theo tuyến xe hoặc mã đơn:
  | Mã Đơn | Tên Khách Hàng / Điểm Giao | Tuyến Xe / Tài Xế | Số Kiện/Sọt | Tổng Tiền | Trạng Thái Đơn | Ghi Chú Giao |
  | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
  | DH2610-001 | Nhà Hàng Sen Vàng | Tuyến 1 (Anh Ba) | 4 | 2.450.000 | Đã gom đủ | Giao trước 6h |
- **Lợi ích:** Tài xế nhìn vào đây để kiểm đủ số sọt hàng trước khi ký biên bản xuất kho.

#### Tab 3: "FORM IN PHIẾU GIAO HÀNG DỰ PHÒNG" (Template in nhanh)
- Thiết kế sẵn một phôi Phiếu Giao Hàng chuẩn chỉnh (có sẵn tiêu đề CÔNG TY TNHH RAU SẠCH TRẦN GIA, địa chỉ, hotline, bảng danh sách mặt hàng, chữ ký người nhận/giao).
- Sử dụng công thức `=VLOOKUP` hoặc Google Apps Script:
  - Nhân viên chỉ cần **chọn Mã Đơn Hàng từ Dropdown (Menu thả xuống)**.
  - Toàn bộ danh sách sản phẩm, số lượng, đơn giá, tổng tiền của đơn đó tự động điền đầy đủ vào form.
  - Nhấn `Ctrl + P` (In) -> Xuất ra máy in hoặc lưu PDF trong 2 giây.

#### Tab 4: "CẬP NHẬT THỰC XUẤT & ĐỒNG BỘ NGƯỢC (REVERSE SYNC)"
- Dành cho trường hợp sự cố kéo dài, nhân viên kho ghi nhận số lượng thực xuất ngay trên Sheet:
  | Mã Đơn | Mã SP | Tên SP | SL Khách Đặt | SL Thực Giao | Ghi Chú Lý Do | Cờ Đã Đồng Bộ |
- Khi server online trở lại, một script kiểm tra các dòng chưa đồng bộ (`Cờ = FALSE`) và tự động cập nhật số lượng thực tế này vào database Postgres, đảm bảo số liệu kế toán không bị lệch.

---

## IV. BẢNG SO SÁNH TRỰC QUAN 2 GIẢI PHÁP

| Tiêu chí so sánh | Giải pháp 1: Edge Node Nội Bộ tại Kho | Giải pháp 2: Đồng bộ Google Sheet |
| :--- | :--- | :--- |
| **Khả năng hoạt động khi sập Cloud VPS** | Hoạt động bình thường 100% | Hoạt động bình thường 100% |
| **Khả năng hoạt động khi mất mạng Internet** | **Hoàn toàn độc lập** (dùng mạng LAN nội bộ) | Cần Internet (nhưng bật 4G trên điện thoại là xem được ngay) |
| **Tốc độ in ấn hàng loạt** | Cực nhanh (lệnh in nội bộ mạng dây LAN) | Trung bình (in từng phiếu qua trình duyệt Google Sheet) |
| **Chi phí & Phần cứng** | Cần 1 máy tính để bàn/Mini PC tại kho | **Không tốn chi phí phần cứng mới** |
| **Thời gian triển khai** | 1 - 2 ngày (cài đặt Docker & mạng LAN) | **Nhanh chóng (khoảng 0.5 - 1 ngày làm việc)** |
| **Giao diện thao tác** | Giao diện Web App chuyên nghiệp | Giao diện bảng tính Excel/Google Sheet thân thuộc |

---

## V. ĐỀ XUẤT LỘ TRÌNH TRIỂN KHAI KHUYẾN NGHỊ (MÔ HÌNH KẾT HỢP HYBRID)

Để đảm bảo an toàn tuyệt đối và có phương án cứu cánh ngay lập tức:

1. **Bước 1 (Triển khai ngay làm "Phao cứu sinh"): Kích hoạt Giải pháp 2 (Google Sheet Live-Sync)**
   - Xây dựng module tự động xuất đơn hàng sang Google Spreadsheet Master.
   - Thiết lập sẵn 3 Tab: Tổng hợp chia rau, Danh sách đơn theo tuyến, và Form in phiếu tự động.
   - Ngay sau bước này, nếu server có bất kỳ sự cố nào, kho chỉ cần mở Google Sheet là tiếp tục công việc ngay.
2. **Bước 2 (Nâng cấp bền vững dài hạn): Cấu hình Giải pháp 1 (Edge Node tại kho)**
   - Chuẩn bị 1 máy tính tại kho, thiết lập bản sao container và đồng bộ định kỳ với Cloud.
   - Đảm bảo độc lập hoàn toàn, không sợ rủi ro đứt cáp quang biển hay mất mạng diện rộng.

---

> [!NOTE]
> **Ghi chú tuân thủ:** Tài liệu này được tạo và lưu trữ theo yêu cầu của Quản trị viên để làm căn cứ đánh giá. Toàn bộ mã nguồn và cấu hình hệ thống hiện tại được giữ nguyên, không có bất kỳ can thiệp nào cho đến khi có chỉ thị chính thức.
