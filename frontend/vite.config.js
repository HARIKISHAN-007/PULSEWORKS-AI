import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const backendUrl = env.VITE_DEV_BACKEND_URL || "import.meta.env.vite_api_url";

  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: 'serve',
    },
    plugins: [react(),tailwindcss(),],
    build: {
      chunkSizeWarningLimit: 600,
    },
    server: {
      proxy: {
        "/api": { target: backendUrl, changeOrigin: true },
        "/socket.io": { target: backendUrl, changeOrigin: true, ws: true },
      },
    },
  };
})
