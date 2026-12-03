// Vite configuration: React, GLSL shader imports, modern Sass, and vendor chunk splitting.
// Edit plugins or manualChunks here to tune bundle sizes.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import glsl from 'vite-plugin-glsl';

export default defineConfig({
  plugins: [react(), glsl()],
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
      },
    },
  },
  build: {
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'gsap-vendor': ['gsap', '@gsap/react', 'lenis'],
          'motion-vendor': ['motion'],
          'three-vendor': ['three', '@react-three/fiber'],
        },
      },
    },
  },
});
