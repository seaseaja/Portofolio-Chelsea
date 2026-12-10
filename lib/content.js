// All portfolio copy lives here: edit this file to update the site.
// Facts come from Chelsea's LinkedIn profile and GitHub.

export const profile = {
  name: 'Chelsea Arlyn',
  location: 'Jakarta, Indonesia',
  kicker: 'Informatics · Bunda Mulia University · GPA 3.80',
  roles: ['UI/UX Design', 'Software Development', 'Data Analysis'],
  quote: 'the right train won’t pass you by and sometimes the simply arrives at the wrong station, holding a ticket for a train that has already left.',
  quoteEnd: 'at the end there’s always another train',
  tagline: 'I design and build user-centred products — and keep the team on schedule while doing it.',
  about: [
    'I’m an Informatics undergraduate at Bunda Mulia University working where UI/UX design, software development and data analysis meet. I enjoy turning messy ideas into products people actually like using — from the first user flow to a deployed, tested web app.',
  ],
  lookingFor: 'Open to internships in front-end, UI/UX, software or data — where I can contribute from day one and learn from experienced people.',
  links: {
    github: 'https://github.com/seaseaja',
    linkedin: 'https://www.linkedin.com/in/chelsea-arlyn-575151303/',
    instagram: 'https://www.instagram.com/archrllx',
    cv: '/cv-chelsea-arlyn.pdf',
  },
};

export const stats = [
  { value: 3.80, decimals: 2, label: 'GPA in Informatics' },
  { value: 12, label: 'projects built' },
  { value: 15, label: 'certifications' },
  { value: 10, suffix: '+', label: 'leadership & committee roles' },
];

export const strengths = [
  { title: 'Design that makes sense', text: 'User flows, wireframes and interfaces that turn complex data into something clear.' },
  { title: 'Code that ships', text: 'Next.js, FastAPI, PHP and Kotlin apps — tested, security-checked and deployed.' },
  { title: 'Data that decides', text: 'Cleaning data, building dashboards and turning trends into recommendations.' },
  { title: 'Teams that deliver', text: 'Project management, documentation and coordination across many organisations.' },
];

export const song = {
  title: 'About You',
  artist: 'The 1975',
  // The 1975's own SoundCloud upload. Where SoundCloud allows the full track it starts
  // at "I miss you on a train" (3:13); elsewhere SoundCloud only plays its 30-second clip.
  soundcloudTrack: 'https://api.soundcloud.com/tracks/1361262079',
  startMs: 193000,
};

/** The route: one separate line per kind of experience, oldest stop first. */
export const routeLines = [
  {
    name: 'Education Line',
    stops: [
      {
        when: '2021 – 2024', place: 'SMA Santa Maria Della Strada', role: 'Science major · average 86.4',
        text: 'Creative division of the student council, decoration & creative committee, and volunteer content writer.',
      },
      {
        when: 'Aug 2024 – now', place: 'Bunda Mulia University', role: 'S.Kom · Informatics · GPA 3.80',
        text: 'Represented the Informatics programme at SBM Goes to Campus 2024 and started building web, mobile and data projects.',
      },
    ],
  },
  {
    name: 'Organisation Line',
    stops: [
      {
        when: 'Aug 2024 – Aug 2025', place: 'Entrepreneur Club', role: 'Secretary',
        text: 'Ran administration, internal communication and documentation, and supported strategic planning for club programmes.',
      },
      {
        when: 'Oct 2024 – Oct 2025', place: 'iCare', role: 'Event Staff & MC',
        text: 'Field events and fundraising for Yayasan Kasih Kanker Anak Indonesia; hosted programmes as Master of Ceremony.',
      },
      {
        when: 'Aug 2025 – now', place: 'Informatics Orientation', role: 'Mentor',
        text: 'Guided new students through academic life and campus culture, and kept communication clear between the committee and participants.',
      },
      {
        when: 'Oct – Dec 2025', place: 'Theater Division · Teater Senyorita', role: 'Humas · Content Creator',
        text: 'Public relations team: created 15+ promotional posts and live reports during the show, which drew an audience of 1,500.',
      },
      {
        when: 'Oct 2025 – now', place: 'HIMA Informatika UBM', role: 'Secretary · Media & Communication',
        text: 'Co-organised the seminar with PT Dymar Jaya, “Data Is the New Gold”, which ended in an MoU with the university. Ran LKMM and the alumni meet & greet, and manage the official social media.',
      },
      {
        when: 'Sep 2026 – now', place: 'ID Next Leader', role: 'Secretary Officer',
        text: 'Correspondence, meeting documentation and internal operations for a youth movement on sustainability, mental health and digital literacy.',
      },
      {
        when: 'Dec 2026 – now', place: 'GDG on Campus · PACE ITS', role: 'Member',
        text: 'Joining the Google Developer Groups community to keep learning with developers across Indonesia.',
      },
    ],
  },
  {
    name: 'Competition Line',
    stops: [
      {
        when: '2021 – 2024', place: 'Poster Design Competition', role: '3rd place',
        text: 'Third place in a poster design competition during high school.',
      },
      {
        when: '2026', place: 'INVEST AI Incubation', role: 'Project Manager & UI/UX',
        text: 'Led a team analysing BKPM investment data with forecasting, clustering and NLP, and designed the dashboard.',
      },
      {
        when: '2026', place: 'I/O Fest 2026', role: 'Web Development · rank 30 of 71 teams',
        text: 'Built KarirPath with team “Chill Guy”: AI career roadmap, human mentorship and an inclusive job portal.',
      },
      {
        when: '2026', place: 'GBECC x Unilever', role: 'Semifinalist',
        text: 'Business case competition by 180 Degrees Consulting UI: market research and strategy for LUX.',
      },
      {
        when: '2026', place: 'GDGoC ITB Hackathon', role: 'Semifinalist',
        text: 'Abstract score 100 and proposal submission score 84.5.',
      },
      {
        when: 'Apr – Sep 2026', place: 'NOVO Sociopreneur Program', role: 'Top 100 · Novo Club Batch 4',
        text: 'Fundamental and Mastery classes and The Creator Studio, then selected for the Top 100 with EcoExtract Hub.',
      },
    ],
  },
  {
    name: 'Work Line',
    stops: [
      {
        when: 'Jun – Jul 2026', place: 'PT Sekar Laut Tbk', role: 'Brand Promoter · Jakarta Fair 2026',
        text: 'Product sampling and sales to high-traffic crowds against daily targets: customer needs, trust and clear communication.',
      },
    ],
  },
];

/** Highlights shown as train tickets. */
export const tickets = [
  {
    badge: 'Top 100', title: 'NOVO Sociopreneur Program 2026', by: 'ParagonCorp · Novo Club · NICE Global',
    text: 'EcoExtract Hub: a community-run hub that upcycles coastal organic waste in Cilincing into bio-active ingredients while creating income for local women.',
  },
  {
    badge: 'Semifinalist', title: 'GBECC x Unilever 2026', by: '180 Degrees Consulting UI',
    text: 'My first business case competition: market research and strategy for LUX in the skin-cleansing market. Final score 76.83.',
  },
  {
    badge: 'Semifinalist', title: 'GDGoC ITB Hackathon', by: 'Google Developer Groups on Campus ITB',
    text: 'Abstract score 100 and proposal submission score 84.5.',
  },
  {
    badge: 'Score 92.5', title: 'IBM SkillsBuild · AI Agent for Programming', by: 'Hacktiv8 Indonesia',
    text: 'Built an end-to-end AI agent prototype with Langflow and IBM Bob, from LLM basics to workflow orchestration.',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7511334340128219137/',
  },
  {
    badge: 'PM & UI/UX', title: 'INVEST AI Incubation', by: 'AI competition',
    text: 'Led a team analysing BKPM investment data (2022–2025) with forecasting, clustering and NLP, and designed the dashboard.',
    url: 'https://www.linkedin.com/posts/chelsea-arlyn-575151303_invest-ai-dashboard-incubation-activity-7479903020013486080-wbsF',
  },
  {
    badge: 'Rank 30/71', title: 'I/O Fest 2026', by: 'Universitas Tarumanagara',
    text: 'Ranked 30th of 71 teams. Team “Chill Guy” built KarirPath — AI career roadmap, human mentorship and an inclusive job portal.',
    image: '/io-festival-certificate.png',
  },
  {
    badge: 'Bootcamp', title: 'Data Analyst Batch 5', by: 'Karirnex',
    text: 'Cleaned raw data and built a sales & performance dashboard that turns numbers into decisions.',
  },
];

export const projectFilters = ['All', 'Web', 'Mobile', 'AI & Data', 'Impact'];

export const projects = [
  {
    name: 'Lumora', category: ['Web', 'AI & Data'], featured: true, hue: 268,
    blurb: 'Tarot, Destiny Matrix and WhatsApp chat analysis with an ML closeness model, Midtrans payments and an admin panel with 2FA.',
    tags: ['FastAPI', 'PostgreSQL', 'scikit-learn', 'Midtrans'],
    image: '/projects/lumora.webp', repo: 'https://github.com/seaseaja/lumora', demo: 'https://lumora-mu-ruddy.vercel.app',
  },
  {
    name: 'KarrirPath', category: ['Web', 'AI & Data'], featured: true, hue: 160,
    blurb: 'Career platform from I/O Fest 2026: AI career roadmaps, an AI mentor chat, human mentorship and an inclusive job portal.',
    tags: ['Next.js', 'NextAuth', 'Prisma', 'Gemini'],
    image: '/projects/karrirpath.webp', repo: 'https://github.com/seaseaja/Karrir-Path', demo: 'https://karrirpath.vercel.app',
  },
  {
    name: 'Dengar Rakyat', category: ['Web'], hue: 200,
    blurb: 'Citizen complaint platform with region-scoped roles, an audit log and four rounds of security hardening.',
    tags: ['Next.js 16', 'TypeScript', 'MySQL'],
    repo: 'https://github.com/seaseaja/dengar-rakyat',
  },
  {
    name: 'INVEST AI', category: ['AI & Data'], hue: 40,
    blurb: 'AI investment intelligence on BKPM data: forecasting, risk clustering and investor matching. I led the project and designed the UI.',
    tags: ['Machine learning', 'Data analytics', 'UI/UX'],
    link: 'https://www.linkedin.com/posts/chelsea-arlyn-575151303_invest-ai-dashboard-incubation-activity-7479903020013486080-wbsF',
  },
  {
    name: 'CommuterLink Nusantara', category: ['Web'], hue: 12,
    blurb: 'Lost & found system for KRL commuters with reports, matching and handover flows for station staff.',
    tags: ['PHP', 'MySQL', 'Bootstrap'],
    image: '/projects/commuterlink.webp', repo: 'https://github.com/seaseaja/Project-Website-Commuter-Link-Nusantara',
  },
  {
    name: 'IkanKu', category: ['Mobile'], hue: 190,
    blurb: 'Fresh-fish “jastip” marketplace for Android with customer, jastiper and admin roles and offline-first data.',
    tags: ['Kotlin', 'Jetpack Compose', 'Room'],
    repo: 'https://github.com/seaseaja/Ikanku',
  },
  {
    name: 'AI Agent with Langflow', category: ['AI & Data'], hue: 220,
    blurb: 'IBM SkillsBuild final project (score 92.5): an AI agent workflow built with Langflow and IBM Bob.',
    tags: ['Langflow', 'IBM Bob', 'LLM'],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7511334340128219137/',
  },
  {
    name: 'EcoExtract Hub', category: ['Impact'], hue: 150,
    blurb: 'Top 100 NOVO Sociopreneur venture: upcycling coastal organic waste into bio-active ingredients with local women.',
    tags: ['Social Business Model Canvas', 'Systems thinking'],
  },
  {
    name: 'Grand Horrizon Hotel', category: ['Web'], hue: 30,
    blurb: 'Hotel booking site with availability checks, vouchers, favourites and an admin report dashboard.',
    tags: ['PHP OOP', 'MySQL', 'Tailwind'],
    repo: 'https://github.com/seaseaja/Project-Website-Perhotelan',
  },
  {
    name: 'POPMART Store', category: ['Web'], hue: 330,
    blurb: 'E-commerce site with cart, checkout, order history and PDF receipts.',
    tags: ['PHP', 'MySQL'],
    image: '/projects/popmart.webp', repo: 'https://github.com/seaseaja/Project-Website-Toko-Online',
  },
  {
    name: 'Inventori', category: ['Web'], hue: 140,
    blurb: 'Inventory management app with server-side validation, automated tests and CI.',
    tags: ['FastAPI', 'SQLModel', 'pytest'],
    image: '/projects/inventori.webp', repo: 'https://github.com/seaseaja/inventori',
  },
  {
    name: 'Expense Visualizer', category: ['Web'], hue: 290,
    blurb: 'Budget tracker with live Chart.js charts, built at RevoU Coding Camp.',
    tags: ['JavaScript', 'Chart.js'],
    image: '/projects/expense-visualizer.webp', repo: 'https://github.com/seaseaja/CodingCamp-13April26-ChelseaArlyn',
  },
  {
    name: 'Klinik Anak', category: ['Mobile'], hue: 100,
    blurb: 'Mobile app for a children’s clinic.',
    tags: ['Kotlin', 'Jetpack Compose'],
  },
];

/** Skills as departure-board rows. */
export const departures = [
  { line: 'FE', to: 'Front-end', via: 'Next.js · React · TypeScript · JavaScript · HTML · CSS · Tailwind' },
  { line: 'BE', to: 'Back-end', via: 'FastAPI · Python · PHP · Node.js · Prisma · PostgreSQL · MySQL · Supabase' },
  { line: 'MO', to: 'Mobile', via: 'Kotlin · Jetpack Compose · Room' },
  { line: 'DA', to: 'Data & AI', via: 'Data cleaning · Dashboards · Machine learning basics · Microsoft Fabric · Langflow' },
  { line: 'SC', to: 'Security', via: 'Blue Team fundamentals · Linux administration · QA & testing' },
  { line: 'UX', to: 'Design & PM', via: 'Figma · UI/UX · Project management · Documentation · Content' },
];

/** [name, issuer, date, credential ID, verification link] */
export const certifications = [
  ['Blue Team Fundamentals (BTF)', 'CyberWarFare Labs', 'Dec 2026', '6b111eacc931387107c0578d', 'https://labs.cyberwarfare.live/credential/achievement/6b111eacc931387107c0578d'],
  ['Gemini Certified Student', 'Google for Education', 'Dec 2026', '202144887', 'https://www.credential.net/202144887'],
  ['Spec-Driven Development with Kiro', 'Dicoding Indonesia', 'Sep 2026', 'KEXLM99JYZG2', 'https://www.dicoding.com/certificates/KEXLM99JYZG2'],
  ['Cyber Security Bootcamp', 'CODEPOLITAN', 'Aug 2026', 'CPJS-CR/2026/VIII/0885'],
  ['Data Science with Microsoft Fabric', 'Dicoding Indonesia', 'Jun 2026', 'NVP7NE9GOZR0', 'https://www.dicoding.com/certificates/NVP7NE9GOZR0'],
  ['AI, Generative AI & AI Ethics', 'IBM SkillsBuild × Dicoding', 'May 2026'],
  ['Linux System Administration', 'ADINUSA', 'May 2026', 'C01001-00000-47347'],
  ['Machine Learning for Beginners', 'Dicoding Indonesia', 'May 2026', '53XE1D89KZRN', 'https://www.dicoding.com/certificates/53XE1D89KZRN'],
  ['Self-Development Strategy', 'Dicoding Indonesia', 'May 2026', '98XW00424XM3', 'https://www.dicoding.com/certificates/98XW00424XM3'],
  ['Coding Camp', 'RevoU', 'Apr 2026'],
  ['Introduction to Cybersecurity', 'Cisco Networking Academy', 'Apr 2026', 'cac12b80-bdb5-4df2-8fc7-4d95c00ea9f9', 'https://www.credly.com/badges/cac12b80-bdb5-4df2-8fc7-4d95c00ea9f9'],
  ['Programming with Python', 'Dicoding Indonesia', 'Apr 2026', 'KEXLQYLL0PG2', 'https://www.dicoding.com/certificates/KEXLQYLL0PG2'],
  ['Introduction to Financial Literacy', 'Dicoding Indonesia', 'Mar 2026', '72ZDJ7EYVZYW', 'https://www.dicoding.com/certificates/72ZDJ7EYVZYW'],
  ['AI Fundamentals', 'Dicoding Indonesia', 'Oct 2025', 'MRZM66OWRPYQ', 'https://www.dicoding.com/certificates/MRZM66OWRPYQ'],
  ['Quality Assurance Bootcamp', 'Dibimbing', 'Aug 2025'],
];
