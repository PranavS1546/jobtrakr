export default function StatsBar({ stats }) {
  const cards = [
    { label: "Total", value: stats.total, tone: "total" },
    { label: "Applied", value: stats.applied, tone: "applied" },
    { label: "OA / Test", value: stats.oa, tone: "oa" },
    { label: "Interview", value: stats.interview, tone: "interview" },
    { label: "Offers", value: stats.offer, tone: "offer" },
    { label: "Rejected", value: stats.rejected, tone: "rejected" },
    { label: "Due in 7d", value: stats.upcomingFollowUps, tone: "upcoming" },
  ];

  const total = stats.total || 0;
  const pct = (count) => (total > 0 ? Math.round((count / total) * 100) : 0);

  return (
    <section className="stats-wrapper" aria-label="Application funnel statistics">
      <div className="stats-grid">
        {cards.map((card) => (
          <article key={card.label} className={`stat-card stat-${card.tone}`}>
            <span className="stat-label">{card.label}</span>
            <strong className="stat-value">{card.value ?? 0}</strong>
          </article>
        ))}
      </div>

      {total > 0 && (
        <div className="funnel-bar-card">
          <div className="funnel-header">
            <span>Pipeline Breakdown</span>
            <span className="muted-text">{total} total application{total === 1 ? "" : "s"}</span>
          </div>
          <div className="funnel-track" role="img" aria-label="Pipeline stage distribution">
            <div className="funnel-seg seg-applied" style={{ width: `${pct(stats.applied)}%` }} />
            <div className="funnel-seg seg-oa" style={{ width: `${pct(stats.oa)}%` }} />
            <div className="funnel-seg seg-interview" style={{ width: `${pct(stats.interview)}%` }} />
            <div className="funnel-seg seg-offer" style={{ width: `${pct(stats.offer)}%` }} />
            <div className="funnel-seg seg-rejected" style={{ width: `${pct(stats.rejected)}%` }} />
          </div>
        </div>
      )}
    </section>
  );
}
