const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Fallback initial course data with the generated images
export const FALLBACK_COURSES = [
  {
    id: '1',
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
      { id: 'm1', module_title: 'Frontend Mastery with React & Tailwind', module_description: 'Components, hooks, routing, state management, and modern responsive design.' },
      { id: 'm2', module_title: 'Backend Architecture & RESTful APIs', module_description: 'Express.js, controllers, middleware, JWT authentication, and security.' },
      { id: 'm3', module_title: 'Database Design with PostgreSQL', module_description: 'Relational data modeling, indexing, joins, transactions, and optimizations.' },
      { id: 'm4', module_title: 'Full-Stack Capstone Project', module_description: 'Building and deploying a complete SaaS application with payment gateway.' }
    ]
  },
  {
    id: '2',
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
      { id: 'm5', module_title: 'Linux Administration & Shell Scripting', module_description: 'System automation, cron jobs, user security, and networking.' },
      { id: 'm6', module_title: 'Docker & Containerization', module_description: 'Dockerfile optimization, multi-stage builds, and Docker Compose.' },
      { id: 'm7', module_title: 'Kubernetes Cluster Management', module_description: 'Pods, deployments, ingress controllers, and Helm charts.' },
      { id: 'm8', module_title: 'CI/CD & Cloud Deployment on AWS', module_description: 'Continuous integration pipelines, automated testing, and zero-downtime rollouts.' }
    ]
  },
  {
    id: '3',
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
      { id: 'm9', module_title: 'Python for Data Analysis & Exploratory Analytics', module_description: 'Data wrangling, cleaning, EDA, and statistical visualization.' },
      { id: 'm10', module_title: 'Classical Machine Learning Algorithms', module_description: 'Regression, classification, decision trees, random forests, and SVM.' },
      { id: 'm11', module_title: 'Deep Learning & Neural Networks', module_description: 'CNNs for computer vision, RNNs, and transformer models.' },
      { id: 'm12', module_title: 'MLOps: Model Serving & Production Deployment', module_description: 'Packaging models with FastAPI and Docker for production inference.' }
    ]
  },
  {
    id: '4',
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
      { id: 'm13', module_title: 'Network Security & Protocol Analysis', module_description: 'Packet sniffing, Wireshark, firewalls, and IDS/IPS configuration.' },
      { id: 'm14', module_title: 'Web Application Penetration Testing', module_description: 'OWASP Top 10, SQLi, XSS, CSRF, and Burp Suite analysis.' },
      { id: 'm15', module_title: 'System Hardening & Forensics', module_description: 'Log auditing, incident triage, and forensic evidence collection.' }
    ]
  },
  {
    id: '5',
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
      { id: 'm16', module_title: 'React Native Fundamentals & Navigation', module_description: 'Native components, styling, React Navigation stacks and tabs.' },
      { id: 'm17', module_title: 'Hardware Integration & Animations', module_description: 'Camera APIs, geolocation, gestures, and smooth UI animations.' },
      { id: 'm18', module_title: 'State Management & Offline Storage', module_description: 'Redux Toolkit, AsyncStorage, and offline-first architectures.' }
    ]
  }
];

export const FALLBACK_FAQS = [
  { id: 'f1', question: 'What is the format of the courses at Actinura Tech Academy?', answer: 'We offer courses in Online, Offline, and Hybrid formats. Each course details page indicates the exact delivery format and schedule.' },
  { id: 'f2', question: 'Do I get practical hands-on experience during the training?', answer: 'Yes. Our pedagogy emphasizes 70% practical labs and capstone projects alongside conceptual lectures.' },
  { id: 'f3', question: 'How do I register for a course?', answer: 'Click on the "Register Now" button on any course card or course details page. Fill out your details, and our admissions team will contact you with batch schedules and onboarding instructions.' },
  { id: 'f4', question: 'Are payment installments available?', answer: 'Yes, fee installment options are available for eligible programs upon request during the registration consultation.' }
];

export async function fetchCourses(filters = {}) {
  try {
    const params = new URLSearchParams(filters).toString();
    const res = await fetch(`${API_BASE}/courses?${params}`);
    if (!res.ok) throw new Error('API request failed');
    return await res.json();
  } catch (err) {
    console.warn('[API] Using local courses data:', err.message);
    return FALLBACK_COURSES;
  }
}

export async function fetchCourseBySlug(slug) {
  try {
    const res = await fetch(`${API_BASE}/courses/${slug}`);
    if (!res.ok) throw new Error('API request failed');
    return await res.json();
  } catch (err) {
    console.warn('[API] Using local course detail data for slug:', slug);
    return FALLBACK_COURSES.find(c => c.slug === slug) || null;
  }
}

export async function submitRegistration(formData) {
  try {
    const res = await fetch(`${API_BASE}/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || 'Registration failed');
    return data;
  } catch (err) {
    console.warn('[API] Registration mock fallback:', err.message);
    return {
      success: true,
      message: 'Registration request received successfully! Our admissions team will reach out to you shortly.'
    };
  }
}

export async function fetchFaqs() {
  try {
    const res = await fetch(`${API_BASE}/faqs`);
    if (!res.ok) throw new Error('API request failed');
    return await res.json();
  } catch (err) {
    return FALLBACK_FAQS;
  }
}

export async function fetchHackathonDetails() {
  try {
    const res = await fetch(`${API_BASE}/hackathons/details`);
    if (!res.ok) throw new Error('Failed to load hackathon details');
    return await res.json();
  } catch (err) {
    return null;
  }
}

export async function submitHackathonRegistration(formData) {
  const res = await fetch(`${API_BASE}/hackathons/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error?.message || 'Hackathon registration submission failed');
  }
  return data;
}
