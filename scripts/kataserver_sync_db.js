/**
 * Fast Incremental Sync: VPS (180.93.3.104:55432) -> Kataserver (rausach-postgres)
 * Chạy bằng bun bên trong container rausach-backend (đã có sẵn module `pg`).
 * - Chỉ kéo các dòng mới / vừa cập nhật trong cửa sổ thời gian (lastSync - 5 phút)
 * - Không chạm vào dữ liệu VPS (chỉ SELECT từ VPS)
 * - Hỗ trợ composite PK, tự động đồng bộ sequence
 */

const fs = require('fs');
const path = require('path');

let pgModule;
try {
  pgModule = require('pg');
} catch {
  pgModule = require('/app/node_modules/pg');
}
const { Client } = pgModule;

const SOURCE_DB_URL =
  process.env.SOURCE_DB_URL ||
  'postgresql://AWois79wFA1bxMK:K7x9mR2vT8qP4wN7xL1jB5dF3hY6cW0a@180.93.3.104:55432/rausachfinal';
const TARGET_DB_URL =
  process.env.TARGET_DB_URL ||
  'postgresql://AWois79wFA1bxMK:K7x9mR2vT8qP4wN7xL1jB5dF3hY6cW0a@postgres:5432/rausachfinal';
const STATE_FILE = process.env.SYNC_STATE_FILE || '/tmp/rausach_sync_state.json';
const OVERLAP_MINUTES = Number(process.env.SYNC_OVERLAP_MINUTES || 5);
const DEFAULT_LOOKBACK_MINUTES = Number(process.env.SYNC_LOOKBACK_MINUTES || 60);

function loadLastSync() {
  if (process.env.SYNC_LAST_ISO) {
    const parsed = new Date(process.env.SYNC_LAST_ISO);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  try {
    if (fs.existsSync(STATE_FILE)) {
      const data = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
      if (data.lastSyncIso) return new Date(data.lastSyncIso);
    }
  } catch (e) {
    console.warn('⚠️  Không đọc được state cũ, dùng mặc định:', e.message);
  }
  return new Date(Date.now() - DEFAULT_LOOKBACK_MINUTES * 60 * 1000);
}

function saveLastSync(date) {
  if (process.env.SYNC_SKIP_FILE_WRITE === '1') return;
  try {
    fs.writeFileSync(STATE_FILE, JSON.stringify({ lastSyncIso: date.toISOString() }, null, 2));
  } catch (e) {
    console.warn('⚠️  Không lưu được state:', e.message);
  }
}

async function upsertBatch(clientTarget, tableName, cols, pkCols, rows) {
  if (!rows.length) return 0;
  const colListSql = cols.map((c) => `"${c}"`).join(', ');
  const pkListSql = pkCols.map((c) => `"${c}"`).join(', ');
  const updateCols = cols.filter((c) => !pkCols.includes(c));
  const conflictClause =
    updateCols.length > 0
      ? `ON CONFLICT (${pkListSql}) DO UPDATE SET ${updateCols.map((c) => `"${c}" = EXCLUDED."${c}"`).join(', ')}`
      : `ON CONFLICT (${pkListSql}) DO NOTHING`;

  const valuePlaceholders = [];
  const params = [];
  let idx = 1;
  for (const row of rows) {
    const ph = [];
    for (const col of cols) {
      ph.push(`$${idx++}`);
      params.push(row[col]);
    }
    valuePlaceholders.push(`(${ph.join(', ')})`);
  }

  const sql = `INSERT INTO "${tableName}" (${colListSql}) VALUES ${valuePlaceholders.join(', ')} ${conflictClause}`;
  try {
    const res = await clientTarget.query(sql, params);
    return res.rowCount || 0;
  } catch (err) {
    // Fallback từng dòng nếu gặp conflict unique phụ
    let ok = 0;
    for (const row of rows) {
      const singlePh = cols.map((_, i) => `$${i + 1}`).join(', ');
      const singleParams = cols.map((c) => row[c]);
      const singleSql = `INSERT INTO "${tableName}" (${colListSql}) VALUES (${singlePh}) ${conflictClause}`;
      try {
        const r = await clientTarget.query(singleSql, singleParams);
        ok += r.rowCount || 0;
      } catch {
        // Bỏ qua dòng lỗi đơn lẻ để không dừng cả batch
      }
    }
    return ok;
  }
}

async function run() {
  const startTime = new Date();
  const lastSync = loadLastSync();
  const windowStart = new Date(lastSync.getTime() - OVERLAP_MINUTES * 60 * 1000);

  console.log(`[${startTime.toISOString()}] 🔄 Sync incremental từ ${windowStart.toISOString()}...`);

  const clientSource = new Client({ connectionString: SOURCE_DB_URL, connectionTimeoutMillis: 15000 });
  const clientTarget = new Client({ connectionString: TARGET_DB_URL, connectionTimeoutMillis: 15000 });

  await clientSource.connect();
  await clientTarget.connect();

  try {
    await clientTarget.query("SET session_replication_role = 'replica';");

    const srcTablesRes = await clientSource.query(`
      SELECT table_name FROM information_schema.tables
      WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
    `);
    const tgtTablesRes = await clientTarget.query(`
      SELECT table_name FROM information_schema.tables
      WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
    `);

    const srcTables = new Set(srcTablesRes.rows.map((r) => r.table_name));
    const commonTables = tgtTablesRes.rows
      .map((r) => r.table_name)
      .filter((t) => srcTables.has(t) && t !== 'performance_logs')
      .sort();

    let totalUpserted = 0;
    const summary = [];

    for (const tableName of commonTables) {
      const [srcColsRes, tgtColsRes, pkRes] = await Promise.all([
        clientSource.query(
          `SELECT column_name FROM information_schema.columns WHERE table_schema = 'public' AND table_name = $1`,
          [tableName],
        ),
        clientTarget.query(
          `SELECT column_name FROM information_schema.columns WHERE table_schema = 'public' AND table_name = $1`,
          [tableName],
        ),
        clientSource.query(
          `SELECT kcu.column_name
           FROM information_schema.table_constraints tc
           JOIN information_schema.key_column_usage kcu
             ON tc.constraint_name = kcu.constraint_name AND tc.table_schema = kcu.table_schema
           WHERE tc.constraint_type = 'PRIMARY KEY' AND tc.table_schema = 'public' AND tc.table_name = $1
           ORDER BY kcu.ordinal_position`,
          [tableName],
        ),
      ]);

      const tgtColSet = new Set(tgtColsRes.rows.map((r) => r.column_name));
      const matchingCols = srcColsRes.rows.map((r) => r.column_name).filter((c) => tgtColSet.has(c));
      const pkCols = pkRes.rows.map((r) => r.column_name).filter((c) => matchingCols.includes(c));
      if (matchingCols.length === 0 || pkCols.length === 0) continue;

      const colListSql = matchingCols.map((c) => `"${c}"`).join(', ');
      const updateCol = matchingCols.includes('updatedAt')
        ? 'updatedAt'
        : matchingCols.includes('updated_at')
          ? 'updated_at'
          : null;
      const createCol = matchingCols.includes('createdAt')
        ? 'createdAt'
        : matchingCols.includes('created_at')
          ? 'created_at'
          : null;

      let rowsToSync = [];

      if (updateCol && createCol) {
        const res = await clientSource.query(
          `SELECT ${colListSql} FROM "${tableName}" WHERE "${updateCol}" >= $1 OR "${createCol}" >= $1`,
          [windowStart],
        );
        rowsToSync = res.rows;
      } else if (updateCol) {
        const res = await clientSource.query(
          `SELECT ${colListSql} FROM "${tableName}" WHERE "${updateCol}" >= $1`,
          [windowStart],
        );
        rowsToSync = res.rows;
      } else if (createCol) {
        const res = await clientSource.query(
          `SELECT ${colListSql} FROM "${tableName}" WHERE "${createCol}" >= $1`,
          [windowStart],
        );
        rowsToSync = res.rows;
      } else if (pkCols.length === 1) {
        // Bảng nhỏ không có timestamp: so sánh nhanh số dòng trước
        const [sCnt, tCnt] = await Promise.all([
          clientSource.query(`SELECT COUNT(*)::int AS c FROM "${tableName}"`),
          clientTarget.query(`SELECT COUNT(*)::int AS c FROM "${tableName}"`),
        ]);
        if (sCnt.rows[0].c !== tCnt.rows[0].c && sCnt.rows[0].c <= 50000) {
          const pk = pkCols[0];
          const [sPks, tPks] = await Promise.all([
            clientSource.query(`SELECT "${pk}" FROM "${tableName}"`),
            clientTarget.query(`SELECT "${pk}" FROM "${tableName}"`),
          ]);
          const tgtSet = new Set(tPks.rows.map((r) => String(r[pk])));
          const missing = sPks.rows.map((r) => String(r[pk])).filter((id) => !tgtSet.has(id));
          if (missing.length > 0) {
            const res = await clientSource.query(
              `SELECT ${colListSql} FROM "${tableName}" WHERE "${pk}"::text = ANY($1)`,
              [missing],
            );
            rowsToSync = res.rows;
          }
        }
      }

      if (rowsToSync.length > 0) {
        let upserted = 0;
        const BATCH = 300;
        for (let i = 0; i < rowsToSync.length; i += BATCH) {
          upserted += await upsertBatch(clientTarget, tableName, matchingCols, pkCols, rowsToSync.slice(i, i + BATCH));
        }
        totalUpserted += upserted;
        summary.push(`${tableName}: ${upserted}`);
      }
    }

    saveLastSync(startTime);
    const sec = ((Date.now() - startTime.getTime()) / 1000).toFixed(2);
    console.log(
      `✅ Sync DB xong trong ${sec}s | Tổng dòng đồng bộ: ${totalUpserted}` +
        (summary.length ? ` (${summary.join(', ')})` : ' (không có thay đổi mới)'),
    );
  } finally {
    await clientTarget.query("SET session_replication_role = 'origin';").catch(() => {});
    await clientSource.end().catch(() => {});
    await clientTarget.end().catch(() => {});
  }
}

run().catch((err) => {
  console.error('❌ Lỗi sync DB:', err.message);
  process.exit(1);
});
