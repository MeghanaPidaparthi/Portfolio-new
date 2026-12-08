/**
 * Projects shown in the Projects folder window.
 * Content mirrors resume.js. Edit here to change what the window shows.
 *
 * Per project:
 *   name     Folder name shown in the window and address bar
 *   group    Heading the folder sits under
 *   context  Short paragraph at the top of the project page
 *   date     Optional. Shown with a calendar icon under the title, e.g. '2026 - Current'
 *   title    Heading on the project page
 *   blurb    One or two lines in the Details panel
 *   status   Optional. Shown as a badge (leave out for finished or unlabelled work)
 *   stack    Optional. Array of tools shown as chips
 *   role     Optional. Shown in Details when filled in
 *   result   Optional. Shown in Details when filled in
 *   bullets  The longer description on the project page
 *   repo     Optional. Full URL of the repository. The button only appears when set.
 */
export const projects = [
  {
    id: 'invoice-extraction',
    group: 'Building',
    context: 'This is my final-year major project, done with a team of three. The question: for pulling data out of invoices, does a more complex AI agent setup actually beat a simple one, and what does it cost in time and money?',
    date: '',
    name: 'Invoice extraction',
    title: 'Multi-Agent Framework for Invoice Information Extraction',
    blurb: 'Final-year major project: which agent architecture extracts invoice data best, and at what cost?',
    status: 'In development',
    stack: ['Large language models', 'Gemini'],
    role: '',
    result: '',
    bullets: [
      'Final-year major project, with a team of three, benchmarking three agent architectures for invoice extraction: a single LLM call, a tool-augmented reasoning agent, and a confidence-gated multi-agent verification pipeline.',
      'Measuring accuracy, per-task latency and per-task API cost on clean digital invoices and low-quality scanned or photographed ones, to find where extra architectural complexity stops paying off.',
    ],
    repo: '',
  },
  {
    id: 'leaflytic',
    group: 'Building',
    context: 'Leaflytic looks at a photo of a leaf and helps tell whether a plant may be diseased or healthy. I am building both the machine learning side and the app around it.',
    date: '',
    name: 'Leaflytic',
    title: 'Leaflytic | ML-Based Plant Intelligence Platform',
    blurb: 'Spot potential plant diseases and check plant health from a photo of a leaf.',
    stack: ['Python', 'PyTorch', 'React', 'TypeScript', 'FastAPI'],
    role: '',
    result: '',
    bullets: [
      'Developing a plant intelligence platform for identifying potential plant diseases and assessing plant health from leaf images.',
      'Exploring CNNs, image classification and transfer learning using PyTorch, with PlantVillage and PlantDoc datasets.',
      'Designing a full-stack architecture to integrate image uploads, ML inference and plant health insights.',
    ],
    repo: '',
  },
  {
    id: 'gitaglow',
    group: 'Concepts',
    context: 'GitaGlow is a learning platform idea for the Bhagavad Gita, aimed at beginners who find the verses hard to approach on their own.',
    date: '',
    name: 'GitaGlow',
    title: 'GitaGlow | Bhagavad Gita Learning Platform',
    blurb: 'A beginner-friendly way to read the Gita: Sanskrit, meanings and AI-assisted context.',
    stack: [],
    role: '',
    result: '',
    bullets: [
      'Conceptualizing a digital learning platform featuring Sanskrit verses, transliteration, word-by-word meanings and source-attributed English translations.',
      'Exploring AI-assisted contextual explanations and interactive learning features to make verses accessible to beginners.',
    ],
    repo: '',
  },
  {
    id: 'renovation-planner',
    group: 'Concepts',
    context: 'This is a concept for an AI assistant that looks at photos of a room, listens to what you want changed, and suggests how the space could look.',
    date: '',
    name: 'Home Renovation Planner',
    title: 'AI Home Renovation Planner | Multimodal AI Application',
    blurb: 'Upload a room photo and requirements, get renovation suggestions and visualizations.',
    stack: [],
    role: '',
    result: '',
    bullets: [
      'Conceptualizing an AI-powered renovation assistant that analyzes room images and user requirements to generate personalized suggestions.',
      'Exploring multimodal AI, computer vision and image generation for room analysis and renovation visualizations.',
    ],
    repo: '',
  },
]