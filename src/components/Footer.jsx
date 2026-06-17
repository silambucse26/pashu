import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex flex-col mb-4">
              <span className="text-2xl font-bold text-primary tracking-tight">MetaPashu</span>
              <span className="text-[0.65rem] font-medium text-accent tracking-wider uppercase">Digital Twin • Trust • Prosperity</span>
            </div>
            <p className="text-sm text-gray-500 mb-6">
              Empowering farmers with a verified digital twin livestock platform for indigenous cattle.
            </p>
            <div className="flex space-x-4 text-gray-400">
              <a href="#" className="hover:text-primary transition-colors text-sm">FB</a>
              <a href="#" className="hover:text-primary transition-colors text-sm">TW</a>
              <a href="#" className="hover:text-primary transition-colors text-sm">IG</a>
              <a href="#" className="hover:text-primary transition-colors text-sm">LI</a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link to="#" className="text-sm text-gray-500 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="#" className="text-sm text-gray-500 hover:text-primary transition-colors">Blog</Link></li>
              <li><Link to="#" className="text-sm text-gray-500 hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><Link to="#" className="text-sm text-gray-500 hover:text-primary transition-colors">Help Center</Link></li>
              <li><Link to="#" className="text-sm text-gray-500 hover:text-primary transition-colors">Support</Link></li>
              <li><Link to="#" className="text-sm text-gray-500 hover:text-primary transition-colors">Community</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><Link to="#" className="text-sm text-gray-500 hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="text-sm text-gray-500 hover:text-primary transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} MetaPashu. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
