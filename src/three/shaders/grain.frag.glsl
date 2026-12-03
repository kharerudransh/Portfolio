// Darkroom Hero fragment shader: Ink backdrop, restrained safelight pointer glow, and subtle film grain.
// Edit noise scale, grain intensity, or safelight falloff here; colors come from _tokens.scss uniforms.
precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform vec2 uPointer;
uniform vec2 uResolution;
uniform vec3 uInk;
uniform vec3 uSafelight;
uniform vec3 uAmber;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 3; i++) {
    value += amp * valueNoise(p);
    p *= 2.02;
    amp *= 0.5;
  }
  return value;
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 uv = vUv;
  vec2 centered = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 pointerCentered = (uPointer - 0.5) * vec2(aspect, 1.0);

  // Slow organic chemical drift
  float drift = fbm(centered * 2.4 + vec2(uTime * 0.05, -uTime * 0.035));

  // Restrained safelight glow tracking pointer gently (kept under ~10% visual dominance)
  float dist = length(centered - pointerCentered);
  float safelightGlow = smoothstep(0.75, 0.02, dist + (drift - 0.5) * 0.18);
  float amberRim = smoothstep(0.58, 0.12, dist) * 0.18 * drift;

  // Fine photographic film grain
  float grain = hash21(floor(uv * uResolution * 0.75) + fract(uTime * 17.3)) - 0.5;

  vec3 color = uInk;
  color = mix(color, uSafelight, safelightGlow * 0.16);
  color = mix(color, uAmber, amberRim * 0.35);
  color += grain * 0.038;

  // Subtle darkroom vignette
  float vig = smoothstep(1.25, 0.25, length(centered));
  color *= mix(0.78, 1.0, vig);

  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
