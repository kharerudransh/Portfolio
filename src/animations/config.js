// Centralized animation timings, easings, staggers, and ScrollTrigger thresholds.
// Edit durations or scroll offsets here; keep every animation between 0.4s and 1.2s.

export const animConfig = {
  ease: 'power3.out',
  duration: {
    introIn: 0.35,
    introBeat: 0.18,
    introFlip: 0.5,
    introHold: 0.25,
    introCurtain: 0.55,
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
    introChars: 0.055,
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
  lenis: {
    duration: 1.1,
  },
};
