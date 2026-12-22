# Product Backlog — Student Academic Management App (StudyFlow)

**Project:** Student Academic Management App (Mobile & Web)  
**Repository:** `Agile-Methodology-BIT329-Studyflow-task-tracker`  
**Backlog Owner:** Member 1 (Backlog Lead) — Simon Kweku Hagan  

---

## Product Vision
A mobile and web application that helps students organize their academic activities in one place—combining class timetable management, daily/weekly schedule views, class and exam reminders, exam countdowns, study planning, and timely notifications.

---

## Kanban Board Alignment
Per [README.md](./README.md), this backlog feeds the 5-column GitHub Projects board:
- **Backlog** (no WIP limit)
- **Ready** (WIP limit: **3** — top 3 prioritized stories are staged here)
- **In Progress** (WIP limit: **2**)
- **In Review** (WIP limit: **2**)
- **Done** (no WIP limit)

---

## Backlog Summary Table

| ID | Epic | Story Title | Priority | Points | Initial Status | Suggested Branch |
| --- | --- | --- | --- | --- | --- | --- |
| US-01 | Foundation | Base Folder Structure, App Shell & Responsive CSS | Must Have | 3 | Ready | `story-1-layout-skeleton` |
| US-02 | Foundation | Local Data Persistence & State Management | Must Have | 3 | Ready | `story-2-local-persistence` |
| US-03 | Timetable | Add, Edit & Delete Courses and Class Sessions | Must Have | 5 | Ready | `story-3-course-timetable-crud` |
| US-04 | Timetable | Timetable Time-Slot Conflict Detection | Should Have | 3 | Backlog | `story-4-conflict-detection` |
| US-05 | Timetable | Semester / Academic Term Configuration | Could Have | 2 | Backlog | `story-5-semester-setup` |
| US-06 | Schedule Views | Daily Schedule (Today's Agenda) View | Must Have | 3 | Backlog | `story-6-daily-schedule-view` |
| US-07 | Schedule Views | Weekly Timetable Grid View (Web & Mobile) | Must Have | 5 | Backlog | `story-7-weekly-grid-view` |
| US-08 | Schedule Views | Current & Next Class Live Highlight | Should Have | 2 | Backlog | `story-8-live-class-highlight` |
| US-09 | Schedule Views | Filter Schedule by Course or Activity Type | Could Have | 2 | Backlog | `story-9-schedule-filters` |
| US-10 | Reminders | Configurable Class Reminders (Lead Time) | Must Have | 3 | Backlog | `story-10-class-reminders` |
| US-11 | Reminders | Exam Reminder Rules & Multi-Stage Alerts | Must Have | 3 | Backlog | `story-11-exam-reminders` |
| US-12 | Reminders | Snooze, Dismiss & Quiet Hours for Reminders | Should Have | 3 | Backlog | `story-12-snooze-quiet-hours` |
| US-13 | Exams & Study | Add & Manage Exams with Live Countdowns | Must Have | 3 | Backlog | `story-13-exam-countdowns` |
| US-14 | Exams & Study | Study Session Planner Linked to Exams | Must Have | 5 | Backlog | `story-14-study-planner` |
| US-15 | Exams & Study | Study Topic Checklist & Readiness Progress | Should Have | 3 | Backlog | `story-15-study-checklist` |
| US-16 | Exams & Study | Weekly Study Load & Exam Proximity Overview | Could Have | 3 | Backlog | `story-16-study-load-overview` |
| US-17 | Notifications | In-App Notification Center & Unread Badge | Must Have | 3 | Backlog | `story-17-notification-center` |
| US-18 | Notifications | Web Push & Mobile Notification Delivery | Must Have | 5 | Backlog | `story-18-push-notifications` |
| US-19 | Notifications | Granular Notification Preferences & Toggles | Should Have | 2 | Backlog | `story-19-notification-settings` |
| US-20 | Foundation | Cross-Device Account Sync (Web & Mobile) | Could Have | 8 | Backlog | `story-20-cross-device-sync` |

**Total Stories:** 20 | **Total Story Points:** 69

---

## Detailed Epics & User Stories

### Epic 1: Project Foundation & Core Layout

#### US-01: Base Folder Structure, App Shell & Responsive CSS
- **Priority:** Must Have | **Estimate:** 3 pts | **Status:** `Ready` | **Branch:** `story-1-layout-skeleton`
- **User Story:**  
  As a **student**, I want a clean, responsive app layout that works seamlessly on both desktop web and mobile screens, so that I can navigate my academic tools from any device.
- **Acceptance Criteria:**
  - [ ] Repository has an organized base folder structure (e.g., `src/`, `styles/`, `components/`, `pages/`, `utils/`).
  - [ ] Responsive navigation shell renders a sidebar/top bar on desktop and a bottom navigation bar or drawer on mobile (`< 768px`).
  - [ ] Core navigation links exist for: **Dashboard/Today**, **Timetable**, **Weekly View**, **Exams & Study**, and **Notifications/Settings**.
  - [ ] Base CSS variables/design tokens (colors, typography, spacing) are defined consistently.

#### US-02: Local Data Persistence & State Management
- **Priority:** Must Have | **Estimate:** 3 pts | **Status:** `Ready` | **Branch:** `story-2-local-persistence`
- **User Story:**  
  As a **student**, I want my classes, exams, study plans, and preferences saved automatically in the app, so that I do not lose my schedule when I refresh or reopen the app.
- **Acceptance Criteria:**
  - [ ] Courses, timetable slots, exams, study tasks, and notification settings persist across browser/app reloads.
  - [ ] Data schema includes versioning/defaults so new users start with a clean empty state (or optional sample data toggle).
  - [ ] Export/import JSON backup helper is available for data safety before cloud sync is added.

#### US-20: Cross-Device Account Sync (Web & Mobile)
- **Priority:** Could Have | **Estimate:** 8 pts | **Status:** `Backlog` | **Branch:** `story-20-cross-device-sync`
- **User Story:**  
  As a **student using both a laptop and a phone**, I want to sign in and sync my academic data across devices, so that updates made on web appear on mobile and vice versa.
- **Acceptance Criteria:**
  - [ ] Student can register/sign in with email and password (or OAuth).
  - [ ] Timetable, exams, study sessions, and notification preferences sync to a backend store.
  - [ ] Offline edits queue and reconcile without data loss when connectivity returns.

---

### Epic 2: Class Timetable Management

#### US-03: Add, Edit & Delete Courses and Class Sessions
- **Priority:** Must Have | **Estimate:** 5 pts | **Status:** `Ready` | **Branch:** `story-3-course-timetable-crud`
- **User Story:**  
  As a **student**, I want to add, edit, and delete my courses and their recurring weekly class sessions (day, start/end time, room/link, lecturer, color tag), so that my timetable stays accurate all semester.
- **Acceptance Criteria:**
  - [ ] Form validates required fields: Course Code/Name, Day(s) of Week, Start Time, End Time (`end > start`).
  - [ ] Optional fields supported: Location/Room or Online Meeting Link, Lecturer Name, Session Type (Lecture, Lab, Tutorial), and Color Tag.
  - [ ] Editing a course or session updates all corresponding schedule views immediately.
  - [ ] Deleting a course prompts for confirmation and removes associated class sessions.

#### US-04: Timetable Time-Slot Conflict Detection
- **Priority:** Should Have | **Estimate:** 3 pts | **Status:** `Backlog` | **Branch:** `story-4-conflict-detection`
- **User Story:**  
  As a **student**, I want to be warned when a new or edited class session overlaps with an existing class or study session, so that I avoid double-booking myself.
- **Acceptance Criteria:**
  - [ ] When saving a class session that overlaps an existing slot on the same day, a clear warning displays the conflicting course and time.
  - [ ] User can either adjust the time or explicitly confirm saving despite the overlap.

#### US-05: Semester / Academic Term Configuration
- **Priority:** Could Have | **Estimate:** 2 pts | **Status:** `Backlog` | **Branch:** `story-5-semester-setup`
- **User Story:**  
  As a **student**, I want to define my current semester start and end dates, so that my timetable and countdowns reflect the active academic term.
- **Acceptance Criteria:**
  - [ ] User can set Term Name, Start Date, and End Date in settings.
  - [ ] Option to archive or clear a previous semester's timetable when starting a new term.

---

### Epic 3: Daily & Weekly Schedule Views

#### US-06: Daily Schedule (Today's Agenda) View
- **Priority:** Must Have | **Estimate:** 3 pts | **Status:** `Backlog` | **Branch:** `story-6-daily-schedule-view`
- **User Story:**  
  As a **student**, I want a focused daily schedule view showing today's classes, study sessions, and upcoming deadlines in chronological order, so that I know exactly what I need to do today.
- **Acceptance Criteria:**
  - [ ] Displays all classes, planned study blocks, and exams for the selected date in chronological order.
  - [ ] Includes date navigation (Previous Day, Today, Next Day) and a quick date picker.
  - [ ] Shows an encouraging empty state when no activities are scheduled for that day.

#### US-07: Weekly Timetable Grid View (Web & Mobile)
- **Priority:** Must Have | **Estimate:** 5 pts | **Status:** `Backlog` | **Branch:** `story-7-weekly-grid-view`
- **User Story:**  
  As a **student**, I want a visual weekly timetable grid (Monday–Sunday with hourly time slots), so that I can see my full week's workload and free time at a glance.
- **Acceptance Criteria:**
  - [ ] Desktop displays a 7-day (or configurable 5/7-day) time-blocked grid with color-coded course blocks.
  - [ ] Mobile displays a responsive day-selector strip + scrollable timeline or horizontal swipeable grid without cramped text.
  - [ ] Clicking/tapping any block opens a detail popover/modal with room, lecturer, and quick Edit/Delete actions.

#### US-08: Current & Next Class Live Highlight
- **Priority:** Should Have | **Estimate:** 2 pts | **Status:** `Backlog` | **Branch:** `story-8-live-class-highlight`
- **User Story:**  
  As a **student**, I want my currently ongoing class and my next upcoming class highlighted with a time indicator, so that I can quickly check where I need to be right now.
- **Acceptance Criteria:**
  - [ ] Current time indicator line appears on today's schedule.
  - [ ] Ongoing class card shows an "In Progress" badge and remaining minutes.
  - [ ] Next class card shows "Up Next in X min" (or hours).

#### US-09: Filter Schedule by Course or Activity Type
- **Priority:** Could Have | **Estimate:** 2 pts | **Status:** `Backlog` | **Branch:** `story-9-schedule-filters`
- **User Story:**  
  As a **student**, I want to filter my daily and weekly views by course or activity type (Classes, Study Sessions, Exams), so that I can focus on specific commitments when needed.
- **Acceptance Criteria:**
  - [ ] Filter chips allow toggling visibility of Classes, Study Sessions, Exams, or specific courses.
  - [ ] Active filters are clearly indicated and can be reset with one click.

---

### Epic 4: Class & Exam Reminders

#### US-10: Configurable Class Reminders (Lead Time)
- **Priority:** Must Have | **Estimate:** 3 pts | **Status:** `Backlog` | **Branch:** `story-10-class-reminders`
- **User Story:**  
  As a **student**, I want to set default and per-class reminder lead times (e.g., 10, 15, 30, or 60 minutes before class), so that I never walk into a lecture or join an online class late.
- **Acceptance Criteria:**
  - [ ] Global default class reminder lead time is configurable (e.g., 15 min before).
  - [ ] Individual class sessions can override the default lead time or disable reminders.
  - [ ] Reminder triggers at the exact scheduled lead time with course name, time, and room/link.

#### US-11: Exam Reminder Rules & Multi-Stage Alerts
- **Priority:** Must Have | **Estimate:** 3 pts | **Status:** `Backlog` | **Branch:** `story-11-exam-reminders`
- **User Story:**  
  As a **student**, I want multi-stage reminders for upcoming exams (e.g., 1 week before, 1 day before, and 2 hours before), so that I have enough time to prepare and arrive on time.
- **Acceptance Criteria:**
  - [ ] Users can select one or more reminder intervals per exam (e.g., 7 days, 3 days, 1 day, 2 hours before).
  - [ ] Exam reminder payload includes exam title, date/time, venue/seat info, and countdown remaining.

#### US-12: Snooze, Dismiss & Quiet Hours for Reminders
- **Priority:** Should Have | **Estimate:** 3 pts | **Status:** `Backlog` | **Branch:** `story-12-snooze-quiet-hours`
- **User Story:**  
  As a **student**, I want to snooze or dismiss reminders and set quiet hours (e.g., 11 PM – 6 AM), so that alerts stay helpful without disturbing my sleep or focus.
- **Acceptance Criteria:**
  - [ ] Active reminders offer **Dismiss** and **Snooze** (e.g., 5 min, 10 min, 30 min) actions.
  - [ ] Quiet Hours setting suppresses non-urgent reminders during the configured time window.

---

### Epic 5: Exam Countdowns & Study Planning

#### US-13: Add & Manage Exams with Live Countdowns
- **Priority:** Must Have | **Estimate:** 3 pts | **Status:** `Backlog` | **Branch:** `story-13-exam-countdowns`
- **User Story:**  
  As a **student**, I want to add my upcoming exams and see live countdowns (days, hours, minutes remaining) sorted by urgency, so that I always know which exam is closest.
- **Acceptance Criteria:**
  - [ ] User can create/edit/delete an exam with Course, Exam Title (e.g., Midterm, Final), Date, Start Time, Duration, and Venue.
  - [ ] Countdown cards display days/hours remaining and color-code urgency (e.g., `< 3 days` high priority, `< 7 days` medium).
  - [ ] Past exams automatically move to a "Completed" section instead of cluttering active countdowns.

#### US-14: Study Session Planner Linked to Exams
- **Priority:** Must Have | **Estimate:** 5 pts | **Status:** `Backlog` | **Branch:** `story-14-study-planner`
- **User Story:**  
  As a **student**, I want to schedule dedicated study blocks linked to my courses and upcoming exams, so that I systematically prepare before exam day.
- **Acceptance Criteria:**
  - [ ] User can create a study session with Title/Topic, Linked Course or Exam, Date, Start Time, Duration, and Notes.
  - [ ] Planned study sessions appear on both the **Daily Schedule** and **Weekly Timetable** views.
  - [ ] User can mark a study session as **Completed** or **Reschedule** it if missed.

#### US-15: Study Topic Checklist & Readiness Progress
- **Priority:** Should Have | **Estimate:** 3 pts | **Status:** `Backlog` | **Branch:** `story-15-study-checklist`
- **User Story:**  
  As a **student**, I want a topic/syllabus checklist for each exam that tracks my completion percentage, so that I can measure how prepared I am.
- **Acceptance Criteria:**
  - [ ] Each exam supports adding, reordering, checking off, and deleting study topics.
  - [ ] Exam card displays a visual progress bar (e.g., `4/8 topics completed — 50%`).

#### US-16: Weekly Study Load & Exam Proximity Overview
- **Priority:** Could Have | **Estimate:** 3 pts | **Status:** `Backlog` | **Branch:** `story-16-study-load-overview`
- **User Story:**  
  As a **student**, I want a summary of total planned vs. completed study hours per week alongside upcoming exam dates, so that I can balance my study workload.
- **Acceptance Criteria:**
  - [ ] Displays total scheduled study hours vs. completed study hours for the current week.
  - [ ] Highlights courses with an exam within 7 days that have 0 scheduled study hours.

---

### Epic 6: Notifications System

#### US-17: In-App Notification Center & Unread Badge
- **Priority:** Must Have | **Estimate:** 3 pts | **Status:** `Backlog` | **Branch:** `story-17-notification-center`
- **User Story:**  
  As a **student**, I want an in-app notification center with an unread count badge and notification history, so that I can review missed class, exam, or study alerts in one place.
- **Acceptance Criteria:**
  - [ ] Bell icon in the header/nav displays an unread count badge when new notifications arrive.
  - [ ] Clicking the bell opens a notification feed grouped by Today / Earlier.
  - [ ] Users can mark individual notifications as read, "Mark all as read," or clear history.

#### US-18: Web Push & Mobile Notification Delivery
- **Priority:** Must Have | **Estimate:** 5 pts | **Status:** `Backlog` | **Branch:** `story-18-push-notifications`
- **User Story:**  
  As a **student**, I want to receive native browser/mobile push notifications even when the app tab is in the background, so that I never miss an urgent class or exam alert.
- **Acceptance Criteria:**
  - [ ] App requests notification permission gracefully with an explanation banner (not immediately on first load without context).
  - [ ] Uses Web Notifications API / Service Worker (and mobile push bridge if native/PWA) to deliver alerts when permitted.
  - [ ] Clicking a notification opens the app directly to the relevant class, exam, or schedule view.

#### US-19: Granular Notification Preferences & Toggles
- **Priority:** Should Have | **Estimate:** 2 pts | **Status:** `Backlog` | **Branch:** `story-19-notification-settings`
- **User Story:**  
  As a **student**, I want to toggle notifications independently by category (Class Reminders, Exam Alerts, Study Session Reminders, Daily Morning Summary), so that I only receive the alerts I find useful.
- **Acceptance Criteria:**
  - [ ] Settings page provides independent toggles for each notification category and delivery channel (In-App vs. Push).
  - [ ] Optional "Daily Morning Digest" time picker summarizes today's classes and exams at a chosen hour.

---

## Recommended Implementation Sequence (Milestones)

1. **Milestone 1 — Core Foundation & Timetable (MVP Core):** `US-01`, `US-02`, `US-03`, `US-06`, `US-07`
2. **Milestone 2 — Exams, Study Planning & Reminders:** `US-13`, `US-14`, `US-10`, `US-11`, `US-17`
3. **Milestone 3 — Smart Scheduling & Push Notifications:** `US-04`, `US-08`, `US-12`, `US-15`, `US-18`, `US-19`
4. **Milestone 4 — Polish & Cross-Device Sync:** `US-05`, `US-09`, `US-16`, `US-20`
