export const profile = {
  name: 'Abhidave T. Tan',
  shortName: 'Abhidave Tan',
  email: 'tanabhidave@gmail.com',
  github: 'https://github.com/ItzmeFurina',
  location: 'Naic, Cavite · Philippines',
  heroIntroduction:
    "I'm a fourth-year BS Information Technology student at Cavite State University – Naic Campus. I'm interested in software development, web and mobile application development, and software quality assurance. I enjoy learning new technologies, building projects, and improving my skills through hands-on experience.",
  contactIntroduction:
    "I'm open to internship opportunities and conversations about building useful technology. Have a project or opportunity in mind?",
}

export const navigation = [
  { label: 'Education', href: '#education' },
  { label: 'Tech Stack', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

export const education = {
  degree: 'Bachelor of Science',
  field: 'Information Technology',
  school: 'Cavite State University',
  campus: 'Naic Campus',
  startYear: '2023',
  expectedGraduation: '2027',
}

export const achievements = [
  { title: "Dean's Lister", detail: 'Academic achievement' },
  { title: "President's Lister", detail: 'Academic achievement' },
]

export const skillGroups = [
  {
    icon: 'code',
    title: 'Programming Languages',
    items: ['C#', 'Java', 'JavaScript', 'PHP', 'Dart'],
  },
  {
    icon: 'layers',
    title: 'Web development',
    items: ['HTML', 'CSS', 'React.js'],
  },
  {
    icon: 'mobile',
    title: 'Mobile',
    items: ['Flutter', 'React Native'],
  },
  {
    icon: 'database',
    title: 'Data & cloud',
    items: ['Firebase', 'Cloud Firestore', 'MySQL', 'SQLite'],
  },
  {
    icon: 'testing',
    title: 'Quality assurance',
    items: ['Manual testing', 'Functional testing', 'Test cases', 'Bug reporting'],
  },
  {
    icon: 'sparkles',
    title: 'Tools & Game Development',
    items: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'Android Studio', 'Unity'],
  },
]

export const skillsDescription =
  'Languages, frameworks, and platforms I use to build web, mobile, and software applications.'

export const projects = [
  {
    name: 'AleriaX',
    category: 'Mobile · Biodiversity awareness',
    description:
      'An avian biodiversity awareness system designed to make learning about birds more accessible.',
    technologies: ['Flutter', 'Dart', 'Firebase'],
    art: 'bird',
    icon: 'sparkles',
    wordmark: 'ALERIAX',
    note: 'Academic project',
    logo: '/images/icon.png',
    promotionalVideo: '/Video/Aleria%20X%20Video%20Presentation.mp4',
    repositoryUrl: 'https://github.com/ItzmeFurina/aleriaX',
    screenshots: [
      '/portaleriax/1.jpg',
      '/portaleriax/2.jpg',
      '/portaleriax/3.jpg',
      '/portaleriax/4.jpeg',
      '/portaleriax/5.jpeg',
      '/portaleriax/6.jpeg',
      '/portaleriax/7.jpeg',
      '/portaleriax/8.jpeg',
      '/portaleriax/9.jpeg',
      '/portaleriax/10.jpeg',
      '/portaleriax/11.jpeg',
      '/portaleriax/12.jpeg',
      '/portaleriax/13.jpeg',
      '/portaleriax/14.jpeg',
      '/portaleriax/15.jpeg',
      '/portaleriax/16.jpeg',
      '/portaleriax/17.jpeg',
      '/portaleriax/18.jpeg',
      '/portaleriax/19.jpeg',
      '/portaleriax/20.jpeg',
      '/portaleriax/21.jpeg',
      '/portaleriax/22.jpeg',
    ],
  },
  {
    name: 'FiBER',
    category: 'Mobile · Exam preparation',
    description:
      'A fisheries board exam reviewer built to help learners practice and revisit study material.',
    technologies: ['Flutter', 'Firebase'],
    art: 'fiber',
    icon: 'layers',
    wordmark: 'FiBER',
    note: 'Academic project',
    repositoryUrl: 'https://github.com/ItzmeFurina/Fiber',
    screenshots: [
      '/Fiber/1.jpeg',
      '/Fiber/2.jpeg',
      '/Fiber/3.jpeg',
      '/Fiber/4.jpeg',
      '/Fiber/5.jpeg',
      '/Fiber/6.jpeg',
    ],
  },
  {
    name: 'Barangay Profiling System',
    category: 'Web · Community information',
    description:
      'A web-based system for organizing barangay profiling information and resident records.',
    technologies: ['PHP'],
    art: 'barangay',
    icon: 'database',
    wordmark: 'BARANGAY',
    note: 'Personal project',
    repositoryUrl: 'https://github.com/ItzmeFurina/barangay_Profilling',
    screenshots: [
      '/barangay/1.png',
      '/barangay/2.png',
      '/barangay/3.png',
      '/barangay/4.png',
      '/barangay/5.png',
      '/barangay/6.png',
      '/barangay/7.png',
      '/barangay/8.png',
      '/barangay/9.png',
      '/barangay/10.png',
      '/barangay/11.png',
      '/barangay/12.png',
      '/barangay/13.png',
      '/barangay/14.png',
      '/barangay/15.png',
      '/barangay/16.png',
      '/barangay/17.png',
    ],
  },
  {
    name: 'CVSU Complaint System',
    category: 'Web · Reporting',
    description:
      'A complaint reporting system concept for submitting and tracking concerns in a campus setting.',
    technologies: ['PHP'],
    art: 'complaint',
    icon: 'send',
    wordmark: 'CVSU',
    note: 'Personal project',
    repositoryUrl: 'https://github.com/ItzmeFurina/CVSU-COMPLAINT-SYSTEM',
  },
  {
    name: 'Sleep Tracker',
    category: 'Desktop · Personal wellbeing',
    description:
      'A desktop sleep-tracking app for recording and reviewing sleep routines.',
    technologies: ['C#', 'SQLite'],
    art: 'sleep',
    icon: 'moon',
    wordmark: 'SLEEP',
    note: 'Personal project',
    repositoryUrl: 'https://github.com/ItzmeFurina/sleepTracker',
  },
  {
    name: 'Pen or Pencil Recognition',
    category: 'AI · Image classification',
    description:
      'An image classification app exploring browser-based machine learning for pen and pencil recognition.',
    technologies: ['TypeScript', 'TensorFlow.js'],
    art: 'ai',
    icon: 'sparkles',
    wordmark: 'P / P',
    note: 'Personal project',
    repositoryUrl: 'https://github.com/ItzmeFurina/AI_CLASSIFICATION_PEN_OR_PENCIL',
    screenshots: [
      '/Pen_Pencil/1.jpeg',
      '/Pen_Pencil/2.jpeg',
      '/Pen_Pencil/3.jpeg',
      '/Pen_Pencil/4.jpeg',
    ],
  },
  {
    name: 'Unity Game Projects',
    category: 'Game development',
    description:
      'A collection of game development projects exploring interactive experiences with Unity.',
    technologies: ['Unity', 'C#'],
    art: 'unity',
    icon: 'code',
    wordmark: 'PLAY',
    note: 'Personal project',
  },
]

