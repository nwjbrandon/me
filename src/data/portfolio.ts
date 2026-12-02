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
  tagline: 'I build production AI, from edge cameras to LLM agents.',
  about:
    "I'm a Data Engineer at Changi Airport Group, where I built the digital twin of the " +
    "airport's engineering assets and its AI assistant. Before that, I shipped computer vision " +
    'at AI Singapore and NLP at Shopee and GovTech. I hold a Master of Computing in AI from NUS.',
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
      'Built a digital twin of airport engineering assets with React and FastAPI microservices on AWS.',
      'Built an AI assistant on Amazon Bedrock with 24 tools (15 over MCP) and cited answers.',
      'Built a knowledge graph that cut assistant tool calls 3x and latency by half.',
      'Scored asset health with Weibull models and detected anomalous readings hourly.',
      'Shipped 3 computer vision systems on NVIDIA Jetson.',
    ],
    tags: ['LLM Agents', 'AWS', 'Terraform', 'Python', 'TypeScript', 'Computer Vision'],
  },
  {
    role: 'Software Engineer',
    company: 'AI Singapore',
    period: 'Jun 2022 — Apr 2024',
    highlights: [
      'Built computer vision to grade multiple-choice exam scripts.',
      'Trained CRNN models to read handwriting with 95% accuracy.',
      'Led DevOps with Terraform on AWS, cutting costs by 30%.',
    ],
    tags: ['Computer Vision', 'OCR', 'AWS', 'Terraform', 'Python'],
  },
  {
    role: 'Algorithm Engineer Intern',
    company: 'Shopee',
    period: 'Dec 2021 — May 2022',
    highlights: [
      'Clustered semantically similar text using embeddings.',
      'Distilled a text classifier to 3x fewer parameters.',
    ],
    tags: ['NLP', 'Embeddings', 'Model Distillation', 'Python'],
  },
  {
    role: 'AI Developer Intern',
    company: 'Augmentus',
    period: 'May 2021 — Sep 2021',
    highlights: [
      'Trained object detection models.',
      'Built an AWS pipeline to queue training jobs.',
    ],
    tags: ['Object Detection', 'AWS', 'Python'],
  },
  {
    role: 'System Engineer Intern',
    company: 'GovTech',
    period: 'Dec 2020 — Mar 2021',
    highlights: [
      'Deployed a crowd counting model on Jetson for security cameras.',
    ],
    tags: ['Crowd Counting', 'Edge AI', 'Jetson'],
  },
  {
    role: 'Data Analytics / NLP Intern',
    company: 'GovTech',
    period: 'Jan 2020 — Jul 2020',
    highlights: [
      'Built an NLP dashboard to clean chatbot data, saving 50% of manual effort.',
      'Deployed it on Kubernetes on AWS.',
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
      'Answers from live telemetry, documents and a knowledge graph.',
      'Runs every tool call with the user’s own permissions.',
      'Measured by an LLM-judged evaluation suite.',
    ],
    tags: ['Amazon Bedrock', 'MCP', 'RAG', 'Neptune', 'pgvector'],
    link: null,
  },
  {
    title: 'Baggage Induction Violation Detector',
    context: 'Changi Airport Group',
    period: '2025 — 2026',
    highlights: [
      'Tracks bags on the belt with YOLO and ByteTrack on NVIDIA Jetson.',
      'Flags 6 violation types on a live dashboard.',
    ],
    tags: ['YOLO', 'ByteTrack', 'Edge AI', 'Jetson'],
    link: null,
  },
  {
    title: 'Teleoperated Robotic Arm via 3D Pose Estimation',
    context: 'CG4001 B.Eng. Dissertation',
    period: 'Aug 2021 — Apr 2022',
    highlights: [
      'Controlled a robotic arm remotely with 3D hand and body pose models.',
    ],
    tags: ['3D Pose Estimation', 'Robotics', 'PyTorch'],
    link: null,
  },
  {
    title: 'Wearable Devices to Classify Dance Moves',
    context: 'CG4002 Computer Engineering Capstone',
    period: 'Jan 2021 — May 2021',
    highlights: [
      'Classified dance moves from wearable sensor data in PyTorch.',
    ],
    tags: ['Time Series', 'Feature Engineering', 'PyTorch', 'Wearables'],
    link: null,
  },
  {
    title: 'Sixth Sense — Experiential Tourism for Bengkala',
    context: 'Community Service Project',
    period: 'Jan 2019 — Aug 2019',
    highlights: [
      'Led a team promoting tourism for the Bengkala community.',
      'Built a website for the community to share its stories.',
    ],
    tags: ['Web Development', 'Leadership', 'Community'],
    link: null,
  },
];

const awards: Award[] = [
  {
    title: "Dean's List, AY2021/2022 Semester 2",
    period: 'Jul 2022',
    description: 'Top 10% academic performance.',
  },
  {
    title: 'NUS Hack&Roll Winner',
    period: 'Jan 2022',
    description: 'Winning team out of 206.',
  },
  {
    title: 'CG4002 Capstone Commendation Letter',
    period: 'Dec 2021',
    description: 'Commended out of 92 students.',
  },
  {
    title: 'NUS Merit Scholarship',
    period: 'Jul 2018',
    description: 'For academics, co-curriculars and leadership.',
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
