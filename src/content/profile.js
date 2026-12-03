// Identity, hero copy, about bio, contact links, and UI labels.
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
  // Keep null until public/resume.pdf is added; Resume CTA stays hidden while null.
  resumeUrl: null,
  about: [
    "I'm a final-year B.Tech CSE student at JSS Academy of Technical Education, Noida (2023–2027).",
    'I build full-stack applications with the MERN stack and TypeScript, and add LLM features using LangChain, LangGraph and Gemini.',
    "I've solved 300+ DSA problems on LeetCode in Java, and I'm Photography Head of my college's Photography Society.",
    "I'm open to SDE internship and entry-level roles.",
  ],
  navLinks: [
    { number: '01', label: 'Work', href: '#work' },
    { number: '02', label: 'About', href: '#about' },
    { number: '03', label: 'Education', href: '#education' },
    { number: '04', label: 'Contact', href: '#contact' },
  ],
  ui: {
    skipToContent: 'Skip to main content',

    intro: {
      firstWord: 'Hi',
      secondWord: 'नमस्ते',
      thirdWord: 'Welcome',
    },
    menu: {
      openLabel: 'Menu',
      closeLabel: 'Close',
      frame: 'INDEX // NAVIGATE',
      dialogLabel: 'Site navigation',
    },
    hero: {
      ctaWork: 'See the work',
      ctaEmail: 'Email',
      ctaResume: 'Resume',
      reelLabel: 'DEVELOPING REEL',
      reelAction: 'Inspect frame',
      scrollCue: 'Scroll to develop',
    },
    about: {
      heading: 'About',
    },
    featuredWork: {
      frame: 'DEVELOP',
      heading: 'Selected Work',
      printLabel: 'Print',
      negativeLabel: 'Negative',
      codeLabel: 'Code',
      demoLabel: 'Live Demo',
      highlightsLabel: 'Highlights',
      stackLabel: 'Stack',
      flowLabel: 'System Flow',
      screenshotEmptyTitle: 'Contact-sheet frame',
      livePreviewSuffix: 'live preview',
    },
    archive: {
      frame: 'DEVELOP ARCHIVE',
      heading: 'More Work',
      codeLabel: 'Code',
      demoLabel: 'Live Demo',
    },
    education: {
      heading: 'Education',
    },
    contact: {
      heading: 'Contact',
      prompt: 'Open to SDE internship and entry-level roles.',
      links: {
        emailLabel: 'Email',
        githubLabel: 'GitHub',
        linkedinLabel: 'LinkedIn',
        leetcodeLabel: 'LeetCode',
      },
      footerNote: 'Rudransh Khare',
    },
  },
};
