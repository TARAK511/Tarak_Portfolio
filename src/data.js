// Single source of truth. Everything here comes from the resume or the brief.
// Anything marked TODO is not yet confirmed; the UI hides it until filled in.
export const profile = {
  name: 'Challa Taraka Ranga Raveendra',
  short: 'Tarak',
  email: 'challatarak99@gmail.com',
  github: 'https://github.com/TARAK511',
  linkedin: 'https://www.linkedin.com/in/tarak51/',
  leetcode: 'https://leetcode.com/u/TARAK51/',
  resume: '/Tarak_Challa_Resume.pdf',
}

export const projects = [
  {
    id: 'graphlock',
    name: 'GraphLock',
    tag: 'VIT-AP Radiothon, January 2026',
    summary: 'Dependency and fault analysis for AI inference pipelines, built around graph-based analysis.',
    problem: 'An inference pipeline is a chain of dependent stages. When one stage fails, it is hard to tell which stage is actually at fault. GraphLock models the pipeline as a graph to localize the fault.',
    contribution: null, // TODO: add what you personally built (backend, graph logic, UI?)
    features: [
      'Pipeline modelled as a dependency graph using NetworkX',
      'Fault and dependency analysis with AI inference localization',
      'FastAPI backend serving the analysis; React frontend',
    ],
    stack: ['Python', 'FastAPI', 'NetworkX', 'React'],
    github: null, // TODO: repo URL
    demo: null,
    images: [],
  },
  {
    id: 'foodshare',
    name: 'FoodShare (Joy Feast)',
    tag: 'Full-stack web application',
    summary: 'A food donation platform that connects people and organizations with surplus food to those who need it.',
    problem: 'Edible surplus food from homes and restaurants is often thrown away, while NGOs and shelters struggle to find it. FoodShare puts both sides on one platform.',
    contribution: null, // TODO
    features: [
      'Sign up, then choose a role: Food Donor or Food Receiver (NGOs, shelters)',
      'Donation form: food type, quantity, pickup address, expiry date and photo',
      'Listings with pictures, quantity, expiry date, pickup location and a Request Food button',
      'Donation history for donors',
      'Top Donors leaderboard showing donations and meals shared',
    ],
    stack: null, // TODO: confirm tech stack, it is not in the resume
    github: null,
    demo: null,
    images: [
      { src: '/images/listings.jpg', alt: 'Food listings with photos, quantities, expiry dates and pickup areas', caption: 'Live food listings with quantity, expiry and pickup area', w: 1456, h: 618 },
      { src: '/images/donate-form.jpg', alt: 'Donation form with food type, quantity, address, expiry date and picture upload', caption: 'Donor view: share food details', w: 1482, h: 852 },
      { src: '/images/role-select.jpg', alt: 'Role selection between Food Donor and Food Receiver', caption: 'Choose a role: donor or receiver', w: 620, h: 547 },
      { src: '/images/signup.jpg', alt: 'Create an account form', caption: 'Account registration', w: 665, h: 757 },
      { src: '/images/top-donors.jpg', alt: 'Top donors leaderboard', caption: 'Top donors by donations and meals', w: 1585, h: 590 },
    ],
  },
  {
    id: 'evolve',
    name: 'EVOLVE AI',
    tag: 'Smart India Hackathon 2025 · Sep–Oct 2025',
    summary: 'A fitness and nutrition platform with real-time workout tracking and posture monitoring.',
    problem: 'Staying consistent with workouts is hard without feedback. EVOLVE AI tracks workouts live and monitors posture to keep users engaged.',
    contribution: null, // TODO
    features: [
      'Real-time workout tracking and posture monitoring',
      'Node.js and Firebase backend for data storage, authentication and real-time sync',
      'Responsive React frontend',
      'Modular architecture for adding features later',
    ],
    stack: ['React', 'Node.js', 'Firebase', 'REST APIs'],
    github: null,
    demo: null,
    images: [],
  },
]

export const otherProject = {
  name: 'Local AI Desktop Automation Agent',
  year: '2026',
  text: 'A privacy-focused desktop agent that turns natural-language commands into system actions, using rules first and a local LLM second. Web automation uses Selenium and BeautifulSoup; actions run behind a permission model.',
  stack: ['Python', 'Selenium', 'BeautifulSoup', 'PyAutoGUI', 'Ollama', 'Hugging Face', 'Electron'],
}

export const skills = [
  { group: 'Languages', items: ['Java', 'Python', 'JavaScript', 'SQL'] },
  { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { group: 'Backend', items: ['Node.js', 'FastAPI', 'REST APIs'] },
  { group: 'Databases', items: ['MySQL', 'Firebase'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Selenium', 'TensorFlow'] },
  { group: 'Core concepts', items: ['Data Structures', 'Algorithms', 'Problem solving', 'Machine Learning'] },
]
export const learning = ['Spring Boot', 'Advanced DSA', 'Java (deeper)', 'SQL']

export const certifications = [
  'Google Cloud Computing Foundations',
  'Google AI/ML Virtual Internship (EduSkills)',
  'Deloitte Cybersecurity Virtual Internship',
  'NPTEL: Machine Learning',
  'NPTEL: Programming in Java',
  'NPTEL: DBMS',
  'NPTEL: Design and Analysis of Algorithms',
]
