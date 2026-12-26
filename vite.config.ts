import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Automatically respects GitHub Pages base path when built via GitHub Actions.
// Defaults to '/' for local dev, Vercel, and user sites (username.github.io).
const rawBase = process.env.VITE_BASE_PATH || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export default defineConfig({
  base,
  plugins: [react()],
});
