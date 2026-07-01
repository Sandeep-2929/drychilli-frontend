'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, Loader2, Sparkles, User, Mail, Phone, CheckCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { orderService } from '@/services/api';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const { showToast } = useToast();

  // Checkout form states
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<any>(null);

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (cartItems.length === 0) {
      showToast('Your shopping cart is empty.', 'warning');
      return;
    }
    
    if (!customerName || !customerEmail) {
      showToast('Please provide your name and email address.', 'warning');
      return;
    }

    setSubmitting(true);
    try {
      // Map cartItems to what the backend expects
      const payload = {
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone || undefined,
        items: cartItems.map((item) => ({
          product_id: item.product.id,
          quantity: item.quantity,
        })),
      };

      const result = await orderService.placeOrder(payload);
      setPlacedOrder(result);
      setOrderSuccess(true);
      clearCart();
      showToast('Order placed successfully!', 'success');
    } catch (err: any) {
      console.error('Checkout failed:', err);
      const errMsg = err.response?.data?.detail || 'Failed to submit order. Check backend console logs.';
      showToast(errMsg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const getGradientForImage = (name: string) => {
    const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const degree = hash % 360;
    return `linear-gradient(${degree}deg, #580f0f 0%, #b80f0a 40%, #ff6b00 100%)`;
  };

  if (orderSuccess && placedOrder) {
    return (
      <div className="max-w-2xl mx-auto my-16 px-4">
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-8 text-center shadow-2xl">
          <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="w-10 h-10 text-emerald-400" />
          </div>
          <h1 className="text-3xl font-black text-white mb-2">Order Confirmed!</h1>
          <p className="text-zinc-400 text-sm mb-6">
            Thank you for purchasing from SpicyChilly. Your order has been registered in our database.
          </p>

          <div className="bg-zinc-950/80 border border-zinc-850 p-6 rounded-2xl mb-8 text-left space-y-3">
            <div>
              <span className="text-xs text-zinc-500 font-bold block">ORDER ID</span>
              <span className="text-sm font-mono text-white">#SPY-00{placedOrder.id}</span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 font-bold block">CUSTOMER</span>
              <span className="text-sm font-bold text-zinc-200">{placedOrder.customer_name}</span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 font-bold block">TOTAL AMOUNT PAID</span>
              <span className="text-lg font-black text-red-400">${placedOrder.total_price.toFixed(2)}</span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 font-bold block">STATUS</span>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-400">
                {placedOrder.status}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Link
              href="/products"
              className="w-full sm:w-auto bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold px-8 py-3.5 rounded-xl hover:opacity-95 transition-all text-sm"
            >
              Continue Shopping
            </Link>
            <Link
              href="/admin"
              className="w-full sm:w-auto bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold px-8 py-3.5 rounded-xl transition-all text-sm"
            >
              Go to Admin Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
      
      <div className="mb-10 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2 flex items-center justify-center sm:justify-start gap-3">
          <ShoppingCart className="w-8 h-8 text-red-500" />
          Shopping Cart
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base">
          Review your items, adjust purchase weights in kg, and finalize your wholesale dispatch.
        </p>
      </div>

      {cartItems.length === 0 ? (
        <div className="bg-zinc-900/30 border border-zinc-800/80 rounded-3xl p-12 text-center max-w-xl mx-auto shadow-xl">
          <ShoppingCart className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Your cart is empty</h2>
          <p className="text-zinc-400 text-sm mb-6">
            Explore our spicy selection of dry chillies and add products to get started.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold px-8 py-3.5 rounded-xl transition-all hover:scale-102 shadow-lg shadow-red-500/10"
          >
            Explore Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Cart Items List - Left */}
          <div className="lg:col-span-7 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.product.id}
                className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4 hover:border-zinc-700 transition-colors"
              >
                {/* Product thumbnail */}
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-zinc-950 flex-shrink-0 relative">
                  <div 
                    className="absolute inset-0"
                    style={{ background: getGradientForImage(item.product.name) }}
                  />
                </div>

                {/* Info */}
                <div className="flex-grow text-center sm:text-left">
                  <span className="text-[10px] uppercase font-bold text-red-500 tracking-wider">
                    {item.product.spice_level} / {item.product.origin}
                  </span>
                  <h3 className="font-bold text-white text-base hover:text-red-400 transition-colors">
                    <Link href={`/products/${item.product.id}`}>{item.product.name}</Link>
                  </h3>
                  <p className="text-zinc-400 text-xs mt-0.5">
                    ${item.product.price_per_kg.toFixed(2)} per kg
                  </p>
                </div>

                {/* Quantity Editor */}
                <div className="flex items-center bg-zinc-950 border border-zinc-850 rounded-xl p-0.5">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="p-2 rounded-lg text-zinc-400 hover:text-white transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-white text-sm font-bold">
                    {item.quantity} kg
                  </span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="p-2 rounded-lg text-zinc-400 hover:text-white transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Subtotal & Delete */}
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-xs text-zinc-500 font-bold block">Subtotal</span>
                    <span className="text-white font-extrabold">
                      ${(item.product.price_per_kg * item.quantity).toFixed(2)}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      removeFromCart(item.product.id);
                      showToast(`Removed ${item.product.name} from cart`, 'info');
                    }}
                    className="p-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-rose-400 hover:border-rose-500/30 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ))}
          </div>

          {/* Checkout Panel - Right */}
          <div className="lg:col-span-5">
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xl sticky top-24">
              <h2 className="text-xl font-bold text-white mb-6 border-b border-zinc-800 pb-4">
                Wholesale Order Checkout
              </h2>

              {/* Price Calculation */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-zinc-400">
                  <span>Product Weight (Total)</span>
                  <span>
                    {cartItems.reduce((acc, item) => acc + item.quantity, 0).toFixed(0)} kg
                  </span>
                </div>
                <div className="flex justify-between text-sm text-zinc-400">
                  <span>Shipping & Customs</span>
                  <span className="text-emerald-400 font-bold">FREE (FOB terms)</span>
                </div>
                <div className="flex justify-between border-t border-zinc-800/80 pt-4 mt-4">
                  <span className="font-bold text-zinc-200">Estimated Total (USD)</span>
                  <span className="text-2xl font-black text-red-500">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Checkout Form */}
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                    Customer Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@retailer.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                    Contact Phone (Optional)
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      placeholder="e.g. +1 555-0199"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 via-orange-600 to-orange-500 text-white font-bold py-3.5 rounded-xl hover:opacity-95 shadow-lg shadow-red-600/20 active:scale-98 disabled:opacity-50 transition-all text-sm mt-6"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Securing Order Data...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Place Wholesale Order
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
