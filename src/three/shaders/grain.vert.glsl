// Fullscreen quad vertex shader for darkroom grain and image dissolve passes.
// Edit vertex UV mapping here; fragment passes consume vUv.
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
