import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Activity,
  Award,
  Bell,
  BookOpen,
  BrainCircuit,
  ClipboardCheck,
  Database,
  FileText,
  GraduationCap,
  HeadphonesIcon,
  Home,
  Menu,
  Newspaper,
  Search,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react'
import { usePortal } from '../context/PortalContext'
import { NOTICES_DATA } from '../data/universityData'

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { to: '/', label: 'Portal Home', icon: Home, end: true },
      { to: '/ai-insights', label: 'AI Behavior Insights', icon: BrainCircuit, highlight: true },
    ],
  },
  {
    label: 'Academics & Exams',
    items: [
      { to: '/courses', label: 'Courses & Subjects', icon: BookOpen },
      { to: '/records', label: 'Academic Records', icon: ClipboardCheck },
      { to: '/exams', label: 'Exams & Results', icon: Award },
    ],
  },
  {
    label: 'Student Hub',
    items: [
      { to: '/profile', label: 'Student Profile & ID', icon: UserCheck },
      { to: '/documents', label: 'Documents & Certs', icon: FileText },
      { to: '/services', label: 'Campus Services', icon: HeadphonesIcon },
      { to: '/notices', label: 'Notices & Blog', icon: Newspaper },
    ],
  },
]

export default function Layout() {
  const { profile, aiInsights, lastTrackedToast, dbStatus } = usePortal()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [notifOpen, setNotifOpen] = useState(false)
  const navigate = useNavigate()

  const handleQuickSearch = (e) => {
    e.preventDefault()
    const q = searchQuery.trim().toLowerCase()
    if (!q) return
    if (q.includes('exam') || q.includes('result') || q.includes('fee')) navigate('/exams')
    else if (q.includes('att') || q.includes('grade') || q.includes('mark')) navigate('/records')
    else if (q.includes('doc') || q.includes('cert') || q.includes('bonafide')) navigate('/documents')
    else if (q.includes('serv') || q.includes('hostel') || q.includes('wifi')) navigate('/services')
    else if (q.includes('ai') || q.includes('behav') || q.includes('insight')) navigate('/ai-insights')
    else if (q.includes('prof') || q.includes('id')) navigate('/profile')
    else if (q.includes('notic') || q.includes('blog')) navigate('/notices')
    else navigate('/courses')
    setSearchQuery('')
  }

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-slate-900 flex flex-col">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-[#0f243d] text-slate-100 transition-transform duration-200 lg:static lg:translate-x-0 no-print ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Brand */}
          <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300 ring-1 ring-blue-400/30">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-bold tracking-tight text-white">Meridian University</p>
                <p className="text-[11px] font-medium text-blue-200/80">Student Portal v2.5</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-1 text-slate-300 hover:bg-white/10 lg:hidden"
              aria-label="Close navigation"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Student Compact Card */}
          <div className="mx-4 mt-4 rounded-xl border border-white/10 bg-white/5 p-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-bold text-white">
                PK
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{profile.displayName}</p>
                <p className="truncate font-mono text-[11px] text-blue-200/80">{profile.rollNo}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-slate-300">
              <span>Sem {profile.currentSemester} • CSE</span>
              <span className="font-mono font-semibold text-emerald-300">CGPA {profile.cgpa}</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
            {NAV_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {group.label}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        onClick={() => setSidebarOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                            isActive
                              ? 'bg-blue-600 text-white shadow-sm'
                              : 'text-slate-300 hover:bg-white/10 hover:text-white'
                          }`
                        }
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span>{item.label}</span>
                        </span>
                        {item.highlight && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-200">
                            <Sparkles className="h-2.5 w-2.5" />
                            {aiInsights.engagementScore}
                          </span>
                        )}
                      </NavLink>
                    )
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* Live AI Telemetry Widget */}
          <div className="m-4 rounded-xl border border-blue-400/20 bg-blue-500/10 p-3.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-blue-200">
                <Activity className="h-3.5 w-3.5 text-emerald-400" />
                AI Behavior Engine
              </span>
              <span className="font-mono text-[11px] text-blue-100">
                {aiInsights.totalEvents} events
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
              Tracking Subject Visits, Timetable, Materials, Attendance, Results & Services.
            </p>
            <button
              type="button"
              onClick={() => {
                navigate('/ai-insights')
                setSidebarOpen(false)
              }}
              className="mt-2.5 w-full rounded-lg bg-white/10 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              Open AI Dashboard
            </button>
          </div>
        </aside>

        {/* Main Content Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Responsive Sticky Header */}
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm sm:px-6 no-print">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>

              <form onSubmit={handleQuickSearch} className="relative hidden sm:block sm:w-80 md:w-96">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search courses, exams, attendance, docs..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </form>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* MongoDB Status Pill */}
              <span
                title={`Database: ${dbStatus.dbName}`}
                className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold lg:inline-flex ${
                  dbStatus.connected
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : 'border-amber-200 bg-amber-50 text-amber-700'
                }`}
              >
                <Database className="h-3 w-3" />
                {dbStatus.connected ? 'MongoDB Connected' : 'Local Mode'}
              </span>

              {/* Live AI Pill */}
              <button
                type="button"
                onClick={() => navigate('/ai-insights')}
                className="hidden items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 md:inline-flex"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                AI Score: {aiInsights.engagementScore}/100
              </button>

              {/* Notifications Popover */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((prev) => !prev)}
                  className="relative rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50"
                  aria-label="Notifications"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
                    <div className="mb-2 flex items-center justify-between">
                      <p className="text-sm font-bold text-slate-900">Recent Campus Alerts</p>
                      <button
                        type="button"
                        onClick={() => {
                          setNotifOpen(false)
                          navigate('/notices')
                        }}
                        className="text-xs font-semibold text-blue-600 hover:underline"
                      >
                        View all
                      </button>
                    </div>
                    <div className="space-y-2.5">
                      {NOTICES_DATA.slice(0, 3).map((n) => (
                        <div
                          key={n.id}
                          onClick={() => {
                            setNotifOpen(false)
                            navigate('/notices')
                          }}
                          className="cursor-pointer rounded-xl border border-slate-100 bg-slate-50 p-2.5 transition hover:border-blue-200 hover:bg-blue-50/40"
                        >
                          <p className="text-xs font-semibold text-slate-800">{n.title}</p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {n.department} • {n.date}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile Quick Chip */}
              <button
                type="button"
                onClick={() => navigate('/profile')}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-left transition hover:bg-slate-50"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                  PK
                </div>
                <div className="hidden sm:block">
                  <p className="text-xs font-semibold leading-tight text-slate-900">
                    {profile.displayName}
                  </p>
                  <p className="text-[11px] leading-tight text-slate-500">
                    Sem {profile.currentSemester} • {profile.section.split(' ')[0]}
                  </p>
                </div>
              </button>
            </div>
          </header>

          {/* Subtle Live AI Telemetry Toast */}
          {lastTrackedToast && (
            <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/95 px-4 py-2.5 text-xs text-white shadow-lg no-print">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <div>
                <p className="font-semibold text-emerald-300">AI Telemetry Logged</p>
                <p className="max-w-xs truncate text-slate-200">{lastTrackedToast.label}</p>
              </div>
            </div>
          )}

          {/* Page Outlet */}
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <Outlet />
          </main>

          {/* University Portal Footer */}
          <footer className="border-t border-slate-200 bg-white px-6 py-5 text-xs text-slate-500 no-print">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <span className="font-semibold text-slate-700">
                  Meridian University of Technology
                </span>{' '}
                — Unified Student Academic Portal • Assigned to{' '}
                <span className="font-semibold text-slate-700">{profile.name}</span>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <NavLink to="/courses" className="hover:text-blue-600">
                  Timetable
                </NavLink>
                <NavLink to="/exams" className="hover:text-blue-600">
                  Exam Cell
                </NavLink>
                <NavLink to="/documents" className="hover:text-blue-600">
                  Certificates
                </NavLink>
                <NavLink to="/services" className="hover:text-blue-600">
                  Helpdesk
                </NavLink>
                <NavLink to="/ai-insights" className="font-semibold text-indigo-600 hover:underline">
                  AI Behavior Insights
                </NavLink>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  )
}
