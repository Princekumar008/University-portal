import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  TrendingUp,
} from 'lucide-react'
import { usePortal } from '../context/PortalContext'
import { SEMESTER_RESULTS } from '../data/universityData'
import { Badge, Card, PageBanner, ProgressBar, SectionHeader } from '../components/UI'

export default function RecordsPage() {
  const { courses, assignments, submitAssignment, trackEvent } = usePortal()
  const [selectedSem, setSelectedSem] = useState(5)
  const [selectedRecoveryCourseId, setSelectedRecoveryCourseId] = useState('CS502')
  const [extraClasses, setExtraClasses] = useState(4)

  const sem5Courses = courses.filter((c) => c.semester === 5)
  const totalAttended = sem5Courses.reduce((s, c) => s + c.attended, 0)
  const totalClasses = sem5Courses.reduce((s, c) => s + c.totalClasses, 0)
  const overallPct = ((totalAttended / totalClasses) * 100).toFixed(1)

  const recoveryCourse = useMemo(
    () => sem5Courses.find((c) => c.id === selectedRecoveryCourseId) || sem5Courses[0],
    [sem5Courses, selectedRecoveryCourseId]
  )

  const projectedPct = recoveryCourse
    ? (
        ((recoveryCourse.attended + extraClasses) /
          (recoveryCourse.totalClasses + extraClasses)) *
        100
      ).toFixed(1)
    : '0.0'

  const handleInspectSubjectAttendance = (course) => {
    setSelectedRecoveryCourseId(course.id)
    trackEvent({
      type: 'attendance_check',
      label: `Checked Attendance for ${course.code} (${((course.attended / course.totalClasses) * 100).toFixed(1)}%)`,
      subjectCode: course.code,
      subjectName: course.name,
      category: course.category,
      target: `${course.code} Attendance`,
    })
  }

  const pastSemesterRecord = SEMESTER_RESULTS.find((r) => r.semester === selectedSem)

  return (
    <div className="space-y-6">
      <PageBanner
        badge={<Badge tone="emerald">Attendance & Performance Ledger</Badge>}
        title="Academic Records & Attendance"
        subtitle="Track subject-wise attendance, simulate recovery targets, inspect internal/semester marks, and submit pending assignments."
      />

      {/* Top Performance Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Sem 5 Attendance
          </p>
          <p className="mt-2 font-mono text-3xl font-extrabold text-slate-900">{overallPct}%</p>
          <p className="mt-1 text-xs text-slate-500">
            {totalAttended} of {totalClasses} classes attended
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Current CGPA
          </p>
          <p className="mt-2 font-mono text-3xl font-extrabold text-blue-700">8.74</p>
          <p className="mt-1 text-xs text-emerald-600">Top 12% of CSE-A Cohort</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Highest Sem SGPA
          </p>
          <p className="mt-2 font-mono text-3xl font-extrabold text-emerald-600">9.04</p>
          <p className="mt-1 text-xs text-slate-500">Achieved in Semester 4 (Spring 2026)</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Attendance Watch
          </p>
          <p className="mt-2 font-mono text-3xl font-extrabold text-amber-600">
            {sem5Courses.filter((c) => (c.attended / c.totalClasses) * 100 < 75).length} Courses
          </p>
          <p className="mt-1 text-xs text-slate-500">Below 75% mandatory threshold</p>
        </Card>
      </div>

      {/* Attendance Summary + Interactive Recovery Calculator */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <SectionHeader
            title="Semester 5 Subject-Wise Attendance"
            subtitle="Click any row to run recovery simulation (also updates AI Telemetry)"
          />
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 pr-4 font-semibold">Subject</th>
                  <th className="py-2.5 pr-4 font-semibold">Attended / Total</th>
                  <th className="py-2.5 pr-4 font-semibold">Percentage</th>
                  <th className="py-2.5 font-semibold">Standing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sem5Courses.map((c) => {
                  const pct = (c.attended / c.totalClasses) * 100
                  const status = pct >= 80 ? 'Safe' : pct >= 75 ? 'Borderline' : 'Critical'
                  return (
                    <tr
                      key={c.id}
                      onClick={() => handleInspectSubjectAttendance(c)}
                      className={`cursor-pointer transition hover:bg-blue-50/40 ${
                        selectedRecoveryCourseId === c.id ? 'bg-blue-50/60' : ''
                      }`}
                    >
                      <td className="py-3 pr-4">
                        <p className="font-mono font-bold text-slate-900">{c.code}</p>
                        <p className="text-slate-600">{c.name}</p>
                      </td>
                      <td className="py-3 pr-4 font-mono font-semibold text-slate-800">
                        {c.attended} / {c.totalClasses}
                      </td>
                      <td className="py-3 pr-4 w-44">
                        <div className="flex items-center gap-2">
                          <ProgressBar
                            value={pct}
                            color={
                              pct < 75
                                ? 'bg-rose-500'
                                : pct < 80
                                  ? 'bg-amber-500'
                                  : 'bg-emerald-500'
                            }
                            height="h-2"
                          />
                          <span className="font-mono font-bold text-slate-800">
                            {pct.toFixed(1)}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3">
                        <Badge
                          tone={
                            status === 'Safe'
                              ? 'emerald'
                              : status === 'Borderline'
                                ? 'amber'
                                : 'rose'
                          }
                        >
                          {status}
                        </Badge>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Attendance Recovery Calculator */}
        <Card className="p-5">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-amber-50 p-2 text-amber-600">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Attendance Recovery Planner</h3>
              <p className="text-xs text-slate-500">Simulate upcoming lectures</p>
            </div>
          </div>

          {recoveryCourse && (
            <div className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700">Selected Subject</label>
                <select
                  value={selectedRecoveryCourseId}
                  onChange={(e) => {
                    const found = sem5Courses.find((c) => c.id === e.target.value)
                    if (found) handleInspectSubjectAttendance(found)
                  }}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
                >
                  {sem5Courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code} — {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Attend next consecutive classes:</span>
                  <span className="font-mono text-blue-700">+{extraClasses} lectures</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={12}
                  value={extraClasses}
                  onChange={(e) => setExtraClasses(Number(e.target.value))}
                  className="mt-2 w-full accent-blue-600"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Projected Attendance</p>
                <p
                  className={`mt-1 font-mono text-2xl font-extrabold ${
                    Number(projectedPct) >= 75 ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {projectedPct}%
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600">
                  {Number(projectedPct) >= 75 ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      Clears the 75% exam eligibility requirement!
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-4 w-4 text-rose-600" />
                      Increase classes or apply medical duty leave.
                    </>
                  )}
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Marks, Grades & Academic Performance */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Marks, Internal Assessments & Semester Grades
              </h2>
              <p className="text-xs text-slate-500">
                Switch between ongoing Sem 5 internal marks and published Sem 1–4 grade records
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[5, 4, 3, 2, 1].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSelectedSem(s)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  selectedSem === s
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Sem {s}
              </button>
            ))}
          </div>
        </div>

        {selectedSem === 5 ? (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 pr-4 font-semibold">Course</th>
                  <th className="py-2.5 pr-4 font-semibold">Credits</th>
                  <th className="py-2.5 pr-4 font-semibold">Internal Marks</th>
                  <th className="py-2.5 pr-4 font-semibold">Syllabus Progress</th>
                  <th className="py-2.5 font-semibold">Projected Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sem5Courses.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="py-3 pr-4">
                      <span className="font-mono font-bold text-blue-700">{c.code}</span> —{' '}
                      <span className="font-semibold text-slate-800">{c.name}</span>
                    </td>
                    <td className="py-3 pr-4 font-mono">{c.credits}</td>
                    <td className="py-3 pr-4 font-mono font-bold text-slate-900">
                      {c.internalMarks} / {c.maxInternal}
                    </td>
                    <td className="py-3 pr-4 w-40">
                      <ProgressBar value={c.progress} color="bg-indigo-600" height="h-1.5" />
                    </td>
                    <td className="py-3">
                      <Badge tone={c.predictedGrade === 'O' || c.predictedGrade === 'A+' ? 'emerald' : 'blue'}>
                        {c.predictedGrade}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : pastSemesterRecord ? (
          <div className="mt-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-4 py-3 text-xs">
              <span className="font-semibold text-slate-700">
                Semester {pastSemesterRecord.semester} ({pastSemesterRecord.term}) •{' '}
                {pastSemesterRecord.credits} Credits
              </span>
              <span className="font-mono font-bold text-emerald-700">
                SGPA: {pastSemesterRecord.sgpa}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2.5 pr-4 font-semibold">Code</th>
                    <th className="py-2.5 pr-4 font-semibold">Subject Title</th>
                    <th className="py-2.5 pr-4 font-semibold">Internal</th>
                    <th className="py-2.5 pr-4 font-semibold">External</th>
                    <th className="py-2.5 pr-4 font-semibold">Total</th>
                    <th className="py-2.5 font-semibold">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {pastSemesterRecord.subjects.map((sub) => (
                    <tr key={sub.code} className="hover:bg-slate-50">
                      <td className="py-2.5 pr-4 font-mono font-bold text-blue-700">{sub.code}</td>
                      <td className="py-2.5 pr-4 font-semibold text-slate-800">{sub.name}</td>
                      <td className="py-2.5 pr-4 font-mono">{sub.internal}</td>
                      <td className="py-2.5 pr-4 font-mono">{sub.external}</td>
                      <td className="py-2.5 pr-4 font-mono font-bold text-slate-900">{sub.total}/100</td>
                      <td className="py-2.5">
                        <Badge tone={sub.grade === 'O' || sub.grade === 'A+' ? 'emerald' : 'blue'}>
                          {sub.grade} ({sub.gp})
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}
      </Card>

      {/* Assignment Submission Tracker */}
      <Card className="p-6">
        <SectionHeader
          title="Continuous Evaluation & Assignment Tracker"
          subtitle="Track pending coursework submissions and internal weightage"
        />
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {assignments.map((asg) => (
            <div
              key={asg.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-blue-700">{asg.code}</span>
                  <Badge
                    tone={
                      asg.status === 'Submitted'
                        ? 'emerald'
                        : asg.status === 'In Progress'
                          ? 'amber'
                          : 'rose'
                    }
                  >
                    {asg.status}
                  </Badge>
                </div>
                <p className="text-sm font-bold text-slate-900">{asg.title}</p>
                <p className="text-xs text-slate-500">
                  Due {asg.dueDate} • Weightage: {asg.weightage}
                </p>
              </div>
              {asg.status !== 'Submitted' ? (
                <button
                  type="button"
                  onClick={() => submitAssignment(asg.id)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  <FileCheck2 className="h-3.5 w-3.5" />
                  Mark Submitted
                </button>
              ) : (
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-600">
                  <ClipboardCheck className="h-4 w-4" />
                  Recorded
                </span>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
