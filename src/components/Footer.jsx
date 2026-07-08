import React from "react";
import { Facebook, Phone, Mail, MessageCircle, Video } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800  mt-0">
      
      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto px-4 py-10 text-gray-400 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-2">MENSWEAR</h3>
          <p className="text-sm leading-relaxed">
            Premium men’s fashion crafted for confidence, elegance, and everyday style.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/about" className="hover:text-white transition">About Us</a></li>
            <li><a href="/testimonials" className="hover:text-white transition">Testimonials</a></li>
            <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span>+1 (234) 567-8900</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} />
              <span>info@menswear.com</span>
            </div>
          </div>

          {/* Social */}
          <div className="flex gap-4 mt-5">
            <a href="#" className="hover:text-white transition">
              <Facebook size={18} />
            </a>
            <a href="#" className="hover:text-white transition">
              <MessageCircle size={18} />
            </a>
            <a href="#" className="hover:text-white transition">
              <Video size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} MENSWEAR. All rights reserved.
        </div>
      </div>

    </footer>
  );
}
