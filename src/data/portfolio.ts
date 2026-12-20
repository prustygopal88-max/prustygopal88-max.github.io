export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  period?: string;
  teamTag?: string;
  categories: Array<'AI/ML' | 'NLP' | 'Federated Learning' | 'Cloud'>;
  summary: string;
  problemFocus: string;
  contribution?: string[];
  features: string[];
  architectureSteps: Array<{ label: string; detail: string }>;
  tech: string[];
  illustrationType: 'forensiq' | 'fedcredit' | 'fakemedia' | 'multicloud';
  /** Verified GitHub repository URL — leave undefined if not verified. */
  repoUrl?: string;
  /** Exact matched GitHub repository name — leave undefined if not verified. */
  repoName?: string;
}

export interface VerifiedRepoMapping {
  projectId: string;
  repoName: string;
  repoUrl: string;
}

export const PORTFOLIO = {
  person: {
    name: 'Gopal Prusty',
    monogram: 'GP',
    title: 'AI/ML Engineer | AI Developer',
    location: 'Mumbai, India',
    email: 'prustygopal88@gmail.com',
    githubUrl: 'https://github.com/prustygopal88-max',
    githubUsername: 'prustygopal88-max',
    linkedinUrl: 'https://www.linkedin.com/in/prusty-gopal',
    graduationYear: '2027',
    cgpa: '8.3',
    cgpaNote: 'through 7th semester',
    resumeUrl: './resume/Gopal_Prusty_Resume.pdf',
    resumeFileName: 'Gopal_Prusty_Resume.pdf',
    photoUrl: './images/gopal.jpg',
    photoAlt: 'Portrait of Gopal Prusty, AI/ML Engineer and AI Developer',
  },

  nav: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    eyebrow: "HELLO WORLD, I'M",
    headlineStart: 'Building',
    headlineAccent: 'Intelligent Systems.',
    rotatingTitles: [
      'AI/ML Engineer',
      'RAG & NLP Developer',
      'Python Developer',
      'AI Systems Enthusiast',
    ],
    description:
      'I build practical AI solutions using machine learning, natural language processing and intelligent backend systems, with a focus on solving real-world problems.',
    floatingChips: ['Python', 'AI/ML', 'NLP', 'RAG'],
  },

  about: {
    paragraphs: [
      'I am an Electronics and Computer Science Engineering student at Vidyalankar Institute of Technology, Mumbai, with a strong interest in Artificial Intelligence and Machine Learning.',
      'My experience includes developing AI-based applications, working with Retrieval-Augmented Generation, natural language processing, federated learning and explainable AI.',
      'During my AI internship, I gained practical experience in backend development using Python and FastAPI and contributed to AI-based assessment systems.',
      'I enjoy exploring emerging AI technologies and building practical solutions that combine intelligent models with reliable software systems.',
    ],
    metrics: [
      { value: '8.3', label: 'CGPA', detail: 'Through 7th Semester' },
      { value: '4', label: 'Key Projects', detail: 'ML · NLP · FL · Cloud' },
      { value: 'AI', label: 'Internship Experience', detail: 'Trinetrini Quantum' },
      { value: '2027', label: 'Graduation', detail: 'B.Tech EXCS · VIT Mumbai' },
    ],
  },

  skills: [
    {
      id: 'languages',
      category: 'Programming Languages',
      index: '01',
      accent: 'indigo' as const,
      summary: 'Core languages for model pipelines, data handling, and backend services.',
      items: ['Python', 'SQL'],
      connectsTo: ['ml', 'backend', 'database'],
    },
    {
      id: 'database',
      category: 'Database',
      index: '02',
      accent: 'teal' as const,
      summary: 'Structured relational persistence supporting ML and application workflows.',
      items: ['PostgreSQL'],
      connectsTo: ['backend', 'languages'],
    },
    {
      id: 'ml',
      category: 'AI & Machine Learning',
      index: '03',
      accent: 'indigo' as const,
      summary: 'Classical ML, computer vision, fuzzy logic, NLP, and retrieval-augmented systems.',
      items: [
        'Scikit-learn',
        'Pandas',
        'NumPy',
        'OpenCV',
        'SVM',
        'Random Forest',
        'XGBoost',
        'Logistic Regression',
        'Fuzzy Logic',
        'NLP',
        'RAG',
        'Data Preprocessing',
      ],
      connectsTo: ['federated', 'backend', 'tools'],
    },
    {
      id: 'federated',
      category: 'Federated Learning & Explainable AI',
      index: '04',
      accent: 'teal' as const,
      summary: 'Privacy-preserving distributed training and interpretable model predictions.',
      items: ['Flower', 'SHAP', 'LIME'],
      connectsTo: ['ml', 'backend'],
    },
    {
      id: 'backend',
      category: 'Backend Development',
      index: '05',
      accent: 'indigo' as const,
      summary: 'API layers and web backends serving intelligent models and evaluation flows.',
      items: ['FastAPI', 'Flask'],
      connectsTo: ['database', 'tools', 'ml'],
    },
    {
      id: 'tools',
      category: 'Developer Tools',
      index: '06',
      accent: 'teal' as const,
      summary: 'Version control, collaborative workflows, and experimentation environments.',
      items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Google Colab'],
      connectsTo: ['backend', 'ml'],
    },
  ],

  experience: [
    {
      role: 'AI Intern',
      company: 'Trinetrini Quantum Pvt. Ltd.',
      period: '2026',
      project: 'PECS — Prompt Engineering Competency Standard',
      projectSubtitle: 'AI-based assessment platform',
      description:
        'Contributed to the development of an AI-based assessment platform, focusing on backend development and RAG-based assessment components.',
      highlights: [
        'Developed backend components using Python and FastAPI.',
        'Worked on processing assessment information.',
        'Organized data for question selection and evaluation.',
        'Assisted in developing and testing RAG-based assessment components.',
        'Used Git and GitHub for development collaboration.',
      ],
      badges: ['Python', 'FastAPI', 'RAG', 'Git', 'GitHub'],
    },
  ],

  projects: [
    {
      id: 'forensiq',
      number: '01',
      title: 'FORENSIQ',
      subtitle: 'NLP-Based Digital Forensic Investigation System',
      categories: ['NLP', 'AI/ML'],
      summary:
        'A digital forensic investigation system that enables investigators to search computer activity logs using natural language questions.',
      problemFocus:
        'Enables investigators to query computer activity logs through natural language instead of manually parsing raw log entries.',
      features: [
        'Natural language query processing for investigator questions',
        'Relevant forensic event retrieval from computer activity logs',
        'Time-based event searching to identify related events (e.g. login attempts, USB activity)',
      ],
      architectureSteps: [
        { label: 'Natural Language Query', detail: 'Investigator asks a question in plain English.' },
        { label: 'NLP Processing', detail: 'Understands intent, entities, and temporal references.' },
        { label: 'Event Retrieval', detail: 'Matches and orders relevant computer activity log records.' },
        { label: 'Investigation Results', detail: 'Surfaces related events such as logins and USB activity.' },
      ],
      tech: ['Python', 'FastAPI', 'React.js', 'NLP'],
      illustrationType: 'forensiq',
      repoUrl: 'https://github.com/prustygopal88-max/FORENSIQ',
      repoName: 'prustygopal88-max/FORENSIQ',
    },
    {
      id: 'fedcredit',
      number: '02',
      title: 'FedCredit',
      subtitle: 'Federated Credit Risk Prediction',
      period: 'Final Year',
      teamTag: 'Team Project',
      categories: ['Federated Learning', 'AI/ML'],
      summary:
        'A federated learning-based credit risk prediction system designed to support loan risk prediction while keeping customer data private.',
      problemFocus:
        'Supports loan risk prediction across participating institutions while keeping raw customer data local rather than centralizing it.',
      contribution: [
        'Developed the Bank A module of the federated learning-based credit risk prediction system.',
        'Used machine learning for credit risk prediction.',
        'Used SHAP and LIME to explain model predictions.',
      ],
      features: [
        'Federated learning workflow using Flower keeping customer data local to each bank node',
        'Loan credit risk prediction built with Scikit-learn',
        'Local and global model interpretability using SHAP and LIME',
        'FastAPI backend with PostgreSQL persistence and React.js interface',
      ],
      architectureSteps: [
        { label: 'Bank Nodes (Local Data)', detail: 'Raw customer data stays inside each bank node, including Bank A.' },
        { label: 'Local ML Training', detail: 'Each node trains a credit risk model on its local dataset.' },
        { label: 'Central Aggregator', detail: 'Flower coordinates model updates across nodes without centralizing raw data.' },
        { label: 'Explainable Risk Output', detail: 'SHAP and LIME explain loan risk predictions for transparency.' },
      ],
      tech: ['Python', 'FastAPI', 'React.js', 'Scikit-learn', 'Flower', 'SHAP', 'LIME', 'PostgreSQL'],
      illustrationType: 'fedcredit',
      repoUrl: 'https://github.com/Vrushan18/FedCredit',
      repoName: 'Team Repo · Vrushan18/FedCredit',
    },
    {
      id: 'fake-media',
      number: '03',
      title: 'Multimodal Fake Media Detection System',
      subtitle: 'Image, Video & Audio Authenticity Classification',
      period: '5th Sem',
      categories: ['AI/ML'],
      summary:
        'A machine learning-based system for detecting fake images, videos and audio.',
      problemFocus:
        'Provides a unified interface to inspect potentially manipulated image, video, and audio files using classical machine learning classifiers.',
      features: [
        'Detects fake images, videos, and audio using machine learning',
        'Trained and compared different ML algorithms (SVM, Random Forest, XGBoost) for media classification',
        'Flask web application where users upload media and view prediction results',
      ],
      architectureSteps: [
        { label: 'Media Upload', detail: 'User uploads an image, video, or audio file via Flask web app.' },
        { label: 'Modality Processing', detail: 'Frames and media signals are prepared using OpenCV and ML pipelines.' },
        { label: 'Classifier Comparison', detail: 'Evaluated across SVM, Random Forest, and XGBoost models.' },
        { label: 'Prediction View', detail: 'Displays the classification result inside the web interface.' },
      ],
      tech: ['Python', 'Flask', 'Scikit-learn', 'OpenCV', 'SVM', 'Random Forest', 'XGBoost'],
      illustrationType: 'fakemedia',
      repoUrl: 'https://github.com/prustygopal88-max/multimodal-deepfake-detection',
      repoName: 'multimodal-deepfake-detection',
    },
    {
      id: 'multi-cloud',
      number: '04',
      title: 'Multi-Cloud File Backup System',
      subtitle: 'Cross-Platform Backup & Management Interface',
      period: '6th Sem',
      categories: ['Cloud'],
      summary:
        'A web-based system for backing up and managing files across multiple cloud storage platforms.',
      problemFocus:
        'Centralizes uploading and managing file backups across more than one cloud storage platform from a single web interface.',
      features: [
        'File uploading from a unified browser interface',
        'Multi-cloud backup across multiple cloud storage platforms',
        'Backup management interface for organizing backed-up files',
      ],
      architectureSteps: [
        { label: 'Web Upload Interface', detail: 'Users select and upload files using HTML, CSS, and JavaScript.' },
        { label: 'Backup Routing', detail: 'Prepares uploaded files for multi-cloud storage targets.' },
        { label: 'Cloud Storage Nodes', detail: 'Stores file backups across multiple cloud platforms.' },
        { label: 'Backup Management', detail: 'Unified view to organize and manage stored backups.' },
      ],
      tech: ['Cloud Storage', 'HTML', 'CSS', 'JavaScript'],
      illustrationType: 'multicloud',
    },
  ] as ProjectItem[],

  education: {
    institution: 'Vidyalankar Institute of Technology, Mumbai',
    degree: 'B.Tech — Electronics & Computer Science Engineering (EXCS)',
    period: '2023–2027',
    cgpa: '8.3',
    cgpaNote: 'through 7th semester',
    elective: 'Artificial Intelligence and Machine Learning',
    honors: 'Next Gen AI-ML (In Progress)',
  },

  credentials: [
    {
      type: 'Certification' as const,
      title: 'Introduction to Python & OpenCV',
      issuer: 'Simplilearn SkillUp',
      description: 'Focused foundation covering Python programming fundamentals and computer vision workflows with OpenCV.',
    },
    {
      type: 'Training' as const,
      title: 'C-DAC Cloud Computing Training Program',
      issuer: 'C-DAC',
      description: 'Learned the fundamentals of cloud computing, virtualization and cloud service models.',
    },
  ],

  contact: {
    headline: "Let's Build Something Intelligent.",
    subtext:
      "I'm interested in AI/ML, software engineering and opportunities to build meaningful technology. Feel free to connect with me.",
  },

  footer: {
    closingLine: 'Designed with curiosity. Built with purpose.',
  },

  /**
   * Verified GitHub repository links matched strictly against https://github.com/prustygopal88-max.
   * Multi-Cloud File Backup System has no public repository on the profile and is omitted.
   */
  verifiedRepoMappings: [
    {
      projectId: 'forensiq',
      repoName: 'prustygopal88-max/FORENSIQ',
      repoUrl: 'https://github.com/prustygopal88-max/FORENSIQ',
    },
    {
      projectId: 'fedcredit',
      repoName: 'Vrushan18/FedCredit',
      repoUrl: 'https://github.com/Vrushan18/FedCredit',
    },
    {
      projectId: 'fake-media',
      repoName: 'prustygopal88-max/multimodal-deepfake-detection',
      repoUrl: 'https://github.com/prustygopal88-max/multimodal-deepfake-detection',
    },
  ] as VerifiedRepoMapping[],
};

export type PortfolioData = typeof PORTFOLIO;
