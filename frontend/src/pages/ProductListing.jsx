import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineHeart, HiHeart, HiAdjustments, HiX } from 'react-icons/hi';
import { formatPrice } from '../data/products';
import { productService } from '../services/productService';
import { storageService } from '../services/storage';
import useWishlistStore from '../store/wishlistStore';

const metalFilters = ['All', '18K Yellow Gold', '18K White Gold', '18K Rose Gold', '22K Yellow Gold', 'Platinum'];
const stoneFilters = ['All', 'Diamond', 'Ruby', 'Emerald', 'Pearl', 'Kundan', 'Polki'];
const sortOptions = [
  { label: 'Newest', value: 'created_at:desc' },
  { label: 'Price: Low to High', value: 'price:asc' },
  { label: 'Price: High to Low', value: 'price:desc' },
  { label: 'Rating', value: 'rating:desc' },
];

import ProductCard from '../components/common/ProductCard';

export default function ProductListing() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'all');
  const [selectedMetal, setSelectedMetal] = useState('All');
  const [selectedStone, setSelectedStone] = useState('All');
  const [sortBy, setSortBy] = useState('created_at:desc');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 1000000]);

  useEffect(() => {
    productService.getCategories().then(setCategories);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const filters = {
          sortBy,
          minPrice: priceRange[0],
          maxPrice: priceRange[1],
        };
        if (selectedCategory !== 'all') filters.category = selectedCategory;
        
        // Local filtering for metal/stone if not in API yet, but let's assume getProducts handles it
        // Or we handle it here if the API is limited.
        const data = await productService.getProducts(filters);
        
        // Manual filter for metal/stone as they are arrays/specific fields
        let filteredData = data;
        if (selectedMetal !== 'All') {
          filteredData = filteredData.filter(p => p.metal_type === selectedMetal);
        }
        if (selectedStone !== 'All') {
          filteredData = filteredData.filter(p => p.stone_type?.includes(selectedStone));
        }

        setProducts(filteredData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [selectedCategory, sortBy, priceRange, selectedMetal, selectedStone]);

  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Header */}
      <div className="bg-bg py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-2"
          >
            {selectedCategory !== 'all' ? categories.find((c) => c.slug === selectedCategory)?.name || 'Collections' : 'All Collections'}
          </motion.h1>
          <div className="gold-divider" />
          <p className="font-accent text-sm text-gray-500 mt-3">
            {products.length} exquisite pieces
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm font-accent text-primary hover:border-gold transition-colors duration-300"
            >
              <HiAdjustments className="w-4 h-4" />
              Filters
            </button>

            {/* Category pills */}
            <div className="hidden sm:flex gap-2 ml-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-accent font-medium transition-all duration-300 ${
                  selectedCategory === 'all' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-3 py-1.5 rounded-full text-xs font-accent font-medium transition-all duration-300 ${
                    selectedCategory === cat.slug ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-200 text-xs font-accent text-primary focus:outline-none focus:border-gold"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8 p-6 bg-bg rounded-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-accent font-semibold text-sm text-primary">Filters</h3>
              <button onClick={() => setShowFilters(false)} className="text-gray-400 hover:text-primary">
                <HiX className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-accent font-medium text-gray-500 mb-2 uppercase tracking-wider">Metal Type</label>
                <select value={selectedMetal} onChange={(e) => setSelectedMetal(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-accent focus:outline-none focus:border-gold">
                  {metalFilters.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-accent font-medium text-gray-500 mb-2 uppercase tracking-wider">Stone Type</label>
                <select value={selectedStone} onChange={(e) => setSelectedStone(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-accent focus:outline-none focus:border-gold">
                  {stoneFilters.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-accent font-medium text-gray-500 mb-2 uppercase tracking-wider">
                  Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
                </label>
                <input
                  type="range"
                  min="0"
                  max="600000"
                  step="10000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full accent-gold"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-gray-100 rounded-lg mb-4" />
                <div className="h-4 bg-gray-100 rounded w-1/2 mb-2" />
                <div className="h-6 bg-gray-100 rounded w-3/4" />
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">💎</p>
            <p className="font-heading text-xl text-primary mb-2">No pieces found</p>
            <p className="font-accent text-sm text-gray-500">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
