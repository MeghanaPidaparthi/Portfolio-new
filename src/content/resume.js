
/**
 * The resume, as shown in the XP viewer. The downloadable file is a separate, plain
 * ATS-friendly PDF at public/Meghana_Pidaparthi_Resume.pdf. Keep both in step.
 */
export const resume = {
  windowTitle: 'Resume.doc - WordPad',
  pdfFile: 'Meghana_Pidaparthi_Resume.pdf',
  name: 'Meghana Pidaparthi',
  email: 'pidaparthimeghana@gmail.com',

  education: [
    {
      title: 'Malla Reddy University, B.Tech, Computer Science (AI & Machine Learning)',
      detail: 'GPA: 8.8/10.0',
      dates: 'Sep 2023 to May 2027',
    },
    {
      title: 'Bhavans Sri Aurobindo Junior College, Intermediate Education',
      detail: 'Result: 971/1000',
      dates: 'Jun 2021 to May 2023',
    },
  ],

  experience: [
    {
      title: 'Prompt Engineer & Team Lead',
      org: 'Ozibook, Bengaluru, India',
      dates: 'Dec 2025 to Dec 2026',
      bullets: [
        'Developed ChatGPT and Gemini prompt workflows for marketing creatives, AI-generated images, social content, and copy across 8–10 client accounts and 2 internal projects.',
        'Prepared cash-flow trackers and invoice templates; used AI tools to draft or revise 3–5 onboarding, service, and employee-agreement documents, reviewed by a senior colleague.',
        'Coordinated teams of 3–11 members by assigning tasks, tracking deadlines, reviewing deliverables, onboarding members, and resolving workflow blockers.',
        'Authored Notion playbooks and workflow documentation to support cross-functional content and marketing operations.',
      ],
    },
    {
      title: 'UI/UX Designer (Sub-Team Lead)',
      org: 'Ozibook, Bengaluru, India',
      dates: 'Jun 2025 to Nov 2025',
      bullets: [
        'Designed interfaces, web pages, and prototypes for 5+ client projects using Figma and Wix.',
        'Coordinated design iterations, reviewed team output, and collaborated with stakeholders on project requirements and deliverables.',
      ],
    },
  ],

  projects: [
    {
      title: 'AI-Powered Mock Interview Platform',
      stack: 'Next.js, Firebase, Tailwind CSS, Vapi AI, shadcn/ui, Google Gemini',
      bullets: [
        'Built a voice-interactive mock interview platform that simulates job interviews using AI voice agents.',
        'Integrated Vapi AI voice agents with Gemini workflows for spoken interviews, follow-up conversations, and dynamic question generation.',
      ],
    },
    {
      title: 'Leaflytic | ML-Based Plant Intelligence Platform',
      stack: 'Python, PyTorch, React, TypeScript, FastAPI',
      bullets: [
        'Developing a plant intelligence platform for identifying potential plant diseases and assessing plant health from leaf images.',
        'Evaluating PyTorch CNN and transfer-learning approaches with PlantVillage and PlantDoc datasets.',
        'Defined a React and FastAPI architecture for leaf-image uploads, model inference, and plant health insights.',
      ],
    },
    {
      title: 'GitaGlow | Bhagavad Gita Learning Platform',
      stack: 'React, TypeScript, Firebase, Gemini API, Text-to-Speech API',
      bullets: [
        'Structures Sanskrit verses with transliteration, word-by-word meanings, and source-attributed English translations.',
        'Features AI-assisted explanations, shloka exploration, chapter navigation, and audio learning.',
      ],
    },
    {
      title: 'AI Home Renovation Planner | Multimodal AI Application',
      stack: 'Python, FastAPI, React, TypeScript, Gemini API, Image Generation API',
      bullets: [
        'Analyzes room photos and user requirements to generate personalized renovation recommendations.',
        'Uses image generation for layout visualizations, furniture and material selection, and budget-conscious ideas.',
      ],
    },
  ],

  leadership: [
    {
      title: 'Joint Secretary & Creative Build Studio Wing Lead',
      org: 'MLSC, Malla Reddy University',
      dates: 'Nov 2025 to Sep 2026',
      bullets: [
        'Co-led INFEREX 2K26, engaging 200+ students and coordinating 10+ core members and volunteers; worked with speakers, guests, and college management on event execution.',
        'Contributed to 4 major offline and 10+ online events.',
        'Previously served as Marketing Lead (Apr–Nov 2025), managing social media promotions, with one reel reaching approximately 20K views.',
      ],
    },
    {
      title: 'Microsoft Learn Student Ambassador (Associate)',
      org: '',
      dates: 'May 2026 to Present',
      bullets: [
        'Delivered a beginner-friendly Power BI workshop, building a Netflix content dashboard from 8,800+ rows and demonstrating data cleaning, KPI cards, charts, slicers, and filters.',
      ],
    },
  ],

  skills: [
    ['Programming', 'Java, Python, JavaScript, TypeScript'],
    ['Frontend', 'HTML, CSS, Bootstrap, React.js, Angular, Next.js, Tailwind CSS, shadcn/ui'],
    ['Backend & APIs', 'FastAPI, Spring Boot, Express.js, Firebase, REST APIs'],
    ['AI & Data', 'Machine Learning, Computer Vision, CNNs, Transfer Learning, NLP, PyTorch, Generative AI, Prompt Engineering, Gemini API, Vapi AI, Power BI, Text-to-Speech and Image Generation APIs'],
    ['Databases & Cloud', 'MySQL, MongoDB, Google Cloud'],
    ['Design & Tools', 'Figma, Adobe XD, Canva, Wix, Git, Netlify, Vercel, Notion, Microsoft 365, Google Workspace'],
  ],

  certifications: [
    'Google Foundations of UX Design',
    'DeepLearning.AI AI For Everyone',
    'Google GenAI Study Jams',
    'App Brewery Full Stack Web Development',
  ],

  achievements: [
    'Steward, Agentic AI Hackathon: Supported an event recognized by Guinness World Records.',
    'Go4Youth Olympiad (2023): National Merit – Topper.',
  ],

  languages: [
    'English',
    'Telugu',
    'Hindi',
    'Korean (Basic Proficiency)',
  ],
}
