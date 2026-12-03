# Master Handoff Prompt — Rudransh Khare Portfolio ("The Darkroom")

Use this document to understand the project vision, truth constraints, architecture, what is already built, how we build and verify each phase, and what remains to be completed.

---

## 1. Vision & Concept
- **Owner & Audience**: Personal portfolio for **Rudransh Khare** (`Software Developer | MERN Stack | Generative AI`). Written for **HR recruiters first, engineers second**.
- **Story Concept ("The Darkroom")**: Rudransh writes full-stack/AI software and heads his college's Photography Society (JSSATE). The site feels like a photographic darkroom where work develops across four chapters:
  1. **Expose** — `Hero` (Ink) & `About` (Paper)
  2. **Develop** — `FeaturedWork` (`Clothingg`, `AIVerdict`, `SkillGapStudio`, `Perplexity-FullStack`) & `Archive` (`Moodify`)
  3. **Fix** — `Proof` (LeetCode + certificates), `Education` (Paper contact-sheet timeline), `Behind the Lens`
  4. **Print** — `Contact`
- **Visual System (`src/styles/_tokens.scss`)**:
  - **Surfaces**: Ink `#12100E`, Surface `#1C1916`, Paper `#F2EDE4`
  - **Text**: Paper `#F2EDE4` & Silver `#ADA498` on dark; Ink `#12100E` & `#5E564E` on Paper
  - **Accents**: Safelight `#F0604D` (buttons with Ink text, corner marks; keep red under ~10% of screen), Amber `#E9B567` (labels on dark), Deep Red `#B5362A` (labels/timeline on Paper)
  - **Typography**: `Bricolage Grotesque` 700 (headings; hero 88px desktop / 44px mobile), `Inter` 400/600 (body 17/16px), `JetBrains Mono` 400 (13px spaced uppercase labels)
  - **Motifs**: Contact-sheet hairline grid, frame codes (`00A`, `01A`…), viewfinder corner brackets, restrained darkroom grain.

---

## 2. Non-Negotiable Truth & Product Rules
1. **Only Verified Facts**: Never invent metrics, testimonials, clients, job experience, dates, quotes, origin stories, or skill percentages. Never add the portfolio's own UI libraries (`Lenis`, `GSAP`, `Motion`, `Sass`) to Rudransh's skills list.
2. **Privacy & Omissions**:
   - **Never** publish Rudransh's phone number.
   - **Hide** college CGPA (`7.26`) and Class XII/X percentages (`79.40%`, `92.80%`) — only show degrees, institutions, and years.
   - **No `[TODO]` markers anywhere in UI** (neither dev nor production).
   - **No empty/broken buttons**: `Button` renders nothing if `href`/`onClick` is missing. Hide the `Resume` button until `public/resume.pdf` is added; omit `Code` buttons for `AIVerdict` and `SkillGapStudio` until repo URLs are given; keep the `Behind the Lens` gallery hidden until photos are supplied.
3. **Layout Decisions**:
   - Featured Work (`Clothingg`, `AIVerdict`, `SkillGapStudio`, `Perplexity-FullStack`) stays **vertical** unless the user explicitly approves switching to a pinned horizontal contact strip on desktop.
   - `Perplexity-FullStack` is promoted to a **main featured project** (4 featured projects total; `Moodify` remains in Archive).
   - The standalone `Technical Stack` (`StackDrum`) section was intentionally **removed** so projects (highlights + Negative-mode stack/flow) serve as proof of the tech stack. Menu chapters are `01 Work`, `02 About`, `03 Education`, `04 Contact`.

---

## 3. Tech Stack & Strict Division of Work
- **Core**: React 19 + Vite + SCSS Modules (`sass`), **no Tailwind**.
- **Smooth Scroll**: `lenis` driven inside `gsap.ticker` with `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker.lagSmoothing(0)`. Never install Locomotive Scroll alongside Lenis.
- **Scroll & Timeline Choreography**: `gsap` v3.13+ (`ScrollTrigger`, `SplitText`) + `@gsap/react` (`useGSAP`).
- **UI State Transitions**: `motion` (`motion/react` v12+). **Never let GSAP and Motion animate the same property on the same element.**
- **WebGL & Shaders**: `three`, `@react-three/fiber` v9 (React 19 compatible), `vite-plugin-glsl` for `.glsl` imports.
- **Code Rules**:
  - Start every file with a 1–3 line comment stating what it does and what to edit there.
  - All copy/links live in `src/content/*.js` — zero hardcoded copy in JSX.
  - All colors/fonts/radii live in `src/styles/_tokens.scss`.
  - All animation timings/easings live in `src/animations/config.js`.
  - Keep `README.md` updated whenever files change.

---

## 4. What Is Already Built
- **Repo & Git**: Initialized in `Project8MyPortfolio`, remote `origin` = `https://github.com/kharerudransh/Portfolio.git` (`Phase 1A` committed at `74e828b`).
- **Design System**: `src/styles/{_tokens.scss, _mixins.scss, _typography.scss, global.scss}`.
- **Content Layer**: `src/content/{profile.js, projects.js, education.js, achievements.js}`.
- **Components**: `Button`, `Frame`, `Menu`, `ProjectSwitch`, `FlowDiagram`.
- **All 8 Sections**:
  - `Hero` (`00A // EXPOSE`), `About` (`01 // EXPOSE` on Paper), `FeaturedWork` (`Clothingg`, `AIVerdict`, `SkillGapStudio`, `Perplexity-FullStack` with `Print / Negative` toggle), `Archive` (`Moodify`), `Proof`, `Education` (Paper contact-sheet timeline with scroll-drawn vertical rule, grades hidden), `Lens` (`scrollTrigger` parallax), `Contact` (no form).
- **Animation Core (`src/animations/`)**: `config.js`, `gsapSetup.js`, `hooks/useReducedMotion.js`, `hooks/useSmoothScroll.js`, `hooks/useReveal.js`.

---

## 5. What Is Left To Build (Remaining Phases)

### Phase 3 (Remaining Items)
- Add `src/animations/motionVariants.js` for shared `Motion` variants.
- Animate `Menu` open/close and staggered numbered links (`01`–`04`) using `Motion` (`AnimatePresence`).
- Animate `ProjectSwitch` active tab indicator (`Motion`) and `FlowDiagram` SVG stroke/step draw-in when switching to `Negative` mode.
- Add desktop-only subtle 3D frame tilt on hover and subtle magnetic pull on `Button` (keeping native cursor visible).
- Ask user before converting `FeaturedWork` from vertical to a pinned horizontal contact strip on desktop.

### Phase 4 — Shaders & Three.js
- Create `src/three/shaders/{grain.vert.glsl, grain.frag.glsl, develop.frag.glsl}`.
- Create lazy-loaded `src/three/HeroScene.jsx`: red-lit darkroom noise/grain plane reacting gently to pointer movement behind real HTML Hero text.
- Create `src/three/DevelopImage.jsx`: GLSL noise-threshold dissolve uniform driven by GSAP for Featured Work `Print` plates.
- Enforce `dpr={[1, 1.5]}`, pause rendering when off-screen or `document.hidden`, static CSS fallback if WebGL fails or `prefers-reduced-motion` is enabled.

### Phase 5 — Final Polish & Launch
- Full responsive audit from `360px` to wide desktop, WCAG AA contrast check, semantic/ARIA/keyboard audit, Lighthouse `90+` performance tuning.
- Add final `<title>`, `<meta name="description">`, Open Graph / Twitter social preview tags, and custom darkroom favicon to `index.html`.
- Deploy to Vercel and verify live build.

---

## 6. How We Work & Verify Every Phase
1. Build one phase at a time and **stop for user approval** before committing and advancing.
2. After each approved phase, commit to `main` (ignoring `node_modules/`, `dist/`, `.env*`) and push to `origin`.
3. In **every phase**, run and report actual observed results for:
   - `npm run build`
   - `360px` viewport horizontal overflow check (`scrollWidth <= innerWidth`)
   - Desktop viewport check (e.g., `1280x800`)
   - Keyboard navigation check (`Menu` open/`Escape`/focus restore, `ProjectSwitch` `ArrowLeft`/`ArrowRight`)
   - `prefers-reduced-motion: reduce` emulation check (no Lenis, no GSAP pinning, immediate visibility)
   - Zero console/runtime errors
4. Maintain truth in reporting: only state file paths, symbol names, and measurements directly observed.
