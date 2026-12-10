import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  ASSIGNMENTS_DATA,
  COURSES_DATA,
  DOCUMENTS_DATA,
  EXAM_SCHEDULE,
  FEE_LEDGER,
  INITIAL_BEHAVIOR_EVENTS,
  INITIAL_SERVICE_REQUESTS,
  INITIAL_STUDENT_PROFILE,
} from '../data/universityData'
import { analyzeStudentBehavior } from '../utils/aiAnalyzer'

const PortalContext = createContext(null)

const STORAGE_KEYS = {
  profile: 'mut_portal_profile_v1',
  events: 'mut_portal_events_v1',
  exams: 'mut_portal_exams_v1',
  fees: 'mut_portal_fees_v1',
  services: 'mut_portal_services_v1',
  documents: 'mut_portal_documents_v1',
  assignments: 'mut_portal_assignments_v1',
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

async function apiRequest(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  })
  if (!res.ok) {
    throw new Error(`API ${res.status}: ${res.statusText}`)
  }
  return res.json()
}

export function PortalProvider({ children }) {
  const [profile, setProfile] = useState(() => readStorage(STORAGE_KEYS.profile, INITIAL_STUDENT_PROFILE))
  const [courses, setCourses] = useState(COURSES_DATA)
  const [behaviorEvents, setBehaviorEvents] = useState(() =>
    readStorage(STORAGE_KEYS.events, INITIAL_BEHAVIOR_EVENTS)
  )
  const [examSchedule, setExamSchedule] = useState(() => readStorage(STORAGE_KEYS.exams, EXAM_SCHEDULE))
  const [feeLedger, setFeeLedger] = useState(() => readStorage(STORAGE_KEYS.fees, FEE_LEDGER))
  const [serviceRequests, setServiceRequests] = useState(() =>
    readStorage(STORAGE_KEYS.services, INITIAL_SERVICE_REQUESTS)
  )
  const [documents, setDocuments] = useState(() => readStorage(STORAGE_KEYS.documents, DOCUMENTS_DATA))
  const [assignments, setAssignments] = useState(() =>
    readStorage(STORAGE_KEYS.assignments, ASSIGNMENTS_DATA)
  )
  const [lastTrackedToast, setLastTrackedToast] = useState(null)
  const [dbStatus, setDbStatus] = useState({ connected: false, dbName: 'university_student_portal', loading: true })

  // Hydrate full state from MongoDB API on mount
  useEffect(() => {
    let active = true
    async function loadFromMongo() {
      try {
        const data = await apiRequest('/api/portal')
        if (!active) return
        if (data.profile) setProfile(data.profile)
        if (Array.isArray(data.courses) && data.courses.length) setCourses(data.courses)
        if (Array.isArray(data.examSchedule) && data.examSchedule.length) setExamSchedule(data.examSchedule)
        if (Array.isArray(data.feeLedger) && data.feeLedger.length) setFeeLedger(data.feeLedger)
        if (Array.isArray(data.serviceRequests)) setServiceRequests(data.serviceRequests)
        if (Array.isArray(data.documents) && data.documents.length) setDocuments(data.documents)
        if (Array.isArray(data.assignments) && data.assignments.length) setAssignments(data.assignments)
        if (Array.isArray(data.behaviorEvents)) setBehaviorEvents(data.behaviorEvents)
        setDbStatus({ connected: true, dbName: 'university_student_portal', loading: false })
      } catch {
        if (!active) return
        setDbStatus({ connected: false, dbName: 'localStorage fallback', loading: false })
      }
    }
    loadFromMongo()
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile))
  }, [profile])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(behaviorEvents))
  }, [behaviorEvents])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.exams, JSON.stringify(examSchedule))
  }, [examSchedule])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.fees, JSON.stringify(feeLedger))
  }, [feeLedger])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.services, JSON.stringify(serviceRequests))
  }, [serviceRequests])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.documents, JSON.stringify(documents))
  }, [documents])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.assignments, JSON.stringify(assignments))
  }, [assignments])

  const trackEvent = ({ type, label, subjectCode, subjectName, category, target }) => {
    const newEvent = {
      id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type,
      label,
      subjectCode,
      subjectName,
      category,
      target,
      timestamp: new Date().toISOString(),
    }
    setBehaviorEvents((prev) => [newEvent, ...prev].slice(0, 80))
    setLastTrackedToast({ label, type, at: Date.now() })

    apiRequest('/api/events', {
      method: 'POST',
      body: JSON.stringify(newEvent),
    }).catch(() => {})
  }

  useEffect(() => {
    if (!lastTrackedToast) return
    const timer = setTimeout(() => setLastTrackedToast(null), 3000)
    return () => clearTimeout(timer)
  }, [lastTrackedToast])

  const updateProfile = (patch) => {
    setProfile((prev) => ({ ...prev, ...patch }))
    apiRequest('/api/profile', {
      method: 'PUT',
      body: JSON.stringify(patch),
    }).catch(() => {})
  }

  const registerExams = (examIds) => {
    setExamSchedule((prev) =>
      prev.map((ex) => (examIds.includes(ex.id) ? { ...ex, status: 'Registered' } : ex))
    )
    apiRequest('/api/exams/register', {
      method: 'POST',
      body: JSON.stringify({ examIds }),
    }).catch(() => {})

    trackEvent({
      type: 'exam_register',
      label: `Completed Exam Registration for ${examIds.length} subject(s)`,
      category: 'Examinations',
      target: 'Sem 5 Exam Registration',
    })
  }

  const payFee = (feeId) => {
    const receiptNo = `RCPT-${Math.floor(90000 + Math.random() * 9999)}`
    const paidOn = new Date().toISOString().slice(0, 10)
    setFeeLedger((prev) =>
      prev.map((f) => (f.id === feeId ? { ...f, status: 'Paid', paidOn, receiptNo } : f))
    )
    apiRequest(`/api/fees/${feeId}/pay`, {
      method: 'POST',
      body: JSON.stringify({ receiptNo, paidOn }),
    }).catch(() => {})

    trackEvent({
      type: 'service_request',
      label: `Paid University Fee (${feeId}) — Receipt ${receiptNo}`,
      category: 'Examinations',
      target: 'Fee Payment Desk',
    })
    return receiptNo
  }

  const submitServiceRequest = ({ service, category, priority, notes }) => {
    const today = new Date().toISOString().slice(0, 10)
    const newReq = {
      id: `REQ-2026-${Math.floor(970 + Math.random() * 900)}`,
      service,
      category,
      submittedOn: today,
      assignedTo: 'Student Service Desk',
      status: 'Submitted',
      priority: priority || 'Normal',
      notes,
      timeline: [
        { label: 'Submitted', date: today, done: true },
        { label: 'Desk Verification', date: 'Pending', done: false },
        { label: 'Resolved', date: 'Pending', done: false },
      ],
    }
    setServiceRequests((prev) => [newReq, ...prev])
    apiRequest('/api/services', {
      method: 'POST',
      body: JSON.stringify(newReq),
    }).catch(() => {})

    trackEvent({
      type: 'service_request',
      label: `Submitted Service Request: ${service}`,
      category,
      target: service,
    })
    return newReq
  }

  const uploadDocument = ({ name, category, fileSize }) => {
    const today = new Date().toISOString().slice(0, 10)
    const newDoc = {
      id: `DOC-${Math.floor(10 + Math.random() * 90)}`,
      name,
      category,
      uploadedOn: today,
      status: 'Under Review',
      format: 'PDF',
      size: fileSize || '720 KB',
      issuer: 'Student Upload (Pending Verification)',
      downloadable: false,
    }
    setDocuments((prev) => [newDoc, ...prev])
    apiRequest('/api/documents', {
      method: 'POST',
      body: JSON.stringify(newDoc),
    }).catch(() => {})

    trackEvent({
      type: 'service_request',
      label: `Uploaded Document for Verification: ${name}`,
      category: 'Certificates & Records',
      target: name,
    })
    return newDoc
  }

  const submitAssignment = (assignmentId) => {
    setAssignments((prev) =>
      prev.map((a) => (a.id === assignmentId ? { ...a, status: 'Submitted' } : a))
    )
    apiRequest(`/api/assignments/${assignmentId}/submit`, {
      method: 'PATCH',
    }).catch(() => {})

    const item = assignments.find((a) => a.id === assignmentId)
    trackEvent({
      type: 'material_access',
      label: `Submitted Assignment: ${item?.title || assignmentId}`,
      subjectCode: item?.code,
      category: 'Academic Submission',
      target: item?.title,
    })
  }

  const resetBehaviorTelemetry = () => {
    setBehaviorEvents(INITIAL_BEHAVIOR_EVENTS)
    apiRequest('/api/events/reset', { method: 'POST' }).catch(() => {})
  }

  const aiInsights = useMemo(
    () => analyzeStudentBehavior(behaviorEvents, courses, serviceRequests, documents),
    [behaviorEvents, courses, serviceRequests, documents]
  )

  const value = {
    profile,
    updateProfile,
    courses,
    behaviorEvents,
    trackEvent,
    resetBehaviorTelemetry,
    aiInsights,
    examSchedule,
    registerExams,
    feeLedger,
    payFee,
    serviceRequests,
    submitServiceRequest,
    documents,
    uploadDocument,
    assignments,
    submitAssignment,
    lastTrackedToast,
    dbStatus,
  }

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>
}

export function usePortal() {
  const ctx = useContext(PortalContext)
  if (!ctx) throw new Error('usePortal must be used inside PortalProvider')
  return ctx
}
