import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, CreditCard, BarChart3, Bell, ShoppingBag, TicketCheck, UserCog, Settings } from 'lucide-react';
import { getSession } from '../../store';
import PortalHeader from '../../components/layout/PortalHeader';
import MemberManagement from '../../components/admin/MemberManagement';
import FeesManagement from '../../components/admin/FeesManagement';
import RevenueDashboard from '../../components/admin/RevenueDashboard';
import NoticesManagement from '../../components/admin/NoticesManagement';
import StaffManagement from '../../components/admin/StaffManagement';
import StoreManagement from '../../components/admin/StoreManagement';
import TicketManagement from '../../components/admin/TicketManagement';
import PlanManagement from '../../components/admin/PlanManagement';

interface TabItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const TABS: TabItem[] = [
  { id: 'members', label: 'Members', icon: Users },
  { id: 'fees', label: 'Fees', icon: CreditCard },
  { id: 'revenue', label: 'Revenue', icon: BarChart3 },
  { id: 'notices', label: 'Notices', icon: Bell },
  { id: 'staff', label: 'Staff', icon: UserCog },
  { id: 'store', label: 'Store', icon: ShoppingBag },
  { id: 'tickets', label: 'Tickets', icon: TicketCheck },
  { id: 'plans', label: 'Plans Configuration', icon: Settings }
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<string>('members');
  const session = getSession();

  if (!session || session.type !== 'admin') {
    return (
      <div className="min-h-screen bg-[#1A1A2E] flex items-center justify-center">
        <p className="text-[#A0A0B5]">Unauthorized access</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1A1A2E]">
      <PortalHeader title="Admin Dashboard" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Tab Navigation */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          {TABS.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#6C3CE1] text-white'
                    : 'bg-[#161624] text-[#A0A0B5] hover:text-white hover:bg-[#2A2A3E]'
                }`}
              >
                <IconComponent size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content Rendering Engine */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
        >
          {activeTab === 'members' && <MemberManagement />}
          {activeTab === 'fees' && <FeesManagement />}
          {activeTab === 'revenue' && <RevenueDashboard />}
          {activeTab === 'notices' && <NoticesManagement />}
          {activeTab === 'staff' && <StaffManagement />}
          {activeTab === 'store' && <StoreManagement />}
          {activeTab === 'tickets' && <TicketManagement />}
          {activeTab === 'plans' && <PlanManagement />}
        </motion.div>
      </div>
    </div>
  );
}