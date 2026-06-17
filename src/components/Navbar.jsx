import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/Button';

export const Navbar = () => {
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Registry', path: '/registry' },
    { name: 'Bull Index', path: '/bull-index' },
    { name: 'Rewards', path: '/rewards' },
    { name: 'For Vets', path: '/vets' },
    { name: 'Register Animal', path: '/register-animal' },
    { name: 'Farmer Dashboard', path: '/dashboard' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2">
            <Link to="/" className="flex flex-col">
              <span className="text-2xl font-bold text-primary tracking-tight">MetaPashu</span>
              <span className="text-[0.65rem] font-medium text-accent tracking-wider uppercase">Digital Twin • Trust • Prosperity</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path ? 'text-primary' : 'text-gray-600 hover:text-primary'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/dashboard">
              <button className="text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 px-5 py-2 rounded-lg transition-colors shadow-sm">
                Login
              </button>
            </Link>
            <button className="text-sm font-bold text-white bg-[#4CAF50] hover:bg-[#45a049] px-4 py-2 rounded-lg transition-colors flex items-center shadow-sm">
              <svg className="w-4 h-4 mr-1.5 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> हिंदी
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
