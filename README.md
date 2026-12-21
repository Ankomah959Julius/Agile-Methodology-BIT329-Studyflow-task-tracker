# Agile-Methodology-BIT329-Studyflow-task-tracker
A repository purpose-built for a group work assignment
# StudyFlow Task Tracker

| Role | Name | Index Number | GitHub Username |
| --- | --- | --- | --- |
| Member 1 (Backlog Lead) | Simon Kweku Hagan| BC/ITS/24/270 | simonhagan20 |
| Member 2 (Planning Lead) | TBD | TBD | TBD |
| Member 3 (Flow & Metrics Lead) | TBD | TBD | TBD |
| Member 4 (Analysis & PDF Editor) | TBD | TBD | TBD |

## Kanban Workflow & WIP Limits
We track work on a 5-column GitHub Projects board using a pull rule ("stop starting, start finishing") and log exact timestamps when moving cards[span_0](start_span)[span_0](end_span):

- **Backlog** (no limit)[span_1](start_span)[span_1](end_span)
- **Ready** (WIP limit: 3)[span_2](start_span)[span_2](end_span)
- **In Progress** (WIP limit: 2)[span_3](start_span)[span_3](end_span)
- **In Review** (WIP limit: 2)[span_4](start_span)[span_4](end_span)
- **Done** (no limit)[span_5](start_span)[span_5](end_span)

GitHub Projects visually flags WIP limit breaches rather than blocking moves, so the team enforces limits manually[span_6](start_span)[span_6](end_span).

## Branch & Pull Request (PR) Habit
- Keep `main` protected for reviewed work; do not push unfinished edits directly to `main`.
- Create a short branch per story/task (for example, `story-1-layout-skeleton` or `member2-planning-notes`).
- Open a Pull Request into `main` when ready for peer review (including Story #1's base folder structure and CSS)[span_7](start_span)[span_7](end_span).
- Move the card to **In Review** when opening the PR, and to **Done** only after review and Acceptance Criteria checks pass[span_8](start_span)[span_8](end_span)[span_9](start_span)[span_9](end_span).
