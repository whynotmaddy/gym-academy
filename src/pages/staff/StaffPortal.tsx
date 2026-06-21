import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, CheckCircle, AlertTriangle, Clock, Navigation } from 'lucide-react';
import { getSession, getStaff, updateStaff } from '../../store';
import { haversineDistance, GYM_LOCATION, formatDate } from '../../utils';
import PortalHeader from '../../components/layout/PortalHeader';
import RippleButton from '../../components/layout/RippleButton';
import type { Staff } from '../../types';

export default function StaffPortal() {
  const session = getSession();
  const [staff, setStaff] = useState<Staff | null>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [distance, setDistance] = useState<number | null>(null);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState('');
  const [todayRecord, setTodayRecord] = useState(false);

  useEffect(() => {
    if (session?.type === 'staff') {
      const s = getStaff().find(s => s.id === session.id);
      if (s) {
        setStaff(s);
        const today = new Date().toISOString().split('T')[0];
        const hasToday = s.attendance.some(a => a.date === today);
        setTodayRecord(hasToday);
      }
    }
  }, [session]);

  if (!session || session.type !== 'staff' || !staff) {
    return (
      <div className="min-h-screen bg-[#1A1A2E] flex items-center justify-center">
        <p className="text-[#A0A0B5]">Unauthorized access</p>
      </div>
    );
  }

  const getLocation = () => {
    setLocating(true);
    setLocError('');
    if (!navigator.geolocation) {
      setLocError('Geolocation is not supported by your browser');
      setLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setLocation(loc);
        const dist = haversineDistance(loc.lat, loc.lng, GYM_LOCATION.lat, GYM_LOCATION.lng);
        setDistance(dist);
        setLocating(false);
      },
      (_err) => {
        setLocError('Location access denied. Please enable GPS and allow location access.');
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const markAttendance = () => {
    if (distance === null || distance > 30) return;
    const now = new Date();
    const record = {
      date: now.toISOString().split('T')[0],
      time: `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`,
      verified: true,
      coordinates: location || undefined,
    };
    const updatedAttendance = [...staff.attendance, record];
    updateStaff(staff.id, { attendance: updatedAttendance });
    setTodayRecord(true);
  };

  const withinRange = distance !== null && distance <= 30;

  return (
    <div className="min-h-screen bg-[#1A1A2E]">
      <PortalHeader title="Staff Portal" />
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Staff Info */}
        <div className="bg-[#161624] rounded-2xl p-6 border border-white/5 mb-6">
          <div className="flex items-center gap-4">
            <img src={staff.photo} alt={staff.name} className="w-16 h-16 rounded-full object-cover" />
            <div>
              <h2 className="text-xl font-bold text-white">{staff.name}</h2>
              <p className="text-sm text-[#A0A0B5]">{staff.specialization}</p>
            </div>
          </div>
        </div>

        {/* Attendance Section */}
        <div className="bg-[#161624] rounded-2xl p-6 border border-white/5 mb-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Clock size={20} className="text-[#6C3CE1]" /> Mark Attendance
          </h3>

          {todayRecord ? (
            <div className="text-center py-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <CheckCircle size={64} className="text-green-400 mx-auto mb-4" />
              </motion.div>
              <p className="text-green-400 font-semibold text-lg">Attendance Marked Today</p>
              <p className="text-sm text-[#A0A0B5] mt-1">
                {staff.attendance.filter(a => a.date === new Date().toISOString().split('T')[0])[0]?.time}
              </p>
            </div>
          ) : (
            <>
              {/* Get Location Button */}
              {!location && (
                <div className="text-center py-4">
                  <p className="text-[#A0A0B5] text-sm mb-4">
                    Enable GPS and verify your location to mark attendance.
                  </p>
                  <RippleButton
                    className="px-8 py-3 text-sm flex items-center gap-2 mx-auto"
                    onClick={getLocation}
                    disabled={locating}
                  >
                    <Navigation size={16} /> {locating ? 'Getting Location...' : 'Verify My Location'}
                  </RippleButton>
                  {locError && (
                    <div className="mt-4 p-3 bg-red-600/10 border border-red-600/20 rounded-lg text-red-400 text-sm flex items-center gap-2">
                      <AlertTriangle size={16} /> {locError}
                    </div>
                  )}
                </div>
              )}

              {/* Location Result */}
              {location && (
                <div>
                  <div className="bg-[#1A1A2E] rounded-xl p-4 mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin size={16} className={withinRange ? 'text-green-400' : 'text-red-400'} />
                      <span className="text-sm text-[#A0A0B5]">Your Location</span>
                    </div>
                    <p className="text-xs text-[#A0A0B5] font-mono">
                      {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                    </p>
                    <p className="text-xs text-[#A0A0B5] mt-1">
                      Distance from gym: <span className={withinRange ? 'text-green-400' : 'text-red-400'}>{distance?.toFixed(1)}m</span>
                      {withinRange ? ' (Within range)' : ' (Outside 30m range)'}
                    </p>
                  </div>

                  {withinRange ? (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-center"
                    >
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        whileHover={{ scale: 1.02 }}
                        onClick={markAttendance}
                        className="w-40 h-40 rounded-full bg-gradient-to-br from-[#6C3CE1] to-[#5A2EC4] text-white font-bold text-lg tracking-wide shadow-lg shadow-[#6C3CE1]/30 hover:shadow-[#6C3CE1]/50 transition-shadow"
                      >
                        <CheckCircle size={40} className="mx-auto mb-2" />
                        Mark Present
                      </motion.button>
                    </motion.div>
                  ) : (
                    <div className="text-center py-4">
                      <AlertTriangle size={48} className="text-red-400 mx-auto mb-3" />
                      <p className="text-red-400 font-semibold">You are outside the gym premises</p>
                      <p className="text-sm text-[#A0A0B5] mt-1">
                        You must be within 30 meters of the gym to mark attendance.
                      </p>
                      <RippleButton
                        variant="ghost"
                        className="mt-4 text-sm"
                        onClick={() => { setLocation(null); setDistance(null); }}
                      >
                        Try Again
                      </RippleButton>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Attendance History */}
        <div className="bg-[#161624] rounded-2xl p-6 border border-white/5">
          <h3 className="text-lg font-bold text-white mb-4">Attendance History</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {staff.attendance.slice().reverse().map((a, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-green-400" />
                  <span className="text-sm text-white">{formatDate(a.date)}</span>
                </div>
                <span className="text-xs text-[#A0A0B5]">{a.time} {a.verified ? '(Verified)' : ''}</span>
              </div>
            ))}
            {staff.attendance.length === 0 && <p className="text-[#A0A0B5] text-sm text-center py-4">No attendance records yet</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
