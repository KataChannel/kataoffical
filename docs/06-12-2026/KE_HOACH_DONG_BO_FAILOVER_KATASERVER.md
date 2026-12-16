# Kế Hoạch Đồng Bộ, Dự Phòng (Failover/Failback) & Triển Khai Nội Bộ Kataserver

**Ngày tổng hợp:** `06/12/2026`  
**Phạm vi:** Hệ thống `rausachfinal` — Server chính `rausachfinal-180.93.3.104` (VPS) và Server dự phòng nội bộ `kataserver-192.168.1.11` (LAN).

---

## 1. Hiện trạng đã triển khai ngày 06/12/2026

### 1.1. Triển khai `bun dev` → Option `16` lên `kataserver-192.168.1.11`
Đã hoàn tất triển khai độc lập cho `kataserver-192.168.1.11`, **không ảnh hưởng** tới VPS `180.93.3.104` và các dịch vụ khác trên `192.168.1.11`:
- **Reverse Proxy nội bộ trong Docker (`frontend/src/server.ts`):**
  - `/api-proxy/*` → chuyển tiếp nội bộ tới `INTERNAL_API_URL` (`http://rausach-backend:3331`)
  - `/media-proxy/*` → chuyển tiếp nội bộ tới `INTERNAL_MINIO_URL` (`http://rausach-minio:9000`)
  - Chỉ kích hoạt khi có biến môi trường tương ứng (VPS cũ không đặt biến này nên hành vi giữ nguyên 100%).
- **File cấu hình riêng cho Kataserver (`docker-compose.kataserver.yml`):**
  - `rausach-backend` đóng hoàn toàn cổng ra ngoài (`expose: 3331`, không expose `53331`).
  - `rausach-frontend` mở cổng `54301:4301`.
  - Dùng các base image đã có sẵn trên `192.168.1.11` (`postgres:16-alpine`, `redis:7.4-alpine`, `minio/minio:RELEASE.2024-08-26T15-33-07Z`) để không cần pull và tiết kiệm dung lượng.
- **Script triển khai (`scripts/deploy_kataserver.sh`) & menu (`run_dev.sh` option `16`):**
  - Có `trap` tự khôi phục `api/.env` và `environment*.ts` ở máy local.
  - Có SSH `ControlMaster` + tự động thử lại 3 lần chống rớt gói LAN/Wi-Fi.
  - Tự tạo tag `:stable` để rollback, giữ tối đa 2 gói `.tar.gz` tại `/home/kata/backups/rausachfinal/`.
- **Trạng thái hiện tại của `kataserver-192.168.1.11`:**
  - 5 container (`rausach-frontend`, `rausach-backend`, `rausach-postgres`, `rausach-redis`, `rausach-minio`) đã chạy ổn định tại `http://192.168.1.11:54301`.
  - DB `rausachfinal` trên `192.168.1.11` hiện **đang trống** (chưa nạp dữ liệu từ backup/replication).
  - Các dịch vụ khác trên `192.168.1.11` (`rausachtrangia-prod-*`, `ghttech-*`, `affiliate-*`, `game-*`, `cloudflare-tunnel`...) không bị ảnh hưởng; RAM còn trống ~`9.1Gi`, ổ đĩa còn trống `36G`.

### 1.2. Cấu hình đăng nhập Gmail (Google OAuth2) khi dùng `/api-proxy`
- Luồng Google OAuth2 dùng `SERVER_URL/auth/google/callback` và redirect về `BASE_URL/login?token=...`.
- **Nếu truy cập qua domain HTTPS** (gắn `https://tg.rausachtrangia.com` hoặc subdomain phụ qua `cloudflare-tunnel` về `192.168.1.11:54301`):
  - Đặt `BASE_URL=https://tg.rausachtrangia.com` và `SERVER_URL=https://tg.rausachtrangia.com/api-proxy`.
  - Vào **Google Cloud Console** → OAuth 2.0 Client → **thêm mới** vào *Authorized redirect URIs*:
    `https://tg.rausachtrangia.com/api-proxy/auth/google/callback` (vẫn giữ nguyên URI cũ `https://apitg.rausachtrangia.com/auth/google/callback`).
- **Nếu truy cập thuần IP LAN (`http://192.168.1.11:54301`):** Google OAuth không chấp nhận IP LAN làm Redirect URI → chỉ đăng nhập bằng SĐT/email + mật khẩu.

### 1.3. Vấn đề Backup tự động trên VPS `180.93.3.104` (cần xử lý riêng)
Qua kiểm tra ngày `05/12/2026`:
- Crontab `root` đang gọi `0 */6 * * * /tmp/sh/backupserver.sh`, nhưng thư mục `/tmp/sh/` đã bị mất (do nằm trong `/tmp` và server reboot ngày `23/10/2026`).
- `rclone` và `gdrive` trên VPS `180.93.3.104` đều đã mất OAuth token (`empty token found`).
- **Cần làm sau:** Tạo script backup cố định (ví dụ `/root/scripts/backup_to_gdrive.sh`, không đặt trong `/tmp`) và kết nối lại `rclone` (hoặc dùng Service Account) để tự động đẩy lên Google Drive (`BACKUPFULL/Serverrausachfinal`).

---

## 2. So sánh các phương án đồng bộ `180.93.3.104` → `192.168.1.11`

Vì `180.93.3.104` có IP Public còn `192.168.1.11` nằm sau NAT LAN, hướng tối ưu nhất là **`kataserver-192.168.1.11` chủ động kéo (pull) dữ liệu về**.

| Tiêu chí | PA1: PostgreSQL Streaming Replication + MinIO Mirror *(Khuyến nghị cho HA/DR)* | PA2: Incremental Sync (5–15 phút/lần) + MinIO Mirror | PA3: Full `pg_dump` + `pg_restore` (30–60 phút/lần) |
| :--- | :--- | :--- | :--- |
| **Độ trễ dữ liệu (RPO)** | **1 – 3 giây** (gần như real-time) | **5 – 15 phút** | **30 – 60 phút** |
| **Tải lên VPS chính** | **Rất nhẹ** (stream WAL thay đổi, vài KB/s) | Nhẹ (query dòng mới/sửa) | Trung bình (~150MB/lần) |
| **Độ chính xác số liệu** | **100%** (mức transaction, đồng bộ cả INSERT/UPDATE/DELETE) | Cao (nhưng cần xử lý thêm bản ghi xóa cứng) | 100% tại thời điểm dump |
| **Trạng thái Kataserver lúc bình thường** | **Read-Only** (Hot Standby) cho tới khi chạy lệnh `promote` | **Read-Write 24/7** | Read-Write (tạm ngắt ~30s khi restore) |
| **Chuyển sang làm tiếp khi VPS treo** | Chạy **1 lệnh `failover`** (~5 giây) | Vào làm tiếp ngay lập tức | Vào làm tiếp ngay lập tức |
| **Yêu cầu cấu hình** | Đổi `rausach-postgres` trên `192.168.1.11` về đúng `postgres:15` (cùng major version với VPS) + thêm user replication trên VPS | Không đụng vào cấu hình VPS | Không đụng vào cấu hình VPS |

---

## 3. Kịch bản xử lý: VPS mất kết nối 40 phút rồi có lại (Đúng số liệu 100% & không gián đoạn)

### Nguyên tắc bắt buộc: Chống Split-Brain (Single Master)
> **Tại mọi thời điểm chỉ có DUY NHẤT 1 server được quyền ghi dữ liệu.**  
> Tuyệt đối không để VPS `180.93.3.104` và `kataserver-192.168.1.11` cùng nhận đơn/xuất kho song song, vì sẽ gây trùng mã đơn và sai lệch tồn kho (`TonKho`, `Chotkho`, `PhieuKho`) không thể tự gộp an toàn.

### Sơ đồ luồng vận hành

```mermaid
flowchart LR
    A["Bình thường<br/>VPS 180.93.3.104 (MASTER)<br/>Kataserver 192.168.1.11 (Standby Read-Only)"]
    -->|"VPS mất kết nối<br/>Chạy 1 lệnh failover (~5s)"| B["Trong 40 phút sự cố<br/>Kataserver 192.168.1.11 (MASTER mới)<br/>Bật khóa FAILOVER_ACTIVE=true"]
    -->|"VPS có lại sau 40 phút<br/>KHÔNG cắt ngang giữa giờ cao điểm"| C["Chạy tiếp trên Kataserver<br/>đến giờ nghỉ trưa / cuối ca"]
    -->|"Chạy 1 lệnh failback (~15-30s)"| D["Đồng bộ ngược Kataserver -> VPS<br/>Trả quyền MASTER về VPS<br/>Kataserver về lại Standby"]
```

### Quy trình chi tiết 3 giai đoạn

#### Giai đoạn 1: Trạng thái bình thường
- **VPS `180.93.3.104` = MASTER** phục vụ `https://tg.rausachtrangia.com`.
- **Kataserver `192.168.1.11` = HOT STANDBY:**
  - PostgreSQL 15 Streaming Replication kéo WAL liên tục từ VPS (trễ 1–3 giây).
  - Cron `rclone sync` / `mc mirror` đồng bộ file ảnh MinIO mỗi 2–5 phút.
  - DB trên `192.168.1.11` ở chế độ Read-Only để tránh ghi nhầm.

#### Giai đoạn 2: Khi VPS `180.93.3.104` mất kết nối (40 phút)
Chạy **1 lệnh `failover`** (dự kiến thêm vào menu `bun dev`):
1. Chạy `pg_ctl promote` trên `rausach-postgres` của `192.168.1.11` → DB chuyển sang **Read-Write** trong ~2 giây với dữ liệu sát thời điểm sự cố.
2. Ghi cờ khóa **`FAILOVER_ACTIVE=true`** để chặn tuyệt đối mọi cron sync từ VPS về, tránh ghi đè đơn hàng mới khi VPS đột ngột có lại.
3. Chuyển luồng truy cập:
   - *VPS treo nhưng văn phòng còn Internet:* Chuyển đích `tg.rausachtrangia.com` trên **Cloudflare** sang `cloudflare-tunnel` của `192.168.1.11:54301` → cả văn phòng và shipper ngoài dùng chung 1 link, không gián đoạn.
   - *Văn phòng mất Internet ra ngoài:* Nhân viên văn phòng vào `http://192.168.1.11:54301` làm bình thường (nên bật Maintenance Mode trên Cloudflare nếu VPS vẫn sống để tránh khách ngoài đặt song song lên VPS).

#### Giai đoạn 3: Khi VPS `180.93.3.104` có lại sau 40 phút (**Failback an toàn**)
- **Không cần cắt ngang lúc 40 phút vừa có mạng lại:** Cứ để toàn bộ công ty tiếp tục xử lý đơn hàng, kho vận, giao hàng trên `kataserver-192.168.1.11` đến **giờ nghỉ trưa hoặc cuối ca**.
- Lúc vắng đơn, chạy **1 lệnh `failback`** (tạm dừng ghi ~15–30 giây):
  1. Dừng `rausach-backend` trên VPS (đảm bảo không có ai ghi vào VPS) và tạm dừng nhận ghi trên `kataserver`.
  2. Đồng bộ ngược toàn bộ dữ liệu mới từ `kataserver` → VPS `180.93.3.104` (DB bằng `pg_rewind` hoặc `pg_dump`/`pg_restore` + ảnh MinIO mới bằng `rclone copy`).
  3. Bật lại `rausach-backend` trên VPS làm **MASTER** và trỏ Cloudflare `tg.rausachtrangia.com` quay về VPS.
  4. Chuyển `kataserver-192.168.1.11` về lại **Hot Standby** (stream replication lại từ VPS) và gỡ cờ `FAILOVER_ACTIVE`.

---

## 4. Checklist triển khai khi quyết định thực hiện

- [ ] **Bước 1 (Đồng bộ version Postgres trên Kataserver):** Chuyển `rausach-postgres` trong `docker-compose.kataserver.yml` từ `postgres:16-alpine` sang `postgres:15` (khớp major version với VPS `180.93.3.104`) để hỗ trợ PostgreSQL Streaming Replication & `pg_rewind`.
- [ ] **Bước 2 (Cấu hình Replication trên VPS `180.93.3.104`):**
  - Tạo user `replicator` với quyền `REPLICATION` trong PostgreSQL.
  - Kiểm tra `wal_level = replica`, `max_wal_senders`, `wal_keep_size` (hoặc tạo replication slot có giới hạn `max_slot_wal_keep_size` để không đầy đĩa VPS nếu kataserver tắt lâu).
  - Thêm rule `pg_hba.conf` cho phép replication qua SSH tunnel (bảo mật, không cần mở rộng firewall).
- [ ] **Bước 3 (Khởi tạo Standby trên `kataserver-192.168.1.11`):**
  - Chạy `pg_basebackup` từ VPS về volume `rausachfinal_pg_data` của `kataserver`.
  - Thiết lập SSH tunnel tự động (`autossh` / systemd service trên kataserver) kết nối tới VPS để stream WAL ổn định và mã hóa.
  - Thiết lập cron đồng bộ MinIO (`rclone copy` mỗi 5 phút từ `180.93.3.104:59000` về `rausach-minio`).
- [ ] **Bước 4 (Viết 2 script vận hành trong `bun dev`):**
  - `scripts/kataserver_failover.sh`: Promote Kataserver thành Master + bật cờ `FAILOVER_ACTIVE`.
  - `scripts/kataserver_failback.sh`: Đồng bộ ngược Kataserver → VPS + trả quyền Master về VPS + bật lại Standby.
- [ ] **Bước 5 (Diễn tập thực tế):** Test mô phỏng ngắt kết nối VPS 5 phút → tạo 1 đơn hàng thử trên Kataserver → chạy Failback → kiểm tra đơn hàng và tồn kho khớp 100% trên VPS.
- [ ] **Bước 6 (Sửa backup Google Drive trên VPS `180.93.3.104`):** Chuyển script backup ra khỏi `/tmp/sh/` sang `/root/scripts/` và xác thực lại `rclone`.
