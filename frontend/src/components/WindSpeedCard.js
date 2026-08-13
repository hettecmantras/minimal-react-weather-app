export default function WindSpeedCard({ location, weather }) {
  const current = weather.current;
  const speed = Math.round(current.wind_speed_10m);
  const updatedAt = new Date(current.time).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  return (
    <section className="wind-card" aria-label={`Wind speed in ${location.name}`}>
      <p className="eyebrow">Current wind</p>
      <h2>{location.name}</h2>
      <p className="location-details">
        {[location.admin1, location.country].filter(Boolean).join(', ')}
      </p>

      <div className="wind-speed-display">
        <span className="wind-icon" aria-hidden="true">💨</span>
        <span className="wind-speed-value">{speed}</span>
        <span className="wind-speed-unit">km/h</span>
      </div>
      <p className="wind-description">The wind is moving at {speed} kilometers per hour.</p>
      <p className="updated">Updated at {updatedAt}</p>
    </section>
  );
}
