import { useCallback, useEffect, useState } from "react";
import ApplicationCard from "./components/ApplicationCard.jsx";
import ApplicationFormModal from "./components/ApplicationFormModal.jsx";
import FilterBar from "./components/FilterBar.jsx";
import StatsBar from "./components/StatsBar.jsx";
import {
  createApplication,
  deleteApplication,
  fetchApplications,
  fetchStats,
  updateApplication,
} from "./services/api.js";

const DEFAULT_FILTERS = {
  search: "",
  status: "All",
  workMode: "All",
  sort: "newest",
};

const DEFAULT_STATS = {
  total: 0,
  applied: 0,
  oa: 0,
  interview: 0,
  offer: 0,
  rejected: 0,
  upcomingFollowUps: 0,
};

export default function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(DEFAULT_STATS);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [appsRes, statsRes] = await Promise.all([
        fetchApplications(filters),
        fetchStats(),
      ]);
      setApplications(appsRes.data || []);
      setStats(statsRes.data || DEFAULT_STATS);
    } catch (err) {
      setError(
        err.message || "Unable to load applications. Is the backend server running?"
      );
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(loadData, 200);
    return () => clearTimeout(timer);
  }, [loadData]);

  const handleOpenCreate = () => {
    setEditingApplication(null);
    setModalOpen(true);
  };

  const handleEdit = (application) => {
    setEditingApplication(application);
    setModalOpen(true);
  };

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      if (editingApplication) {
        await updateApplication(editingApplication._id, payload);
      } else {
        await createApplication(payload);
      }
      setModalOpen(false);
      setEditingApplication(null);
      await loadData();
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id, nextStatus) => {
    try {
      await updateApplication(id, { status: nextStatus });
      await loadData();
    } catch (err) {
      setError(err.message || "Failed to update application stage.");
    }
  };

  const handleDelete = async (application) => {
    const confirmed = window.confirm(
      `Delete application for ${application.role} at ${application.company}?`
    );
    if (!confirmed) return;

    try {
      await deleteApplication(application._id);
      await loadData();
    } catch (err) {
      setError(err.message || "Failed to delete application.");
    }
  };

  // Export CSV function
  const exportCSV = useCallback(() => {
    if (applications.length === 0) return;

    const header = [
      "Company",
      "Role",
      "Status",
      "Work Mode",
      "Location",
      "Compensation",
      "Job URL",
      "Applied Date",
      "Next Follow-up Date",
      "Tags",
      "Notes",
    ];

    const rows = applications.map((app) => {
      const row = [
        `"${app.company.replace(/"/g, '""')}"`,
        `"${app.role.replace(/"/g, '""')}"`,
        `"${app.status}"`,
        `"${app.workMode}"`,
        `"${app.location}"`,
        `"${app.compensation}"`,
        `"${app.jobUrl}"`,
        new Date(app.appliedDate).toISOString().split("T")[0],
        app.nextFollowUpDate
          ? new Date(app.nextFollowUpDate).toISOString().split("T")[0]
          : "",
        `"${app.tags.join(", ")}"`,
        `"${app.notes.replace(/"/g, '""')}"`,
      ];
      return row.join(",");
    });

    const csvContent = [header.join(","), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "jobtrackr-applications.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [applications]);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", marginTop: "0.5rem" }}>
          <h1>JobTrackr</h1>
          <p className="subtitle">
            Placement & internship application CRM powered by the MERN stack
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <button
              className="btn btn-secondary"
              onClick={exportCSV}
              disabled={applications.length === 0}
            >
              Export CSV
            </button>
            <button className="btn btn-primary" onClick={handleOpenCreate}>
              + Add Application
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <StatsBar stats={stats} />
        <FilterBar filters={filters} onChange={setFilters} />

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="state-box">Loading applications...</div>
        ) : applications.length === 0 ? (
          <div className="state-box">
            <p>No applications match your current filters.</p>
            <button className="btn btn-secondary" onClick={handleOpenCreate}>
              Add your first application
            </button>
          </div>
        ) : (
          <section className="cards-grid" aria-label="Applications list">
            {applications.map((application) => (
              <ApplicationCard
                key={application._id}
                application={application}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </section>
        )}
      </main>

      <ApplicationFormModal
        isOpen={modalOpen}
        initialApplication={editingApplication}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        submitting={submitting}
      />
    </div>
  );
}
