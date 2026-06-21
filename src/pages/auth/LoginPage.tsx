import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, LogIn, UserPlus } from 'lucide-react';
import { getMemberByUsername, getStaffByUsername, saveSession, getSession } from '../../store';
import PageTransition from '../../components/layout/PageTransition';
import RippleButton from '../../components/layout/RippleButton';

export default function LoginPage() {
  const navigate = useNavigate();
  const existingSession = getSession();
  const [showRegister, setShowRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Auto-login redirect
  if (existingSession) {
    if (existingSession.type === 'member') navigate('/member', { replace: true });
    else if (existingSession.type === 'staff') navigate('/staff', { replace: true });
    else if (existingSession.type === 'admin') navigate('/admin', { replace: true });
    return null;
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const member = getMemberByUsername(username);
    if (member && member.password === password) {
      saveSession({ type: 'member', id: member.id, name: member.name });
      navigate('/member');
      return;
    }

    const staff = getStaffByUsername(username);
    if (staff && staff.password === password) {
      saveSession({ type: 'staff', id: staff.id, name: staff.name });
      navigate('/staff');
      return;
    }

    setError('Invalid username or password');
  };

  return (
    <PageTransition>
      <div className="pt-16 min-h-screen bg-[#1A1A2E]">
        <div className="max-w-lg mx-auto px-4 py-12">
          {/* Register Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <RippleButton
              variant="secondary"
              className="w-full py-3 text-sm flex items-center justify-center gap-2"
              onClick={() => setShowRegister(!showRegister)}
            >
              <UserPlus size={16} />
              {showRegister ? 'Hide Registration Info' : 'Register'}
            </RippleButton>

            {showRegister && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="mt-4 bg-[#161624] rounded-2xl p-6 border border-white/5"
              >
                <h3 className="text-lg font-bold text-white mb-4">Visit Us to Register</h3>
                <p className="text-[#A0A0B5] text-sm mb-4">
                  In-person registration is required for membership. Visit our academy or contact us to get started.
                </p>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-[#A0A0B5]">
                    <MapPin size={16} className="text-[#6C3CE1]" />
                    42, Station Road, Jaipur 302001
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#A0A0B5]">
                    <Phone size={16} className="text-[#6C3CE1]" />
                    +91-98765-43210
                  </div>
                </div>
                <div className="rounded-xl overflow-hidden h-48 border border-white/5">
                  <iframe
                    title="Gym Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.8!2d75.7873!3d26.9124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzQ0LjYiTiA3NcKwNDcnMTQuMyJF!5e0!3m2!1sen!2sin!4v1"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-semibold transition-colors"
                >
                  <Phone size={14} /> WhatsApp Us
                </a>
              </motion.div>
            )}
          </motion.div>

          {/* Login Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#161624] rounded-2xl p-8 border border-white/5"
          >
            <div className="flex items-center gap-3 mb-6">
              <LogIn className="text-[#6C3CE1]" size={24} />
              <h2 className="text-2xl font-bold text-white tracking-wide">Member / Staff Login</h2>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-600/10 border border-red-600/20 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm text-[#A0A0B5] mb-1">Username</label>
                <input
                  required
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="w-full px-4 py-3 bg-[#1A1A2E] border border-white/10 rounded-lg text-white placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1]"
                  placeholder="Enter your username"
                />
              </div>
              <div>
                <label className="block text-sm text-[#A0A0B5] mb-1">Password</label>
                <input
                  required
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-[#1A1A2E] border border-white/10 rounded-lg text-white placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1]"
                  placeholder="Enter your password"
                />
              </div>
              <RippleButton type="submit" className="w-full py-3 text-sm">
                Sign In
              </RippleButton>
            </form>

            <p className="text-xs text-[#A0A0B5] mt-4 text-center">
              Your credentials are provided by the academy at the time of registration.
            </p>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
