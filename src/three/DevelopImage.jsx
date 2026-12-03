// GLSL Print-mode dissolve renderer driven by GSAP uProgress using one shared Three.js WebGL context.
// Pauses when off-screen or hidden, caps DPR at 1.5, and falls back to static plate on WebGL failure or reduced motion.
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { gsap } from '../animations/gsapSetup';
import { animConfig } from '../animations/config';
import vertexShader from './shaders/grain.vert.glsl';
import fragmentShader from './shaders/develop.frag.glsl';

let sharedContext = null;

function readTokenColor(varName) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  return new THREE.Color(value || undefined);
}

function getSharedDevelopContext() {
  if (sharedContext) return sharedContext;
  try {
    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    });
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTexture: { value: null },
        uHasTexture: { value: 0 },
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(640, 400) },
        uInk: { value: readTokenColor('--color-ink') },
        uSurface: { value: readTokenColor('--color-surface') },
        uSafelight: { value: readTokenColor('--color-safelight') },
        uAmber: { value: readTokenColor('--color-amber') },
      },
      depthWrite: false,
      depthTest: false,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    sharedContext = { renderer, scene, camera, material };
    return sharedContext;
  } catch {
    return null;
  }
}

export default function DevelopImage({
  src,
  alt,
  frame,
  label,
  reducedMotion,
  className = '',
  fallbackClassName = '',
  frameClassName = '',
  labelClassName = '',
}) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [developed, setDeveloped] = useState(reducedMotion);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );

  useEffect(() => {
    if (reducedMotion) {
      setDeveloped(true);
      return undefined;
    }

    const handleVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);

    let observer;
    if (hostRef.current && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.1 }
      );
      observer.observe(hostRef.current);
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      observer?.disconnect();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || webglFailed) return undefined;
    if (!inView || !tabVisible) return undefined;

    const ctx = getSharedDevelopContext();
    const outCanvas = canvasRef.current;
    const host = hostRef.current;
    if (!ctx || !outCanvas || !host) {
      setWebglFailed(true);
      return undefined;
    }

    let cancelled = false;
    let loadedTexture = null;
    const width = Math.max(host.clientWidth, 320);
    const height = Math.max(host.clientHeight, 200);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    outCanvas.width = Math.round(width * dpr);
    outCanvas.height = Math.round(height * dpr);

    const drawFrame = (progressValue, elapsed) => {
      if (cancelled) return;
      const { renderer, scene, camera, material } = ctx;
      renderer.setSize(width, height, false);
      material.uniforms.uResolution.value.set(width, height);
      material.uniforms.uProgress.value = progressValue;
      material.uniforms.uTime.value = elapsed;
      if (loadedTexture) {
        material.uniforms.uTexture.value = loadedTexture;
        material.uniforms.uHasTexture.value = 1;
      } else {
        material.uniforms.uHasTexture.value = 0;
      }
      renderer.render(scene, camera);

      const ctx2d = outCanvas.getContext('2d');
      if (ctx2d) {
        ctx2d.clearRect(0, 0, outCanvas.width, outCanvas.height);
        ctx2d.drawImage(renderer.domElement, 0, 0, outCanvas.width, outCanvas.height);
      }
    };

    const state = { progress: 0 };
    const startTime = performance.now();

    const runTween = () => {
      const tween = gsap.to(state, {
        progress: 1,
        duration: animConfig.duration.heroDevelop,
        ease: animConfig.ease,
        onUpdate: () => {
          const elapsed = (performance.now() - startTime) * 0.001;
          drawFrame(state.progress, elapsed);
        },
        onComplete: () => {
          if (!cancelled) {
            drawFrame(1, (performance.now() - startTime) * 0.001);
            setDeveloped(true);
          }
        },
      });
      return tween;
    };

    let activeTween = null;
    if (src) {
      const loader = new THREE.TextureLoader();
      loader.load(
        src,
        (tex) => {
          if (cancelled) {
            tex.dispose();
            return;
          }
          loadedTexture = tex;
          activeTween = runTween();
        },
        undefined,
        () => {
          if (!cancelled) activeTween = runTween();
        }
      );
    } else {
      activeTween = runTween();
    }

    return () => {
      cancelled = true;
      activeTween?.kill();
      loadedTexture?.dispose();
    };
  }, [src, reducedMotion, webglFailed, inView, tabVisible]);

  return (
    <div
      ref={hostRef}
      style={{ position: 'relative', width: '100%', height: '100%' }}
    >
      {!reducedMotion && !webglFailed && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        />
      )}

      {src ? (
        <img
          src={src}
          alt={alt}
          className={className}
          loading="lazy"
          style={{
            position: 'relative',
            zIndex: 1,
            opacity: developed || reducedMotion || webglFailed ? 1 : 0,
            transition: 'opacity 0.25s ease',
          }}
        />
      ) : (
        <div
          className={fallbackClassName}
          style={{ position: 'relative', zIndex: 1 }}
        >
          <span className={frameClassName}>{frame}</span>
          <span className={labelClassName}>{label}</span>
        </div>
      )}
    </div>
  );
}
