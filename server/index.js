import 'dotenv/config'
import app, { ensureDbConnected, getMongoUri } from './app.js'

const PORT = process.env.PORT || 5000

async function startServer() {
  try {
    await ensureDbConnected()
    console.log(`Connected to MongoDB: ${getMongoUri()}`)
    app.listen(PORT, () => {
      console.log(`University Student Portal API listening on http://127.0.0.1:${PORT}`)
    })
  } catch (err) {
    console.error('MongoDB startup failed:', err)
    process.exit(1)
  }
}

startServer()
