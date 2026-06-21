import { motion } from 'framer-motion';
import { Check, ShoppingBag, MapPin } from 'lucide-react';
import { getPlans, getProducts } from '../../store';
import { formatCurrency } from '../../utils';
import PageTransition from '../../components/layout/PageTransition';

export default function PlansPage() {
  const plans = getPlans();
  const products = getProducts();

  return (
    <PageTransition>
      <div className="pt-16">
        {/* Membership Plans */}
        <section className="py-20 bg-[#1A1A2E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl font-bold text-white tracking-wide mb-2">Membership Plans</h2>
            <p className="text-[#A0A0B5] mb-10">Flexible plans for every fitness goal and budget.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {plans.map((plan, i) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -4 }}
                  className={`rounded-2xl p-6 border ${
                    plan.popular
                      ? 'border-[#6C3CE1] bg-[#6C3CE1]/5'
                      : 'border-white/5 bg-[#161624]'
                  }`}
                >
                  {plan.popular && (
                    <span className="inline-block text-xs font-bold text-[#6C3CE1] uppercase tracking-wider mb-2 px-2 py-0.5 bg-[#6C3CE1]/10 rounded">
                      Popular
                    </span>
                  )}
                  <p className="text-xs text-[#A0A0B5] uppercase tracking-wider">{plan.sport}</p>
                  <h3 className="text-xl font-bold text-white mt-1">{plan.name}</h3>
                  <p className="text-sm text-[#A0A0B5] mt-1">{plan.duration}</p>
                  <div className="mt-4">
                    <span className="text-3xl font-bold text-[#6C3CE1]">{formatCurrency(plan.price)}</span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm text-[#A0A0B5]">
                        <Check size={14} className="text-[#6C3CE1] mt-0.5 shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Store / Products */}
        <section className="py-20 bg-[#161624]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 mb-2">
              <ShoppingBag className="text-[#6C3CE1]" size={28} />
              <h2 className="text-3xl font-bold text-white tracking-wide">Supplements & Gear</h2>
            </div>
            <p className="text-[#A0A0B5] mb-10">Browse our curated selection. Visit the academy to purchase.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="bg-[#1A1A2E] rounded-2xl overflow-hidden border border-white/5 group"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#A0A0B5] uppercase tracking-wider">{product.category}</p>
                    <h3 className="text-lg font-bold text-white mt-1">{product.name}</h3>
                    <p className="text-sm text-[#A0A0B5] mt-2 leading-relaxed">{product.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xl font-bold text-[#6C3CE1]">{formatCurrency(product.price)}</span>
                      <span className="flex items-center gap-1 text-xs text-[#A0A0B5] bg-[#2A2A3E] px-3 py-1.5 rounded-lg">
                        <MapPin size={12} /> Visit Academy to Purchase
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
