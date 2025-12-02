import React, { useState } from "react";
import { Link } from "react-router-dom";

// Placeholder for Icons
const MenuIcon = ({ className }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>;
const XIcon = ({ className }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
const UserIcon = ({ className }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLinkClick = () => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Customers", path: "/customers" },
    { name: "Invoices", path: "/invoices" },
    { name: "Billing", path: "/billing" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <nav className="w-full bg-gradient-to-r from-gray-900 via-black to-gray-900 border-b border-gray-800 shadow-2xl sticky top-0 z-50 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between py-4">

          {/* Logo */}
          <Link to="/" className="text-white text-2xl font-bold tracking-wide hover:scale-105 transition-transform duration-300" onClick={handleLinkClick}>
            InvoicePro<span className="text-indigo-400 animate-pulse"> SaaS</span>
          </Link>

          {/* Nav Links (Desktop) */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                className="text-gray-300 hover:text-white transition-all duration-300 font-medium relative group" 
                to={link.path}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-500 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* Profile & Logout Button (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/profile" className="text-gray-300 hover:text-white transition-all duration-300 p-2 hover:bg-gray-800 rounded-lg">
                <UserIcon className="h-6 w-6" />
            </Link>
            <button className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-all duration-300 shadow-lg hover:shadow-indigo-500/50 hover:scale-105">
              Logout
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden text-white cursor-pointer" onClick={toggleMenu}>
            {isMobileMenuOpen ? (
              <XIcon className="h-8 w-8 text-white" />
            ) : (
              <MenuIcon className="h-8 w-8 text-white" />
            )}
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  className="text-white text-lg hover:text-indigo-400 transition block p-3 rounded-md bg-gray-800 hover:bg-gray-700" 
                  to={link.path}
                  onClick={handleLinkClick}
                >
                  {link.name}
                </Link>
              ))}
              
              <hr className="border-gray-700 my-2" />

              <Link 
                to="/profile" 
                className="text-white text-lg hover:text-indigo-400 transition block p-3 rounded-md bg-gray-800 hover:bg-gray-700"
                onClick={handleLinkClick}
              >
                  Profile
              </Link>

              <button className="w-full px-4 py-3 mt-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition shadow-lg hover:shadow-indigo-500/50" onClick={() => {
                handleLinkClick(); 
                console.log("Logging out...");
              }}>
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;