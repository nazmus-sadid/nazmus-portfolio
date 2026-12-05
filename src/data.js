const repoBase = 'https://github.com/nazmus-sadid/';

export const profile = {
  name: 'Nazmus Sadid',
  shortName: 'Nazmus',
  initials: 'NS',
  location: 'Dhaka, Bangladesh',
  hometown: 'Chandpur',
  email: 'nsadid.2003@gmail.com',
  photo: '/images/profile.jpg',
  resume: {
    label: 'Resume',
    href: '/Nazmus_Sadid_CV.pdf',
    filename: 'Nazmus_Sadid_CV.pdf',
  },
  githubUser: 'nazmus-sadid',
  github: 'https://github.com/nazmus-sadid',
  linkedin: 'https://www.linkedin.com/in/nazmus-sadid-34140244b/',
  facebook: 'https://facebook.com/nazmussadidkhan',
  availability: 'Open to Software & Full-Stack internship opportunities',
    summary:
      "I'm a Software Engineering student at Daffodil International University who enjoys building complete products — Django REST backends, React interfaces and AI-powered features. I'm working toward becoming a full-stack developer, and I'm keen to start my first research project.",
  objective:
    'Looking for a software or full-stack development internship where I can grow as a full-stack developer by building real-world products.',
};

export const socials = [
  { name: 'github', label: 'GitHub', href: profile.github },
  { name: 'linkedin', label: 'LinkedIn', href: profile.linkedin },
  { name: 'facebook', label: 'Facebook', href: profile.facebook },
  { name: 'mail', label: 'Email', href: `mailto:${profile.email}` },
];

export const nav = {
  brand: 'Nazmus.',
  links: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Research', href: '#research' },
    { label: 'Contact', href: '#contact' },
  ],
  cta: { label: "Let's talk", href: '#contact' },
  menuOpenLabel: 'Open navigation menu',
  menuCloseLabel: 'Close navigation menu',
};

export const hero = {
  pills: [
    { text: profile.availability, dot: true },
    { text: 'Looking for Research opportunity & learning', dot: true },
  ],
  kicker: "HELLO, I'M",
  nameLines: [profile.shortName, profile.name.split(' ').slice(1).join(' ')],
  introPrefix: "I'm into ",
  words: [
    'full-stack development',
    'Django & REST APIs',
    'React interfaces',
    'AI-powered apps',
    'research',
  ],
  actions: [
    { label: 'Explore my work', href: '#projects', variant: 'primary' },
    { label: 'Get in touch', href: '#contact', variant: 'ghost' },
  ],
  handle: `@${profile.githubUser}`,
  floatingChips: ['Python', 'Django', 'React'],
  scrollCue: 'Scroll to explore',
  stats: [
    { value: '3rd', label: 'Year at DIU', icon: 'graduation' },
    { value: '5', label: 'Projects built', icon: 'code' },
    { value: '7', label: 'Languages used', icon: 'layers' },
    { value: '2', label: 'AI events in 2026', icon: 'trophy' },
  ],
};

export const about = {
  heading: {
    title: 'About Me',
    subtitle: 'A student developer who learns by building real things.',
  },
  lead: "I'm a Software Engineering student from Chandpur, now based in Dhaka.",
  paragraphs: [
    profile.summary,
    'I work with Java, Python, C and JavaScript, build backends with Django and Django REST Framework, create interfaces with React, and store data in PostgreSQL and MySQL. Outside of code, I enjoy travelling, football and spending time with friends.',
  ],
  objectiveTitle: "What I'm looking for",
  objective: profile.objective,
  cta: { label: "Let's talk", href: '#contact', icon: 'arrowRight' },
  education: {
    eyebrow: 'Education',
    degree: 'B.Sc. in Software Engineering',
    school: 'Daffodil International University (DIU)',
    status: 'Currently in 3rd year',
    note: 'Learning in the classroom and applying it through team projects and hackathon builds.',
    schools: [
      { label: 'HSC', name: 'Tamirul Millat Kamil Madrasha' },
      { label: 'SSC', name: 'Al Amin Model Madrasha' },
    ],
    link: { label: 'Visit DIU', href: 'https://www.diu.edu.bd/' },
  },
  highlightsTitle: 'Highlights',
  highlights: [
    {
      title: 'Full-stack mindset',
      description:
        'I like building the whole path — REST APIs and databases on the backend, React on the frontend.',
      icon: 'layers',
    },
    {
      title: 'AI-powered apps',
      description:
        'Projects like PredictRx and CloudGuard AI taught me to bring AI workflows into real products.',
      icon: 'sparkles',
    },
    {
      title: 'Team projects',
      description:
        'CampusConnect, ElectroHire and CloudGuard AI were built with teammates, using Git and GitHub.',
      icon: 'users',
    },
    {
      title: 'Research curious',
      description:
        "I haven't published yet, but I want to — and a thesis paper is the first step I'm aiming for.",
      icon: 'book',
    },
  ],
};

export const skillGroups = [
  {
    title: 'Languages',
    icon: 'code',
    skills: ['Java', 'Python', 'C', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Frameworks & APIs',
    icon: 'stack',
    skills: ['Django', 'Django REST Framework', 'React', 'REST APIs'],
  },
  {
    title: 'Databases',
    icon: 'database',
    skills: ['PostgreSQL', 'MySQL'],
  },
  {
    title: 'Tools & Platforms',
    icon: 'terminal',
    skills: ['Git', 'GitHub', 'Linux', 'Docker'],
  },
];

export const skills = {
  heading: {
    eyebrow: undefined,
    title: 'Skills & Technologies',
    subtitle: 'The tools I use to take an idea from database to interface.',
    align: 'center',
  },
  marqueeLabel: 'Skills at a glance',
};

export const projects = {
  heading: {
    eyebrow: undefined,
    title: 'Projects',
    subtitle: 'A selection of things I have built, mostly with teammates.',
  },
  filters: ['All', 'AI / ML', 'Full Stack', 'Security', 'Java / OOP'],
  footer: {
    text: 'More of my work is on GitHub.',
    cta: { label: 'View all repositories', href: profile.github, icon: 'github' },
  },
  sourceLabel: 'Source code',
  demoLabel: 'Live demo',
  items: [
    {
      name: 'PredictRx',
      subtitle: 'Bangla-first medication-safety platform',
      categories: ['AI / ML', 'Full Stack'],
      description:
        'A Bangla-first medication-safety platform with a Django REST backend, a React and TypeScript frontend, PostgreSQL storage and a LangGraph-powered AI workflow.',
      impact: 'Built for the International AI Builders Congress 2026',
      tags: ['Django REST', 'React', 'TypeScript', 'PostgreSQL', 'LangGraph'],
      repo: 'predictrx',
      url: `${repoBase}predictrx`,
      icon: 'pill',
      image: '/images/predictrx.jpg',
    },
    {
      name: 'CloudGuard AI',
      subtitle: 'AWS network-security copilot',
      categories: ['Security', 'Full Stack'],
      description:
        'An AWS network-security copilot built as a team project, with a Django REST backend and a React frontend, containerised with Docker.',
      impact: 'Team project for the Meta Global AI Developer Hackathon 2026',
      tags: ['Django REST', 'React', 'Docker'],
      repo: 'CloudGuard-AI',
      url: `${repoBase}CloudGuard-AI`,
      icon: 'shield',
      image: '/images/cloudguard-ai.jpg',
    },
    {
      name: 'CampusConnect',
      subtitle: 'AI-powered student service portal',
      categories: ['Full Stack', 'AI / ML'],
      description:
        'An AI-powered student service portal built by a team, with a Django backend and a React frontend.',
      impact: 'Team project',
      tags: ['Django', 'React'],
      repo: 'CampusConnect',
      url: `${repoBase}CampusConnect`,
      icon: 'graduation',
      image: '/images/campusconnect.jpg',
    },
    {
      name: 'ElectroHire',
      subtitle: 'Electrician & technician marketplace',
      categories: ['Full Stack'],
      description:
        'A marketplace for finding electricians and technicians, built by a team with Django REST Framework and React.',
      impact: 'Team project',
      tags: ['Django REST', 'React'],
      repo: 'ElectroHire',
      url: `${repoBase}ElectroHire`,
      icon: 'briefcase',
      image: '/images/electrohire.jpg',
    },
    {
      name: 'Food Order System',
      subtitle: 'Java command-line application',
      categories: ['Java / OOP'],
      description:
        'A Java 17 command-line food ordering application that puts object-oriented design and common design patterns into practice.',
      tags: ['Java 17', 'OOP', 'Design patterns'],
      repo: 'Food_Order_system',
      url: `${repoBase}Food_Order_system`,
      icon: 'terminal',
      image: '/images/food-order.jpg',
    },
  ],
};

export const research = {
  heading: {
    eyebrow: undefined,
    title: "Where I'm heading",
    subtitle: 'A clear direction, even at the very start.',
  },
  status: 'Getting started',
  tag: 'Research',
  title: 'My research journey is just beginning',
  description:
    "I don't have a publication yet, but I want to change that. I'm planning to start with my thesis paper and grow into research alongside my software engineering studies.",
  goals: [
    { label: 'Now', value: 'Exploring ideas' },
    { label: 'Next', value: 'Thesis paper' },
    { label: 'Goal', value: 'First publication' },
  ],
  notes: [
    {
      title: 'What draws me in',
      description: 'AI-powered applications and the engineering that makes them reliable.',
      icon: 'sparkles',
    },
    {
      title: 'How I want to work',
      description: 'Learn from the literature, build to test ideas, and document the results clearly.',
      icon: 'book',
    },
  ],
};

export const educationSection = {
  heading: {
    eyebrow: undefined,
    title: 'Education',
    subtitle: 'My academic path, from secondary school to university.',
  },
  // Newest first. To show more info on a card, fill its `details` list,
  // for example: { label: 'GPA', value: '5.00' }, { label: 'Group', value: 'Science' },
  // { label: 'Year', value: '2022' }. Leave `details` empty to hide it.
  items: [
    {
      level: 'bsc',
      period: '2024 – Present · Expected 2028',
      title: 'B.Sc. in Software Engineering',
      institution: 'Daffodil International University (DIU)',
      description:
        'Studying software engineering and building full-stack projects, team apps and hackathon builds alongside my coursework.',
      icon: 'graduation',
      details: [
        { label: 'Status', value: 'Currently in 3rd year' },
        {
          label: 'Key courses',
          value: 'Object-Oriented Programming (Java), Data Structures, Database Systems',
        },
      ],
    },
    {
      level: 'hsc',
      period: 'Completed',
      title: 'Higher Secondary Certificate (HSC)',
      institution: 'Tamirul Millat Kamil Madrasha',
      description: 'Completed my Higher Secondary education at Tamirul Millat Kamil Madrasha.',
      icon: 'book',
      details: [],
    },
    {
      level: 'ssc',
      period: 'Completed',
      title: 'Secondary School Certificate (SSC)',
      institution: 'Al Amin Model Madrasha',
      description: 'Completed my Secondary School Certificate at Al Amin Model Madrasha.',
      icon: 'book',
      details: [],
    },
  ],
};

export const experience = {
  heading: {
    eyebrow: undefined,
    title: 'Education & Experience',
    subtitle: 'The path so far, from school to university and project work.',
  },
  items: [
    {
      period: '2026',
      title: 'AI hackathon & congress projects',
      org: 'CloudGuard AI · PredictRx',
      description:
        'Built CloudGuard AI with a team for the Meta Global AI Developer Hackathon 2026, and PredictRx for the International AI Builders Congress 2026.',
      icon: 'trophy',
    },
    {
      period: 'University projects',
      title: 'Team-built full-stack apps',
      org: 'CampusConnect · ElectroHire',
      description:
        'Worked with teammates to build web applications using Django, Django REST Framework and React.',
      icon: 'users',
    },
    {
      period: 'Present',
      title: 'B.Sc. in Software Engineering',
      org: 'Daffodil International University · 3rd year',
      description:
        'Studying software engineering and building full-stack projects alongside my coursework.',
      icon: 'graduation',
    },
    {
      period: 'Before university',
      title: 'HSC & SSC',
      org: 'Tamirul Millat Kamil Madrasha · Al Amin Model Madrasha',
      description:
        'Completed my Higher Secondary at Tamirul Millat Kamil Madrasha and my Secondary School Certificate at Al Amin Model Madrasha.',
      icon: 'book',
    },
  ],
};

export const github = {
  heading: {
    eyebrow: undefined,
    title: 'GitHub Activity',
    subtitle: 'A live snapshot of the profile behind the projects.',
    align: 'center',
  },
  api: {
    user: `https://api.github.com/users/${profile.githubUser}`,
    repos: `https://api.github.com/users/${profile.githubUser}/repos?per_page=100`,
  },
  viewProfile: 'View profile',
  statsLabel: 'GitHub stats',
  statLabels: {
    repositories: 'Public repositories',
    followers: 'Followers',
    stars: 'Stars earned',
  },
  reposTitle: 'Featured repositories',
  codeLabel: 'Code',
};

export const contact = {
  heading: {
    eyebrow: undefined,
    title: "Let's build something together",
    subtitle: 'Open to conversations about code, projects and what comes next.',
    align: 'center',
  },
  availabilityNote: 'Currently available for internships',
  intro:
    "I'm happy to talk about internships, full-stack projects and research ideas. Drop a message and I'll get back to you as soon as I can.",
  emailLabel: 'Email me',
  copyLabel: 'Copy email address',
  copiedLabel: 'Email copied',
  locationLabel: 'Based in',
  socialsTitle: 'Find me online',
  form: {
    title: 'Send a message',
    nameLabel: 'Your name',
    namePlaceholder: 'Your name',
    emailLabel: 'Your email',
    emailPlaceholder: 'you@example.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell me what you have in mind...',
    submit: 'Send message',
    subjectPrefix: 'Portfolio inquiry from',
    note: 'This opens your email app with the message ready to send — no data is stored here.',
  },
};

export const footer = {
  bio: 'Software Engineering student and aspiring full-stack developer, based in Dhaka.',
  exploreTitle: 'Explore',
  connectTitle: 'Connect',
  backToTop: 'Back to top',
  explore: nav.links,
};