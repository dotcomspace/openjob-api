require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool();

async function resetDb() {
  try {
    console.log('🔄 Menghapus semua data lama...');
    await pool.query(`
      TRUNCATE TABLE 
        documents,
        bookmarks,
        applications,
        authentications,
        jobs,
        categories,
        companies,
        users
      RESTART IDENTITY CASCADE
    `);
    console.log('✅ Database berhasil direset! Semua tabel kosong.');
  } catch (err) {
    if (err.code === '42P01') {
      console.log('⚠️  Tabel belum ada. Jalankan dulu: npm run migrate');
    } else {
      console.error('❌ Error:', err.message);
    }
  } finally {
    await pool.end();
  }
}

resetDb();
