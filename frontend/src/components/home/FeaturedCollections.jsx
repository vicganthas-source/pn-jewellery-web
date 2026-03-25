import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiOutlineHeart, HiHeart, HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import useScrollReveal from '../../hooks/useScrollReveal';
import useWishlistStore from '../../store/wishlistStore';
import { formatPrice } from '../../data/products';
import { productService } from '../../services/productService';
import { storageService } from '../../services/storage';

import ProductCard from '../common/ProductCard';

export default function FeaturedCollections() {
  const scrollRef = useRef(null);
  const { ref: sectionRef, isVisible } = useScrollReveal();
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await productService.getProducts({ isFeatured: true });
        setFeatured(data);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };
    if (isVisible) fetchFeatured();
  }, [isVisible]);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} className="section-padding bg-white overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Featured Collections</h2>
        <div className="gold-divider" />
        <p className="section-subtitle">
          Handpicked masterpieces that define elegance and sophistication
        </p>
      </motion.div>

      <div className="relative max-w-7xl mx-auto">
        {/* Scroll buttons */}
        <button
          onClick={() => scroll(-1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center text-primary hover:bg-gold hover:text-white transition-all duration-300 -ml-2 hidden sm:flex"
        >
          <HiChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => scroll(1)}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center text-primary hover:bg-gold hover:text-white transition-all duration-300 -mr-2 hidden sm:flex"
        >
          <HiChevronRight className="w-5 h-5" />
        </button>

        {/* Scrolling container */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 px-1 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {loading ? (
            // Loading Skeletons
            [...Array(4)].map((_, i) => (
              <div key={i} className="flex-shrink-0 w-[280px] sm:w-[300px] animate-pulse">
                <div className="aspect-[3/4] bg-gray-100 rounded-lg mb-4" />
                <div className="h-4 bg-gray-100 rounded w-1/2 mb-2" />
                <div className="h-6 bg-gray-100 rounded w-3/4" />
              </div>
            ))
          ) : (
            featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))
          )}
        </div>
      </div>

      {/* View All CTA */}
      <div className="text-center mt-10">
        <Link to="/collections" className="btn-outline-gold">
          View All Collections
        </Link>
      </div>
    </section>
  );
}
