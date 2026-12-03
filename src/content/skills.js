// Technical skills grouped into the 4 faces of the Stack Drum plus detailed categories.
// Edit skills strictly from verified personal knowledge; do not add the portfolio's own UI libraries.

export const stackFaces = [
  {
    id: 'interfaces',
    frame: 'FACE 01',
    title: 'Interfaces',
    subtitle: 'Frontend',
    items: ['React.js', 'Redux Toolkit', 'React Router', 'Three.js', 'HTML5', 'CSS3'],
  },
  {
    id: 'systems',
    frame: 'FACE 02',
    title: 'Systems',
    subtitle: 'Backend & Databases',
    groups: [
      {
        label: 'Backend',
        items: [
          'Node.js',
          'Express.js',
          'REST APIs',
          'JWT',
          'OAuth 2.0 (Passport.js)',
          'WebSockets',
          'Multer',
          'Nodemailer',
          'Razorpay',
          'Puppeteer',
          'Zod',
        ],
      },
      {
        label: 'Databases',
        items: ['MongoDB (Aggregation Pipelines)', 'MySQL', 'Redis'],
      },
    ],
  },
  {
    id: 'ai',
    frame: 'FACE 03',
    title: 'AI',
    subtitle: 'LLM & Vision',
    items: [
      'LangChain',
      'LangGraph',
      'Google Gemini API',
      'Groq',
      'Cohere',
      'Google MediaPipe',
      'Structured Output / Tool Calling',
    ],
  },
  {
    id: 'foundations',
    frame: 'FACE 04',
    title: 'Foundations',
    subtitle: 'Languages, CS & Tools',
    groups: [
      {
        label: 'Languages',
        items: ['Java', 'JavaScript (ES6+)', 'TypeScript', 'Python', 'C'],
      },
      {
        label: 'CS Fundamentals',
        items: ['DSA', 'OOP', 'Operating Systems', 'Computer Networks', 'DBMS'],
      },
      {
        label: 'Tools',
        items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vercel', 'Render', 'MongoDB Atlas', 'ImageKit'],
      },
    ],
  },
];
