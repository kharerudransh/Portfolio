// Identity, hero copy, about bio, contact links, and leadership facts.
// Edit personal info, links, or resumeUrl here; never hardcode copy in components.

export const profile = {
  name: 'Rudransh Khare',
  role: 'Software Developer | MERN Stack | Generative AI',
  headline: 'I build it end to end.',
  subline:
    'Full-stack developer (MERN, TypeScript) building LLM-powered products. Open to SDE internship / entry-level roles.',
  email: 'rudranshkhare1505@gmail.com',
  githubUrl: 'https://github.com/kharerudransh',
  leetcodeUrl: 'https://leetcode.com/u/rudranshkhare/',
  linkedinUrl: 'https://www.linkedin.com/in/rudransh-khare-55558233a/',
  linkedinTodo: import.meta.env.DEV
    ? '[TODO: confirm LinkedIn URL; prompt lists /in/rudransh-khare-55558233a/, resume shows linkedin.com/in/rudransh-khare]'
    : null,
  // Keep null until public/resume.pdf is added; Resume CTA stays hidden while null.
  resumeUrl: null,
  resumeTodo: import.meta.env.DEV
    ? '[TODO: add public/resume.pdf and set resumeUrl to "/resume.pdf"]'
    : null,
  about: [
    "I'm a final-year B.Tech CSE student at JSS Academy of Technical Education, Noida (2023–2027).",
    'I build full-stack applications with the MERN stack and TypeScript, and add LLM features using LangChain, LangGraph and Gemini.',
    "I've solved 300+ DSA problems on LeetCode in Java, and I'm Photography Head of my college's Photography Society.",
    "I'm open to SDE internship and entry-level roles.",
  ],
  leadership: {
    role: 'Photography Head',
    organization: 'Photography Society, JSSATE',
    summary: 'Lead creative projects and manage society members and events.',
    galleryPhotos: [],
    galleryTodo: import.meta.env.DEV
      ? '[TODO: supply Photography Society gallery images to reveal the photo strip]'
      : null,
  },
  navLinks: [
    { number: '01', label: 'Work', href: '#work' },
    { number: '02', label: 'About', href: '#about' },
    { number: '03', label: 'Stack', href: '#stack' },
    { number: '04', label: 'Contact', href: '#contact' },
  ],
  ui: {
    skipToContent: 'Skip to main content',
    brandTag: 'THE DARKROOM',
    menuOpenLabel: 'Menu',
    hero: {
      frame: '00A // EXPOSE',
      ctaWork: 'See the work',
      ctaEmail: 'Email',
      ctaResume: 'Resume',
    },
    featuredWork: {
      frame: '02 // DEVELOP',
      heading: 'Selected Work',
      printLabel: 'Print',
      negativeLabel: 'Negative',
      codeLabel: 'Code',
      demoLabel: 'Live Demo',
      highlightsLabel: 'Highlights',
      stackLabel: 'Stack',
      flowLabel: 'System Flow',
      screenshotEmptyTitle: 'Contact-sheet frame',
    },
  },
};
