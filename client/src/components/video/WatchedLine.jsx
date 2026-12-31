/** A thin line showing how much of a lecture was watched so far. `fraction` is 0 to 1. */
export function WatchedLine({ fraction, label = true }) {
  const percent = Math.round(Math.min(1, Math.max(0, fraction || 0)) * 100);
  if (percent <= 0) return null;
  return (
    <div className="watched" title={`${percent}% watched`}>
      <div className="watched-line" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label="Watched so far">
        <span style={{ width: `${percent}%` }} />
      </div>
      {label && <small>{percent >= 100 ? 'Watched' : `${percent}% watched`}</small>}
    </div>
  );
}
