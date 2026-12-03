// Vite configuration: React, GLSL shader imports, and global SCSS token injection.
// Edit plugins or build options here; keep asset and CSS rules aligned with src/styles.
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
});
