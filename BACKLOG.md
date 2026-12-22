# Product Backlog — StudyFlow Task Tracker

**Project:** StudyFlow Task Tracker (Academic Activity & Task Management App)  
**Repository:** `Agile-Methodology-BIT329-Studyflow-task-tracker`  
**Backlog Lead:** Member 1 — Simon Kweku Hagan (`BC/ITS/24/270` / `simonhagan20`)  
**Planning Lead:** Member 2 — David Mensah (`BC/ITS/24/267` / `davemen315@gmail.com`)  

---

## Kanban Board Alignment
Per [README.md](./README.md), this backlog feeds the 5-column GitHub Projects board:
- **Backlog** (no WIP limit)
- **Ready** (WIP limit: **3** — top 3 stories staged here)
- **In Progress** (WIP limit: **2**)
- **In Review** (WIP limit: **2**)
- **Done** (no WIP limit)

---

## Refined Backlog Summary (Planning Poker Estimates)

| ID | Story Title | Priority | Story Points | Initial Status | Suggested Branch |
| --- | --- | --- | --- | --- | --- |
| #1 | Project Setup & Responsive Layout Skeleton | Must Have | 2 | Ready | `story-1-layout-skeleton` |
| #2 | Add a New Academic Task | Must Have | 3 | Ready | `story-2-add-task` |
| #3 | Mark Task as Completed & Track | Must Have | 2 | Ready | `story-3-complete-task` |
| #4 | Edit or Delete an Existing Task | Must Have | 3 | Backlog | `story-4-edit-delete-task` |
| #5 | Filter & Search Tasks by Course, Status and Priority | Should Have | 5 | Backlog | `story-5-filter-search` |
| #6 | Overdue & Due-Soon Visual Alerts | Should Have | 5 | Backlog | `story-6-due-alerts` |
| #7 | Persistent Storage & JSON Export/Import | Must Have | 8 | Backlog | `story-7-persistence-json` |
| #8 | Multi-Criteria Smart Sorting & Workload Summary View | Could Have | 13 | Backlog | `story-8-smart-sorting-summary` |
| **Total** | **8 Stories** | | **41** | | |

---

## Detailed User Stories & Acceptance Criteria

### Story #1: Project Setup & Responsive Layout Skeleton
- **Priority:** Must Have | **Story Points:** 2 | **Initial Status:** `Ready` | **Branch:** `story-1-layout-skeleton`
- **User Story:**  
  As a **student**, I want a clean, responsive application layout that works on both desktop and mobile screens, so that I can manage my academic tasks comfortably on any device.
- **Acceptance Criteria:**
  - [ ] Base folder structure is created (`index.html`, `styles/`, `scripts/` or `src/`).
  - [ ] Responsive layout renders a clean header, task creation area, filter/search bar, and task list container on desktop (`>= 768px`) and mobile (`< 768px`).
  - [ ] Consistent CSS design tokens (colors, typography, spacing) are applied without horizontal overflow.

### Story #2: Add a New Academic Task
- **Priority:** Must Have | **Story Points:** 3 | **Initial Status:** `Ready` | **Branch:** `story-2-add-task`
- **User Story:**  
  As a **student**, I want to add a new academic task with a title, course code, due date, and priority, so that I can keep all my assignments, classes, and exam prep in one place.
- **Acceptance Criteria:**
  - [ ] Task creation form includes: Title (required), Course Code, Due Date, and Priority (`Low`, `Medium`, `High`).
  - [ ] Submitting with an empty title is blocked with a clear validation message.
  - [ ] Newly added task immediately appears in the task list with default status `Pending`.
  - [ ] Form resets cleanly after a task is added.

### Story #3: Mark Task as Completed & Track
- **Priority:** Must Have | **Story Points:** 2 | **Initial Status:** `Ready` | **Branch:** `story-3-complete-task`
- **User Story:**  
  As a **student**, I want to mark tasks as completed and see my completion progress, so that I know what I have finished and what remains.
- **Acceptance Criteria:**
  - [ ] Each task item has a checkbox/toggle to switch between `Pending` and `Completed`.
  - [ ] Completed tasks show clear visual distinction (e.g., strikethrough text and muted styling).
  - [ ] A live progress counter updates immediately (e.g., `3 of 7 tasks completed`).

### Story #4: Edit or Delete an Existing Task
- **Priority:** Must Have | **Story Points:** 3 | **Initial Status:** `Backlog` | **Branch:** `story-4-edit-delete-task`
- **User Story:**  
  As a **student**, I want to edit or delete any existing task, so that I can correct mistakes or update deadlines when lecturers change schedules.
- **Acceptance Criteria:**
  - [ ] Clicking **Edit** allows updating the task's title, course code, due date, and priority, with the same validation as Story #2.
  - [ ] Saving edits updates the task in place; canceling discards unsaved changes.
  - [ ] Clicking **Delete** removes the task after confirmation (or provides undo feedback) and updates the task counter.

### Story #5: Filter & Search Tasks by Course, Status and Priority
- **Priority:** Should Have | **Story Points:** 5 | **Initial Status:** `Backlog` | **Branch:** `story-5-filter-search`
- **User Story:**  
  As a **student**, I want to filter my tasks by course, status, or priority and search by keyword, so that I can quickly find what I need during busy weeks.
- **Acceptance Criteria:**
  - [ ] Filter controls support Status (`All`, `Pending`, `Completed`), Priority (`All`, `High`, `Medium`, `Low`), and Course Code.
  - [ ] Search input filters tasks in real time (case-insensitive) by title or course code.
  - [ ] Multiple filters and search combine accurately, and a **Reset Filters** action restores the full list.
  - [ ] An empty-state message displays when no tasks match the active filters.

### Story #6: Overdue & Due-Soon Visual Alerts
- **Priority:** Should Have | **Story Points:** 5 | **Initial Status:** `Backlog` | **Branch:** `story-6-due-alerts`
- **User Story:**  
  As a **student**, I want overdue and due-soon tasks highlighted with clear visual alerts, so that I never miss an upcoming deadline or exam.
- **Acceptance Criteria:**
  - [ ] Pending tasks with a due date in the past display an **Overdue** badge/highlight.
  - [ ] Pending tasks due within the next 48 hours (or today/tomorrow) display a **Due Soon** badge/highlight.
  - [ ] Completed tasks do not show overdue or due-soon warning badges.
  - [ ] A summary banner or count shows how many tasks are currently overdue or due soon.

### Story #7: Persistent Storage & JSON Export/Import
- **Priority:** Must Have | **Story Points:** 8 | **Initial Status:** `Backlog` | **Branch:** `story-7-persistence-json`
- **User Story:**  
  As a **student**, I want my tasks saved automatically in local storage and be able to export or import them as JSON, so that I never lose my academic schedule and can back it up.
- **Acceptance Criteria:**
  - [ ] All task additions, edits, completions, and deletions persist automatically in `localStorage` across page reloads.
  - [ ] **Export JSON** downloads a valid `.json` backup file containing all current tasks.
  - [ ] **Import JSON** validates the file structure, rejects malformed/broken JSON with a clear error message, and handles missing or duplicate task IDs without crashing.

### Story #8: Multi-Criteria Smart Sorting & Workload Summary View
- **Priority:** Could Have | **Story Points:** 13 | **Initial Status:** `Backlog` | **Branch:** `story-8-smart-sorting-summary`
- **User Story:**  
  As a **student**, I want smart multi-criteria sorting and a workload summary grouped by course, so that I can prioritize urgent work and balance effort across my courses.
- **Acceptance Criteria:**
  - [ ] Tasks can be sorted by multi-criteria rules (e.g., Due Date ascending → Priority descending → Course Code), gracefully placing tasks with missing due dates at the end.
  - [ ] Workload Summary panel groups tasks by Course Code (case-insensitive, e.g., `bit329` and `BIT329` combined) showing total, pending, completed, and overdue counts.
  - [ ] Summary view updates dynamically whenever tasks are added, edited, completed, deleted, or imported.

---

## Planning Poker Reasoning for the Two Largest Estimates

1. **Story #8 — Multi-Criteria Smart Sorting & Workload Summary View (13 Story Points):**  
   Highest complexity and edge-case density in the backlog. Requires chaining multi-criteria sort comparators (due date, priority, course), normalizing course codes case-insensitively when grouping, aggregating workload counts per course, and safely handling tasks with empty or missing due dates.

2. **Story #7 — Persistent Storage & JSON Export/Import (8 Story Points):**  
   Goes well beyond simple UI CRUD. Requires automatic `localStorage` synchronization, file download generation for JSON export, and defensive parsing/validation for JSON import so malformed files, missing fields, or duplicate IDs are handled gracefully without crashing the app.

---

## Release Forecast & Stated Assumptions

**Total Backlog Size:** 41 Story Points (8 Stories)

| Scenario | Assumed Velocity | Estimated Duration | Target Completion (from Dec 22, 2026) |
| --- | --- | --- | --- |
| **Best-Case** | 14 pts / week | ~3 weeks (2.93 wks) | Week 3 |
| **Most Likely** | 10 pts / week | ~5 weeks (4.10 wks) | Week 5 |
| **Worst-Case** | 6 pts / week | ~7 weeks (6.83 wks) | Week 7 |

### Explicit Forecast Assumptions
1. **No historical velocity data yet:** This is the team's first week using this Kanban workflow, so velocity is estimated rather than empirically measured.
2. **Team capacity:** 4 team members working part-time alongside coursework, with WIP limits enforced (`Ready: 3`, `In Progress: 2`, `In Review: 2`).
3. **Cadence:** Progress is measured in **1-week intervals**, with 10 pts/week selected as the most likely sustainable pace.
4. **Scope stability:** Forecast assumes all 8 stories (41 pts) remain in scope without mid-release additions.
