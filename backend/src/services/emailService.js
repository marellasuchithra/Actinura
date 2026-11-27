/**
 * Transactional Email Service using Resend with local mock fallback
 */

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const EMAIL_FROM = process.env.EMAIL_FROM || 'contact@actinura.com';

export async function sendEmail({ to, subject, html, text }) {
  if (!to || !subject) {
    throw new Error('Email recipient and subject are required');
  }

  // If live Resend API key is present and outside test mode, make API call
  if (RESEND_API_KEY && !RESEND_API_KEY.includes('placeholder') && process.env.NODE_ENV !== 'test') {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: EMAIL_FROM,
          to: [to],
          subject,
          html,
          text
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Resend email transmission failed');
      }

      return await response.json();
    } catch (err) {
      console.error('[EmailService] Transmission error:', err.message);
      // Don't crash payment or registration flow on email delivery hiccup
      return { success: false, error: err.message };
    }
  }

  // Local/Test Mock logger
  if (process.env.NODE_ENV !== 'test') {
    console.log(`[EmailService Mock] Dispatching email to ${to}: "${subject}"`);
  }

  return {
    success: true,
    messageId: `mock_msg_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    status: 'delivered_mock'
  };
}

export function generateRegistrationEmail(enquiry) {
  return {
    to: enquiry.email,
    subject: 'Welcome to Actinura Tech Academy — Application Received',
    text: `Hello ${enquiry.name},\n\nThank you for submitting your course registration request with Actinura Tech Academy. Our academic admissions advisor will review your background and reach out within 24 hours.\n\nBest regards,\nActinura Admissions Team`,
    html: `
      <div style="font-family: 'Amazon Ember', sans-serif; max-width: 600px; margin: auto; padding: 24px; border: 1px solid #e2e8f0; rounded: 12px;">
        <h2 style="color: #1e40af; margin-bottom: 8px;">Actinura Tech Academy</h2>
        <h3 style="color: #0f172a;">Application Confirmation</h3>
        <p>Dear <strong>${enquiry.name}</strong>,</p>
        <p>Thank you for registering your interest. We have received your application for the technical cohort.</p>
        <div style="background-color: #f8fafc; padding: 16px; border-radius: 8px; margin: 16px 0;">
          <p style="margin: 4px 0;"><strong>Applicant:</strong> ${enquiry.name}</p>
          <p style="margin: 4px 0;"><strong>Email:</strong> ${enquiry.email}</p>
          <p style="margin: 4px 0;"><strong>Phone:</strong> ${enquiry.phone || 'N/A'}</p>
          <p style="margin: 4px 0;"><strong>Preferred Schedule:</strong> ${enquiry.preferred_schedule || 'Standard'}</p>
        </div>
        <p>An admissions advisor will contact you shortly with syllabus schedules and next steps.</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
        <p style="font-size: 12px; color: #64748b;">Actinura Tech Academy — High-Impact Technology Education<br/>📧 contact@actinura.com &nbsp;|&nbsp; 📞 +91 92812 98537</p>
      </div>
    `
  };
}

export function generateCourseRegistrationAdminAlertEmail(enquiry, courseTitle = 'Technical Program') {
  const companyEmail = process.env.COMPANY_EMAIL || 'contact@actinura.com';
  return {
    to: companyEmail,
    subject: `🚨 New Course Application: ${enquiry.name} (${courseTitle})`,
    text: `New Student Course Registration Alert!\n\nName: ${enquiry.name}\nEmail: ${enquiry.email}\nPhone: ${enquiry.phone || 'N/A'}\nProgram: ${courseTitle}\nSchedule: ${enquiry.preferred_schedule || 'Standard'}\nEducation: ${enquiry.education || 'N/A'}\nMessage: ${enquiry.message}\nDate: ${new Date().toLocaleString('en-IN')}`,
    html: `
      <div style="font-family: 'Inter', -apple-system, sans-serif; max-width: 600px; margin: auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
        <h3 style="color: #0284c7; margin: 0;">Actinura Internal Alert</h3>
        <h2 style="color: #0f172a; margin: 4px 0 16px 0;">New Course Application Received! 🎓</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px; color: #1e293b; background: #f8fafc; border-radius: 8px;">
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold; width: 35%;">Applicant:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${enquiry.name}</td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Email:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${enquiry.email}">${enquiry.email}</a></td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Phone:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${enquiry.phone || 'N/A'}</td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Selected Program:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; color: #0284c7; font-weight: bold;">${courseTitle}</td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Preferred Schedule:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${enquiry.preferred_schedule || 'Standard'}</td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Education Background:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${enquiry.education || 'N/A'}</td></tr>
          <tr><td style="padding: 8px 12px; font-weight: bold;">Goal / Message:</td><td style="padding: 8px 12px;">${enquiry.message}</td></tr>
        </table>
        <p style="font-size: 12px; color: #94a3b8; margin-top: 16px;">This inquiry has been logged in PostgreSQL and is visible in the CMS Portal.</p>
      </div>
    `
  };
}

export function generatePaymentReceiptEmail(payment, course) {
  return {
    to: payment.customer_email || 'student@example.com',
    subject: `Payment Receipt — ${payment.receipt || payment.order_id}`,
    text: `Payment Receipt: Received ₹${payment.amount} for ${course?.title || 'Course Enrollment'}. Order ID: ${payment.order_id}.`,
    html: `
      <div style="font-family: 'Amazon Ember', sans-serif; max-width: 600px; margin: auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
        <h2 style="color: #1e40af;">Actinura Tech Academy</h2>
        <h3 style="color: #0f172a;">Payment Confirmation & Receipt</h3>
        <p>Your payment has been successfully verified.</p>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;"><strong>Order ID:</strong></td><td style="text-align: right;">${payment.order_id}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;"><strong>Payment ID:</strong></td><td style="text-align: right;">${payment.payment_id}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;"><strong>Program:</strong></td><td style="text-align: right;">${course?.title || 'Technical Course'}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;"><strong>Amount Paid:</strong></td><td style="text-align: right; color: #16a34a; font-weight: bold;">₹${payment.amount}</td></tr>
          <tr><td style="padding: 8px 0;"><strong>Status:</strong></td><td style="text-align: right; color: #16a34a;">CAPTURED (Verified)</td></tr>
        </table>
        <p style="font-size: 13px; color: #475569;">Your course schedule, cohort repository invitation, and orientation details will follow in a separate message.</p>
      </div>
    `
  };
}

export function generateHackathonConfirmationEmail(reg) {
  return {
    to: reg.email,
    subject: `🎉 Registration Confirmed: Actinura National Hackathon 2026 [ID: ${reg.registration_id}]`,
    text: `Hello ${reg.full_name},\n\nCongratulations! Your registration for Actinura National Hackathon 2026 has been successfully confirmed.\n\nRegistration ID: ${reg.registration_id}\nTrack: ${reg.hackathon_track}\nCollege/Institution: ${reg.college_name}\nReg No: ${reg.reg_no}\nParticipation: ${reg.participation_type} ${reg.team_name ? `(Team: ${reg.team_name})` : ''}\n\nOur hackathon coordination committee will share Discord community links, problem statements, and event guidelines shortly.\n\nBest regards,\nActinura Hackathon Organizing Team\ncontact@actinura.com`,
    html: `
      <div style="font-family: 'Inter', -apple-system, sans-serif; max-width: 620px; margin: auto; padding: 32px 24px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h2 style="color: #0284c7; margin: 0; font-size: 24px; letter-spacing: -0.5px;">ACTINURA TECH ACADEMY</h2>
          <p style="color: #64748b; font-size: 13px; margin: 4px 0 0 0; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;">National Hackathon 2026</p>
        </div>
        
        <div style="background: linear-gradient(135deg, #0284c7 0%, #2563eb 100%); color: white; padding: 20px; border-radius: 12px; margin-bottom: 24px; text-align: center;">
          <h3 style="margin: 0 0 8px 0; font-size: 20px; font-weight: 700;">Registration Confirmed! 🎉</h3>
          <p style="margin: 0; font-size: 14px; opacity: 0.95;">Welcome to India's premier high-impact engineering hackathon.</p>
          <div style="display: inline-block; background-color: rgba(255,255,255,0.2); padding: 6px 14px; border-radius: 8px; margin-top: 12px; font-mono; font-weight: bold; font-size: 15px; letter-spacing: 0.5px;">
            Registration ID: ${reg.registration_id}
          </div>
        </div>

        <p style="color: #334155; font-size: 15px;">Dear <strong>${reg.full_name}</strong>,</p>
        <p style="color: #475569; font-size: 14px; line-height: 1.6;">
          Thank you for registering for the <strong>Actinura National Hackathon 2026</strong>. Your team/entry has been recorded in our official database.
        </p>

        <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 18px; margin: 20px 0;">
          <h4 style="margin: 0 0 12px 0; color: #0f172a; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">Your Registration Details:</h4>
          <table style="width: 100%; border-collapse: collapse; font-size: 13px; color: #334155;">
            <tr><td style="padding: 6px 0; border-bottom: 1px solid #f1f5f9; width: 40%; font-weight: 600;">Track / Domain:</td><td style="padding: 6px 0; border-bottom: 1px solid #f1f5f9; color: #0284c7; font-weight: bold;">${reg.hackathon_track}</td></tr>
            <tr><td style="padding: 6px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600;">Participation Type:</td><td style="padding: 6px 0; border-bottom: 1px solid #f1f5f9;">${reg.participation_type}</td></tr>
            ${reg.team_name ? `<tr><td style="padding: 6px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600;">Team Name:</td><td style="padding: 6px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600;">${reg.team_name} (Size: ${reg.team_size || 1})</td></tr>` : ''}
            <tr><td style="padding: 6px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600;">Institution / College:</td><td style="padding: 6px 0; border-bottom: 1px solid #f1f5f9;">${reg.college_name}</td></tr>
            <tr><td style="padding: 6px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600;">Registration / Roll No:</td><td style="padding: 6px 0; border-bottom: 1px solid #f1f5f9;">${reg.reg_no}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: 600;">Phone:</td><td style="padding: 6px 0;">${reg.phone}</td></tr>
          </table>
        </div>

        <div style="background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 10px; padding: 14px 18px; margin: 20px 0;">
          <h4 style="margin: 0 0 6px 0; color: #166534; font-size: 13px;">What Happens Next?</h4>
          <ul style="margin: 0; padding-left: 20px; font-size: 13px; color: #15803d; line-height: 1.6;">
            <li>Problem statements will be released on the official portal.</li>
            <li>Join our official Discord community to connect with mentors and judges.</li>
            <li>Bring your Registration ID on the day of the hackathon for quick check-in.</li>
          </ul>
        </div>

        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
        <p style="font-size: 12px; color: #64748b; text-align: center; margin: 0;">
          Actinura Tech Academy — High-Impact Technology Education & Innovation Labs<br/>
          📧 contact@actinura.com &nbsp;|&nbsp; 📞 +91 92812 98537
        </p>
      </div>
    `
  };
}

export function generateHackathonAdminAlertEmail(reg) {
  const companyEmail = process.env.COMPANY_EMAIL || 'contact@actinura.com';
  return {
    to: companyEmail,
    subject: `🚨 New Hackathon Registration: ${reg.full_name} (${reg.participation_type} - ${reg.hackathon_track})`,
    text: `New Hackathon Registration Alert!\n\nID: ${reg.registration_id}\nName: ${reg.full_name}\nEmail: ${reg.email}\nPhone: ${reg.phone}\nReg No: ${reg.reg_no}\nCollege: ${reg.college_name}\nTrack: ${reg.hackathon_track}\nType: ${reg.participation_type} ${reg.team_name ? `(Team: ${reg.team_name})` : ''}\nRegistered at: ${new Date().toLocaleString('en-IN')}`,
    html: `
      <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
        <h3 style="color: #0284c7; margin-top: 0;">Actinura Internal Alert</h3>
        <h2 style="color: #0f172a; margin-top: 4px;">New Hackathon Registration Received! 🚀</h2>
        <p style="color: #475569; font-size: 14px;">A new candidate has registered for the Actinura National Hackathon 2026. Details below:</p>
        
        <table style="width: 100%; border-collapse: collapse; font-size: 13px; color: #1e293b; background: #f8fafc; border-radius: 8px; padding: 12px; margin: 16px 0;">
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold; width: 35%;">Registration ID:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-mono; color: #2563eb; font-weight: bold;">${reg.registration_id}</td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Full Name:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${reg.full_name}</td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Email:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${reg.email}">${reg.email}</a></td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Phone:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${reg.phone}</td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Reg / Roll No:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${reg.reg_no}</td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">College / University:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${reg.college_name}</td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Degree & Branch:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${reg.degree_branch || 'N/A'} (${reg.year_of_study || 'N/A'})</td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Track / Domain:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; color: #0284c7; font-weight: bold;">${reg.hackathon_track}</td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Participation:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${reg.participation_type} ${reg.team_name ? `| Team: ${reg.team_name} (Size: ${reg.team_size})` : ''}</td></tr>
          ${reg.team_members ? `<tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Team Members:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${reg.team_members}</td></tr>` : ''}
          ${reg.github_profile ? `<tr><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">GitHub / Portfolio:</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;"><a href="${reg.github_profile}">${reg.github_profile}</a></td></tr>` : ''}
          ${reg.project_title_idea ? `<tr><td style="padding: 8px 12px; font-weight: bold;">Project Idea:</td><td style="padding: 8px 12px;">${reg.project_title_idea}</td></tr>` : ''}
        </table>
        
        <p style="font-size: 12px; color: #94a3b8; margin-top: 16px;">This record has been safely committed to the database. Alert dispatched to contact@actinura.com.</p>
      </div>
    `
  };
}
