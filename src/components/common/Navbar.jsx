
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import './Navbar.css';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();

  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const links = isAuthenticated
    ? [
        ['/', 'Home'],
        ['/dashboard', 'Dashboard'],
        ['/departments', 'Departments'],
        ['/employees', 'Employees'],
        ['/operations', 'Operations'],
        ['/skills-matrix', 'Skills Matrix'],
        ['/training', 'Training'],
        ['/yamazumi', 'Yamazumi'],
      ]
    : [['/', 'Home']];

  const close = () => setOpen(false);

  const doLogout = () => {
    close();
    logout();
    navigate('/');
  };

  // Authentication Actions
  const renderActions = () => (
    isAuthenticated ? (
      <>
        <div className="nav-profile">
          <span className="nav-avatar">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </span>

          <span className="nav-user">
            Hi, {user?.name?.split(' ')[0] || 'User'}
          </span>
        </div>

        <button
          type="button"
          className="nav-logout"
          onClick={doLogout}
        >
          Logout
        </button>
      </>
    ) : (
      <>
        <Link to="/login" className="nav-login" onClick={close}>
          Login
        </Link>

        <Link to="/signup" className="nav-get-started" onClick={close}>
          Get Started <span>→</span>
        </Link>
      </>
    )
  );

  return (
    <header className="navbar">
      <div className="nav-inner">

        {/* BRAND */}
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-mark">Y</span>

          <span className="brand-text">
            YaMa<span>Skill’s</span>
            <small>MANUFACTURING SKILLS PLATFORM</small>
          </span>
        </Link>

        {/* NAVIGATION */}
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(([to, title]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={close}
              className={({ isActive }) =>
                isActive ? 'active' : ''
              }
            >
              {title}
            </NavLink>
          ))}

          <div className="nav-actions-mobile">
            {renderActions()}
          </div>
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="nav-actions">
          {renderActions()}
        </div>

        {/* MOBILE MENU */}
        <button
          type="button"
          className="burger"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>

      </div>
    </header>
  );
}
