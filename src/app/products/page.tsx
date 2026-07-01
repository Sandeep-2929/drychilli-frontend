'use client';

import React, { useEffect, useState } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, Loader2, RefreshCw } from 'lucide-react';
import { productService } from '@/services/api';
import { Product } from '@/types';
import ProductCard from '@/components/ProductCard';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Search, Filter & Sort states
  const [searchTerm, setSearchTerm] = useState('');
  const [spiceFilter, setSpiceFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Trigger API call when search, sort changes
  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      setError(false);
      try {
        // Fetch from backend using api parameters
        const fetched = await productService.getProducts(
          searchTerm || undefined,
          sortBy || undefined,
          sortOrder
        );
        setProducts(fetched);
      } catch (err) {
        console.error('Error loading products catalog:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    // Debounce search slightly to avoid excessive API requests
    const delayDebounceFn = setTimeout(() => {
      loadProducts();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, sortBy, sortOrder]);

  // Client-side filtering for spice level to show mixed strategies
  const filteredProducts = products.filter((product) => {
    if (spiceFilter === 'All') return true;
    return product.spice_level?.toLowerCase() === spiceFilter.toLowerCase();
  });

  const spiceLevels = ['All', 'Mild', 'Medium', 'Hot', 'Extra Hot', 'Extremely Hot'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow">
      
      {/* Page Header */}
      <div className="mb-10 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
          Red Chilli Catalog
        </h1>
        <p className="text-zinc-400 max-w-xl text-sm sm:text-base">
          Browse through our premium wholesale grades, view stock availability, and check spice heat intensities.
        </p>
      </div>

      {/* Control Panel: Search, Filter, Sort */}
      <div className="bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        
        {/* Search */}
        <div className="relative flex-grow max-w-md">
          <Search className="w-5 h-5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, origin or variety..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 transition-colors"
          />
        </div>

        {/* Filters and Sorting */}
        <div className="flex flex-wrap items-center gap-4">
          
          {/* Spice Level Select */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-zinc-400" />
            <select
              value={spiceFilter}
              onChange={(e) => setSpiceFilter(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold text-zinc-300 focus:outline-none focus:border-red-500"
            >
              {spiceLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  Spice: {lvl}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By Select */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-zinc-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold text-zinc-300 focus:outline-none focus:border-red-500"
            >
              <option value="name">Sort: Alphabetical</option>
              <option value="price_per_kg">Sort: Price</option>
              <option value="rating">Sort: Customer Rating</option>
              <option value="quantity_available">Sort: Available Stock</option>
            </select>
          </div>

          {/* Sort Order Button */}
          <button
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className="bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1"
          >
            {sortOrder.toUpperCase()}
          </button>
        </div>
      </div>

      {/* Catalog Render */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-32">
          <Loader2 className="w-12 h-12 text-red-500 animate-spin mb-4" />
          <p className="text-zinc-500 font-bold">Refreshing chilli catalogue...</p>
        </div>
      ) : error ? (
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-12 text-center max-w-lg mx-auto">
          <RefreshCw className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-white mb-2">Backend Connection Failed</h3>
          <p className="text-zinc-400 text-sm mb-6">
            We were unable to connect to the backend API on port 7000. Make sure the backend server is running.
          </p>
          <button
            onClick={() => setSearchTerm(searchTerm + ' ')} // trigger reload
            className="bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-colors"
          >
            Retry Connection
          </button>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-zinc-900/20 border border-zinc-800/50 rounded-2xl p-12 text-center">
          <p className="text-zinc-500 font-bold mb-2">No matching products found.</p>
          <p className="text-xs text-zinc-600">Try adjusting your search criteria or resetting filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
