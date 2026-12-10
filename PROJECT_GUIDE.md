# University Student Portal — Complete Application Guide

**Project:** Project 19 — University Student Portal  
**Assigned Student:** PRINCE KUMAR (`MUT-2024-CS-0419`)  
**Institution (Simulated):** Meridian University of Technology (MUT)  
**Scope:** Frontend-Only Single Page Application (React.js)

---

## 1. About This Application

The **University Student Portal** is an interactive, frontend-only React web application designed to centralize a university student's daily academic, administrative, examination, document, and campus-service workflows inside one unified interface.

In addition to standard student portal screens, the application includes a **Frontend AI Student Behavior Analysis Engine** that observes simulated and real user interactions across the portal—such as visiting subjects, checking timetables, opening study materials, inspecting attendance, viewing exam results, and submitting campus service requests—to generate live engagement scores, personalized academic insights, and tailored recommendations.

### Project Directory Structure

```text
University Student portal/
├── index.html                  # Root HTML document & Google Fonts (Inter, Plus Jakarta Sans, JetBrains Mono)
├── package.json                # Dependencies, scripts, and Rollup WASM override
├── tailwind.config.js          # Tailwind CSS theme configuration
├── postcss.config.js           # PostCSS plugin setup
├── vite.config.js              # Vite + React plugin configuration
├── README.md                   # Quick-start overview
├── PROJECT_GUIDE.md            # Complete application documentation (this file)
└── src/
    ├── main.jsx                # React root entry point
    ├── App.jsx                 # React Router configuration for all 9 pages
    ├── index.css               # Global Tailwind directives & print/scrollbar styles
    ├── data/
    │   └── universityData.js   # Seeded courses, timetable, results, exams, fees, docs, notices & events
    ├── context/
    │   └── PortalContext.jsx   # Global state, localStorage persistence & live AI telemetry tracking
    ├── utils/
    │   └── aiAnalyzer.js       # Deterministic AI behavior analysis & recommendation engine
    ├── components/
    │   ├── Layout.jsx          # Persistent sidebar, sticky header, quick search, alerts & footer
    │   └── UI.jsx              # Reusable Card, Badge, Modal, ProgressBar, PageBanner, SectionHeader
    └── pages/
        ├── HomePage.jsx        # 1. Student Portal Home Page (/)
        ├── CoursesPage.jsx     # 2. Courses & Subjects Page (/courses)
        ├── ProfilePage.jsx     # 3. Student Profile Page (/profile)
        ├── RecordsPage.jsx     # 4. Academic Records & Attendance Page (/records)
        ├── ExamsPage.jsx       # 5. Examination & Results Page (/exams)
        ├── AIDashboardPage.jsx # 6. AI Student Behavior / Recommendation Dashboard (/ai-insights)
        ├── DocumentsPage.jsx   # 7. Documents & Certificates Page (/documents)
        ├── ServicesPage.jsx    # 8. Campus Services & Requests Page (/services)
        └── NoticesPage.jsx     # 9. University Notices & Blog Page (/notices)
```

---

## 2. Technologies Used & Why They Were Chosen

| Technology / Package | Version | What It Does | Why It Is Used |
| :--- | :--- | :--- | :--- |
| **React (`react`, `react-dom`)** | `^19.1.0` | Component-based UI library | Matches the project requirement (`React.js`), cleanly separating reusable UI primitives (`Card`, `Modal`, `Badge`) from page-level workflows and reactive state. |
| **React Router (`react-router-dom`)** | `^7.6.1` | Client-side URL routing | Enables instant, zero-reload navigation across all 9 main pages (`/`, `/courses`, `/profile`, `/records`, `/exams`, `/ai-insights`, `/documents`, `/services`, `/notices`) while preserving shared telemetry state. |
| **Vite (`vite`, `@vitejs/plugin-react`)** | `^6.3.5` | Development server & production bundler | Provides fast Hot Module Replacement (HMR) during development and optimized static bundle output (`dist/`) for deployment. |
| **Tailwind CSS (`tailwindcss`, `postcss`, `autoprefixer`)** | `^3.4.17` | Utility-first CSS framework | Builds a clean, responsive desktop/mobile layout rapidly without CSS naming collisions, and runs in pure JavaScript without native `.node` binary dependencies. |
| **Rollup WASM (`@rollup/wasm-node`)** | `^4.41.0` | WebAssembly bundler engine | Configured via npm `overrides` so `vite build` runs cleanly on Windows systems where Application Control policies block unsigned native `.node` addon binaries. |
| **Lucide React (`lucide-react`)** | `^0.511.0` | Vector icon library | Supplies crisp, consistent academic and UI icons across navigation, cards, modals, and telemetry badges. |
| **Browser `localStorage` API** | Built-in | Client-side persistent storage | Saves profile edits, exam registrations, fee payments, uploaded documents, service tickets, assignment statuses, and AI behavior events across browser refreshes without needing a backend database. |

---

## 3. How the Application Works Internally

### A. Centralized State & Persistence (`PortalContext.jsx`)
The entire app is wrapped in `PortalProvider` (`src/context/PortalContext.jsx`). On startup, it loads saved state from browser `localStorage` (falling back to realistic baseline records from `src/data/universityData.js` if none exist yet):
- `mut_portal_profile_v1` — Editable student contact, hostel, bio, and skill tags.
- `mut_portal_events_v1` — Up to 80 recent interaction telemetry events (`subject_visit`, `timetable_view`, `material_access`, `attendance_check`, `result_view`, `service_request`, `document_download`, `exam_register`, `notice_read`).
- `mut_portal_exams_v1` — Registration status (`Registered` vs `Pending Registration`) for Semester 5 exams.
- `mut_portal_fees_v1` — Tuition, hostel, lab, and exam fee ledger with generated receipt numbers.
- `mut_portal_services_v1` — Submitted campus-service tickets and multi-step progress timelines.
- `mut_portal_documents_v1` — Verification statuses and newly uploaded student documents.
- `mut_portal_assignments_v1` — Pending/in-progress/submitted assignment statuses.

Every mutation automatically updates React state, persists to `localStorage`, and triggers `trackEvent(...)`, which logs the interaction and displays a brief bottom-right **AI Telemetry Logged** toast notification.

### B. Frontend AI Behavior Analysis Engine (`aiAnalyzer.js`)
Whenever `behaviorEvents`, `serviceRequests`, or `documents` change, `PortalContext` runs `analyzeStudentBehavior(...)` inside `useMemo` to compute live intelligence without any external API:

1. **6-Stage Interaction Funnel Tracking:**  
   Counts events across `Subject Visit → Timetable View → Study Material Access → Attendance Check → Result View → Service Request`.
2. **Student-Engagement Indicator (`0–100`):**  
   Calculated dynamically from three weighted signals:
   - **Interaction Volume** (up to 40 pts from total logged events)
   - **Journey Diversity** (up to 35 pts from how many of the 6 funnel stages are active)
   - **Study Depth** (up to 25 pts from study material opens & subject visits)  
   Assigns an engagement tier: *Developing Momentum* (`<60`), *Consistent Academic Explorer* (`60–79`), or *Highly Engaged Strategist* (`80+`).
3. **Pattern & Affinity Extraction:**  
   - **Frequently Accessed Subjects:** Ranks subjects by weighted score (`material_access` weighted 2x, `subject_visit` / `attendance_check` weighted 1x).
   - **Study-Interest Patterns:** Computes percentage share across academic domains (e.g., *AI & Data Science*, *Web & Software Eng*, *Systems & Data*, *Theory & Algorithms*).
   - **Peak Activity Window:** Buckets event timestamps into *Morning*, *Afternoon*, and *Evening*.
   - **Frequently Used Student Services:** Aggregates service requests, document downloads, and ticket categories.
4. **Actionable Insights & Recommendations:**  
   Cross-references telemetry against course attendance (`<75%` threshold alerts for `CS-502` and `CS-505`), upcoming exam deadlines, and document flags (`Action Required`) to generate **Personalized Academic Insights**, **Recommended Learning Resources**, and **Suggested Campus Services**.

---

## 4. All Features & How to Use Each One

### Global Navigation & Quick Tools (`Layout.jsx`)
- **Sidebar Navigation:** Grouped into *Overview*, *Academics & Exams*, and *Student Hub*. On mobile/tablet screens, tap the top-left menu button to open the drawer.
- **Quick Search Bar (Top Header):** Type keywords like `exam`, `attendance`, `doc`, `hostel`, `ai`, `profile`, or `notice` and press **Enter** to jump straight to that module.
- **AI Score Pill (Top Header):** Shows your live `AI Score: XX/100` and navigates directly to `/ai-insights`.
- **Notifications Bell:** Click the bell icon to preview the latest university circulars and jump to `/notices`.

---

### Page 1: Student Portal Home (`/`)
- **What it shows:** Hero academic banner (`CGPA`, `Attendance %`, `Credits Earned`, `AI Engagement`), SGPA progression bars (`S1–S4`), Exam & Fee readiness cards, top AI insight card, 8 **Quick-Access Portal Modules**, pinned notices, upcoming events, and a Sem 5 attendance watch.
- **How to use it:** Use the hero buttons (`Explore Sem 5 Courses`, `View AI Behavior Insights`) or any of the 8 module cards to jump directly into the corresponding workflow.

---

### Page 2: Courses & Subjects (`/courses`)
- **Filtering Subjects:** Use the search bar, **Semester** pills (`Sem 5`, `Sem 4`, `Sem 3`, `All Semesters`), and **Type** dropdown (`Core`, `Elective`, `Lab`) to narrow down courses.
- **Inspecting a Subject & Opening Study Materials:**
  1. Click **Open Subject** on any course card (logs a `subject_visit` event).
  2. Review attendance, internal marks, projected grade, and syllabus overview inside the modal.
  3. Click **Open Resource** next to any PDF, Notebook, Lab Manual, or Practice Set (logs a `material_access` event and confirms access).
- **Viewing Weekly Timetable:** Click the **Weekly Timetable** toggle in the top-right banner (logs `timetable_view`), switch day tabs (`Mon–Sat`) to inspect individual slots, and view the full-week summary table below.

---

### Page 3: Student Profile & Digital ID (`/profile`)
- **Editing Contact & Residence Info:** Click **Edit Section** on *Personal Contact & Residence Details*, update mobile number, personal email, hostel room, guardian phone, or address, then click **Save** (persists to `localStorage`).
- **Editing Bio & Technical Skills:** Click **Edit Bio & Skills**, edit your academic bio or comma-separated skills list, and click **Save**.
- **Digital Student ID Card:** Click **Back** / **Front** on the ID card widget to flip between the RFID front pass and the QR verification/emergency back side. Click **Print Profile / ID** in the top banner to print.

---

### Page 4: Academic Records & Attendance (`/records`)
- **Checking Attendance & Recovery Simulation:**
  1. Click any row in the **Semester 5 Subject-Wise Attendance** table (logs `attendance_check` and selects that course in the planner).
  2. Drag the **Attendance Recovery Planner** slider (`+0` to `+12` consecutive lectures) to see whether attending upcoming classes lifts that subject above the mandatory `75%` threshold.
- **Viewing Marks & Grades:** Click `Sem 5` for current internal marks and projected grades, or `Sem 1`–`Sem 4` for full published internal + external marks and SGPA breakdowns.
- **Submitting Assignments:** In the **Continuous Evaluation & Assignment Tracker**, click **Mark Submitted** on any pending or in-progress assignment to record submission and update telemetry.

---

### Page 5: Examinations, Registration, Fees & Results (`/exams`)
- **Exam Schedule Tab:** View dates, times, exam halls, seat numbers, and registration status for all Semester 5 theory, practical, and project jury exams.
- **Exam Registration Tab:** Check pending courses (`CS-503`, `CS-505`), confirm the declaration checkbox, and click **Confirm Exam Registration** to mark them `Registered` (logs `exam_register`).
- **Fee Status Tab:** Review paid receipts and click **Pay Now** on any `Pending` fee (such as the Sem 5 Examination Fee) to simulate payment and generate an instant receipt number (`RCPT-XXXXX`).
- **Official Results & Grades Tab:** Switch between `Sem 1–4` grade cards (logs `result_view`) and click **Print** if needed.
- **Hall Ticket Preview:** Click **Preview Hall Ticket** in the top-right banner to view all registered papers on a printable provisional admit card.

---

### Page 6: AI Behavior & Recommendation Dashboard (`/ai-insights`)
- **Testing & Demonstrating Live AI Tracking:**
  - Click **+ Simulate** on any of the 6 pipeline stages (*Subject Visit*, *Timetable View*, *Study Material Access*, *Attendance Check*, *Result View*, *Service Request*) or click **Simulate Study Event** in the top banner to inject live interactions and watch the **Student-Engagement Indicator**, **Insights**, **Subject Rankings**, and **Telemetry Log** update immediately.
- **Exploring Insights & Recommendations:**
  - Review **Personalized Academic Insights** and click their action links to jump directly to the relevant fix (e.g., Recovery Calculator or Exam Registration).
  - Inspect **Frequently Accessed Subjects**, **Study-Interest Patterns**, and **Frequently Used Student Services**.
  - Launch curated items under **Recommended Learning Resources** or **Suggested Campus Services**.
- **Filtering & Resetting Telemetry:** Use the dropdown on the **Live Interaction Telemetry Log** to filter by event type, or click **Reset Baseline** in the top banner to restore initial seeded events.

---

### Page 7: Documents & Certificates (`/documents`)
- **Filtering Records:** Use the `All`, `Verified`, `Under Review`, and `Action Required` filter pills.
- **Previewing & Downloading Certificates:**
  1. Click **Preview** on any document (e.g., *Bonafide Student Certificate* or *Semester 1–4 Official Grade Transcript*) to inspect the formatted certificate modal.
  2. Click **Download** (or **Download Verified Copy** inside the modal) to download a verified text record and log a `document_download` event.
- **Uploading / Re-Uploading Documents:** Click **Upload Document** (or **Re-Upload** on an `Action Required` item like the Medical Fitness Form), enter the document title and category, and click **Submit Upload** to add it to the vault as `Under Review`.

---

### Page 8: Campus Services & Requests (`/services`)
- **Submitting a Request:**
  1. Pick a service from either the **Service Type** dropdown or the **Quick Service Directory** cards (automatically sets the assigned department).
  2. Choose a **Priority** (`Normal`, `High`, `Urgent`), enter details in **Request Details / Purpose**, and click **Submit Campus Request** (logs `service_request`).
- **Tracking Request Status:** Filter existing tickets (`All`, `Submitted`, `Under Review`, `Completed`) and review the 3-step timeline stepper on each ticket card.

---

### Page 9: University Notices & Blog (`/notices`)
- **Searching & Filtering Notices:** Search by keyword or filter by `All`, `Examinations`, `Academic`, `Campus Events`, and `Placements`.
- **Reading Campus Blog Articles:** Click **Read** on any blog card under *Meridian Campus Blog & Study Guides* to open the full article modal (logs `notice_read`).

---

## 5. Running & Building the Project

Open a terminal inside `C:\Users\Prince Suthar\Desktop\University Student portal` and run:

```bash
# 1. Install dependencies (first time only)
npm install

# 2. Start local development server (opens at http://localhost:5173)
npm run dev

# 3. Build optimized production bundle into dist/
npm run build

# 4. Preview the production build locally
npm run preview
```

> **Resetting Demo Data:** All edits and simulated telemetry are saved in browser `localStorage` under `mut_portal_*` keys. To reset everything back to default values, clear site data in your browser DevTools (`Application → Local Storage → Clear`) or click **Reset Baseline** on `/ai-insights` to reset only AI telemetry.
