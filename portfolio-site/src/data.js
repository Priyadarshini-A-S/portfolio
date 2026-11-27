// ─── Personal ────────────────────────────────────────────────────────────────
export const PERSONAL = {
  name: 'Priyadarshini A S',
  role: 'Aspiring AI Engineer',
  email: 'arumugam.priyadarshinis@gmail.com',
  phone: '+91 77083 66315',
  phoneHref: 'tel:+917708366315',
  linkedin: 'https://www.linkedin.com/in/priyadarshini-a-s-a32a70333/',
  github: 'https://github.com/Priyadarshini-A-S',
}

// ─── Navigation ───────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Languages', href: '#languages' },
  { label: 'Profiles', href: '#profiles' },
  { label: 'Contact', href: '#contact' },
]

// ─── Headline stats ───────────────────────────────────────────────────────────
export const STATS = [
  { value: '8.61', label: 'CGPA (B.E. CSE)' },
  { value: '3', label: 'AI / ML Internships' },
  { value: '200+', label: 'Hours of Speech Data Processed' },
  { value: '1300+', label: 'Coding Problems Solved' },
]

// ─── Focus areas (marquee) ────────────────────────────────────────────────────
export const FOCUS_AREAS = [
  'Machine Learning', 'Deep Learning', 'Federated Learning', 'Speech AI & TTS',
  'NLP', 'LLMs & Agentic AI', 'Data Pipelines', 'Predictive Maintenance', 'Cloud (AWS)',
]

// ─── Education ────────────────────────────────────────────────────────────────
export const EDUCATION = [
  { degree: 'B.E. Computer Science & Engineering', school: 'Sri Eshwar College of Engineering', score: 'CGPA 8.61 (up to 5th Sem)', years: '2024 – 2028' },
  { degree: 'Class XII (CBSE)', school: 'Spring Valley School, Calicut', score: '91%', years: '2022 – 2024' },
  { degree: 'Class X (CBSE)', school: 'Spring Valley School, Calicut', score: '96.8%', years: '2020 – 2022' },
]

// ─── Skills ───────────────────────────────────────────────────────────────────
export const SKILLS = {
  'AI & Machine Learning': {
    icon: 'Brain',
    color: 'from-[#80ED99]/15 to-[#57CC99]/5',
    border: 'border-[#80ED99]/20',
    badge: 'bg-[#80ED99]/10 text-[#C7F9CC] border-[#80ED99]/20',
    items: ['PyTorch', 'Scikit-learn', 'XGBoost', 'LSTM', 'Federated Learning (Flower)', 'NLP', 'Speech / TTS', 'Model Evaluation'],
  },
  'Generative & Agentic AI': {
    icon: 'Sparkles',
    color: 'from-[#C7F9CC]/20 to-[#57CC99]/5',
    border: 'border-[#57CC99]/20',
    badge: 'bg-[#57CC99]/15 text-[#C7F9CC] border-[#57CC99]/25',
    items: ['LLMs', 'AI Agents', 'Prompt Engineering', 'n8n Automation', 'WhisperX', 'HiFi-GAN', 'FastPitch'],
  },
  'Data Engineering & Analytics': {
    icon: 'BarChart3',
    color: 'from-[#38A3A5]/20 to-[#38A3A5]/5',
    border: 'border-[#38A3A5]/20',
    badge: 'bg-[#38A3A5]/15 text-[#80ED99] border-[#38A3A5]/25',
    items: ['Pandas', 'NumPy', 'ETL & Data Pipelines', 'EDA', 'Matplotlib', 'Seaborn', 'Power BI', 'Excel'],
  },
  'Programming & Core CS': {
    icon: 'Code2',
    color: 'from-[#22577A]/30 to-[#22577A]/5',
    border: 'border-[#22577A]/30',
    badge: 'bg-[#22577A]/20 text-[#80ED99] border-[#22577A]/30',
    items: ['Python', 'SQL', 'Java', 'C', 'C++', 'DSA', 'OOP', 'DBMS'],
  },
  'Web, Databases & Cloud': {
    icon: 'Cloud',
    color: 'from-[#57CC99]/15 to-[#38A3A5]/5',
    border: 'border-[#57CC99]/15',
    badge: 'bg-[#57CC99]/10 text-[#C7F9CC] border-[#57CC99]/20',
    items: ['React', 'MERN', 'Django', 'Spring Boot', 'PostgreSQL', 'MySQL', 'MongoDB', 'AWS'],
  },
  'Tools & Platforms': {
    icon: 'Wrench',
    color: 'from-[#38A3A5]/15 to-[#22577A]/5',
    border: 'border-[#38A3A5]/15',
    badge: 'bg-[#38A3A5]/10 text-[#80ED99] border-[#38A3A5]/20',
    items: ['Git', 'GitHub', 'Jupyter', 'VS Code', 'FFmpeg', 'Vercel', 'Canva'],
  },
}

// ─── Experience ───────────────────────────────────────────────────────────────
export const EXPERIENCE = [
  {
    id: 1,
    role: 'Machine Learning Research Intern',
    company: 'National Institute of Technology (NIT), Calicut',
    duration: 'May 2026 – Jul 2026',
    type: 'Research',
    certificate: 'NITC_internship_certificate.jpg',
    description: 'Research on Text-to-Speech (TTS) for low-resource Indian languages, building the data foundation that speech models are trained on.',
    highlights: [
      'Built data preprocessing pipelines for 200+ hours of speech data',
      'Benchmarked 5+ machine learning models for Indic TTS research',
      'Ran the full research loop: literature review, data cleaning, experimentation, analysis and technical documentation',
    ],
    skills: ['Python', 'PyTorch', 'Data Pipelines', 'Speech Processing', 'TTS', 'Machine Learning', 'Research Methodology'],
  },
  {
    id: 2,
    role: 'Data Analytics & AI Intern',
    company: 'National Institute of Electronics & Information Technology (NIELIT), Calicut',
    duration: 'Dec 2025 · 4 weeks',
    type: 'Internship',
    certificate: 'NIELIT_internship_certificate.jpg',
    description: 'Internship in Data Analytics, AI and Web Development with Django. Built an end-to-end sentiment analysis pipeline on public opinion around Indian education policies.',
    highlights: [
      'Processed and analysed 4,000+ news articles end-to-end',
      'Reached 89% accuracy on sentiment classification',
      'Owned data collection, cleaning, transformation, EDA, visualisation and model evaluation in Python',
    ],
    skills: ['Python', 'Pandas', 'NumPy', 'NLP', 'EDA', 'Data Visualization', 'Model Evaluation', 'Django'],
  },
  {
    id: 3,
    role: 'AI Intern – LLMs, GenAI, Automation & AI Agents',
    company: 'Summer School 2026 · IIT Jammu × Techible & I3C',
    duration: 'Jun 2026 – Aug 2026',
    type: 'Academic',
    certificate: 'IITJammu_internship_certificate.jpg',
    description: 'Completed the Summer School 2026 internship programme on modern AI systems, hosted at IIT Jammu.',
    highlights: [
      'Studied LLM architectures, prompting and retrieval strategies',
      'Built AI automation workflows and agent-based systems',
    ],
    skills: ['LLMs', 'Agentic AI', 'Prompt Engineering', 'AI Automation'],
  },
]

// ─── Projects ─────────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: 1,
    title: 'Maverick AI – Federated Learning for Aircraft Predictive Maintenance',
    category: 'AI / ML · Research',
    year: '2026',
    short: 'Privacy-preserving LSTM model that predicts aircraft engine Remaining Useful Life across organisations.',
    description: 'An LSTM-based Remaining Useful Life (RUL) prediction system trained with federated learning (FedAvg), so multiple operators can collaborate on engine maintenance models without sharing raw data. Built on the NASA C-MAPSS dataset. The accompanying research paper cleared screening at NICEDT-2027.',
    tech: ['Python', 'PyTorch', 'Flower', 'LSTM', 'FedAvg', 'NASA C-MAPSS', 'NumPy', 'Pandas'],
    github: 'https://github.com/Priyadarshini-A-S/NICEDT-27',
    live: null,
  },
  {
    id: 2,
    title: 'Indic Text-to-Speech for Low-Resource Languages',
    category: 'Speech AI · Data Engineering',
    year: '2026',
    short: 'ETL-style speech data pipeline powering TTS for low-resource Indian languages.',
    description: 'An end-to-end speech data pipeline: ingestion with yt-dlp, transformation (audio conversion, noise reduction, voice activity detection, segmentation) and transcription with WhisperX, feeding IndicTTS models built on FastPitch and HiFi-GAN.',
    tech: ['Python', 'PyTorch', 'IndicTTS', 'FastPitch', 'HiFi-GAN', 'WhisperX', 'Silero VAD', 'FFmpeg'],
    github: null,
    live: null,
  },
  {
    id: 3,
    title: 'Wind Turbine Predictive Maintenance',
    category: 'AI / ML',
    year: '2026',
    short: 'ML system that analyses turbine operational data to flag failures before they happen.',
    description: 'A machine learning predictive maintenance system that analyses wind turbine operational data, detects potential failures and supports data-driven maintenance planning, including a federated (FedAvg) training setup.',
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'FedAvg', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    github: null,
    live: null,
  },
  {
    id: 4,
    title: 'Sentiment Analysis on Indian Education Policies',
    category: 'NLP · Data Analytics',
    year: '2025',
    short: 'NLP pipeline over 4,000+ news articles on NEP 2020, at 89% accuracy.',
    description: 'Built during the NIELIT internship: collects news coverage of Indian education policies, cleans and transforms the text, runs EDA and classifies sentiment with 89% accuracy, then visualises the trends.',
    tech: ['Python', 'NLP', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'],
    github: 'https://github.com/NarensGit/sentiment-analysis',
    live: null,
  },
  {
    id: 5,
    title: 'TypeBiometric – AI Typing Pattern Detection',
    category: 'AI / ML · Security',
    year: '2025',
    short: 'Behavioural biometric authentication via keystroke dynamics.',
    description: 'Authenticates users based on their unique typing rhythm, capturing keystroke timing features and training a classifier to distinguish genuine users from impostors as a second authentication factor.',
    tech: ['Python', 'Scikit-learn', 'NumPy', 'Pandas', 'Flask'],
    github: 'https://github.com/Priyadarshini-A-S/AIML_Project',
    live: null,
  },
  {
    id: 6,
    title: 'LifeLink – Blood Donor Network',
    category: 'Full Stack',
    year: '2025',
    short: 'Real-time platform connecting blood donors with recipients. Freshathon 2025 runner-up.',
    description: 'A community-driven blood donor network with real-time search, location-based matching and a dashboard for managing donation history and requests.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    github: 'https://github.com/Priyadarshini-A-S/journey-scribe-archive',
    live: null,
  },
  {
    id: 7,
    title: 'SECE College Network',
    category: 'Full Stack',
    year: '2026',
    short: 'Platform connecting students, alumni and faculty for collaboration.',
    description: 'An application that connects students, alumni and faculty to collaborate, share opportunities and build academic and professional networks.',
    tech: ['Spring Boot', 'PostgreSQL', 'React', 'Vite'],
    github: null,
    live: 'https://college-network.vercel.app/login',
  },
]

// ─── Certifications ───────────────────────────────────────────────────────────
export const CERTIFICATIONS = [
  { id: 1, title: 'Cloud Foundations', org: 'AWS Academy', file: 'Cloud_Foundation_certificate.jpg', logo: 'AWS_Logo.png' },
  { id: 2, title: 'AWS Certified Cloud Practitioner', org: 'Amazon Web Services', file: 'Cloud_Practitioner_certificate.jpg', logo: 'AWS_Logo.png' },
  { id: 3, title: 'Bootcamp on Artificial Intelligence', org: 'FutureSkills Prime & NIELIT Calicut', file: 'Futureskills_Prime_Certificate.jpg', logo: 'FUTURESKILLS_LOGO.png' },
  { id: 4, title: 'Product and Brand Management (Elite + Silver)', org: 'NPTEL · IIT Roorkee', file: 'Nptel_brand_certificate.jpg', logo: 'NPTEL_logo.png' },
  { id: 5, title: 'Design Thinking – A Primer (Elite, Top 5%)', org: 'NPTEL · IIT Madras', file: 'Nptel_design_certificate.jpg', logo: 'NPTEL_logo.png' },
  { id: 6, title: 'Mastering DSA using C and C++', org: 'Udemy', file: 'DSA_Udemy_certificate.jpg', logo: 'Udemy_logo.png' },
  { id: 7, title: 'The Complete Java Programmer', org: 'Udemy', file: 'Java_Udemy_certificate.jpg', logo: 'Udemy_logo.png' },
  { id: 8, title: 'SQL (Basic)', org: 'HackerRank', file: 'SQLBasic_certificate.jpg', logo: 'hackerrank_logo.png' },
  { id: 9, title: 'C++ Training', org: 'Spoken Tutorial, IIT Bombay', file: 'Cpp_Spoken_Certificate.jpg', logo: 'IITBombay_Logo.png' },
  { id: 10, title: 'C Training', org: 'Spoken Tutorial, IIT Bombay', file: 'C_Spoken_certificate.jpg', logo: 'IITBombay_Logo.png' },
  { id: 11, title: 'Goethe-Zertifikat A2', org: 'Goethe-Institut', file: 'A2_Goethe_certificate.jpg', logo: 'Goethe_Logo.png' },
  { id: 13, title: 'Goethe-Zertifikat A1', org: 'Goethe-Institut', file: 'A1_Goethe_certificate.jpg', logo: 'Goethe_Logo.png' },
  { id: 12, title: 'Introduction to Java', org: 'Sololearn', file: 'JavaIntermediate_Sololearn_certificate.jpg', logo: 'SoloLearn_logo.png' },
]

// ─── Achievements ─────────────────────────────────────────────────────────────
export const ACHIEVEMENTS = [
  {
    id: 1,
    type: 'award',
    title: 'Winner – Data Science Hackathon',
    subtitle: 'Dept. of CSE, Sri Eshwar College of Engineering',
    year: '2026',
  },
  {
    id: 2,
    type: 'research',
    title: 'Research Paper Cleared Screening – NICEDT-2027',
    subtitle: 'Federated Learning for Aircraft Remaining Useful Life',
    year: '2026',
    projectId: 1,
  },
  {
    id: 3,
    type: 'award',
    title: 'Top 150 – Solo AI Hackathon',
    subtitle: 'Catalyst × Hack2Skills',
    year: '2026',
  },
  {
    id: 4,
    type: 'language',
    title: 'C1 English Proficiency',
    subtitle: 'Linguaskill Business – Cambridge University',
    year: '2026',
    scores: { Listening: 'C1', Reading: 'C2', Speaking: 'B2', Writing: 'C1' },
    file: 'Linguaskill_Certificate.jpg',
    logo: 'Cambridge_Logo.png',
  },
  {
    id: 5,
    type: 'language',
    title: 'A2 Certification in German',
    subtitle: 'Goethe-Institut – Total: 69/100',
    year: '2026',
    scores: { Reading: '13.75/25', Listening: '13.75/25', Writing: '21.25/25', Speaking: '20/25' },
    file: 'A2_Goethe_certificate.jpg',
    logo: 'Goethe_Logo.png',
  },
  {
    id: 6,
    type: 'award',
    title: 'Runner-Up – Freshathon 2025',
    subtitle: 'Sri Eshwar College of Engineering',
    year: '2025',
    projectId: 6,
  },
  {
    id: 7,
    type: 'award',
    title: 'Third Place – Paper Presentation',
    subtitle: 'Renaissance 2024, Hindusthan College of Engineering & Technology',
    year: '2024',
  },
]

// ─── Languages ────────────────────────────────────────────────────────────────
export const LANGUAGES = [
  { name: 'English', native: 'English', level: 'Fluent', cefr: 'C1', percent: 85, note: 'Cambridge Linguaskill Business C1' },
  { name: 'Tamil', native: 'தமிழ்', level: 'Native', cefr: null, percent: 100, note: 'Native speaker' },
  { name: 'Malayalam', native: 'മലയാളം', level: 'Native', cefr: null, percent: 100, note: 'Native speaker' },
  { name: 'German', native: 'Deutsch', level: 'Basic', cefr: 'A2', percent: 35, note: 'Goethe-Institut A2' },
]

// ─── Profiles ─────────────────────────────────────────────────────────────────
export const PROFILES = [
  { label: 'LinkedIn', url: PERSONAL.linkedin, icon: 'Linkedin', color: '#0a66c2', stat: 'Connect' },
  { label: 'GitHub', url: PERSONAL.github, icon: 'Github', color: '#e2e8f0', stat: 'Code & research' },
  { label: 'LeetCode', url: 'https://leetcode.com/u/PriyadarshiniAS/', icon: 'Code2', color: '#ffa116', stat: '100+ solved' },
  { label: 'HackerRank', url: 'https://www.hackerrank.com/profile/priyadarshini_63', icon: 'Terminal', color: '#00ea64', stat: '2 certifications' },
  { label: 'SkillRack', url: 'https://www.skillrack.com/faces/resume.xhtml?id=515031&key=b2614616e3804eb67ed474c6a812fd5930a35e6b', icon: 'Zap', color: '#57CC99', stat: '1200+ solved' },
]
