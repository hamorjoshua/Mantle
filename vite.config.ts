import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'The Masquerade',
      shortName: 'Mantle',
      description: 'You see the rival’s masks. Only the rival sees yours.',
      bar: '#714563',
      paper: '#faf9f5',
    }),
  ],
})
