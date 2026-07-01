'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart, Flame, LayoutDashboard, ShoppingBag, Home } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { cartCount } = useCart();

  const navLinks = [
    { href: '/', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { href: '/products', label: 'Products', icon: <ShoppingBag className="w-4 h-4" /> },
    { href: '/admin', label: 'Admin Panel', icon: <LayoutDashboard className="w-4 h-4" /> },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50 px-4 sm:px-6 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand/Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500 p-2 rounded-xl shadow-lg shadow-red-500/20 group-hover:scale-105 transition-transform duration-300">
            <Flame className="w-6 h-6 text-white animate-pulse" />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent group-hover:opacity-95 transition-opacity">
            SpicyChilly<span className="text-white text-sm font-medium tracking-normal ml-1">WHOLESALE</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-red-600/10 to-orange-600/10 border border-red-500/30 text-red-400'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50 border border-transparent'
                }`}
              >
                {link.icon}
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Shopping Cart Button */}
        <div className="flex items-center gap-2">
          <Link
            href="/cart"
            className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border transition-all duration-300 ${
              pathname === '/cart'
                ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white border-transparent shadow-lg shadow-red-500/30'
                : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700'
            }`}
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-[20px] px-1 items-center justify-center rounded-full bg-yellow-400 text-zinc-950 text-xs font-black absolute -top-2 -right-2 border-2 border-zinc-950 animate-bounce">
                {cartCount.toFixed(0)}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
