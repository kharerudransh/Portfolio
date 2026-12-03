// Darkroom Print-mode dissolve shader: develops plate from Ink/Safelight bath via GSAP uProgress.
// Edit chemical threshold softness or edge glow here; uProgress runs 0.0 -> 1.0.
precision highp float;

varying vec2 vUv;

uniform sampler2D uTexture;
uniform float uHasTexture;
uniform float uProgress;
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uInk;
uniform vec3 uSurface;
uniform vec3 uSafelight;
uniform vec3 uAmber;

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  float n = valueNoise(vUv * 7.5) * 0.65 + valueNoise(vUv * 18.0) * 0.35;
  float threshold = mix(-0.18, 1.18, clamp(uProgress, 0.0, 1.0));
  float mask = smoothstep(n - 0.12, n + 0.12, threshold);
  float edge = smoothstep(n - 0.16, n, threshold) * (1.0 - smoothstep(n, n + 0.12, threshold));

  // Target plate color: real screenshot texture if supplied, else darkroom contact-sheet plate
  vec3 plate = uSurface;
  if (uHasTexture > 0.5) {
    plate = texture2D(uTexture, vUv).rgb;
  } else {
    float gridX = smoothstep(0.985, 1.0, cos(vUv.x * 37.699));
    float gridY = smoothstep(0.985, 1.0, cos(vUv.y * 25.132));
    float hairlines = max(gridX, gridY) * 0.12;
    float radial = smoothstep(0.85, 0.05, length(vUv - vec2(0.75, 0.25)));
    plate = mix(uInk, uSurface, 0.72) + uAmber * (radial * 0.07) + vec3(hairlines * 0.18);
  }

  float grain = (hash21(vUv * uResolution + fract(uTime * 11.0)) - 0.5) * 0.03;
  vec3 developed = mix(uInk, plate, mask);
  developed = mix(developed, uSafelight, edge * 0.55);
  developed += grain;

  gl_FragColor = vec4(clamp(developed, 0.0, 1.0), 1.0);
}
