import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      'sb-2n68888r09fa.vercel.run',
      'workspace-v0bg8w4f-e07b4c7a5b6e90b6.v0.build',
    ],
  },
});
