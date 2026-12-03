// Lazy-loaded R3F WebGL scene for Hero: red-lit darkroom grain reacting gently to pointer.
// Pauses when off-screen or tab hidden, caps DPR at 1.5, and falls back if WebGL or reduced motion disables it.
import { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import vertexShader from './shaders/grain.vert.glsl';
import fragmentShader from './shaders/grain.frag.glsl';

function readTokenColor(varName) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  return new THREE.Color(value || undefined);
}

function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}

function GrainPlane({ pointerTargetRef }) {
  const materialRef = useRef(null);
  const { viewport, size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.78, 0.72) },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uInk: { value: readTokenColor('--color-ink') },
      uSafelight: { value: readTokenColor('--color-safelight') },
      uAmber: { value: readTokenColor('--color-amber') },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uResolution.value.set(size.width, size.height);
    }
  }, [size.width, size.height]);

  useFrame((_, delta) => {
    if (!materialRef.current) return;
    const u = materialRef.current.uniforms;
    u.uTime.value += Math.min(delta, 0.05);
    u.uPointer.value.lerp(pointerTargetRef.current, 0.08);
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

export default function HeroScene({ containerRef, reducedMotion, fallback = null }) {
  const [supported] = useState(() => canUseWebGL());
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );
  const pointerTargetRef = useRef(new THREE.Vector2(0.78, 0.72));

  useEffect(() => {
    if (!supported || reducedMotion) return undefined;

    const handleVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);

    const handlePointerMove = (event) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = event.clientX / w;
      const ny = 1 - event.clientY / h;
      pointerTargetRef.current.set(nx, ny);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let observer;
    if (containerRef?.current && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.05 }
      );
      observer.observe(containerRef.current);
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pointermove', handlePointerMove);
      observer?.disconnect();
    };
  }, [containerRef, supported, reducedMotion]);

  if (!supported || reducedMotion) {
    return fallback;
  }

  const isActive = inView && tabVisible;

  return (
    <CanvasErrorBoundary fallback={fallback}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
        }}
        aria-hidden="true"
      >
        <Canvas
          dpr={[1, 1.5]}
          frameloop={isActive ? 'always' : 'never'}
          orthographic
          camera={{ position: [0, 0, 1], zoom: 1 }}
          gl={{ antialias: false, powerPreference: 'high-performance', alpha: false }}
        >
          <GrainPlane pointerTargetRef={pointerTargetRef} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
