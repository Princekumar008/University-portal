import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Activity,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Clock,
  Compass,
  Flame,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { usePortal } from '../context/PortalContext'
import { Badge, Card, PageBanner, ProgressBar, SectionHeader } from '../components/UI'

export default function AIDashboardPage() {
  const {
    aiInsights,
    behaviorEvents,
    trackEvent,
    resetBehaviorTelemetry,
    courses,
  } = usePortal()
  const navigate = useNavigate()
  const [eventFilter, setEventFilter] = useState('All')

  const simulateFunnelStep = (stepKey) => {
    const sampleCourse = courses[Math.floor(Math.random() * 5)]
    const map = {
      subject_visit: {
        type: 'subject_visit',
        label: `Simulated Subject Visit: ${sampleCourse.name} (${sampleCourse.code})`,
        subjectCode: sampleCourse.code,
        subjectName: sampleCourse.name,
        category: sampleCourse.category,
        target: sampleCourse.code,
      },
      timetable_view: {
        type: 'timetable_view',
        label: 'Simulated Timetable View: Inspected Weekly Class Grid',
        category: 'Schedule',
        target: 'Weekly Timetable',
      },
      material_access: {
        type: 'material_access',
        label: `Simulated Study Material Access: ${sampleCourse.code} Lecture Notes`,
        subjectCode: sampleCourse.code,
        subjectName: sampleCourse.name,
        category: sampleCourse.category,
        target: `${sampleCourse.code} Notes`,
      },
      attendance_check: {
        type: 'attendance_check',
        label: `Simulated Attendance Check: ${sampleCourse.code} Standing`,
        subjectCode: sampleCourse.code,
        subjectName: sampleCourse.name,
        category: sampleCourse.category,
        target: `${sampleCourse.code} Attendance`,
      },
      result_view: {
        type: 'result_view',
        label: 'Simulated Result View: Inspected Sem 4 SGPA & Grade Card',
        category: 'Examinations',
        target: 'Sem 4 Results',
      },
      service_request: {
        type: 'service_request',
        label: 'Simulated Service Request: Bonafide / Library Support',
        category: 'Certificates & Records',
        target: 'Campus Service Desk',
      },
    }
    trackEvent(map[stepKey])
  }

  const maxSubjectScore = Math.max(
    1,
    ...aiInsights.frequentlyAccessedSubjects.map((s) => s.totalScore)
  )

  const filteredEvents =
    eventFilter === 'All'
      ? behaviorEvents
      : behaviorEvents.filter((ev) => ev.type === eventFilter)

  return (
    <div className="space-y-6">
      <PageBanner
        badge={
          <Badge tone="indigo">
            <BrainCircuit className="h-3.5 w-3.5" />
            Task 5 • Frontend AI Behavior Analysis Engine
          </Badge>
        }
        title="AI Student Behavior & Recommendation Dashboard"
        subtitle="Real-time frontend heuristic analysis of subject visits, timetable views, study materials, attendance checks, results & campus services."
        rightContent={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => simulateFunnelStep('material_access')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              <Play className="h-3.5 w-3.5" />
              Simulate Study Event
            </button>
            <button
              type="button"
              onClick={resetBehaviorTelemetry}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Baseline
            </button>
          </div>
        }
      />

      {/* Top KPI Strip: Student-Engagement Indicator & Activity Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-indigo-200 bg-gradient-to-br from-indigo-950 via-slate-900 to-blue-900 p-5 text-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-200">
              Student-Engagement Indicator
            </span>
            <Flame className="h-4 w-4 text-amber-300" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-mono text-4xl font-extrabold">{aiInsights.engagementScore}</span>
            <span className="text-sm text-blue-200">/ 100</span>
          </div>
          <p className="mt-1.5 text-xs font-semibold text-emerald-300">
            {aiInsights.engagementTier}
          </p>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-2 rounded-full bg-emerald-400 transition-all duration-500"
              style={{ width: `${aiInsights.engagementScore}%` }}
            />
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Academic Activity Summary
            </span>
            <Activity className="h-4 w-4 text-blue-600" />
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-slate-900">
            {aiInsights.totalEvents}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Tracked interactions across {aiInsights.activeFunnelStages}/6 journey stages
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Dominant Study Interest
            </span>
            <Compass className="h-4 w-4 text-violet-600" />
          </div>
          <p className="mt-2 text-lg font-extrabold text-slate-900">
            {aiInsights.studyInterestPatterns[0]?.pattern || 'AI & Data Science'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {aiInsights.studyInterestPatterns[0]?.share || 0}% share of tracked academic focus
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Peak Activity Window
            </span>
            <Clock className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">{aiInsights.peakTime}</p>
          <p className="mt-1 text-xs text-slate-500">
            Morning: {aiInsights.timeBucketMap.Morning} • Afternoon:{' '}
            {aiInsights.timeBucketMap.Afternoon} • Evening: {aiInsights.timeBucketMap.Evening}
          </p>
        </Card>
      </div>

      {/* Interaction Pipeline: Subject Visit -> Timetable -> Materials -> Attendance -> Result -> Service */}
      <Card className="p-6">
        <SectionHeader
          title="Simulated Frontend Interaction Pipeline"
          subtitle="Click any stage below to simulate a real-time event and watch AI insights recalculate"
        />
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {aiInsights.funnelData.map((step, idx) => (
            <div key={step.key} className="relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-slate-400">
                    0{idx + 1}
                  </span>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: step.color }}
                  />
                </div>
                <p className="mt-2 text-xs font-bold text-slate-900">{step.label}</p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                  {step.count}
                </p>
              </div>
              <button
                type="button"
                onClick={() => simulateFunnelStep(step.key)}
                className="mt-3 w-full rounded-lg border border-slate-200 bg-white py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
              >
                + Simulate
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Personalized Academic Insights */}
      <div className="space-y-3">
        <SectionHeader
          title="Personalized Academic Insights"
          subtitle="Synthesized from your live subject visits, attendance standing, exam deadlines, and document checks"
        />
        <div className="grid gap-4 md:grid-cols-2">
          {aiInsights.personalizedInsights.map((insight) => (
            <Card key={insight.id} className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between">
                  <Badge tone={insight.tone}>{insight.badge}</Badge>
                  <Sparkles className="h-4 w-4 text-indigo-500" />
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">{insight.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{insight.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate(insight.actionPath)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"
              >
                {insight.actionLabel} <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </Card>
          ))}
        </div>
      </div>

      {/* Frequently Accessed Subjects + Study-Interest Patterns + Frequently Used Services */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-blue-600" />
            <h3 className="text-sm font-bold text-slate-900">Frequently Accessed Subjects</h3>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">Weighted by visits + material opens</p>
          <div className="mt-4 space-y-3.5">
            {aiInsights.frequentlyAccessedSubjects.map((sub) => (
              <div key={sub.code} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">
                    <span className="font-mono text-blue-700">{sub.code}</span> • {sub.name}
                  </span>
                  <span className="font-mono font-bold text-slate-700">
                    {sub.visits}v / {sub.materials}m
                  </span>
                </div>
                <ProgressBar
                  value={(sub.totalScore / maxSubjectScore) * 100}
                  color="bg-blue-600"
                  height="h-2"
                />
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-violet-600" />
            <h3 className="text-sm font-bold text-slate-900">Study-Interest Patterns</h3>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">Domain concentration across activity</p>
          <div className="mt-4 space-y-3.5">
            {aiInsights.studyInterestPatterns.map((item) => (
              <div key={item.pattern} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">{item.pattern}</span>
                  <span className="font-mono font-bold text-violet-700">{item.share}%</span>
                </div>
                <ProgressBar value={item.share} color="bg-violet-600" height="h-2" />
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-slate-900">Frequently Used Student Services</h3>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">Campus requests & digital tools</p>
          <div className="mt-4 space-y-2.5">
            {aiInsights.frequentlyUsedServices.map((svc) => (
              <div
                key={svc.name}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs"
              >
                <span className="truncate pr-2 font-semibold text-slate-800">{svc.name}</span>
                <Badge tone="emerald">{svc.count} uses</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recommended Learning Resources & Suggested Campus Services */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <SectionHeader
            title="Recommended Learning Resources"
            subtitle="Curated from your top visited subjects and attendance alerts"
          />
          <div className="mt-4 space-y-3">
            {aiInsights.recommendedResources.map((rec) => (
              <div
                key={rec.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <Badge tone="blue">{rec.subject}</Badge>
                    <Badge tone="slate">{rec.type}</Badge>
                    <span className="text-[11px] text-slate-400">{rec.duration}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-slate-900">{rec.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{rec.reason}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    trackEvent({
                      type: 'material_access',
                      label: `Opened AI Recommended Resource: ${rec.title}`,
                      subjectCode: rec.subject,
                      category: 'AI Recommendation',
                      target: rec.title,
                    })
                    navigate(rec.targetPath)
                  }}
                  className="shrink-0 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  Open
                </button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <SectionHeader
            title="Suggested Campus Services"
            subtitle="Proactive support actions triggered by your behavior patterns"
          />
          <div className="mt-4 space-y-3">
            {aiInsights.suggestedServices.map((srv) => (
              <div
                key={srv.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <Badge
                    tone={
                      srv.priority === 'High Priority'
                        ? 'rose'
                        : srv.priority === 'Recommended'
                          ? 'amber'
                          : 'indigo'
                    }
                  >
                    {srv.priority}
                  </Badge>
                  <p className="mt-1.5 text-sm font-bold text-slate-900">{srv.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{srv.trigger}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(srv.path)}
                  className="shrink-0 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Launch
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Live Event Telemetry Stream */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Live Interaction Telemetry Log ({filteredEvents.length})
            </h2>
            <p className="text-xs text-slate-500">
              Every action across the portal feeds this frontend behavior stream
            </p>
          </div>
          <select
            value={eventFilter}
            onChange={(e) => setEventFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
          >
            <option value="All">All Event Types</option>
            <option value="subject_visit">Subject Visits</option>
            <option value="timetable_view">Timetable Views</option>
            <option value="material_access">Study Material Access</option>
            <option value="attendance_check">Attendance Checks</option>
            <option value="result_view">Result Views</option>
            <option value="service_request">Service Requests</option>
          </select>
        </div>

        <div className="mt-4 max-h-80 space-y-2 overflow-y-auto pr-1">
          {filteredEvents.slice(0, 20).map((ev) => (
            <div
              key={ev.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-xs"
            >
              <div className="flex items-center gap-2.5">
                <Badge tone="blue">{ev.type.replace('_', ' ')}</Badge>
                <span className="font-medium text-slate-800">{ev.label}</span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                {new Date(ev.timestamp).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
