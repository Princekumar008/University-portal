import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import {
  INITIAL_BEHAVIOR_EVENTS,
  INITIAL_STUDENT_PROFILE,
} from '../src/data/universityData.js'
import {
  Assignment,
  BehaviorEvent,
  Course,
  DocumentRecord,
  ExamSchedule,
  FeeLedger,
  ServiceRequest,
  Student,
} from './models/PortalModels.js'
import { seedDatabaseIfEmpty } from './seed.js'

const app = express()
app.use(cors())
app.use(express.json())

let connectionPromise = null
let seededOnce = false

export function getMongoUri() {
  if (process.env.MONGO_URI) return process.env.MONGO_URI
  // On Vercel, do not attempt localhost connection if MONGO_URI isn't set
  if (process.env.VERCEL) return null
  return 'mongodb://127.0.0.1:27017/university_student_portal'
}

export async function ensureDbConnected() {
  const mongoUri = getMongoUri()
  if (!mongoUri) {
    throw new Error('MONGO_URI is not configured')
  }

  if (mongoose.connection.readyState === 1) {
    if (!seededOnce) {
      await seedDatabaseIfEmpty()
      seededOnce = true
    }
    return
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(mongoUri, { serverSelectionTimeoutMS: 5000 })
      .then(async () => {
        if (!seededOnce) {
          await seedDatabaseIfEmpty()
          seededOnce = true
        }
      })
      .catch((err) => {
        connectionPromise = null
        throw err
      })
  }

  await connectionPromise
}

// Health check
app.get('/api/health', async (_req, res) => {
  const mongoUri = getMongoUri()
  if (!mongoUri) {
    return res.status(503).json({
      ok: false,
      dbState: 'unconfigured',
      message: 'Set MONGO_URI in Vercel Environment Variables to connect MongoDB Atlas.',
    })
  }

  try {
    await ensureDbConnected()
    res.json({
      ok: mongoose.connection.readyState === 1,
      dbState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
      dbName: mongoose.connection.name || 'university_student_portal',
    })
  } catch (err) {
    res.status(503).json({ ok: false, dbState: 'error', error: err.message })
  }
})

// Ensure DB connection before data routes
app.use('/api', async (req, res, next) => {
  if (req.path === '/health') return next()
  try {
    await ensureDbConnected()
    next()
  } catch (err) {
    res.status(503).json({ error: 'Database unavailable', details: err.message })
  }
})

// Load entire portal state from MongoDB
app.get('/api/portal', async (_req, res) => {
  try {
    const [
      profile,
      courses,
      examSchedule,
      feeLedger,
      serviceRequests,
      documents,
      assignments,
      behaviorEvents,
    ] = await Promise.all([
      Student.findOne({ rollNo: INITIAL_STUDENT_PROFILE.rollNo }).lean(),
      Course.find().sort({ semester: -1, code: 1 }).lean(),
      ExamSchedule.find().sort({ date: 1 }).lean(),
      FeeLedger.find().sort({ id: 1 }).lean(),
      ServiceRequest.find().sort({ createdAt: -1 }).lean(),
      DocumentRecord.find().sort({ id: 1 }).lean(),
      Assignment.find().sort({ dueDate: 1 }).lean(),
      BehaviorEvent.find().sort({ timestamp: -1 }).limit(80).lean(),
    ])

    res.json({
      profile,
      courses,
      examSchedule,
      feeLedger,
      serviceRequests,
      documents,
      assignments,
      behaviorEvents,
    })
  } catch (err) {
    console.error('GET /api/portal error:', err)
    res.status(500).json({ error: 'Failed to load portal data from MongoDB' })
  }
})

// Update editable student profile fields
app.put('/api/profile', async (req, res) => {
  try {
    const updated = await Student.findOneAndUpdate(
      { rollNo: INITIAL_STUDENT_PROFILE.rollNo },
      { $set: req.body },
      { new: true }
    ).lean()
    res.json(updated)
  } catch (err) {
    console.error('PUT /api/profile error:', err)
    res.status(500).json({ error: 'Failed to update profile' })
  }
})

// Log new AI behavior event
app.post('/api/events', async (req, res) => {
  try {
    const created = await BehaviorEvent.create(req.body)
    res.status(201).json(created)
  } catch (err) {
    console.error('POST /api/events error:', err)
    res.status(500).json({ error: 'Failed to save behavior event' })
  }
})

// Reset AI behavior telemetry back to baseline seed
app.post('/api/events/reset', async (_req, res) => {
  try {
    await BehaviorEvent.deleteMany({})
    const inserted = await BehaviorEvent.insertMany(INITIAL_BEHAVIOR_EVENTS)
    res.json(inserted)
  } catch (err) {
    console.error('POST /api/events/reset error:', err)
    res.status(500).json({ error: 'Failed to reset behavior events' })
  }
})

// Register pending exams
app.post('/api/exams/register', async (req, res) => {
  try {
    const { examIds } = req.body
    if (!Array.isArray(examIds) || !examIds.length) {
      return res.status(400).json({ error: 'examIds array is required' })
    }
    await ExamSchedule.updateMany(
      { id: { $in: examIds } },
      { $set: { status: 'Registered' } }
    )
    const updated = await ExamSchedule.find().sort({ date: 1 }).lean()
    res.json(updated)
  } catch (err) {
    console.error('POST /api/exams/register error:', err)
    res.status(500).json({ error: 'Failed to register exams' })
  }
})

// Pay a fee item
app.post('/api/fees/:feeId/pay', async (req, res) => {
  try {
    const { feeId } = req.params
    const { receiptNo, paidOn } = req.body
    const updated = await FeeLedger.findOneAndUpdate(
      { id: feeId },
      { $set: { status: 'Paid', receiptNo, paidOn } },
      { new: true }
    ).lean()
    res.json(updated)
  } catch (err) {
    console.error('POST /api/fees/:feeId/pay error:', err)
    res.status(500).json({ error: 'Failed to pay fee' })
  }
})

// Create a campus service request
app.post('/api/services', async (req, res) => {
  try {
    const created = await ServiceRequest.create(req.body)
    res.status(201).json(created)
  } catch (err) {
    console.error('POST /api/services error:', err)
    res.status(500).json({ error: 'Failed to create service request' })
  }
})

// Upload a student document
app.post('/api/documents', async (req, res) => {
  try {
    const created = await DocumentRecord.create(req.body)
    res.status(201).json(created)
  } catch (err) {
    console.error('POST /api/documents error:', err)
    res.status(500).json({ error: 'Failed to upload document' })
  }
})

// Mark an assignment submitted
app.patch('/api/assignments/:id/submit', async (req, res) => {
  try {
    const updated = await Assignment.findOneAndUpdate(
      { id: req.params.id },
      { $set: { status: 'Submitted' } },
      { new: true }
    ).lean()
    res.json(updated)
  } catch (err) {
    console.error('PATCH /api/assignments/:id/submit error:', err)
    res.status(500).json({ error: 'Failed to submit assignment' })
  }
})

export default app
