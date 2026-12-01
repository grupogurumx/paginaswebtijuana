import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Cambia cada <!-- @secao nombre --> del index.html por src/sections/<nombre>.html
function secoes() {
  const dir = resolve(__dirname, 'src/sections')
  return {
    name: 'secoes',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace(/<!--\s*@secao\s+([\w-]+)\s*-->/g, (_, nome) =>
          readFileSync(resolve(dir, `${nome}.html`), 'utf8'))
      },
    },
    handleHotUpdate({ file, server }) {
      if (file.startsWith(dir)) server.ws.send({ type: 'full-reload' })
    },
  }
}

export default defineConfig({
  plugins: [secoes()],
  server: { port: 5300 },
  build: { assetsInlineLimit: 0 },
})
