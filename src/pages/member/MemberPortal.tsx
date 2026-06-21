import { useState, useEffect } from 'react';
import { Calendar, TrendingUp, CreditCard, Award, Flame } from 'lucide-react';
import { getSession, getMembers } from '../../store';
import { formatDate, getConsecutiveStreak, getAttendanceThisMonth } from '../../utils';
import PortalHeader from '../../components/layout/PortalHeader';
import type { Member } from '../../types';

export default function MemberPortal() {
  const session = getSession();
  const [member, setMember] = useState<Member | null>(null);

  useEffect(() => {
    if (session?.type === 'member') {
      const m = getMembers().find(m => m.id === session.id);
      if (m) setMember(m);
    }
  }, [session]);

  if (!session || session.type !== 'member' || !member) {
    return (
      <div className="min-h-screen bg-[#1A1A2E] flex items-center justify-center">
        <p className="text-[#A0A0B5]">Unauthorized access</p>
      </div>
    );
  }

  const totalPresent = member.attendance.filter(a => a.status === 'present').length;
  const thisMonth = getAttendanceThisMonth(member.attendance);
  const streak = getConsecutiveStreak(member.attendance);

  // Calendar data for current month
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  const attendanceDates = new Set(
    member.attendance
      .filter(a => a.status === 'present')
      .filter(a => {
        const d = new Date(a.date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      })
      .map(a => new Date(a.date).getDate())
  );

  return (
    <div className="min-h-screen bg-[#1A1A2E]">
      <PortalHeader title="Member Portal" />
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Welcome */}
        <div className="bg-[#161624] rounded-2xl p-6 border border-white/5 mb-6">
          <h2 className="text-2xl font-bold text-white">Welcome, {member.name}</h2>
          <p className="text-[#A0A0B5] mt-1">{member.sport} | {member.plan} Plan</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { icon: Calendar, label: 'This Month', value: `${thisMonth} days`, color: 'text-[#6C3CE1]' },
            { icon: TrendingUp, label: 'Total Days', value: `${totalPresent} days`, color: 'text-green-400' },
            { icon: Flame, label: 'Current Streak', value: `${streak} days`, color: 'text-orange-400' },
            { icon: CreditCard, label: 'Fee Status', value: member.feeStatus, color: member.feeStatus === 'paid' ? 'text-green-400' : member.feeStatus === 'pending' ? 'text-yellow-400' : 'text-red-400' },
          ].map(stat => (
            <div key={stat.label} className="bg-[#161624] rounded-xl p-4 border border-white/5">
              <stat.icon size={20} className={`${stat.color} mb-2`} />
              <p className="text-xs text-[#A0A0B5]">{stat.label}</p>
              <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Plan Details */}
        <div className="bg-[#161624] rounded-2xl p-6 border border-white/5 mb-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Award size={20} className="text-[#6C3CE1]" /> Membership Details
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-[#1A1A2E] rounded-lg p-3">
              <p className="text-xs text-[#A0A0B5]">Plan</p>
              <p className="text-white font-semibold">{member.plan}</p>
            </div>
            <div className="bg-[#1A1A2E] rounded-lg p-3">
              <p className="text-xs text-[#A0A0B5]">Sport</p>
              <p className="text-white font-semibold">{member.sport}</p>
            </div>
            <div className="bg-[#1A1A2E] rounded-lg p-3">
              <p className="text-xs text-[#A0A0B5]">Join Date</p>
              <p className="text-white font-semibold">{formatDate(member.joinDate)}</p>
            </div>
            <div className="bg-[#1A1A2E] rounded-lg p-3">
              <p className="text-xs text-[#A0A0B5]">Plan Expiry</p>
              <p className="text-white font-semibold">{formatDate(member.planExpiry)}</p>
            </div>
            <div className="bg-[#1A1A2E] rounded-lg p-3">
              <p className="text-xs text-[#A0A0B5]">Goals</p>
              <p className="text-white font-semibold">{member.goals}</p>
            </div>
            <div className="bg-[#1A1A2E] rounded-lg p-3">
              <p className="text-xs text-[#A0A0B5]">Last Payment</p>
              <p className="text-white font-semibold">{formatDate(member.lastPaymentDate)}</p>
            </div>
          </div>
        </div>

        {/* Attendance Calendar */}
        <div className="bg-[#161624] rounded-2xl p-6 border border-white/5 mb-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Calendar size={20} className="text-[#6C3CE1]" /> Attendance Calendar - {now.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </h3>
          <div className="grid grid-cols-7 gap-1">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} className="text-center text-xs text-[#A0A0B5] py-2 font-medium">{d}</div>
            ))}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const isPresent = attendanceDates.has(day);
              const isToday = day === now.getDate();
              const isFuture = day > now.getDate();
              return (
                <div
                  key={day}
                  className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-colors ${
                    isToday ? 'ring-2 ring-[#6C3CE1]' : ''
                  } ${
                    isPresent ? 'bg-green-600/20 text-green-400' :
                    isFuture ? 'text-[#2A2A3E]' :
                    'bg-red-600/10 text-red-400/60'
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>
          <div className="flex gap-4 mt-4 text-xs text-[#A0A0B5]">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-600/20" /> Present</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-600/10" /> Absent</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-[#2A2A3E]" /> Future</span>
          </div>
        </div>

        {/* Billing History */}
        <div className="bg-[#161624] rounded-2xl p-6 border border-white/5">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <CreditCard size={20} className="text-[#6C3CE1]" /> Billing History
          </h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between py-3 border-b border-white/5">
              <div>
                <p className="text-white text-sm font-medium">{member.plan} Plan - {member.sport}</p>
                <p className="text-xs text-[#A0A0B5]">Last Payment: {formatDate(member.lastPaymentDate)}</p>
              </div>
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                member.feeStatus === 'paid' ? 'bg-green-600/10 text-green-400' :
                member.feeStatus === 'pending' ? 'bg-yellow-600/10 text-yellow-400' :
                'bg-red-600/10 text-red-400'
              }`}>
                {member.feeStatus}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
