export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const PROFILE = {
  name: 'Manaswini',
  fullName: 'Manaswini Alakunta',
  initials: 'M',
  greeting: "Hi, I'm Manaswini.",
  professionalTitle: 'Aspiring Data Scientist | Machine Learning Enthusiast | AI Explorer',
  headline: 'Exploring Data. Building Intelligence. Creating Impact.',
  supportingText:
    'An aspiring Data Scientist passionate about transforming data into meaningful insights and building intelligent solutions using Machine Learning and AI.',
  introduction:
    'I am a Computer Science Engineering student passionate about Data Science, Machine Learning, and Artificial Intelligence. I enjoy exploring datasets, building predictive models, developing intelligent applications, and solving real-world problems through technology.',
  email: 'manaswinialakunta08@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/manaswini-alakunta-660399327/',
  githubUrl: 'https://github.com/manaswinialakunta08',
}

export const INTEREST_AREAS = [
  {
    id: 'data-science',
    title: 'Data Science',
    description:
      'Connecting statistical reasoning, programming, and structured exploration to uncover meaningful patterns in data.',
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    description:
      'Cleaning, profiling, and visualizing datasets to surface clear insights and guide downstream modeling decisions.',
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    description:
      'Developing supervised and unsupervised models with disciplined feature engineering and evaluation.',
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    description:
      'Designing intelligent, human-centered experiences that turn analytical capabilities into practical applications.',
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning',
    description:
      'Building a strong foundational understanding of artificial neural networks, propagation mechanics, CNNs, and RNNs.',
  },
  {
    id: 'predictive-modeling',
    title: 'Predictive Modeling',
    description:
      'Analyzing historical operational signals to anticipate outcomes and support proactive decision-making.',
  },
  {
    id: 'real-world-problem-solving',
    title: 'Real-world problem solving',
    description:
      'Applying structured analytical workflows to meaningful domains such as predictive maintenance, wellness, and discovery.',
  },
]

export const SKILL_CATEGORIES = [
  {
    id: 'programming-languages',
    code: 'A',
    title: 'Programming Languages',
    levelNote: 'Core Languages',
    subtitle: 'Foundational languages for data workflows, problem solving, and software engineering.',
    accent: 'violet',
    skills: ['C', 'Python', 'Java'],
  },
  {
    id: 'data-analysis',
    code: 'B',
    title: 'Data Analysis',
    levelNote: 'Analytical Workflow',
    subtitle: 'Preparing raw datasets, extracting statistical signals, and communicating findings clearly.',
    accent: 'rose',
    skills: [
      'Pandas',
      'NumPy',
      'Data Cleaning',
      'Exploratory Data Analysis (EDA)',
      'Data Visualization',
      'Data Preprocessing',
      'Feature Engineering',
      'Statistical Analysis',
    ],
  },
  {
    id: 'machine-learning',
    code: 'C',
    title: 'Machine Learning',
    levelNote: 'Predictive Systems',
    subtitle: 'Training, selecting, and evaluating classical machine learning algorithms with Scikit-learn.',
    accent: 'plum',
    skills: [
      'Supervised Learning',
      'Unsupervised Learning',
      'Classification',
      'Regression',
      'Clustering',
      'Model Evaluation',
      'Feature Selection',
      'Predictive Modeling',
      'Scikit-learn',
    ],
  },
  {
    id: 'deep-learning',
    code: 'D',
    title: 'Deep Learning – Fundamentals',
    levelNote: 'Foundational Knowledge',
    subtitle: 'Core conceptual foundations of neural architectures and learning mechanics.',
    accent: 'violet',
    skills: [
      'Artificial Neural Networks (ANN)',
      'Neural Network Fundamentals',
      'Activation Functions',
      'Forward Propagation',
      'Backpropagation',
      'Introduction to CNN',
      'Introduction to RNN',
    ],
  },
  {
    id: 'databases',
    code: 'E',
    title: 'Databases',
    levelNote: 'Data Storage',
    subtitle: 'Structured relational querying and document-oriented database fundamentals.',
    accent: 'rose',
    skills: ['SQL', 'MongoDB'],
  },
  {
    id: 'tools',
    code: 'F',
    title: 'Tools',
    levelNote: 'Version Control',
    subtitle: 'Collaborative source control and reproducible project tracking.',
    accent: 'plum',
    skills: ['Git', 'GitHub'],
  },
]

export const PROJECTS = [
  {
    id: 'mindwell-ai',
    title: 'MindWell AI',
    category: 'AI Platform • Live Web App',
    image: '/images/project-mindwell-lavender.jpg',
    imageAlt: 'Soft lavender and dusty rose 3D frosted glass acoustic wave illustration for MindWell AI',
    description:
      'An AI-powered mental wellness platform designed to provide supportive interactions and personalized wellbeing experiences.',
    highlights: [
      'AI-powered interaction.',
      'Mental wellness support.',
      'Interactive user interface.',
      'Personalized user experience.',
    ],
    tags: ['AI Interaction', 'Mental Wellness', 'Interactive UI', 'Personalized UX'],
    liveUrl: 'https://mindwell-ai-frontend.vercel.app/',
    githubUrl: '',
  },
  {
    id: 'industrial-equipment-failure',
    title: 'Industrial Equipment Failure Prediction System',
    category: 'Machine Learning • Predictive Maintenance',
    image: '/images/project-industrial-lavender.jpg',
    imageAlt: 'Deep plum and soft violet 3D industrial rotor and predictive wave visualization',
    description:
      'A machine learning-based predictive maintenance project that analyzes industrial equipment data to identify potential equipment failures.',
    highlights: [
      'Exploratory Data Analysis.',
      'Data Preprocessing.',
      'Feature Engineering.',
      'Machine Learning Model Development.',
      'Model Comparison and Evaluation.',
      'Predictive Maintenance.',
    ],
    tags: ['Python', 'EDA', 'Feature Engineering', 'Model Evaluation', 'Predictive Maintenance'],
    liveUrl: '',
    githubUrl: 'https://github.com/manaswinialakunta08/Industrial-Equipment-Failure-Prediction',
  },
  {
    id: 'genfinder-3d',
    title: 'GenFinder 3D',
    category: 'Interactive 3D • Live Web App',
    image: '/images/project-genfinder-lavender.jpg',
    imageAlt: 'Lavender and blush pink 3D crystal prism orbital sculpture for GenFinder 3D',
    description:
      'An interactive 3D exploration project designed to provide an engaging visual discovery experience.',
    highlights: [
      'Interactive 3D exploration.',
      'Engaging visual discovery experience.',
    ],
    tags: ['3D Exploration', 'Visual Discovery', 'Interactive Web'],
    liveUrl: 'https://genfinder-explorer.vercel.app/',
    githubUrl: '',
  },
]

export const EDUCATION_TIMELINE = [
  {
    id: 'btech',
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'Vardhaman College of Engineering',
    scoreLabel: 'CGPA',
    scoreValue: '8.23',
    stage: 'Undergraduate • Current',
    isCurrent: true,
  },
  {
    id: 'intermediate',
    degree: 'Intermediate – MPC',
    institution: 'Sri Chaitanya Junior College',
    scoreLabel: 'Percentage',
    scoreValue: '93.5%',
    stage: 'Higher Secondary',
    isCurrent: false,
  },
  {
    id: 'high-school',
    degree: 'High School',
    institution: 'Archangels High School',
    scoreLabel: 'CGPA',
    scoreValue: '9.5',
    stage: 'Secondary Education',
    isCurrent: false,
  },
]

export const CERTIFICATIONS = [
  {
    id: 'nptel-java',
    title: 'NPTEL – Java Certification',
    achievement: 'Elite',
    issuer: 'NPTEL',
    summary:
      'Awarded Elite recognition upon successfully completing proctored coursework and examinations in Java programming.',
  },
]
