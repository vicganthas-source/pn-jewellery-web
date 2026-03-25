import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import { productService } from '../../services/productService';

// Fallback design tokens if not in DB
const categoryTokens = {
  rings: { emoji: '💍', gradient: 'from-amber-50 to-orange-50' },
  chains: { emoji: '📿', gradient: 'from-yellow-50 to-amber-50' },
  earrings: { emoji: '✨', gradient: 'from-rose-50 to-pink-50' },
  bridal: { emoji: '👑', gradient: 'from-violet-50 to-purple-50' },
};

export default function CategoryTiles() {
  const { ref, isVisible } = useScrollReveal();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await productService.getCategories();
        // Merge with local design tokens
        const merged = data.map(cat => ({
          ...cat,
          ...categoryTokens[cat.slug]
        }));
        setCategories(merged);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <section ref={ref} className="section-padding bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-16"
      >
        <span className="text-[10px] font-accent text-gold tracking-[0.4em] uppercase mb-4 block">Exquisite Selections</span>
        <h2 className="section-title">Shop by Category</h2>
        <div className="gold-divider" />
        <p className="section-subtitle">
          Discover our curated masterpieces crafted with passion and precision
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          [...Array(4)].map((_, i) => (
            <div key={i} className="animate-pulse aspect-[4/5] bg-gray-50 rounded-2xl" />
          ))
        ) : (
          categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to={`/collections?category=${cat.slug}`}
                className="group block relative overflow-hidden rounded-2xl aspect-[4/5] bg-gray-100"
              >
                {/* Background Image with Zoom */}
                <div className="absolute inset-0">
                  {cat.image_url ? (
                    <img 
                      src={cat.image_url} 
                      alt={cat.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${cat.gradient || 'from-gray-100 to-gray-200'}`} />
                  )}
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500" />
                </div>

                {/* Glassmorphism Content Card */}
                <div className="absolute inset-x-4 bottom-4 glass shadow-2xl rounded-xl p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-center">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-primary-dark mb-1 group-hover:text-gold transition-colors duration-300">
                      {cat.name}
                    </h3>
                    <p className="text-[10px] font-accent text-gray-400 tracking-wider uppercase mb-3">
                      {cat.product_count || 0} Pieces
                    </p>
                    
                    {/* Hover CTA */}
                    <div className="overflow-hidden h-0 group-hover:h-8 transition-all duration-500">
                      <span className="inline-block font-accent text-[10px] text-gold tracking-[0.3em] uppercase font-bold border-t border-gold/20 pt-2 w-full">
                        View Collection
                      </span>
                    </div>
                  </div>
                </div>

                {/* Gold Shimmer Overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 gold-shimmer pointer-events-none" />
              </Link>
            </motion.div>
          ))
        )}
      </div>
    </section>
  );
}
