import { resolve } from 'node:path';
import { withPageConfig } from '@extension/vite-config';
import tailwindcss from '@tailwindcss/vite';

const rootDir = resolve(import.meta.dirname);
const srcDir = resolve(rootDir, 'src');

export default withPageConfig({
  resolve: {
    alias: {
      '@': srcDir,
    },
  },
  plugins: [
    tailwindcss(),
  ],
  publicDir: resolve(rootDir, 'public'),
  build: {
    outDir: resolve(rootDir, '..', '..', 'dist', 'popup'),
  },
});
