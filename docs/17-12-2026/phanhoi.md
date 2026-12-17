1. Nút thắt lớn nhất (~20 giây): Máy chủ web bị treo SSR khi mở trực tiếp link

Kết quả đo thực tế thời gian phản hồi (TTFB) trên tg.rausachtrangia.com:

Đường dẫn	Thời gian phản hồi	Dung lượng HTML
https://tg.rausachtrangia.com/	0,77 giây	nhẹ
https://tg.rausachtrangia.com/admin/dathang	> 15–20 giây	~369 KB
https://tg.rausachtrangia.com/admin/dathang/<id>	20,3 giây	369,5 KB
Khi bạn bấm link trực tiếp từ Excel, trình duyệt yêu cầu server render thẳng route /admin/dathang/<id>. Server đang bị treo chờ SSR (Server-Side Rendering) đúng ~20 giây trước khi trả HTML về cho trình duyệt.
(Ngược lại, nếu đã mở sẵn ERP rồi bấm chuyển trang trong web, Angular tự điều hướng ở trình duyệt nên không dính 20 giây này).
2. Nút thắt truy vấn dữ liệu hệ thống (~4–5 giây tiếp theo)

Do cấu hình route trong app.routes.ts đặt trang chi tiết :id làm route con của trang danh sách, nên mỗi lần mở link 1 đơn hàng, hệ thống phải gánh cả 2 trang cùng lúc với nhiều API gọi tuần tự (await nối đuôi nhau) và dư thừa:

Trang chi tiết (detaildathang.component.ts) phải chờ xong lần lượt 4 API nặng mới hiển thị bảng sản phẩm:
getAllNhacungcap({ pageSize: 99999 }) – tải toàn bộ NCC (đang bị lỗi HTTP 500 khi gọi không có phân trang hợp lệ)
getAllKho() – ~0,38 giây
getAllBanggia() – ~2,16 giây (118 KB) (tải toàn bộ bảng giá bán khách hàng dù đang mở đơn mua hàng NCC)
getAllSanpham({ pageSize: 99999 }) – ~0,41 giây (389 KB – toàn bộ >1.000 SP)
Trang danh sách nền (listdathang.component.ts) chạy song song:
POST /dathang/findby (tải danh sách đơn hôm nay) – ~1,04 giây (222 KB)
Gọi trùng lặp getAllNhacungcap() và getAllKho() thêm một lần nữa.

👉 Tổng cộng: ~20 giây chờ SSR trên server + ~4–5 giây tải dữ liệu tuần tự ở trình duyệt = ~25 giây cho mỗi lần nhấp link.

Đề xuất hướng xử lý
Để sửa triệt để trên hệ thống ERP (bên kỹ thuật):
Đảm bảo route /admin/** trên bản deploy tg.rausachtrangia.com chạy RenderMode.Client (tắt SSR cho trang admin — giảm ngay 20 giây).
Trong detaildathang.component.ts: hiển thị chi tiết đơn (getDathangByid) ngay lập tức trước, bỏ getAllBanggia() nếu không cần, dùng Promise.all thay vì await tuần tự và cache danh mục NCC/Kho/Sản phẩm để không gọi lặp lại.
Cách thao tác nhanh hơn ngay lúc này: Thay vì bấm mở nhiều tab mới liên tiếp từ Excel (mỗi tab đều bị dính 20s SSR), bạn có thể mở sẵn 1 tab /admin/dathang trên trình duyệt rồi tìm theo mã đơn (TGNCC-...) ngay trong trang đó.