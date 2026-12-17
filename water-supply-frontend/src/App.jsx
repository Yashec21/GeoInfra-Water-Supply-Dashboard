import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="main-column">
        <Navbar activePage={activePage} onMenuClick={() => setMobileOpen(true)} />
        {activePage === "Dashboard" || activePage === "Projects" ? (
          <Dashboard key={activePage} />
        ) : (
          <main className="page-content"><div className="page-title-row"><div><span className="eyebrow">WORKSPACE</span><h1>{activePage}</h1><p>This section is reserved for future enhancements.</p></div></div><div className="surface placeholder-panel">The {activePage.toLowerCase()} section is not part of the current assignment scope.</div></main>
        )}
      </div>
    </div>
  );
}
