import { cn } from '@/lib/utils';
import type { LocationStatus, BurnoutRisk } from '@/data/types';

interface StatusBadgeProps {
  status: LocationStatus | BurnoutRisk | 'current' | 'overdue' | 'unknown';
  label?: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const getStatusConfig = () => {
    switch (status) {
      case 'normal':
      case 'low':
      case 'current':
        return {
          bg: 'bg-emerald-50',
          text: 'text-emerald-700',
          border: 'border-emerald-200',
          dot: 'bg-emerald-500',
          defaultLabel: status === 'low' ? 'Healthy' : status === 'current' ? 'Current' : 'Normal',
        };
      case 'busy':
      case 'medium':
        return {
          bg: 'bg-amber-50',
          text: 'text-amber-700',
          border: 'border-amber-200',
          dot: 'bg-amber-500 animate-pulse',
          defaultLabel: status === 'medium' ? 'Watch' : 'Busy',
        };
      case 'over':
      case 'high':
      case 'overdue':
        return {
          bg: 'bg-red-50',
          text: 'text-red-700',
          border: 'border-red-200',
          dot: 'bg-red-500 animate-pulse',
          defaultLabel: status === 'high' ? 'At Risk' : status === 'overdue' ? 'Overdue' : 'Over Capacity',
        };
      default:
        return {
          bg: 'bg-zinc-50',
          text: 'text-zinc-700',
          border: 'border-zinc-200',
          dot: 'bg-zinc-400',
          defaultLabel: 'Unknown',
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border',
        config.bg,
        config.text,
        config.border
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full', config.dot)} />
      {label || config.defaultLabel}
    </div>
  );
}
