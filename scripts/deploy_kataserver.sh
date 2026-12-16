#!/bin/bash
# ==============================================================================
# 🚀 Script Deploy lên Kataserver (192.168.1.11) - Internal Docker API Proxy
# - Build Local -> Đóng gói Image -> SCP qua LAN -> Load & Up trên Kataserver
# - Backend không expose port ra ngoài (kết nối nội bộ qua Frontend /api-proxy)
# - Không ảnh hưởng tới VPS cũ (180.93.3.104) và file env local
# ==============================================================================

set -u

SSH_HOST="kataserver-192.168.1.11"
SSH_CONTROL_PATH="/tmp/ssh_kataserver_ctrl_$$"
SSH_OPTS="-o ConnectTimeout=20 -o ServerAliveInterval=15 -o ServerAliveCountMax=4 -o ControlMaster=auto -o ControlPath=${SSH_CONTROL_PATH} -o ControlPersist=10m"
REMOTE_PROJECT_DIR="/home/kata/servers/rausachfinal"
REMOTE_BACKUP_DIR="/home/kata/backups/rausachfinal"
COMPOSE_LOCAL_FILE="docker-compose.kataserver.yml"
BE_IMAGE="rausachfinal-berausach"
FE_IMAGE="rausachfinal-ferausach"

ENV_FILE="api/.env"
FE_ENV="frontend/src/environments/environment.ts"
FE_ENV_DEV="frontend/src/environments/environment.development.ts"

PACKAGE_NAME=""
RESTORED=false

cleanup() {
    if [ "$RESTORED" = false ]; then
        [ -f "${ENV_FILE}.katabak" ] && mv "${ENV_FILE}.katabak" "$ENV_FILE"
        [ -f "${FE_ENV}.katabak" ] && mv "${FE_ENV}.katabak" "$FE_ENV"
        [ -f "${FE_ENV_DEV}.katabak" ] && mv "${FE_ENV_DEV}.katabak" "$FE_ENV_DEV"
        RESTORED=true
        echo "♻️  Đã khôi phục file cấu hình môi trường local về trạng thái ban đầu."
    fi
    if [ -n "$PACKAGE_NAME" ] && [ -f "/tmp/$PACKAGE_NAME" ]; then
        rm -f "/tmp/$PACKAGE_NAME"
    fi
    if [ -S "$SSH_CONTROL_PATH" ]; then
        ssh -O exit -o ControlPath="$SSH_CONTROL_PATH" "$SSH_HOST" >/dev/null 2>&1 || true
    fi
}

trap cleanup EXIT INT TERM

echo "╔══════════════════════════════════════════════════════════╗"
echo "║   🚀 TRIỂN KHAI LÊN KATASERVER (192.168.1.11)            ║"
echo "║   🔒 Backend nội bộ trong Docker (qua /api-proxy)        ║"
echo "╚══════════════════════════════════════════════════════════╝"
echo ""

if [ ! -f "$COMPOSE_LOCAL_FILE" ]; then
    echo "❌ Không tìm thấy file $COMPOSE_LOCAL_FILE!"
    exit 1
fi

echo "Chọn địa chỉ truy cập Frontend trên Kataserver:"
echo "  1. 🌐 https://tg.rausachtrangia.com (Mặc định - hỗ trợ đăng nhập Gmail)"
echo "  2. 🏠 http://192.168.1.11:54301 (Mạng LAN nội bộ - chỉ login SĐT/Email)"
echo "  3. ✏️  Nhập domain HTTPS khác (ví dụ: https://tg2.rausachtrangia.com)"
echo "  0. Thoát"
echo ""
read -p "Lựa chọn của bạn (0-3) [1]: " mode
mode=${mode:-1}

case "$mode" in
    1)
        FRONTEND_URL="https://tg.rausachtrangia.com"
        ;;
    2)
        FRONTEND_URL="http://192.168.1.11:54301"
        ;;
    3)
        read -p "Nhập domain Frontend (không có dấu / ở cuối, VD: https://tg2.rausachtrangia.com): " custom_url
        FRONTEND_URL="${custom_url%/}"
        if [ -z "$FRONTEND_URL" ]; then
            echo "❌ Domain không được để trống."
            exit 1
        fi
        ;;
    0)
        echo "👋 Đã hủy triển khai."
        exit 0
        ;;
    *)
        echo "⚠️  Lựa chọn không hợp lệ."
        exit 1
        ;;
esac

API_URL="${FRONTEND_URL}/api-proxy"
MINIO_PUBLIC_URL="${FRONTEND_URL}/media-proxy"

echo ""
echo "📋 Cấu hình triển khai Kataserver:"
echo "   • SSH Target       : $SSH_HOST"
echo "   • Frontend URL     : $FRONTEND_URL"
echo "   • API URL (Proxy)  : $API_URL  --> nội bộ http://rausach-backend:3331"
echo "   • Media URL (Proxy): $MINIO_PUBLIC_URL --> nội bộ http://rausach-minio:9000"
echo "   • Google Callback  : ${API_URL}/auth/google/callback"
echo ""

echo "🔌 Bước 0: Kiểm tra kết nối SSH tới $SSH_HOST..."
SSH_CONNECTED=false
for attempt in 1 2 3; do
    ping -c 1 -W 2 192.168.1.11 >/dev/null 2>&1 || true
    if ssh $SSH_OPTS "$SSH_HOST" "docker info >/dev/null 2>&1"; then
        SSH_CONNECTED=true
        break
    fi
    echo "   ⚠️  Lần thử $attempt/3 không kết nối được, đang thử lại sau 2s..."
    sleep 2
done
if [ "$SSH_CONNECTED" = false ]; then
    echo "❌ Không thể kết nối SSH hoặc Docker trên $SSH_HOST sau 3 lần thử!"
    exit 1
fi
echo "✅ Kết nối $SSH_HOST thành công."

echo ""
echo "-------------------------------------------------"
echo "📝 Bước 1: 🏗️  Chuẩn bị cấu hình & Build Local..."

cp "$ENV_FILE" "${ENV_FILE}.katabak"
cp "$FE_ENV" "${FE_ENV}.katabak"
cp "$FE_ENV_DEV" "${FE_ENV_DEV}.katabak"

# Cập nhật APIURL của Frontend trỏ vào /api-proxy cùng domain
sed -i "s|APIURL:.*|APIURL: '${API_URL}',|g" "$FE_ENV"
sed -i "s|APIURL:.*|APIURL: '${API_URL}',|g" "$FE_ENV_DEV"

echo "📦 Đang build Backend locally..."
(cd api && bun run build)
if [ $? -ne 0 ]; then
    echo "❌ Lỗi khi build Backend!"
    exit 1
fi

echo "📦 Đang build Frontend locally..."
(cd frontend && bun run build)
if [ $? -ne 0 ]; then
    echo "❌ Lỗi khi build Frontend!"
    exit 1
fi

echo "🐳 Đang build Docker images ($BE_IMAGE, $FE_IMAGE)..."
docker compose -f "$COMPOSE_LOCAL_FILE" build --parallel
if [ $? -ne 0 ]; then
    echo "❌ Lỗi khi build Docker image!"
    exit 1
fi

# Khôi phục env local ngay sau khi build xong
cleanup
RESTORED=true

echo ""
echo "-------------------------------------------------"
echo "📝 Bước 2: 📦 Đang nén và đóng gói Image..."
PACKAGE_NAME="deploy_kataserver_$(date +%Y%m%d_%H%M%S).tar.gz"
if command -v pigz >/dev/null 2>&1; then
    docker save "${BE_IMAGE}:latest" "${FE_IMAGE}:latest" | pigz -1 > "/tmp/$PACKAGE_NAME"
else
    docker save "${BE_IMAGE}:latest" "${FE_IMAGE}:latest" | gzip > "/tmp/$PACKAGE_NAME"
fi
if [ $? -ne 0 ] || [ ! -s "/tmp/$PACKAGE_NAME" ]; then
    echo "❌ Lỗi khi đóng gói image!"
    exit 1
fi
echo "✅ Đã tạo gói /tmp/$PACKAGE_NAME ($(du -sh "/tmp/$PACKAGE_NAME" | cut -f1))"

echo ""
echo "-------------------------------------------------"
echo "📝 Bước 3: 🚚 Đang chuyển cấu hình & gói Image lên $SSH_HOST..."
ssh $SSH_OPTS "$SSH_HOST" "mkdir -p '$REMOTE_PROJECT_DIR' '$REMOTE_BACKUP_DIR'"
scp $SSH_OPTS "$COMPOSE_LOCAL_FILE" "${SSH_HOST}:${REMOTE_PROJECT_DIR}/docker-compose.yml"
if [ $? -ne 0 ]; then
    echo "❌ Lỗi khi copy docker-compose.yml!"
    exit 1
fi

ssh $SSH_OPTS "$SSH_HOST" "cat > '${REMOTE_PROJECT_DIR}/.env'" << ENVEOF
BASE_URL=${FRONTEND_URL}
SERVER_URL=${API_URL}
MINIO_PUBLIC_URL=${MINIO_PUBLIC_URL}
ENVEOF

scp $SSH_OPTS "/tmp/$PACKAGE_NAME" "${SSH_HOST}:${REMOTE_BACKUP_DIR}/"
if [ $? -ne 0 ]; then
    echo "❌ Lỗi khi copy gói image lên Kataserver!"
    exit 1
fi

echo ""
echo "-------------------------------------------------"
echo "📝 Bước 4: 💾 Tạo điểm Rollback, nạp Image & khởi chạy trên Kataserver..."
ssh $SSH_OPTS "$SSH_HOST" << REMOTEEOF
set -e
cd "$REMOTE_PROJECT_DIR"

# Lưu điểm rollback nếu đã có image trước đó
docker tag "${BE_IMAGE}:latest" "${BE_IMAGE}:stable" 2>/dev/null || true
docker tag "${FE_IMAGE}:latest" "${FE_IMAGE}:stable" 2>/dev/null || true

echo "📥 Đang nạp image mới vào Docker..."
if command -v pigz >/dev/null 2>&1; then
    pigz -dc "${REMOTE_BACKUP_DIR}/${PACKAGE_NAME}" | docker load
else
    gunzip -c "${REMOTE_BACKUP_DIR}/${PACKAGE_NAME}" | docker load
fi

echo "🛠️  Đảm bảo core services (postgres, redis, rausach-minio) đang chạy..."
docker compose -p rausachfinal up -d postgres redis rausach-minio

echo "🚀 Khởi chạy Backend (nội bộ) và Frontend (port 54301) bản mới..."
docker compose -p rausachfinal up -d --no-deps --force-recreate berausach ferausach

echo "🧹 Dọn dẹp image cũ và giữ tối đa 2 bản gói deploy gần nhất..."
docker image prune -f >/dev/null 2>&1 || true
ls -1t "${REMOTE_BACKUP_DIR}"/deploy_kataserver_*.tar.gz 2>/dev/null | tail -n +3 | xargs -r rm -f

echo ""
echo "📊 Trạng thái các container rausachfinal trên Kataserver:"
docker compose -p rausachfinal ps
REMOTEEOF

if [ $? -ne 0 ]; then
    echo "❌ Triển khai trên Kataserver gặp lỗi!"
    exit 1
fi

echo ""
echo "=============================================================="
echo "🎉 TRIỂN KHAI LÊN KATASERVER (192.168.1.11) THÀNH CÔNG!"
echo "🌐 Frontend         : $FRONTEND_URL (Host port: 192.168.1.11:54301)"
echo "🔒 Backend          : Nội bộ Docker (http://rausach-backend:3331)"
echo "🔁 API Proxy        : $API_URL"
echo "🔑 Google Callback  : ${API_URL}/auth/google/callback"
echo "   (Nhớ thêm URI trên vào Google Cloud Console nếu dùng Gmail login)"
echo "=============================================================="
