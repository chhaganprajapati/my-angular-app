# Daily Routine Tracker Notes

## Overview
This project was implemented as an Angular standalone application for a Daily Routine Tracker with:
- a light theme design system
- a standalone dashboard component
- an Express API server with JSON file-backed storage for cross-browser persistence
- a routine service using Angular signals and HTTP persistence
- CRUD actions for routines
- delete confirmation via a reusable popup component
- duplicate prevention for activities
- Material icons for the delete action

## Key Implementation Details
### Architecture
- Standalone components were used throughout the app.
- The main UI is centered around the dashboard component.
- The activity list uses a dedicated item component.
- Data is persisted via a dedicated Express API (`server/server.js`) so routines are accessible regardless of browser mode (regular, incognito, or private).

### Data Layer
- A `RoutineService` was created to manage routines.
- An Express backend (`server/server.js`) handles persistence to a JSON file.
- Angular signals hold the routine list state in the frontend.
- The Angular app communicates with the backend via `HttpClient`.

### UI Features
- Light/white theme using CSS variables in `src/styles.scss`.
- Dashboard summary cards for total, done, and pending items.
- Add routine form with optional notes.
- Toggle completion state for activities.
- Delete confirmation popup before removing an activity.
- Prevent duplicate routine names from being added.
- Material delete icon styled in red for destructive actions.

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
- `src/app/app.config.ts`
- `src/styles.scss`
- `proxy.conf.json`
- `server/server.js`
- `server/data/routines.json`

## Notes
- During development, run `npm run start` in one terminal and `npm run server` in another.
- The Angular dev server proxies `/api` requests to the Express backend.
- The app was verified with `npm run build`.
- The development server was started locally via `npm start`.
