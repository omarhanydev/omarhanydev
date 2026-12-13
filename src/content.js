// All portfolio copy lives here, so updating the site means editing data, not JSX.

export const profile = {
    name: 'Omar Hany',
    title: 'Front-end Technical Lead',
    tagline: 'I lead front-end teams and build scalable SaaS products with great user experiences.',
    location: 'Giza, Egypt · Open to remote',
    email: 'omarhany.dev@gmail.com',
    phone: '+201025018036',
    github: 'https://github.com/omarhanydev',
    linkedin: 'https://www.linkedin.com/in/omarhanydev/',
    resume: '/Omar-Hany.pdf',
};

export const heroLines = [
    'Building scalable front-end',
    'platforms, and the teams',
    'behind them.',
];

export const stats = [
    { value: '10+', label: 'years in front-end' },
    { value: '800K+', label: 'users on products I lead' },
    { value: '11', label: 'engineers on my team' },
    { value: '100K+', label: 'rows in one data grid' },
];

export const highlights = [
    {
        metric: '30 → 2 min',
        title: 'Faster deploys',
        text: 'Leading the move of a large React front end out of its PHP back-end codebase, with its own repo and CI/CD pipeline.',
    },
    {
        metric: '50 components',
        title: 'Shared design system',
        text: 'An atomic design system shipped as a versioned private package, reused across a web app and an Electron desktop app.',
    },
    {
        metric: '100K+ rows',
        title: 'High-performance data grid',
        text: 'A virtualized grid on headless TanStack Table, with no paid grid licence.',
    },
    {
        metric: '3 → 11',
        title: 'Team growth',
        text: 'Hired with CV and take-home rubrics I designed, and mentored engineers into senior and lead roles.',
    },
];

export const experience = [
    { title: 'Front-end Technical Lead', company: 'Izam, Inc.', dates: 'Dec 2025 – Present', logo: '/img/work-experience/izam.jpeg' },
    { title: 'Senior Front-end Engineer (Contract)', company: 'SDC App · Remote, KSA', dates: '2025' },
    { title: 'Senior Front-end Engineer', company: 'Izam, Inc.', dates: '2019 – Nov 2025', logo: '/img/work-experience/izam.jpeg' },
    { title: 'Front-end Engineer', company: 'XDev', dates: '2016 – 2019', logo: '/img/work-experience/xdev.svg' },
    { title: 'Freelance Front-end Developer', company: 'Self-employed', dates: '2014 – 2016' },
];

export const products = [
    { name: 'Daftra', subtitle: 'Cloud ERP for SMEs', url: 'https://www.daftra.com/' },
    { name: 'Enerpize', subtitle: 'Cloud business management', url: 'https://www.enerpize.com/' },
    { name: 'Tanqeeb', subtitle: 'MENA job search engine', url: 'https://www.tanqeeb.com/' },
    { name: "Daftra's", subtitle: 'Knowledge Base', url: 'https://docs.daftra.com/en/' },
];

export const works = [
    {
        name: 'TGDAR',
        image: '/img/works/tgdar.png',
        url: 'https://app.tgdar.co/',
        tags: ['Next.js', 'SSR', 'RTL'],
        description: 'Scheduling and business management SaaS for the Gulf. I built the whole front end solo: the vendor dashboard (scheduling, POS, memberships) and the client-facing pages, in Arabic and English.',
    },
    {
        name: 'JustPiece',
        image: '/img/works/justpiece.png',
        url: 'https://justpiece.com/',
        tags: ['Vanilla JS', 'No libraries', 'Lighthouse 90–100'],
        description: 'Egyptian online store for industrial tools and spare parts. Built by hand with no frameworks or libraries.',
    },
    {
        name: 'C.Reality',
        image: '/img/works/c-reality.png',
        url: 'https://c-reality-front-end.vercel.app/',
        tags: ['Vanilla JS', 'No libraries', 'Lighthouse 90–100'],
        description: 'Furniture design brand site. Every component and all logic written from scratch.',
    },
    {
        name: 'Safe Movie Player',
        image: '/img/works/safe-movie-player.png',
        url: 'https://omarhanydev.github.io/safe-movie-player/',
        tags: ['Electron', 'Desktop'],
        description: 'A family-friendly desktop player that skips flagged scenes from a skip file without re-encoding the video.',
    },
    {
        name: 'Go2Globe',
        image: '/img/works/go2globe.png',
        url: 'https://go2globe.x-dev.tech/',
        tags: ['Lottie', 'Animation'],
        description: 'Creative marketing agency site built around animations and illustrations.',
    },
    {
        name: 'XDev',
        image: '/img/works/xdev.png',
        url: 'https://x-dev.tech/',
        tags: ['Landing page'],
        description: 'Website for a technology partner building custom software solutions.',
    },
    {
        name: 'Collective Routes',
        image: '/img/works/collective-routes.png',
        url: 'https://www.collectiveroutes.org/',
        tags: ['WordPress', 'Custom theme'],
        description: 'Research collective working on social change, on a custom WordPress theme.',
    },
];

export const skills = [
    { group: 'Core', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
    { group: 'State & data', items: ['Redux Toolkit', 'TanStack Query', 'React Context'] },
    { group: 'UI & design systems', items: ['Tailwind CSS', 'MUI', 'React Aria', 'Radix UI', 'Storybook', 'Atomic design'] },
    { group: 'Testing & quality', items: ['Vitest', 'MSW + OpenAPI', 'Husky'] },
    { group: 'Architecture & tooling', items: ['Vite', 'Webpack', 'Monorepos', 'CI/CD', 'Docker'] },
    { group: 'Also worked with', items: ['Angular', 'Vue.js', 'Electron', 'React Native', 'WordPress', 'jQuery'] },
    { group: 'Leadership', items: ['Sprint planning', 'Code review', 'Hiring', 'Mentoring', 'Performance reviews', 'Jira', 'Confluence'] },
    { group: 'AI-assisted development', items: ['Cursor', 'Claude'] },
];

export const certificates = [
    { title: 'React Developer Nanodegree', subtitle: 'React, Redux and React Native', meta: 'Udacity', url: 'https://www.udacity.com/certificate/e/7ab90620-550e-11eb-a8e3-df4ce7a173ff', kind: 'udacity' },
    { title: 'English: B2 Upper Intermediate', subtitle: 'EF SET 55/100', meta: 'EF SET', url: 'https://cert.efset.org/en/7AcmiS', kind: 'language' },
];
