// All portfolio text lives here, so updating the site means editing this file only.

export const profile = {
  name: 'Chelsea Arlyn',
  role: 'Web Developer & UI/UX Enthusiast',
  school: 'Informatics · Universitas Bunda Mulia',
  intro:
    'I turn ideas into responsive, easy-to-use websites — from the first wireframe to a deployed, security-checked product.',
  about: [
    'I’m an Informatics student at Universitas Bunda Mulia with a strong interest in web development and UI/UX design. I enjoy the whole climb: sketching the experience, building it with Next.js, FastAPI or PHP, and polishing it until it feels effortless to use.',
    'Lately I’ve been going deeper into front-end engineering and cybersecurity — my projects go through security audits, tests and fixes before I call them done.',
  ],
  offScreen: ['Playing games', 'Video editing', 'Keeping up with trends', 'Making playlists'],
  links: {
    github: 'https://github.com/seaseaja',
    linkedin: 'https://www.linkedin.com/in/chelsea-arlyn-575151303/',
    instagram: 'https://www.instagram.com/archrllx',
    spotify: 'https://open.spotify.com/user/31qtbjiquk4jedljkewl42elhwme',
  },
};

export const song = {
  title: 'About You',
  artist: 'The 1975',
  spotifyUri: 'spotify:track:3hEfpBHxgieRLz4t3kLNEg',
};

/** The journey, shown as checkpoints along a trail. */
export const journey = [
  {
    kind: 'Education',
    title: 'Universitas Bunda Mulia',
    detail: 'Bachelor of Informatics — where the climb started: algorithms, databases, software engineering and lots of web projects.',
    tag: 'Base camp',
  },
  {
    kind: 'Incubation',
    title: 'INVEST AI Incubation',
    detail: 'Project Manager & UI/UX Designer for an AI-powered investment dashboard: led the team’s planning and designed the product flows.',
    tag: 'Project lead',
    url: 'https://www.linkedin.com/posts/chelsea-arlyn-575151303_invest-ai-dashboard-incubation-activity-7479903020013486080-wbsF',
  },
  {
    kind: 'Program',
    title: 'IBM SkillsBuild',
    detail: 'Built an AI workflow with Langflow as the final project of the program.',
    tag: 'AI',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7511334340128219137/',
  },
  {
    kind: 'Competition · 2026',
    title: 'I/O Festival — Web Development',
    detail: 'National competition participant in the Web Development category (students & public).',
    tag: 'Recognition',
    image: '/io-festival-certificate.png',
  },
  {
    kind: 'Learning',
    title: 'QA & Automation Testing',
    detail: 'Manual testing, automation fundamentals and the QA/SDET career path — now part of how I ship my own projects.',
    tag: 'Quality',
    url: 'https://www.linkedin.com/posts/chelsea-arlyn-575151303_qualityassurance-softwaretesting-automationtesting-activity-7498655985515810816-AatE',
  },
  {
    kind: 'Now',
    title: 'Front-end & Cybersecurity',
    detail: 'Sharpening front-end craft and security fundamentals, and looking for an internship to climb with a real team.',
    tag: 'Next summit',
  },
];

export const projectFilters = ['All', 'Web', 'Mobile', 'AI & Data'];

export const projects = [
  {
    name: 'Lumora',
    blurb: 'Tarot, Destiny Matrix and WhatsApp chat analysis with an ML closeness model, Midtrans payments and an admin panel with 2FA.',
    tags: ['FastAPI', 'PostgreSQL', 'scikit-learn', 'Midtrans'],
    category: ['Web', 'AI & Data'],
    repo: 'https://github.com/seaseaja/lumora',
    demo: 'https://lumora-mu-ruddy.vercel.app',
    featured: true,
    hue: 268,
  },
  {
    name: 'Dengar Rakyat',
    blurb: 'Citizen complaint platform with region-scoped roles, an audit log and four rounds of security hardening.',
    tags: ['Next.js 16', 'TypeScript', 'MySQL'],
    category: ['Web'],
    repo: 'https://github.com/seaseaja/dengar-rakyat',
    featured: true,
    hue: 200,
  },
  {
    name: 'KarrirPath',
    blurb: 'Career platform with job listings, mentorship, an AI mentor chat and AI-generated career roadmaps.',
    tags: ['Next.js', 'NextAuth', 'Prisma', 'Gemini'],
    category: ['Web', 'AI & Data'],
    repo: 'https://github.com/seaseaja/Karrir-Path',
    hue: 160,
  },
  {
    name: 'INVEST AI',
    blurb: 'AI investment dashboard built during an incubation program — I led the project and designed the UI/UX.',
    tags: ['Project management', 'UI/UX', 'Data analytics'],
    category: ['AI & Data'],
    link: 'https://www.linkedin.com/posts/chelsea-arlyn-575151303_invest-ai-dashboard-incubation-activity-7479903020013486080-wbsF',
    hue: 40,
  },
  {
    name: 'IkanKu',
    blurb: 'Fresh-fish “jastip” marketplace for Android with customer, jastiper and admin roles and offline-first data.',
    tags: ['Kotlin', 'Jetpack Compose', 'Room'],
    category: ['Mobile'],
    repo: 'https://github.com/seaseaja/Ikanku',
    hue: 190,
  },
  {
    name: 'CommuterLink Nusantara',
    blurb: 'Lost & found system for KRL commuters with reports, matching and handover flows for station staff.',
    tags: ['PHP', 'MySQL', 'Bootstrap'],
    category: ['Web'],
    repo: 'https://github.com/seaseaja/Project-Website-Commuter-Link-Nusantara',
    hue: 12,
  },
  {
    name: 'Langflow AI Workflow',
    blurb: 'Final project for IBM SkillsBuild: an AI workflow built and orchestrated with Langflow.',
    tags: ['Langflow', 'IBM SkillsBuild'],
    category: ['AI & Data'],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7511334340128219137/',
    hue: 220,
  },
  {
    name: 'Grand Horrizon Hotel',
    blurb: 'Hotel booking site with availability checks, vouchers, favourites and an admin report dashboard.',
    tags: ['PHP OOP', 'MySQL', 'Tailwind'],
    category: ['Web'],
    repo: 'https://github.com/seaseaja/Project-Website-Perhotelan',
    hue: 30,
  },
  {
    name: 'POPMART Store',
    blurb: 'E-commerce site with cart, checkout, order history and PDF receipts.',
    tags: ['PHP', 'MySQL'],
    category: ['Web'],
    repo: 'https://github.com/seaseaja/Project-Website-Toko-Online',
    hue: 330,
  },
  {
    name: 'Inventori',
    blurb: 'Inventory management app with server-side validation, automated tests and CI.',
    tags: ['FastAPI', 'SQLModel', 'pytest'],
    category: ['Web'],
    repo: 'https://github.com/seaseaja/inventori',
    hue: 140,
  },
  {
    name: 'Expense Visualizer',
    blurb: 'Budget tracker with live Chart.js charts, built for Coding Camp.',
    tags: ['JavaScript', 'Chart.js'],
    category: ['Web'],
    repo: 'https://github.com/seaseaja/CodingCamp-13April26-ChelseaArlyn',
    hue: 290,
  },
  {
    name: 'Klinik Anak',
    blurb: 'Mobile app for a children’s clinic.',
    tags: ['Kotlin', 'Jetpack Compose'],
    category: ['Mobile'],
    hue: 100,
  },
];

/** Skills drawn as constellations: x/y are percentages inside each group's area. */
export const constellations = [
  {
    name: 'Front-end',
    stars: [
      ['Next.js', 12, 30], ['React', 30, 14], ['TypeScript', 50, 34], ['JavaScript', 34, 56],
      ['HTML', 14, 70], ['CSS', 56, 74], ['Tailwind', 76, 52],
    ],
  },
  {
    name: 'Back-end & Data',
    stars: [
      ['FastAPI', 16, 22], ['Python', 40, 12], ['PHP', 66, 26], ['Node.js', 82, 52],
      ['PostgreSQL', 58, 62], ['MySQL', 30, 72], ['Prisma', 12, 52], ['Supabase', 82, 84],
    ],
  },
  {
    name: 'Mobile',
    stars: [['Kotlin', 22, 36], ['Jetpack Compose', 58, 22], ['Room', 70, 66]],
  },
  {
    name: 'Craft & Tools',
    stars: [
      ['Figma', 18, 24], ['UI/UX', 44, 44], ['Git', 74, 22], ['Vercel', 82, 64],
      ['Testing', 46, 78], ['Project management', 14, 70],
    ],
  },
];
