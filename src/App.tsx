import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { initializeStore } from './store';
import SplashScreen from './components/layout/SplashScreen';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AIChatbot from './components/chatbot/AIChatbot';
import HomePage from './pages/public/HomePage';
import TrainersPage from './pages/public/TrainersPage';
import FacilitiesPage from './pages/public/FacilitiesPage';
import PlansPage from './pages/public/PlansPage';
import AboutPage from './pages/public/AboutPage';
import LoginPage from './pages/auth/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import StaffPortal from './pages/staff/StaffPortal';
import MemberPortal from './pages/member/MemberPortal';

initializeStore();

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/trainers" element={<TrainersPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/plans" element={<PlansPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/staff" element={<StaffPortal />} />
        <Route path="/member" element={<MemberPortal />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#1A1A2E] font-['Inter',sans-serif]">
        <Header />
        <AnimatedRoutes />
        <Footer />
        <AIChatbot />
      </div>
    </BrowserRouter>
  );
}

export default App;
