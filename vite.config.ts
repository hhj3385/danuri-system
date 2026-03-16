import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// Inline plugin: resolve "figma:asset/*" virtual modules to an empty string
// so the project can run locally without the Figma Make runtime.
function figmaAssetFallback() {
  const prefix = 'figma:asset/'
  return {
    name: 'figma-asset-fallback',
    enforce: 'pre' as const,
    resolveId(id: string) {
      if (id.startsWith(prefix)) return '\0' + id
    },
    load(id: string) {
      if (id.startsWith('\0' + prefix)) return 'export default ""'
    },
  }
}

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    figmaAssetFallback(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],

  // API 프록시: /api/* → Express 서버 (port 3001)
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})
