import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileText,
  GraduationCap,
  ShieldCheck,
  Upload,
} from 'lucide-react'
import { usePortal } from '../context/PortalContext'
import { Badge, Card, Modal, PageBanner, SectionHeader } from '../components/UI'

export default function DocumentsPage() {
  const { profile, documents, uploadDocument, trackEvent } = usePortal()
  const [previewDoc, setPreviewDoc] = useState(null)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [docName, setDocName] = useState('')
  const [docCategory, setDocCategory] = useState('Health & Hostel')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredDocs =
    statusFilter === 'All'
      ? documents
      : documents.filter((d) => d.status === statusFilter)

  const handleDownloadDocument = (doc) => {
    const content = [
      'MERIDIAN UNIVERSITY OF TECHNOLOGY',
      'OFFICIAL DIGITAL STUDENT RECORD',
      '==========================================',
      `Document Title : ${doc.name}`,
      `Certificate ID : ${doc.certCode || doc.id}`,
      `Student Name   : ${profile.name}`,
      `Roll Number    : ${profile.rollNo}`,
      `Enrollment ID  : ${profile.enrollmentId}`,
      `Program        : ${profile.program}`,
      `Semester       : Semester ${profile.currentSemester} (CGPA ${profile.cgpa})`,
      `Issued By      : ${doc.issuer}`,
      `Status         : ${doc.status}`,
      `Generated On   : ${new Date().toLocaleDateString()}`,
      '==========================================',
      'Digitally verified via Meridian Student Portal.',
    ].join('\n')

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${doc.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`
    link.click()
    URL.revokeObjectURL(url)

    trackEvent({
      type: 'document_download',
      label: `Downloaded ${doc.name}`,
      category: 'Certificates & Records',
      target: doc.name,
    })
  }

  const handleUploadSubmit = (e) => {
    e.preventDefault()
    if (!docName.trim()) return
    uploadDocument({
      name: docName.trim(),
      category: docCategory,
      fileSize: '680 KB',
    })
    setDocName('')
    setUploadOpen(false)
  }

  return (
    <div className="space-y-6">
      <PageBanner
        badge={<Badge tone="violet">Document Vault & Certificates</Badge>}
        title="Documents & Certificates"
        subtitle="Check verification status of admission records, upload pending KYC forms, and preview or download official certificates."
        rightContent={
          <button
            type="button"
            onClick={() => setUploadOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            <Upload className="h-4 w-4" />
            Upload Document
          </button>
        }
      />

      {/* Status Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Verified Records</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-emerald-600">
            {documents.filter((d) => d.status === 'Verified').length}
          </p>
        </Card>
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Under Review</span>
            <Clock className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-amber-600">
            {documents.filter((d) => d.status === 'Under Review').length}
          </p>
        </Card>
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Action Required</span>
            <AlertCircle className="h-4 w-4 text-rose-600" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-rose-600">
            {documents.filter((d) => d.status === 'Action Required').length}
          </p>
        </Card>
      </div>

      {/* Document Repository */}
      <Card className="p-6">
        <SectionHeader
          title="Student Document Verification & Downloads"
          subtitle="Filter records by verification status"
          action={
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Verified', 'Under Review', 'Action Required'].map((st) => (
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

        <div className="mt-5 space-y-3">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-slate-100 p-2.5 text-slate-700">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-900">{doc.name}</h3>
                    <Badge
                      tone={
                        doc.status === 'Verified'
                          ? 'emerald'
                          : doc.status === 'Under Review'
                            ? 'amber'
                            : 'rose'
                      }
                    >
                      {doc.status}
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {doc.category} • {doc.issuer} • {doc.format} ({doc.size}) • {doc.uploadedOn}
                  </p>
                  {doc.note && (
                    <p className="mt-1 text-xs font-medium text-rose-600">{doc.note}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewDoc(doc)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview
                </button>
                {doc.status === 'Verified' && (
                  <button
                    type="button"
                    onClick={() => handleDownloadDocument(doc)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                )}
                {doc.status === 'Action Required' && (
                  <button
                    type="button"
                    onClick={() => {
                      setDocName(doc.name)
                      setDocCategory(doc.category)
                      setUploadOpen(true)
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Re-Upload
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Official Certificate Preview Modal */}
      <Modal
        open={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        title="Official Document Preview"
        subtitle={previewDoc ? `${previewDoc.category} • ${previewDoc.issuer}` : ''}
      >
        {previewDoc && (
          <div className="space-y-4">
            <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-7 w-7 text-blue-700" />
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      MERIDIAN UNIVERSITY OF TECHNOLOGY
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Office of the Registrar & Controller of Examinations
                    </p>
                  </div>
                </div>
                <Badge tone={previewDoc.status === 'Verified' ? 'emerald' : 'amber'}>
                  <ShieldCheck className="h-3 w-3" /> {previewDoc.status}
                </Badge>
              </div>

              <div className="mt-5 space-y-3 text-sm text-slate-700">
                <h4 className="text-center text-base font-bold uppercase tracking-wide text-slate-900">
                  {previewDoc.name}
                </h4>
                <p className="leading-relaxed">
                  This is to certify that <span className="font-bold text-slate-900">{profile.name}</span>{' '}
                  (Roll No: <span className="font-mono font-semibold">{profile.rollNo}</span>,
                  Enrollment ID: <span className="font-mono">{profile.enrollmentId}</span>) is a
                  bonafide full-time undergraduate student in{' '}
                  <span className="font-semibold">{profile.program}</span>, currently enrolled in{' '}
                  <span className="font-semibold">Semester {profile.currentSemester}</span> (Batch{' '}
                  {profile.batch}) with a cumulative CGPA of{' '}
                  <span className="font-mono font-bold">{profile.cgpa}</span>.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500">
                <span>Ref: {previewDoc.certCode || previewDoc.id}</span>
                <span>Digitally Verified • {previewDoc.uploadedOn}</span>
              </div>
            </div>

            {previewDoc.status === 'Verified' && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => handleDownloadDocument(previewDoc)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Verified Copy
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Upload Modal */}
      <Modal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title="Upload Student Document for Verification"
        subtitle="Files are queued for Registrar / Health Center digital review"
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleUploadSubmit} className="space-y-4">
          <label className="block text-xs font-semibold text-slate-700">
            Document Title
            <input
              type="text"
              required
              value={docName}
              onChange={(e) => setDocName(e.target.value)}
              placeholder="e.g. Updated Medical Fitness Form"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal focus:border-blue-500 focus:outline-none"
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Document Category
            <select
              value={docCategory}
              onChange={(e) => setDocCategory(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal focus:border-blue-500 focus:outline-none"
            >
              <option>Health & Hostel</option>
              <option>Admission Verification</option>
              <option>Placement & Training</option>
              <option>Official Certificate</option>
            </select>
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setUploadOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
            >
              Submit Upload
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
