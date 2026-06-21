import { useState, useRef, type ReactNode, type MouseEvent } from 'react';
import { motion } from 'framer-motion';

export default function RippleButton({
  children, onClick, className = '', variant = 'primary', disabled = false, type = 'button',
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  disabled?: boolean;
  type?: 'button' | 'submit';
}) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  const ref = useRef<HTMLButtonElement>(null);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const rect = ref.current?.getBoundingClientRect();
    if (rect) {
      const id = Date.now();
      setRipples(prev => [...prev, { x: e.clientX - rect.left, y: e.clientY - rect.top, id }]);
      setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 600);
    }
    onClick?.();
  };

  const base = 'relative overflow-hidden font-semibold tracking-wide uppercase transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#1A1A2E]';
  const variants: Record<string, string> = {
    primary: 'bg-[#6C3CE1] hover:bg-[#5A2EC4] text-white focus:ring-[#6C3CE1]',
    secondary: 'bg-[#2A2A3E] hover:bg-[#3A3A4E] text-white focus:ring-[#2A2A3E]',
    ghost: 'bg-transparent hover:bg-[#2A2A3E]/50 text-[#A0A0B5] hover:text-white focus:ring-[#2A2A3E]',
    danger: 'bg-red-600 hover:bg-red-700 text-white focus:ring-red-600',
  };
  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer';

  return (
    <motion.button
      ref={ref}
      type={type}
      whileTap={disabled ? {} : { scale: 0.97 }}
      className={`${base} ${variants[variant]} ${disabledClass} ${className}`}
      onClick={handleClick}
      disabled={disabled}
    >
      {ripples.map(r => (
        <motion.span
          key={r.id}
          className="absolute rounded-full bg-white/30 pointer-events-none"
          style={{ left: r.x, top: r.y, x: '-50%', y: '-50%' }}
          initial={{ width: 0, height: 0, opacity: 0.6 }}
          animate={{ width: 200, height: 200, opacity: 0 }}
          transition={{ duration: 0.6 }}
        />
      ))}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
