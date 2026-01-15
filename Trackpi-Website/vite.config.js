
import { defineConfig } from 'vite' 
import react from '@vitejs/plugin-react'
import viteCompression from 'vite-plugin-compression' // For gzip compression
import { visualizer } from 'rollup-plugin-visualizer' // Bundle analyzer

export default defineConfig({
  plugins: [
    react(),
    viteCompression({ algorithm: 'gzip' }),
    viteCompression({ algorithm: 'brotliCompress' }),
    visualizer({ open: true })
  ],
  build: {
    target: 'esnext',
    minify: 'esbuild',
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
    modulePreload: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor'; 
          }
        }
      }
    }
  },
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    hmr: true,
    historyApiFallback: true
  },
  esbuild: {
    drop: ['console', 'debugger']
  }
});