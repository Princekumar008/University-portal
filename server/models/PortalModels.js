import mongoose from 'mongoose'

const studentSchema = new mongoose.Schema(
  {
    rollNo: { type: String, required: true, unique: true },
    name: String,
    displayName: String,
    enrollmentId: String,
    university: String,
    shortUni: String,
    program: String,
    department: String,
    currentSemester: Number,
    batch: String,
    section: String,
    academicAdvisor: String,
    cgpa: Number,
    creditsEarned: Number,
    totalCreditsRequired: Number,
    dob: String,
    gender: String,
    bloodGroup: String,
    email: String,
    personalEmail: String,
    phone: String,
    guardianName: String,
    guardianRelation: String,
    guardianPhone: String,
    hostelBlock: String,
    address: String,
    validUpto: String,
    skills: [String],
    interests: [String],
    bio: String,
    notifications: {
      examAlerts: Boolean,
      attendanceWarnings: Boolean,
      aiInsightsDigest: Boolean,
      placementUpdates: Boolean,
    },
  },
  { timestamps: true }
)

const materialSchema = new mongoose.Schema(
  {
    id: String,
    title: String,
    type: { type: String },
    size: String,
    updated: String,
  },
  { _id: false }
)

const courseSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    code: String,
    name: String,
    semester: Number,
    credits: Number,
    type: { type: String },
    category: String,
    faculty: String,
    facultyEmail: String,
    room: String,
    attended: Number,
    totalClasses: Number,
    progress: Number,
    internalMarks: Number,
    maxInternal: Number,
    predictedGrade: String,
    finalScore: Number,
    description: String,
    materials: [materialSchema],
  },
  { timestamps: true }
)

const examScheduleSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    code: String,
    subject: String,
    examType: String,
    date: String,
    time: String,
    hall: String,
    seat: String,
    status: String,
  },
  { timestamps: true }
)

const feeLedgerSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: String,
    dueDate: String,
    amount: Number,
    status: String,
    paidOn: String,
    receiptNo: String,
  },
  { timestamps: true }
)

const serviceRequestSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    service: String,
    category: String,
    submittedOn: String,
    assignedTo: String,
    status: String,
    priority: String,
    notes: String,
    timeline: [
      {
        label: String,
        date: String,
        done: Boolean,
      },
    ],
  },
  { timestamps: true }
)

const documentRecordSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: String,
    category: String,
    uploadedOn: String,
    status: String,
    format: String,
    size: String,
    issuer: String,
    downloadable: Boolean,
    certCode: String,
    note: String,
  },
  { timestamps: true }
)

const assignmentSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    code: String,
    title: String,
    dueDate: String,
    status: String,
    weightage: String,
  },
  { timestamps: true }
)

const behaviorEventSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    type: String,
    label: String,
    subjectCode: String,
    subjectName: String,
    category: String,
    target: String,
    timestamp: String,
  },
  { timestamps: true }
)

export const Student = mongoose.model('Student', studentSchema)
export const Course = mongoose.model('Course', courseSchema)
export const ExamSchedule = mongoose.model('ExamSchedule', examScheduleSchema)
export const FeeLedger = mongoose.model('FeeLedger', feeLedgerSchema)
export const ServiceRequest = mongoose.model('ServiceRequest', serviceRequestSchema)
export const DocumentRecord = mongoose.model('DocumentRecord', documentRecordSchema)
export const Assignment = mongoose.model('Assignment', assignmentSchema)
export const BehaviorEvent = mongoose.model('BehaviorEvent', behaviorEventSchema)
