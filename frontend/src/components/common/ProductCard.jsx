import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiOutlineHeart, HiHeart, HiEye } from 'react-icons/hi';
import useWishlistStore from '../../store/wishlistStore';
import { formatPrice } from '../../data/products';
import { storageService } from '../../services/storage';

/**
 * Premium Product Card with luxury interactions:
 * - Image zoom on hover
 * - Soft shadow lift
 * - Quick view overlay
 * - Interactive heart animation
 * - Gold shimmer highlight
 */
export default function ProductCard({ product, index = 0 }) {
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isWishlisted = useWishlistStore((s) => s.isWishlisted(product.id));
  const mainImage = storageService.resolveAsset(product.mainImage || product.images?.[0]);
  const hoverImage = storageService.resolveAsset(product.hoverImage || product.images?.[1] || product.mainImage);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-white luxury-card rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
    >
      <Link to={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-gray-50">
          {/* Main Image */}
          {mainImage ? (
            <img 
              src={mainImage} 
              alt={product.name}
              className={`w-full h-full object-cover transition-all duration-300 ease-in-out group-hover:scale-105 ${hoverImage && hoverImage !== mainImage ? 'group-hover:opacity-0' : ''}`}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-white">
              <span className="text-4xl filter grayscale group-hover:grayscale-0 transition-all duration-300">💎</span>
            </div>
          )}

          {/* Hover Image */}
          {hoverImage && hoverImage !== mainImage && (
            <img 
              src={hoverImage} 
              alt={`${product.name} alternate`}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-300 ease-in-out scale-105 group-hover:scale-100 opacity-0 group-hover:opacity-100"
              loading="lazy"
            />
          )}

          {/* Luxury Overlays */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 gold-shimmer pointer-events-none" />

          {/* Quick View Button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
            <span className="flex items-center gap-2 bg-white/95 text-primary-dark px-6 py-2.5 rounded-full text-xs font-accent font-bold tracking-widest uppercase shadow-xl backdrop-blur-sm">
              <HiEye className="w-4 h-4 text-gold" />
              Quick View
            </span>
          </div>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.is_new && (
              <span className="px-3 py-1 bg-gold text-white text-[10px] font-accent font-bold tracking-[0.2em] uppercase rounded-full shadow-lg shadow-gold/20">
                New
              </span>
            )}
            {product.original_price && (
              <span className="px-3 py-1 bg-primary-dark text-white text-[10px] font-accent font-bold tracking-[0.2em] uppercase rounded-full shadow-lg">
                Exclusive
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Wishlist Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleWishlist(product);
        }}
        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-xl border border-white/20 group/heart transition-all duration-300 hover:bg-white"
      >
        {isWishlisted ? (
          <HiHeart className="w-5 h-5 text-red-500 drop-shadow-md" />
        ) : (
          <HiOutlineHeart className="w-5 h-5 text-gray-400 group-hover/heart:text-gold transition-colors" />
        )}
      </motion.button>

      {/* Content */}
      <div className="p-6 text-center">
        <p className="text-[10px] font-accent text-gold tracking-[0.3em] uppercase mb-2">
          {product.metal_type || 'Fine Jewelry'}
        </p>
        <h3 className="font-heading text-lg font-semibold text-primary-dark mb-2 group-hover:text-gold transition-colors duration-500 line-clamp-1">
          {product.name}
        </h3>
        <div className="flex items-center justify-center gap-3">
          <span className="font-accent font-bold text-lg text-primary-dark">
            {formatPrice(product.price)}
          </span>
          {product.original_price && (
            <span className="font-accent text-sm text-gray-400 line-through decoration-gold/50">
              {formatPrice(product.original_price)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
