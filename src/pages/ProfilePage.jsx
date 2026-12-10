import { useState } from 'react'
import {
  CheckCircle2,
  Edit3,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Printer,
  QrCode,
  RotateCw,
  Save,
  ShieldCheck,
  User,
  X,
} from 'lucide-react'
import { usePortal } from '../context/PortalContext'
import { Badge, Card, PageBanner } from '../components/UI'

export default function ProfilePage() {
  const { profile, updateProfile, documents, trackEvent } = usePortal()
  const [editingSection, setEditingSection] = useState(null) // 'contact' | 'academic' | null
  const [formState, setFormState] = useState(profile)
  const [saveMessage, setSaveMessage] = useState('')
  const [idFlipped, setIdFlipped] = useState(false)

  const startEdit = (section) => {
    setFormState(profile)
    setEditingSection(section)
    setSaveMessage('')
  }

  const handleSave = (section) => {
    updateProfile({
      phone: formState.phone,
      personalEmail: formState.personalEmail,
      address: formState.address,
      hostelBlock: formState.hostelBlock,
      guardianPhone: formState.guardianPhone,
      bio: formState.bio,
      skills:
        typeof formState.skills === 'string'
          ? formState.skills
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : formState.skills,
    })
    setEditingSection(null)
    setSaveMessage(`Updated ${section} details and synced to student profile.`)
    trackEvent({
      type: 'service_request',
      label: `Updated Student Profile (${section} section)`,
      category: 'Profile & Identity',
      target: 'Student Profile',
    })
  }

  const verifiedDocs = documents.filter((d) => d.status === 'Verified').length

  return (
    <div className="space-y-6">
      <PageBanner
        badge={<Badge tone="indigo">Identity & Academic Record</Badge>}
        title="Student Profile & Digital ID Card"
        subtitle="Review official university enrollment records, edit personal contact details, and preview your Smart ID card."
        rightContent={
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Printer className="h-4 w-4" />
            Print Profile / ID
          </button>
        }
      />

      {saveMessage && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {saveMessage}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left 2 Columns: Personal + Editable Sections */}
        <div className="space-y-6 lg:col-span-2">
          {/* Official Academic Information (Read-Only Registrar Data) */}
          <Card className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-900 to-blue-700 text-lg font-extrabold text-white">
                  PK
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-slate-900">{profile.name}</h2>
                    <Badge tone="emerald">
                      <ShieldCheck className="h-3 w-3" /> Active Student
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-500">
                    {profile.program} • {profile.department}
                  </p>
                </div>
              </div>
              <span className="rounded-xl bg-slate-100 px-3 py-1.5 font-mono text-xs font-semibold text-slate-700">
                {profile.rollNo}
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="text-[11px] font-medium text-slate-500">Enrollment ID</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900">
                  {profile.enrollmentId}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500">Batch & Track</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {profile.batch} • {profile.section}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500">Current Semester</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  Semester {profile.currentSemester} (CGPA {profile.cgpa})
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500">Faculty Advisor</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {profile.academicAdvisor}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500">Date of Birth / Blood Group</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {profile.dob} • {profile.bloodGroup}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500">University Email</p>
                <p className="mt-0.5 break-all text-sm font-semibold text-blue-700">
                  {profile.email}
                </p>
              </div>
            </div>
          </Card>

          {/* Editable Contact & Residence Section */}
          <Card className="p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Personal Contact & Residence Details
                </h3>
                <p className="text-xs text-slate-500">
                  Keep phone, personal email, hostel, and guardian emergency details up to date
                </p>
              </div>
              {editingSection !== 'contact' ? (
                <button
                  type="button"
                  onClick={() => startEdit('contact')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit Section
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingSection(null)}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <X className="h-3.5 w-3.5" /> Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSave('contact')}
                    className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    <Save className="h-3.5 w-3.5" /> Save
                  </button>
                </div>
              )}
            </div>

            {editingSection === 'contact' ? (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Mobile Number
                  <input
                    type="text"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal focus:border-blue-500 focus:outline-none"
                  />
                </label>
                <label className="block text-xs font-semibold text-slate-700">
                  Personal Email
                  <input
                    type="email"
                    value={formState.personalEmail}
                    onChange={(e) => setFormState({ ...formState, personalEmail: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal focus:border-blue-500 focus:outline-none"
                  />
                </label>
                <label className="block text-xs font-semibold text-slate-700">
                  Hostel / Room Allocation
                  <input
                    type="text"
                    value={formState.hostelBlock}
                    onChange={(e) => setFormState({ ...formState, hostelBlock: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal focus:border-blue-500 focus:outline-none"
                  />
                </label>
                <label className="block text-xs font-semibold text-slate-700">
                  Guardian Phone ({profile.guardianName})
                  <input
                    type="text"
                    value={formState.guardianPhone}
                    onChange={(e) => setFormState({ ...formState, guardianPhone: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal focus:border-blue-500 focus:outline-none"
                  />
                </label>
                <label className="block text-xs font-semibold text-slate-700 sm:col-span-2">
                  Permanent Address
                  <input
                    type="text"
                    value={formState.address}
                    onChange={(e) => setFormState({ ...formState, address: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal focus:border-blue-500 focus:outline-none"
                  />
                </label>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-[11px] text-slate-500">Student Mobile</p>
                    <p className="text-sm font-semibold text-slate-900">{profile.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-[11px] text-slate-500">Personal Email</p>
                    <p className="text-sm font-semibold text-slate-900">{profile.personalEmail}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <User className="mt-0.5 h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-[11px] text-slate-500">
                      Guardian ({profile.guardianRelation})
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {profile.guardianName} • {profile.guardianPhone}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-[11px] text-slate-500">Campus Hostel</p>
                    <p className="text-sm font-semibold text-slate-900">{profile.hostelBlock}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:col-span-2">
                  <MapPin className="mt-0.5 h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-[11px] text-slate-500">Permanent Address</p>
                    <p className="text-sm font-semibold text-slate-900">{profile.address}</p>
                  </div>
                </div>
              </div>
            )}
          </Card>

          {/* Editable Academic Bio & Skills Section */}
          <Card className="p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Academic Bio, Skills & Career Interests
                </h3>
                <p className="text-xs text-slate-500">
                  Used by Placement Cell and AI Recommendation Engine
                </p>
              </div>
              {editingSection !== 'academic' ? (
                <button
                  type="button"
                  onClick={() => {
                    setFormState({
                      ...profile,
                      skills: profile.skills.join(', '),
                    })
                    setEditingSection('academic')
                    setSaveMessage('')
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit Bio & Skills
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingSection(null)}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <X className="h-3.5 w-3.5" /> Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSave('academic bio')}
                    className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    <Save className="h-3.5 w-3.5" /> Save
                  </button>
                </div>
              )}
            </div>

            {editingSection === 'academic' ? (
              <div className="mt-4 space-y-4">
                <label className="block text-xs font-semibold text-slate-700">
                  Academic Bio
                  <textarea
                    rows={3}
                    value={formState.bio}
                    onChange={(e) => setFormState({ ...formState, bio: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 p-3 text-sm font-normal focus:border-blue-500 focus:outline-none"
                  />
                </label>
                <label className="block text-xs font-semibold text-slate-700">
                  Technical Skills (comma separated)
                  <input
                    type="text"
                    value={formState.skills}
                    onChange={(e) => setFormState({ ...formState, skills: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal focus:border-blue-500 focus:outline-none"
                  />
                </label>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <p className="text-sm leading-relaxed text-slate-700">{profile.bio}</p>
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Verified Technical Skills
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map((skill) => (
                      <Badge key={skill} tone="blue">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Right Column: Interactive Digital Student ID Card Preview */}
        <div className="space-y-6">
          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">Digital Student ID Card</h3>
                <p className="text-xs text-slate-500">Campus RFID & Library Access Pass</p>
              </div>
              <button
                type="button"
                onClick={() => setIdFlipped((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
              >
                <RotateCw className="h-3.5 w-3.5" />
                {idFlipped ? 'Front' : 'Back'}
              </button>
            </div>

            {!idFlipped ? (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#0f243d] via-[#173961] to-[#1e40af] text-white shadow-lg">
                <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-blue-300" />
                    <div>
                      <p className="text-xs font-bold tracking-wide uppercase">
                        Meridian University
                      </p>
                      <p className="text-[10px] text-blue-200">Student Identity Card</p>
                    </div>
                  </div>
                  <span className="rounded-md bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold text-emerald-200">
                    VALID
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-xl border border-white/25 bg-white/10 text-xl font-extrabold tracking-tight">
                      PK
                      <span className="mt-1 text-[9px] font-medium text-blue-200">2024–28</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-base font-extrabold tracking-wide">{profile.name}</p>
                      <p className="mt-0.5 font-mono text-xs text-blue-200">{profile.rollNo}</p>
                      <p className="mt-1 text-xs text-slate-200">B.Tech CSE • Sem {profile.currentSemester}</p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-4 text-[11px]">
                    <div>
                      <p className="text-blue-200/80">Enrollment ID</p>
                      <p className="font-mono font-semibold">{profile.enrollmentId}</p>
                    </div>
                    <div>
                      <p className="text-blue-200/80">Valid Upto</p>
                      <p className="font-semibold">{profile.validUpto}</p>
                    </div>
                    <div>
                      <p className="text-blue-200/80">Blood Group</p>
                      <p className="font-semibold">{profile.bloodGroup}</p>
                    </div>
                    <div>
                      <p className="text-blue-200/80">Hostel</p>
                      <p className="truncate font-semibold">Aryabhatta B-314</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-slate-100 shadow-lg">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
                    Verification & Emergency Info
                  </p>
                  <QrCode className="h-5 w-5 text-blue-300" />
                </div>
                <div className="mt-4 flex items-center justify-center rounded-xl bg-white p-4 text-slate-900">
                  <div className="text-center">
                    <QrCode className="mx-auto h-20 w-20 text-slate-900" />
                    <p className="mt-1 font-mono text-[11px] font-bold tracking-widest">
                      {profile.enrollmentId}
                    </p>
                  </div>
                </div>
                <div className="mt-4 space-y-1.5 text-[11px] text-slate-300">
                  <p>
                    <span className="font-semibold text-white">Guardian:</span> {profile.guardianName} (
                    {profile.guardianPhone})
                  </p>
                  <p>
                    <span className="font-semibold text-white">Campus Security:</span> +91 11-4092-9911
                  </p>
                  <p className="text-[10px] text-slate-400">
                    If found, please return to the Office of Student Affairs, Meridian University.
                  </p>
                </div>
              </div>
            )}
          </Card>

          <Card className="p-5">
            <h3 className="text-sm font-bold text-slate-900">KYC & Document Compliance</h3>
            <p className="mt-1 text-xs text-slate-500">
              {verifiedDocs} of {documents.length} university records verified.
            </p>
            <div className="mt-3 space-y-2">
              {documents.slice(0, 4).map((doc) => (
                <div key={doc.id} className="flex items-center justify-between text-xs">
                  <span className="truncate pr-2 text-slate-700">{doc.name}</span>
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
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
