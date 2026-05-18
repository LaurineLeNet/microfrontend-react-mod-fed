import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackRouter } from '@tanstack/router-plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {federation} from "@module-federation/vite";


const config = defineConfig({
  resolve: { tsconfigPaths: true },
  server: { port: 3002, strictPort: true },
  preview: { port: 3002, strictPort: true },
  plugins: [
    devtools(),
    tailwindcss(),
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    viteReact(),
    federation({
      name: 'athelete',
      filename: 'remoteEntry.js',
      exposes: {
        './AtheleteApp': './src/routes/index.tsx',
      },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
        'react/jsx-runtime': { singleton: true },
        'react/jsx-dev-runtime': { singleton: true },
      },
    }),
  ],
  optimizeDeps: {
    exclude: ['react', 'react-dom'],
  },
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
})

export default config
