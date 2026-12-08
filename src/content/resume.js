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
      dates: 'Sept 2023 to May 2027',
    },
    {
      title: 'Bhavans Sri Aurobindo Junior College, Intermediate Education',
      detail: 'Result: 971/1000',
      dates: 'June 2021 to May 2023',
    },
  ],

  experience: [
    {
      title: 'Prompt Engineer & Team Lead',
      org: 'Ozibook, Bengaluru, India',
      dates: 'Dec 2025 to Sept 2026',
      bullets: [
        'Created AI-assisted marketing assets, images, social media content and copy for multiple client accounts using ChatGPT and Gemini.',
        'Prepared cash-flow trackers and invoice templates, and assisted with drafting and revising client onboarding materials, service agreements and employee agreements using AI tools.',
        'Coordinated teams of 3 to 11 members by assigning tasks, tracking deadlines, reviewing work, onboarding members and resolving blockers.',
        'Created internal playbooks and workflow documentation using Notion, and supported content and marketing activities across teams.',
      ],
    },
    {
      title: 'UI/UX Designer (Sub-Team Lead)',
      org: 'Ozibook, Bengaluru, India',
      dates: 'June 2025 to Dec 2025',
      bullets: [
        'Designed interfaces, web pages and prototypes for 5+ client projects using Figma and Wix.',
        'Coordinated design iterations, reviewed team output, and collaborated with stakeholders on project requirements and deliverables.',
      ],
    },
  ],

  projects: [
    {
      title: 'Multi-Agent Framework for Invoice Information Extraction',
      status: 'In development',
      stack: 'Large language models, Gemini',
      bullets: [
        'Final-year major project, with a team of three, benchmarking three agent architectures for invoice extraction: a single LLM call, a tool-augmented reasoning agent, and a confidence-gated multi-agent verification pipeline.',
        'Measuring accuracy, per-task latency and per-task API cost on clean digital invoices and low-quality scanned or photographed ones, to find where extra architectural complexity stops paying off.',
      ],
    },
    {
      title: 'Leaflytic | ML-Based Plant Intelligence Platform',
      stack: 'Python, PyTorch, React, TypeScript, FastAPI',
      bullets: [
        'Developing a plant intelligence platform for identifying potential plant diseases and assessing plant health from leaf images.',
        'Exploring CNNs, image classification and transfer learning using PyTorch, with PlantVillage and PlantDoc datasets.',
        'Designing a full-stack architecture to integrate image uploads, ML inference and plant health insights.',
      ],
    },
    {
      title: 'GitaGlow | Bhagavad Gita Learning Platform',
      bullets: [
        'Conceptualizing a digital learning platform featuring Sanskrit verses, transliteration, word-by-word meanings and source-attributed English translations.',
        'Exploring AI-assisted contextual explanations and interactive learning features to make verses accessible to beginners.',
      ],
    },
    {
      title: 'AI Home Renovation Planner | Multimodal AI Application',
      bullets: [
        'Conceptualizing an AI-powered renovation assistant that analyzes room images and user requirements to generate personalized suggestions.',
        'Exploring multimodal AI, computer vision and image generation for room analysis and renovation visualizations.',
      ],
    },
  ],

  leadership: [
    {
      title: 'Joint Secretary & Creative Build Studio Wing Lead',
      org: 'MLSC, Malla Reddy University',
      dates: 'Nov 2025 to Sept 2026',
      bullets: [
        'Coordinated club activities with speakers, guests, college management, sub-leads and volunteers to support event planning and execution.',
        'Co-led INFEREX 2K26, engaging 200+ students and coordinating with 10+ core members and volunteers; hosted the event and moderated a panel on technical skills and personal branding.',
        'Contributed to four major offline events and 10+ online events, and supported technical sessions covering topics such as Shadow AI and Azure.',
      ],
    },
    {
      title: 'Marketing Lead',
      org: 'MLSC, Malla Reddy University',
      dates: 'Apr 2025 to Nov 2025',
      bullets: [
        'Managed chapter social media content and promotional activities, including captions, campaign ideas and short-form videos; one reel reached approximately 20K views.',
      ],
    },
    {
      title: 'Microsoft Learn Student Ambassador (Associate)',
      org: '',
      dates: 'May 2026 to Present',
      bullets: [
        'Delivered a beginner-friendly Power BI workshop, building a Netflix content dashboard from 8,800+ rows and demonstrating data cleaning, KPI cards, charts, slicers and filters.',
      ],
    },
  ],

  skills: [
    ['Programming', 'Python, Java, JavaScript, SQL'],
    ['Development', 'React, Next.js, Firebase, HTML, CSS, MySQL, MongoDB'],
    ['AI & Data', 'Machine Learning, NLP, Generative AI, Prompt Engineering, Power BI'],
    ['Tools', 'Git, GitHub, Figma, Notion, ChatGPT, Gemini, Claude'],
    ['Professional', 'Team Coordination, Stakeholder Communication, Workflow Documentation'],
  ],

  certifications: [
    'Google Foundations of UX Design',
    'DeepLearning.AI AI For Everyone',
    'Google GenAI Study Jams',
    'App Brewery Full Stack Web Development',
    'Go4Youth Olympiad Topper (National Merit, 2023)',
    'Steward, Agentic AI Hackathon (Guinness World Record event)',
  ],
}