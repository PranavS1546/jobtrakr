# JobTrackr — Placement & Internship Application CRM (MERN Stack)

JobTrackr is a full-stack web application built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js) to help students and developers organize job, internship, and campus placement applications in one clean workspace.

Instead of juggling scattered spreadsheets and email threads, JobTrackr tracks every application stage (`Applied`, `OA`, `Interview`, `Offer`, `Rejected`), upcoming interview/follow-up dates, compensation notes, and live funnel statistics.

---

## Features & Functionality

- **Full CRUD Management:** Add, view, edit, and delete applications with company, role, status, work mode (`Remote`, `Hybrid`, `On-site`), location, compensation, job link, applied date, next follow-up/interview date, tags, and notes.
- **Quick Pipeline Stage Updates:** Move an application between `Applied`, `OA`, `Interview`, `Offer`, and `Rejected` directly from its card.
- **Funnel Stats Dashboard:** Server-aggregated counts for every stage, overall funnel breakdown bar, and upcoming follow-up/interview count (next 7 days).
- **Search, Filter & Sort:** Search across company, role, location, notes, and tags; filter by status and work mode; sort by newest, oldest, soonest follow-up, or company name (A–Z).
- **Validation & Error Handling:** Server-side payload validation (including URL format checks and ObjectId checks), centralized error middleware returning structured JSON responses, and inline client-side error alerts.
- **Sample Seed Script:** Populate realistic placement applications immediately via `npm run seed`.

---

## Technologies Used

| Layer | Technology |
| :--- | :--- |
| Frontend | React 18, Vite, CSS3 |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Tooling | Dotenv, CORS, Morgan, Nodemon |
| AI Assistant | Code0 VS Code Extension |

---

## Application Architecture

```text
jobtrackr/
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
│   │   ├── App.jsx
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
- **MongoDB** (local instance or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

### 1. Clone the repository

```bash
git clone <your-public-github-repo-url>
cd jobtrackr
```

### 2. Install & configure the backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env` (`copy .env.example .env` on Windows PowerShell, `cp .env.example .env` on macOS/Linux):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobtrackr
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

---

## Screenshots / Demonstration

> **TODO before submission:** Add screenshots or a short screen recording GIF/link.
- Dashboard & Funnel Overview: `![Dashboard](./docs/dashboard.png)`
- Add / Edit Application Modal: `![Modal](./docs/modal.png)`
- Live Demo Link: `<add-link-if-deployed>`

---

## AI Development Experience (Code0 VS Code Extension)

> **TODO before submission:** After installing the [Code0 VS Code Extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0) and using it to review, extend, debug, or test this project, replace the placeholders below with your actual work.

### How I Used Code0
Summarize how you used Code0 during development (code walkthroughs, adding features, refactoring, debugging, or writing tests) and what you learned.

### Specific Development Tasks Using Code0 (3–5 Required)

| # | Development Task | How Code0 Helped | What I Independently Verified | Final Outcome |
| :--- | :--- | :--- | :--- | :--- |
| 1 | *[e.g., Validating job URLs & status transitions]* | *[Describe prompt & suggestion]* | *[e.g., Tested invalid URLs and statuses via API test]* | *[Result]* |
| 2 | *[e.g., MongoDB funnel stats aggregation]* | *[Describe prompt & suggestion]* | *[e.g., Matched counts against seeded data]* | *[Result]* |
| 3 | *[e.g., FilterBar search & empty state UX]* | *[Describe prompt & suggestion]* | *[e.g., Verified combined filters in browser]* | *[Result]* |
| 4 | *[Optional task]* | *[Describe]* | *[Describe]* | *[Result]* |
| 5 | *[Optional task]* | *[Describe]* | *[Describe]* | *[Result]* |

---

## Known Limitations

- **No authentication / multi-user support:** Built as a single-user tracker without login or JWT sessions.
- **No pagination yet:** `GET /api/applications` returns all matching records, which is fast for typical personal usage (< 500 applications).
- **Client-side filter state:** Active search/filter selections reset on browser refresh (could be synced to URL query parameters).
- **Automated UI tests:** Includes backend API smoke tests; frontend component tests can be added with Vitest and React Testing Library.
