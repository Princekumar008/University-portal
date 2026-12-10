import { useMemo, useState } from 'react'
import {
  BookOpen,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Filter,
  GraduationCap,
  MapPin,
  Search,
  Sparkles,
  User,
} from 'lucide-react'
import { usePortal } from '../context/PortalContext'
import { TIMETABLE_DATA } from '../data/universityData'
import { Badge, Card, Modal, PageBanner, ProgressBar } from '../components/UI'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export default function CoursesPage() {
  const { courses, trackEvent } = usePortal()
  const [activeTab, setActiveTab] = useState('courses') // 'courses' | 'timetable'
  const [semesterFilter, setSemesterFilter] = useState('5')
  const [typeFilter, setTypeFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [selectedDay, setSelectedDay] = useState('Monday')
  const [openedMaterialNote, setOpenedMaterialNote] = useState(null)

  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      const semMatch = semesterFilter === 'All' || String(c.semester) === semesterFilter
      const typeMatch = typeFilter === 'All' || c.type === typeFilter
      const q = search.trim().toLowerCase()
      const searchMatch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.faculty.toLowerCase().includes(q)
      return semMatch && typeMatch && searchMatch
    })
  }, [courses, semesterFilter, typeFilter, search])

  const handleOpenCourse = (course) => {
    setSelectedCourse(course)
    setOpenedMaterialNote(null)
    trackEvent({
      type: 'subject_visit',
      label: `Visited ${course.name} (${course.code})`,
      subjectCode: course.code,
      subjectName: course.name,
      category: course.category,
      target: course.code,
    })
  }

  const handleAccessMaterial = (course, material) => {
    setOpenedMaterialNote(material)
    trackEvent({
      type: 'material_access',
      label: `Accessed ${material.title} in ${course.code}`,
      subjectCode: course.code,
      subjectName: course.name,
      category: course.category,
      target: material.title,
    })
  }

  const handleSwitchTimetable = () => {
    setActiveTab('timetable')
    trackEvent({
      type: 'timetable_view',
      label: `Viewed Weekly Class Timetable (${selectedDay})`,
      category: 'Schedule',
      target: 'Weekly Timetable',
    })
  }

  return (
    <div className="space-y-6">
      <PageBanner
        badge={<Badge tone="blue">Academic Catalog & Weekly Schedule</Badge>}
        title="Courses, Subjects & Timetable"
        subtitle="Filter enrolled subjects by semester, inspect study materials, and view your weekly class grid."
        rightContent={
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('courses')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === 'courses'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Subjects & Materials
            </button>
            <button
              type="button"
              onClick={handleSwitchTimetable}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === 'timetable'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Weekly Timetable
            </button>
          </div>
        }
      />

      {activeTab === 'courses' ? (
        <>
          {/* Filters */}
          <Card className="p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1 md:max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search subject code, title, or faculty..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                  <Filter className="h-3.5 w-3.5" /> Semester:
                </span>
                {['5', '4', '3', 'All'].map((sem) => (
                  <button
                    key={sem}
                    type="button"
                    onClick={() => setSemesterFilter(sem)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      semesterFilter === sem
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {sem === 'All' ? 'All Semesters' : `Sem ${sem}`}
                  </button>
                ))}

                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none"
                >
                  <option value="All">All Types</option>
                  <option value="Core">Core</option>
                  <option value="Elective">Elective</option>
                  <option value="Lab">Lab</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Courses Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => {
              const attPct = Math.round((course.attended / course.totalClasses) * 100)
              return (
                <Card
                  key={course.id}
                  className="flex flex-col justify-between p-5 transition hover:border-blue-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-blue-700">
                        {course.code} • Sem {course.semester}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Badge tone={course.type === 'Lab' ? 'violet' : course.type === 'Elective' ? 'indigo' : 'slate'}>
                          {course.type}
                        </Badge>
                        <Badge tone="blue">{course.credits} Cr</Badge>
                      </div>
                    </div>

                    <h3 className="mt-2.5 text-base font-bold leading-snug text-slate-900">
                      {course.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                      {course.description}
                    </p>

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5 text-slate-400" />
                          {course.faculty}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Syllabus Progress</span>
                        <span className="font-mono font-semibold text-slate-800">{course.progress}%</span>
                      </div>
                      <ProgressBar value={course.progress} color="bg-blue-600" height="h-1.5" />

                      <div className="flex items-center justify-between pt-1">
                        <span>Attendance</span>
                        <span
                          className={`font-mono font-semibold ${
                            attPct < 75 ? 'text-rose-600' : 'text-emerald-600'
                          }`}
                        >
                          {course.attended}/{course.totalClasses} ({attPct}%)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-xs text-slate-500">
                      {course.materials.length} study resource(s)
                    </span>
                    <button
                      type="button"
                      onClick={() => handleOpenCourse(course)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Open Subject
                    </button>
                  </div>
                </Card>
              )
            })}
          </div>
        </>
      ) : (
        /* Weekly Timetable View */
        <Card className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Semester 5 Weekly Class Timetable
              </h2>
              <p className="text-xs text-slate-500">
                Section CSE-A (AI & Systems Track) • Fall 2026
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {DAYS.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => {
                    setSelectedDay(day)
                    trackEvent({
                      type: 'timetable_view',
                      label: `Inspected ${day} Timetable Schedule`,
                      category: 'Schedule',
                      target: `${day} Schedule`,
                    })
                  }}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    selectedDay === day
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {day.slice(0, 3)}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Day Schedule */}
          <div className="mt-5 space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <Calendar className="h-4 w-4 text-blue-600" />
              {selectedDay} Schedule ({TIMETABLE_DATA[selectedDay]?.length || 0} Sessions)
            </h3>
            <div className="grid gap-3 md:grid-cols-2">
              {(TIMETABLE_DATA[selectedDay] || []).map((slot, idx) => (
                <div
                  key={`${slot.code}-${idx}`}
                  className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-blue-700">{slot.code}</span>
                      <Badge tone={slot.type === 'Lab' ? 'violet' : slot.type === 'Workshop' ? 'indigo' : 'blue'}>
                        {slot.type}
                      </Badge>
                    </div>
                    <p className="text-sm font-bold text-slate-900">{slot.name}</p>
                    <p className="text-xs text-slate-500">{slot.faculty}</p>
                  </div>
                  <div className="text-right text-xs">
                    <p className="inline-flex items-center gap-1 font-mono font-semibold text-slate-800">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {slot.time}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {slot.room}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Full Week Matrix Summary */}
          <div className="mt-6 overflow-x-auto border-t border-slate-100 pt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Full-Week Overview
            </p>
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-4 font-semibold">Day</th>
                  <th className="py-2 pr-4 font-semibold">Morning Sessions</th>
                  <th className="py-2 font-semibold">Afternoon / Labs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DAYS.map((day) => {
                  const slots = TIMETABLE_DATA[day] || []
                  const morning = slots.filter((s) => parseInt(s.time.slice(0, 2), 10) < 12)
                  const afternoon = slots.filter((s) => parseInt(s.time.slice(0, 2), 10) >= 12)
                  return (
                    <tr key={day} className="hover:bg-slate-50">
                      <td className="py-2.5 pr-4 font-semibold text-slate-900">{day}</td>
                      <td className="py-2.5 pr-4">
                        <div className="flex flex-wrap gap-1.5">
                          {morning.map((m, i) => (
                            <span
                              key={i}
                              className="rounded-md bg-blue-50 px-2 py-1 font-mono text-[11px] text-blue-800"
                            >
                              {m.code} ({m.time.split('–')[0].trim()})
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-2.5">
                        <div className="flex flex-wrap gap-1.5">
                          {afternoon.length ? (
                            afternoon.map((a, i) => (
                              <span
                                key={i}
                                className="rounded-md bg-violet-50 px-2 py-1 font-mono text-[11px] text-violet-800"
                              >
                                {a.code} ({a.time.split('–')[0].trim()})
                              </span>
                            ))
                          ) : (
                            <span className="text-slate-400">Self-study / Library</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Subject Detail & Course Materials Modal */}
      <Modal
        open={Boolean(selectedCourse)}
        onClose={() => setSelectedCourse(null)}
        title={selectedCourse ? `${selectedCourse.code} — ${selectedCourse.name}` : ''}
        subtitle={
          selectedCourse
            ? `${selectedCourse.faculty} • ${selectedCourse.credits} Credits • ${selectedCourse.room}`
            : ''
        }
      >
        {selectedCourse && (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[11px] text-slate-500">Attendance</p>
                <p className="mt-0.5 font-mono text-lg font-bold text-slate-900">
                  {Math.round((selectedCourse.attended / selectedCourse.totalClasses) * 100)}%
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[11px] text-slate-500">Internal Marks</p>
                <p className="mt-0.5 font-mono text-lg font-bold text-slate-900">
                  {selectedCourse.internalMarks}/{selectedCourse.maxInternal}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[11px] text-slate-500">Projected Grade</p>
                <p className="mt-0.5 font-mono text-lg font-bold text-emerald-600">
                  {selectedCourse.predictedGrade}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Course Syllabus Overview
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {selectedCourse.description}
              </p>
            </div>

            <div>
              <h4 className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <GraduationCap className="h-4 w-4 text-blue-600" />
                Course Materials & Downloads
              </h4>
              <div className="space-y-2">
                {selectedCourse.materials.map((mat) => (
                  <div
                    key={mat.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-blue-300"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">{mat.title}</p>
                        <p className="text-[11px] text-slate-500">
                          {mat.type} • {mat.size} • Updated {mat.updated}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAccessMaterial(selectedCourse, mat)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Resource
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {openedMaterialNote && (
              <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                <div className="flex items-start gap-2">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <div>
                    <p className="font-bold">Opened: {openedMaterialNote.title}</p>
                    <p className="mt-0.5 text-emerald-800">
                      Logged to your AI Behavior Engine as a Study Material Access event for{' '}
                      {selectedCourse.code}.
                    </p>
                  </div>
                </div>
                <Download className="h-4 w-4 shrink-0 text-emerald-700" />
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}
