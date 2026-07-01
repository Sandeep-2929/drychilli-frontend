'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, LayoutDashboard, ShoppingBag, ClipboardList, Loader2, Sparkles, X, Eye, DollarSign, Package } from 'lucide-react';
import { productService, orderService } from '@/services/api';
import { Product, ProductCreate, Order } from '@/types';
import { useToast } from '@/context/ToastContext';

export default function AdminDashboard() {
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  
  // Data lists
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  
  // Loading states
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(true);

  // Modal / Form States
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [pricePerKg, setPricePerKg] = useState<number>(0);
  const [qtyAvailable, setQtyAvailable] = useState<number>(0);
  const [spiceLevel, setSpiceLevel] = useState('Medium');
  const [origin, setOrigin] = useState('');
  const [rating, setRating] = useState<number>(5.0);

  // Active view order details state
  const [viewingOrder, setViewingOrder] = useState<Order | null>(null);

  useEffect(() => {
    loadProducts();
    loadOrders();
  }, []);

  const loadProducts = async () => {
    setLoadingProducts(true);
    try {
      const data = await productService.getProducts();
      setProducts(data);
    } catch (err) {
      console.error('Failed to load products in admin:', err);
      showToast('Could not load products inventory.', 'error');
    } finally {
      setLoadingProducts(false);
    }
  };

  const loadOrders = async () => {
    setLoadingOrders(true);
    try {
      const data = await orderService.getOrders();
      setOrders(data);
    } catch (err) {
      console.error('Failed to load orders in admin:', err);
      showToast('Could not load purchase orders history.', 'error');
    } finally {
      setLoadingOrders(false);
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setName('');
    setDescription('');
    setPricePerKg(0);
    setQtyAvailable(0);
    setSpiceLevel('Medium');
    setOrigin('');
    setRating(5.0);
    setShowModal(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setDescription(product.description || '');
    setPricePerKg(product.price_per_kg);
    setQtyAvailable(product.quantity_available);
    setSpiceLevel(product.spice_level || 'Medium');
    setOrigin(product.origin || '');
    setRating(product.rating || 5.0);
    setShowModal(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || pricePerKg <= 0 || qtyAvailable < 0) {
      showToast('Please fill out all mandatory fields with valid values.', 'warning');
      return;
    }

    const payload = {
      name,
      description,
      price_per_kg: Number(pricePerKg),
      quantity_available: Number(qtyAvailable),
      spice_level: spiceLevel,
      origin: origin || 'Imported',
      rating: Number(rating),
      image_url: '/images/chilli.jpg', // Default placeholder url
    };

    try {
      if (editingProduct) {
        await productService.updateProduct(editingProduct.id, payload);
        showToast(`Product "${name}" updated successfully!`, 'success');
      } else {
        await productService.createProduct(payload);
        showToast(`Product "${name}" added to database!`, 'success');
      }
      setShowModal(false);
      loadProducts();
    } catch (err: any) {
      console.error('Save product failed:', err);
      showToast(err.response?.data?.detail || 'Failed to save product specification.', 'error');
    }
  };

  const handleDeleteProduct = async (id: number, name: string) => {
    if (!confirm(`Are you sure you want to delete product "${name}"?`)) {
      return;
    }

    try {
      await productService.deleteProduct(id);
      showToast(`Deleted product "${name}"`, 'success');
      loadProducts();
    } catch (err: any) {
      console.error('Delete failed:', err);
      showToast('Could not delete product.', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-red-950 via-zinc-900 to-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="bg-red-500/10 p-3 rounded-2xl border border-red-500/20 text-red-500">
            <LayoutDashboard className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Merchant Admin Center</h1>
            <p className="text-zinc-400 text-sm">Monitor business analytics, catalog logs, and wholesale customer orders.</p>
          </div>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-lg shadow-red-500/10 hover:scale-102"
        >
          <Plus className="w-5 h-5" /> Add New Chilli
        </button>
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-zinc-850 mb-8 gap-4">
        <button
          onClick={() => setActiveTab('products')}
          className={`flex items-center gap-2 pb-4 text-sm font-bold border-b-2 transition-all px-2 ${
            activeTab === 'products'
              ? 'border-red-500 text-white font-extrabold'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          Inventory Stock ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 pb-4 text-sm font-bold border-b-2 transition-all px-2 ${
            activeTab === 'orders'
              ? 'border-red-500 text-white font-extrabold'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          Client Orders ({orders.length})
        </button>
      </div>

      {/* Tab: Products Grid */}
      {activeTab === 'products' && (
        <>
          {loadingProducts ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-10 h-10 text-red-500 animate-spin mb-4" />
              <p className="text-zinc-500 text-sm font-bold">Synchronizing storage items...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="bg-zinc-900/20 border border-zinc-800/80 rounded-2xl p-12 text-center">
              <p className="text-zinc-500 font-bold mb-4">No products in inventory.</p>
              <button
                onClick={openAddModal}
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 px-6 py-2 rounded-xl text-sm font-bold text-zinc-300"
              >
                Add Your First Chilli
              </button>
            </div>
          ) : (
            <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-zinc-300">
                  <thead className="bg-zinc-950/60 text-xs font-bold uppercase tracking-wider text-zinc-500 border-b border-zinc-850">
                    <tr>
                      <th className="p-4 sm:p-5">Chilli Variety</th>
                      <th className="p-4 sm:p-5">Cultivation Origin</th>
                      <th className="p-4 sm:p-5">Heat Intensity</th>
                      <th className="p-4 sm:p-5 text-right">Price / kg</th>
                      <th className="p-4 sm:p-5 text-right">Available Weight</th>
                      <th className="p-4 sm:p-5 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-850">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-zinc-900/30 transition-colors">
                        <td className="p-4 sm:p-5 font-bold text-white">{p.name}</td>
                        <td className="p-4 sm:p-5 text-zinc-400">{p.origin || 'Imported'}</td>
                        <td className="p-4 sm:p-5">
                          <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-950/50 text-red-400 border border-red-900/30">
                            {p.spice_level}
                          </span>
                        </td>
                        <td className="p-4 sm:p-5 text-right font-mono font-bold text-white">
                          ${p.price_per_kg.toFixed(2)}
                        </td>
                        <td className="p-4 sm:p-5 text-right font-mono font-bold">
                          <span className={p.quantity_available < 50 ? 'text-amber-400' : 'text-zinc-300'}>
                            {p.quantity_available.toFixed(0)} kg
                          </span>
                        </td>
                        <td className="p-4 sm:p-5">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => openEditModal(p)}
                              className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-orange-400 hover:border-orange-500/20 transition-all"
                              title="Edit specifications"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id, p.name)}
                              className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-rose-500 hover:border-rose-500/20 transition-all"
                              title="Delete variety"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {/* Tab: Orders List */}
      {activeTab === 'orders' && (
        <>
          {loadingOrders ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-10 h-10 text-red-500 animate-spin mb-4" />
              <p className="text-zinc-500 text-sm font-bold">Pulling buyer order files...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-zinc-900/20 border border-zinc-800/80 rounded-2xl p-12 text-center">
              <p className="text-zinc-500 font-bold">No orders processed yet.</p>
              <p className="text-xs text-zinc-600 mt-1">Submit purchases from the cart to view records here.</p>
            </div>
          ) : (
            <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-zinc-300">
                  <thead className="bg-zinc-950/60 text-xs font-bold uppercase tracking-wider text-zinc-500 border-b border-zinc-850">
                    <tr>
                      <th className="p-4 sm:p-5">Order ID</th>
                      <th className="p-4 sm:p-5">Buyer Client</th>
                      <th className="p-4 sm:p-5">Email Address</th>
                      <th className="p-4 sm:p-5 text-right">Sum Weight</th>
                      <th className="p-4 sm:p-5 text-right">Invoice Sum</th>
                      <th className="p-4 sm:p-5 text-center">Order status</th>
                      <th className="p-4 sm:p-5 text-center">Review</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-850">
                    {orders.map((o) => {
                      const totalQty = o.items.reduce((acc, it) => acc + it.quantity, 0);
                      return (
                        <tr key={o.id} className="hover:bg-zinc-900/30 transition-colors">
                          <td className="p-4 sm:p-5 font-mono text-zinc-400">#SPY-00{o.id}</td>
                          <td className="p-4 sm:p-5 font-bold text-white">{o.customer_name}</td>
                          <td className="p-4 sm:p-5 text-zinc-400">{o.customer_email}</td>
                          <td className="p-4 sm:p-5 text-right font-mono font-bold text-zinc-300">
                            {totalQty.toFixed(0)} kg
                          </td>
                          <td className="p-4 sm:p-5 text-right font-mono font-bold text-red-400">
                            ${o.total_price.toFixed(2)}
                          </td>
                          <td className="p-4 sm:p-5 text-center">
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                              {o.status}
                            </span>
                          </td>
                          <td className="p-4 sm:p-5 text-center">
                            <button
                              onClick={() => setViewingOrder(o)}
                              className="inline-flex items-center gap-1 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
                            >
                              <Eye className="w-3.5 h-3.5" /> Details
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {/* --- ADD / EDIT PRODUCT MODAL --- */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl animate-fade-in-up">
            
            {/* Modal Header */}
            <div className="px-6 py-4 bg-zinc-950 border-b border-zinc-850 flex items-center justify-between">
              <h3 className="font-extrabold text-white text-lg">
                {editingProduct ? `Edit "${editingProduct.name}" Specs` : 'Add New Chilli variety'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                  Chilli Variety Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Guntur Sannam S4"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                  Detailed Description
                </label>
                <textarea
                  placeholder="Describe heat levels, recipes, color qualities..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Price / kg ($ USD) *
                  </label>
                  <div className="relative">
                    <DollarSign className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="number"
                      step="0.01"
                      required
                      min="0.01"
                      placeholder="3.50"
                      value={pricePerKg || ''}
                      onChange={(e) => setPricePerKg(Number(e.target.value))}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl py-2.5 pl-9 pr-3 text-sm text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Quantity Available (kg) *
                  </label>
                  <div className="relative">
                    <Package className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="number"
                      required
                      min="0"
                      placeholder="500"
                      value={qtyAvailable || '0'}
                      onChange={(e) => setQtyAvailable(Number(e.target.value))}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl py-2.5 pl-9 pr-3 text-sm text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Spice Level *
                  </label>
                  <select
                    value={spiceLevel}
                    onChange={(e) => setSpiceLevel(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500"
                  >
                    <option value="Mild">Mild</option>
                    <option value="Medium">Medium</option>
                    <option value="Hot">Hot</option>
                    <option value="Extra Hot">Extra Hot</option>
                    <option value="Extremely Hot">Extremely Hot</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Harvest Origin
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Guntur, AP"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-zinc-850">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-all hover:opacity-95"
                >
                  Save Specification
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* --- DETAILS DIALOG FOR ORDERS --- */}
      {viewingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl animate-fade-in-up">
            
            <div className="px-6 py-4 bg-zinc-950 border-b border-zinc-850 flex items-center justify-between">
              <h3 className="font-extrabold text-white text-lg">
                Order Sheet #SPY-00{viewingOrder.id}
              </h3>
              <button
                onClick={() => setViewingOrder(null)}
                className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Buyer info */}
              <div className="grid grid-cols-2 gap-4 text-xs bg-zinc-950/50 p-4 rounded-xl border border-zinc-850">
                <div>
                  <span className="text-zinc-500 block uppercase font-bold">CLIENT BUYER</span>
                  <span className="text-sm font-bold text-white">{viewingOrder.customer_name}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block uppercase font-bold">EMAIL ADDRESS</span>
                  <span className="text-sm text-zinc-300">{viewingOrder.customer_email}</span>
                </div>
                {viewingOrder.customer_phone && (
                  <div className="col-span-2">
                    <span className="text-zinc-500 block uppercase font-bold">CONTACT PHONE</span>
                    <span className="text-sm text-zinc-300">{viewingOrder.customer_phone}</span>
                  </div>
                )}
              </div>

              {/* Items List */}
              <div>
                <span className="text-xs text-zinc-400 font-bold uppercase block mb-2">Purchased Items</span>
                <div className="max-h-40 overflow-y-auto space-y-2 pr-1">
                  {viewingOrder.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center bg-zinc-950/30 p-2.5 rounded-lg border border-zinc-850 text-xs">
                      <div>
                        <span className="font-bold text-zinc-200 block text-sm">
                          {item.product?.name || `Product ID: ${item.product_id}`}
                        </span>
                        <span className="text-zinc-500 font-semibold">
                          {item.quantity} kg purchased @ ${item.price.toFixed(2)}/kg
                        </span>
                      </div>
                      <span className="font-bold text-white font-mono text-sm">
                        ${(item.quantity * item.price).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total Invoice */}
              <div className="border-t border-zinc-850 pt-4 flex justify-between items-end">
                <div>
                  <span className="text-xs text-zinc-500 font-bold block uppercase">Invoice Value</span>
                  <span className="text-2xl font-black text-red-500">
                    ${viewingOrder.total_price.toFixed(2)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-zinc-500 block font-bold uppercase mb-1">Status</span>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-400">
                    {viewingOrder.status}
                  </span>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-zinc-850">
                <button
                  onClick={() => setViewingOrder(null)}
                  className="bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold px-6 py-2 rounded-xl text-sm transition-all hover:opacity-95"
                >
                  Close Receipt
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
