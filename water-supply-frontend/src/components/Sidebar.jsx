import { Activity, Droplets, FolderKanban, LayoutDashboard, MapPin, Settings, X } from "lucide-react";

const items = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Projects", icon: FolderKanban },
  { label: "Locations", icon: MapPin }
];

export default function Sidebar({ activePage, onNavigate, mobileOpen, onClose }) {
  return (
    <>
      {mobileOpen && <button className="sidebar-backdrop" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Droplets size={23} /></div>
          <div><strong>GeoInfra</strong><span>PROJECT MANAGEMENT</span></div>
          <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close menu"><X size={19} /></button>
        </div>

        <div className="nav-caption">WORKSPACE</div>
        <nav className="side-nav">
          {items.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${activePage === label ? "active" : ""}`}
              onClick={() => { onNavigate(label); onClose(); }}>
              <Icon size={18} /><span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="nav-caption">PREFERENCES</div>
          <button className={`nav-item ${activePage === "Settings" ? "active" : ""}`}
            onClick={() => { onNavigate("Settings"); onClose(); }}>
            <Settings size={18} /><span>Settings</span>
          </button>
          <div className="sidebar-user">
            <div className="user-avatar">GI</div>
            <div><strong>GeoInfra Admin</strong><span>Project Administrator</span></div>
            <Activity size={16} className="user-status" />
          </div>
        </div>
      </aside>
    </>
  );
}
