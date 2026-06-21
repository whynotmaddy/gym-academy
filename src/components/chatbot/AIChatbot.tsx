import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles } from 'lucide-react';
import { getSession, getMembers } from '../../store';
import { calculateBMI, calculateTDEE, getAttendanceThisMonth, getConsecutiveStreak, generateMealPlan, formatDate } from '../../utils';
import type { ChatMessage, Member } from '../../types';

export default function AIChatbot() {
  const session = getSession();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Hi! I\'m your AI fitness assistant. I can help with BMI calculations, calorie planning, and answer questions about your membership and attendance. Try asking me something!', timestamp: new Date().toISOString() },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  if (!session || session.type !== 'member') return null;

  const getMember = (): Member | null => {
    return getMembers().find(m => m.id === session.id) || null;
  };

  const processMessage = (msg: string): string => {
    const lower = msg.toLowerCase().trim();
    const member = getMember();
    if (!member) return 'I couldn\'t find your profile. Please try logging in again.';

    // BMI calculation
    const bmiMatch = lower.match(/bmi|body\s*mass/i);
    if (bmiMatch) {
      const heightMatch = lower.match(/(\d{2,3})\s*(cm|centimeter)/i);
      const weightMatch = lower.match(/(\d{2,3})\s*(kg|kilo)/i);
      const hNum = lower.match(/height\s*(?:is\s*)?(\d{2,3})/i);
      const wNum = lower.match(/weight\s*(?:is\s*)?(\d{2,3})/i);

      let height = heightMatch ? Number(heightMatch[1]) : hNum ? Number(hNum[1]) : 0;
      let weight = weightMatch ? Number(weightMatch[1]) : wNum ? Number(wNum[1]) : 0;

      if (height > 0 && weight > 0) {
        const result = calculateBMI(weight, height);
        return `Your BMI is **${result.bmi}**, which falls in the **${result.category}** category.\n\n- Underweight: < 18.5\n- Normal: 18.5 - 24.9\n- Overweight: 25 - 29.9\n- Obese: 30+`;
      }
      return 'To calculate your BMI, please provide your height (in cm) and weight (in kg). For example: "My BMI with height 175cm and weight 70kg"';
    }

    // TDEE / Calorie calculation
    const tdeeMatch = lower.match(/tdee|calorie|calories|maintenance|macro/i);
    if (tdeeMatch) {
      const heightMatch = lower.match(/(\d{2,3})\s*(cm|centimeter)/i);
      const weightMatch = lower.match(/(\d{2,3})\s*(kg|kilo)/i);
      const ageMatch = lower.match(/age\s*(?:is\s*)?(\d{1,2})/i) || lower.match(/(\d{1,2})\s*(years?|yr)/i);
      const hNum = lower.match(/height\s*(?:is\s*)?(\d{2,3})/i);
      const wNum = lower.match(/weight\s*(?:is\s*)?(\d{2,3})/i);

      let height = heightMatch ? Number(heightMatch[1]) : hNum ? Number(hNum[1]) : 0;
      let weight = weightMatch ? Number(weightMatch[1]) : wNum ? Number(wNum[1]) : 0;
      let age = ageMatch ? Number(ageMatch[1]) : 0;
      const gender = lower.includes('female') || lower.includes('woman') ? 'female' : 'male';

      const activityMap: Record<string, 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'> = {
        sedentary: 'sedentary', light: 'light', moderate: 'moderate', active: 'active', 'very active': 'very_active', 'very_active': 'very_active',
      };
      let activity: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active' = 'moderate';
      for (const [key, val] of Object.entries(activityMap)) {
        if (lower.includes(key)) activity = val;
      }

      if (height > 0 && weight > 0 && age > 0) {
        const tdee = calculateTDEE(weight, height, age, gender, activity);
        const goalMatch = lower.match(/weight\s*loss|lose|cutting/i) ? 'loss' :
                          lower.match(/hypertrophy|muscle|bulk|gain/i) ? 'gain' : 'maintain';
        const targetCal = goalMatch === 'loss' ? tdee - 500 : goalMatch === 'gain' ? tdee + 300 : tdee;
        const remaining = targetCal;
        const meals = generateMealPlan(remaining);

        return `Your TDEE (Total Daily Energy Expenditure) is **${tdee} calories/day**.\n\n` +
          `Activity Level: ${activity}\nGender: ${gender}\n\n` +
          `Goal: ${goalMatch === 'loss' ? 'Weight Loss' : goalMatch === 'gain' ? 'Muscle Gain (Hypertrophy)' : 'Maintenance'}\n` +
          `Target Daily Calories: **${targetCal} cal**\n\n` +
          `Suggested Meal Plan:\n${meals.map(m => `- ${m}`).join('\n')}`;
      }
      return 'To calculate your TDEE, please provide: height (cm), weight (kg), age, gender (male/female), and activity level (sedentary/light/moderate/active/very active). Example: "TDEE for male, 175cm, 70kg, age 25, moderate activity, weight loss goal"';
    }

    // Attendance queries
    const attendMatch = lower.match(/how many days|attendance|days.*come|days.*this month|check.*in|visited|present/i);
    if (attendMatch) {
      const thisMonth = getAttendanceThisMonth(member.attendance);
      const total = member.attendance.filter(a => a.status === 'present').length;
      const monthName = new Date().toLocaleString('default', { month: 'long' });
      return `You have checked in **${thisMonth} times** this month (${monthName}), and **${total} times** in total since you joined.`;
    }

    // Plan expiry
    const planMatch = lower.match(/plan.*expir|when.*expir|membership.*end|plan.*end/i);
    if (planMatch) {
      return `Your **${member.plan}** plan for **${member.sport}** expires on **${formatDate(member.planExpiry)}**.`;
    }

    // Fee status
    const feeMatch = lower.match(/fee|payment|due|bill|pay/i);
    if (feeMatch) {
      return `Your fee status is **${member.feeStatus}**. Last payment was on ${formatDate(member.lastPaymentDate)}.` +
        (member.feeStatus !== 'paid' ? '\n\nPlease visit the academy to clear your dues.' : '');
    }

    // Streak
    const streakMatch = lower.match(/streak|consecutive/i);
    if (streakMatch) {
      const streak = getConsecutiveStreak(member.attendance);
      return `Your current consecutive attendance streak is **${streak} days**. Keep it up!`;
    }

    // General help
    const helpMatch = lower.match(/help|what can you|what do you|features/i);
    if (helpMatch) {
      return `I can help you with:\n\n` +
        `1. **BMI Calculator** - Tell me your height and weight\n` +
        `2. **TDEE / Calorie Planner** - I'll calculate your maintenance calories and suggest meals\n` +
        `3. **Attendance Info** - Ask "How many days did I come this month?"\n` +
        `4. **Plan Details** - Ask "When does my plan expire?"\n` +
        `5. **Fee Status** - Ask about your payment status\n` +
        `6. **Streak** - Ask about your consecutive attendance streak`;
    }

    // Default
    return 'I can help with BMI calculations, TDEE/calorie planning, attendance queries, plan details, and fee status. Try asking something specific, or type "help" to see what I can do!';
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = { role: 'user', content: input.trim(), timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const response = processMessage(userMsg.content);
      const assistantMsg: ChatMessage = { role: 'assistant', content: response, timestamp: new Date().toISOString() };
      setMessages(prev => [...prev, assistantMsg]);
      setTyping(false);
    }, 800 + Math.random() * 600);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-[#6C3CE1] to-[#5A2EC4] text-white shadow-lg shadow-[#6C3CE1]/30 flex items-center justify-center"
      >
        <Sparkles size={24} />
      </motion.button>

      {/* Chat Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[500px] max-h-[70vh] bg-[#161624] rounded-2xl border border-white/10 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#6C3CE1]">
              <div className="flex items-center gap-2">
                <Bot size={20} className="text-white" />
                <span className="text-white font-semibold text-sm">AI Fitness Assistant</span>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#6C3CE1] text-white rounded-br-md'
                      : 'bg-[#1A1A2E] text-[#A0A0B5] rounded-bl-md'
                  }`}>
                    {msg.content.split('\n').map((line, j) => (
                      <span key={j}>
                        {line.replace(/\*\*(.*?)\*\*/g, '$1')}
                        {j < msg.content.split('\n').length - 1 && <br />}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-[#1A1A2E] rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1">
                      <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity }} className="w-2 h-2 rounded-full bg-[#6C3CE1]" />
                      <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} className="w-2 h-2 rounded-full bg-[#6C3CE1]" />
                      <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} className="w-2 h-2 rounded-full bg-[#6C3CE1]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-white/5">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-2.5 bg-[#1A1A2E] border border-white/10 rounded-xl text-white text-sm placeholder-[#A0A0B5] focus:outline-none focus:border-[#6C3CE1]"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="w-10 h-10 rounded-xl bg-[#6C3CE1] hover:bg-[#5A2EC4] text-white flex items-center justify-center transition-colors disabled:opacity-50"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
