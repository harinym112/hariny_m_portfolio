export const projects = [
  {
    id: 1,
    featured: true,
    tag: "Under Review — Journal Publication",
    title: "Cognitive Drone Detection & Localization",
    subtitle: "RF-Based Deep Learning System",
    desc: "Engineered an RF-based drone detection system using deep learning, achieving 96% classification accuracy across 16+ drone types on a real-world RF signal dataset.",
    highlights: [
      "96% classification accuracy across 16+ drone types on real-world RF signals",
      "Dual-branch adaptive fusion architecture for GPS localization",
      "Interactive Streamlit dashboard; validated across 10+ live RF capture sessions",
    ],
    tech: ["Python", "PyTorch", "Streamlit", "Deep Learning", "RF Signal Processing"],
    accent: "96%",
    period: "Jun 2025 – Jan 2026",
  },
  {
    id: 2,
    tag: "Computer Vision",
    title: "Indian Sign Language Translator",
    desc: "Real-time CV pipeline recognizing ISL hand gestures, converting to text and speech via MediaPipe landmark extraction + LSTM temporal modelling.",
    highlights: [
      "88%+ accuracy on 26-class gesture dataset",
      "LSTM sequence modelling for temporal gesture understanding",
    ],
    tech: ["OpenCV", "MediaPipe", "TensorFlow", "LSTM", "Python"],
    accent: "88%",
    period: "Dec 2024 – Mar 2025",
  },
  {
    id: 3,
    tag: "OCR / NLP",
    title: "Tamil Handwritten Text Recognition",
    desc: "Deep learning OCR pipeline recognizing handwritten Tamil script, translating to English with Indic NLP post-processing for language-aware correction.",
    highlights: [
      "85%+ character-level accuracy on Tamil script",
      "Indic NLP integration for improved translation fluency",
    ],
    tech: ["TensorFlow", "OpenCV", "Indic NLP", "Streamlit"],
    accent: "85%",
    period: "Dec 2024 – Mar 2025",
  },
  {
    id: 4,
    tag: "Full-Stack AI",
    title: "AI Resume Builder & ATS Analyzer",
    desc: "Full-stack AI resume builder using Gemini API for ATS scoring, keyword gap analysis, PDF export and role-specific keyword suggestion pipeline.",
    highlights: [
      "Automated role-specific keyword suggestions",
      "ATS scoring, gap analysis and PDF export",
    ],
    tech: ["Node.js", "MongoDB", "Gemini API", "React"],
    accent: null,
    period: "Dec 2024 – Mar 2025",
  },
  {
    id: 5,
    tag: "Security / Full-Stack",
    title: "SecureChat — E2E Encrypted Messaging",
    desc: "Full-stack messaging platform with AI-informed threat modelling and cryptographic primitives for key exchange and forward secrecy.",
    highlights: [
      "End-to-end encryption with perfect forward secrecy",
      "Protection against MITM, replay, and XSS attacks",
      "Dockerised microservices with scalable WebSocket architecture",
    ],
    tech: ["React.js", "Node.js", "Socket.io", "MongoDB", "Docker", "Crypto"],
    accent: null,
    period: "May – Sep 2025",
  },
  {
    id: 6,
    tag: "Dev Tools / Full-Stack",
    title: "CodePulse — Online Coding Platform",
    desc: "Feature-rich competitive coding platform with real-time collaborative coding, instant judging, and a multi-language execution engine — built for low-latency interactive sessions.",
    highlights: [
      "Real-time collaborative coding with live cursor sync",
      "Advanced editor with syntax highlighting and instant judging",
      "Dockerised sandboxed code execution for security",
    ],
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Socket.io", "Docker"],
    accent: null,
    period: "Jan – May 2025",
  },
  {
    id: 7,
    tag: "Real-Time / Full-Stack",
    title: "Twitbot — Autogenerative Reply Chat App",
    desc: "Real-time chat application with instant messaging, group communication, and multimedia sharing — powered by a low-latency WebSocket architecture and scalable Node.js backend.",
    highlights: [
      "Group messaging and multimedia sharing with low-latency delivery",
      "Scalable backend architecture designed for concurrent sessions",
    ],
    tech: ["Socket.io", "Node.js", "Express", "MongoDB"],
    accent: null,
    period: "May – Sep 2025",
  },
];

export const skills = [
  { cat: "AI / ML", items: ["PyTorch", "TensorFlow/Keras", "OpenCV", "MediaPipe", "LSTM", "Scikit-learn", "Streamlit", "Gemini API"] },
  { cat: "Languages", items: ["Python (primary)", "Java", "C++"] },
  { cat: "DevOps & Cloud", items: ["Docker", "AWS", "Git", "CI/CD", "Jenkins"] },
  { cat: "Full-Stack", items: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API"] },
  { cat: "Databases", items: ["MySQL", "MongoDB", "SQL", "NoSQL"] },
  { cat: "Cybersecurity", items: ["E2E Encryption", "MITM/Replay/XSS Defense", "Digital Forensics", "Ethical Hacking"] },
];

export const certs = [
  { icon: "⌨", cat: "Typewriting", name: "Typewriting Higher — First Class", org: "Tamil Nadu Directorate of Technical Education" },
  { icon: "☁", cat: "Cloud", name: "AWS Certified Cloud Practitioner", org: "Amazon Web Services" },
  { icon: "🔐", cat: "Security", name: "Certified Digital Forensic Analyst (CDFA)", org: "YouAccel, Udemy" },
  { icon: "🛡", cat: "Security", name: "Complete Ethical Hacking Bootcamp", org: "Zero to Mastery, Udemy" },
  { icon: "⚙", cat: "Engineering", name: "Software Engineering & Agile Development", org: "Infosys Springboard" },
  { icon: "☕", cat: "Programming", name: "Data Structures & Algorithms using Java", org: "Infosys Springboard" },
  { icon: "🗄", cat: "Databases", name: "Introduction to NoSQL Databases", org: "Infosys Springboard" },
  { icon: "🐍", cat: "Python", name: "The Joy of Computing Using Python", org: "NPTEL" },
  { icon: "☕", cat: "Java", name: "Programming in Java", org: "NPTEL" },
  { icon: "🖥", cat: "HCI", name: "Design & Implementation of Human–Computer Interfaces", org: "NPTEL" },
  { icon: "🏭", cat: "Industry 4.0", name: "Industry 4.0 & Industrial Internet of Things", org: "NPTEL" },
];

export const achievements = [
  { badge: "Research", text: "<strong>1st Prize — Paper Presentation</strong> on RF-based drone detection at Kongunadu College (TechClustres) and PSNA College (TechMeraki)." },
  { badge: "Hackathon", text: "<strong>Smart India Hackathon (SIH)</strong> — Two-time participant developing technology-driven solutions for national-level problem statements." },
  { badge: "Academic", text: "<strong>Management Scholarship</strong> — Recipient on 3 occasions for exceptional academic performance." },
  { badge: "Leadership", text: "<strong>Secretary, NSS</strong> — Coordinated 100+ volunteers across community outreach and social impact programs." },
  { badge: "Competition", text: "<strong>1st Prize — Online Quiz Competition</strong>, Apti Riders Forum, Mepco Schlenk Engineering College." },
];
