import { motion } from 'framer-motion';
import useScrollReveal from '../../hooks/useScrollReveal';
import { HiShieldCheck, HiTruck, HiRefresh, HiBadgeCheck } from 'react-icons/hi';

const badges = [
  {
    icon: HiBadgeCheck,
    title: 'BIS Hallmarked',
    description: 'Every piece is 100% BIS certified for gold purity',
  },
  {
    icon: HiShieldCheck,
    title: '100% Certified',
    description: 'IGI & GIA certified diamonds and gemstones',
  },
  {
    icon: HiTruck,
    title: 'Free Insured Shipping',
    description: 'Complimentary delivery with full insurance coverage',
  },
  {
    icon: HiRefresh,
    title: '30-Day Returns',
    description: 'Hassle-free returns within 30 days of purchase',
  },
];

export default function TrustBadges() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="bg-white-soft py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group relative text-center p-10 rounded-3xl bg-white shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-700"
            >
              {/* Luxury background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl" />
              
              <div className="relative z-10">
                <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gold/5 flex items-center justify-center group-hover:bg-gold/10 group-hover:scale-110 transition-all duration-500">
                  <badge.icon className="w-10 h-10 text-gold" />
                </div>
                <h3 className="font-heading text-xl font-bold text-primary-dark mb-3 tracking-tight">
                  {badge.title}
                </h3>
              <p className="text-sm text-gray-400 font-accent font-medium leading-relaxed max-w-[200px] mx-auto">
                {badge.description}
              </p>
              </div>

              {/* Decorative accent */}
              <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-gold/20 group-hover:bg-gold/40 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
