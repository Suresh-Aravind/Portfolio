import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

function sitesStaticOutput() {
  return {
    name: 'sites-static-output',
    apply: 'build',
    async buildStart() {
      await rm(resolve('dist'), { recursive: true, force: true })
    },
    async closeBundle() {
      const outputDirectory = resolve('dist')
      const serverDirectory = resolve(outputDirectory, 'server')
      const metadataDirectory = resolve(outputDirectory, '.openai')

      await mkdir(serverDirectory, { recursive: true })
      await mkdir(metadataDirectory, { recursive: true })
      await copyFile(resolve('.openai', 'hosting.json'), resolve(metadataDirectory, 'hosting.json'))
      await writeFile(
        resolve(serverDirectory, 'index.js'),
        `const worker = {
  async fetch(request, env) {
    let response = await env.ASSETS.fetch(request)

    if (response.status === 404 && request.method === 'GET') {
      const acceptsHtml = (request.headers.get('accept') || '').includes('text/html')
      if (acceptsHtml) {
        response = await env.ASSETS.fetch(new Request(new URL('/index.html', request.url), request))
      }
    }

    return response
  },
}

export default worker
`,
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), sitesStaticOutput()],
  server: {
    watch: {
      ignored: ['**/public/certificates/**/*.pdf'],
    },
  },
  build: {
    outDir: 'dist/client',
    target: 'es2019',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei', '@react-spring/three'],
          motion: ['framer-motion', '@react-spring/web'],
        },
      },
    },
  },
})
