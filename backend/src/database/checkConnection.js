import { query } from '../config/db.js';

async function checkDatabase() {
  console.log('====================================================');
  console.log('   ACTINURA TECH ACADEMY — DATABASE HEALTH CHECK    ');
  console.log('====================================================');
  
  try {
    const timeRes = await query('SELECT NOW() as current_time, current_database() as db_name, version() as pg_version;');
    const info = timeRes.rows[0];
    
    console.log(`\n✅ Status: CONNECTED TO POSTGRESQL`);
    console.log(`🗄️  Database: ${info.db_name}`);
    console.log(`🕒 Server Time: ${info.current_time}`);
    console.log(`⚙️  Version: ${info.pg_version.split(',')[0]}`);

    console.log('\n--- Table Record Counts ---');
    const tables = [
      'courses',
      'course_modules',
      'hackathon_registrations',
      'enquiries',
      'faqs',
      'payments',
      'admins'
    ];

    for (const table of tables) {
      try {
        const countRes = await query(`SELECT COUNT(*) as count FROM ${table}`);
        console.log(`  • ${table.padEnd(25)} : ${countRes.rows[0].count} records`);
      } catch (tableErr) {
        console.log(`  • ${table.padEnd(25)} : ⚠️ (Not initialized: ${tableErr.message})`);
      }
    }

    console.log('\n🎉 PostgreSQL is fully wired and operational with the backend!\n');
    process.exit(0);
  } catch (err) {
    console.error('\n❌ PostgreSQL Connection Failed:');
    console.error(err.message);
    console.log('\nTip: Make sure PostgreSQL service is running and credentials in backend/.env are accurate.');
    process.exit(1);
  }
}

checkDatabase();
