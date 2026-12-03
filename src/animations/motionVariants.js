// Shared Motion variants and transitions for Menu, ProjectSwitch, and FlowDiagram.
// Edit UI transition curves or staggers here; timings come from animations/config.js.
import { animConfig } from './config';

const ease = animConfig.motion.ease;

export const menuOverlayVariants = {
  hidden: {
    opacity: 0,
    clipPath: 'inset(0 0 100% 0)',
  },
  visible: {
    opacity: 1,
    clipPath: 'inset(0 0 0% 0)',
    transition: {
      duration: animConfig.duration.menuPanel,
      ease,
    },
  },
  exit: {
    opacity: 0,
    clipPath: 'inset(0 0 100% 0)',
    transition: {
      duration: 0.35,
      ease,
    },
  },
};

export const menuListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.14,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

export const menuItemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: animConfig.duration.menuPanel,
      ease,
    },
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: {
      duration: 0.25,
      ease,
    },
  },
};

export const switchPanelVariants = {
  initial: {
    opacity: 0,
    y: 8,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: animConfig.duration.switchView,
      ease,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.24,
      ease,
    },
  },
};

export const flowListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

export const flowNodeVariants = {
  hidden: {
    opacity: 0,
    x: -12,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: animConfig.duration.switchView,
      ease,
    },
  },
};

export const flowLineVariants = {
  hidden: {
    pathLength: 0,
    opacity: 0,
  },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      duration: animConfig.duration.flowDraw,
      ease,
    },
  },
};

export const switchPillTransition = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
};
