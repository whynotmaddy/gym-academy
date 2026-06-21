import { Dumbbell, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#161624] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Dumbbell className="text-[#6C3CE1]" size={24} />
              <span className="text-lg font-bold tracking-[0.2em] uppercase text-white">Gym Academy</span>
            </div>
            <p className="text-[#A0A0B5] text-sm leading-relaxed">
              Jaipur's First Gym since 1987. Transforming lives through fitness, discipline, and community for over 38 years.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide">Contact</h4>
            <div className="space-y-3 text-sm text-[#A0A0B5]">
              <div className="flex items-center gap-2"><MapPin size={16} className="text-[#6C3CE1]" /> 42, Station Road, Jaipur 302001</div>
              <div className="flex items-center gap-2"><Phone size={16} className="text-[#6C3CE1]" /> +91-98765-43210</div>
              <div className="flex items-center gap-2"><Mail size={16} className="text-[#6C3CE1]" /> info@gymacademy.in</div>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide">Hours</h4>
            <div className="space-y-2 text-sm text-[#A0A0B5]">
              <p>Mon - Sat: 5:00 AM - 10:00 PM</p>
              <p>Sunday: 6:00 AM - 8:00 PM</p>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/5 text-center text-xs text-[#A0A0B5]">
          &copy; 2026 Gym Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
