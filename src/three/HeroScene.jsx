// Lazy-loaded R3F WebGL scene for Hero: red-lit darkroom grain shader plus 3D optical aperture rings.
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
      uPointer: { value: new THREE.Vector2(0.76, 0.56) },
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
    <mesh scale={[viewport.width, viewport.height, 1]} position={[0, 0, -0.5]}>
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

function OpticalApertureRig({ pointerTargetRef }) {
  const groupRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const { viewport } = useThree();

  const colors = useMemo(
    () => ({
      safelight: readTokenColor('--color-safelight'),
      amber: readTokenColor('--color-amber'),
      silver: readTokenColor('--color-silver'),
    }),
    []
  );

  const isDesktop = viewport.width > viewport.height * 1.1;
  const posX = isDesktop ? viewport.width * 0.25 : 0;
  const posY = isDesktop ? 0.02 : -viewport.height * 0.22;
  const scaleFactor = Math.min(viewport.width, viewport.height) * (isDesktop ? 0.34 : 0.26);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      const targetRotY = (pointerTargetRef.current.x - 0.5) * 0.45;
      const targetRotX = -(pointerTargetRef.current.y - 0.5) * 0.35;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        0.06
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        0.06
      );
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.12;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= dt * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[posX, posY, 0]} scale={[scaleFactor, scaleFactor, scaleFactor]}>
      <mesh ref={outerRingRef}>
        <torusGeometry args={[1.0, 0.012, 12, 72]} />
        <meshBasicMaterial color={colors.amber} transparent opacity={0.28} />
      </mesh>
      <mesh ref={innerRingRef} rotation={[0.35, 0.2, 0]}>
        <torusGeometry args={[0.72, 0.016, 12, 6]} />
        <meshBasicMaterial color={colors.safelight} transparent opacity={0.34} />
      </mesh>
      <mesh rotation={[-0.25, -0.3, 0.5]}>
        <torusGeometry args={[0.48, 0.009, 10, 48]} />
        <meshBasicMaterial color={colors.silver} transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

export default function HeroScene({ containerRef, reducedMotion, fallback = null }) {
  const [supported] = useState(() => canUseWebGL());
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );
  const pointerTargetRef = useRef(new THREE.Vector2(0.76, 0.56));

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
          camera={{ position: [0, 0, 5], zoom: 120 }}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
        >
          <GrainPlane pointerTargetRef={pointerTargetRef} />
          <OpticalApertureRig pointerTargetRef={pointerTargetRef} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
