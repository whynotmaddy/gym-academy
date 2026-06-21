import { useState } from 'react';
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react';
import { getNotices, addNotice, updateNotice, deleteNotice } from '../../store';
import { formatDate } from '../../utils';
import RippleButton from '../layout/RippleButton';

export default function NoticesManagement() {
  const [notices, setNotices] = useState(getNotices());
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: '', message: '', active: true });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addNotice({ ...form, date: new Date().toISOString().split('T')[0] });
    setNotices(getNotices());
    setForm({ title: '', message: '', active: true });
    setShowAdd(false);
  };

  const toggleActive = (id: string, active: boolean) => {
    updateNotice(id, { active: !active });
    setNotices(getNotices());
  };

  const handleDelete = (id: string) => {
    deleteNotice(id);
    setNotices(getNotices());
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white">Notices</h3>
        <RippleButton className="px-4 py-2 text-sm flex items-center gap-2" onClick={() => setShowAdd(true)}>
          <Plus size={16} /> Add Notice
        </RippleButton>
      </div>

      <div className="space-y-3">
        {notices.map(n => (
          <div key={n.id} className="bg-[#161624] rounded-xl p-4 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-white font-semibold">{n.title}</span>
                <span className={`px-2 py-0.5 rounded text-xs ${n.active ? 'bg-green-600/10 text-green-400' : 'bg-[#2A2A3E] text-[#A0A0B5]'}`}>
                  {n.active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p className="text-sm text-[#A0A0B5] mt-1">{n.message}</p>
              <p className="text-xs text-[#A0A0B5] mt-1">{formatDate(n.date)}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => toggleActive(n.id, n.active)} className="p-2 rounded-lg hover:bg-[#2A2A3E] text-[#A0A0B5] hover:text-white transition-colors">
                {n.active ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
              <button onClick={() => handleDelete(n.id)} className="p-2 rounded-lg hover:bg-red-600/10 text-[#A0A0B5] hover:text-red-400 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {notices.length === 0 && <p className="text-center text-[#A0A0B5] py-8">No notices</p>}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={() => setShowAdd(false)}>
          <div className="bg-[#161624] rounded-2xl p-6 w-full max-w-md border border-white/10" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-white mb-4">Add Notice</h3>
            <form onSubmit={handleAdd} className="space-y-3">
              <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Title" className="w-full px-4 py-2.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1]" />
              <textarea required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Message" rows={3} className="w-full px-4 py-2.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1] resize-none" />
              <label className="flex items-center gap-2 text-sm text-[#A0A0B5]">
                <input type="checkbox" checked={form.active} onChange={e => setForm({ ...form, active: e.target.checked })} className="accent-[#6C3CE1]" />
                Active
              </label>
              <RippleButton type="submit" className="w-full py-3 text-sm">Add Notice</RippleButton>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
