import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss()
  ],
  server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8000', // <-- missing ":" in your code
      rewrite: (path) => path.replace(/^\/api/, ''), // <-- "raplace" should be "replace", regex fixed
      changeOrigin: true,
    },
  },
},

});
