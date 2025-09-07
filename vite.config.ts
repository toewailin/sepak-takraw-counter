import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    host: '0.0.0.0', // This allows Vite to listen on all available network interfaces
    port: 3000, // You can specify the port, default is 3000
    open: true, // Optional: Automatically open the browser
  },
})
