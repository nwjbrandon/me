/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT
 *  This is the single file you edit to update the site's content.
 *  Everything below is plain data — no styling or layout logic lives here.
 *  Types are defined in `./portfolio.types` so your editor will autocomplete
 *  and warn you if a required field is missing.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type {
  Award,
  Experience,
  PortfolioData,
  Profile,
  Project,
  SkillGroup,
  SocialLink,
} from './portfolio.types';

const profile: Profile = {
  name: 'Brandon Ng',
  // Cycled through with a typewriter effect in the hero.
  roles: [
    'Data Engineer',
    'Machine Learning Engineer',
    'AI Agent Builder',
    'Full-Stack Developer',
  ],
  tagline: 'I build AI systems that run real infrastructure, from edge cameras to LLM agents.',
  about:
    "I'm a Data Engineer at Changi Airport Group, where I built the digital twin of the " +
    "airport's engineering assets: the telemetry pipelines, the AWS infrastructure, the " +
    'reliability models, and Ask E&D, an AI assistant that engineers use to diagnose faults. ' +
    'Before that I shipped computer vision and OCR at AI Singapore, and NLP at Shopee and GovTech. ' +
    'I hold a Master of Computing in AI from NUS. Python is home; TypeScript and Terraform are close by.',
  location: 'Singapore',
  email: 'nwjbrandon@gmail.com',
  // Drop a PDF into the `public/` folder and point this at it (e.g. '/resume.pdf'),
  // or leave it null to hide the "Resume" button.
  resumeUrl: null,
};

const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/nwjbrandon', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nwjbrandon', icon: 'linkedin' },
  { label: 'Email', href: 'mailto:nwjbrandon@gmail.com', icon: 'mail' },
];

const skills: SkillGroup[] = [
  { label: 'Languages', items: ['Python', 'TypeScript / JavaScript', 'SQL', 'C++', 'Go'] },
  {
    label: 'AI & ML',
    items: ['LLM Agents', 'MCP', 'RAG', 'Knowledge Graphs', 'PyTorch', 'YOLO', 'Computer Vision', 'NLP'],
  },
  {
    label: 'Data & Cloud',
    items: ['AWS', 'Terraform', 'PostgreSQL / pgvector', 'MongoDB', 'Neptune', 'Docker', 'Kubernetes'],
  },
  { label: 'Web & Edge', items: ['React', 'FastAPI', 'NVIDIA Jetson', 'TensorRT'] },
];

const experiences: Experience[] = [
  {
    role: 'Data Engineer',
    company: 'Changi Airport Group',
    // TODO: replace [Start Month YYYY] with the start date.
    period: '[Start Month YYYY] — Present',
    highlights: [
      "Architected and built a digital twin of the airport's engineering assets: a React console, 7 FastAPI services and 15 AWS Lambda workers, across 436 merged PRs.",
      'Built Ask E&D, an agentic AI assistant on Amazon Bedrock that calls 60+ MCP tools with each user’s own permissions and cites the exact sentence it relied on.',
      'Built a knowledge graph of equipment, faults and incidents that cut the assistant’s tool calls by 3x and its answer time by half.',
      'Scored asset health with per-fleet Weibull reliability models and flagged unusual readings with an unsupervised wavelet-based test.',
      'Shipped 3 edge computer vision systems on NVIDIA Jetson for baggage handling and a kinetic sculpture.',
    ],
    tags: ['LLM Agents', 'AWS', 'Terraform', 'Python', 'TypeScript', 'Computer Vision'],
  },
  {
    role: 'Software Engineer',
    company: 'AI Singapore',
    period: 'Jun 2022 — Apr 2024',
    highlights: [
      'Built computer vision algorithms to align exam scripts and grade multiple-choice answers.',
      'Trained CRNN models on a self-annotated dataset to read handwriting with 95% accuracy.',
      'Led DevOps with Terraform on AWS, cutting operating costs by 30%.',
      'Onboarded external clients and schools with demos and requirement gathering.',
    ],
    tags: ['Computer Vision', 'OCR', 'AWS', 'Terraform', 'Python'],
  },
  {
    role: 'Algorithm Engineer Intern',
    company: 'Shopee',
    period: 'Dec 2021 — May 2022',
    highlights: [
      'Extracted embeddings to cluster text with similar semantics in batches.',
      'Performed model distillation to learn model weights with fewer parameters.',
    ],
    tags: ['NLP', 'Embeddings', 'Model Distillation', 'Python'],
  },
  {
    role: 'AI Developer Intern',
    company: 'Augmentus',
    period: 'May 2021 — Sep 2021',
    highlights: [
      'Trained object-detection models to locate object positions in images.',
      'Created a training pipeline on AWS to queue and train models.',
    ],
    tags: ['Object Detection', 'AWS', 'Python'],
  },
  {
    role: 'System Engineer Intern',
    company: 'GovTech',
    period: 'Dec 2020 — Mar 2021',
    highlights: [
      'Trained a crowd-counting model to estimate the number of people in an image.',
      'Deployed the model on a Jetson device to estimate crowd count from security cameras.',
    ],
    tags: ['Crowd Counting', 'Edge AI', 'Jetson'],
  },
  {
    role: 'Data Analytics / NLP Intern',
    company: 'GovTech',
    period: 'Jan 2020 — Jul 2020',
    highlights: [
      'Built a dashboard integrating NLP models for visualising and cleaning datasets.',
      'Deployed the dashboard on a Kubernetes cluster on AWS.',
    ],
    tags: ['NLP', 'Dashboards', 'Kubernetes', 'AWS'],
  },
];

const projects: Project[] = [
  {
    title: 'Ask E&D — AI Assistant for Airport Engineers',
    context: 'Changi Airport Group',
    period: '2026',
    highlights: [
      'One Bedrock agent answers from live telemetry, attachments, engineering documents and a knowledge graph.',
      'Every tool call runs as the asking user, so the assistant can never see more than they can.',
      'An LLM-judged evaluation suite measures each change to retrieval, tools, prompts or models.',
    ],
    tags: ['Amazon Bedrock', 'MCP', 'RAG', 'Neptune', 'pgvector'],
    link: null,
  },
  {
    title: 'Baggage Induction Violation Detector',
    context: 'Changi Airport Group',
    period: '2025 — 2026',
    highlights: [
      'Detects and tracks every bag on the belt with YOLO and ByteTrack on an NVIDIA Jetson.',
      'Flags 6 violation types, including poor spacing, missing tubs and misaligned bags, on a live dashboard.',
    ],
    tags: ['YOLO', 'ByteTrack', 'Edge AI', 'Jetson'],
    link: null,
  },
  {
    title: 'Teleoperated Robotic Arm via 3D Pose Estimation',
    context: 'CG4001 B.Eng. Dissertation',
    period: 'Aug 2021 — Apr 2022',
    highlights: [
      'Trained pose-estimation models to estimate 3D hand and body poses from images.',
      'Integrated the models to remotely control a robotic arm.',
    ],
    tags: ['3D Pose Estimation', 'Robotics', 'PyTorch'],
    link: null,
  },
  {
    title: 'Wearable Devices to Classify Dance Moves',
    context: 'CG4002 Computer Engineering Capstone',
    period: 'Jan 2021 — May 2021',
    highlights: [
      'Performed time- and frequency-domain feature engineering on time-series data.',
      'Trained a machine-learning model in PyTorch to classify dance moves.',
    ],
    tags: ['Time Series', 'Feature Engineering', 'PyTorch', 'Wearables'],
    link: null,
  },
  {
    title: 'Sixth Sense — Experiential Tourism for Bengkala',
    context: 'Community Service Project',
    period: 'Jan 2019 — Aug 2019',
    highlights: [
      'Led a group to promote experiential tourism for the Bengkala community.',
      'Built a website for the community to update and share their stories.',
    ],
    tags: ['Web Development', 'Leadership', 'Community'],
    link: null,
  },
];

const awards: Award[] = [
  {
    title: "Dean's List, AY2021/2022 Semester 2",
    period: 'Jul 2022',
    description: "Attained the Dean's List for top 10% academic achievement in the cohort.",
  },
  {
    title: 'NUS Hack&Roll Winner',
    period: 'Jan 2022',
    description: 'Awarded a winning project out of 206 teams at NUS Hack&Roll.',
  },
  {
    title: 'CG4002 Capstone Commendation Letter',
    period: 'Dec 2021',
    description: 'Received a commendation letter out of 92 students for the capstone project.',
  },
  {
    title: 'NUS Merit Scholarship',
    period: 'Jul 2018',
    description: 'Awarded for outstanding academics, co-curriculars, and leadership.',
  },
];

const portfolio: PortfolioData = {
  profile,
  socials,
  skills,
  experiences,
  projects,
  awards,
};

export default portfolio;
