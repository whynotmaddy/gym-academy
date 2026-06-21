import { motion } from 'framer-motion';
import { Award, Clock } from 'lucide-react';
import { getStaff } from '../../store';
import PageTransition from '../../components/layout/PageTransition';

export default function TrainersPage() {
  const staff = getStaff();

  return (
    <PageTransition>
      <div className="pt-16">
        <section className="py-20 bg-[#1A1A2E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl font-bold text-white tracking-wide mb-2">Our Trainers</h2>
            <p className="text-[#A0A0B5] mb-10">Meet the experts who will guide your fitness journey.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {staff.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="bg-[#161624] rounded-2xl overflow-hidden border border-white/5 group"
                >
                  <div className="h-64 overflow-hidden">
                    <img
                      src={s.photo}
                      alt={s.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white">{s.name}</h3>
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center gap-2 text-sm text-[#A0A0B5]">
                        <Award size={16} className="text-[#6C3CE1]" />
                        {s.specialization}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#A0A0B5]">
                        <Clock size={16} className="text-[#6C3CE1]" />
                        {s.experience} experience
                      </div>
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
