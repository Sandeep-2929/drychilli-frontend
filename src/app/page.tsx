'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Flame, ShieldCheck, Truck, Sparkles, Loader2 } from 'lucide-react';
import { productService } from '@/services/api';
import { Product } from '@/types';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const data = await productService.getProducts();
        // Take the top 3 products rated highest as featured
        const sorted = data.sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 3);
        setFeaturedProducts(sorted);
      } catch (err) {
        console.error('Error fetching products for Home:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchFeatured();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-zinc-950 pt-20 pb-24 sm:pt-24 sm:pb-32 lg:pt-32 lg:pb-40 border-b border-zinc-900">
        {/* Background glow and graphics */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/30 via-zinc-950 to-zinc-950 z-0" />
        
        {/* Chilli ambient background graphic overlay */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-orange-500/10 rounded-full blur-[80px] pointer-events-none z-0" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          {/* Flame Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-red-950/80 to-orange-950/80 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider mb-6 animate-pulse">
            <Flame className="w-4 h-4 text-orange-500 fill-current" />
            Global Spice Distributors
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6 leading-tight">
            Premium Dry Red Chillies <br />
            <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent drop-shadow-sm">
              Straight from the Source
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-zinc-400 mb-10 leading-relaxed font-medium">
            Explore our curated selection of hot, vibrant, and sun-dried wholesale red peppers. Handpicked to supply leading food chains, spice makers, and retailers worldwide.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/products"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-red-600 via-orange-600 to-orange-500 text-white font-bold text-lg hover:opacity-95 shadow-xl shadow-red-600/20 hover:shadow-red-600/30 hover:scale-102 transition-all duration-300"
            >
              Explore Products
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/admin"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white font-bold text-lg border border-zinc-800 hover:border-zinc-700 transition-all duration-300"
            >
              Merchant Panel
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-zinc-900/30 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Why Partner with SpicyChilly?
            </h2>
            <p className="max-w-xl mx-auto text-zinc-400">
              We focus on absolute quality control and strict delivery deadlines to power your culinary supply chain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Box 1 */}
            <div className="bg-zinc-900/60 border border-zinc-800/80 p-8 rounded-2xl hover:border-red-500/20 transition-all duration-300">
              <div className="bg-red-500/10 p-4 rounded-2xl w-14 h-14 flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">100% Quality Inspected</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Every shipment undergoes physical inspection for moisture levels, color retention, and capsaicin heat values.
              </p>
            </div>

            {/* Box 2 */}
            <div className="bg-zinc-900/60 border border-zinc-800/80 p-8 rounded-2xl hover:border-orange-500/20 transition-all duration-300">
              <div className="bg-orange-500/10 p-4 rounded-2xl w-14 h-14 flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Pure Farm Direct</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                By purchasing straight from cooperative farmers, we guarantee fair-trade values and premium grade freshness.
              </p>
            </div>

            {/* Box 3 */}
            <div className="bg-zinc-900/60 border border-zinc-800/80 p-8 rounded-2xl hover:border-yellow-500/20 transition-all duration-300">
              <div className="bg-yellow-500/10 p-4 rounded-2xl w-14 h-14 flex items-center justify-center mb-6">
                <Truck className="w-7 h-7 text-yellow-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Global Logistics Ready</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Equipped with heat-sealed packaging to protect pungency and prevent moisture penetration during air/ocean cargo transit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-end justify-between mb-12">
            <div>
              <span className="text-red-500 font-bold text-xs uppercase tracking-widest block mb-2">Our Top Picks</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Featured Chilli Varieties</h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-orange-400 hover:text-red-400 font-bold text-sm group mt-4 sm:mt-0 transition-colors"
            >
              View Full Catalog
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-10 h-10 text-red-500 animate-spin mb-4" />
              <p className="text-zinc-500 font-medium">Loading catalog...</p>
            </div>
          ) : error || featuredProducts.length === 0 ? (
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-12 text-center">
              <p className="text-zinc-400 font-medium mb-4">No products found or backend is offline.</p>
              <p className="text-xs text-zinc-600">Please start the FastAPI backend service to populate mock products.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
