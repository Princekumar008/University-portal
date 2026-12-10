import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  BookOpen,
  BrainCircuit,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  HeadphonesIcon,
  MapPin,
  Newspaper,
  Sparkles,
  TrendingUp,
  UserCheck,
} from 'lucide-react'
import { usePortal } from '../context/PortalContext'
import { NOTICES_DATA, SEMESTER_RESULTS, UPCOMING_EVENTS } from '../data/universityData'
import { Badge, Card, ProgressBar, SectionHeader } from '../components/UI'

export default function HomePage() {
  const { profile, courses, examSchedule, feeLedger, documents, aiInsights } = usePortal()
  const navigate = useNavigate()

  const currentCourses = courses.filter((c) => c.semester === profile.currentSemester)
  const totalAttended = currentCourses.reduce((sum, c) => sum + c.attended, 0)
  const totalClasses = currentCourses.reduce((sum, c) => sum + c.totalClasses, 0)
  const overallAttendance = totalClasses ? ((totalAttended / totalClasses) * 100).toFixed(1) : '0.0'

  const pendingExams = examSchedule.filter((e) => e.status !== 'Registered').length
  const pendingFee = feeLedger.filter((f) => f.status === 'Pending').reduce((s, f) => s + f.amount, 0)
  const actionDocs = documents.filter((d) => d.status === 'Action Required').length

  const quickModules = [
    {
      title: 'Courses & Timetable',
      desc: '6 active Sem 5 subjects, materials & weekly class grid',
      icon: BookOpen,
      color: 'bg-blue-50 text-blue-600',
      to: '/courses',
    },
    {
      title: 'Attendance & Records',
      desc: `${overallAttendance}% overall attendance & grade analytics`,
      icon: ClipboardCheck,
      color: 'bg-emerald-50 text-emerald-600',
      to: '/records',
    },
    {
      title: 'Exams, Fees & Results',
      desc: `${pendingExams} exams pending registration • ₹${pendingFee.toLocaleString()} due`,
      icon: Award,
      color: 'bg-amber-50 text-amber-600',
      to: '/exams',
    },
    {
      title: 'Student Profile & ID Card',
      desc: 'Editable academic profile & digital RFID ID preview',
      icon: UserCheck,
      color: 'bg-indigo-50 text-indigo-600',
      to: '/profile',
    },
    {
      title: 'Documents & Certificates',
      desc: `${documents.length} records • ${actionDocs} needs attention`,
      icon: FileText,
      color: 'bg-violet-50 text-violet-600',
      to: '/documents',
    },
    {
      title: 'Campus Services & Help',
      desc: 'Bonafide, Hostel Wi-Fi, NOC & status tracker',
      icon: HeadphonesIcon,
      color: 'bg-cyan-50 text-cyan-600',
      to: '/services',
    },
    {
      title: 'AI Behavior Dashboard',
      desc: `Engagement score ${aiInsights.engagementScore}/100 & smart insights`,
      icon: BrainCircuit,
      color: 'bg-fuchsia-50 text-fuchsia-600',
      to: '/ai-insights',
    },
    {
      title: 'University Notices & Blog',
      desc: 'Exam circulars, hackathon updates & campus stories',
      icon: Newspaper,
      color: 'bg-rose-50 text-rose-600',
      to: '/notices',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Hero Student Summary Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f243d] via-[#153459] to-[#1e40af] p-6 text-white shadow-md sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-100 ring-1 ring-white/15">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Fall 2026 Semester • Academic Week 14
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Welcome back, {profile.displayName}
            </h1>
            <p className="max-w-2xl text-sm text-blue-100/90">
              {profile.program} • Roll No:{' '}
              <span className="font-mono font-semibold text-white">{profile.rollNo}</span> • Advisor:{' '}
              {profile.academicAdvisor}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => navigate('/courses')}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-xs transition hover:bg-blue-50"
              >
                Explore Sem {profile.currentSemester} Courses
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/ai-insights')}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-500/30 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/25 transition hover:bg-blue-500/45"
              >
                <BrainCircuit className="h-3.5 w-3.5" />
                View AI Behavior Insights
              </button>
            </div>
          </div>

          {/* Right Highlight Metrics */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 lg:min-w-[300px]">
            <div className="rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/15 backdrop-blur-xs">
              <p className="text-[11px] text-blue-200">Cumulative GPA</p>
              <p className="mt-1 font-mono text-2xl font-bold">{profile.cgpa}</p>
              <p className="mt-0.5 text-[11px] text-emerald-300">+0.22 vs Sem 3</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/15 backdrop-blur-xs">
              <p className="text-[11px] text-blue-200">Attendance</p>
              <p className="mt-1 font-mono text-2xl font-bold">{overallAttendance}%</p>
              <p className="mt-0.5 text-[11px] text-amber-200">2 subjects &lt;75%</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/15 backdrop-blur-xs">
              <p className="text-[11px] text-blue-200">Credits Earned</p>
              <p className="mt-1 font-mono text-2xl font-bold">
                {profile.creditsEarned}
                <span className="text-sm font-normal text-blue-200">/{profile.totalCreditsRequired}</span>
              </p>
              <p className="mt-0.5 text-[11px] text-blue-100">63.8% complete</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/15 backdrop-blur-xs">
              <p className="text-[11px] text-blue-200">AI Engagement</p>
              <p className="mt-1 font-mono text-2xl font-bold">{aiInsights.engagementScore}</p>
              <p className="mt-0.5 text-[11px] text-emerald-300">Active Strategist</p>
            </div>
          </div>
        </div>
      </div>

      {/* Academic Highlights Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              SGPA Progression
            </span>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            {[...SEMESTER_RESULTS].reverse().map((sem) => (
              <div key={sem.semester} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="font-mono text-[11px] font-semibold text-slate-700">
                  {sem.sgpa}
                </span>
                <div className="flex h-14 w-full items-end rounded-md bg-slate-100 p-1">
                  <div
                    className="w-full rounded-sm bg-blue-600"
                    style={{ height: `${(sem.sgpa / 10) * 100}%` }}
                  />
                </div>
                <span className="text-[11px] text-slate-500">S{sem.semester}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Exam Registration
            </span>
            <Badge tone={pendingExams > 0 ? 'amber' : 'emerald'}>
              {pendingExams > 0 ? `${pendingExams} Pending` : 'All Registered'}
            </Badge>
          </div>
          <p className="mt-3 text-xl font-bold text-slate-900">Dec 14 – Dec 28</p>
          <p className="mt-1 text-xs text-slate-500">
            End-Semester Theory & Practicals. Deadline: Dec 13.
          </p>
          <button
            type="button"
            onClick={() => navigate('/exams')}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
          >
            Manage exam registration <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Fee & Compliance
            </span>
            <Badge tone={pendingFee > 0 ? 'amber' : 'emerald'}>
              {pendingFee > 0 ? `₹${pendingFee.toLocaleString()} Due` : 'Clear'}
            </Badge>
          </div>
          <p className="mt-3 text-xl font-bold text-slate-900">
            {pendingFee > 0 ? `₹${pendingFee.toLocaleString()}` : 'No Dues'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {pendingFee > 0
              ? 'Sem 5 Exam Registration fee awaiting payment.'
              : 'All university tuition & exam fees settled.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('/exams')}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
          >
            Open fee ledger <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </Card>

        <Card className="border-indigo-200/80 bg-gradient-to-br from-indigo-50/70 to-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
              AI Top Insight
            </span>
            <BrainCircuit className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2.5 line-clamp-2 text-sm font-bold text-slate-900">
            {aiInsights.personalizedInsights[0]?.title || 'Behavior Analysis Active'}
          </p>
          <p className="mt-1 line-clamp-2 text-xs text-slate-600">
            {aiInsights.personalizedInsights[0]?.detail}
          </p>
          <button
            type="button"
            onClick={() => navigate('/ai-insights')}
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
          >
            Inspect behavior analytics <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </Card>
      </div>

      {/* Quick-Access Portal Modules */}
      <div className="space-y-4">
        <SectionHeader
          title="Quick-Access Portal Modules"
          subtitle="Navigate directly to any academic, administrative, or AI intelligence workspace"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickModules.map((mod) => {
            const Icon = mod.icon
            return (
              <button
                key={mod.to}
                type="button"
                onClick={() => navigate(mod.to)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <div className={`inline-flex rounded-xl p-2.5 ${mod.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3.5 text-sm font-bold text-slate-900 group-hover:text-blue-700">
                    {mod.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{mod.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                  Open module <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Announcements, Upcoming Events & Active Courses Progress */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Notices & Announcements */}
        <Card className="p-5 lg:col-span-2">
          <SectionHeader
            title="Announcements & Official Notices"
            subtitle="Pinned academic circulars and campus updates"
            action={
              <button
                type="button"
                onClick={() => navigate('/notices')}
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                View all notices
              </button>
            }
          />
          <div className="mt-4 space-y-3">
            {NOTICES_DATA.slice(0, 4).map((notice) => (
              <div
                key={notice.id}
                onClick={() => navigate('/notices')}
                className="cursor-pointer rounded-xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-blue-200 hover:bg-blue-50/30"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge tone={notice.pinned ? 'rose' : 'blue'}>
                      {notice.pinned ? 'Pinned' : notice.category}
                    </Badge>
                    <span className="text-xs text-slate-500">{notice.department}</span>
                  </div>
                  <span className="font-mono text-xs text-slate-400">{notice.date}</span>
                </div>
                <h4 className="mt-2 text-sm font-bold text-slate-900">{notice.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{notice.summary}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Events + Sem 5 Snapshot */}
        <div className="space-y-6">
          <Card className="p-5">
            <SectionHeader
              title="Upcoming Events & Exams"
              subtitle="Next 14 days on campus"
            />
            <div className="mt-4 space-y-3">
              {UPCOMING_EVENTS.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 p-3"
                >
                  <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <span className="text-[10px] font-bold uppercase">
                      {ev.date.split(' ')[0]}
                    </span>
                    <span className="text-sm font-extrabold leading-none">
                      {ev.date.split(' ')[1]}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-slate-900">{ev.title}</p>
                    <p className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {ev.time}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {ev.location}
                      </span>
                    </p>
                  </div>
                  <Badge tone={ev.tag === 'Exam' ? 'amber' : 'indigo'}>{ev.tag}</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <SectionHeader
              title="Sem 5 Attendance Watch"
              subtitle="Minimum 75% required per subject"
            />
            <div className="mt-4 space-y-3">
              {currentCourses.slice(0, 4).map((c) => {
                const pct = Math.round((c.attended / c.totalClasses) * 100)
                return (
                  <div key={c.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">
                        {c.code} • {c.name.split('&')[0]}
                      </span>
                      <span
                        className={`font-mono font-semibold ${
                          pct < 75 ? 'text-rose-600' : 'text-emerald-600'
                        }`}
                      >
                        {pct}%
                      </span>
                    </div>
                    <ProgressBar
                      value={pct}
                      color={pct < 75 ? 'bg-rose-500' : 'bg-emerald-500'}
                      height="h-1.5"
                    />
                  </div>
                )
              })}
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Overall attendance is {overallAttendance}% — eligible for End-Sem Hall Ticket.</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
