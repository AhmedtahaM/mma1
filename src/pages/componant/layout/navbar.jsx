import React from 'react';
import { NavLink } from 'react-router-dom';


function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-500 ">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
      
          <img src="../../../public/imgs/image-removebg-preview.png" alt="" 
            className="rounded-full w-24 h-24 start-0"/>
        
        </div>

        <div className="hidden sm:flex gap-6">
       <NavLink  to="/" className="text-white decoration-none font-medium hover:text-pink-200 transition-colors duration-300">
        home
       </NavLink>
       <NavLink  to="/nooo" className="text-white font-medium hover:text-pink-200 transition-colors duration-300">
        noo
       </NavLink>
       <NavLink  to="/hii" className="text-white font-medium hover:text-pink-200 transition-colors duration-300">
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