# JobTrackr — Placement & Internship Application CRM (MERN Stack)

JobTrackr is a full-stack web application built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js) to help students and developers organize job, internship, and campus placement applications in one clean workspace.

Instead of juggling scattered spreadsheets and email threads, JobTrackr tracks every application stage (`Applied`, `OA`, `Interview`, `Offer`, `Rejected`), upcoming interview/follow-up dates, compensation notes, CSV exports, and live funnel statistics.

---

## Features & Functionality

- **Full CRUD Management:** Add, view, edit, and delete applications with company, role, status, work mode (`Remote`, `Hybrid`, `On-site`), location, compensation, job link, applied date, next follow-up/interview date, tags, and notes.
- **Quick Pipeline Stage Updates:** Move an application between `Applied`, `OA`, `Interview`, `Offer`, and `Rejected` directly from its card.
- **Funnel Stats Dashboard:** Server-aggregated counts for every stage, overall pipeline breakdown bar, and upcoming follow-up/interview count (next 7 days).
- **Search, Filter & Sort:** Search across company, role, location, notes, and tags; filter by status and work mode; sort by newest, oldest, soonest follow-up, or company name (A–Z).
- **CSV Export:** Export the currently filtered applications directly from the browser as `jobtrackr-applications.csv` with proper quote escaping (disabled automatically when no applications match).
- **Validation & Error Handling:** Server-side payload validation (including URL format checks and ObjectId checks), centralized error middleware returning structured JSON responses, and inline client-side error alerts.
- **Sample Seed Script:** Populate realistic placement applications immediately via `npm run seed`.

---

## Technologies Used

| Layer | Technology |
| :--- | :--- |
| Frontend | React 18, Vite, CSS3 |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas / Local MongoDB, Mongoose |
| Tooling | Dotenv, CORS, Morgan, Nodemon |
| AI Assistant | CodeZero AI IDE (`frigga.code0`) with OpenRouter (`Auto (free)`) |

---

## Application Architecture

```text
jobtrackr/
├── docs/
│   ├── dashboard.png                  # Dashboard & Export CSV screenshot
│   ├── codezero-trace.jpg             # CodeZero POST flow trace screenshot
│   └── codezero-tests.png             # CodeZero expanded tests passing screenshot
├── server/
│   ├── config/
│   │   └── db.js                      # MongoDB connection helper
│   ├── controllers/
│   │   └── applicationController.js   # Querying, CRUD, and funnel stats logic
│   ├── middleware/
│   │   ├── errorHandler.js            # 404 & centralized error middleware
│   │   └── validateApplication.js     # Request & ObjectId validation
│   ├── models/
│   │   └── Application.js             # Mongoose schema & indexes
│   ├── routes/
│   │   └── applicationRoutes.js       # REST route definitions
│   ├── seed/
│   │   └── seed.js                    # Sample dataset loader
│   ├── tests/
│   │   └── api.test.js                # End-to-end API smoke tests
│   ├── .env.example
│   ├── package.json
│   └── server.js                      # Express app entry point
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApplicationCard.jsx
│   │   │   ├── ApplicationFormModal.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   └── StatsBar.jsx
│   │   ├── services/
│   │   │   └── api.js                 # Fetch API client wrapper
│   │   ├── App.jsx                    # Main app state + CSV export
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

### API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | API health check |
| `GET` | `/api/applications` | List applications (`?search=`, `?status=`, `?workMode=`, `?sort=`) |
| `GET` | `/api/applications/stats` | Stage counts, funnel breakdown, and upcoming follow-ups |
| `GET` | `/api/applications/:id` | Get a single application by ID |
| `POST` | `/api/applications` | Create a new application |
| `PUT` | `/api/applications/:id` | Update an existing application |
| `DELETE` | `/api/applications/:id` | Delete an application |

---

## Setup & Installation

### Prerequisites

- **Node.js** v18+ and **npm** v9+
- **MongoDB** (free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster or local MongoDB instance)

### 1. Clone the repository

```bash
git clone [https://github.com/PranavS1546/jobtrakr.git](https://github.com/PranavS1546/jobtrakr.git)
cd jobtrakr
```

### 2. Install & configure the backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env` (`copy .env.example .env` on Windows PowerShell, `cp .env.example .env` on macOS/Linux) and update `MONGO_URI` without surrounding quotes:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/jobtrackr?retryWrites=true&w=majority
CLIENT_ORIGIN=http://localhost:5173
NODE_ENV=development
```

### 3. Install & configure the frontend

```bash
cd ../client
npm install
```

Copy `client/.env.example` to `client/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## Running the Application

### 1. Seed sample applications (optional)

```bash
cd server
npm run seed
```

### 2. Start the backend server

```bash
cd server
npm run dev
```

Verify the server is live at `http://localhost:5000/api/health`.

### 3. Start the frontend

In a second terminal:

```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser.

### 4. Run API smoke tests

With the backend running in another terminal:

```bash
cd server
npm test
```

Expected output:

```text
Running JobTrackr API smoke tests against http://localhost:5000/api...
All JobTrackr API smoke tests passed!
```

---

## Screenshots / Demonstration

- **Dashboard Overview (with Export CSV):**
  [./docs/dashboard.png]

- **CodeZero — POST Flow & Validation Trace:**
  [./docs/codezero-trace.jpg]

- **CodeZero — Expanded API Smoke Tests Passing:**
  [./docs/codezero-tests.png]

---

## AI Development Experience (Code0 VS Code Extension)

### How I Used Code0
I installed **CodeZero AI IDE (`frigga.code0`)** in VS Code, connected the repository (`PranavS1546/jobtrakr`) and **OpenRouter (`Auto (free)`)**, and used CodeZero to understand the backend request flow, implement a client-side CSV export feature, and expand automated API smoke tests. Every suggestion and edit was reviewed and independently verified locally before committing.

### Specific Development Tasks Using Code0

| # | Development Task | How Code0 Helped | What I Independently Verified | Final Outcome |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Trace `POST /api/applications` flow & validation rules | Mapped the full request lifecycle (router → middleware → controller → Mongoose → MongoDB), summarizing schema rules, `normalizeTags`, and `runValidators: true`. | Cross-checked the cited validation checks against `validateApplication.js`, `applicationController.js`, and `Application.js`. | Confirmed double validation (Express middleware + Mongoose schema) with clear field constraints. |
| 2 | Add client-side **Export CSV** feature | Proposed a client-side Blob export from the filtered `applications` state in `client/src/App.jsx`, added proper quote escaping, disabled the button when empty, and placed it next to **+ Add Application**. | Tested the button at `http://localhost:5173` and opened the downloaded `jobtrackr-applications.csv` in Excel to verify all 11 columns and 5 rows. | Working CSV export matching active filters with no extra backend endpoint needed. |
| 3 | Expand API smoke tests (`server/tests/api.test.js`) | Added assertions for status filtering (`GET /api/applications?status=Interview`) and `404` handling for nonexistent valid ObjectIds, importing `mongoose`. | Ran `npm test` against the live backend on `http://localhost:5000/api` (`All JobTrackr API smoke tests passed!`). | Expanded end-to-end smoke test suite passing with exit code 0. |

---

## Known Limitations

- **No authentication / multi-user support:** Built as a single-user tracker without login or JWT sessions.
- **No pagination yet:** `GET /api/applications` returns all matching records, which is fast for typical personal usage (< 500 applications).
- **Client-side filter state:** Active search/filter selections reset on browser refresh (could be synced to URL query parameters).
- **Automated UI tests:** Includes backend API smoke tests; frontend component tests can be added with Vitest and React Testing Library.