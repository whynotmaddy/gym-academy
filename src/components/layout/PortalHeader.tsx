import { LogOut, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { clearSession, getSession } from '../../store';
import RippleButton from './RippleButton';

export default function PortalHeader({ title }: { title: string }) {
  const navigate = useNavigate();
  const session = getSession();

  const handleLogout = () => {
    clearSession();
    navigate('/');
  };

  return (
    <header className="bg-[#161624] border-b border-white/5 px-4 sm:px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/')} className="text-[#A0A0B5] hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-bold tracking-wide text-white">{title}</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-[#A0A0B5] hidden sm:block">{session?.name}</span>
          <RippleButton variant="ghost" className="text-xs px-3 py-1.5" onClick={handleLogout}>
            <LogOut size={14} className="inline mr-1" /> Logout
          </RippleButton>
        </div>
      </div>
    </header>
  );
}
