import { defineConfig } from 'vitest/config';
import { loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

// https://vite.dev/config/
export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');

  // Generic CI=true (set by convention on most CI runners, including real
  // deploy pipelines) must never bypass this check — only PR-verification
  // builds that explicitly opt in via SKIP_API_URL_CHECK should skip it.
  if (command === 'build' && !env.VITE_API_URL && process.env.SKIP_API_URL_CHECK !== 'true') {
    throw new Error(
      'VITE_API_URL is not set. Define it in .env (see .env.example) before building for production.',
    );
  }

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    test: {
      environment: 'node',
      globals: true,
    },
  };
});
