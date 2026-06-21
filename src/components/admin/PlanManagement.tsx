import { useState, useEffect } from 'react';
import { Save, DollarSign } from 'lucide-react';
import { AVAILABLE_SPORTS } from './MemberManagement';
import RippleButton from '../layout/RippleButton';

export default function PlanManagement() {
  const [plans, setPlans] = useState<any>(() => {
    const local = localStorage.getItem('gym_configured_plans');
    return local ? JSON.parse(local) : {
      'Gym': { '1_month': 1500, '3_month': 4000, '6_month': 7000, '12_month': 12000 },
      'Karate': { '1_month': 2000, '3_month': 5000, '6_month': 9000, '12_month': 16000 },
      'Swimming': { '1_month': 1800, '3_month': 4500, '6_month': 8000, '12_month': 14000 },
      'Badminton': { '1_month': 1200, '3_month': 3000, '6_month': 5500, '12_month': 10000 },
      'Zumba': { '1_month': 1600, '3_month': 4200, '6_month': 7500, '12_month': 13000 },
      'Pickleball': { '1_month': 1400, '3_month': 3800, '6_month': 6800, '12_month': 11500 },
      'Squash': { '1_month': 2200, '3_month': 6000, '6_month': 10500, '12_month': 19000 },
      'Yoga': { '1_month': 1300, '3_month': 3400, '6_month': 6000, '12_month': 11000 }
    };
  });

  const [savedNotify, setSavedNotify] = useState(false);

  const handlePriceUpdate = (sport: string, durationKey: string, newPrice: number) => {
    setPlans((prev: any) => ({
      ...prev,
      [sport]: {
        ...prev[sport],
        [durationKey]: newPrice
      }
    }));
  };

  const handleSaveAllPlans = () => {
    localStorage.setItem('gym_configured_plans', JSON.stringify(plans));
    setSavedNotify(true);
    setTimeout(() => setSavedNotify(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-[#161624] p-4 rounded-xl border border-white/5">
        <div>
          <h3 className="text-lg font-bold text-white">Sports Rate Matrix Manager</h3>
          <p className="text-xs text-[#A0A0B5]">Modify dynamic fee calculations across the 8 strategic academy activities.</p>
        </div>
        <RippleButton onClick={handleSaveAllPlans} className="px-4 py-2 text-xs font-bold flex items-center gap-2 bg-[#6C3CE1]">
          <Save size={14}/> Save Dynamic Configuration
        </RippleButton>
      </div>

      {savedNotify && <p className="p-3 bg-green-900/20 text-green-400 text-xs border border-green-500/10 rounded-xl">Changes saved! Realtime rate indexes applied successfully across all membership models.</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {AVAILABLE_SPORTS.map(sport => {
          const sportRates = plans[sport] || { '1_month': 1000, '3_month': 2500, '6_month': 5000, '12_month': 10000 };
          return (
            <div key={sport} className="bg-[#161624] rounded-xl p-4 border border-white/5 space-y-3">
              <h4 className="text-sm font-bold text-purple flex items-center gap-1.5 uppercase tracking-wider">
                <DollarSign size={15}/> {sport} Packages Configuration
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-[#A0A0B5]">1 Month Fee (INR)</label>
                  <input type="number" value={sportRates['1_month']} onChange={e => handlePriceUpdate(sport, '1_month', parseInt(e.target.value) || 0)} className="w-full mt-1 bg-[#1A1A2E] border border-white/10 rounded-md px-3 py-2 text-white outline-none focus:border-[#6C3CE1]" />
                </div>
                <div>
                  <label className="text-[#A0A0B5]">3 Months Fee (INR)</label>
                  <input type="number" value={sportRates['3_month']} onChange={e => handlePriceUpdate(sport, '3_month', parseInt(e.target.value) || 0)} className="w-full mt-1 bg-[#1A1A2E] border border-white/10 rounded-md px-3 py-2 text-white outline-none focus:border-[#6C3CE1]" />
                </div>
                <div>
                  <label className="text-[#A0A0B5]">6 Months Fee (INR)</label>
                  <input type="number" value={sportRates['6_month']} onChange={e => handlePriceUpdate(sport, '6_month', parseInt(e.target.value) || 0)} className="w-full mt-1 bg-[#1A1A2E] border border-white/10 rounded-md px-3 py-2 text-white outline-none focus:border-[#6C3CE1]" />
                </div>
                <div>
                  <label className="text-[#A0A0B5]">12 Months Fee (INR)</label>
                  <input type="number" value={sportRates['12_month']} onChange={e => handlePriceUpdate(sport, '12_month', parseInt(e.target.value) || 0)} className="w-full mt-1 bg-[#1A1A2E] border border-white/10 rounded-md px-3 py-2 text-white outline-none focus:border-[#6C3CE1]" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}