import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1">
            <div className="text-2xl font-bold mb-4">
              <span className="text-white">Mr</span>
              <span className="text-gold"> Scent</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Discover extraordinary fragrances that define luxury and elegance. 
              Our curated collection brings you the finest perfumes and attars from around the world.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-gold font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-gold transition-colors">Home</Link></li>
              <li><Link to="/shop" className="text-gray-400 hover:text-gold transition-colors">Shop</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-gold transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-span-1">
            <h3 className="text-gold font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Perfumes</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Attars</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Oud Collection</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Gift Sets</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1">
            <h3 className="text-gold font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-gold" />
                <span className="text-gray-400 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-gold" />
                <span className="text-gray-400 text-sm">info@mrscent.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-gold" />
                <span className="text-gray-400 text-sm">123 Fragrance St, Luxury City</span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="max-w-md">
            <h3 className="text-gold font-semibold mb-3">Subscribe to Our Newsletter</h3>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-3 py-2 bg-gray-900 text-white border border-gray-700 rounded-l-md focus:outline-none focus:border-gold"
              />
              <button className="px-4 py-2 bg-gold text-black font-medium rounded-r-md hover:bg-yellow-400 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Mr Scent. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-gold text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-gold text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-gold text-sm transition-colors">Return Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;