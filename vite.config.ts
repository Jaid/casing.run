import babelPlugin from '@rolldown/plugin-babel'
import reactPlugin, {reactCompilerPreset} from '@vitejs/plugin-react'
import {defineConfig} from 'vite'
import mediaMixinsPlugin from 'vite-plugin-media-mixins'
import {VitePWA as pwaPlugin} from 'vite-plugin-pwa'
import titlePlugin from 'vite-plugin-title'

import manifest from './package.json' with {type: 'json'}

export default defineConfig(({mode}) => ({
  build: {
    target: 'esnext',
    modulePreload: {polyfill: false},
    sourcemap: mode !== 'production',
    outDir: mode === 'production' ? 'dist' : `out/build/${mode}`,
  },
  plugins: [
    titlePlugin(manifest.displayName),
    reactPlugin(),
    babelPlugin({presets: [reactCompilerPreset()]}),
    mediaMixinsPlugin(),
    mode === 'production' && pwaPlugin({
      injectRegister: 'script-defer',
      workbox: {
        clientsClaim: true,
        skipWaiting: true,
        inlineWorkboxRuntime: true,
      },
      manifest: {
        name: manifest.displayName,
        short_name: manifest.displayName,
        theme_color: '#000',
        background_color: '#000',
        icons: [{
          src: 'icon.svg',
          sizes: 'any',
          type: 'image/svg+xml',
          purpose: 'any maskable',
        }],
      },
    }),
  ],
}))
