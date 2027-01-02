export const links = {
  github: 'https://github.com/2K24AI8',
  linkedin: 'https://www.linkedin.com/in/aleesha-mughal-5b1251322/',
  linkedinCerts: 'https://www.linkedin.com/in/aleesha-mughal-5b1251322/details/certifications/',
  instagram: 'https://www.instagram.com/theorbitai',
}

export const stats = [
  {
    value: 'Year 1: 3.93 | Year 2: 3.92',
    label: 'CGPA',
    detail: 'BS Artificial Intelligence, University of Sindh',
  },
  {
    value: '27',
    label: 'Verified Certificates',
    detail: 'Google, IBM, DeepLearning.AI, Univ. of Virginia & HEC Pakistan',
  },
  {
    value: 'PM Laptop Scheme 2025',
    label: 'Merit Awardee',
    detail: 'Sindh, Pakistan',
  },
]

export type ProjectCategory = 'LLM & NLP' | 'Computer Vision' | 'Machine Learning' | 'Python Apps'
export type DemoKind = 'contract' | 'traffic' | 'career' | 'library' | 'hangman'

export type Project = {
  id: DemoKind
  title: string
  summary: string
  tech: string[]
  categories: ProjectCategory[]
  label: string
  github?: string
}

export const projects: Project[] = [
  {
    id: 'contract',
    title: 'AI Contract Risk Analyzer',
    summary:
      'AI-powered legal contract analyzer using Flan-T5, Gemini AI, and FAISS vector search for clause risk detection, Urdu translation, and PDF report generation.',
    tech: ['Python', 'Gemini AI', 'Flan-T5', 'FAISS', 'Streamlit'],
    categories: ['LLM & NLP', 'Machine Learning'],
    label: 'Flagship · Legal NLP',
    github: 'https://github.com/2K24AI8/ai-contract-risk-analyzer',
  },
  {
    id: 'traffic',
    title: 'Real-Time Traffic Density AI',
    summary:
      'YOLOv8 & OpenCV computer vision system for multi-lane vehicle detection, custom ROI line-crossing counting, congestion classification, and live Streamlit analytics.',
    tech: ['Python', 'YOLOv8', 'OpenCV', 'Streamlit', 'NumPy'],
    categories: ['Computer Vision', 'Machine Learning'],
    label: 'Computer Vision · YOLOv8',
    github: 'https://github.com',
  },
  {
    id: 'career',
    title: 'AI Career Predictor',
    summary:
      'Semantic career recommendation engine analyzing skills, interests, and education using FastAPI & Sentence Transformers to show match %, missing skills, and salary insights.',
    tech: ['FastAPI', 'Sentence Transformers', 'NLP', 'Python'],
    categories: ['LLM & NLP', 'Machine Learning'],
    label: 'Semantic Search',
  },
  {
    id: 'library',
    title: 'Hybrid Library Management System',
    summary:
      'Desktop application embedding a modern web interface inside Python using cefpython.',
    tech: ['Python', 'cefpython', 'HTML/CSS'],
    categories: ['Python Apps'],
    label: 'Desktop × Web',
  },
  {
    id: 'hangman',
    title: 'Interactive Hangman GUI Game',
    summary: 'Graphical Python word-guessing game built with Tkinter.',
    tech: ['Python', 'Tkinter'],
    categories: ['Python Apps'],
    label: 'GUI Game',
  },
]

export const projectFilters = ['All', 'LLM & NLP', 'Computer Vision', 'Machine Learning', 'Python Apps'] as const

export type CertCategory = 'AI & ML' | 'Prompting' | 'Cyber & IT' | 'Research & Product'

export type Certificate = {
  title: string
  issuer: string
  category: CertCategory
}

export const certificates: Certificate[] = [
  { title: 'Google Prompting Essentials Specialization', issuer: 'Google', category: 'Prompting' },
  { title: 'Machine Learning with Python', issuer: 'IBM', category: 'AI & ML' },
  { title: 'Introduction to Deep Learning & Neural Networks with Keras', issuer: 'IBM', category: 'AI & ML' },
  { title: 'Generative AI: Introduction and Applications', issuer: 'IBM', category: 'AI & ML' },
  { title: 'AI For Everyone', issuer: 'DeepLearning.AI', category: 'AI & ML' },
  { title: 'Introduction to Artificial Intelligence', issuer: 'IBM', category: 'AI & ML' },
  { title: 'Foundations of Data Science', issuer: 'Google', category: 'AI & ML' },
  { title: 'Crash Course on Python', issuer: 'Google', category: 'AI & ML' },
  { title: 'Start Writing Prompts like a Pro', issuer: 'Google', category: 'Prompting' },
  { title: 'Design Prompts for Everyday Work Tasks', issuer: 'Google', category: 'Prompting' },
  { title: 'Speed Up Data Analysis and Presentation Building', issuer: 'Google', category: 'Prompting' },
  { title: 'Use AI as a Creative or Expert Partner', issuer: 'Google', category: 'Prompting' },
  { title: 'Foundations of Cybersecurity', issuer: 'Google', category: 'Cyber & IT' },
  { title: 'Play It Safe: Manage Security Risks', issuer: 'Google', category: 'Cyber & IT' },
  { title: 'Connect and Protect: Networks and Network Security', issuer: 'Google', category: 'Cyber & IT' },
  { title: 'Assets, Threats, and Vulnerabilities', issuer: 'Google', category: 'Cyber & IT' },
  { title: 'Tools of the Trade: Linux and SQL', issuer: 'Google', category: 'Cyber & IT' },
  { title: 'The Bits and Bytes of Computer Networking', issuer: 'Google', category: 'Cyber & IT' },
  { title: 'Operating Systems and You: Becoming a Power User', issuer: 'Google', category: 'Cyber & IT' },
  { title: 'Technical Support Fundamentals', issuer: 'Google', category: 'Cyber & IT' },
  { title: 'Introduction to Software Engineering', issuer: 'IBM', category: 'Cyber & IT' },
  { title: 'IoT for Everyone', issuer: 'UET Peshawar / HEC Pakistan', category: 'Cyber & IT' },
  { title: 'How to Write a Research Paper', issuer: 'Univ. of Faisalabad / HEC Pakistan', category: 'Research & Product' },
  { title: 'Digital Transformation', issuer: 'Univ. of Virginia & BCG', category: 'Research & Product' },
  { title: 'Customer-Centric IT Strategy', issuer: 'Univ. of Virginia Darden', category: 'Research & Product' },
  { title: 'Design Thinking for Innovation', issuer: 'Univ. of Virginia Darden', category: 'Research & Product' },
  { title: 'Digital Product Management: Modern Fundamentals', issuer: 'Univ. of Virginia Darden', category: 'Research & Product' },
]

export const certFilters = ['All', 'AI & ML', 'Prompting', 'Cyber & IT', 'Research & Product'] as const

export type SkillGroupId = 'languages' | 'ai' | 'genai' | 'web' | 'creative'

export type SkillGroup = {
  id: SkillGroupId
  tab: string
  title: string
  description: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    tab: 'Languages',
    title: 'Programming Languages',
    description: 'The foundations — from systems-level C to typed web code.',
    items: ['Python', 'Java', 'C', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    id: 'ai',
    tab: 'AI & DL',
    title: 'AI, Deep Learning & NLP Libraries',
    description: 'Training, evaluating, and serving models across vision, language, and tabular data.',
    items: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Scikit-Learn',
      'Hugging Face Transformers',
      'Sentence Transformers',
      'LangChain',
      'LlamaIndex',
      'OpenCV',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    id: 'genai',
    tab: 'Generative AI',
    title: 'Generative AI & Modern Technologies',
    description: 'LLM apps, retrieval pipelines, and agents that do real work.',
    items: [
      'Google Gemini API',
      'OpenAI GPT',
      'Flan-T5',
      'LLaMA',
      'RAG',
      'FAISS Vector Search',
      'Pinecone',
      'Prompt Engineering',
      'AI Agents & Multi-Agent Workflows',
      'Suno AI',
    ],
  },
  {
    id: 'web',
    tab: 'Web & DevOps',
    title: 'Web, Backend & DevOps Tools',
    description: 'APIs and interfaces that turn models into usable products.',
    items: [
      'FastAPI',
      'Streamlit',
      'Next.js',
      'React',
      'Tailwind CSS',
      'Git & GitHub',
      'Linux CLI',
      'Docker',
      'Vercel',
      'Hugging Face Spaces',
      'Tkinter',
      'cefpython',
    ],
  },
  {
    id: 'creative',
    tab: 'Creative & Research',
    title: 'Creative & Research',
    description: 'Visual design and clear writing — the human layer around the model.',
    items: ['Graphic Design', 'UI/UX Prototyping', 'Figma', 'Canva', 'Technical & Academic Research Writing'],
  },
]

export const quickPrompts = [
  "What is Aleesha's CGPA?",
  'Tell me about AI Contract Risk Analyzer',
  'Is Aleesha open to remote jobs?',
  'List top skills & certifications',
]

export function answerQuestion(input: string): string {
  const q = input.toLowerCase()
  if (/cgpa|gpa|grade|academic|marks/.test(q))
    return 'Aleesha is a 3rd-year BS Artificial Intelligence student at the University of Sindh with a CGPA of 3.93 in Year 1 and 3.92 in Year 2. She was also selected as a PM Laptop Scheme 2025 Merit Awardee (Sindh, Pakistan).'
  if (/contract|risk|legal|analy[sz]er/.test(q))
    return 'AI Contract Risk Analyzer is her flagship project. It combines Flan-T5 and Google Gemini AI to detect risky clauses, uses FAISS vector search to retrieve similar clauses for context, translates findings into Urdu, and generates downloadable PDF risk reports — all in a Streamlit app. Source: github.com/2K24AI8/ai-contract-risk-analyzer'
  if (/remote|job|intern|hire|freelance|research|available|open to|work with/.test(q))
    return 'Yes — Aleesha is open to remote jobs, AI/ML internships, research collaborations, and freelance projects (LLM apps, NLP tooling, RAG systems, and graphic/UI design). The fastest way to reach her is LinkedIn or the "Send a Message" button in the Contact section.'
  if (/skill|stack|tech|tools|cert|course|credential/.test(q))
    return 'Top skills: Python, PyTorch, TensorFlow/Keras, Scikit-Learn, Hugging Face Transformers, LangChain, RAG with FAISS & Pinecone, Gemini & OpenAI APIs, FastAPI, Streamlit, Next.js, and Docker. Top certifications (27 verified): Google Prompting Essentials Specialization, Machine Learning with Python (IBM), Deep Learning & Neural Networks with Keras (IBM), Generative AI (IBM), AI For Everyone (DeepLearning.AI), Foundations of Data Science (Google), and Digital Transformation (Univ. of Virginia & BCG).'
  if (/traffic|density|yolo|vehicle|vision|opencv/.test(q))
    return 'Real-Time Traffic Density AI is a Computer Vision system built with YOLOv8, OpenCV, and Streamlit for real-time vehicle detection, ROI line-crossing counting, and congestion analytics. Source: github.com'
  if (/career|predict/.test(q))
    return 'AI Career Predictor is a semantic recommendation engine (FastAPI + Sentence Transformers) that compares your skills, interests, and education to career profiles — returning match %, missing skills, and salary insights.'
  if (/library|cef/.test(q))
    return 'Hybrid Library Management System is a desktop app that embeds a modern HTML/CSS interface inside Python using cefpython.'
  if (/hangman|game|tkinter/.test(q))
    return 'Interactive Hangman is a graphical word-guessing game built in Python with Tkinter. You can play a version of it in the Work section.'
  if (/project|work|built|build|portfolio/.test(q))
    return 'Projects: AI Contract Risk Analyzer, AI Career Predictor, Hybrid Library Management System (cefpython), and an Interactive Hangman GUI game (Tkinter). Each has a live demo in the Work section.'
  if (/orbit|brand|instagram/.test(q))
    return 'theOrbitAI is her personal brand — find it on Instagram at @theorbitai.'
  if (/contact|email|reach|linkedin|github/.test(q))
    return 'GitHub: github.com/2K24AI8 · LinkedIn: linkedin.com/in/aleesha-mughal-5b1251322 · Instagram: @theorbitai'
  if (/who|about|aleesha|hello|hi\b|hey/.test(q))
    return 'Aleesha Mughal (theOrbitAI) is a 3rd-year BS AI student at the University of Sindh and an AI & ML engineer, vibe coder, and graphic designer. She builds LLM apps, NLP legal risk analyzers, and deep learning models.'
  return 'I can answer questions about her CGPA, projects, skills, certifications, or availability for remote jobs and internships. Try one of the quick prompts.'
}
