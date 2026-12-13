export interface ProjectStage {
  step: string;
  label: string;
  detail: string;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  category: string;
  title: string;
  subtitle: string;
  context: string;
  timeframe: string;
  tagline: string;
  overviewDescription: string;
  overviewTech: string[];
  story: {
    problem: string;
    thinking: string;
    implemented: string;
    decisions: string;
    outcomes: string;
  };
  stack: string[];
  pipeline: ProjectStage[];
  repoUrl?: string;
  accent: 'coral' | 'electric';
}

export interface JourneyItem {
  id: string;
  chapter: string;
  period: string;
  category: 'Research' | 'Education' | 'Leadership' | 'Campus';
  title: string;
  organization: string;
  location: string;
  highlight?: string;
  description: string;
  tags: string[];
  accent: 'lime' | 'coral' | 'electric' | 'violet';
}

export interface CapabilityItem {
  name: string;
  projects: string[];
  note: string;
}

export interface CapabilityGroup {
  index: string;
  title: string;
  subtitle: string;
  accent: 'coral' | 'electric' | 'lime' | 'violet';
  items: CapabilityItem[];
}

export const PROFILE = {
  name: 'Sarthak Myakal',
  fullName: 'Sarthak Milind Myakal',
  handle: 'S4RTHAK_14',
  location: 'Mumbai & Ranchi, India',
  email: 'sarthakmbit@gmail.com',
  phone: '+91 9167725206',
  degree: 'B.Tech in Electrical & Electronics Engineering',
  institution: 'Birla Institute of Technology, Mesra',
  cgpa: '8.65 / 10',
  links: {
    linkedin: 'https://www.linkedin.com/in/sarthak-myakal/',
    github: 'https://github.com/SarthakMyakal',
    codolio: 'https://codolio.com/profile/S4RTHAK_14',
    featuredRepo:
      'https://github.com/SarthakMyakal/Military-Asset-Detection-using-YOLO11s-BoT-SORT-and-Grad-CAM',
  },
  intro:
    'Electrical & Electronics Engineering student at BIT Mesra exploring Applied AI, Computer Vision, Local AI Systems, and experimental technology—shaped by hands-on defence R&D at DRDO (RCI / DOAID, Hyderabad).',
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'military-object-detection-xai',
    index: '01',
    category: 'Computer Vision / DRDO Research',
    title: 'Military Asset Detection, Tracking & Explainable AI',
    subtitle: 'YOLOv11 · BoT-SORT · Grad-CAM · PyTorch · Ultralytics',
    context: 'DRDO (RCI / DOAID) Research Exhibition',
    timeframe: 'May 2026 – Jul 2026',
    tagline: 'Seeing what the model sees.',
    overviewDescription:
      'An end-to-end computer vision system that detects military assets, tracks them across video frames and visualises what the model focuses on.',
    overviewTech: ['YOLO11', 'BoT-SORT', 'Grad-CAM'],
    story: {
      problem:
        'High-speed defence visual feeds suffer from camouflage, occlusion, and black-box predictions that analysts cannot blindly trust in mission-critical environments.',
      thinking:
        'Combined single-stage real-time detection with motion-and-appearance association, then attached gradient-based visual attribution so every bounding box carries explainable spatial evidence.',
      implemented:
        'Built a three-stage computer vision pipeline—YOLOv11 (Ultralytics) detection, BoT-SORT multi-object tracking, and Grad-CAM heatmaps—trained on 20,000+ annotated images across 12 military classes including tanks, armoured vehicles, camouflaged soldiers, and trucks.',
      decisions:
        'Engineered the full training workflow with custom YOLO-format dataset curation, data augmentation, combined loss tuning (box + class + DFL), IoU-based NMS, and mAP@0.5 evaluation.',
      outcomes:
        'Delivered consistent cross-frame target ID persistence and class activation heatmaps aligned with defence interpretability standards across 12 custom categories.',
    },
    stack: [
      'PyTorch',
      'Ultralytics (YOLOv11)',
      'BoT-SORT',
      'Grad-CAM',
      'Python',
      'IoU-based NMS',
    ],
    pipeline: [
      {
        step: '01',
        label: '20K+ Dataset Curation',
        detail: 'Custom-curated 12-class Kaggle & military dataset in YOLO format with augmentation.',
      },
      {
        step: '02',
        label: 'YOLOv11 Detection',
        detail: 'Box + class + DFL loss tuning and IoU-based NMS evaluated at mAP@0.5.',
      },
      {
        step: '03',
        label: 'BoT-SORT Tracking',
        detail: 'Kalman filtering + appearance association maintaining persistent asset IDs.',
      },
      {
        step: '04',
        label: 'Grad-CAM XAI',
        detail: 'Gradient class activation heatmaps exposing spatial model focus.',
      },
    ],
    repoUrl:
      'https://github.com/SarthakMyakal/Military-Asset-Detection-using-YOLO11s-BoT-SORT-and-Grad-CAM',
    accent: 'coral',
  },
  {
    id: 'air-gapped-local-rag',
    index: '02',
    category: 'Local AI & RAG',
    title: 'Air-Gapped Fully Local RAG System',
    subtitle: 'Defence Document Intelligence · LangChain · LangGraph · Vector DB',
    context: 'DRDO (RCI / DOAID) Research Exhibition',
    timeframe: 'May 2026 – Jul 2026',
    tagline: 'Your documents. Your machine. Your intelligence.',
    overviewDescription:
      'A completely offline document intelligence system that retrieves relevant information and generates grounded answers without relying on external APIs.',
    overviewTech: ['Local LLMs', 'FAISS', 'LangGraph'],
    story: {
      problem:
        'Classified defence engineering archives cannot leave local air-gapped infrastructure, yet scientists need fast, verifiable natural-language querying across dense technical documentation.',
      thinking:
        'Separated knowledge retrieval from external APIs entirely—pairing local vector embeddings with a cyclic LangGraph state machine capable of multi-step query decomposition.',
      implemented:
        'Constructed an end-to-end Retrieval-Augmented Generation pipeline featuring document ingestion, chunking, vector embedding storage, semantic retrieval, and a local LLM interface.',
      decisions:
        'Adopted LangGraph over rigid linear chains so complex document-level questions route through iterative retrieval, synthesis, and verification hops.',
      outcomes:
        'Enabled researchers to interrogate missile and project documentation locally with contextual, grounded answers completely offline.',
    },
    stack: [
      'LangChain',
      'LangGraph',
      'FAISS',
      'RAG Pipelines',
      'Large Language Models (LLMs)',
      'Vector Embeddings',
      'Python',
    ],
    pipeline: [
      {
        step: '01',
        label: 'Document Ingestion',
        detail: 'Offline parsing and context-preserving chunking of classified archives.',
      },
      {
        step: '02',
        label: 'Vector Embeddings',
        detail: 'Dense local indexing stored inside an on-premise vector database.',
      },
      {
        step: '03',
        label: 'LangGraph Agent Loop',
        detail: 'Multi-step reasoning graph orchestrating targeted semantic retrieval hops.',
      },
      {
        step: '04',
        label: 'Local LLM Synthesis',
        detail: 'Contextual Q&A anchored directly to retrieved missile & project records.',
      },
    ],
    accent: 'electric',
  },
];

export const JOURNEY: JourneyItem[] = [
  {
    id: 'drdo',
    chapter: '01',
    period: 'May 2026 – Jul 2026',
    category: 'Research',
    title: 'Research Intern — AI Development Dept. (RCI / DOAID)',
    organization: 'Defence Research & Development Organisation (DRDO)',
    location: 'Hyderabad, India',
    highlight: '20,000+ Image CV Pipeline & Local RAG',
    description:
      'Developed an end-to-end 12-class military object detection (YOLOv11), BoT-SORT tracking, and Grad-CAM XAI pipeline alongside a domain-specific LangChain RAG system. Deepened mathematical mastery of neural networks, attention mechanisms, transformers, and unsupervised ML under DRDO scientists.',
    tags: ['YOLOv11', 'BoT-SORT', 'Grad-CAM', 'RAG Pipelines', 'Transformers'],
    accent: 'lime',
  },
  {
    id: 'ncc',
    chapter: '02',
    period: 'Oct 2024 – May 2026',
    category: 'Leadership',
    title: 'Corporal',
    organization: 'National Cadet Corps (NCC) — India',
    location: 'Ranchi, India',
    highlight: '1 Year 8 Months',
    description:
      'Served as Corporal alongside undergraduate engineering—leading cadet formations, building command discipline, and executing under high-accountability conditions.',
    tags: ['Command Discipline', 'Leadership', 'Team Coordination'],
    accent: 'coral',
  },
  {
    id: 'edc',
    chapter: '03',
    period: 'May 2025 – Aug 2025',
    category: 'Campus',
    title: 'Tech, Design & Outreach Intern',
    organization: 'Entrepreneurship Development Cell, BIT Mesra',
    location: 'Ranchi, India',
    highlight: 'Web · Creative · Sponsorships',
    description:
      'Worked inside the tech team on club website development, designed posters and digital assets for campus events, onboarded corporate sponsors, and coordinated on-ground event execution.',
    tags: ['Web Development', 'Tailwind CSS', 'Poster Design', 'Sponsor Outreach'],
    accent: 'violet',
  },
  {
    id: 'bit-mesra',
    chapter: '04',
    period: 'Aug 2024 – Aug 2028',
    category: 'Education',
    title: 'B.Tech — Electrical & Electronics Engineering',
    organization: 'Birla Institute of Technology, Mesra',
    location: 'Ranchi, India',
    highlight: 'CGPA: 8.65 / 10',
    description:
      'Combining core electrical engineering fundamentals with Applied AI, Computer Vision, Deep Learning, and disciplined Data Structures & Algorithms practice.',
    tags: ['CGPA 8.65 / 10', 'DSA', 'Applied AI'],
    accent: 'electric',
  },
  {
    id: 'narayana',
    chapter: '05',
    period: '2022 – 2024',
    category: 'Education',
    title: 'Class XII — CBSE Board',
    organization: 'Narayana Junior College, Mumbai',
    location: 'Mumbai, India',
    highlight: '91.2%',
    description: 'Higher secondary focus in Physics, Chemistry, and Mathematics.',
    tags: ['91.2%', 'CBSE Board'],
    accent: 'coral',
  },
  {
    id: 'gundecha',
    chapter: '06',
    period: '2016 – 2022',
    category: 'Education',
    title: 'Class X — ICSE Board',
    organization: 'Gundecha Education Academy, Mumbai',
    location: 'Mumbai, India',
    highlight: '98.4%',
    description: 'Secondary schooling establishing strong analytical and computing fundamentals.',
    tags: ['98.4%', 'ICSE Board'],
    accent: 'lime',
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    index: '01',
    title: 'Applied AI & Machine Learning',
    subtitle: 'Foundational architectures, representation learning & statistical rigor',
    accent: 'coral',
    items: [
      {
        name: 'PyTorch',
        projects: ['military-object-detection-xai'],
        note: 'Primary DL training & Grad-CAM gradient hooks',
      },
      {
        name: 'TensorFlow',
        projects: [],
        note: 'Neural network prototyping & DL workflows',
      },
      {
        name: 'Keras',
        projects: [],
        note: 'Rapid model experimentation & evaluation',
      },
      {
        name: 'Scikit-learn',
        projects: [],
        note: 'Classical supervised & unsupervised pipelines',
      },
      {
        name: 'ANN / CNN / RNN',
        projects: ['military-object-detection-xai'],
        note: 'Core deep learning architectures',
      },
      {
        name: 'Transformers & Attention',
        projects: ['air-gapped-local-rag'],
        note: 'Self-attention & sequence representation',
      },
      {
        name: 'Supervised & Unsupervised ML',
        projects: ['military-object-detection-xai'],
        note: 'Classification, clustering & representation learning',
      },
      {
        name: 'Statistics & Probability',
        projects: ['military-object-detection-xai', 'air-gapped-local-rag'],
        note: 'Loss dynamics, calibration & evaluation rigor',
      },
    ],
  },
  {
    index: '02',
    title: 'Computer Vision',
    subtitle: 'Detection, cross-frame identity tracking & visual interpretability',
    accent: 'electric',
    items: [
      {
        name: 'Ultralytics (YOLOv11)',
        projects: ['military-object-detection-xai'],
        note: '12-class real-time military object detection',
      },
      {
        name: 'BoT-SORT',
        projects: ['military-object-detection-xai'],
        note: 'Persistent multi-object video tracking',
      },
      {
        name: 'Grad-CAM (XAI)',
        projects: ['military-object-detection-xai'],
        note: 'Class activation heatmaps for explainability',
      },
      {
        name: 'Object Detection & Tracking',
        projects: ['military-object-detection-xai'],
        note: '20,000+ image defence vision pipeline',
      },
      {
        name: 'Box + Class + DFL Loss & IoU NMS',
        projects: ['military-object-detection-xai'],
        note: 'Training tuning & mAP@0.5 evaluation',
      },
    ],
  },
  {
    index: '03',
    title: 'LLMs, RAG & Agentic AI',
    subtitle: 'Air-gapped document intelligence & stateful multi-step orchestration',
    accent: 'violet',
    items: [
      {
        name: 'LangChain',
        projects: ['air-gapped-local-rag'],
        note: 'Ingestion, chunking & semantic retrieval chains',
      },
      {
        name: 'LangGraph',
        projects: ['air-gapped-local-rag'],
        note: 'Cyclic stateful agentic reasoning graphs',
      },
      {
        name: 'RAG Pipelines',
        projects: ['air-gapped-local-rag'],
        note: 'Fully local Q&A over classified DRDO archives',
      },
      {
        name: 'Large Language Models (LLMs)',
        projects: ['air-gapped-local-rag'],
        note: 'Offline grounded synthesis without external APIs',
      },
      {
        name: 'Agentic AI',
        projects: ['air-gapped-local-rag'],
        note: 'Multi-hop query planning & tool orchestration',
      },
      {
        name: 'Natural Language Processing',
        projects: ['air-gapped-local-rag'],
        note: 'Dense vector embeddings & retrieval ranking',
      },
    ],
  },
  {
    index: '04',
    title: 'Programming & Computer Science',
    subtitle: 'Core languages, algorithmic rigor & analytical ecosystems',
    accent: 'lime',
    items: [
      {
        name: 'Python',
        projects: ['military-object-detection-xai', 'air-gapped-local-rag'],
        note: 'End-to-end AI, vision & agent systems',
      },
      {
        name: 'C++',
        projects: [],
        note: 'Competitive problem solving & DSA on Codolio',
      },
      {
        name: 'SQL',
        projects: ['air-gapped-local-rag'],
        note: 'Structured querying & analytical workflows',
      },
      {
        name: 'Data Structures & Algorithms',
        projects: [],
        note: 'Tracked continuously via Codolio (S4RTHAK_14)',
      },
      {
        name: 'NumPy & Pandas',
        projects: ['military-object-detection-xai', 'air-gapped-local-rag'],
        note: 'Tensor prep, dataset audits & metrics',
      },
      {
        name: 'Matplotlib & Seaborn',
        projects: ['military-object-detection-xai'],
        note: 'Training diagnostics & error analysis',
      },
      {
        name: 'Tableau & Power BI',
        projects: [],
        note: 'Interactive analytical dashboards',
      },
    ],
  },
  {
    index: '05',
    title: 'Web Engineering & Design',
    subtitle: 'Interactive frontend systems, motion & visual storytelling',
    accent: 'coral',
    items: [
      {
        name: 'Tailwind CSS (LetsUpgrade)',
        projects: [],
        note: 'Certified responsive utility-first UI engineering',
      },
      {
        name: 'React & TypeScript',
        projects: [],
        note: 'Component architecture & interactive web apps',
      },
      {
        name: 'Club Web & Creative Design',
        projects: [],
        note: 'EDC BIT Mesra web platform & event visuals',
      },
    ],
  },
];
