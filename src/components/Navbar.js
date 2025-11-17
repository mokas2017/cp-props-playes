/**
 * Navbar Component
 * 
 * A responsive navigation bar built with Tailwind CSS.
 * Features a modern design with a logo, navigation links, and mobile menu.
 * 
 * @component
 */

import React, { useState } from 'react';

const Navbar = () => {
  // State to handle mobile menu toggle
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-gradient-to-r from-gray-800 to-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <div className="flex items-center">
            <span className="text-3xl mr-2">⚽</span>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400">
              Players Roster
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="#home" 
              className="hover:text-blue-400 transition duration-300 font-medium"
            >
              Home
            </a>
            <a 
              href="#players" 
              className="hover:text-blue-400 transition duration-300 font-medium"
            >
              Players
            </a>
            <a 
              href="#about" 
              className="hover:text-blue-400 transition duration-300 font-medium"
            >
              About
            </a>
            <a 
              href="#contact" 
              className="hover:text-blue-400 transition duration-300 font-medium"
            >
              Contact
            </a>
            <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition duration-300 font-medium">
              Sign In
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white focus:outline-none focus:ring-2 focus:ring-blue-400 p-2 rounded"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                // Close Icon (X)
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // Hamburger Icon
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 bg-gray-800">
          <a
            href="#home"
            className="block px-3 py-2 rounded-md hover:bg-gray-700 transition duration-300"
            onClick={toggleMenu}
          >
            Home
          </a>
          <a
            href="#players"
            className="block px-3 py-2 rounded-md hover:bg-gray-700 transition duration-300"
            onClick={toggleMenu}
          >
            Players
          </a>
          <a
            href="#about"
            className="block px-3 py-2 rounded-md hover:bg-gray-700 transition duration-300"
            onClick={toggleMenu}
          >
            About
          </a>
          <a
            href="#contact"
            className="block px-3 py-2 rounded-md hover:bg-gray-700 transition duration-300"
            onClick={toggleMenu}
          >
            Contact
          </a>
          <button className="w-full text-left px-3 py-2 rounded-md bg-blue-500 hover:bg-blue-600 transition duration-300">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
