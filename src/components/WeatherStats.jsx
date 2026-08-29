function WeatherStats({ weather }) {
  const current = weather.current;

  const sunrise = new Date(
    weather.daily.sunrise[0]
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const sunset = new Date(
    weather.daily.sunset[0]
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="stats-grid">

      <div className="stat-card">
        <div className="stat-icon">💧</div>
        <p>Humidity</p>
        <h3>{current.relative_humidity_2m}%</h3>
      </div>

      <div className="stat-card">
        <div className="stat-icon">💨</div>
        <p>Wind Speed</p>
        <h3>{current.wind_speed_10m} km/h</h3>
      </div>

      <div className="stat-card">
        <div className="stat-icon">🌡️</div>
        <p>Pressure</p>
        <h3>
          {Math.round(current.surface_pressure)} hPa
        </h3>
      </div>

      <div className="stat-card">
        <div className="stat-icon">👁️</div>
        <p>Visibility</p>
        <h3>
          {Math.round(
            weather.hourly.visibility[0] / 1000
          )} km
        </h3>
      </div>

      <div className="stat-card">
        <div className="stat-icon">☀️</div>
        <p>UV Index</p>
        <h3>
          {current.uv_index ?? "N/A"}
        </h3>
      </div>

      <div className="stat-card">
        <div className="stat-icon">🌅</div>
        <p>Sunrise</p>
        <h3>{sunrise}</h3>
      </div>

      <div className="stat-card">
        <div className="stat-icon">🌇</div>
        <p>Sunset</p>
        <h3>{sunset}</h3>
      </div>

    </section>
  );
}

export default WeatherStats;