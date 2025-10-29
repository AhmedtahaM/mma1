import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import logo from '../../../assets/imgs2/logo.png';

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(localStorage.getItem('auth_token')));
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    const handleStorage = () => setIsAuthenticated(Boolean(localStorage.getItem('auth_token')));
    const handleKey = (e) => { if (e.key === 'Escape') setMobileOpen(false); };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('storage', handleStorage);
    window.addEventListener('keydown', handleKey);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  // lock body scroll when mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const linkClass = ({ isActive }) =>
    `no-underline block px-2 py-2 ${isActive ? 'text-pink-200' : 'text-white'} hover:text-pink-200 transition-colors`;

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    setIsAuthenticated(false);
    setMobileOpen(false);
    navigate('/', { replace: true });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-transparent' : 'bg-gray-800/80 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img src={logo} alt="Logo" className="w-36 h-auto object-contain" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden sm:flex items-center gap-6">
          <NavLink to="/" end className="text-white hover:text-pink-200 transition-colors">
            Home
          </NavLink>
          <NavLink to="/competitions" className="text-white hover:text-pink-200 transition-colors">
            Competitions
          </NavLink>
          <NavLink to="/courses" className="text-white hover:text-pink-200 transition-colors">
            Courses
          </NavLink>
          <NavLink to="/trophies" className="text-white hover:text-pink-200 transition-colors">
            Trophies
          </NavLink>

          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-500 transition-colors"
            >
              Logout
            </button>
          ) : (
            <NavLink
              to="/login"
              className="px-4 py-2 bg-white text-gray-800 rounded-md hover:bg-gray-100 transition-colors"
            >
              Login
            </NavLink>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="sm:hidden">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-white hover:text-pink-200 transition-colors"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-[65px] left-0 right-0 bg-gray-800 transform transition-transform duration-300 sm:hidden ${
          mobileOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="px-4 py-6 space-y-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `block py-2 px-4 text-white hover:text-pink-200 ${isActive ? 'text-pink-200' : ''}`
            }
            onClick={() => setMobileOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/competitions"
            className={({ isActive }) =>
              `block py-2 px-4 text-white hover:text-pink-200 ${isActive ? 'text-pink-200' : ''}`
            }
            onClick={() => setMobileOpen(false)}
          >
            Competitions
          </NavLink>
          <NavLink
            to="/courses"
            className={({ isActive }) =>
              `block py-2 px-4 text-white hover:text-pink-200 ${isActive ? 'text-pink-200' : ''}`
            }
            onClick={() => setMobileOpen(false)}
          >
            Courses
          </NavLink>
          <NavLink
            to="/trophies"
            className={({ isActive }) =>
              `block py-2 px-4 text-white hover:text-pink-200 ${isActive ? 'text-pink-200' : ''}`
            }
            onClick={() => setMobileOpen(false)}
          >
            Trophies
          </NavLink>

          {/* Login/Logout Button */}
          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="w-full text-center py-2 px-4 text-white hover:text-pink-200 transition-colors"
            >
              Logout
            </button>
          ) : (
            <NavLink
              to="/login"
              className="block py-2 px-4 text-white hover:text-pink-200"
              onClick={() => setMobileOpen(false)}
            >
              Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;