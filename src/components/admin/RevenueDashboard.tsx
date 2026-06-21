import { useState } from 'react';
import { getRevenue, saveRevenue, getMembers } from '../../store';
import { formatCurrency } from '../../utils';

export default function RevenueDashboard() {
  const [revenue, setRevenue] = useState(getRevenue());
  const [yearFilter, setYearFilter] = useState(2026);
  const members = getMembers();

  const filtered = revenue.filter(r => r.year === yearFilter);
  const maxAmount = Math.max(...filtered.map(r => r.amount), 1);
  const totalRevenue = filtered.reduce((sum, r) => sum + r.amount, 0);
  const totalMembers = members.length;
  const activeMembers = members.filter(m => m.feeStatus === 'paid').length;

  const handleAddRevenue = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();
    const monthName = months[currentMonth];
    const existing = revenue.find(r => r.month === monthName && r.year === yearFilter);
    if (!existing) {
      const updated = [...revenue, { month: monthName, amount: Math.floor(Math.random() * 30000) + 30000, year: yearFilter }];
      saveRevenue(updated);
      setRevenue(updated);
    }
  };

  return (
    <div>
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Revenue', value: formatCurrency(totalRevenue), color: 'text-[#6C3CE1]' },
          { label: 'Total Members', value: totalMembers.toString(), color: 'text-green-400' },
          { label: 'Active (Paid)', value: activeMembers.toString(), color: 'text-blue-400' },
          { label: 'Avg Monthly', value: formatCurrency(filtered.length ? Math.round(totalRevenue / filtered.length) : 0), color: 'text-yellow-400' },
        ].map(card => (
          <div key={card.label} className="bg-[#161624] rounded-xl p-4 border border-white/5">
            <p className="text-xs text-[#A0A0B5]">{card.label}</p>
            <p className={`text-2xl font-bold mt-1 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      {/* Year Filter */}
      <div className="flex items-center gap-3 mb-6">
        <select
          value={yearFilter}
          onChange={e => setYearFilter(Number(e.target.value))}
          className="px-4 py-2 bg-[#161624] border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-[#6C3CE1]"
        >
          <option value={2025}>2025</option>
          <option value={2026}>2026</option>
          <option value={2027}>2027</option>
        </select>
        <button onClick={handleAddRevenue} className="px-4 py-2 bg-[#6C3CE1] hover:bg-[#5A2EC4] text-white text-sm rounded-lg transition-colors">
          + Add Current Month
        </button>
      </div>

      {/* Bar Chart */}
      <div className="bg-[#161624] rounded-2xl p-6 border border-white/5">
        <h4 className="text-white font-semibold mb-6">Monthly Revenue - {yearFilter}</h4>
        <div className="flex items-end gap-2 h-64">
          {filtered.map(r => (
            <div key={r.month} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-xs text-[#A0A0B5]">{formatCurrency(r.amount)}</span>
              <div
                className="w-full bg-[#6C3CE1] rounded-t-lg transition-all duration-500 hover:bg-[#8B5CF6] min-w-[20px]"
                style={{ height: `${(r.amount / maxAmount) * 200}px` }}
              />
              <span className="text-xs text-[#A0A0B5]">{r.month}</span>
            </div>
          ))}
        </div>
        {filtered.length === 0 && <p className="text-center text-[#A0A0B5] py-8">No data for {yearFilter}</p>}
      </div>

      {/* Line Chart (SVG) */}
      <div className="bg-[#161624] rounded-2xl p-6 border border-white/5 mt-6">
        <h4 className="text-white font-semibold mb-6">Revenue Trend</h4>
        {filtered.length > 1 && (
          <svg viewBox="0 0 600 200" className="w-full h-48">
            <polyline
              fill="none"
              stroke="#6C3CE1"
              strokeWidth="2"
              points={filtered.map((r, i) => {
                const x = (i / (filtered.length - 1)) * 580 + 10;
                const y = 190 - (r.amount / maxAmount) * 180;
                return `${x},${y}`;
              }).join(' ')}
            />
            {filtered.map((r, i) => {
              const x = (i / (filtered.length - 1)) * 580 + 10;
              const y = 190 - (r.amount / maxAmount) * 180;
              return (
                <g key={r.month}>
                  <circle cx={x} cy={y} r="4" fill="#6C3CE1" />
                  <text x={x} y={y - 10} textAnchor="middle" fill="#A0A0B5" fontSize="10">{r.month}</text>
                </g>
              );
            })}
          </svg>
        )}
      </div>
    </div>
  );
}
