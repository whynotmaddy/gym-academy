import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { getTickets, resolveTicket, getEnquiries, resolveEnquiry } from '../../store';
import { formatDate } from '../../utils';
import RippleButton from '../layout/RippleButton';

export default function TicketManagement() {
  const [tickets, setTickets] = useState(getTickets());
  const [enquiries, setEnquiries] = useState(getEnquiries());
  const [tab, setTab] = useState<'problems' | 'enquiries'>('problems');

  const handleResolveTicket = (id: string) => {
    resolveTicket(id);
    setTickets(getTickets());
  };

  const handleResolveEnquiry = (id: string) => {
    resolveEnquiry(id);
    setEnquiries(getEnquiries());
  };

  const openTickets = tickets.filter(t => t.status === 'open');
  const openEnquiries = enquiries.filter(e => e.status === 'open');

  return (
    <div>
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTab('problems')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            tab === 'problems' ? 'bg-[#6C3CE1] text-white' : 'bg-[#161624] text-[#A0A0B5]'
          }`}
        >
          Problem Tickets ({openTickets.length})
        </button>
        <button
          onClick={() => setTab('enquiries')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            tab === 'enquiries' ? 'bg-[#6C3CE1] text-white' : 'bg-[#161624] text-[#A0A0B5]'
          }`}
        >
          Enquiries ({openEnquiries.length})
        </button>
      </div>

      {tab === 'problems' && (
        <div className="space-y-3">
          {tickets.map(t => (
            <div key={t.id} className="bg-[#161624] rounded-xl p-4 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold">{t.subject}</span>
                  <span className={`px-2 py-0.5 rounded text-xs ${t.status === 'open' ? 'bg-yellow-600/10 text-yellow-400' : 'bg-green-600/10 text-green-400'}`}>
                    {t.status}
                  </span>
                </div>
                <p className="text-sm text-[#A0A0B5] mt-1">{t.message}</p>
                <p className="text-xs text-[#A0A0B5] mt-1">From: {t.memberName} | {formatDate(t.date)}</p>
              </div>
              {t.status === 'open' && (
                <RippleButton variant="primary" className="text-xs px-3 py-1.5" onClick={() => handleResolveTicket(t.id)}>
                  <CheckCircle size={12} className="inline mr-1" /> Resolve
                </RippleButton>
              )}
            </div>
          ))}
          {tickets.length === 0 && <p className="text-center text-[#A0A0B5] py-8">No tickets</p>}
        </div>
      )}

      {tab === 'enquiries' && (
        <div className="space-y-3">
          {enquiries.map(e => (
            <div key={e.id} className="bg-[#161624] rounded-xl p-4 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold">{e.subject}</span>
                  <span className={`px-2 py-0.5 rounded text-xs ${e.status === 'open' ? 'bg-yellow-600/10 text-yellow-400' : 'bg-green-600/10 text-green-400'}`}>
                    {e.status}
                  </span>
                </div>
                <p className="text-sm text-[#A0A0B5] mt-1">{e.message}</p>
                <p className="text-xs text-[#A0A0B5] mt-1">From: {e.name} ({e.email}) | {formatDate(e.date)}</p>
              </div>
              {e.status === 'open' && (
                <RippleButton variant="primary" className="text-xs px-3 py-1.5" onClick={() => handleResolveEnquiry(e.id)}>
                  <CheckCircle size={12} className="inline mr-1" /> Resolve
                </RippleButton>
              )}
            </div>
          ))}
          {enquiries.length === 0 && <p className="text-center text-[#A0A0B5] py-8">No enquiries</p>}
        </div>
      )}
    </div>
  );
}
