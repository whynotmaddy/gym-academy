import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Eye, X, Copy, ShieldAlert, Edit2, Check } from 'lucide-react';
import { getMembers } from '../../store';
import { formatDate } from '../../utils';
import type { Member } from '../../types';
import RippleButton from '../layout/RippleButton';

// Global Pricing Matrix Setup (Admin changes apply here)
// Fetching directly or using localized configuration window
export const AVAILABLE_SPORTS = ['Gym', 'Karate', 'Swimming', 'Badminton', 'Zumba', 'Pickleball', 'Squash', 'Yoga'];

export default function MemberManagement() {
  const [members, setMembers] = useState<any[]>(getMembers());
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [editingMember, setEditingMember] = useState<any | null>(null);
  const [selectedMember, setSelectedMember] = useState<any | null>(null);
  const [validationError, setValidationError] = useState('');

  // Access dynamic active pricing configurations from localStorage or hard defaults
  const storedPlans = localStorage.getItem('gym_configured_plans');
  const dynamicPlans = storedPlans ? JSON.parse(storedPlans) : {
    'Gym': { '1_month': 1500, '3_month': 4000, '6_month': 7000, '12_month': 12000 },
    'Karate': { '1_month': 2000, '3_month': 5000, '6_month': 9000, '12_month': 16000 },
    'Swimming': { '1_month': 1800, '3_month': 4500, '6_month': 8000, '12_month': 14000 },
    'Badminton': { '1_month': 1200, '3_month': 3000, '6_month': 5500, '12_month': 10000 },
    'Zumba': { '1_month': 1600, '3_month': 4200, '6_month': 7500, '12_month': 13000 },
    'Pickleball': { '1_month': 1400, '3_month': 3800, '6_month': 6800, '12_month': 11500 },
    'Squash': { '1_month': 2200, '3_month': 6000, '6_month': 10500, '12_month': 19000 },
    'Yoga': { '1_month': 1300, '3_month': 3400, '6_month': 6000, '12_month': 11000 }
  };

  // State Management for clean customized creation form
  const [selectedSports, setSelectedSports] = useState<string[]>([]);
  const [selectedDuration, setSelectedDuration] = useState('1_month');
  const [joinDate, setJoinDate] = useState(new Date().toISOString().split('T')[0]);
  const [form, setForm] = useState({
    name: '', phone: '', username: '', password: '', feeStatus: 'paid'
  });

  const filtered = members.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.username.toLowerCase().includes(search.toLowerCase()) ||
    (m.sport && m.sport.toLowerCase().includes(search.toLowerCase()))
  );

  // Expiry date verification machine according to subscription periods
  const calculateExpiryDate = (startStr: string, durationKey: string) => {
    const date = new Date(startStr);
    const months = durationKey === '1_month' ? 1 : durationKey === '3_month' ? 3 : durationKey === '6_month' ? 6 : 12;
    date.setMonth(date.getMonth() + months);
    return date.toISOString().split('T')[0];
  };

  // Calculates combined total structure across chosen sporting fields
  const calculateTotalPrice = () => {
    return selectedSports.reduce((total, sport) => {
      const sportRates = dynamicPlans[sport] || { '1_month': 1000, '3_month': 2500, '6_month': 4500, '12_month': 8000 };
      return total + (sportRates[selectedDuration as keyof typeof sportRates] || 0);
    }, 0);
  };

  const handleSportToggle = (sport: string) => {
    setSelectedSports(prev => prev.includes(sport) ? prev.filter(s => s !== sport) : [...prev, sport]);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (selectedSports.length === 0) {
      setValidationError('Kam se kam ek sport select karna zaroori hai.');
      return;
    }

    const isTaken = members.some(m => m.username.toLowerCase() === form.username.trim().toLowerCase());
    if (isTaken) {
      setValidationError('Yeh username pehle se register hai. Kripya unique username dalein.');
      return;
    }

    const expiry = calculateExpiryDate(joinDate, selectedDuration);
    const calculatedPrice = calculateTotalPrice();

    // Custom data architecture mapping directly (preventing store override logic gaps)
    const finalMemberPayload = {
      id: 'MEM_' + Date.now().toString(),
      name: form.name,
      phone: form.phone,
      username: form.username.trim(),
      password: form.password,
      sport: selectedSports.join(', '),
      plan: `${selectedDuration.replace('_', ' ').toUpperCase()} (${calculatedPrice} INR)`,
      joinDate: joinDate,
      planExpiry: expiry,
      feeStatus: form.feeStatus,
      email: '', goals: '', attendance: [], photo: ''
    };

    // Push explicitly into the session array and local storage structure
    const updatedMembers = [...members, finalMemberPayload];
    setMembers(updatedMembers);
    
    // Bypass Zustand logic gap explicitly by persisting straight to matching runtime schemas
    const rawDB = localStorage.getItem('gym-store');
    if (rawDB) {
      const parsed = JSON.parse(rawDB);
      if (parsed.state) {
        parsed.state.members = updatedMembers;
        localStorage.setItem('gym-store', JSON.stringify(parsed));
      }
    }

    setShowAdd(false);
    setForm({ name: '', phone: '', username: '', password: '', feeStatus: 'paid' });
    setSelectedSports([]);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = members.map(m => m.id === editingMember.id ? editingMember : m);
    setMembers(updated);
    
    const rawDB = localStorage.getItem('gym-store');
    if (rawDB) {
      const parsed = JSON.parse(rawDB);
      if (parsed.state) {
        parsed.state.members = updated;
        localStorage.setItem('gym-store', JSON.stringify(parsed));
      }
    }
    setEditingMember(null);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0A0B5]" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, username, or active sport..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#161624] border border-white/10 rounded-lg text-white text-sm placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1]"
          />
        </div>
        <RippleButton className="px-4 py-2.5 text-sm flex items-center gap-2" onClick={() => { setShowAdd(true); setValidationError(''); }}>
          <Plus size={16} /> Add Member
        </RippleButton>
      </div>

      {/* Main Grid View Table Engine */}
      <div className="bg-[#161624] rounded-2xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5 bg-black/20">
                <th className="text-left px-4 py-3 text-[#A0A0B5]">Name</th>
                <th className="text-left px-4 py-3 text-[#A0A0B5]">Username</th>
                <th className="text-left px-4 py-3 text-[#A0A0B5]">Sports Assigned</th>
                <th className="text-left px-4 py-3 text-[#A0A0B5]">Billing / Pack</th>
                <th className="text-left px-4 py-3 text-[#A0A0B5]">Status</th>
                <th className="text-left px-4 py-3 text-[#A0A0B5]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(m => (
                <tr key={m.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                  <td className="px-4 py-3 text-white font-medium">{m.name}</td>
                  <td className="px-4 py-3 text-[#A0A0B5] font-mono text-xs">@{m.username}</td>
                  <td className="px-4 py-3 text-purple font-semibold text-xs">{m.sport || 'None'}</td>
                  <td className="px-4 py-3 text-silver text-xs">{m.plan}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-[11px] uppercase font-bold ${
                      m.feeStatus === 'paid' ? 'bg-green-600/10 text-green-400' : 'bg-red-600/10 text-red-400'
                    }`}>{m.feeStatus}</span>
                  </td>
                  <td className="px-4 py-3 flex items-center gap-3">
                    <button onClick={() => setSelectedMember(m)} className="text-[#A0A0B5] hover:text-white" title="View details"><Eye size={15}/></button>
                    <button onClick={() => setEditingMember({ ...m })} className="text-[#6C3CE1] hover:text-purple" title="Edit dynamic metrics"><Edit2 size={15}/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Operational Form Screen Box Modals */}
      <AnimatePresence>
        {showAdd && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={() => setShowAdd(false)}>
            <div className="bg-[#161624] rounded-2xl p-6 w-full max-w-xl border border-white/10 max-h-[92vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <h3 className="text-lg font-bold text-white mb-4">Register New Academy Member</h3>
              {validationError && <p className="p-3 mb-3 bg-red-900/20 text-red-400 text-xs rounded border border-red-500/10 flex items-center gap-2"><ShieldAlert size={14}/> {validationError}</p>}
              
              <form onSubmit={handleAddSubmit} className="space-y-4 text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full Name" className="w-full px-4 py-2.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-white" />
                  <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Mobile Number" className="w-full px-4 py-2.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-white" />
                </div>

                {/* Multi-Sports Checkbox Select Array */}
                <div className="bg-[#1A1A2E] p-4 rounded-xl border border-white/5">
                  <p className="text-xs text-[#A0A0B5] font-bold uppercase mb-2">Select Active Sports (Choose One or Multiple)</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {AVAILABLE_SPORTS.map(sport => {
                      const isChecked = selectedSports.includes(sport);
                      return (
                        <button key={sport} type="button" onClick={() => handleSportToggle(sport)} className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all flex items-center justify-between ${isChecked ? 'bg-[#6C3CE1] text-white border-transparent' : 'bg-[#161624] border-white/10 text-[#A0A0B5]'}`}>
                          {sport} {isChecked && <Check size={12}/>}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Duration Picker Matrices */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-[#A0A0B5]">Membership Plan Tenure</label>
                    <select value={selectedDuration} onChange={e => setSelectedDuration(e.target.value)} className="w-full mt-1 px-3 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white">
                      <option value="1_month">1 Month Pack</option>
                      <option value="3_month">3 Months Pack</option>
                      <option value="6_month">6 Months Pack</option>
                      <option value="12_month">12 Months (Annual)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-[#A0A0B5]">Membership Starts</label>
                    <input type="date" value={joinDate} onChange={e => setJoinDate(e.target.value)} className="w-full mt-1 px-3 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white" />
                  </div>
                </div>

                {/* Dynamic Price Display */}
                <div className="p-3 bg-black/30 border border-white/5 rounded-xl flex justify-between items-center">
                  <div>
                    <p className="text-xs text-[#A0A0B5]">Calculated Expiry Date</p>
                    <p className="text-sm font-mono font-bold text-green-400">{calculateExpiryDate(joinDate, selectedDuration)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#A0A0B5]">Total Net Payable</p>
                    <p className="text-lg font-bold text-purple">{calculateTotalPrice()} INR</p>
                  </div>
                </div>

                {/* Explicit Credentials Inputs */}
                <div className="grid grid-cols-2 gap-3 p-3 bg-[#1A1A2E] rounded-xl border border-white/5">
                  <input required value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} placeholder="Manual Unique Username" className="px-3 py-2 bg-[#161624] border border-white/10 rounded-lg text-white text-xs" />
                  <input required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Manual Password" className="px-3 py-2 bg-[#161624] border border-white/10 rounded-lg text-white text-xs" />
                </div>

                <RippleButton type="submit" className="w-full py-3 text-sm">Save & Authorize Registration</RippleButton>
              </form>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Profile Modification Engine (Admin Edit Modal) */}
      <AnimatePresence>
        {editingMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={() => setEditingMember(null)}>
            <div className="bg-[#161624] rounded-2xl p-6 w-full max-w-md border border-white/10" onClick={e => e.stopPropagation()}>
              <h3 className="text-lg font-bold text-white mb-4">Edit Profile: {editingMember.name}</h3>
              <form onSubmit={handleEditSubmit} className="space-y-3 text-sm">
                <input required value={editingMember.name} onChange={e => setEditingMember({ ...editingMember, name: e.target.value })} placeholder="Full Name" className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white" />
                <input required value={editingMember.phone} onChange={e => setEditingMember({ ...editingMember, phone: e.target.value })} placeholder="Phone" className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white" />
                <input required value={editingMember.username} onChange={e => setEditingMember({ ...editingMember, username: e.target.value })} placeholder="Username" className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-xs font-mono" />
                <input required value={editingMember.password} onChange={e => setEditingMember({ ...editingMember, password: e.target.value })} placeholder="Password" className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-xs font-mono" />
                <input required value={editingMember.sport} onChange={e => setEditingMember({ ...editingMember, sport: e.target.value })} placeholder="Sports (Comma Separated)" className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-xs" />
                <input required value={editingMember.plan} onChange={e => setEditingMember({ ...editingMember, plan: e.target.value })} placeholder="Plan Layout Info" className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-xs" />
                
                <div>
                  <label className="text-xs text-[#A0A0B5]">Fee Status</label>
                  <select value={editingMember.feeStatus} onChange={e => setEditingMember({ ...editingMember, feeStatus: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-xs">
                    <option value="paid">Paid</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
                <RippleButton type="submit" className="w-full py-2.5 text-xs">Save Updated Parameters</RippleButton>
              </form>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Informative Detail Overlay View */}
      <AnimatePresence>
        {selectedMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={() => setSelectedMember(null)}>
            <div className="bg-[#161624] rounded-2xl p-6 w-full max-w-md border border-white/10" onClick={e => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white">{selectedMember.name}</h3>
                <button onClick={() => setSelectedMember(null)} className="text-[#A0A0B5] hover:text-white"><X size={18}/></button>
              </div>
              <div className="space-y-2 text-xs font-sans text-silver">
                <p>Mobile: <span className="text-white">{selectedMember.phone}</span></p>
                <p>Username: <span className="text-white font-mono">@{selectedMember.username}</span></p>
                <p>Password Verification: <span className="text-white font-mono">{selectedMember.password}</span></p>
                <p>Sports Allocation: <span className="text-purple font-bold">{selectedMember.sport}</span></p>
                <p>Active Layout Contract: <span className="text-white">{selectedMember.plan}</span></p>
                <p>Admission Window: <span className="text-white">{formatDate(selectedMember.joinDate)}</span></p>
                <p>Expiration Matrix: <span className="text-red-400 font-bold font-mono">{formatDate(selectedMember.planExpiry)}</span></p>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}