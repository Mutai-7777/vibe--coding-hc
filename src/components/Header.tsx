import React, { useState } from 'react';
import { Heart, Menu, X, User } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-emerald-600" />
            <span className="text-2xl font-bold text-gray-900">HealthWise</span>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">Home</a>
            <a href="#advice" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">Free Advice</a>
            <a href="#checker" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">Symptom Checker</a>
            <a href="#premium" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">Premium Services</a>
            <a href="#contact" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">Contact</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button className="flex items-center space-x-2 text-gray-700 hover:text-emerald-600 transition-colors duration-200">
              <User className="h-5 w-5" />
              <span>Sign In</span>
            </button>
            <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors duration-200">
              Get Started
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">Home</a>
              <a href="#advice" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">Free Advice</a>
              <a href="#checker" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">Symptom Checker</a>
              <a href="#premium" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">Premium Services</a>
              <a href="#contact" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">Contact</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;