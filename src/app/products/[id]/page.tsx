'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Star, Flame, Plus, Minus, ArrowLeft, Loader2, ShoppingCart, CheckCircle, Package } from 'lucide-react';
import { productService } from '@/services/api';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const productId = parseInt(resolvedParams.id, 10);
  const router = useRouter();
  
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [purchaseQty, setPurchaseQty] = useState(1); // default 1 kg

  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      setError(false);
      try {
        const fetched = await productService.getProductById(productId);
        setProduct(fetched);
      } catch (err) {
        console.error('Error loading product details:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    if (productId) {
      loadProduct();
    }
  }, [productId]);

  const handleIncrement = () => {
    if (!product) return;
    if (purchaseQty >= product.quantity_available) {
      showToast(`Cannot select more than available stock (${product.quantity_available} kg).`, 'warning');
      return;
    }
    setPurchaseQty((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setPurchaseQty((prev) => Math.max(1, prev - 1));
  };

  const handleAddToCart = () => {
    if (!product) return;
    if (product.quantity_available <= 0) {
      showToast(`${product.name} is currently out of stock.`, 'error');
      return;
    }
    
    addToCart(product, purchaseQty);
    showToast(`Added ${purchaseQty} kg of ${product.name} to your cart!`, 'success');
  };

  const getGradientForImage = (name: string) => {
    const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const degree = hash % 360;
    return `linear-gradient(${degree}deg, #580f0f 0%, #b80f0a 40%, #ff6b00 100%)`;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] flex-grow">
        <Loader2 className="w-12 h-12 text-red-500 animate-spin mb-4" />
        <p className="text-zinc-400 font-bold">Fetching product specifications...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-zinc-900 border border-zinc-800 rounded-2xl text-center">
        <h3 className="text-xl font-bold text-white mb-2">Chilli Details Not Found</h3>
        <p className="text-zinc-400 text-sm mb-6">
          The requested product ID does not exist, or the database is currently unreachable.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-2.5 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
      
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 text-zinc-400 hover:text-white font-bold mb-8 transition-colors text-sm"
      >
        <ArrowLeft className="w-4 h-4" /> Go Back
      </button>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-zinc-900/30 border border-zinc-800/60 rounded-3xl p-6 sm:p-10">
        
        {/* Visual Panel - Left */}
        <div className="lg:col-span-6 flex items-center justify-center rounded-2xl overflow-hidden aspect-[4/3] w-full bg-zinc-950 relative shadow-2xl">
          <div 
            className="absolute inset-0 flex flex-col justify-center items-center text-white p-6"
            style={{ background: getGradientForImage(product.name) }}
          >
            <Flame className="w-24 h-24 text-yellow-300 drop-shadow-[0_0_20px_rgba(239,68,68,0.9)] animate-pulse mb-4" />
            <span className="text-sm uppercase font-extrabold tracking-widest text-orange-200">
              Cultivated in {product.origin}
            </span>
          </div>
        </div>

        {/* Details Panel - Right */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            
            {/* Spice and Stock Badges */}
            <div className="flex flex-wrap gap-2 items-center mb-6">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-400 border border-red-500/20">
                <Flame className="w-3.5 h-3.5 fill-current" />
                {product.spice_level}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-zinc-800 text-zinc-300">
                <Package className="w-3.5 h-3.5" />
                Stock: {product.quantity_available.toFixed(0)} kg
              </span>
              {product.quantity_available > 0 ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400">
                  <CheckCircle className="w-3.5 h-3.5" /> In Stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-400">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Product Title */}
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
              {product.name}
            </h1>

            {/* Rating and Origin */}
            <div className="flex items-center gap-4 text-sm text-zinc-400 mb-6">
              <div className="flex items-center gap-1 text-yellow-400 font-bold">
                <Star className="w-4 h-4 fill-current" />
                <span>{product.rating ? product.rating.toFixed(1) : '5.0'} Rating</span>
              </div>
              <span className="text-zinc-600">|</span>
              <span>Origin: <strong className="text-zinc-200">{product.origin || 'Imported'}</strong></span>
            </div>

            {/* Description */}
            <p className="text-zinc-300 leading-relaxed mb-8">
              {product.description || 'Premium grade sun-dried red chilli peppers. Perfect for extracting natural capsaicin oils, making ground powders, or adding sharp heat accents to industrial foodstuffs and domestic recipes.'}
            </p>

            {/* Price indicator */}
            <div className="bg-zinc-950/60 border border-zinc-800/60 p-5 rounded-2xl mb-8 flex items-center justify-between">
              <div>
                <span className="text-xs text-zinc-500 font-bold block uppercase tracking-wider">Wholesale Price / kg</span>
                <span className="text-3xl font-black text-white">
                  ${product.price_per_kg.toFixed(2)}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-zinc-500 font-bold block uppercase">Min Order</span>
                <span className="text-sm font-bold text-zinc-300">1 Kilogram (kg)</span>
              </div>
            </div>

          </div>

          {/* Action Panel */}
          {product.quantity_available > 0 ? (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                
                {/* Quantity Incrementor */}
                <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-xl p-1">
                  <button
                    onClick={handleDecrement}
                    className="p-2.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-white font-bold">
                    {purchaseQty} kg
                  </span>
                  <button
                    onClick={handleIncrement}
                    className="p-2.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Main Add button */}
                <button
                  onClick={handleAddToCart}
                  className="flex-grow flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 via-orange-600 to-orange-500 text-white font-bold py-4 px-6 rounded-xl hover:opacity-95 shadow-lg shadow-red-600/20 active:scale-98 transition-all duration-300"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart — ${(product.price_per_kg * purchaseQty).toFixed(2)}
                </button>

              </div>
              <p className="text-xs text-zinc-500 text-center font-medium">
                Maximum purchaseable quantity for this item is {product.quantity_available.toFixed(0)} kg.
              </p>
            </div>
          ) : (
            <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-4 text-center">
              <p className="text-rose-400 text-sm font-bold">
                This variety is currently out of stock. We are restocking soon!
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
