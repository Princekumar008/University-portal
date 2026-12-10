# My School Helper App — Simple Project Report

**Project Name:** Project 19 — University Student Portal  
**Student Name:** Prince Kumar (`MUT-2024-CS-0419`)  
**Pretend School Name:** Meridian University of Technology  
**Folder Location:** `University Student portal`

---

## 1. What Is This Project? (In Super Simple Words!)

Imagine you have a **magic digital school backpack** on your computer!

Normally, a college student has to look in many different places to find things:
- One paper for class timings,
- Another paper for homework and marks,
- Another paper for exam dates,
- A plastic ID card in their pocket,
- And a notice board on the school wall.

This project puts **all of those things into one neat, colorful website**! With just a click, Prince Kumar can see his classes, check if he missed too many classes, pay his school fees, download certificates, read school news, and even talk to a **Smart Robot Helper (AI)** that gives him helpful study tips.

> **Important Note:** This whole app works right inside your web browser (called **Frontend Only**). It does not need a big faraway computer server to run!

---

## 2. Which Languages & Tools Are Used in This Project?

Think of building a website like building a **LEGO house**. Here are the exact languages and tools used inside this project, and what each one does:

### A. The 3 Main Computer Languages Used

1. **HTML (`index.html`) — The Bones (Skeleton)**
   - **What it is:** HyperText Markup Language.
   - **Easy meaning:** Just like your body has bones to hold everything up, HTML is the basic frame of the webpage. In this project, `index.html` creates the empty box (`<div id="root">`) where our whole app lives, and loads pretty writing styles (fonts).

2. **CSS + Tailwind CSS (`src/index.css`, `tailwind.config.js`) — The Paint & Clothes**
   - **What it is:** Cascading Style Sheets (with **Tailwind CSS v3.4.17**).
   - **Easy meaning:** If HTML is the skeleton, CSS is the paint, colors, rounded corners, and neat spacing that make the app look pretty instead of boring black-and-white text! Tailwind gives us ready-made paintbrushes (like `bg-blue-600` for blue color and `rounded-2xl` for smooth corners).

3. **JavaScript + React.js (`*.jsx` files) — The Brain & LEGO Blocks**
   - **What it is:** JavaScript programming language with **React.js (v19.1.0)**.
   - **Easy meaning:** JavaScript is the **brain** that makes buttons actually *do* something when you click them! **React.js** lets us build the app out of small reusable **LEGO blocks** (called *Components*, like a Card, a Popup Window, or a Badge) so we don't have to build the same thing twice.

---

### B. Extra Helper Tools Used in the Project

| Tool / Library Name | Easy 5-Year-Old Meaning | What It Actually Does in Our App |
| :--- | :--- | :--- |
| **Vite (`v6.3.5`)** | **The Super-Fast Toy Maker** | Packs all our React & CSS files together fast so the website opens quickly in your browser (`npm run dev` and `npm run build`). |
| **React Router (`v7.6.1`)** | **The Hallway Signposts** | When you click a link in the sidebar (like *Courses* or *Exams*), it instantly takes you to that room/page without refreshing the whole screen. |
| **Lucide React (`v0.511.0`)** | **The Sticker Book** | Gives us tiny cute pictures (icons) like a graduation cap, bell, calendar, book, magnifying glass, and robot brain! |
| **Rollup WASM (`@rollup/wasm-node`)** | **The Safe Helper** | A special safe version of the packaging tool so Windows security lets our app build smoothly without blocking any files. |
| **Browser `localStorage`** | **The Sticky-Note Memory Box** | Saves your changes inside your own browser! If you edit your phone number, pay a fee, or click buttons, it remembers them even if you close and reopen the tab. |
| **Custom AI Helper (`aiAnalyzer.js`)** | **The Smart Study Buddy** | A small JavaScript brain we wrote ourselves (no internet needed) that counts what you click and gives you a score out of `100` plus smart study advice! |

---

## 3. What Is Inside the Dashboard & Every Single Page?

Think of this website like a **big school building with 9 rooms (pages)**, plus a **hallway menu** on the left side and a **top bar**!

### The Hallway Menu & Top Bar (`Layout.jsx`)
- **Left Sidebar (Menu):** Shows the university name (**Meridian University**), Prince Kumar's mini badge (`CGPA 8.74`), links to all 9 rooms, and a tiny box showing how many clicks the Smart AI Helper has seen.
- **Top Bar (Header):**
  - **Quick Search Box:** Type words like `exam`, `attendance`, `doc`, or `ai` and press Enter to jump right to that room!
  - **AI Score Pill:** Shows your live engagement score (like `AI Score: 89/100`).
  - **Bell Button:** Shows the newest school alerts when you click it.
  - **Bottom Footer:** Quick links at the very bottom of every page.

---

### Room 1: Student Portal Home Page (`/`) — *The Welcome Lobby*
**What is inside:**
- **Big Blue Welcome Card:** Greets **Prince Kumar**, shows his Roll Number (`MUT-2024-CS-0419`), his overall marks (**CGPA 8.74**), how often he goes to class (**Attendance %**), **Credits Earned (`102/160`)**, and his **AI Engagement Score**.
- **Mini Bar Chart (SGPA Progression):** 4 little blue bars showing how his grades grew from Semester 1 to Semester 4 (`8.48` → `8.61` → `8.82` → `9.04`).
- **Status Cards:** Shows upcoming exam dates, unpaid fees, and the #1 tip from the AI Helper.
- **8 Quick-Access Boxes:** Big colorful buttons to jump to any of the other rooms.
- **Notice Board & Upcoming Events:** Shows important school circulars and upcoming dates (like the AI Hackathon and Lab Practicals).
- **Attendance Watch Bars:** Little green and red progress bars showing which classes are doing great and which ones need more attendance.

---

### Room 2: Courses & Subjects Page (`/courses`) — *The Classroom List & Bell Schedule*
**What is inside:**
- **Filter Buttons & Search Box:** Lets you search for a subject or filter by **Semester** (`Sem 5`, `Sem 4`, `Sem 3`, `All`) and **Class Type** (`Core`, `Elective`, `Lab`).
- **Subject Cards:** Each card shows the teacher's name, credits, how much of the book/syllabus is finished, and attendance %.
- **Study Materials Popup:** When you click **Open Subject**, a popup window shows the syllabus and downloadable study notes (PDFs, Lab Manuals, Practice Sets). Clicking **Open Resource** tells the AI Helper you studied!
- **Weekly Timetable Tab:** Switch to **Weekly Timetable** at the top right to see Monday–Saturday class timings, room numbers, and a full-week table.

---

### Room 3: Student Profile & Digital ID Page (`/profile`) — *Your Locker & School Badge*
**What is inside:**
- **School Details Box:** Shows Prince's Roll Number, Enrollment ID (`EN2024008419`), Advisor (`Dr. Ananya Deshmukh`), Date of Birth, and University Email.
- **Editable Contact & Bio Boxes:** Click **Edit Section** or **Edit Bio & Skills** to change phone number, hostel room, address, or skills (like `React.js`, `Machine Learning`) and click **Save**!
- **Magic Flipping Student ID Card:** Looks like a real plastic school ID card! Click **Back / Front** to flip it around and see a **QR Code** and emergency phone numbers. You can also click **Print Profile / ID**.

---

### Room 4: Academic Records & Attendance Page (`/records`) — *Your Attendance Book & Homework Tracker*
**What is inside:**
- **4 Big Summary Cards:** Shows Semester 5 attendance %, CGPA (`8.74`), best SGPA (`9.04`), and how many subjects are below `75%`.
- **Attendance Table:** Lists every Sem 5 class with green (**Safe**), yellow (**Borderline**), or red (**Critical**) badges.
- **Attendance Recovery Calculator (What-If Slider!):** Pick a class (like `CS-502` or `CS-505`) and slide the bar from `+0` to `+12` classes to see how many classes you must attend to reach the safe `75%` mark!
- **Marks & Grades Table:** Switch between `Sem 1` to `Sem 5` to inspect internal marks, exam marks, and letter grades (`O`, `A+`, `A`).
- **Homework / Assignment Tracker:** Shows due dates and lets you click **Mark Submitted** when you finish an assignment.

---

### Room 5: Examination & Results Page (`/exams`) — *The Exam Hall & Fee Counter*
**What is inside 4 easy tabs:**
1. **Exam Schedule:** Lists all upcoming December exam dates, times, hall names, and seat numbers—plus Exam Cell notices on the right.
2. **Exam Registration:** Lets you tick checkboxes for pending papers (`CS-503`, `CS-505`), tick the rule agreement box, and click **Confirm Exam Registration**.
3. **Fee Status:** Shows paid fees with receipt numbers (`RCPT-88412`) and any unpaid fee (`₹2,400`). Click **Pay Now** to pay it (simulated) and get an instant receipt!
4. **Official Results & Grades:** Lets you view official report cards for Semesters 1–4 and print them.
- **Hall Ticket Button:** Click **Preview Hall Ticket** at the top right to see your printable exam admit card!

---

### Room 6: AI Student Behavior / Recommendation Dashboard (`/ai-insights`) — *The Smart Robot Brain!*
This is the special AI dashboard! **What is inside:**
- **Student-Engagement Indicator (`0–100`):** A big glowing score card showing how active Prince is (for example `89/100 — Highly Engaged Strategist`).
- **Academic Activity Summary & Peak Time:** Shows total clicks tracked, favorite study topic (like `AI & Data Science`), and when you study most (*Morning*, *Afternoon*, or *Evening*).
- **6-Step Journey Pipeline:** Shows the exact path of what you do in the portal:
  1. **Subject Visit** → 2. **Timetable View** → 3. **Study Material Access** → 4. **Attendance Check** → 5. **Result View** → 6. **Service Request**
  *(Each step has a **+ Simulate** button so you can test it live and watch all the numbers and tips update right away!)*
- **3 Visual Breakdown Boxes:**
  - **Frequently Accessed Subjects** (bar chart of which subjects you visit most)
  - **Study-Interest Patterns** (percentage bars showing your favorite topics)
  - **Frequently Used Student Services** (which campus help tools you use most)
- **Personalized Academic Insights:** Friendly cards telling you things like *"You need to attend 3 more classes in CS-502 & CS-505"* or *"Don't forget to finish exam registration before Dec 13"*.
- **Recommended Learning Resources & Suggested Campus Services:** Tailored study packs and quick links to helpful campus services.
- **Live Telemetry Log:** A scrolling list of every single action you took, with a filter dropdown and a **Reset Baseline** button.

---

### Room 7: Documents & Certificates Page (`/documents`) — *Your Important Papers Folder*
**What is inside:**
- **Status Counters:** Shows how many documents are **Verified** (green), **Under Review** (yellow), or **Action Required** (red).
- **Document List:** Shows 10th/12th marksheets, Aadhaar KYC, Grade Transcripts, Bonafide Certificate, Internship NOC, and Medical Form.
- **Preview & Download:** Click **Preview** to see an official university certificate popup, or click **Download** to save a copy to your computer!
- **Upload / Re-Upload Modal:** Click **Upload Document** (or **Re-Upload** on the red Medical Form) to submit a new document.

---

### Room 8: Campus Services & Requests Page (`/services`) — *The School Help Desk*
**What is inside:**
- **New Service Request Form:** Pick what you need help with (*Bonafide Certificate*, *Attendance Medical Leave*, *Hostel Repair*, *Wi-Fi/IT Support*, *Library Extension*, or *Smart ID/Bus Pass*), choose priority (*Normal*, *High*, *Urgent*), write a note, and click **Submit Campus Request**.
- **Quick Service Directory:** Clickable helper cards showing how many days each request takes.
- **Request Status Tracker:** Shows every request ticket (like `REQ-2026-947`) with a **3-step progress bar** (*Submitted → Advisor Review → Final Issuance*) and status filters.

---

### Room 9: University Notices & Blog Page (`/notices`) — *The School Wall & Story Magazine*
**What is inside:**
- **Search & Category Filters:** Search circulars or filter by *Examinations*, *Academic*, *Campus Events*, and *Placements*.
- **Official University Notices:** Important pinned announcements from the university office with dates and departments.
- **Meridian Campus Blog:** Helpful articles written by mentors (like exam revision tips and AI lab stories). Click **Read** on any card to open the full story in a popup!

---

## 4. How All the Pieces Work Together (The Big Picture!)

```text
   You click a button anywhere in the 9 Pages
                      │
                      ▼
   PortalContext.jsx saves it in Browser Memory (localStorage)
   and sends an event to the AI Helper
                      │
                      ▼
   aiAnalyzer.js reads all your events + attendance + deadlines
                      │
                      ▼
   AI Dashboard (/ai-insights) & Home Page (/) instantly show
   your new Engagement Score, Insights, Charts & Recommendations!
```

1. **You explore the portal** (open a subject, check timetable, download notes, check attendance, view results, or ask for a service).
2. **The app remembers everything** in `localStorage` and tells the AI Helper what you did (you even see a tiny black popup toast saying *"AI Telemetry Logged"*).
3. **The AI Helper thinks about your clicks** and updates your dashboard automatically—showing which subjects you love, which classes need better attendance, and which study notes will help you most!

---

## 5. How to Start & Use This App on Your Computer

1. Open the folder `University Student portal` in your terminal.
2. Type `npm run dev` and press **Enter**.
3. Open your web browser (Chrome or Edge) and go to `http://localhost:5173`.
4. Click around all **9 pages** in the left menu—and visit **AI Behavior Insights** to watch the Smart Study Buddy react to everything you do!
