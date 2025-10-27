import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../../../assets/imgs2/logo.png';

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-transparent' : 'bg-gray-400 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl  px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
      
           <img 
            src={logo}
            alt="Logo"
            className="pl-20  start-0 w-50 h-25 " 
          />
        
        </div>

        <div className="hidden sm:flex no-underline gap-6">
          <NavLink to="/" className="text-white no-underline font-medium hover:text-pink-200 transition-colors duration-300">
            home
          </NavLink>
          <NavLink to="/nooo" className="text-white no-underline font-medium hover:text-pink-200 transition-colors duration-300">
            noo
          </NavLink>
          <NavLink to="/hii" className="text-white no-underline font-medium hover:text-pink-200 transition-colors duration-300">
            hii
          </NavLink>
        </div>

        <div className="sm:hidden">
          <button 
            aria-label="Open menu" 
            className="text-white hover:text-pink-200 transition-colors duration-300"
          >
            ☰
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;