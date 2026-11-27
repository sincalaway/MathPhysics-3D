import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const productionBase = process.env.VITE_BASE_PATH ?? '/MathPhysics-3D/';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'production' ? productionBase : '/',
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    css: true,
    coverage: {
      reporter: ['text', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/main.tsx', 'src/animations/**'],
    },
  },
}));
