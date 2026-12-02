import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const rootDir = path.dirname(fileURLToPath(import.meta.url))
const friendsFilePath = path.join(rootDir, 'src', 'datas', 'friends.js')

function formatFriendsModule(friendsArray) {
  const items = friendsArray
    .map((friend) => {
      const fields = Object.entries(friend)
        .map(([key, value]) => {
          const formattedKey = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key)
            ? key
            : JSON.stringify(key)
          return `    ${formattedKey}: ${JSON.stringify(value)},`
        })
        .join('\n')
      return `  {\n${fields}\n  },`
    })
    .join('\n')

  return `const friends = [\n${items}\n];\n\nexport default friends;\n`
}

function friendsFileSyncPlugin() {
  let writeQueue = Promise.resolve()

  const attachMiddleware = (middlewares) => {
    middlewares.use(async (req, res, next) => {
      if (req.url !== '/api/friends' || req.method !== 'POST') {
        next()
        return
      }

      try {
        req.setEncoding('utf8')
        let body = ''
        for await (const chunk of req) {
          body += chunk
        }

        const updatedFriends = JSON.parse(body)
        if (!Array.isArray(updatedFriends)) {
          res.statusCode = 400
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: 'Expected an array' }))
          return
        }

        const fileContent = formatFriendsModule(updatedFriends)
        const writeTask = writeQueue.then(() =>
          fs.writeFile(friendsFilePath, fileContent, 'utf8')
        )
        writeQueue = writeTask.catch(() => {})
        await writeTask

        res.statusCode = 200
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ ok: true }))
      } catch (error) {
        res.statusCode = error instanceof SyntaxError ? 400 : 500
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ ok: false }))
      }
    })
  }

  return {
    name: 'friends-file-sync',
    configureServer(server) {
      attachMiddleware(server.middlewares)
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), friendsFileSyncPlugin()],
})
