import { useEffect, useState } from "react";

const todayISO = () => new Date().toISOString().slice(0, 10);

const INITIAL_FORM = {
  company: "",
  role: "",
  status: "Applied",
  workMode: "Hybrid",
  location: "",
  compensation: "",
  jobUrl: "",
  appliedDate: todayISO(),
  nextFollowUpDate: "",
  tags: "",
  notes: "",
};

export default function ApplicationFormModal({
  isOpen,
  initialApplication,
  onClose,
  onSubmit,
  submitting,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialApplication) {
      setForm({
        company: initialApplication.company || "",
        role: initialApplication.role || "",
        status: initialApplication.status || "Applied",
        workMode: initialApplication.workMode || "On-site",
        location: initialApplication.location || "",
        compensation: initialApplication.compensation || "",
        jobUrl: initialApplication.jobUrl || "",
        appliedDate: initialApplication.appliedDate
          ? initialApplication.appliedDate.slice(0, 10)
          : todayISO(),
        nextFollowUpDate: initialApplication.nextFollowUpDate
          ? initialApplication.nextFollowUpDate.slice(0, 10)
          : "",
        tags: (initialApplication.tags || []).join(", "),
        notes: initialApplication.notes || "",
      });
    } else {
      setForm({ ...INITIAL_FORM, appliedDate: todayISO() });
    }
    setError("");
  }, [initialApplication, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.company.trim().length < 2) {
      setError("Company name must be at least 2 characters.");
      return;
    }
    if (form.role.trim().length < 2) {
      setError("Role title must be at least 2 characters.");
      return;
    }

    setError("");
    const payload = {
      company: form.company.trim(),
      role: form.role.trim(),
      status: form.status,
      workMode: form.workMode,
      location: form.location.trim(),
      compensation: form.compensation.trim(),
      jobUrl: form.jobUrl.trim(),
      appliedDate: form.appliedDate || todayISO(),
      nextFollowUpDate: form.nextFollowUpDate || null,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      notes: form.notes.trim(),
    };

    try {
      await onSubmit(payload);
    } catch (err) {
      setError(err.message || "Failed to save application.");
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modal-header">
          <h2>{initialApplication ? "Edit Application" : "Add Application"}</h2>
          <button className="btn-icon" onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && <div className="alert alert-error">{error}</div>}

          <div className="field-row">
            <label className="field">
              <span>Company *</span>
              <input
                type="text"
                className="input"
                required
                maxLength={80}
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="e.g. Frigga Cloud Labs"
              />
            </label>

            <label className="field">
              <span>Role *</span>
              <input
                type="text"
                className="input"
                required
                maxLength={100}
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="e.g. Software Developer Intern"
              />
            </label>
          </div>

          <div className="field-row">
            <label className="field">
              <span>Stage</span>
              <select
                className="input"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="Applied">Applied</option>
                <option value="OA">OA</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </label>

            <label className="field">
              <span>Work Mode</span>
              <select
                className="input"
                value={form.workMode}
                onChange={(e) => setForm({ ...form, workMode: e.target.value })}
              >
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </label>
          </div>

          <div className="field-row">
            <label className="field">
              <span>Location</span>
              <input
                type="text"
                className="input"
                maxLength={80}
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g. Pune / Bengaluru"
              />
            </label>

            <label className="field">
              <span>Compensation / Stipend</span>
              <input
                type="text"
                className="input"
                maxLength={40}
                value={form.compensation}
                onChange={(e) => setForm({ ...form, compensation: e.target.value })}
                placeholder="e.g. 6 LPA or 25k/mo"
              />
            </label>
          </div>

          <div className="field-row">
            <label className="field">
              <span>Applied Date</span>
              <input
                type="date"
                className="input"
                value={form.appliedDate}
                onChange={(e) => setForm({ ...form, appliedDate: e.target.value })}
              />
            </label>

            <label className="field">
              <span>Next Follow-up / Interview</span>
              <input
                type="date"
                className="input"
                value={form.nextFollowUpDate}
                onChange={(e) => setForm({ ...form, nextFollowUpDate: e.target.value })}
              />
            </label>
          </div>

          <label className="field">
            <span>Job Post URL</span>
            <input
              type="url"
              className="input"
              maxLength={500}
              value={form.jobUrl}
              onChange={(e) => setForm({ ...form, jobUrl: e.target.value })}
              placeholder="https://..."
            />
          </label>

          <label className="field">
            <span>Tags (comma-separated)</span>
            <input
              type="text"
              className="input"
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
              placeholder="campus, mern, internship"
            />
          </label>

          <label className="field">
            <span>Notes</span>
            <textarea
              className="input textarea"
              rows={3}
              maxLength={2000}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Interview topics, recruiter contact, assessment deadline..."
            />
          </label>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting
                ? "Saving..."
                : initialApplication
                ? "Save Changes"
                : "Add Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
