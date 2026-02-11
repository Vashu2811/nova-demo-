'use client';

interface ActionCardProps {
  title: string;
  description: string;
  timeEstimate: string;
  priority: 'urgent' | 'high' | 'medium';
  actionLabel: string;
  actionColor: 'red' | 'blue';
}

export default function ActionCard({
  title,
  description,
  timeEstimate,
  priority,
  actionLabel,
  actionColor
}: ActionCardProps) {
  const priorityConfig = {
    urgent: {
      label: 'URGENT — DO TODAY',
      color: 'text-red-700',
      borderColor: 'border-red-200 bg-red-50'
    },
    high: {
      label: 'HIGH PRIORITY — THIS WEEK',
      color: 'text-amber-700',
      borderColor: 'border-amber-200 bg-amber-50'
    },
    medium: {
      label: 'MEDIUM PRIORITY',
      color: 'text-blue-700',
      borderColor: 'border-blue-200 bg-blue-50'
    }
  };

  const buttonColors = {
    red: 'bg-red-600 hover:bg-red-700 text-white',
    blue: 'bg-blue-600 hover:bg-blue-700 text-white'
  };

  const config = priorityConfig[priority];

  return (
    <div className={`border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200 ${config.borderColor}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <span className={`text-xs font-bold ${config.color}`}>
            {priority === 'urgent' && '🔴 '} 
            {priority === 'high' && '🟠 '}
            {config.label}
          </span>
          <h3 className="font-bold text-gray-900 mt-2 text-sm leading-tight">{title}</h3>
        </div>
        <span className="text-xs text-gray-600 font-semibold whitespace-nowrap ml-4 bg-gray-100 px-2.5 py-1 rounded">
          ⏱ {timeEstimate}
        </span>
      </div>

      <p className="text-xs text-gray-700 mb-5 leading-relaxed">{description}</p>

      <button
        className={`w-full px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm hover:shadow-md ${buttonColors[actionColor]}`}
      >
        {actionLabel}
      </button>
    </div>
  );
}
