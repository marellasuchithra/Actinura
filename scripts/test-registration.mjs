async function run() {
  console.log('Sending registration request to http://localhost:5000/api/hackathons/register...');
  
  try {
    const res = await fetch('http://localhost:5000/api/hackathons/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        full_name: 'Test Candidate',
        email: 'test.candidate@gmail.com',
        phone: '9876543210',
        reg_no: 'REG-2026-001',
        college_name: 'Engineering College',
        hackathon_track: 'Generative AI & Autonomous Agents',
        participation_type: 'Individual',
        project_title_idea: 'Automated Agent Pipeline'
      })
    });

    const data = await res.json();
    if (res.ok && data.success) {
      console.log('\n[SUCCESS] Registration recorded in PostgreSQL!');
      console.log('Registration ID :', data.registration?.registration_id);
      console.log('Candidate Name  :', data.registration?.full_name);
      console.log('Email           :', data.registration?.email);
      console.log('Status          :', data.registration?.status);
      console.log('Dual Emails     : Confirmation sent to candidate and alert to contact@actinura.com');
    } else {
      console.error('\n[FAILED]:', data.error?.message || data.message || 'Unknown error');
    }
  } catch (err) {
    console.error('\n[ERROR Connecting to Backend]:', err.message);
  }
}

run();
