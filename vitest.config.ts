import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@core': path.resolve(__dirname, 'src/core'),
      '@uis': path.resolve(__dirname, 'src/uis'),
      '@app': path.resolve(__dirname, 'src/app'),
    },
  },
});
