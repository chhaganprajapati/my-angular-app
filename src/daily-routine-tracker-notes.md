# Daily Routine Tracker Notes

## Overview
This project was implemented as an Angular standalone application for a Daily Routine Tracker with:
- a light theme design system
- a standalone dashboard component
- a routine service using Angular signals and localStorage persistence
- CRUD actions for routines
- delete confirmation via a reusable popup component
- duplicate prevention for activities
- Material icons for the delete action

## Key Implementation Details
### Architecture
- Standalone components were used throughout the app.
- The main UI is centered around the dashboard component.
- The activity list uses a dedicated item component.

### Data Layer
- A `RoutineService` was created to manage routines.
- Routines are stored in `localStorage` with error handling.
- Signals are used to hold the routine list state.

### UI Features
- Light/white theme using CSS variables in `src/styles.scss`.
- Dashboard summary cards for total, done, and pending items.
- Add routine form with optional notes.
- Toggle completion state for activities.
- Delete confirmation popup before removing an activity.
- Prevent duplicate routine names from being added.
- Material delete icon instead of SVG.

### Files Created / Updated
- `src/app/dashboard/dashboard.component.ts`
- `src/app/dashboard/dashboard.component.html`
- `src/app/dashboard/dashboard.component.scss`
- `src/app/activity-item/activity-item.component.ts`
- `src/app/activity-item/activity-item.component.html`
- `src/app/activity-item/activity-item.component.scss`
- `src/app/popup/popup.component.ts`
- `src/app/popup/popup.component.html`
- `src/app/popup/popup.component.scss`
- `src/app/services/routine.service.ts`
- `src/app/services/routine.service.spec.ts`
- `src/styles.scss`

## Notes
- The app was verified with `npm run build`.
- The development server was started locally via `npm start`.
