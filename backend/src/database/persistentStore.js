import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';

const DATA_DIR = path.resolve(process.cwd(), 'backend/data');
const DB_FILE = path.join(DATA_DIR, 'database.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial dataset to seed persistent store if empty
const INITIAL_DATA = {
  admins: [
    {
      id: 'admin-1',
      name: 'Actinura Admin',
      email: 'admin@actinura.com',
      // bcrypt hash for Admin@Actinura2026!
      password_hash: bcrypt.hashSync('Admin@Actinura2026!', 10),
      role: 'superadmin',
      created_at: new Date().toISOString()
    }
  ],
  courses: [
    {
      id: 'c1',
      title: 'Full-Stack Web Development',
      slug: 'full-stack-web-development',
      short_description: 'Master modern full-stack engineering with React, Node.js, Express, and PostgreSQL.',
      description: 'Comprehensive industry-aligned program designed to turn learners into production-ready full-stack software engineers. Covers modern JavaScript, React 18, state management, REST API architecture, database design with PostgreSQL, security best practices, and CI/CD deployment.',
      category: 'Software Engineering',
      level: 'Intermediate',
      image_url: '/courses/full-stack-web-development.jpg',
      duration: '16 Weeks',
      format: 'Hybrid',
      fees: 0,
      status: 'Open for Enquiries',
      is_published: true,
      prerequisites: ['Basic HTML, CSS, and JavaScript fundamentals'],
      learning_outcomes: [
        'Architect scalable full-stack web applications',
        'Build secure RESTful APIs with Node.js and Express',
        'Design robust relational schemas in PostgreSQL',
        'Deploy applications to cloud production environments'
      ],
      created_at: new Date('2026-11-01').toISOString()
    },
    {
      id: 'c2',
      title: 'Cloud Computing & DevOps Engineering',
      slug: 'cloud-computing-devops',
      short_description: 'Learn modern DevOps workflows: AWS, Docker, Kubernetes, Terraform, and CI/CD pipelines.',
      description: 'Hands-on practical training on modern cloud architecture and continuous deployment. Learn how top tech companies scale, containerize, monitor, and automate infrastructure.',
      category: 'Cloud & Infrastructure',
      level: 'Advanced',
      image_url: '/courses/cloud-computing-devops.jpg',
      duration: '14 Weeks',
      format: 'Online',
      fees: 0,
      status: 'Open for Enquiries',
      is_published: true,
      prerequisites: ['Linux command line basics, basic networking'],
      learning_outcomes: [
        'Design secure AWS multi-tier cloud infrastructure',
        'Containerize microservices using Docker',
        'Orchestrate production clusters with Kubernetes',
        'Automate deployments with GitHub Actions and Terraform'
      ],
      created_at: new Date('2026-11-02').toISOString()
    },
    {
      id: 'c3',
      title: 'Data Science & Artificial Intelligence',
      slug: 'data-science-ai',
      short_description: 'Transform data into predictive intelligence with Python, Machine Learning, and Deep Learning.',
      description: 'A deep dive into statistical analysis, machine learning algorithms, data engineering pipelines, and neural networks. Build real-world predictive models and NLP applications.',
      category: 'Data & AI',
      level: 'Intermediate',
      image_url: '/courses/data-science-ai.jpg',
      duration: '18 Weeks',
      format: 'Hybrid',
      fees: 0,
      status: 'Open for Enquiries',
      is_published: true,
      prerequisites: ['Basic Python programming, high school mathematics'],
      learning_outcomes: [
        'Analyze complex datasets with Pandas, NumPy, and Matplotlib',
        'Train supervised and unsupervised machine learning models',
        'Build deep learning neural networks with TensorFlow and PyTorch',
        'Deploy machine learning models as production web APIs'
      ],
      created_at: new Date('2026-11-03').toISOString()
    },
    {
      id: 'c4',
      title: 'Cybersecurity & Ethical Hacking',
      slug: 'cybersecurity-ethical-hacking',
      short_description: 'Defend digital systems and master penetration testing, network defense, and vulnerability assessment.',
      description: 'Comprehensive cybersecurity program focused on ethical hacking, defensive security operations, threat modeling, and incident response.',
      category: 'Security',
      level: 'Intermediate',
      image_url: '/courses/cybersecurity.jpg',
      duration: '12 Weeks',
      format: 'Offline',
      fees: 0,
      status: 'Open for Enquiries',
      is_published: true,
      prerequisites: ['Networking fundamentals, operating systems basics'],
      learning_outcomes: [
        'Conduct vulnerability assessments and penetration tests',
        'Secure Linux and Windows networks against intrusion',
        'Analyze web application vulnerabilities (OWASP Top 10)',
        'Implement cryptographic protocols and identity controls'
      ],
      created_at: new Date('2026-11-04').toISOString()
    },
    {
      id: 'c5',
      title: 'Mobile Application Development',
      slug: 'mobile-app-development',
      short_description: 'Build native-grade cross-platform iOS and Android mobile apps using React Native.',
      description: 'Learn to design, build, test, and release polished mobile applications for iOS and Android using React Native, native modules, device APIs, and state management.',
      category: 'Mobile Development',
      level: 'Beginner',
      image_url: '/courses/mobile-app-development.jpg',
      duration: '12 Weeks',
      format: 'Online',
      fees: 0,
      status: 'Open for Enquiries',
      is_published: true,
      prerequisites: ['Basic JavaScript and React concepts'],
      learning_outcomes: [
        'Develop cross-platform apps with single codebase in React Native',
        'Integrate device hardware APIs (Camera, GPS, Notifications)',
        'Manage offline state and asynchronous data synchronization',
        'Publish apps to Apple App Store and Google Play Store'
      ],
      created_at: new Date('2026-11-05').toISOString()
    }
  ],
  course_modules: [
    { id: 'm1', course_id: 'c1', module_title: 'Frontend Mastery with React & Tailwind', module_description: 'Components, hooks, routing, state management, and modern responsive design.', display_order: 1 },
    { id: 'm2', course_id: 'c1', module_title: 'Backend Architecture & RESTful APIs', module_description: 'Express.js, controllers, middleware, JWT authentication, and security.', display_order: 2 },
    { id: 'm3', course_id: 'c1', module_title: 'Database Design with PostgreSQL', module_description: 'Relational data modeling, indexing, joins, transactions, and optimizations.', display_order: 3 },
    { id: 'm4', course_id: 'c1', module_title: 'Full-Stack Capstone Project', module_description: 'Building and deploying a complete SaaS application with payment gateway.', display_order: 4 }
  ],
  enquiries: [
    {
      id: 'enq-1',
      name: 'Aarav Patel',
      email: 'aarav@example.com',
      phone: '+91 9876543210',
      course_id: 'c1',
      education: 'B.Tech CSE',
      preferred_schedule: 'Weekend Cohort',
      message: 'Looking to switch career to full-stack engineering.',
      status: 'New',
      created_at: new Date('2026-11-08T10:30:00Z').toISOString()
    },
    {
      id: 'enq-2',
      name: 'Sneha Rao',
      email: 'sneha@example.com',
      phone: '+91 9876543211',
      course_id: 'c2',
      education: 'Working Professional',
      preferred_schedule: 'Evening Classes',
      message: 'Interested in AWS & Kubernetes certification modules.',
      status: 'Contacted',
      created_at: new Date('2026-11-07T14:15:00Z').toISOString()
    },
    {
      id: 'enq-3',
      name: 'Vikram Singh',
      email: 'vikram@example.com',
      phone: '+91 9876543212',
      course_id: 'c3',
      education: 'MCA Graduate',
      preferred_schedule: 'Hybrid',
      message: 'Seeking hands-on deep learning capstone experience.',
      status: 'Resolved',
      created_at: new Date('2026-11-06T09:00:00Z').toISOString()
    }
  ],
  payments: [
    {
      id: 'pay-1',
      order_id: 'order_DA9812401',
      payment_id: 'pay_9812401',
      course_id: 'c1',
      amount: 40500,
      currency: 'INR',
      status: 'captured',
      receipt: 'REC-FS-01',
      created_at: new Date('2026-11-08T11:00:00Z').toISOString()
    }
  ],
  faqs: [
    { id: 'f1', question: 'What is the format of the courses at Actinura Tech Academy?', answer: 'We offer courses in Online, Offline, and Hybrid formats. Each course details page indicates the exact delivery format and schedule.', display_order: 1, is_published: true },
    { id: 'f2', question: 'Do I get practical hands-on experience during the training?', answer: 'Yes. Our pedagogy emphasizes 70% practical labs and capstone projects alongside conceptual lectures.', display_order: 2, is_published: true },
    { id: 'f3', question: 'How do I register for a course?', answer: 'Click on the "Register Now" button on any course card or course details page. Fill out your details, and our admissions team will contact you with batch schedules and onboarding instructions.', display_order: 3, is_published: true },
    { id: 'f4', question: 'Are payment installments available?', answer: 'Yes, fee installment options are available for eligible programs upon request during the registration consultation.', display_order: 4, is_published: true }
  ]
};

// Initialize file if not existing
function loadData() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_DATA, null, 2), 'utf-8');
      return JSON.parse(JSON.stringify(INITIAL_DATA));
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    return JSON.parse(JSON.stringify(INITIAL_DATA));
  }
}

function saveData(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('[PersistentStore Save Error]', err.message);
  }
}

/**
 * Executes a simulated query against the persistent disk store
 */
export async function executePersistentQuery(sql, params = []) {
  const cleanSql = sql.replace(/\s+/g, ' ').trim();
  const data = loadData();

  // 1. SELECT COUNT FROM ...
  if (/SELECT COUNT\(\*\) FROM courses/i.test(cleanSql)) {
    if (/is_published\s*=\s*true/i.test(cleanSql)) {
      const count = data.courses.filter(c => c.is_published).length;
      return { rows: [{ count: String(count) }], rowCount: 1 };
    }
    return { rows: [{ count: String(data.courses.length) }], rowCount: 1 };
  }

  if (/SELECT COUNT\(\*\) FROM enquiries/i.test(cleanSql)) {
    if (params && params[0]) {
      const count = data.enquiries.filter(e => e.status === params[0]).length;
      return { rows: [{ count: String(count) }], rowCount: 1 };
    }
    return { rows: [{ count: String(data.enquiries.length) }], rowCount: 1 };
  }

  // 2. SELECT FROM admins
  if (/SELECT.*FROM admins WHERE email/i.test(cleanSql)) {
    const email = params[0]?.toLowerCase().trim();
    const admin = data.admins.find(a => a.email.toLowerCase() === email);
    return { rows: admin ? [admin] : [], rowCount: admin ? 1 : 0 };
  }
  if (/SELECT.*FROM admins WHERE id/i.test(cleanSql)) {
    const admin = data.admins.find(a => a.id === params[0]);
    return { rows: admin ? [admin] : [], rowCount: admin ? 1 : 0 };
  }

  // 3. SELECT FROM courses
  if (/SELECT.*FROM courses WHERE slug/i.test(cleanSql)) {
    const slug = params[0];
    const course = data.courses.find(c => c.slug === slug);
    return { rows: course ? [course] : [], rowCount: course ? 1 : 0 };
  }
  if (/SELECT.*FROM courses WHERE id/i.test(cleanSql)) {
    const id = params[0];
    const course = data.courses.find(c => c.id === id);
    return { rows: course ? [course] : [], rowCount: course ? 1 : 0 };
  }
  if (/SELECT.*FROM courses/i.test(cleanSql)) {
    let courses = data.courses;
    if (/is_published\s*=\s*true/i.test(cleanSql)) {
      courses = courses.filter(c => c.is_published);
    }
    return { rows: courses, rowCount: courses.length };
  }

  // 4. SELECT FROM course_modules
  if (/SELECT.*FROM course_modules WHERE course_id/i.test(cleanSql)) {
    const courseId = params[0];
    const modules = data.course_modules.filter(m => m.course_id === courseId);
    return { rows: modules, rowCount: modules.length };
  }

  // 5. INSERT INTO courses
  if (/INSERT INTO courses/i.test(cleanSql)) {
    const newCourse = {
      id: 'c_' + Date.now().toString(36),
      title: params[0],
      slug: params[1],
      short_description: params[2],
      description: params[3],
      category: params[4],
      level: params[5],
      image_url: params[6],
      duration: params[7],
      format: params[8],
      fees: Number(params[9]) || 0,
      status: params[10],
      is_published: Boolean(params[11]),
      prerequisites: params[12] || [],
      learning_outcomes: params[13] || [],
      created_at: new Date().toISOString()
    };
    data.courses.unshift(newCourse);
    saveData(data);
    return { rows: [newCourse], rowCount: 1 };
  }

  // 6. UPDATE courses
  if (/UPDATE courses SET/i.test(cleanSql)) {
    const id = params[14];
    const idx = data.courses.findIndex(c => c.id === id);
    if (idx !== -1) {
      data.courses[idx] = {
        ...data.courses[idx],
        title: params[0],
        slug: params[1],
        short_description: params[2],
        description: params[3],
        category: params[4],
        level: params[5],
        image_url: params[6],
        duration: params[7],
        format: params[8],
        fees: Number(params[9]),
        status: params[10],
        is_published: Boolean(params[11]),
        updated_at: new Date().toISOString()
      };
      saveData(data);
      return { rows: [data.courses[idx]], rowCount: 1 };
    }
  }

  // 7. DELETE courses
  if (/DELETE FROM courses WHERE id/i.test(cleanSql)) {
    const id = params[0];
    data.courses = data.courses.filter(c => c.id !== id);
    saveData(data);
    return { rows: [], rowCount: 1 };
  }

  // 8. INSERT INTO enquiries
  if (/INSERT INTO enquiries/i.test(cleanSql)) {
    const newEnquiry = {
      id: 'enq_' + Date.now().toString(36),
      name: params[0],
      email: params[1],
      phone: params[2],
      course_id: params[3],
      education: params[4],
      preferred_schedule: params[5],
      message: params[6],
      status: 'New',
      created_at: new Date().toISOString()
    };
    data.enquiries.unshift(newEnquiry);
    saveData(data);
    return { rows: [newEnquiry], rowCount: 1 };
  }

  // 9. SELECT FROM enquiries
  if (/SELECT.*FROM enquiries/i.test(cleanSql)) {
    const enriched = data.enquiries.map(e => {
      const course = data.courses.find(c => c.id === e.course_id);
      return { ...e, course_title: course?.title || 'General Enquiry' };
    });
    return { rows: enriched, rowCount: enriched.length };
  }

  // 10. UPDATE enquiries status
  if (/UPDATE enquiries SET status/i.test(cleanSql)) {
    const [status, id] = params;
    const item = data.enquiries.find(e => e.id === id);
    if (item) {
      item.status = status;
      item.updated_at = new Date().toISOString();
      saveData(data);
      return { rows: [item], rowCount: 1 };
    }
  }

  // 11. INSERT INTO payments
  if (/INSERT INTO payments/i.test(cleanSql)) {
    const newPayment = {
      id: 'pay_' + Date.now().toString(36),
      order_id: params[0],
      course_id: params[1],
      amount: params[2],
      currency: 'INR',
      status: 'created',
      receipt: params[3],
      metadata: typeof params[4] === 'string' ? JSON.parse(params[4]) : params[4],
      created_at: new Date().toISOString()
    };
    data.payments.unshift(newPayment);
    saveData(data);
    return { rows: [newPayment], rowCount: 1 };
  }

  // 12. UPDATE payments
  if (/UPDATE payments/i.test(cleanSql)) {
    const orderId = params[params.length - 1];
    const item = data.payments.find(p => p.order_id === orderId);
    if (item) {
      if (params.length === 3) {
        item.payment_id = params[0];
        item.signature = params[1];
        item.status = 'captured';
      } else {
        item.status = 'refunded';
      }
      item.updated_at = new Date().toISOString();
      saveData(data);
      return { rows: [item], rowCount: 1 };
    }
  }

  // 13. SELECT FROM payments
  if (/SELECT.*FROM payments/i.test(cleanSql)) {
    const enriched = data.payments.map(p => {
      const course = data.courses.find(c => c.id === p.course_id);
      return { ...p, course_title: course?.title || p.metadata?.courseTitle || 'Technical Course' };
    });
    return { rows: enriched, rowCount: enriched.length };
  }

  // 14. SELECT FROM faqs
  if (/SELECT.*FROM faqs/i.test(cleanSql)) {
    return { rows: data.faqs, rowCount: data.faqs.length };
  }

  // 15. INSERT INTO hackathon_registrations
  if (/INSERT INTO hackathon_registrations/i.test(cleanSql)) {
    if (!data.hackathon_registrations) data.hackathon_registrations = [];
    const newReg = {
      id: 'hack_reg_' + Date.now().toString(36),
      registration_id: params[0],
      full_name: params[1],
      email: params[2],
      phone: params[3],
      reg_no: params[4],
      college_name: params[5],
      degree_branch: params[6],
      year_of_study: params[7],
      participation_type: params[8],
      team_name: params[9],
      team_size: params[10],
      team_members: params[11],
      hackathon_track: params[12],
      project_title_idea: params[13],
      github_profile: params[14],
      status: 'Registered',
      created_at: new Date().toISOString()
    };
    data.hackathon_registrations.unshift(newReg);
    saveData(data);
    return { rows: [newReg], rowCount: 1 };
  }

  // 16. SELECT FROM hackathon_registrations
  if (/SELECT.*FROM hackathon_registrations/i.test(cleanSql)) {
    if (!data.hackathon_registrations) data.hackathon_registrations = [];
    return { rows: data.hackathon_registrations, rowCount: data.hackathon_registrations.length };
  }

  return { rows: [], rowCount: 0 };
}
