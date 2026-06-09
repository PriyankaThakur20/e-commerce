import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube, FiArrowRight } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success('Thank you for subscribing to our newsletter!');
      setEmail('');
    }
  };

  return (
    <footer className="bg-neutral-950 text-neutral-300 pt-16 pb-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 border-b border-neutral-900 pb-16">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="font-display font-extrabold text-2xl tracking-widest text-white">
              AURA<span className="text-accent">.</span>CO
            </Link>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              Discover clean styles, modern cuts, and seasonal essentials. We craft premium quality apparel designed to elevate your everyday wardobe with elegance and ease.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-neutral-400 hover:text-white transition-colors" aria-label="Facebook">
                <FiFacebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors" aria-label="Instagram">
                <FiInstagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors" aria-label="Twitter">
                <FiTwitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors" aria-label="Youtube">
                <FiYoutube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Collections */}
          <div>
            <h3 className="font-display font-semibold text-sm text-white tracking-wider uppercase mb-4">Shop</h3>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li><Link to="/shop?gender=Men" className="hover:text-white transition-colors">Men's Apparel</Link></li>
              <li><Link to="/shop?gender=Women" className="hover:text-white transition-colors">Women's Apparel</Link></li>
              <li><Link to="/shop?gender=Kids" className="hover:text-white transition-colors">Kids' Collection</Link></li>
              <li><Link to="/shop?category=Winter Wear" className="hover:text-white transition-colors">Winter Wear</Link></li>
              <li><Link to="/shop?category=Summer Wear" className="hover:text-white transition-colors">Summer Essentials</Link></li>
            </ul>
          </div>

          {/* Column 3: Corporate Links */}
          <div>
            <h3 className="font-display font-semibold text-sm text-white tracking-wider uppercase mb-4">Support</h3>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm text-white tracking-wider uppercase mb-4">Newsletter</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form onSubmit={handleSubscribe} className="flex border-b border-neutral-700 pb-1.5 focus-within:border-accent">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-none text-xs text-white focus:outline-none placeholder-neutral-500 pr-2"
                required
              />
              <button type="submit" className="text-neutral-400 hover:text-white transition-colors p-1" aria-label="Subscribe">
                <FiArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Panel */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-neutral-500 text-[10px] sm:text-xs">
          <p>&copy; {new Date().getFullYear()} AURA.CO. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
