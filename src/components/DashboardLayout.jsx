import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, ChevronDown } from 'lucide-react';
import { Navbar } from './Navbar';

export const DashboardLayout = ({ children }) => {
  const location = useLocation();

  const navLinks = [
    { name: 'My Animals', path: '/dashboard/animals' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FAFAF7] text-gray-800">
      {/* Global Top Navbar */}
      <Navbar />

      {/* Dashboard Sub-Navbar */}
      <nav className="sticky top-[80px] z-40 bg-white shadow-sm border-t border-gray-100">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-[60px]">
            
            {/* Links */}
            <div className="hidden lg:flex items-center space-x-6 flex-grow">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-[13px] font-bold transition-colors relative h-[60px] flex items-center ${
                    location.pathname === link.path 
                      ? 'text-[#0B5D2A]' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#0B5D2A] rounded-t-md"></div>
                  )}
                </Link>
              ))}
            </div>

            {/* Right Side */}
            <div className="flex items-center space-x-6">
              
              <div className="relative cursor-pointer group">
                <div className="p-2 text-gray-400 group-hover:text-gray-600 transition-colors">
                  <Bell className="w-6 h-6" />
                  <span className="absolute top-1.5 right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white text-[8px] text-white flex items-center justify-center font-bold">3</span>
                </div>
              </div>

              <button className="text-xs font-bold text-green-800 bg-green-50 border border-green-200 hover:bg-green-100 px-3 py-1.5 rounded-full transition-colors flex items-center shadow-sm">
                हिंदी <ChevronDown className="w-3 h-3 ml-1" />
              </button>
              
              <div className="flex items-center space-x-3 border-l border-gray-200 pl-6 cursor-pointer">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
                   <img src="https://images.unsplash.com/photo-1595844730298-b960ff86cf50?auto=format&fit=crop&w=150&q=80" alt="Farmer" className="w-full h-full object-cover"/>
                </div>
                <div className="hidden md:flex flex-col">
                  <p className="font-bold text-sm text-gray-900 leading-tight">Rameshbhai G. <ChevronDown className="w-3 h-3 inline text-gray-400 ml-1" /></p>
                  <p className="text-[10px] text-gray-500">Farmer ID: MP-7845612</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
