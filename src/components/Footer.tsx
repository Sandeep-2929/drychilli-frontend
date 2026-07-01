import React from 'react';
import Link from 'next/link';
import { Flame, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 text-zinc-400 py-12 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* About column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-red-600 to-orange-500 p-2 rounded-xl">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <span className="font-black text-lg bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
              SpicyChilly
            </span>
          </div>
          <p className="text-sm leading-relaxed text-zinc-500">
            Premium importers, exporters, and wholesale distributors of high-quality dry chillies globally. Sourcing directly from Asia's top spice markets.
          </p>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-red-400 transition-colors">Home Page</Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-red-400 transition-colors">Our Products</Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-red-400 transition-colors">Shopping Cart</Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-red-400 transition-colors">Admin Portal</Link>
            </li>
          </ul>
        </div>

        {/* Spice Grades */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Spice Heat Scale</h4>
          <ul className="space-y-2 text-sm text-zinc-500">
            <li><span className="text-yellow-400 font-bold">Mild:</span> Kashmiri, Byadgi</li>
            <li><span className="text-orange-500 font-bold">Medium/Hot:</span> Reshampatti</li>
            <li><span className="text-red-500 font-bold">Extra Hot:</span> Guntur Sannam S4</li>
            <li><span className="text-red-600 font-bold">Extremely Hot:</span> Teja S17</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-3 text-sm">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-2">Corporate Office</h4>
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-500">Spice Market Industrial Zone, Guntur, AP, India</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
            <span className="text-zinc-500">+91 98765 43210</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-yellow-500 flex-shrink-0" />
            <span className="text-zinc-500">sales@spicychillywholesale.com</span>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-zinc-900/50 mt-10 pt-6 text-center text-xs text-zinc-600 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} SpicyChilly Wholesale & Retail. All rights reserved.</p>
        <div className="flex gap-4">
          <span className="hover:underline cursor-pointer">Privacy Policy</span>
          <span className="hover:underline cursor-pointer">Terms of Service</span>
          <span className="hover:underline cursor-pointer">Sitemap</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
