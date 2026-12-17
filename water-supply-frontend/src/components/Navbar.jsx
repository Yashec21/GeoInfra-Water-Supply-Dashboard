import { Bell, Menu } from "lucide-react";

export default function Navbar({ onMenuClick, activePage }) {
  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={onMenuClick} aria-label="Open menu"><Menu size={21} /></button>
      <div className="breadcrumbs"><span>Workspace</span><span className="crumb-separator">/</span><strong>{activePage}</strong></div>
      <div className="topbar-actions">
        <span className="environment-label"><i /> LIVE WORKSPACE</span>
        <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><i /></button>
        <div className="top-avatar">YA</div>
      </div>
    </header>
  );
}
