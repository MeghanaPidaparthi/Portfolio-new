/**
 * Content for the LinkedIn profile window. It mirrors the real profile, so edit here when
 * the profile changes. Nothing is pulled from resume.js on purpose: LinkedIn wording differs.
 *
 * Optional pictures go in src/assets/linkedin/ (jpg, png or webp, file name without extension below):
 *   avatar, banner                     your photo and the wide banner
 *   microsoft, ozibook, mlsc, mru, bhavans, duolingo     small square logos for each organisation
 *   featured-1, featured-2, featured-3                    pictures for the Featured cards
 * Anything missing falls back to a coloured initial tile, so nothing breaks.
 */
export const linkedin = {
  windowTitle: 'Meghana Pidaparthi - Profile',
  name: 'Meghana Pidaparthi',
  pronouns: 'She/Her',
  headline: 'Former Lead Prompt Engineer @ Ozibook | Joint Secretary @ MLSC | Bridging Tech and Design',
  location: 'Greater Hyderabad Area',
  connections: '500+ connections',
  followers: '2,039 followers', // shown under Activity. Update by hand when it changes.
  affiliations: [
    { name: 'Microsoft', logo: 'microsoft' },
    { name: 'Malla Reddy University Hyderabad', logo: 'mru' },
  ],
  buttons: { view: 'View on LinkedIn', contact: 'Message me', contactInfo: 'Contact info' },

  about: `Hi, I'm Meghana.

CS undergrad @ Malla Reddy University, super curious about technology, products, creativity, and the ideas that bring people together.

I've:
• Explored UI/UX design and public relations through internships.
• Worked in content marketing, taking on managerial responsibilities.
• Contributed to AI initiatives at Viswam AI.
• Taken up leadership roles at MLSC MRU, working across community building and creative initiatives.

Currently obsessed with:
• AI and emerging technology
• Building products and exploring ideas
• Startups and product thinking
• Design, content, and distribution
• Learning things outside my comfort zone

Always happy to connect, exchange ideas, and have conversations around business analytics, marketing, product management, and AI engineering.

Hit me up @ pidaparthimeghana@gmail.com`,

  // `url` is the post's LinkedIn link. Leave it empty until you have it: the card then is not a link.
  featured: [
    { kind: 'Post', title: 'Getting a Guinness World Records certificate was ...', image: 'featured-1', url: '' },
    { kind: 'Post', title: 'From Intern to Growing Designer', image: 'featured-2', url: '' },
    { kind: 'Post', title: 'The best thing about being an intern? These team meets ...', image: 'featured-3', url: '' },
  ],

  experience: [
    {
      org: 'Microsoft',
      logo: 'microsoft',
      roles: [
        {
          title: 'Microsoft Learn Student Ambassador - Associate',
          meta: 'Part-time',
          dates: 'May 2026 - Present',
          location: 'Hyderabad, Telangana, India',
          bullets: [
            'Delivered a beginner-friendly Power BI workshop, building a Netflix content dashboard from 8,800+ rows and demonstrating data cleaning, KPI cards, charts, slicers and filters.',
          ],
        },
      ],
    },
    {
      org: 'Ozibook',
      logo: 'ozibook',
      meta: 'Internship · 1 yr 4 mos',
      roles: [
        {
          title: 'Prompt Engineer',
          dates: 'Dec 2025 - Sept 2026 · 10 mos',
          location: 'Remote',
          bullets: [
            'Designed and refined prompts for LLM-powered content generation, creative ideation and client-specific deliverables using ChatGPT, Gemini and other generative AI tools.',
            'Applied AI-assisted workflows to generate marketing assets, social media copy and visual content, adapting prompts and outputs to client requirements.',
            'Used AI tools to support the drafting and revision of legal and business documents, including service agreements and client onboarding materials, with senior review.',
            'Prepared structured cash-flow trackers and invoice templates to support finance-related workflows and record-keeping.',
            'Documented repeatable workflows and team playbooks in Notion to improve task clarity and consistency.',
            'Coordinated task allocation, deliverable reviews, deadlines, onboarding and issue resolution across teams of 3 to 11 members.',
          ],
          skills: 'Prompt Writing, ChatGPT, Gemini, Notion',
        },
        {
          title: 'User Experience Designer',
          dates: 'June 2025 - Dec 2025 · 7 mos',
          location: 'Bengaluru, Karnataka, India',
          bullets: [
            'Led the design team and managed the workflow for multiple projects.',
            'Brainstormed layouts that are functional, user-friendly and aligned with brand guidelines.',
            'Prototyped and built mockups, translating ideas into interactive designs.',
            'Took part in product meetings, shared design inputs and helped document ideas and requirements.',
          ],
          skills: 'Leadership, User Interface Design',
        },
      ],
    },
    {
      org: 'MLSC - Malla Reddy University',
      logo: 'mlsc',
      meta: '1 yr 6 mos',
      roles: [
        {
          title: 'Joint Secretary',
          dates: 'Nov 2025 - Sept 2026 · 11 mos',
          location: 'Hyderabad, Telangana, India',
          bullets: [
            'Served as Joint Secretary, contributing to planning, coordination and execution of club initiatives.',
            'Led the Creative Build Studio wing, ensuring alignment in branding, communication and overall event presentation.',
            'Co-led the execution of INFEREX 2K26, engaging 200+ students and coordinating 10+ core members and volunteers.',
            'Helped structure event communication and positioning to maintain clarity in messaging and audience engagement.',
            'Hosted and moderated the panel discussion, facilitating live Q&A and guiding conversations around personal branding and technical growth.',
            'Managed both on-stage presence and backend coordination to ensure seamless session flow and speaker alignment.',
          ],
        },
        {
          title: 'Marketing Lead',
          dates: 'Apr 2025 - Nov 2025 · 8 mos',
          location: 'Hyderabad, Telangana, India',
          bullets: [
            'Led marketing for a 500+ member community, increasing engagement through sessions and workshops.',
            'Organised hackathons and technical events with industry involvement.',
            'Drove promotional campaigns and content strategy to boost participation.',
          ],
        },
      ],
    },
  ],

  education: [
    {
      school: 'Malla Reddy University Hyderabad',
      logo: 'mru',
      degree: 'Bachelor of Technology - BTech, Computer Science - Artificial Intelligence and Machine Learning',
      dates: 'Jun 2023 - Apr 2027',
      lines: ['Grade: 8.8 GPA', 'Activities and societies: Google Developer Groups, MLSC, CSI'],
    },
    {
      school: 'Bhavans College',
      logo: 'bhavans',
      degree: 'Intermediate, Junior High/Intermediate',
      dates: 'Jun 2021 - May 2023',
      lines: ['Grade: 97.1%'],
    },
  ],

  topSkills: ['Public Speaking', 'Team Management', 'Google Gemini'],

  languages: [
    ['Hindi', 'Professional working proficiency'],
    ['English', 'Full professional proficiency'],
    ['Korean', 'Elementary proficiency'],
    ['Telugu', 'Professional working proficiency'],
    ['Sign Languages', 'Elementary proficiency'],
  ],

  certifications: [
    'Start Writing Prompts like a Pro',
    'Prompt Design in Vertex AI',
    'First Step Korean',
    'Foundations of User Experience (UX) Design',
    'Korean II',
  ],

  connectedApps: [
    { name: 'Duolingo', kind: 'E-Learning Software', logo: 'duolingo', text: 'Languages: Korean, Elementary proficiency, Duolingo Score 10' },
  ],

  footnote: 'This is a copy of my profile for this site. The real one is on LinkedIn.',
}