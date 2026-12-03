// One-time GSAP plugin registration for ScrollTrigger, SplitText, and @gsap/react.
// Import this module once before using GSAP hooks or ScrollTrigger instances.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

let registered = false;

export function ensureGsapPlugins() {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  registered = true;
}

ensureGsapPlugins();

export { gsap, ScrollTrigger, SplitText, useGSAP };
