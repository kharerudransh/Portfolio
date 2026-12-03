# Rudransh Khare — "The Darkroom" Portfolio

Personal software engineering portfolio built around a darkroom story arc (**Expose → Develop → Fix → Print**) for recruiters first and engineers second.

## Folder Map

```text
Project8MyPortfolio/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json                        # Vercel build & immutable asset cache config
├── MASTER_PROMPT.md                   # Complete AI handoff & vision specification
├── README.md
├── public/
│   ├── favicon.svg                    # Darkroom viewfinder SVG favicon
│   └── og-preview.png                 # 1200x630 social preview card
└── src/
    ├── main.jsx
    ├── App.jsx                        # Top-level section order and scroll/reveal hooks
    ├── content/                       # Single source of truth for all copy, links, and facts
    │   ├── profile.js                 # Identity, UI labels, About, Contact, Nav
    │   ├── projects.js                # 4 Featured (Print + Negative) & 1 Archive project
    │   └── education.js               # Academic contact-sheet timeline (grades omitted)
    ├── components/                    # Reusable UI building blocks
    │   ├── Button/                    # Action link/button (auto-hides if href/onClick missing)
    │   ├── FlowDiagram/               # Negative-mode architecture flow + stack tags
    │   ├── Frame/                     # Contact-sheet frame with viewfinder corners
    │   ├── IntroCurtain/              # Entry "Hi" -> "नमस्ते" -> "Welcome" flip curtain before Hero
    │   ├── LivePreviewFrame/          # Lazy scaled 1280x800 live iframe inside 16:10 plate
    │   ├── Menu/                      # Full-screen numbered navigation overlay
    │   └── ProjectSwitch/             # Keyboard-accessible Print / Negative switch
    ├── sections/                      # Page sections in display order
    │   ├── Hero/                      # Expose: identity, headline, CTAs
    │   ├── About/                     # Expose (Paper): bio paragraphs
    │   ├── FeaturedWork/              # Develop: Clothingg, AIVerdict, SkillGapStudio, Perplexity-FullStack
    │   ├── Archive/                   # Develop Archive: Moodify
    │   ├── Education/                 # Fix (Paper): contact-sheet timeline
    │   └── Contact/                   # Print: Email, GitHub, LinkedIn, LeetCode
    ├── animations/                    # Lenis + GSAP + Motion orchestration
    │   ├── config.js                  # Centralized durations, easings, staggers, triggers
    │   ├── gsapSetup.js               # One-time GSAP plugin registration
    │   ├── motionVariants.js          # Shared Motion variants for Menu, Switch, FlowDiagram
    │   └── hooks/
    │       ├── useReducedMotion.js    # Reactive prefers-reduced-motion check
    │       ├── useSmoothScroll.js     # Lenis synced with gsap.ticker & ScrollTrigger
    │       └── useReveal.js           # Hero develop, SplitText, clip-path, timeline
    ├── three/                         # Lazy-loaded Three.js & GLSL shader layer
    │   ├── HeroScene.jsx              # R3F red-lit pointer-reactive film grain
    │   ├── DevelopImage.jsx           # GSAP-driven GLSL dissolve plate renderer
    │   └── shaders/
    │       ├── grain.vert.glsl
    │       ├── grain.frag.glsl
    │       └── develop.frag.glsl
    └── styles/                        # SCSS tokens, mixins, typography, and global styles
        ├── _tokens.scss
        ├── _mixins.scss
        ├── _typography.scss
        └── global.scss
```

## Run & Deploy

### Local Development
```bash
npm install
npm run dev
```

### Production Build & Local Preview
```bash
npm run build
npm run preview
```

### Deploy on Vercel
1. Connect `https://github.com/kharerudransh/Portfolio` to Vercel (Framework Preset: **Vite**).
2. Build Command: `npm run build` | Output Directory: `dist`.
3. Every push to `main` deploys automatically.

## To Change X, Edit Y

| To change... | Edit... |
| --- | --- |
| Identity, bio, UI copy, email, or social links | `src/content/profile.js` |
| Add, remove, or update Featured / Archive projects & Negative flow steps | `src/content/projects.js` |
| Update education timeline entries | `src/content/education.js` |
| Change colors, fonts, spacing, or breakpoints | `src/styles/_tokens.scss` |
| Tune or disable animation durations, easings, or scroll triggers | `src/animations/config.js` & `src/animations/hooks/` |
| Add and show the Resume PDF button | Add `public/resume.pdf` and set `resumeUrl: '/resume.pdf'` in `src/content/profile.js` |
| Change section order | `src/App.jsx` |

## Pending Assets & Links (Omitted from UI Until Supplied)
- `public/resume.pdf` (`Resume` CTA stays hidden until file is added and `resumeUrl` is set in `src/content/profile.js`)
- Exact GitHub repository URLs for **AIVerdict** and **SkillGapStudio** in `src/content/projects.js`
- Real screenshots for the 4 featured projects (`Clothingg`, `AIVerdict`, `SkillGapStudio`, `Perplexity-FullStack`)
- Photography Society images in `src/content/profile.js` (`leadership.galleryPhotos`)
