# Agile-Methodology-BIT329-Studyflow-task-tracker
A repository purpose-built for a group work assignment
# StudyFlow Task Tracker

| Role | Name | Index Number | GitHub Username |
| --- | --- | --- | --- |
| Member 1 (Backlog Lead) | Simon Kweku Hagan| BC/ITS/24/270 | simonhagan20 |
| Member 2 (Planning Lead) | David Mensah| BC/ITS/24/267 | davemen315@gmail.com |
| Member 3 (Flow & Metrics Lead) | OKYERE ANKOMAH JULIUS | BC/ITS/24/164 | Ankomah959Julius |
| Member 4 (Analysis & PDF Editor) | TBD | TBD | TBD |

## Kanban Workflow & WIP Limits
We track work on a 5-column GitHub Projects board using a pull rule ("stop starting, start finishing") and log exact timestamps when moving cards.

- **Backlog** (no limit)
- **Ready** (WIP limit: 3)
- **In Progress** (WIP limit: 2)
- **In Review** (WIP limit: 2)
- **Done** (no limit)[span_5]

GitHub Projects visually flags WIP limit breaches rather than blocking moves, so the team enforces limits manually.

## Branch & Pull Request (PR) Habit
- Keep `main` protected for reviewed work; do not push unfinished edits directly to `main`.
- Create a short branch per story/task (for example, `story-1-layout-skeleton` or `member2-planning-notes`).
- Open a Pull Request into `main` when ready for peer review (including Story #1's base folder structure and CSS).
- Move the card to **In Review** when opening the PR, and to **Done** only after review and Acceptance Criteria checks pass.

## Estimation - Planning Poker Results

Full user stories, acceptance criteria, and forecast assumptions are maintained in [BACKLOG.md](./BACKLOG.md).

We used Planning Poker to estimate all 8 stories. Total = 41 story points.

| Story | Title | Points |
| --- | --- | --- |
| #1 | Project Setup & Responsive Layout Skeleton | 2 |
| #2 | Add a New Academic Task | 3 |
| #3 | Mark Task as Completed & Track | 2 |
| #4 | Edit or Delete an Existing Task | 3 |
| #5 | Filter & Search Tasks by Course, Status and Priority | 5 |
| #6 | Overdue & Due-Soon Visual Alerts | 5 |
| #7 | Persistent Storage & JSON Export/Import | 8 |[planningpoker_export_l03ZFf18Us1XZxtooXaEZ28vaCs0Igvd_stories.csv]
| #8 | Multi-Criteria Smart Sorting & Workload Summary view | 13 |
|  | Total | 41 |

### Velocity & Forecast
Assumed velocity (no past sprint data yet):
- Best-case: 14 pts/week = ~3 weeks
- Most likely: 10 pts/week = ~5 weeks
- Worst-case: 6 pts/week = ~7 weeks

We plan with 10 pts/week as most likely.

### Why #7 is 8 pts
Needs localStorage persistence, JSON export/import, validation for broken JSON, and handling missing/duplicate data without crashing. More than a simple form.

### Why #8 is 13 pts
Needs multi-criteria sorting (date, priority, course), grouping by course code (case-insensitive), workload summary, and handling empty/missing dates. Highest complexity and most edge cases.
"Issue Key","Summary","Description","Acceptance Criteria","Story Points"
"","Story #1: Project Setup &amp; Responsive Layout Skeleton (2 pts)","","","2"
"","Story #2: Add a New Academic Task (3 pts)","","","3"
"","Story #3: Mark Task as Completed &amp; Track (2 pts)","","","2"
"","Story #4: Edit or Delete an Existing Task (3 pts)","","","3"
"","Story #5: Filter &amp; Search Tasks by Course, Status and Priority (5 pts)","","","5"
"","Story #6: Overdue &amp; Due-Soon Visual Alerts (5 pts)","","","5"
"","Story #7: Persistent Storage &amp; JSON Export/Import (8 pts)","","","8"
"","Story #8: Multi-Criteria Smart Sorting &amp; Workload Summary view (13 pts)","","","13"

![Planning Poker Results]

(https://github.com/user-attachments/files/36690162/planningpoker_export_l03ZFf18Us1XZxtooXaEZ28vaCs0Igvd_stories.csv)
<img width="1080" height="2220" alt="photo_2026-12-22_02-45-09" src="https://github.com/user-attachments/assets/8cfa14a9-4ff8-4aa9-8109-7254fab22346" />
<img width="1080" height="2220" alt="photo_2026-12-22_02-45-08" src="https://github.com/user-attachments/assets/b40b7d73-4b14-4e2e-9bc9-8874e37b486e" />
<img width="1080" height="2220" alt="photo_2026-12-22_02-45-05" src="https://github.com/user-attachments/assets/9cb5a950-cf17-4fa1-8993-3340f3caa2fc" />
