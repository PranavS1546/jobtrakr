export default function ApplicationCard({ application, onEdit, onDelete, onStatusChange }) {
  const formatDate = (value) => {
    if (!value) return "—";
    return new Date(value).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const followUpDate = application.nextFollowUpDate
    ? new Date(application.nextFollowUpDate)
    : null;
  const isActive = !["Offer", "Rejected"].includes(application.status);
  const diffDays = followUpDate
    ? Math.ceil((followUpDate - today) / (1000 * 60 * 60 * 24))
    : null;
  const showUpcomingBadge = isActive && diffDays !== null && diffDays >= 0 && diffDays <= 7;

  return (
    <article className="app-card">
      <div className="card-top">
        <div className="badge-group">
          <span className={`badge mode-${application.workMode.toLowerCase().replace("-", "")}`}>
            {application.workMode}
          </span>
          {showUpcomingBadge && (
            <span className="badge badge-upcoming">
              {diffDays === 0 ? "Follow-up Today" : `In ${diffDays}d`}
            </span>
          )}
        </div>

        <select
          className={`status-select status-${application.status.toLowerCase()}`}
          value={application.status}
          onChange={(e) => onStatusChange(application._id, e.target.value)}
          aria-label={`Change stage for ${application.company}`}
        >
          <option value="Applied">Applied</option>
          <option value="OA">OA</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div>
        <h3 className="company-name">{application.company}</h3>
        <p className="role-title">{application.role}</p>
      </div>

      <div className="card-details">
        <span>{application.location || "Location not set"}</span>
        {application.compensation && (
          <span className="compensation">{application.compensation}</span>
        )}
      </div>

      {application.notes && <p className="card-notes">{application.notes}</p>}

      {application.tags?.length > 0 && (
        <div className="tag-list">
          {application.tags.map((tag) => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="card-dates">
        <span>Applied: <strong>{formatDate(application.appliedDate)}</strong></span>
        <span>Follow-up: <strong>{formatDate(application.nextFollowUpDate)}</strong></span>
      </div>

      <div className="card-actions">
        {application.jobUrl ? (
          <a
            href={application.jobUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-link"
          >
            Job Post ↗
          </a>
        ) : (
          <span />
        )}
        <div className="action-btns">
          <button className="btn btn-secondary" onClick={() => onEdit(application)}>
            Edit
          </button>
          <button className="btn btn-danger" onClick={() => onDelete(application)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
