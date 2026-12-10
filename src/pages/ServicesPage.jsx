import { useState } from 'react'
import {
  CheckCircle2,
  Clock,
  HeadphonesIcon,
  Plus,
  Send,
} from 'lucide-react'
import { usePortal } from '../context/PortalContext'
import { CAMPUS_SERVICE_CATALOG } from '../data/universityData'
import { Badge, Card, PageBanner, SectionHeader } from '../components/UI'

export default function ServicesPage() {
  const { serviceRequests, submitServiceRequest } = usePortal()
  const [selectedService, setSelectedService] = useState(CAMPUS_SERVICE_CATALOG[0].title)
  const [selectedCategory, setSelectedCategory] = useState(CAMPUS_SERVICE_CATALOG[0].category)
  const [priority, setPriority] = useState('Normal')
  const [notes, setNotes] = useState('')
  const [submittedBanner, setSubmittedBanner] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const handleSelectCatalogItem = (item) => {
    setSelectedService(item.title)
    setSelectedCategory(item.category)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!notes.trim()) return
    const created = submitServiceRequest({
      service: selectedService,
      category: selectedCategory,
      priority,
      notes: notes.trim(),
    })
    setSubmittedBanner(`Request ${created.id} submitted to ${created.assignedTo}.`)
    setNotes('')
  }

  const filteredRequests =
    statusFilter === 'All'
      ? serviceRequests
      : serviceRequests.filter((r) => r.status === statusFilter)

  return (
    <div className="space-y-6">
      <PageBanner
        badge={<Badge tone="blue">Student Helpdesk & Workflow Tracker</Badge>}
        title="Campus Services & Requests"
        subtitle="Submit certificate, hostel, IT, library, or attendance requests and track approval progress in real time."
      />

      {submittedBanner && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {submittedBanner}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Service Catalog & Submission Form */}
        <div className="space-y-6 lg:col-span-1">
          <Card className="p-5">
            <div className="flex items-center gap-2">
              <Plus className="h-4 w-4 text-blue-600" />
              <h2 className="text-base font-bold text-slate-900">New Service Request</h2>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              <label className="block text-xs font-semibold text-slate-700">
                Service Type
                <select
                  value={selectedService}
                  onChange={(e) => {
                    const found = CAMPUS_SERVICE_CATALOG.find((c) => c.title === e.target.value)
                    if (found) handleSelectCatalogItem(found)
                  }}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
                >
                  {CAMPUS_SERVICE_CATALOG.map((item) => (
                    <option key={item.id} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500">Department</p>
                  <p className="mt-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700">
                    {selectedCategory}
                  </p>
                </div>
                <label className="block text-[11px] font-semibold text-slate-500">
                  Priority
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
                  >
                    <option>Normal</option>
                    <option>High</option>
                    <option>Urgent</option>
                  </select>
                </label>
              </div>

              <label className="block text-xs font-semibold text-slate-700">
                Request Details / Purpose
                <textarea
                  rows={3}
                  required
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe your request, room number, dates, or certificate purpose..."
                  className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-xs font-normal focus:border-blue-500 focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                <Send className="h-3.5 w-3.5" />
                Submit Campus Request
              </button>
            </form>
          </Card>

          <Card className="p-5">
            <h3 className="text-sm font-bold text-slate-900">Quick Service Directory</h3>
            <div className="mt-3 space-y-2">
              {CAMPUS_SERVICE_CATALOG.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectCatalogItem(item)}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    selectedService === item.title
                      ? 'border-blue-400 bg-blue-50/50'
                      : 'border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{item.title}</span>
                    <span className="text-[10px] font-semibold text-blue-700">ETA {item.eta}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">{item.desc}</p>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Active Request Status Tracker */}
        <Card className="p-6 lg:col-span-2">
          <SectionHeader
            title={`Request Status Tracker (${filteredRequests.length})`}
            subtitle="Live progress across Registrar, T&P, Hostel, and IT Service desks"
            action={
              <div className="flex flex-wrap gap-1.5">
                {['All', 'Submitted', 'Under Review', 'Completed'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      statusFilter === st
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            }
          />

          <div className="mt-5 space-y-4">
            {filteredRequests.map((req) => (
              <div
                key={req.id}
                className="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-200"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-blue-700">{req.id}</span>
                      <Badge
                        tone={
                          req.status === 'Completed'
                            ? 'emerald'
                            : req.status === 'Under Review'
                              ? 'amber'
                              : 'blue'
                        }
                      >
                        {req.status}
                      </Badge>
                      <Badge tone="slate">{req.category}</Badge>
                    </div>
                    <h3 className="mt-2 text-sm font-bold text-slate-900">{req.service}</h3>
                    <p className="mt-1 text-xs text-slate-600">{req.notes}</p>
                  </div>
                  <div className="text-right text-xs text-slate-500">
                    <p className="font-semibold text-slate-700">{req.assignedTo}</p>
                    <p className="font-mono text-[11px]">{req.submittedOn}</p>
                  </div>
                </div>

                {/* Progress Stepper */}
                <div className="mt-4 grid gap-2 border-t border-slate-100 pt-4 sm:grid-cols-3">
                  {req.timeline.map((step, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs ${
                        step.done
                          ? 'bg-emerald-50 text-emerald-800'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {step.done ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <Clock className="h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <div>
                        <p className="font-semibold">{step.label}</p>
                        <p className="text-[10px]">{step.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {filteredRequests.length === 0 && (
              <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-500">
                <HeadphonesIcon className="mx-auto mb-2 h-6 w-6 text-slate-400" />
                No campus service requests match this filter.
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
