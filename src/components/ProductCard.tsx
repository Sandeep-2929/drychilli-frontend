'use client';

import React from 'react';
import Link from 'next/link';
import { Star, Flame, Plus, AlertCircle } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Stop click propagating to the card Link wrapper
    if (product.quantity_available <= 0) {
      showToast(`${product.name} is currently out of stock.`, 'warning');
      return;
    }
    addToCart(product, 1);
    showToast(`Added 1 kg of ${product.name} to your cart!`, 'success');
  };

  // Get color for spice level badge
  const getSpiceBadgeClass = (level?: string) => {
    switch (level?.toLowerCase()) {
      case 'mild':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'hot':
        return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'extra hot':
      case 'extremely hot':
      default:
        return 'bg-red-500/10 text-red-400 border-red-500/20';
    }
  };

  // Get color for stock status badge
  const getStockStatusClass = (status?: string) => {
    switch (status?.toLowerCase()) {
      case 'in stock':
        return 'bg-emerald-500/15 text-emerald-400';
      case 'low stock':
        return 'bg-amber-500/15 text-amber-400';
      case 'out of stock':
      default:
        return 'bg-rose-500/15 text-rose-400';
    }
  };

  // Render a CSS gradient background based on spice level to replace static missing images beautifully
  const getGradientForImage = (name: string) => {
    const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const degree = hash % 360;
    return `linear-gradient(${degree}deg, #580f0f 0%, #b80f0a 40%, #ff6b00 100%)`;
  };

  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden hover:border-red-500/40 hover:-translate-y-1 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-red-500/5"
    >
      {/* Product Image Section */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950 flex items-center justify-center">
        {/* Decorative Chili Graphic in Case of Empty Image */}
        <div 
          className="absolute inset-0 flex flex-col justify-center items-center text-white p-4"
          style={{ background: getGradientForImage(product.name) }}
        >
          <Flame className="w-16 h-16 text-yellow-300 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)] animate-pulse" />
          <span className="text-xs uppercase font-extrabold tracking-widest text-orange-200 mt-2">
            {product.origin}
          </span>
        </div>

        {/* Spice Level Indicator Overlay */}
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border backdrop-blur-md ${getSpiceBadgeClass(product.spice_level)}`}>
            <Flame className="w-3.5 h-3.5 fill-current" />
            {product.spice_level}
          </span>
        </div>

        {/* Stock status overlay */}
        <div className="absolute top-3 right-3">
          <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${getStockStatusClass(product.stock_status)}`}>
            {product.stock_status}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-grow p-5">
        <h3 className="font-bold text-lg text-white group-hover:text-red-400 transition-colors line-clamp-1">
          {product.name}
        </h3>
        
        {/* Rating and Origin */}
        <div className="flex items-center justify-between text-zinc-400 text-xs mt-2 mb-3">
          <div className="flex items-center gap-1 text-yellow-400 font-bold">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{product.rating ? product.rating.toFixed(1) : '5.0'}</span>
          </div>
          <span className="text-zinc-500 font-semibold">{product.origin || 'Imported'}</span>
        </div>

        <p className="text-sm text-zinc-400 line-clamp-2 mb-4 leading-relaxed">
          {product.description || 'Premium grade whole dried hot red peppers.'}
        </p>

        {/* Footer with Price and Quick Add */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-800/40">
          <div>
            <span className="text-xs text-zinc-500 font-bold block uppercase tracking-wider">Price / kg</span>
            <span className="text-xl font-black text-white">
              ${product.price_per_kg.toFixed(2)}
            </span>
          </div>

          {product.quantity_available > 0 ? (
            <button
              onClick={handleAddToCart}
              className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white p-2.5 rounded-xl transition-all duration-300 shadow-md shadow-red-600/10 hover:shadow-red-500/20 active:scale-95 group-hover:scale-105"
              title="Add 1 kg to cart"
            >
              <Plus className="w-5 h-5 stroke-[2.5]" />
            </button>
          ) : (
            <span className="text-zinc-500 text-xs font-bold flex items-center gap-1">
              <AlertCircle className="w-4 h-4" /> Out of stock
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
