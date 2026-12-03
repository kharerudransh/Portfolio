// Featured and archive project entries plus Negative-mode architecture flow data.
// Edit project facts, links, screenshots, or flow nodes here; keep strictly factual.
import clothinggImg from '../assets/images/clothingg.jpg';

export const featuredProjects = [
  {
    id: 'clothingg',
    frame: '01A',
    title: 'Clothingg',
    subtitle: 'Multi-Vendor Fashion E-Commerce Platform',
    summary:
      'Role-based multi-vendor marketplace with separate Buyer and Seller dashboards, server-calculated cart totals, and Razorpay checkout.',
    codeUrl: 'https://github.com/kharerudransh/CLOTHINGG',
    demoUrl: 'https://clothingg-dun.vercel.app',
    screenshot: clothinggImg,
    highlights: [
      'Separate Buyer and Seller dashboards, protected routes, role-based redirects (React Router v7, Redux Toolkit)',
      'JWT in HttpOnly cookies, bcrypt, Google OAuth 2.0 (Passport.js), Nodemailer email verification and password reset, Express Validator',
      'Product variants with size, color, price, stock and images; uploads via Multer and ImageKit',
      'Cart totals computed on the server with MongoDB aggregation ($lookup, $unwind, $group); Razorpay checkout with server-calculated amounts',
      'Three.js landing page',
    ],
    stack: [
      'React',
      'Redux Toolkit',
      'Node.js',
      'Express',
      'MongoDB',
      'Passport.js',
      'JWT',
      'Razorpay',
      'Three.js',
    ],
    flow: [
      {
        step: '01',
        title: 'Client & Dashboards',
        detail: 'Buyer & Seller routes (React Router v7, Redux Toolkit, Three.js landing)',
      },
      {
        step: '02',
        title: 'Auth & Input Guard',
        detail: 'JWT HttpOnly cookies, bcrypt, Google OAuth 2.0 (Passport.js), Express Validator',
      },
      {
        step: '03',
        title: 'Variants & Media',
        detail: 'Size/color/price/stock variants uploaded via Multer to ImageKit; Nodemailer verification',
      },
      {
        step: '04',
        title: 'Server Cart & Checkout',
        detail: 'MongoDB aggregation ($lookup, $unwind, $group) -> Razorpay server-calculated checkout',
      },
    ],
  },
  {
    id: 'ai-verdict',
    frame: '02A',
    title: 'AIVerdict',
    subtitle: 'Multi-Model AI Judge Platform',
    summary:
      'Multi-LLM evaluation workflow where two models answer independently and a third judge model scores responses on criteria-based reasoning.',
    codeUrl: null,
    demoUrl: 'https://ai-verdict-five.vercel.app/',
    screenshot: null,
    highlights: [
      'Two LLMs (Groq, Cohere) answer each prompt independently; a third judge model scores them with criteria-based reasoning (constraint adherence, accuracy)',
      'Pipeline orchestrated with LangGraph, migrated from linear LangChain chains',
      'JWT authentication, Node.js/TypeScript backend, React frontend',
    ],
    stack: ['React', 'Node.js', 'TypeScript', 'LangGraph', 'Groq', 'Cohere', 'MongoDB'],
    flow: [
      {
        step: '01',
        title: 'Prompt & Auth',
        detail: 'React frontend -> JWT-authenticated Node.js / TypeScript backend',
      },
      {
        step: '02',
        title: 'Parallel LLM Answers',
        detail: 'LangGraph state graph dispatches prompt independently to Groq and Cohere',
      },
      {
        step: '03',
        title: 'Judge Scoring',
        detail: 'Third judge model evaluates constraint adherence & accuracy; stored in MongoDB',
      },
    ],
  },
  {
    id: 'skill-gap-studio',
    frame: '03A',
    title: 'SkillGapStudio',
    subtitle: 'AI Resume Analyzer & Interview Prep',
    summary:
      'In-memory resume PDF analyzer and job-targeted A4 PDF rewriter powered by Gemini structured output and Zod validation.',
    codeUrl: null,
    demoUrl: 'https://skill-gap-studio.vercel.app',
    screenshot: null,
    highlights: [
      'Compares a resume PDF with a job description using Gemini structured output validated by Zod: fit score, severity-ranked skill gaps, interview questions, 7-day prep plan',
      'PDFs parsed in memory (Multer, pdf-parse), nothing written to disk',
      "Rewrites the resume for a job description using only the candidate's existing details; renders A4 PDF with Puppeteer",
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini', 'Zod', 'Puppeteer'],
    flow: [
      {
        step: '01',
        title: 'In-Memory Upload',
        detail: 'Multer memory buffer + pdf-parse extract text with zero disk writes',
      },
      {
        step: '02',
        title: 'Structured Analysis',
        detail: 'Gemini + Zod produce fit score, ranked skill gaps, questions & 7-day prep plan',
      },
      {
        step: '03',
        title: 'Targeted A4 Export',
        detail: 'Rewrites using only existing candidate details -> Puppeteer renders A4 PDF',
      },
    ],
  },
  {
    id: 'perplexity-fullstack',
    frame: '04A',
    title: 'Perplexity-FullStack',
    subtitle: 'AI Chat Agent Platform',
    summary:
      'Tool-calling AI chat agent powered by LangChain and Google Gemini with real-time WebSocket communication and Redis session security.',
    codeUrl: 'https://github.com/kharerudransh/Perplexity-FullStack',
    demoUrl: 'https://perplexity-full-stack-ecru.vercel.app/',
    screenshot: null,
    highlights: [
      'LangChain + Google Gemini agent that selects among 4 tools: email dispatch, live weather, web search, train/flight tracking',
      'JWT with Redis token blacklisting; WebSocket real-time communication; Three.js visuals; MongoDB Atlas',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB Atlas', 'LangChain', 'Gemini', 'Redis'],
    flow: [
      {
        step: '01',
        title: 'Client & Real-Time Layer',
        detail: 'React UI with Three.js visuals connected over WebSocket to Node.js / Express',
      },
      {
        step: '02',
        title: 'Session Security',
        detail: 'JWT authentication guarded with Redis token blacklisting',
      },
      {
        step: '03',
        title: 'Autonomous Tool Selection',
        detail: 'LangChain + Google Gemini select among email, weather, web search & train/flight tools',
      },
      {
        step: '04',
        title: 'Atlas Persistence',
        detail: 'Conversations and session records persisted in MongoDB Atlas',
      },
    ],
  },
];

export const archiveProjects = [
  {
    id: 'moodify',
    frame: '05A',
    title: 'Moodify',
    subtitle: 'Facial Expression-Based Music Recommender',
    codeUrl: 'https://github.com/kharerudransh/Moodify',
    demoUrl: null,
    highlights: [
      "Detects mood from the webcam and recommends songs from the user's own playlist",
      'Google MediaPipe Face Landmarker in the browser, 52 blendshape scores per frame',
      'JWT in HttpOnly cookies, Redis token blacklisting; node-id3 metadata; ImageKit storage; MongoDB aggregation',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'MediaPipe', 'ImageKit'],
  },
];
