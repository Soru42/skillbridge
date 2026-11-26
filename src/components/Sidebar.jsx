import { NavLink, useNavigate } from "react-router-dom";
import "../styles/Sidebar.css";
import { removeToken } from "../utils/api";
import { removeUser } from "../utils/storage";

function Sidebar({ isOpen, onClose }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        removeToken();   // token hatao
        removeUser();    // profile hatao
        onClose();       // mobile par menu band karo
        navigate("/login");
    };

    return (
        <div className={isOpen ? "sidebar sidebar-open" : "sidebar"}>

            <div className="sidebar-head">
                <h3 className="sidebar-logo">Skill<b style={{color:"#14B8A6"}}>Bridge</b></h3>
                <button
                    type="button"
                    className="sidebar-close"
                    aria-label="Close menu"
                    onClick={onClose}
                >
                    <i className="bi bi-x-lg"></i>
                </button>
            </div>

            <nav className="sidebar-nav">
                <NavLink to="/dashboard" className="sidebar-link" onClick={onClose}>
                    <i className="bi bi-grid"></i>
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/job-matcher" className="sidebar-link" onClick={onClose}>
                    <i className="bi bi-bullseye"></i>
                    <span>Job Matcher</span>
                </NavLink>

                <NavLink to="/roadmap" className="sidebar-link" onClick={onClose}>
                    <i className="bi bi-graph-up-arrow"></i>
                    <span>Learning Roadmap</span>
                </NavLink>

                <NavLink to="/saved-jobs" className="sidebar-link" onClick={onClose}>
                    <i className="bi bi-briefcase"></i>
                    <span>Saved Jobs</span>
                </NavLink>

                <NavLink to="/resume-builder" className="sidebar-link" onClick={onClose}>
                    <i className="bi bi-file-earmark-text"></i>
                    <span>Resume Builder</span>
                </NavLink>
            </nav>


            <div className="sidebar-bottom">
                {/* <NavLink to="/profile" className="sidebar-link" onClick={onClose}>
                    <i className="bi bi-person"></i>
                    <span>User Profile</span>
                </NavLink> */}

                {/* <NavLink to="/settings" className="sidebar-link" onClick={onClose}>
                    <i className="bi bi-gear"></i>
                    <span>Settings</span>
                </NavLink> */}

                <button type="button" className="sidebar-link sidebar-logout" onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right"></i>
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
}

export default Sidebar;