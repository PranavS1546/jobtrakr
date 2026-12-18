export default function FilterBar({ filters, onChange }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <section className="filter-bar" aria-label="Filter applications">
      <input
        type="search"
        className="input search-input"
        placeholder="Search company, role, location, tag, or notes..."
        value={filters.search}
        onChange={(e) => update("search", e.target.value)}
      />

      <select
        className="input"
        value={filters.status}
        onChange={(e) => update("status", e.target.value)}
        aria-label="Filter by status"
      >
        <option value="All">All Stages</option>
        <option value="Applied">Applied</option>
        <option value="OA">OA / Test</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>

      <select
        className="input"
        value={filters.workMode}
        onChange={(e) => update("workMode", e.target.value)}
        aria-label="Filter by work mode"
      >
        <option value="All">All Modes</option>
        <option value="Remote">Remote</option>
        <option value="Hybrid">Hybrid</option>
        <option value="On-site">On-site</option>
      </select>

      <select
        className="input"
        value={filters.sort}
        onChange={(e) => update("sort", e.target.value)}
        aria-label="Sort applications"
      >
        <option value="newest">Newest applied</option>
        <option value="oldest">Oldest applied</option>
        <option value="followUp">Soonest follow-up</option>
        <option value="company">Company (A–Z)</option>
      </select>
    </section>
  );
}
