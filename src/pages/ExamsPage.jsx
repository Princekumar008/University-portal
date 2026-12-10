import { useState } from 'react'
import {
  Award,
  Calendar,
  CheckCircle2,
  CreditCard,
  Download,
  FileCheck,
  MapPin,
  Printer,
  Receipt,
} from 'lucide-react'
import { usePortal } from '../context/PortalContext'
import { NOTICES_DATA, SEMESTER_RESULTS } from '../data/universityData'
import { Badge, Card, Modal, PageBanner } from '../components/UI'

export default function ExamsPage() {
  const {
    profile,
    examSchedule,
    registerExams,
    feeLedger,
    payFee,
    trackEvent,
  } = usePortal()

  const [activeTab, setActiveTab] = useState('schedule') // 'schedule' | 'register' | 'fees' | 'results'
  const [selectedExamIds, setSelectedExamIds] = useState(
    examSchedule.filter((e) => e.status !== 'Registered').map((e) => e.id)
  )
  const [declarationAccepted, setDeclarationAccepted] = useState(true)
  const [selectedResultSem, setSelectedResultSem] = useState(4)
  const [admitCardOpen, setAdmitCardOpen] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState('')

  const pendingExams = examSchedule.filter((e) => e.status !== 'Registered')
  const pendingFeeTotal = feeLedger
    .filter((f) => f.status === 'Pending')
    .reduce((sum, f) => sum + f.amount, 0)

  const toggleExamSelection = (id) => {
    setSelectedExamIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleCompleteRegistration = () => {
    if (!selectedExamIds.length || !declarationAccepted) return
    registerExams(selectedExamIds)
    setSelectedExamIds([])
  }

  const handleViewResultsTab = () => {
    setActiveTab('results')
    trackEvent({
      type: 'result_view',
      label: `Viewed Official Semester ${selectedResultSem} Results & Grade Card`,
      category: 'Examinations',
      target: `Sem ${selectedResultSem} Results`,
    })
  }

  const handlePayFee = (feeId) => {
    const receipt = payFee(feeId)
    setPaymentSuccess(`Payment successful! Receipt ${receipt} generated and linked to your ledger.`)
  }

  const activeResult =
    SEMESTER_RESULTS.find((r) => r.semester === selectedResultSem) || SEMESTER_RESULTS[0]

  return (
    <div className="space-y-6">
      <PageBanner
        badge={<Badge tone="amber">Controller of Examinations</Badge>}
        title="Examinations, Registration, Fees & Results"
        subtitle="Check exam schedule & seating, register pending papers, settle university fees, and inspect official grade cards."
        rightContent={
          <button
            type="button"
            onClick={() => setAdmitCardOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            <FileCheck className="h-4 w-4" />
            Preview Hall Ticket
          </button>
        }
      />

      {/* Sub-navigation tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'schedule', label: 'Exam Schedule' },
          { id: 'register', label: `Exam Registration (${pendingExams.length} Pending)` },
          { id: 'fees', label: `Fee Status ${pendingFeeTotal > 0 ? `(₹${pendingFeeTotal})` : '(Clear)'}` },
          { id: 'results', label: 'Official Results & Grades' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => (tab.id === 'results' ? handleViewResultsTab() : setActiveTab(tab.id))}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white shadow-xs'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'schedule' && (
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="p-5 lg:col-span-2">
            <h2 className="text-base font-bold text-slate-900">
              Fall 2026 End-Semester Exam Timetable
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Arrive 20 minutes prior with your Digital/Physical University ID Card.
            </p>
            <div className="mt-4 space-y-3">
              {examSchedule.map((ex) => (
                <div
                  key={ex.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-blue-700">{ex.code}</span>
                      <Badge tone={ex.status === 'Registered' ? 'emerald' : 'amber'}>
                        {ex.status}
                      </Badge>
                      <Badge tone="slate">{ex.examType}</Badge>
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold text-slate-900">{ex.subject}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" /> {ex.hall}
                      </span>
                      <span className="font-mono font-semibold text-slate-700">{ex.seat}</span>
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="inline-flex items-center gap-1 font-mono text-xs font-bold text-slate-900">
                      <Calendar className="h-3.5 w-3.5 text-blue-600" />
                      {ex.date}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{ex.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-sm font-bold text-slate-900">Exam Cell Notices</h3>
            <div className="mt-3 space-y-3">
              {NOTICES_DATA.filter((n) => n.category === 'Examinations' || n.category === 'Academic').map(
                (n) => (
                  <div key={n.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                    <Badge tone="rose">{n.category}</Badge>
                    <p className="mt-2 text-xs font-bold text-slate-900">{n.title}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{n.summary}</p>
                  </div>
                )
              )}
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'register' && (
        <Card className="p-6">
          <h2 className="text-lg font-bold text-slate-900">
            Semester 5 End-Sem Examination Registration
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Select pending courses to register for December 2026 examinations.
          </p>

          {pendingExams.length === 0 ? (
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm font-semibold text-emerald-800">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              All Semester 5 examination papers are registered! You can preview your Hall Ticket above.
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              <div className="space-y-2.5">
                {pendingExams.map((ex) => {
                  const checked = selectedExamIds.includes(ex.id)
                  return (
                    <label
                      key={ex.id}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition ${
                        checked
                          ? 'border-blue-400 bg-blue-50/40'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleExamSelection(ex.id)}
                          className="h-4 w-4 accent-blue-600"
                        />
                        <div>
                          <p className="font-mono text-xs font-bold text-blue-700">{ex.code}</p>
                          <p className="text-sm font-bold text-slate-900">{ex.subject}</p>
                          <p className="text-xs text-slate-500">
                            {ex.date} • {ex.time}
                          </p>
                        </div>
                      </div>
                      <Badge tone="amber">Pending</Badge>
                    </label>
                  )
                })}
              </div>

              <label className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={declarationAccepted}
                  onChange={(e) => setDeclarationAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-blue-600"
                />
                <span>
                  I confirm my subject codes, attendance compliance status, and examination hall
                  regulations for Meridian University Fall 2026 examinations.
                </span>
              </label>

              <button
                type="button"
                disabled={!selectedExamIds.length || !declarationAccepted}
                onClick={handleCompleteRegistration}
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Confirm Exam Registration ({selectedExamIds.length} Selected)
              </button>
            </div>
          )}
        </Card>
      )}

      {activeTab === 'fees' && (
        <Card className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">University Fee Status & Ledger</h2>
              <p className="text-xs text-slate-500">
                Academic Year 2026–27 • Tuition, Hostel, Lab & Examination Fees
              </p>
            </div>
            <Badge tone={pendingFeeTotal > 0 ? 'amber' : 'emerald'}>
              {pendingFeeTotal > 0 ? `Pending Dues: ₹${pendingFeeTotal.toLocaleString()}` : 'All Dues Paid'}
            </Badge>
          </div>

          {paymentSuccess && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              {paymentSuccess}
            </div>
          )}

          <div className="mt-4 space-y-3">
            {feeLedger.map((fee) => (
              <div
                key={fee.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-500">{fee.id}</span>
                    <Badge tone={fee.status === 'Paid' ? 'emerald' : 'amber'}>{fee.status}</Badge>
                  </div>
                  <p className="mt-1 text-sm font-bold text-slate-900">{fee.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {fee.status === 'Paid'
                      ? `Paid on ${fee.paidOn} • Receipt ${fee.receiptNo}`
                      : `Due by ${fee.dueDate}`}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-mono text-lg font-extrabold text-slate-900">
                    ₹{fee.amount.toLocaleString()}
                  </span>
                  {fee.status === 'Pending' ? (
                    <button
                      type="button"
                      onClick={() => handlePayFee(fee.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                    >
                      <CreditCard className="h-3.5 w-3.5" />
                      Pay Now
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                      <Receipt className="h-3.5 w-3.5" />
                      {fee.receiptNo}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'results' && (
        <Card className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-emerald-600" />
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Official Semester Grade Card
                </h2>
                <p className="text-xs text-slate-500">
                  Published by Controller of Examinations • {profile.rollNo}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {SEMESTER_RESULTS.map((r) => (
                <button
                  key={r.semester}
                  type="button"
                  onClick={() => {
                    setSelectedResultSem(r.semester)
                    trackEvent({
                      type: 'result_view',
                      label: `Reviewed Semester ${r.semester} Grade Card (SGPA ${r.sgpa})`,
                      category: 'Examinations',
                      target: `Sem ${r.semester} Results`,
                    })
                  }}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    selectedResultSem === r.semester
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Sem {r.semester}
                </button>
              ))}
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Printer className="h-3.5 w-3.5" /> Print
              </button>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="text-[11px] text-slate-500">Term</p>
              <p className="mt-0.5 text-sm font-bold text-slate-900">{activeResult.term}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="text-[11px] text-slate-500">Semester SGPA</p>
              <p className="mt-0.5 font-mono text-lg font-extrabold text-emerald-600">
                {activeResult.sgpa}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="text-[11px] text-slate-500">Credits Earned</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-slate-900">
                {activeResult.credits}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="text-[11px] text-slate-500">Cumulative CGPA</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-blue-700">{profile.cgpa}</p>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 pr-4 font-semibold">Subject Code</th>
                  <th className="py-2.5 pr-4 font-semibold">Course Title</th>
                  <th className="py-2.5 pr-4 font-semibold">Credits</th>
                  <th className="py-2.5 pr-4 font-semibold">Internal + External</th>
                  <th className="py-2.5 pr-4 font-semibold">Total</th>
                  <th className="py-2.5 font-semibold">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeResult.subjects.map((sub) => (
                  <tr key={sub.code} className="hover:bg-slate-50">
                    <td className="py-3 pr-4 font-mono font-bold text-blue-700">{sub.code}</td>
                    <td className="py-3 pr-4 font-semibold text-slate-900">{sub.name}</td>
                    <td className="py-3 pr-4 font-mono">{sub.credits}</td>
                    <td className="py-3 pr-4 font-mono text-slate-600">
                      {sub.internal} + {sub.external}
                    </td>
                    <td className="py-3 pr-4 font-mono font-bold text-slate-900">{sub.total}</td>
                    <td className="py-3">
                      <Badge tone={sub.grade === 'O' || sub.grade === 'A+' ? 'emerald' : 'blue'}>
                        {sub.grade}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Hall Ticket Preview Modal */}
      <Modal
        open={admitCardOpen}
        onClose={() => setAdmitCardOpen(false)}
        title="End-Semester Examination Hall Ticket"
        subtitle="Meridian University of Technology — Fall 2026"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-900 p-4 text-white">
            <div>
              <p className="text-sm font-bold">{profile.name}</p>
              <p className="font-mono text-xs text-blue-200">
                {profile.rollNo} • {profile.program}
              </p>
            </div>
            <Badge tone="emerald">Provisional Admit Card</Badge>
          </div>

          <div className="space-y-2">
            {examSchedule
              .filter((e) => e.status === 'Registered')
              .map((ex) => (
                <div
                  key={ex.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-xs"
                >
                  <div>
                    <p className="font-mono font-bold text-blue-700">{ex.code}</p>
                    <p className="font-semibold text-slate-900">{ex.subject}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-semibold">{ex.date}</p>
                    <p className="text-slate-500">
                      {ex.hall} ({ex.seat})
                    </p>
                  </div>
                </div>
              ))}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
            >
              <Download className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
