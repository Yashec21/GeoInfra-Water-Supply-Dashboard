# GeoInfra Water Supply Dashboard — Frontend

React + Vite frontend for the Water Supply Project Progress Dashboard.

## Requirements
- Node.js and npm
- Spring Boot backend running at `http://localhost:8080`
- PostgreSQL connected to the backend

## Install and run
```bash
npm install
npm run dev
```
Open `http://localhost:5173`.

## Build for production
```bash
npm run build
npm run preview
```

## Backend API
The frontend expects:
- `GET /api/projects`
- `GET /api/projects/summary`
- `POST /api/projects`
- `PUT /api/projects/{id}`
- `DELETE /api/projects/{id}`

Default API base URL: `http://localhost:8080/api/projects`.

To override it, create `.env`:
```env
VITE_API_BASE_URL=http://localhost:8080/api/projects
```

## Notes
- Project status, pending length and completion percentage are expected from the Spring Boot `Project` JSON response.
- The status filter and search are applied in the browser to the loaded project list.
- Locations and Settings are navigation placeholders; the assignment's main dashboard and project management workflow are implemented.
