'use client';

import { MetricCardProps } from '@/types/dashboard';

interface UsageBarProps {
  percentage: number;
  barColor: string;
}

function UsageBar({ percentage, barColor }: UsageBarProps) {
  // Dynamic width requires inline style - cannot be achieved with pure Tailwind
  return (
    <div
      className={`h-2 rounded-full ${barColor}`}
      style={{ width: `${percentage}%` }}
    />
  );
}

export default function MetricCard({
  title,
  value,
  unit,
  status,
  threshold,
  usagePercentage = 0,
  bufferRemaining,
  trend
}: MetricCardProps) {
  const statusConfig = {
    critical: {
      badge: 'bg-red-50 text-red-700 border border-red-200',
      bar: 'bg-red-500',
      text: 'text-red-600'
    },
    warning: {
      badge: 'bg-yellow-50 text-yellow-700 border border-yellow-200',
      bar: 'bg-yellow-500',
      text: 'text-yellow-600'
    },
    healthy: {
      badge: 'bg-green-50 text-green-700 border border-green-200',
      bar: 'bg-green-500',
      text: 'text-green-600'
    }
  };

  const config = statusConfig[status];
  const statusLabel = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 h-full">
      <div className="flex items-start justify-between mb-4">
        <h3 className="font-semibold text-gray-900 text-sm leading-tight">{title}</h3>
        <span className={`${config.badge} px-2.5 py-1 rounded-md text-xs font-semibold flex-shrink-0 ml-2`}>
          {statusLabel}
        </span>
      </div>

      <div className="mb-5">
        <div className="text-3xl font-bold text-gray-900">
          {value}
          {unit && <span className="text-lg text-gray-500 font-normal ml-1">{unit}</span>}
        </div>
        {threshold && (
          <p className="text-xs text-gray-500 mt-2">
            {threshold}
          </p>
        )}
      </div>

      {usagePercentage > 0 && (
        <div className="mb-5">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-gray-700">
              {usagePercentage.toFixed(1)}% Used
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
            <UsageBar percentage={Math.min(usagePercentage, 100)} barColor={config.bar} />
          </div>
        </div>
      )}

      {bufferRemaining && (
        <p className="text-xs text-gray-600 leading-relaxed">
          {bufferRemaining}
        </p>
      )}

      {trend && (
        <p className="text-xs text-gray-600 mt-2">
          {trend}
        </p>
      )}
    </div>
  );
}
