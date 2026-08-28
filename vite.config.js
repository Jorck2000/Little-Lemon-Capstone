import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// El proyecto usa Vite (rapido y moderno) pero conserva el script `npm start`
// para que la experiencia sea identica a la de Create React App usada en el curso.
export default defineConfig({
  plugins: [react()],
  server: { port: 3000, open: true },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    css: false,
  },
});
