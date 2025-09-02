import React from 'react';
import { Heart, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="h-8 w-8 text-emerald-500" />
              <span className="text-2xl font-bold">HealthWise</span>
            </div>
            <p className="text-gray-300 mb-4">
              Empowering individuals to take control of their health through accessible, 
              professional medical guidance and wellness resources.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-gray-400 hover:text-emerald-500 cursor-pointer transition-colors duration-200" />
              <Twitter className="h-6 w-6 text-gray-400 hover:text-emerald-500 cursor-pointer transition-colors duration-200" />
              <Instagram className="h-6 w-6 text-gray-400 hover:text-emerald-500 cursor-pointer transition-colors duration-200" />
              <Linkedin className="h-6 w-6 text-gray-400 hover:text-emerald-500 cursor-pointer transition-colors duration-200" />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-emerald-500 transition-colors duration-200">Free Health Advice</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors duration-200">Symptom Checker</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors duration-200">Virtual Consultations</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors duration-200">Prescription Services</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors duration-200">Health Monitoring</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-emerald-500 transition-colors duration-200">Health Articles</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors duration-200">Wellness Tips</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors duration-200">FAQ</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors duration-200">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors duration-200">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-emerald-500" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-emerald-500" />
                <span>support@healthwise.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-emerald-500" />
                <span>123 Health St, Wellness City, WC 12345</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 HealthWise. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-emerald-500 text-sm transition-colors duration-200">
                Medical Disclaimer
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-500 text-sm transition-colors duration-200">
                Accessibility
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-500 text-sm transition-colors duration-200">
                Careers
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 p-4 bg-gray-800 rounded-lg">
          <p className="text-xs text-gray-400 text-center">
            <strong>Medical Disclaimer:</strong> The information provided on this website is for educational purposes only 
            and is not intended to replace professional medical advice, diagnosis, or treatment. Always consult with a 
            qualified healthcare provider before making any health-related decisions.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;