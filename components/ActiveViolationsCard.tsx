'use client';

interface PolicyViolation {
  title: string;
  severity: 'critical' | 'high' | 'warning';
  usage: string;
  buffer: string;
  details: string[];
  primaryAction: {
    label: string;
    color: 'red' | 'blue' | 'orange';
  };
  secondaryAction?: {
    label: string;
    color: 'red' | 'blue' | 'orange';
  };
}

interface ActiveViolationsCardProps {
  violations: PolicyViolation[];
}

export default function ActiveViolationsCard({ violations }: ActiveViolationsCardProps) {
  const severityConfig = {
    critical: { badge: 'bg-red-50 text-red-600', bar: 'bg-red-500' },
    high: { badge: 'bg-yellow-50 text-yellow-600', bar: 'bg-yellow-500' },
    warning: { badge: 'bg-orange-50 text-orange-600', bar: 'bg-orange-500' }
  };

  const buttonColors = {
    red: 'bg-red-600 hover:bg-red-700 text-white',
    blue: 'bg-blue-600 hover:bg-blue-700 text-white',
    orange: 'bg-orange-600 hover:bg-orange-700 text-white'
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-900">Active Policy Violations</h2>
        <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
          {violations.length} Active
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {violations.map((violation, idx) => {
          const config = severityConfig[violation.severity];
          const severity = violation.severity.charAt(0).toUpperCase() + violation.severity.slice(1);

          return (
            <div key={idx} className="border border-gray-200 rounded-lg p-5 bg-gray-50">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-gray-900">{violation.title}</h3>
                <span className={`${config.badge} px-2 py-1 rounded text-xs font-bold`}>
                  {severity}
                </span>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-1">{violation.usage}</p>
                <div className="w-full bg-gray-300 rounded-full h-2 overflow-hidden">
                  <div className={`h-2 rounded-full ${config.bar}`} style={{ width: '92.5%' }} />
                </div>
                <p className="text-xs text-red-600 mt-1">{violation.buffer}</p>
              </div>

              <div className="mb-4">
                <p className="text-xs font-semibold text-gray-700 mb-2">What to Do</p>
                <ul className="text-xs text-gray-600 space-y-1">
                  {violation.details.map((detail, didx) => (
                    <li key={didx} className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-2">
                <button
                  className={`flex-1 px-3 py-2 rounded font-medium text-sm transition-colors ${buttonColors[violation.primaryAction.color]}`}
                >
                  {violation.primaryAction.label}
                </button>
                {violation.secondaryAction && (
                  <button
                    className={`flex-1 px-3 py-2 rounded font-medium text-sm transition-colors ${buttonColors[violation.secondaryAction.color]}`}
                  >
                    {violation.secondaryAction.label}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
