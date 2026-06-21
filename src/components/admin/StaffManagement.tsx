import { useState } from 'react';
import { Plus, Trash2, X, ShieldAlert, Edit2, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';
import { getStaff } from '../../store';
import RippleButton from '../layout/RippleButton';

export default function StaffManagement() {
  const [staff, setStaff] = useState<any[]>(getStaff());
  const [showAdd, setShowAdd] = useState(false);
  const [editingStaff, setEditingStaff] = useState<any | null>(null);
  const [photoMethod, setPhotoMethod] = useState<'link' | 'upload'>('link');
  const [uploadedPhoto, setUploadedPhoto] = useState('');
  const [validationError, setValidationError] = useState('');

  const [form, setForm] = useState({
    name: '', email: '', phone: '', specialization: '', experience: '',
    username: '', password: '',
    photo: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400',
  });

  const handleRawFileStream = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    const isTaken = staff.some(s => s.username.toLowerCase() === form.username.trim().toLowerCase());
    if (isTaken) {
      setValidationError('Username pehle se system me active hai.');
      return;
    }

    const finalPhoto = photoMethod === 'upload' && uploadedPhoto ? uploadedPhoto : form.photo;
    const staffPayload = {
      id: 'STF_' + Date.now().toString(),
      ...form,
      username: form.username.trim(),
      photo: finalPhoto
    };

    const updatedStaff = [...staff, staffPayload];
    setStaff(updatedStaff);

    // Persist modifications back to global database state engine
    const rawDB = localStorage.getItem('gym-store');
    if (rawDB) {
      const parsed = JSON.parse(rawDB);
      if (parsed.state) {
        parsed.state.staff = updatedStaff;
        localStorage.setItem('gym-store', JSON.stringify(parsed));
      }
    }

    setShowAdd(false);
    setForm({ name: '', email: '', phone: '', specialization: '', experience: '', username: '', password: '', photo: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400' });
    setUploadedPhoto('');
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = staff.map(s => s.id === editingStaff.id ? editingStaff : s);
    setStaff(updated);

    const rawDB = localStorage.getItem('gym-store');
    if (rawDB) {
      const parsed = JSON.parse(rawDB);
      if (parsed.state) {
        parsed.state.staff = updated;
        localStorage.setItem('gym-store', JSON.stringify(parsed));
      }
    }
    setEditingStaff(null);
  };

  const handleDelete = (id: string) => {
    const updated = staff.filter(s => s.id !== id);
    setStaff(updated);
    const rawDB = localStorage.getItem('gym-store');
    if (rawDB) {
      const parsed = JSON.parse(rawDB);
      if (parsed.state) { parsed.state.staff = updated; localStorage.setItem('gym-store', JSON.stringify(parsed)); }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white">Academy Staff / Trainers</h3>
        <RippleButton className="px-4 py-2 text-sm flex items-center gap-2" onClick={() => { setShowAdd(true); setValidationError(''); }}>
          <Plus size={16} /> Add Staff Account
        </RippleButton>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {staff.map(s => (
          <div key={s.id} className="bg-[#161624] rounded-xl p-4 border border-white/5 relative group">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <img src={s.photo} alt="" className="w-12 h-12 rounded-full object-cover border border-white/10" />
                <div>
                  <p className="text-white font-semibold text-sm">{s.name}</p>
                  <p className="text-xs text-purple font-medium">{s.specialization}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setEditingStaff({ ...s })} className="text-[#A0A0B5] hover:text-white transition-colors"><Edit2 size={14}/></button>
                <button onClick={() => handleDelete(s.id)} className="text-[#A0A0B5] hover:text-red-400 transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
            <div className="mt-3 space-y-1 text-xs text-[#A0A0B5] font-mono bg-black/20 p-2 rounded-lg border border-white/5">
              <p>Username: <span className="text-white">@{s.username}</span></p>
              <p>Password: <span className="text-white">{s.password}</span></p>
              <p className="font-sans text-[10px] pt-1">Exp Matrix: {s.experience}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Add Staff Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={() => setShowAdd(false)}>
          <div className="bg-[#161624] rounded-2xl p-6 w-full max-w-md border border-white/10 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">Add Staff Configuration</h3>
              <button onClick={() => setShowAdd(false)} className="text-[#A0A0B5] hover:text-white"><X size={20} /></button>
            </div>
            {validationError && <p className="p-2 mb-3 bg-red-900/20 text-red-400 text-xs rounded border border-red-500/10 flex items-center gap-1"><ShieldAlert size={12}/> {validationError}</p>}
            
            <form onSubmit={handleAddSubmit} className="space-y-3">
              <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full Name" className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm focus:outline-none" />
              <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email ID" className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm focus:outline-none" />
              <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Phone Match" className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm focus:outline-none" />
              <input required value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })} placeholder="Specialization (e.g. Yoga Expert)" className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm focus:outline-none" />
              <input required value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} placeholder="Experience Metrics" className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm focus:outline-none" />
              
              <div className="grid grid-cols-2 gap-2 p-2 bg-black/20 rounded-xl border border-white/5">
                <input required value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} placeholder="Custom Username" className="px-3 py-2 bg-[#161624] border border-white/10 rounded-lg text-white text-xs" />
                <input required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Custom Password" className="px-3 py-2 bg-[#161624] border border-white/10 rounded-lg text-white text-xs" />
              </div>

              <div className="p-3 bg-navy rounded-xl border border-white/5 space-y-2">
                <div className="flex gap-3 text-xs font-bold mb-1">
                  <button type="button" onClick={() => setPhotoMethod('link')} className={photoMethod === 'link' ? 'text-purple' : 'text-silver'}><LinkIcon size={12}/> Link</button>
                  <button type="button" onClick={() => setPhotoMethod('upload')} className={photoMethod === 'upload' ? 'text-purple' : 'text-silver'}><ImageIcon size={12}/> High-Res File</button>
                </div>
                {photoMethod === 'link' ? (
                  <input type="url" value={form.photo} onChange={e => setForm({ ...form, photo: e.target.value })} className="w-full px-3 py-1.5 bg-[#161624] border border-white/10 rounded-lg text-white text-xs" />
                ) : (
                  <input type="file" accept="image/*" onChange={handleRawFileStream} className="text-xs text-silver" />
                )}
              </div>

              <RippleButton type="submit" className="w-full py-2.5 text-xs">Authorize Trainer Insertion</RippleButton>
            </form>
          </div>
        </div>
      )}

      {/* Edit Staff Modal */}
      {editingStaff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={() => setEditingStaff(null)}>
          <div className="bg-[#161624] rounded-2xl p-6 w-full max-w-md border border-white/10" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-white mb-3">Modify Staff Member Profile</h3>
            <form onSubmit={handleEditSubmit} className="space-y-3 text-sm">
              <input required value={editingStaff.name} onChange={e => setEditingStaff({ ...editingStaff, name: e.target.value })} placeholder="Name" className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white" />
              <input required value={editingStaff.specialization} onChange={e => setEditingStaff({ ...editingStaff, specialization: e.target.value })} placeholder="Specialization" className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white" />
              <input required value={editingStaff.username} onChange={e => setEditingStaff({ ...editingStaff, username: e.target.value })} className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white font-mono text-xs" />
              <input required value={editingStaff.password} onChange={e => setEditingStaff({ ...editingStaff, password: e.target.value })} className="w-full px-4 py-2 bg-[#1A1A2E] border border-white/10 rounded-lg text-white font-mono text-xs" />
              <RippleButton type="submit" className="w-full py-2.5 text-xs">Save Updates</RippleButton>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}