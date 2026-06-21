import { useState } from 'react';
import { Plus, Trash2, CreditCard as Edit3, X } from 'lucide-react';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../../store';
import { formatCurrency } from '../../utils';
import type { Product } from '../../types';
import RippleButton from '../layout/RippleButton';

export default function StoreManagement() {
  const [products, setProducts] = useState(getProducts());
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '', category: '', price: 0, description: '',
    image: 'https://images.pexels.com/photos/371087/pexels-photo-371087.jpeg?auto=compress&cs=tinysrgb&w=400',
  });

  const resetForm = () => setForm({ name: '', category: '', price: 0, description: '', image: 'https://images.pexels.com/photos/371087/pexels-photo-371087.jpeg?auto=compress&cs=tinysrgb&w=400' });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct(form);
    setProducts(getProducts());
    resetForm();
    setShowAdd(false);
  };

  const handleEdit = (product: Product) => {
    setEditId(product.id);
    setForm({ name: product.name, category: product.category, price: product.price, description: product.description, image: product.image });
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (editId) {
      updateProduct(editId, form);
      setProducts(getProducts());
      setEditId(null);
      resetForm();
    }
  };

  const handleDelete = (id: string) => {
    deleteProduct(id);
    setProducts(getProducts());
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white">Products</h3>
        <RippleButton className="px-4 py-2 text-sm flex items-center gap-2" onClick={() => { setShowAdd(true); resetForm(); }}>
          <Plus size={16} /> Add Product
        </RippleButton>
      </div>

      <div className="space-y-3">
        {products.map(p => (
          <div key={p.id} className="bg-[#161624] rounded-xl p-4 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <img src={p.image} alt={p.name} className="w-16 h-16 rounded-lg object-cover" />
              <div>
                <p className="text-white font-semibold">{p.name}</p>
                <p className="text-xs text-[#A0A0B5]">{p.category} | {formatCurrency(p.price)}</p>
                <p className="text-xs text-[#A0A0B5] mt-1 line-clamp-1">{p.description}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(p)} className="p-2 rounded-lg hover:bg-[#2A2A3E] text-[#A0A0B5] hover:text-white transition-colors">
                <Edit3 size={16} />
              </button>
              <button onClick={() => handleDelete(p.id)} className="p-2 rounded-lg hover:bg-red-600/10 text-[#A0A0B5] hover:text-red-400 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {(showAdd || editId) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={() => { setShowAdd(false); setEditId(null); }}>
          <div className="bg-[#161624] rounded-2xl p-6 w-full max-w-md border border-white/10" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">{editId ? 'Edit Product' : 'Add Product'}</h3>
              <button onClick={() => { setShowAdd(false); setEditId(null); }} className="text-[#A0A0B5] hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={editId ? handleUpdate : handleAdd} className="space-y-3">
              <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Product Name" className="w-full px-4 py-2.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1]" />
              <input required value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} placeholder="Category" className="w-full px-4 py-2.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1]" />
              <input required type="number" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} placeholder="Price" className="w-full px-4 py-2.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1]" />
              <textarea required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Description" rows={2} className="w-full px-4 py-2.5 bg-[#1A1A2E] border border-white/10 rounded-lg text-white text-sm placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1] resize-none" />
              <RippleButton type="submit" className="w-full py-3 text-sm">{editId ? 'Update' : 'Add'} Product</RippleButton>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
