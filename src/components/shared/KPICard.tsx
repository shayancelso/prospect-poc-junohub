import { motion } from 'framer-motion';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string | number;
  trend?: {
    value: number;
    label: string;
  };
  icon?: React.ReactNode;
  delay?: number;
}

export function KPICard({ title, value, trend, icon, delay = 0 }: KPICardProps) {
  const getTrendIcon = () => {
    if (!trend) return null;
    if (trend.value > 0) return <ArrowUp className="w-3 h-3" />;
    if (trend.value < 0) return <ArrowDown className="w-3 h-3" />;
    return <Minus className="w-3 h-3" />;
  };

  const getTrendColor = () => {
    if (!trend) return '';
    if (trend.value > 0) return 'text-emerald-600';
    if (trend.value < 0) return 'text-red-600';
    return 'text-zinc-500';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay }}
      className="bg-white rounded-2xl border border-zinc-200 p-6 space-y-2 hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
          {title}
        </p>
        {icon && <div className="text-zinc-400">{icon}</div>}
      </div>
      <p className="text-3xl font-bold text-zinc-900 tabular-nums">{value}</p>
      {trend && (
        <div className="flex items-center gap-1.5 text-xs">
          <span className={cn('flex items-center gap-0.5 font-medium', getTrendColor())}>
            {getTrendIcon()}
            {Math.abs(trend.value)}%
          </span>
          <span className="text-zinc-400">{trend.label}</span>
        </div>
      )}
    </motion.div>
  );
}
