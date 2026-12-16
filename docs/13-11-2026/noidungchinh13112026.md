# Nội dung công việc 13/11/2026

## Cập nhật cấu hình mặc định khi tạo mới Khách Hàng

Theo yêu cầu cấu hình trên giao diện chi tiết khách hàng khi tạo mới:

| Cấu hình | Trạng thái mặc định | Mô tả |
| :--- | :---: | :--- |
| **Hiện Giá** (`hiengia`) | **BẬT (true)** | Mặc định hiển thị giá cho khách hàng |
| **Hiện Tên Sản Phẩm 2** (`istitle2`) | **TẮT (false)** | Mặc định không bật tên sản phẩm 2 |
| **Sử dụng phiếu giao hàng 2** (`isPhieugiao2`) | **BẬT (true)** | Mặc định sử dụng mẫu phiếu giao hàng 2 (Công ty Cổ phần) |
| **Hiện VAT** (`isshowvat`) | **BẬT (true)** | Mặc định hiển thị thuế VAT |

### Các file đã cập nhật:
1. `frontend/src/app/admin/khachhang/detailkhachhang/detailkhachhang.component.ts`:
   - Khi `id === 'new'`, khởi tạo `DetailKhachhang` với:
     ```ts
     {
       loaikh: 'khachsi',
       isActive: true,
       hiengia: true,
       istitle2: false,
       isPhieugiao2: true,
       isshowvat: true,
     }
     ```
   - Reset `selectedBanggia` về `null`.
2. `frontend/src/app/admin/khachhang/khachhang-graphql.service.ts`:
   - Bổ sung fallback mặc định trong `createKhachhang`: `hiengia ?? true`, `istitle2 ?? false`, `isPhieugiao2 ?? true`, `isshowvat ?? true`.
3. `api/src/graphql/types/khachhang.types.ts`:
   - Cập nhật `CreateKhachhangInput` với `defaultValue: true` cho `hiengia` và `isPhieugiao2`.
4. `api/src/khachhang/khachhang.service.ts`:
   - Cập nhật hàm `create`: gán mặc định `hiengia: true`, `isPhieugiao2: true`, `isshowvat: true`, `istitle2: false`.
5. `api/prisma/schema.prisma`:
   - Cập nhật `@default(true)` cho `hiengia` và `isPhieugiao2`.


## Tìm kiếm nhà cung cấp tìm không dấu
- Nâng cấp tiện ích `removeVietnameseAccents` trong `frontend/src/app/shared/utils/texttransfer.utils.ts` để xử lý triệt để cả ký tự `Đ` và `đ`.
- Cấu hình custom `filterPredicate` cho `MatTableDataSource` trong `frontend/src/app/admin/nhacungcap/listnhacungcap/listnhacungcap.ts`: loại bỏ dấu tiếng Việt khi so sánh tên, mã, sdt, địa chỉ...
- Cập nhật tìm kiếm nhà cung cấp trong đơn đặt hàng `frontend/src/app/admin/dathang/detaildathang/detaildathang.component.ts` và `frontend/src/app/admin/dathang/listdathang/listdathang.component.ts`.
- Cập nhật tìm kiếm NCC trong chi tiết sản phẩm `frontend/src/app/admin/sanpham/detailsanpham/detailsanpham.component.ts`.

## Thêm món vào đặt hàng không sort trong quá trình thêm, lưu lại mới sort
- File cập nhật: `frontend/src/app/admin/dathang/detaildathang/detaildathang.component.ts`:
  - Trong hàm `ApplyFilterColum`: Bỏ lệnh tự động sort `this.dataSource.data.sort((a, b) => a.order - b.order)` khi người dùng chọn/áp dụng món mới, giữ nguyên vị trí món vừa chọn ở cuối bảng để người dùng dễ theo dõi và nhập số lượng.
  - Trong hàm `prepareDathangData` và `createDathang`: Thực hiện sort danh sách sản phẩm theo `(a.order || 0) - (b.order || 0)` ngay trước khi lưu đơn lên hệ thống.
  - Tối ưu hàm tìm dòng `UpdateValue`/`UpdateBlurValue` theo cả `element.id` và `order`.
