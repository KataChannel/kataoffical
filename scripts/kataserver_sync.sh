#!/bin/bash
# ==============================================================================
# 🔄 Script tự động đồng bộ dữ liệu VPS (180.93.3.104) -> Kataserver (192.168.1.11)
# Chạy định kỳ qua crontab trên kataserver-192.168.1.11:
#   */5 * * * *  /home/kata/servers/rausachfinal/kataserver_sync.sh db
#   */15 * * * * /home/kata/servers/rausachfinal/kataserver_sync.sh minio
#
# An toàn chống Split-Brain:
#   Nếu tồn tại file /home/kata/servers/rausachfinal/FAILOVER_ACTIVE
#   thì script sẽ TỰ ĐỘNG DỪNG để không ghi đè dữ liệu mới khi Kataserver đang làm Master.
# ==============================================================================

set -euo pipefail

PROJECT_DIR="/home/kata/servers/rausachfinal"
FAILOVER_FLAG="${PROJECT_DIR}/FAILOVER_ACTIVE"
LOG_DIR="${PROJECT_DIR}/logs"
RCLONE_BIN="/home/kata/.local/bin/rclone"

mkdir -p "$LOG_DIR"

MODE="${1:-db}"

# Kiểm tra cờ Failover
if [ -f "$FAILOVER_FLAG" ]; then
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] 🛑 Đang ở chế độ FAILOVER_ACTIVE — bỏ qua đồng bộ từ VPS." >> "${LOG_DIR}/sync_${MODE}.log"
    exit 0
fi

sync_db() {
    local LOCKFILE="/tmp/rausach_sync_db.lock"
    local LOGFILE="${LOG_DIR}/sync_db.log"
    local STATE_HOST="${PROJECT_DIR}/sync_state.json"

    exec 200>"$LOCKFILE"
    if ! flock -n 200; then
        exit 0
    fi

    # Đảm bảo container đang chạy
    if ! docker ps --format '{{.Names}}' | grep -q '^rausach-backend$'; then
        echo "[$(date '+%Y-%m-%d %H:%M:%S')] ⚠️  rausach-backend không chạy, bỏ qua." >> "$LOGFILE"
        exit 0
    fi

    # Đưa script vào container (an toàn khi container recreate)
    docker cp "${PROJECT_DIR}/kataserver_sync_db.js" rausach-backend:/tmp/kataserver_sync_db.js

    local LAST_ISO=""
    if [ -f "$STATE_HOST" ]; then
        LAST_ISO=$(sed -n 's/.*"lastSyncIso"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' "$STATE_HOST" | head -n 1)
    fi

    local RUN_ISO
    RUN_ISO=$(date -u '+%Y-%m-%dT%H:%M:%S.000Z')

    # Chạy sync incremental và lưu mốc thời gian ở host nếu thành công
    if docker exec \
        -e SYNC_LAST_ISO="$LAST_ISO" \
        -e SYNC_SKIP_FILE_WRITE=1 \
        rausach-backend bun /tmp/kataserver_sync_db.js >> "$LOGFILE" 2>&1; then
        printf '{"lastSyncIso":"%s"}\n' "$RUN_ISO" > "$STATE_HOST"
    fi

    # Giữ log gọn (< 2000 dòng)
    if [ -f "$LOGFILE" ] && [ "$(wc -l < "$LOGFILE")" -gt 2000 ]; then
        tail -n 1000 "$LOGFILE" > "${LOGFILE}.tmp" && mv "${LOGFILE}.tmp" "$LOGFILE"
    fi
}

sync_minio() {
    local LOCKFILE="/tmp/rausach_sync_minio.lock"
    local LOGFILE="${LOG_DIR}/sync_minio.log"

    exec 201>"$LOCKFILE"
    if ! flock -n 201; then
        exit 0
    fi

    if [ ! -x "$RCLONE_BIN" ]; then
        echo "[$(date '+%Y-%m-%d %H:%M:%S')] ⚠️  Không tìm thấy rclone tại $RCLONE_BIN" >> "$LOGFILE"
        exit 0
    fi

    echo "[$(date '+%Y-%m-%d %H:%M:%S')] 🖼️  Bắt đầu đồng bộ MinIO uploads (180.93.3.104 -> local)..." >> "$LOGFILE"

    # Dùng config inline qua biến môi trường để không chạm vào ~/.config/rclone/rclone.conf
    RCLONE_CONFIG_VPSMINIO_TYPE=s3 \
    RCLONE_CONFIG_VPSMINIO_PROVIDER=Minio \
    RCLONE_CONFIG_VPSMINIO_ACCESS_KEY_ID=RC4hWSS4V6QIcfl \
    RCLONE_CONFIG_VPSMINIO_SECRET_ACCESS_KEY=LEOZHZwjaasTTKk \
    RCLONE_CONFIG_VPSMINIO_ENDPOINT=http://180.93.3.104:59000 \
    RCLONE_CONFIG_LOCALMINIO_TYPE=s3 \
    RCLONE_CONFIG_LOCALMINIO_PROVIDER=Minio \
    RCLONE_CONFIG_LOCALMINIO_ACCESS_KEY_ID=RC4hWSS4V6QIcfl \
    RCLONE_CONFIG_LOCALMINIO_SECRET_ACCESS_KEY=LEOZHZwjaasTTKk \
    RCLONE_CONFIG_LOCALMINIO_ENDPOINT=http://127.0.0.1:59000 \
    nice -n 19 ionice -c 3 "$RCLONE_BIN" copy \
        vpsminio:uploads localminio:uploads \
        --transfers 4 --checkers 8 --fast-list \
        --contimeout 15s --timeout 60s --retries 2 \
        --stats-one-line --stats 0 -v >> "$LOGFILE" 2>&1 || true

    if [ -f "$LOGFILE" ] && [ "$(wc -l < "$LOGFILE")" -gt 2000 ]; then
        tail -n 1000 "$LOGFILE" > "${LOGFILE}.tmp" && mv "${LOGFILE}.tmp" "$LOGFILE"
    fi
}

case "$MODE" in
    db)
        sync_db
        ;;
    minio)
        sync_minio
        ;;
    all)
        sync_db
        sync_minio
        ;;
    *)
        echo "Usage: $0 {db|minio|all}"
        exit 1
        ;;
esac
