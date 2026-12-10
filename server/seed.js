import {
  ASSIGNMENTS_DATA,
  COURSES_DATA,
  DOCUMENTS_DATA,
  EXAM_SCHEDULE,
  FEE_LEDGER,
  INITIAL_BEHAVIOR_EVENTS,
  INITIAL_SERVICE_REQUESTS,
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

export async function seedDatabaseIfEmpty() {
  const existingStudent = await Student.findOne({ rollNo: INITIAL_STUDENT_PROFILE.rollNo })
  if (!existingStudent) {
    await Student.create(INITIAL_STUDENT_PROFILE)
    console.log('Seeded student profile:', INITIAL_STUDENT_PROFILE.rollNo)
  }

  if ((await Course.countDocuments()) === 0) {
    await Course.insertMany(COURSES_DATA)
    console.log(`Seeded ${COURSES_DATA.length} courses`)
  }

  if ((await ExamSchedule.countDocuments()) === 0) {
    await ExamSchedule.insertMany(EXAM_SCHEDULE)
    console.log(`Seeded ${EXAM_SCHEDULE.length} exam schedule entries`)
  }

  if ((await FeeLedger.countDocuments()) === 0) {
    await FeeLedger.insertMany(FEE_LEDGER)
    console.log(`Seeded ${FEE_LEDGER.length} fee ledger items`)
  }

  if ((await ServiceRequest.countDocuments()) === 0) {
    await ServiceRequest.insertMany(INITIAL_SERVICE_REQUESTS)
    console.log(`Seeded ${INITIAL_SERVICE_REQUESTS.length} service requests`)
  }

  if ((await DocumentRecord.countDocuments()) === 0) {
    await DocumentRecord.insertMany(DOCUMENTS_DATA)
    console.log(`Seeded ${DOCUMENTS_DATA.length} student documents`)
  }

  if ((await Assignment.countDocuments()) === 0) {
    await Assignment.insertMany(ASSIGNMENTS_DATA)
    console.log(`Seeded ${ASSIGNMENTS_DATA.length} assignments`)
  }

  if ((await BehaviorEvent.countDocuments()) === 0) {
    await BehaviorEvent.insertMany(INITIAL_BEHAVIOR_EVENTS)
    console.log(`Seeded ${INITIAL_BEHAVIOR_EVENTS.length} behavior telemetry events`)
  }
}
