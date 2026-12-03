// Centralized animation timings, easings, staggers, and ScrollTrigger thresholds.
// Edit durations or scroll offsets here; keep every animation between 0.4s and 1.2s.

export const animConfig = {
  ease: 'power3.out',
  duration: {
    heroDevelop: 0.95,
    titleReveal: 0.7,
    aboutLine: 0.65,
    cardWipe: 0.75,
    fadeReveal: 0.55,
    menuPanel: 0.45,
    switchView: 0.4,
    flowDraw: 0.45,
  },
  motion: {
    ease: [0.22, 1, 0.36, 1],
    magneticMaxPx: 6,
    tiltMaxDeg: 3.5,
  },
  stagger: {
    heroChars: 0.018,
    titleLines: 0.08,
    aboutLines: 0.07,
    fadeItems: 0.08,
  },
  trigger: {
    revealStart: 'top 86%',
    timelineStart: 'top 78%',
    timelineEnd: 'bottom 68%',
  },
  parallax: {
    lensStartY: 16,
    lensEndY: -24,
  },
  lenis: {
    duration: 1.1,
  },
};
