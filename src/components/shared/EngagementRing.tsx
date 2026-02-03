import { motion } from 'framer-motion';

interface EngagementRingProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function EngagementRing({ score, size = 'md', showLabel = true }: EngagementRingProps) {
  const getColor = () => {
    if (score >= 70) return { ring: '#205036', bg: '#E8F0EB', text: 'text-juno-green' };
    if (score >= 40) return { ring: '#F59E0B', bg: '#FFFBEB', text: 'text-amber-600' };
    return { ring: '#EF4444', bg: '#FEF2F2', text: 'text-red-600' };
  };

  const color = getColor();
  const sizeConfig = {
    sm: { container: 'w-12 h-12', text: 'text-sm', strokeWidth: 4 },
    md: { container: 'w-20 h-20', text: 'text-xl', strokeWidth: 5 },
    lg: { container: 'w-28 h-28', text: 'text-2xl', strokeWidth: 6 },
  };
  const config = sizeConfig[size];
  const circumference = 2 * Math.PI * 42;

  return (
    <div className={`relative ${config.container}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="#F4F4F5"
          strokeWidth={config.strokeWidth}
        />
        <motion.circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke={color.ring}
          strokeWidth={config.strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - (score / 100) * circumference }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      {showLabel && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`${config.text} font-bold tabular-nums ${color.text}`}>
            {score}
          </span>
        </div>
      )}
    </div>
  );
}
