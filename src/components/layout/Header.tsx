import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Menu, X, LogOut } from 'lucide-react';
import { getSession, clearSession, saveSession } from '../../store';
import { ADMIN_PASSWORD } from '../../utils';
import RippleButton from './RippleButton';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Trainers', path: '/trainers' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Plans & Store', path: '/plans' },
  { label: 'About', path: '/about' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [adminModal, setAdminModal] = useState(false);
  const [adminPass, setAdminPass] = useState('');
  const [adminError, setAdminError] = useState('');
  const location = useLocation();
  const session = getSession();

  const isPortal = location.pathname.startsWith('/admin') || location.pathname.startsWith('/member') || location.pathname.startsWith('/staff');

  const handleAdminLogin = () => {
    if (adminPass === ADMIN_PASSWORD) {
      clearSession();
      saveSession({ type: 'admin', id: 'admin', name: 'Admin' });
      setAdminModal(false);
      setAdminPass('');
      setAdminError('');
      window.location.href = '/admin';
    } else {
      setAdminError('Incorrect password');
    }
  };

  const handleLogout = () => {
    clearSession();
    window.location.href = '/';
  };

  if (isPortal) return null;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#1A1A2E]/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <Dumbbell className="text-[#6C3CE1] group-hover:rotate-12 transition-transform" size={28} />
            <span className="text-lg font-bold tracking-[0.2em] uppercase text-white">Gym Academy</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium tracking-wide transition-colors ${
                  location.pathname === item.path
                    ? 'text-white bg-[#6C3CE1]/20'
                    : 'text-[#A0A0B5] hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            ))}
            {session ? (
              <div className="flex items-center gap-2 ml-4">
                <span className="text-sm text-[#A0A0B5]">{session.name}</span>
                <RippleButton variant="ghost" className="text-xs px-3 py-1.5" onClick={handleLogout}>
                  <LogOut size={14} className="inline mr-1" /> Logout
                </RippleButton>
              </div>
            ) : (
              <Link
                to="/login"
                className="ml-4 px-5 py-2 bg-[#6C3CE1] hover:bg-[#5A2EC4] text-white text-sm font-semibold tracking-wide rounded-lg transition-colors"
              >
                Login
              </Link>
            )}
          </nav>

          <button
            onClick={() => setAdminModal(true)}
            className="ml-2 opacity-40 hover:opacity-80 transition-opacity"
            aria-label="Admin"
          >
            <Dumbbell size={16} className="text-[#6C3CE1]" />
          </button>

          <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-[#1A1A2E] border-b border-white/5"
            >
              <div className="px-4 py-4 flex flex-col gap-2">
                {NAV_ITEMS.map(item => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium tracking-wide ${
                      location.pathname === item.path
                        ? 'text-white bg-[#6C3CE1]/20'
                        : 'text-[#A0A0B5]'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                {session ? (
                  <button onClick={handleLogout} className="px-4 py-3 text-left text-sm text-red-400">
                    <LogOut size={14} className="inline mr-2" /> Logout ({session.name})
                  </button>
                ) : (
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="px-4 py-3 text-sm text-[#6C3CE1] font-semibold">
                    Login
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {adminModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm"
            onClick={() => setAdminModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#161624] rounded-2xl p-8 w-full max-w-sm border border-white/10 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-xl font-bold text-white mb-4 tracking-wide">Admin Access</h3>
              <input
                type="password"
                value={adminPass}
                onChange={e => { setAdminPass(e.target.value); setAdminError(''); }}
                onKeyDown={e => e.key === 'Enter' && handleAdminLogin()}
                placeholder="Enter admin password"
                className="w-full px-4 py-3 bg-[#1A1A2E] border border-white/10 rounded-lg text-white placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1] mb-2"
              />
              {adminError && <p className="text-red-400 text-sm mb-3">{adminError}</p>}
              <div className="flex gap-3 mt-4">
                <RippleButton variant="ghost" className="flex-1 py-2.5 text-sm" onClick={() => setAdminModal(false)}>Cancel</RippleButton>
                <RippleButton variant="primary" className="flex-1 py-2.5 text-sm" onClick={handleAdminLogin}>Access</RippleButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
