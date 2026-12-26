import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'The Parasite',
      shortName: 'Mantle',
      description: 'A wandering spirit that borrows powers from masks.',
      bar: '#714563',
      paper: '#faf9f5',
    }),
  ],
})
