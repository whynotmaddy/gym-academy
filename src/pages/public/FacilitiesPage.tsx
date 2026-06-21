import { motion } from 'framer-motion';
import PageTransition from '../../components/layout/PageTransition';

const FACILITIES = [
  { title: 'Main Gym Floor', desc: '5000 sq ft of premium equipment from Life Fitness and Hammer Strength', image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { title: 'Olympic Swimming Pool', desc: '25m heated pool with 6 lanes and dedicated lap swimming hours', image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { title: 'Karate Dojo', desc: 'Traditional tatami-floored dojo with mirrors and competition-grade mats', image: 'https://images.pexels.com/photos/2606398/pexels-photo-2606398.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { title: 'Yoga & Meditation Studio', desc: 'Serene bamboo-floored studio with ambient lighting and sound system', image: 'https://images.pexels.com/photos/3836292/pexels-photo-3836292.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { title: 'Badminton Courts', desc: '2 indoor courts with professional lighting and synthetic flooring', image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { title: 'Squash Courts', desc: 'Glass-back international standard squash courts', image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { title: 'Zumba Dance Studio', desc: 'Sprung wood floor with surround sound and mood lighting', image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { title: 'Locker Rooms & Sauna', desc: 'Premium locker facilities with steam room and Finnish sauna', image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600' },
];

export default function FacilitiesPage() {
  return (
    <PageTransition>
      <div className="pt-16">
        <section className="py-20 bg-[#1A1A2E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl font-bold text-white tracking-wide mb-2">Our Facilities</h2>
            <p className="text-[#A0A0B5] mb-10">World-class infrastructure for world-class results.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {FACILITIES.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl overflow-hidden bg-[#161624] border border-white/5"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={f.image}
                      alt={f.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-bold mb-1">{f.title}</h3>
                    <p className="text-[#A0A0B5] text-sm leading-relaxed">{f.desc}</p>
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
