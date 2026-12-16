import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The API runs on 5050 (port 5000 is taken by macOS AirPlay on recent Macs).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:5050' },
  },
});
