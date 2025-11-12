import "./App.css";

function App() {
  return (
    <main className="app">
      <section className="app-container">
        <header className="header">
          <div className="header-left">
            <h1>My Demo App</h1>
            <nav className="nav-links">
              <a href="#">Home</a>
              <a href="#">Reports</a>
              <a href="#">Analytics</a>
              <a href="#">Settings</a>
            </nav>
          </div>
          <div className="header-right">
            <input type="text" placeholder="Search..." />
            <button>Profile</button>
          </div>
        </header>
        <div className="page-container">
          <aside className="sidebar">
            <nav className="sidebar-menu">
              <ul>
                <li>
                  <a href="#">🏠 Dashboard</a>
                </li>
                <li>
                  <a href="#">📊 Insights</a>
                </li>
                <li>
                  <a href="#">📁 Projects</a>
                </li>
                <li>
                  <a href="#">⚙️ Settings</a>
                </li>
                <li>
                  <a href="#">❓ Help</a>
                </li>
              </ul>
            </nav>
          </aside>
          <div className="page">
            <div className="page-contents">
              <section className="breadcrumbs">
                <a href="#">Home</a> ›<a href="#">Analytics</a> ›
                <span>Spotter Dashboard</span>
              </section>
              <section className="page-section">
                <div>Thoughtspot Spotter Embed Goes here</div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
