import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  root: '.',
  base: '/',
  server: {
    port: 8080,
    proxy: {
      '/api': { target: 'http://localhost:8000', changeOrigin: true },
      '/resume': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        bypass: (req) => (req.headers.accept?.includes('text/html') ? '/index.html' : null)
      },
      '/auth': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        bypass: (req) => (req.headers.accept?.includes('text/html') ? '/index.html' : null)
      },
      '/interview': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        bypass: (req) => (req.headers.accept?.includes('text/html') ? '/index.html' : null)
      },
      '/onboarding': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        bypass: (req) => (req.headers.accept?.includes('text/html') ? '/index.html' : null)
      },
      '/performance': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        bypass: (req) => (req.headers.accept?.includes('text/html') ? '/index.html' : null)
      },
      '/compensation': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        bypass: (req) => (req.headers.accept?.includes('text/html') ? '/index.html' : null)
      },
      '/learning': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        bypass: (req) => (req.headers.accept?.includes('text/html') ? '/index.html' : null)
      },
      '/attendance': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        bypass: (req) => (req.headers.accept?.includes('text/html') ? '/index.html' : null)
      },
      '/diversity': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        bypass: (req) => (req.headers.accept?.includes('text/html') ? '/index.html' : null)
      },
      '/turnover': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        bypass: (req) => (req.headers.accept?.includes('text/html') ? '/index.html' : null)
      },
      '/ai': { target: 'http://localhost:8000', changeOrigin: true },
      '/admin': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        bypass: (req) => (req.headers.accept?.includes('text/html') ? '/index.html' : null)
      },
      '/ollama': { target: 'http://localhost:8000', changeOrigin: true },
    },
    watch: {
      ignored: ['app/*', '.venv/*', '__pycache__/*', '*.pyc']
    }
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "./shared"),
    }
  },
  build: {
    outDir: "dist",
    emptyOutDir: true
  },
  optimizeDeps: {
    exclude: ['app/*', '.venv/*', '*.py'],
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      '@radix-ui/react-toast',
      '@radix-ui/react-slot',
      '@radix-ui/react-label',
      '@radix-ui/react-progress',
      '@radix-ui/react-scroll-area',
      '@radix-ui/react-select',
      '@radix-ui/react-separator',
      '@radix-ui/react-tabs',
      'clsx',
      'lucide-react',
      'class-variance-authority',
      'tailwind-merge'
    ]
  }
});
