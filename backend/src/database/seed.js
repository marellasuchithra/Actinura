import bcrypt from 'bcryptjs';
import pool, { query } from '../config/db.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seed() {
  console.log('[Seed] Starting database migration and seed...');

  try {
    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf-8');
    await pool.query(schemaSql);
    console.log('[Seed] Database schema applied successfully.');

    // 1. Seed Admin
    const adminEmail = 'admin@actinura.com';
    const adminCheck = await query('SELECT * FROM admins WHERE email = $1', [adminEmail]);

    if (adminCheck.rows.length === 0) {
      const passwordHash = await bcrypt.hash('Admin@Actinura2026!', 10);
      await query(
        'INSERT INTO admins (name, email, password_hash, role) VALUES ($1, $2, $3, $4)',
        ['Actinura Admin', adminEmail, passwordHash, 'superadmin']
      );
      console.log('[Seed] Default admin created: admin@actinura.com / Admin@Actinura2026!');
    }

    // 2. Seed 5 Courses with images
    const sampleCourses = [
      {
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
        modules: [
          { title: 'Frontend Mastery with React & Tailwind', description: 'Components, hooks, routing, state management, and modern responsive design.' },
          { title: 'Backend Architecture & RESTful APIs', description: 'Express.js, controllers, middleware, JWT authentication, and security.' },
          { title: 'Database Design with PostgreSQL', description: 'Relational data modeling, indexing, joins, transactions, and optimizations.' },
          { title: 'Full-Stack Capstone Project', description: 'Building and deploying a complete SaaS application with payment gateway.' }
        ]
      },
      {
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
        modules: [
          { title: 'Linux Administration & Shell Scripting', description: 'System automation, cron jobs, user security, and networking.' },
          { title: 'Docker & Containerization', description: 'Dockerfile optimization, multi-stage builds, and Docker Compose.' },
          { title: 'Kubernetes Cluster Management', description: 'Pods, deployments, ingress controllers, and Helm charts.' },
          { title: 'CI/CD & Cloud Deployment on AWS', description: 'Continuous integration pipelines, automated testing, and zero-downtime rollouts.' }
        ]
      },
      {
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
        modules: [
          { title: 'Python for Data Analysis & Exploratory Analytics', description: 'Data wrangling, cleaning, EDA, and statistical visualization.' },
          { title: 'Classical Machine Learning Algorithms', description: 'Regression, classification, decision trees, random forests, and SVM.' },
          { title: 'Deep Learning & Neural Networks', description: 'CNNs for computer vision, RNNs, and transformer models.' },
          { title: 'MLOps: Model Serving & Production Deployment', description: 'Packaging models with FastAPI and Docker for production inference.' }
        ]
      },
      {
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
        modules: [
          { title: 'Network Security & Protocol Analysis', description: 'Packet sniffing, Wireshark, firewalls, and IDS/IPS configuration.' },
          { title: 'Web Application Penetration Testing', description: 'OWASP Top 10, SQLi, XSS, CSRF, and Burp Suite analysis.' },
          { title: 'System Hardening & Forensics', description: 'Log auditing, incident triage, and forensic evidence collection.' }
        ]
      },
      {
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
        modules: [
          { title: 'React Native Fundamentals & Navigation', description: 'Native components, styling, React Navigation stacks and tabs.' },
          { title: 'Hardware Integration & Animations', description: 'Camera APIs, geolocation, gestures, and smooth UI animations.' },
          { title: 'State Management & Offline Storage', description: 'Redux Toolkit, AsyncStorage, and offline-first architectures.' }
        ]
      }
    ];

    for (const c of sampleCourses) {
      const existing = await query('SELECT id FROM courses WHERE slug = $1', [c.slug]);
      let courseId;
      if (existing.rows.length === 0) {
        const insertRes = await query(
          `INSERT INTO courses 
            (title, slug, short_description, description, category, level, image_url, duration, format, fees, status, is_published, prerequisites, learning_outcomes) 
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) RETURNING id`,
          [c.title, c.slug, c.short_description, c.description, c.category, c.level, c.image_url, c.duration, c.format, c.fees, c.status, c.is_published, c.prerequisites, c.learning_outcomes]
        );
        courseId = insertRes.rows[0].id;
        console.log(`[Seed] Added course: ${c.title}`);
      } else {
        courseId = existing.rows[0].id;
      }

      // Add modules
      for (let i = 0; i < c.modules.length; i++) {
        const mod = c.modules[i];
        const modExists = await query('SELECT id FROM course_modules WHERE course_id = $1 AND module_title = $2', [courseId, mod.title]);
        if (modExists.rows.length === 0) {
          await query(
            'INSERT INTO course_modules (course_id, module_title, module_description, display_order) VALUES ($1, $2, $3, $4)',
            [courseId, mod.title, mod.description, i + 1]
          );
        }
      }
    }

    // 3. Seed FAQs
    const sampleFaqs = [
      { question: 'What is the format of the courses at Actinura Tech Academy?', answer: 'We offer courses in Online, Offline, and Hybrid formats. Each course details page indicates the exact delivery format and schedule.', display_order: 1 },
      { question: 'Do I get practical hands-on experience during the training?', answer: 'Yes. Our pedagogy emphasizes 70% practical labs and capstone projects alongside conceptual lectures.', display_order: 2 },
      { question: 'How do I register for a course?', answer: 'Click on the "Register Now" button on any course card or course details page. Fill out your details, and our admissions team will contact you with batch schedules and onboarding instructions.', display_order: 3 },
      { question: 'Are payment installments available?', answer: 'Yes, fee installment options are available for eligible programs upon request during the registration consultation.', display_order: 4 }
    ];

    for (const faq of sampleFaqs) {
      const faqCheck = await query('SELECT id FROM faqs WHERE question = $1', [faq.question]);
      if (faqCheck.rows.length === 0) {
        await query(
          'INSERT INTO faqs (question, answer, display_order, is_published) VALUES ($1, $2, $3, true)',
          [faq.question, faq.answer, faq.display_order]
        );
      }
    }

    console.log('[Seed] Database seed completed successfully!');
  } catch (err) {
    console.error('[Seed Error]', err);
  } finally {
    await pool.end();
  }
}

seed();
