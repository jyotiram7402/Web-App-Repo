'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Package,
  Plus,
  Edit3,
  Trash2,
  Search,
  BarChart3,
  ShoppingBag,
  Users,
  TrendingUp,
  Save,
  X,
  Eye,
  Tag,
  LogIn,
} from 'lucide-react';
import Image from 'next/image';
import { products as dummyProducts } from '@/lib/dummy-data';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'add'>('dashboard');
  const [productList, setProductList] = useState<Product[]>(dummyProducts);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Login
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-950 via-gray-950 to-gray-900 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-serif font-bold text-white">LUXESCENT</h1>
            <p className="text-amber-300/60 mt-2">Admin Panel</p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Sign In</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email && password) setIsLoggedIn(true);
              }}
              className="space-y-4"
            >
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@luxescent.in"
                  className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-amber-700 text-white font-semibold rounded-lg hover:bg-amber-800 transition-colors"
              >
                <LogIn size={18} /> Sign In
              </button>
              <p className="text-xs text-gray-400 text-center mt-4">
                Demo: Enter any email/password to access the admin panel.
                <br />
                In production, this connects to Supabase Auth.
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  const filteredProducts = productList.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = [
    { label: 'Total Products', value: productList.length, icon: Package, color: 'bg-blue-500' },
    { label: 'Total Revenue', value: '₹4.2L', icon: TrendingUp, color: 'bg-green-500' },
    { label: 'Orders', value: '156', icon: ShoppingBag, color: 'bg-amber-500' },
    { label: 'Customers', value: '89', icon: Users, color: 'bg-purple-500' },
  ];

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProductList(productList.filter((p) => p.id !== id));
    }
  };

  const handleSaveEdit = () => {
    if (!editingProduct) return;
    setProductList(
      productList.map((p) => (p.id === editingProduct.id ? editingProduct : p))
    );
    setEditingProduct(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-serif font-bold text-gray-900">LUXESCENT Admin</h1>
            <p className="text-xs text-gray-500">Manage your perfume store</p>
          </div>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="text-sm text-gray-500 hover:text-red-500 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-1">
          {(
            [
              { key: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { key: 'products', label: 'Products', icon: Package },
              { key: 'add', label: 'Add Product', icon: Plus },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.key
                  ? 'border-amber-700 text-amber-700'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-xl p-5 shadow-sm border"
                >
                  <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center mb-3`}>
                    <stat.icon size={20} className="text-white" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="font-bold text-gray-900 mb-4">Recent Products</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-500 border-b">
                      <th className="pb-3 font-medium">Product</th>
                      <th className="pb-3 font-medium">Category</th>
                      <th className="pb-3 font-medium">Price</th>
                      <th className="pb-3 font-medium">Rating</th>
                      <th className="pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productList.slice(0, 5).map((p) => (
                      <tr key={p.id} className="border-b last:border-0">
                        <td className="py-3">
                          <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-gray-100">
                              <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="40px" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{p.name}</p>
                              <p className="text-xs text-gray-500">{p.brand}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 capitalize">{p.category}</td>
                        <td className="py-3 font-medium">{formatPrice(p.price)}</td>
                        <td className="py-3">{p.rating} / 5</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 text-xs rounded-full ${p.in_stock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {p.in_stock ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* Products List */}
        {activeTab === 'products' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Edit Modal */}
            {editingProduct && (
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[80vh] overflow-y-auto"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold">Edit Product</h3>
                    <button onClick={() => setEditingProduct(null)}>
                      <X size={20} className="text-gray-500" />
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1">Name</label>
                      <input
                        type="text"
                        value={editingProduct.name}
                        onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                        className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Price (₹)</label>
                        <input
                          type="number"
                          value={editingProduct.price}
                          onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                          className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Original Price (₹)</label>
                        <input
                          type="number"
                          value={editingProduct.original_price}
                          onChange={(e) => setEditingProduct({ ...editingProduct, original_price: Number(e.target.value) })}
                          className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Discount %</label>
                        <input
                          type="number"
                          value={editingProduct.discount_percent}
                          onChange={(e) => setEditingProduct({ ...editingProduct, discount_percent: Number(e.target.value) })}
                          className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Category</label>
                        <select
                          value={editingProduct.category}
                          onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value as Product['category'] })}
                          className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                        >
                          <option value="men">Men</option>
                          <option value="women">Women</option>
                          <option value="unisex">Unisex</option>
                          <option value="luxury">Luxury</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1">Description</label>
                      <textarea
                        value={editingProduct.description}
                        onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                        rows={3}
                        className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={editingProduct.in_stock}
                          onChange={(e) => setEditingProduct({ ...editingProduct, in_stock: e.target.checked })}
                          className="accent-amber-700"
                        />
                        <span className="text-sm">In Stock</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={editingProduct.is_new}
                          onChange={(e) => setEditingProduct({ ...editingProduct, is_new: e.target.checked })}
                          className="accent-amber-700"
                        />
                        <span className="text-sm">New Arrival</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={editingProduct.is_bestseller}
                          onChange={(e) => setEditingProduct({ ...editingProduct, is_bestseller: e.target.checked })}
                          className="accent-amber-700"
                        />
                        <span className="text-sm">Bestseller</span>
                      </label>
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={handleSaveEdit}
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-amber-700 text-white font-semibold rounded-lg hover:bg-amber-800 transition-colors"
                      >
                        <Save size={16} /> Save Changes
                      </button>
                      <button
                        onClick={() => setEditingProduct(null)}
                        className="px-6 py-3 border rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}

            {/* Search */}
            <div className="flex items-center gap-4 mb-6">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-11 pr-4 py-2.5 bg-white border rounded-lg outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <button
                onClick={() => setActiveTab('add')}
                className="flex items-center gap-2 px-4 py-2.5 bg-amber-700 text-white rounded-lg font-medium hover:bg-amber-800 transition-colors"
              >
                <Plus size={16} /> Add Product
              </button>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-500 bg-gray-50 border-b">
                      <th className="px-4 py-3 font-medium">Product</th>
                      <th className="px-4 py-3 font-medium">Category</th>
                      <th className="px-4 py-3 font-medium">Price</th>
                      <th className="px-4 py-3 font-medium">Discount</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="border-b last:border-0 hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                              <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="48px" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{p.name}</p>
                              <p className="text-xs text-gray-500">{p.brand} &middot; {p.size_ml}ml</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 capitalize">{p.category}</td>
                        <td className="px-4 py-3">
                          <p className="font-medium">{formatPrice(p.price)}</p>
                          {p.discount_percent > 0 && (
                            <p className="text-xs text-gray-400 line-through">{formatPrice(p.original_price)}</p>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          {p.discount_percent > 0 ? (
                            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full font-medium">
                              {p.discount_percent}% OFF
                            </span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 text-xs rounded-full ${p.in_stock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {p.in_stock ? 'In Stock' : 'Out'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setEditingProduct(p)}
                              className="p-1.5 hover:bg-amber-50 rounded text-amber-700 transition-colors"
                              title="Edit"
                            >
                              <Edit3 size={16} />
                            </button>
                            <a
                              href={`/products/${p.id}`}
                              target="_blank"
                              className="p-1.5 hover:bg-blue-50 rounded text-blue-600 transition-colors"
                              title="View"
                            >
                              <Eye size={16} />
                            </a>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-1.5 hover:bg-red-50 rounded text-red-500 transition-colors"
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* Add Product */}
        {activeTab === 'add' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="bg-white rounded-xl p-6 shadow-sm border max-w-2xl">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Add New Product</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('In production, this saves to Supabase. For demo, products are stored in memory.');
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Product Name</label>
                    <input type="text" placeholder="e.g. Royal Oud" className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500" required />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Brand</label>
                    <input type="text" placeholder="e.g. Maison Lumière" className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500" required />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Price (₹)</label>
                    <input type="number" placeholder="1999" className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500" required />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Original Price</label>
                    <input type="number" placeholder="2499" className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Discount %</label>
                    <input type="number" placeholder="20" className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Category</label>
                    <select className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500 bg-white">
                      <option value="men">Men</option>
                      <option value="women">Women</option>
                      <option value="unisex">Unisex</option>
                      <option value="luxury">Luxury</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Fragrance Type</label>
                    <select className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500 bg-white">
                      <option value="woody">Woody</option>
                      <option value="floral">Floral</option>
                      <option value="citrus">Citrus</option>
                      <option value="oriental">Oriental</option>
                      <option value="fresh">Fresh</option>
                      <option value="aquatic">Aquatic</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Size (ml)</label>
                    <input type="number" placeholder="100" className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Short Description</label>
                  <input type="text" placeholder="One-line summary" className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Full Description</label>
                  <textarea rows={3} placeholder="Detailed product description..." className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Top Notes</label>
                    <input type="text" placeholder="Saffron, Bergamot" className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Middle Notes</label>
                    <input type="text" placeholder="Rose, Jasmine" className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Base Notes</label>
                    <input type="text" placeholder="Musk, Amber" className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Image URL</label>
                  <input type="url" placeholder="https://..." className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500" />
                  <p className="text-xs text-gray-400 mt-1">In production, images upload to Supabase Storage</p>
                </div>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-amber-700 text-white font-semibold rounded-lg hover:bg-amber-800 transition-colors"
                >
                  <Plus size={16} /> Add Product
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
