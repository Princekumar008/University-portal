# University-portal

**Project 19 — University Student Portal (React.js + MongoDB + Vercel Ready)**  
**Assigned Student:** PRINCE KUMAR (`MUT-2024-CS-0419`)

## Implemented Development Tasks

1. **Student Portal Home & Academic Overview UI (`/`)**  
   Responsive header & sidebar, student profile summary, academic highlights (CGPA, SGPA trend, credits, exam & fee status), announcements, upcoming events, quick-access modules, notices preview, and footer.
2. **Courses, Subjects & Academic Records Interface (`/courses`, `/records`)**  
   Semester & type filters, subject cards with syllabus & downloadable study materials, interactive weekly timetable, attendance summary with recovery calculator, internal/semester marks & grades, and assignment submission tracker.
3. **Student Profile & Document Management (`/profile`, `/documents`)**  
   Official personal & academic records, inline editable contact & bio/skills sections, interactive flippable Digital Student ID Card, document verification status interface, upload modal, printable certificate previews, and file downloads.
4. **Examination & Campus Services Flow (`/exams`, `/services`)**  
   End-Sem examination schedule & seating, interactive exam registration checklist, Hall Ticket preview, fee ledger & simulated payment receipts, official grade card viewer, campus-service request catalog, and timeline status tracker.
5. **AI — Student Behavior Analysis (`/ai-insights`)**  
   Live behavior-tracking engine monitoring `Subject Visit -> Timetable View -> Study Material Access -> Attendance Check -> Result View -> Service Request`, computing a Student-Engagement Indicator, personalized academic insights, frequently accessed subjects, frequently used services, study-interest patterns, recommended learning resources, and suggested campus services.

## Run Locally (Frontend + MongoDB Backend)

```bash
npm install
npm run dev:full
```

- Frontend: `http://localhost:5173`
- Backend API: `http://127.0.0.1:5000`
- Local MongoDB Compass URI: `mongodb://127.0.0.1:27017/university_student_portal`

## Deploy on Vercel

This repository is pre-configured with [`vercel.json`](./vercel.json) and [`api/index.js`](./api/index.js):
1. Import `Princekumar008/University-portal` in **Vercel**.
2. Keep the default Vite settings (`Build Command: npm run build`, `Output Directory: dist`).
3. *(Optional)* Add a **MongoDB Atlas** connection string as `MONGO_URI` in **Vercel → Project Settings → Environment Variables** to persist data in cloud MongoDB. Without `MONGO_URI`, the portal automatically runs in **Local Mode** (`localStorage`) so every interactive feature works immediately.
