function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">

      <div className="brand">
        <div className="brand-icon">🌤️</div>

        <div>
          <h1>Weatherly</h1>
          <span>Weather Dashboard</span>
        </div>
      </div>

      <button
        className="theme-button"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

    </nav>
  );
}

export default Navbar;