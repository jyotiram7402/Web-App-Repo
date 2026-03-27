'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/dummy-data';
import { Category, FragranceType, SortOption } from '@/lib/types';

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-amber-700 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get('category') as Category) || 'all';
  const initialSearch = searchParams.get('search') || '';
  const initialNew = searchParams.get('is_new') === 'true';

  const [category, setCategory] = useState<Category>(initialCategory);
  const [fragrance, setFragrance] = useState<FragranceType>('all');
  const [sort, setSort] = useState<SortOption>('newest');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [search, setSearch] = useState(initialSearch);
  const [showFilters, setShowFilters] = useState(false);
  const [showNewOnly, setShowNewOnly] = useState(initialNew);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.top_notes.some((n) => n.toLowerCase().includes(q)) ||
          p.middle_notes.some((n) => n.toLowerCase().includes(q)) ||
          p.base_notes.some((n) => n.toLowerCase().includes(q))
      );
    }
    if (category !== 'all') filtered = filtered.filter((p) => p.category === category);
    if (fragrance !== 'all') filtered = filtered.filter((p) => p.fragrance_type === fragrance);
    if (showNewOnly) filtered = filtered.filter((p) => p.is_new);
    filtered = filtered.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sort) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        filtered.sort((a, b) => b.review_count - a.review_count);
        break;
      default:
        filtered.sort(
          (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
    }

    return filtered;
  }, [category, fragrance, sort, priceRange, search, showNewOnly]);

  const categories: { value: Category; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'men', label: 'Men' },
    { value: 'women', label: 'Women' },
    { value: 'unisex', label: 'Unisex' },
    { value: 'luxury', label: 'Luxury' },
  ];

  const fragrances: { value: FragranceType; label: string }[] = [
    { value: 'all', label: 'All Types' },
    { value: 'woody', label: 'Woody' },
    { value: 'floral', label: 'Floral' },
    { value: 'citrus', label: 'Citrus' },
    { value: 'oriental', label: 'Oriental' },
    { value: 'fresh', label: 'Fresh' },
    { value: 'aquatic', label: 'Aquatic' },
  ];

  const clearFilters = () => {
    setCategory('all');
    setFragrance('all');
    setSort('newest');
    setPriceRange([0, 5000]);
    setSearch('');
    setShowNewOnly(false);
  };

  const hasActiveFilters =
    category !== 'all' ||
    fragrance !== 'all' ||
    sort !== 'newest' ||
    priceRange[0] > 0 ||
    priceRange[1] < 5000 ||
    search !== '' ||
    showNewOnly;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-serif font-bold text-gray-900"
          >
            {search ? `Results for "${search}"` : 'Our Collection'}
          </motion.h1>
          <p className="text-gray-500 mt-2">
            {filteredProducts.length} fragrance{filteredProducts.length !== 1 ? 's' : ''} found
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-8">
          {/* Mobile Filter Toggle */}
          <button
            className="lg:hidden mb-4 flex items-center gap-2 px-4 py-2.5 bg-white rounded-lg border shadow-sm w-full justify-center font-medium"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={18} />
            Filters
            <ChevronDown size={16} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>

          {/* Sidebar Filters */}
          <motion.aside
            initial={false}
            animate={{ height: showFilters ? 'auto' : undefined }}
            className={`${showFilters ? 'block' : 'hidden'} lg:block`}
          >
            <div className="bg-white rounded-2xl p-6 shadow-sm border sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-900">Filters</h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-amber-700 hover:text-amber-800 font-medium flex items-center gap-1"
                  >
                    <X size={14} /> Clear All
                  </button>
                )}
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-700 block mb-2">Search</label>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search perfumes..."
                  className="w-full px-4 py-2.5 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>

              {/* Category */}
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-700 block mb-2">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => setCategory(c.value)}
                      className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                        category === c.value
                          ? 'bg-amber-700 text-white border-amber-700'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-amber-300'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fragrance Type */}
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-700 block mb-2">Fragrance Type</label>
                <div className="flex flex-wrap gap-2">
                  {fragrances.map((f) => (
                    <button
                      key={f.value}
                      onClick={() => setFragrance(f.value)}
                      className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                        fragrance === f.value
                          ? 'bg-amber-700 text-white border-amber-700'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-amber-300'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-700 block mb-2">
                  Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
                </label>
                <input
                  type="range"
                  min={0}
                  max={5000}
                  step={100}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-full accent-amber-700"
                />
              </div>

              {/* New Only */}
              <div className="mb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showNewOnly}
                    onChange={(e) => setShowNewOnly(e.target.checked)}
                    className="w-4 h-4 accent-amber-700 rounded"
                  />
                  <span className="text-sm text-gray-700">New Arrivals Only</span>
                </label>
              </div>

              {/* Sort */}
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Sort By</label>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="w-full px-4 py-2.5 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="popular">Most Popular</option>
                </select>
              </div>
            </div>
          </motion.aside>

          {/* Product Grid */}
          <div>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-4xl mb-4">🔍</p>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No perfumes found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your filters or search terms</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2.5 bg-amber-700 text-white rounded-full font-medium hover:bg-amber-800 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
