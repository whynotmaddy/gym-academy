import { useState } from 'react';
import { AlertTriangle, Bell, CheckCircle } from 'lucide-react';
import { getMembers, updateMember } from '../../store';
import { formatDate } from '../../utils';
import RippleButton from '../layout/RippleButton';

export default function FeesManagement() {
  const [members, setMembers] = useState(getMembers());
  const [filter, setFilter] = useState<'all' | 'pending' | 'overdue'>('all');
  const [notifyMsg, setNotifyMsg] = useState<string | null>(null);

  const now = new Date();
  const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const flagged = members.filter(m => {
    if (filter === 'all') return m.feeStatus !== 'paid';
    return m.feeStatus === filter;
  });

  const handleMarkPaid = (id: string) => {
    updateMember(id, { feeStatus: 'paid', lastPaymentDate: new Date().toISOString().split('T')[0] });
    setMembers(getMembers());
  };

  const handleNotify = (name: string) => {
    setNotifyMsg(`Push notification reminder sent to ${name}`);
    setTimeout(() => setNotifyMsg(null), 3000);
  };

  return (
    <div>
      {notifyMsg && (
        <div className="mb-4 p-3 bg-[#6C3CE1]/10 border border-[#6C3CE1]/20 rounded-lg text-[#6C3CE1] text-sm flex items-center gap-2">
          <Bell size={16} /> {notifyMsg}
        </div>
      )}

      <div className="flex gap-2 mb-6">
        {(['all', 'pending', 'overdue'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize ${
              filter === f ? 'bg-[#6C3CE1] text-white' : 'bg-[#161624] text-[#A0A0B5]'
            }`}
          >
            {f === 'all' ? 'All Unpaid' : f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {flagged.map(m => {
          const expiry = new Date(m.planExpiry);
          const within7Days = expiry <= sevenDaysFromNow && expiry >= now;
          return (
            <div key={m.id} className="bg-[#161624] rounded-xl p-4 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold">{m.name}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    m.feeStatus === 'pending' ? 'bg-yellow-600/10 text-yellow-400' : 'bg-red-600/10 text-red-400'
                  }`}>
                    {m.feeStatus}
                  </span>
                  {within7Days && (
                    <span className="flex items-center gap-1 text-xs text-orange-400">
                      <AlertTriangle size={12} /> Expiring within 7 days
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#A0A0B5] mt-1">
                  Plan: {m.plan} | Expiry: {formatDate(m.planExpiry)} | Last Payment: {formatDate(m.lastPaymentDate)}
                </p>
              </div>
              <div className="flex gap-2">
                <RippleButton variant="ghost" className="text-xs px-3 py-1.5" onClick={() => handleNotify(m.name)}>
                  <Bell size={12} className="inline mr-1" /> Notify
                </RippleButton>
                <RippleButton variant="primary" className="text-xs px-3 py-1.5" onClick={() => handleMarkPaid(m.id)}>
                  <CheckCircle size={12} className="inline mr-1" /> Mark Paid
                </RippleButton>
              </div>
            </div>
          );
        })}
        {flagged.length === 0 && (
          <p className="text-center text-[#A0A0B5] py-8">All fees are up to date</p>
        )}
      </div>
    </div>
  );
}
