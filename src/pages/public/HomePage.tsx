import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Star, Dumbbell, Waves, Swords, Circle, Heart, Music, Target, CircleDot } from 'lucide-react';
import { getNotices, getPlans } from '../../store';
import { formatCurrency } from '../../utils';
import PageTransition from '../../components/layout/PageTransition';
import RippleButton from '../../components/layout/RippleButton';

const SPORTS = [
  { name: 'Karate', icon: Swords, color: '#E74C3C', image: 'https://i.pinimg.com/736x/5c/b3/68/5cb3682a91f8c62e0dbcfd2286d86c7b.jpg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Swimming', icon: Waves, color: '#3498DB', image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Badminton', icon: Circle, color: '#2ECC71', image: 'https://i.pinimg.com/1200x/6f/dc/1e/6fdc1ee5025d523cb63c5e3d57f2660b.jpg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Gym', icon: Dumbbell, color: '#6C3CE1', image: 'https://i.pinimg.com/736x/13/aa/10/13aa1086fa5a3384753d1b3bb84232e3.jpg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Yoga', icon: Heart, color: '#E67E22', image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Zumba', icon: Music, color: '#E91E63', image: 'https://i.pinimg.com/736x/20/d6/6d/20d66dbbc57167b802d56a241da31548.jpg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Squash', icon: Target, color: '#00BCD4', image: 'https://i.pinimg.com/736x/a6/cf/fe/a6cffe9c6761da5879b14e3f955b3243.jpg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Pickleball', icon: CircleDot, color: '#8BC34A', image: 'https://i.pinimg.com/736x/15/9c/92/159c927e9a47712af8d2a87ad14016a4.jpg?auto=compress&cs=tinysrgb&w=600' },
];

const CAROUSEL_IMAGES = [
  'https://i.pinimg.com/736x/e9/c0/eb/e9c0eb85cceecada92032b37ab9525f8.jpg?auto=compress&cs=tinysrgb&w=1200',
  'https://i.pinimg.com/1200x/7f/0a/1b/7f0a1b33c39caebe0ec29e714e40c4f2.jpg?auto=compress&cs=tinysrgb&w=1200',
  'https://i.pinimg.com/1200x/bc/b0/4c/bcb04cb63e85b9d19c246335c771351c.jpg?auto=compress&cs=tinysrgb&w=1200',
  'https://i.pinimg.com/736x/e7/ce/6c/e7ce6c6ebef86f0f1b24794c4417231a.jpg?auto=compress&cs=tinysrgb&w=1200',
];

export default function HomePage() {
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [selectedSport, setSelectedSport] = useState<string | null>(null);
  const notices = getNotices().filter(n => n.active);
  const plans = getPlans();

  useEffect(() => {
    const timer = setInterval(() => setCarouselIdx(i => (i + 1) % CAROUSEL_IMAGES.length), 4000);
    return () => clearInterval(timer);
  }, []);

  const sportPlans = selectedSport ? plans.filter(p => p.sport === selectedSport) : [];

  return (
    <PageTransition>
      <div className="pt-16">
        {/* Notice Banner */}
        {notices.length > 0 && (
          <div className="bg-[#6C3CE1]/10 border-b border-[#6C3CE1]/20">
            <div className="max-w-7xl mx-auto px-4 py-2 overflow-hidden">
              <motion.div
                animate={{ x: ['100%', '-100%'] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="whitespace-nowrap text-sm text-[#A0A0B5]"
              >
                {notices.map(n => n.title).join('  ///  ')}
              </motion.div>
            </div>
          </div>
        )}

        {/* Hero Carousel */}
        <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={carouselIdx}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${CAROUSEL_IMAGES[carouselIdx]})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] via-[#1A1A2E]/60 to-transparent" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 flex items-end pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
              <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight"
              >
                Transform Your<br />
                <span className="text-[#6C3CE1]">Body & Mind</span>
              </motion.h1>
              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 text-lg text-[#A0A0B5] max-w-lg"
              >
                Jaipur's premier fitness destination since 1987. 8 sports, world-class trainers, and a community that pushes you forward.
              </motion.p>
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-6 flex gap-3"
              >
                <RippleButton className="px-8 py-3 text-sm" onClick={() => window.location.href = '/plans'}>
                  View Plans <ChevronRight size={16} className="inline ml-1" />
                </RippleButton>
                <RippleButton variant="secondary" className="px-8 py-3 text-sm" onClick={() => window.location.href = '/about'}>
                  Learn More
                </RippleButton>
              </motion.div>
            </div>
          </div>
          {/* Carousel dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {CAROUSEL_IMAGES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCarouselIdx(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === carouselIdx ? 'bg-[#6C3CE1] w-6' : 'bg-white/30'}`}
              />
            ))}
          </div>
        </section>

        {/* Sports Grid */}
        <section className="py-20 bg-[#1A1A2E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl font-bold text-white tracking-wide mb-2">Our Sports</h2>
            <p className="text-[#A0A0B5] mb-10">Choose your discipline. We have something for everyone.</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {SPORTS.map((sport, i) => (
                <motion.button
                  key={sport.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ scale: 1.03, y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedSport(sport.name)}
                  className="relative group rounded-2xl overflow-hidden aspect-square"
                >
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${sport.image})` }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-end pb-6">
                    <sport.icon size={32} style={{ color: sport.color }} className="mb-2" />
                    <span className="text-white font-bold tracking-wide text-sm">{sport.name}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-[#161624]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '38+', label: 'Years of Excellence' },
              { value: '8+', label: 'Sports Types' },
              { value: '5000+', label: 'Members Trained' },
              { value: '10+', label: 'Expert Trainers' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl font-bold text-[#6C3CE1]">{stat.value}</div>
                <div className="text-sm text-[#A0A0B5] mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-[#1A1A2E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl font-bold text-white tracking-wide mb-10">What Our Members Say</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: 'Vikram S.', text: 'Best gym in Jaipur. The trainers are incredibly knowledgeable and the facilities are top-notch.', stars: 5 },
                { name: 'Anita R.', text: 'I have been coming here for 3 years. The yoga program changed my life. Highly recommend!', stars: 5 },
                { name: 'Raj P.', text: 'Great atmosphere, clean facilities, and the swimming pool is fantastic. Worth every rupee.', stars: 4 },
              ].map((review, i) => (
                <motion.div
                  key={review.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-[#161624] rounded-2xl p-6 border border-white/5"
                >
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: review.stars }).map((_, j) => (
                      <Star key={j} size={16} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-[#A0A0B5] text-sm leading-relaxed mb-4">"{review.text}"</p>
                  <p className="text-white font-semibold text-sm">{review.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Sport Plans Modal */}
        <AnimatePresence>
          {selectedSport && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
              onClick={() => setSelectedSport(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-[#161624] rounded-2xl p-6 w-full max-w-lg border border-white/10 max-h-[80vh] overflow-y-auto"
                onClick={e => e.stopPropagation()}
              >
                <h3 className="text-2xl font-bold text-white mb-6">{selectedSport} Plans</h3>
                {sportPlans.length === 0 ? (
                  <p className="text-[#A0A0B5]">No plans available for this sport yet.</p>
                ) : (
                  <div className="space-y-4">
                    {sportPlans.map(plan => (
                      <div key={plan.id} className={`rounded-xl p-5 border ${plan.popular ? 'border-[#6C3CE1] bg-[#6C3CE1]/5' : 'border-white/5 bg-[#1A1A2E]'}`}>
                        {plan.popular && <span className="text-xs font-bold text-[#6C3CE1] uppercase tracking-wider">Most Popular</span>}
                        <div className="flex justify-between items-start mt-1">
                          <div>
                            <h4 className="text-white font-bold text-lg">{plan.name}</h4>
                            <p className="text-[#A0A0B5] text-sm">{plan.duration}</p>
                          </div>
                          <span className="text-2xl font-bold text-[#6C3CE1]">{formatCurrency(plan.price)}</span>
                        </div>
                        <ul className="mt-3 space-y-1">
                          {plan.features.map(f => (
                            <li key={f} className="text-sm text-[#A0A0B5] flex items-center gap-2">
                              <ChevronRight size={12} className="text-[#6C3CE1]" /> {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
                <RippleButton variant="ghost" className="w-full mt-6 py-3 text-sm" onClick={() => setSelectedSport(null)}>Close</RippleButton>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
