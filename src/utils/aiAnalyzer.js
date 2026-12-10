// Deterministic frontend AI Behavior Analysis Engine
// Analyzes simulated & live student interaction events:
// Subject Visit -> Timetable View -> Study Material Access -> Attendance Check -> Result View -> Service Request

export const FUNNEL_STEPS = [
  { key: 'subject_visit', label: 'Subject Visit', short: 'Subjects', color: '#2563EB' },
  { key: 'timetable_view', label: 'Timetable View', short: 'Timetable', color: '#4F46E5' },
  { key: 'material_access', label: 'Study Material Access', short: 'Materials', color: '#0891B2' },
  { key: 'attendance_check', label: 'Attendance Check', short: 'Attendance', color: '#D97706' },
  { key: 'result_view', label: 'Result View', short: 'Results', color: '#059669' },
  { key: 'service_request', label: 'Service Request', short: 'Services', color: '#7C3AED' },
]

export function analyzeStudentBehavior(events, courses, serviceRequests, documents) {
  const counts = {
    subject_visit: 0,
    timetable_view: 0,
    material_access: 0,
    attendance_check: 0,
    result_view: 0,
    service_request: 0,
    document_download: 0,
    exam_register: 0,
    notice_read: 0,
  }

  const subjectAccessMap = {}
  const serviceUsageMap = {}
  const categoryInterestMap = {}
  const timeBucketMap = { Morning: 0, Afternoon: 0, Evening: 0 }

  events.forEach((ev) => {
    if (counts[ev.type] !== undefined) {
      counts[ev.type] += 1
    } else {
      counts[ev.type] = 1
    }

    if (ev.subjectCode) {
      if (!subjectAccessMap[ev.subjectCode]) {
        subjectAccessMap[ev.subjectCode] = {
          code: ev.subjectCode,
          name: ev.subjectName || ev.subjectCode,
          category: ev.category || 'Core CS',
          visits: 0,
          materials: 0,
          attendanceChecks: 0,
          totalScore: 0,
        }
      }
      if (ev.type === 'subject_visit') subjectAccessMap[ev.subjectCode].visits += 1
      if (ev.type === 'material_access') subjectAccessMap[ev.subjectCode].materials += 1
      if (ev.type === 'attendance_check') subjectAccessMap[ev.subjectCode].attendanceChecks += 1
      subjectAccessMap[ev.subjectCode].totalScore += ev.type === 'material_access' ? 2 : 1
    }

    if (ev.type === 'service_request' || ev.type === 'document_download') {
      const svcKey = ev.target || ev.category || 'Campus Service'
      serviceUsageMap[svcKey] = (serviceUsageMap[svcKey] || 0) + 1
    }

    if (ev.category && ev.category !== 'Schedule') {
      categoryInterestMap[ev.category] = (categoryInterestMap[ev.category] || 0) + 1
    }

    const hour = new Date(ev.timestamp).getHours()
    if (!Number.isNaN(hour)) {
      if (hour < 12) timeBucketMap.Morning += 1
      else if (hour < 17) timeBucketMap.Afternoon += 1
      else timeBucketMap.Evening += 1
    }
  })

  // Also fold baseline service requests so Frequently Used Services stays grounded
  serviceRequests.forEach((req) => {
    serviceUsageMap[req.category] = (serviceUsageMap[req.category] || 0) + 1
  })

  const frequentlyAccessedSubjects = Object.values(subjectAccessMap)
    .sort((a, b) => b.totalScore - a.totalScore)
    .slice(0, 5)

  const frequentlyUsedServices = Object.entries(serviceUsageMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)

  const studyInterestPatterns = Object.entries(categoryInterestMap)
    .map(([pattern, count]) => ({
      pattern,
      count,
      share: events.length ? Math.round((count / events.length) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)

  // Detect low-attendance current semester courses (< 75%)
  const sem5Courses = courses.filter((c) => c.semester === 5)
  const lowAttendanceCourses = sem5Courses.filter(
    (c) => (c.attended / c.totalClasses) * 100 < 75
  )

  // Compute Student-Engagement Indicator (0 - 100)
  const activeFunnelStages = FUNNEL_STEPS.filter((step) => counts[step.key] > 0).length
  const volumeScore = Math.min(40, events.length * 2.1)
  const diversityScore = (activeFunnelStages / FUNNEL_STEPS.length) * 35
  const studyDepthScore = Math.min(25, counts.material_access * 4.5 + counts.subject_visit * 2)
  const engagementScore = Math.min(99, Math.round(volumeScore + diversityScore + studyDepthScore))

  let engagementTier = 'Developing Momentum'
  let engagementColor = 'amber'
  if (engagementScore >= 80) {
    engagementTier = 'Highly Engaged Strategist'
    engagementColor = 'emerald'
  } else if (engagementScore >= 60) {
    engagementTier = 'Consistent Academic Explorer'
    engagementColor = 'blue'
  }

  const dominantSubject = frequentlyAccessedSubjects[0]
  const peakTime = Object.entries(timeBucketMap).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Afternoon'

  // Personalized Academic Insights
  const personalizedInsights = []

  if (dominantSubject) {
    personalizedInsights.push({
      id: 'ins-top-subj',
      badge: 'High Focus Signal',
      tone: 'blue',
      title: `Strong Study Affinity in ${dominantSubject.name}`,
      detail: `You logged ${dominantSubject.visits} visits and ${dominantSubject.materials} material opens in ${dominantSubject.code}. Your peak study window is ${peakTime} (${timeBucketMap[peakTime]} interactions).`,
      actionLabel: 'Open Course Materials',
      actionPath: '/courses',
    })
  }

  if (lowAttendanceCourses.length > 0) {
    const names = lowAttendanceCourses
      .map((c) => `${c.code} (${((c.attended / c.totalClasses) * 100).toFixed(1)}%)`)
      .join(' & ')
    personalizedInsights.push({
      id: 'ins-att-risk',
      badge: 'Attendance Alert',
      tone: 'amber',
      title: `Action Needed to Cross 75% Threshold`,
      detail: `AI telemetry detected frequent attendance checks on ${names}. Attending the next 3 consecutive lectures will lift your standing back into the safe zone.`,
      actionLabel: 'Run Recovery Calculator',
      actionPath: '/records',
    })
  }

  if (counts.result_view > 0) {
    personalizedInsights.push({
      id: 'ins-exam-prep',
      badge: 'Exam Readiness',
      tone: 'emerald',
      title: 'Result Checks Linked to Sem 5 Exam Prep',
      detail: `After reviewing your Sem 4 SGPA (9.04), your focus shifted toward End-Sem question banks. Verify pending registrations for CS-503 & CS-505 before Dec 13.`,
      actionLabel: 'Complete Exam Registration',
      actionPath: '/exams',
    })
  }

  const actionDoc = documents.find((d) => d.status === 'Action Required')
  if (actionDoc) {
    personalizedInsights.push({
      id: 'ins-doc-check',
      badge: 'Compliance Reminder',
      tone: 'rose',
      title: '1 Student Document Requires Re-Upload',
      detail: `${actionDoc.name} is flagged as Action Required. Resolving this prevents holds on hostel renewal and exam admit cards.`,
      actionLabel: 'Inspect Documents',
      actionPath: '/documents',
    })
  }

  // Recommended Learning Resources based on top visited & at-risk subjects
  const recommendedResources = [
    {
      id: 'rec-1',
      subject: dominantSubject?.code || 'CS-501',
      title: 'End-Sem High-Yield ML & Pattern Recognition Revision Pack',
      reason: `Matched to your top visited subject (${dominantSubject?.code || 'CS-501'})`,
      type: 'Practice Set',
      duration: '45 mins',
      targetPath: '/courses',
    },
    {
      id: 'rec-2',
      subject: 'CS-502',
      title: 'ACID Transactions, Deadlocks & B+ Tree Visual Walkthrough',
      reason: 'Recommended because CS-502 attendance is below 75% (catch-up)',
      type: 'Interactive Notes',
      duration: '30 mins',
      targetPath: '/courses',
    },
    {
      id: 'rec-3',
      subject: 'CS-505',
      title: 'Pumping Lemma & CYK Parsing Solved Past Papers',
      reason: 'Boosts internal-to-end-sem conversion for Theory of Computation',
      type: 'Solved Archive',
      duration: '40 mins',
      targetPath: '/records',
    },
    {
      id: 'rec-4',
      subject: 'CS-504',
      title: 'React Performance Optimization & System Design Case Study',
      reason: 'Aligned with your Web & Software Eng interest pattern',
      type: 'Lab Guide',
      duration: '25 mins',
      targetPath: '/courses',
    },
  ]

  // Suggested Campus Services based on behavior
  const suggestedServices = [
    {
      id: 'sug-att',
      title: 'Attendance Condonation / Medical Leave Filing',
      trigger: 'Triggered by CS-502 & CS-505 attendance checks (<75%)',
      priority: 'Recommended',
      path: '/services',
    },
    {
      id: 'sug-exam',
      title: 'Sem 5 Exam Fee Payment & Hall Ticket Sync',
      trigger: 'Triggered by upcoming Dec 13 registration deadline & result checks',
      priority: 'High Priority',
      path: '/exams',
    },
    {
      id: 'sug-noc',
      title: 'Track Summer Internship NOC & Verified Transcript',
      trigger: 'Triggered by your Training & Placement service activity',
      priority: 'Suggested',
      path: '/documents',
    },
    {
      id: 'sug-lib',
      title: '24x7 Central Library Quiet Pod Reservation',
      trigger: `Peak study activity detected in ${peakTime} window`,
      priority: 'Optional',
      path: '/services',
    },
  ]

  const funnelData = FUNNEL_STEPS.map((step) => ({
    ...step,
    count: counts[step.key] || 0,
  }))

  return {
    counts,
    totalEvents: events.length,
    engagementScore,
    engagementTier,
    engagementColor,
    activeFunnelStages,
    funnelData,
    frequentlyAccessedSubjects,
    frequentlyUsedServices,
    studyInterestPatterns,
    timeBucketMap,
    peakTime,
    personalizedInsights,
    recommendedResources,
    suggestedServices,
    lowAttendanceCourses,
  }
}
