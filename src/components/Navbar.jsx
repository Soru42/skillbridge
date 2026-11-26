
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
    const [openMenu, setOpenMenu] = useState(false);

    const closeMenu = () => setOpenMenu(false);

    // Close mobile menu with Escape key
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const getNavClass = ({ isActive }) =>
        `sb-nav-link ${isActive ? "active" : ""}`;

    return (
        <header className="sb-header">
            <nav className="sb-navbar">
                <div className="sb-container">

                    {/* Brand */}
                    <Link
                        to="/"
                        className="sb-brand"
                        onClick={closeMenu}
                        aria-label="SkillBridge Home"
                    >
                        <span className="sb-brand-text">
                            Skill<span>Bridge</span>
                        </span>
                        <span className="sb-brand-dot"></span>
                    </Link>

                    {/* Mobile Toggle */}
                    <button
                        type="button"
                        className={`sb-menu-toggle ${openMenu ? "open" : ""}`}
                        onClick={() => setOpenMenu(!openMenu)}
                        aria-label={openMenu ? "Close menu" : "Open menu"}
                        aria-expanded={openMenu}
                        aria-controls="sb-navigation"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    {/* Navigation */}
                    <div
                        id="sb-navigation"
                        className={`sb-nav-content ${openMenu ? "show" : ""}`}
                    >
                        <ul className="sb-nav-list">

                            <li>
                                <NavLink
                                    to="/"
                                    end
                                    className={getNavClass}
                                    onClick={closeMenu}
                                >
                                    Home
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/dashboard"
                                    className={getNavClass}
                                    onClick={closeMenu}
                                >
                                    Dashboard
                                </NavLink>
                            </li>

                        </ul>

                        {/* Authentication Buttons */}
                        <div className="sb-nav-actions">

                            <NavLink
                                to="/login"
                                className="sb-login-btn"
                                onClick={closeMenu}
                            >
                                Login
                            </NavLink>

                            <NavLink
                                to="/signup"
                                className="sb-signup-btn"
                                onClick={closeMenu}
                            >
                                Get Started
                                <span className="sb-btn-arrow">→</span>
                            </NavLink>

                        </div>
                    </div>

                </div>
            </nav>
        </header>
    );
};

export default Navbar;
