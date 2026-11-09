import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaBars, FaMoon, FaSun, FaXmark } from 'react-icons/fa6';
import toast from 'react-hot-toast';
import Logo from './Logo';
import Avatar from './Avatar';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const linkClass = ({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`;

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setUserOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('You have been logged out. See you soon!');
    } catch {
      toast.error('We could not log you out just now. Please try again.');
    }
  };

  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Logo />

        <nav id="primary-nav" className={`navbar__links${menuOpen ? ' is-open' : ''}`} aria-label="Primary">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/explore" className={linkClass}>
            Explore Artworks
          </NavLink>
          {user && (
            <>
              <NavLink to="/add-artwork" className={linkClass}>
                Add Artwork
              </NavLink>
              <NavLink to="/my-gallery" className={linkClass}>
                My Gallery
              </NavLink>
              <NavLink to="/my-favorites" className={linkClass}>
                My Favorites
              </NavLink>
            </>
          )}
          {!user && (
            <div className="navbar__panel-auth">
              <Link to="/login" className="btn btn-ghost">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Register
              </Link>
            </div>
          )}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${nextTheme} mode`}
            data-tooltip-id="app-tooltip"
            data-tooltip-content={`Switch to ${nextTheme} mode`}
          >
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>

          {user ? (
            <div
              className={`user-menu${userOpen ? ' is-open' : ''}`}
              onMouseEnter={() => setUserOpen(true)}
              onMouseLeave={() => setUserOpen(false)}
            >
              <button
                type="button"
                className="user-menu__trigger"
                aria-haspopup="true"
                aria-expanded={userOpen}
                aria-label="Open account menu"
                onClick={() => setUserOpen((open) => !open)}
              >
                <Avatar src={user.photoURL} name={user.displayName || user.email} size={38} />
              </button>
              <div className="user-menu__panel">
                <div className="user-menu__card">
                  <div>
                    <p className="user-menu__name">{user.displayName || 'Artify artist'}</p>
                    <p className="user-menu__email">{user.email}</p>
                  </div>
                  <Link to={`/artists/${user.uid}`} className="btn btn-ghost btn-sm btn-block">
                    My profile
                  </Link>
                  <button type="button" className="btn btn-primary btn-sm btn-block" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="navbar__auth">
              <Link to="/login" className="btn btn-ghost btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </div>
          )}

          <button
            type="button"
            className="icon-btn navbar__burger"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
}
