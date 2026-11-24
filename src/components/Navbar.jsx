import { Link, NavLink } from 'react-router-dom';
import '../styles/Navbar.css';
import { useState } from 'react';

const Navbar = () => {
    const [openMenu, setOpenMenu] = useState(false);

    // Link dabane par phone ka menu band ho jaye
    function closeMenu() {
        setOpenMenu(false);
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark navbar-sb">
            <div className="container">
                <Link to="/" className="navbar-brand" onClick={closeMenu}>
                    Skill<b>Bridge</b>
                </Link>

                <button
                    type="button"
                    className="navbar-toggler"
                    aria-label="Toggle navigation"
                    aria-expanded={openMenu}
                    onClick={() => setOpenMenu(!openMenu)}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className={openMenu ? 'collapse navbar-collapse show' : 'collapse navbar-collapse'}>
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <NavLink to="/" end className="nav-link" onClick={closeMenu}>Home</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/dashboard" className="nav-link" onClick={closeMenu}>Dashboard</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/login" className="nav-link nav-btn-outline" onClick={closeMenu}>Login</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/signup" className="nav-link nav-btn-filled" onClick={closeMenu}>Sign Up</NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;