import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Star, MessageSquare, Send, Clock, Award } from 'lucide-react';
import { addEnquiry } from '../../store';
import PageTransition from '../../components/layout/PageTransition';
import RippleButton from '../../components/layout/RippleButton';

export default function AboutPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addEnquiry({ ...form, date: new Date().toISOString().split('T')[0], status: 'open' });
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <PageTransition>
      <div className="pt-16">
        {/* About / History */}
        <section className="py-20 bg-[#1A1A2E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Award className="text-[#6C3CE1]" size={24} />
                  <span className="text-sm font-bold text-[#6C3CE1] uppercase tracking-wider">Est. 1987</span>
                </div>
                <h2 className="text-4xl font-bold text-white tracking-wide mb-4">
                  Jaipur's First Gym
                </h2>
                <p className="text-[#A0A0B5] leading-relaxed mb-4">
                  Founded in 1987, Gym Academy has been at the forefront of fitness in Jaipur for over 38 years. What started as a single-room weightlifting facility has grown into a multi-sport, world-class fitness destination.
                </p>
                <p className="text-[#A0A0B5] leading-relaxed mb-4">
                  Our founder, Colonel R.S. Rathore, envisioned a space where discipline, strength, and community converge. Today, we serve over 5000 members across 8 sports disciplines with 15+ certified trainers.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-8">
                  {[
                    { icon: Clock, label: 'Open Since', value: '1987' },
                    { icon: Award, label: 'Sports', value: '8 Disciplines' },
                    { icon: Star, label: 'Rating', value: '4.8 / 5' },
                    { icon: MessageSquare, label: 'Reviews', value: '1200+' },
                  ].map(item => (
                    <div key={item.label} className="bg-[#161624] rounded-xl p-4 border border-white/5">
                      <item.icon size={20} className="text-[#6C3CE1] mb-2" />
                      <p className="text-xs text-[#A0A0B5]">{item.label}</p>
                      <p className="text-white font-bold">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden h-80 lg:h-[450px]">
                <img
                  src="https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Gym Academy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Google Reviews */}
        <section className="py-16 bg-[#161624]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h3 className="text-2xl font-bold text-white tracking-wide mb-8">Google Reviews</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { name: 'Suresh K.', rating: 5, text: 'Best gym in Jaipur, hands down. Clean, well-maintained, and the trainers are world-class.', date: '2 weeks ago' },
                { name: 'Meera J.', rating: 5, text: 'The swimming program here is excellent. My kids love it and the coaches are very patient.', date: '1 month ago' },
                { name: 'Arjun D.', rating: 4, text: 'Great facilities and atmosphere. Only wish they had longer weekend hours.', date: '3 weeks ago' },
              ].map(review => (
                <div key={review.name} className="bg-[#1A1A2E] rounded-xl p-5 border border-white/5">
                  <div className="flex gap-1 mb-2">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-[#A0A0B5] leading-relaxed mb-3">"{review.text}"</p>
                  <div className="flex justify-between items-center">
                    <span className="text-white text-sm font-semibold">{review.name}</span>
                    <span className="text-xs text-[#A0A0B5]">{review.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Map */}
        <section className="py-20 bg-[#1A1A2E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h3 className="text-2xl font-bold text-white tracking-wide mb-8">Get In Touch</h3>
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Map */}
              <div className="rounded-2xl overflow-hidden h-80 border border-white/5">
                <iframe
                  title="Gym Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.8!2d75.7873!3d26.9124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzQ0LjYiTiA3NcKwNDcnMTQuMyJF!5e0!3m2!1sen!2sin!4v1"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>

              {/* Contact Info + Enquiry Form */}
              <div className="space-y-6">
                <div className="bg-[#161624] rounded-2xl p-6 border border-white/5">
                  <h4 className="text-white font-bold mb-4">Contact Information</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-[#A0A0B5]">
                      <MapPin size={18} className="text-[#6C3CE1]" />
                      <span>42, Station Road, Jaipur 302001, Rajasthan</span>
                    </div>
                    <div className="flex items-center gap-3 text-[#A0A0B5]">
                      <Phone size={18} className="text-[#6C3CE1]" />
                      <span>+91-98765-43210</span>
                    </div>
                    <a
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-semibold transition-colors"
                    >
                      <MessageSquare size={16} /> WhatsApp Us
                    </a>
                  </div>
                </div>

                {/* Enquiry Form */}
                <div className="bg-[#161624] rounded-2xl p-6 border border-white/5">
                  <h4 className="text-white font-bold mb-4">Send an Enquiry</h4>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-4 p-3 bg-green-600/10 border border-green-600/20 rounded-lg text-green-400 text-sm"
                    >
                      Enquiry submitted successfully! We will get back to you soon.
                    </motion.div>
                  )}
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full px-4 py-2.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1]"
                    />
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="Email Address"
                      className="w-full px-4 py-2.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1]"
                    />
                    <input
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="Phone Number"
                      className="w-full px-4 py-2.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1]"
                    />
                    <input
                      required
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                      placeholder="Subject"
                      className="w-full px-4 py-2.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1]"
                    />
                    <textarea
                      required
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder="Your message"
                      rows={3}
                      className="w-full px-4 py-2.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1] resize-none"
                    />
                    <RippleButton type="submit" className="w-full py-3 text-sm">
                      <Send size={14} className="inline mr-2" /> Submit Enquiry
                    </RippleButton>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
