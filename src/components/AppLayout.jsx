import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import "../styles/Dashboard.css";

function AppLayout() {

  const [isOpen, setIsOpen] = useState(false);

  function closeSidebar() {
    setIsOpen(false);
  }

  return (
    <div className="dashboard-layout">
      {/* Top bar: sirf chhoti screen par dikhta hai */}
      <header className="mobile-topbar">
        <button
          type="button"
          className="menu-btn"
          aria-label="Open menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
        >
          <i className="bi bi-list"></i>
        </button>
        <span className="mobile-logo">
          Skill<b>Bridge</b>
        </span>
      </header>

      <Sidebar isOpen={isOpen} onClose={closeSidebar} />

      {isOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}

      <main className="dashboard-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;