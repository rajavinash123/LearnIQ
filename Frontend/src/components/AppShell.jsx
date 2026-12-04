import { Link, NavLink, useNavigate } from "react-router-dom";
import { BarChart3, BookOpen, BrainCircuit, CalendarDays, ClipboardList, Home, LogOut, Menu, UserRound, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../features/auth/hooks/useAuth";

const links = [
  ["/app", "Overview", Home],
  ["/app/activity", "Activity", CalendarDays],
  ["/app/assessment", "Assessments", ClipboardList],
  ["/app/analysis", "Weekly analysis", BarChart3],
  ["/app/plan", "Learning plan", BookOpen],
  ["/app/profile", "Profile", UserRound],
];

export default function AppShell({ children }) {
  const { user, handlerLogout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const logout = async () => { await handlerLogout(); navigate("/"); };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <Link className="brand" to="/" aria-label="Go to LearnIQ home"><span className="brand-mark"><BrainCircuit size={19} /></span><span>Learn<span>IQ</span></span></Link>
        <div className="workspace-label">YOUR WORKSPACE</div>
        <nav className="side-nav">
          {links.map(([to, label, Icon]) => <NavLink key={to} to={to} end={to === "/app"} onClick={() => setOpen(false)} className={({ isActive }) => `side-link ${isActive ? "active" : ""}`}><Icon size={18} />{label}</NavLink>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="mini-profile"><div className="avatar">{user?.name?.slice(0, 1) || "L"}</div><div><strong>{user?.name || "Learner"}</strong><span>{user?.email || "Personal account"}</span></div></div>
          <button className="logout-link" onClick={logout}><LogOut size={17} />Log out</button>
        </div>
      </aside>
      <div className="main-column">
        <header className="topbar"><button className="icon-button mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X size={20} /> : <Menu size={20} />}</button><div className="crumb">Workspace <span>/</span> <b>Learning overview</b></div><div className="topbar-user"><span className="status-dot" /> Learning streak <strong>4 days</strong></div></header>
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
