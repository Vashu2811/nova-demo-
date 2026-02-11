'use client';

import { RiskScoreCardProps } from '@/types/dashboard';

export default function RiskScoreCard({ 
  score, 
  maxScore = 100, 
  violations, 
  timelineData,
  status 
}: RiskScoreCardProps) {
  const percentage = (score / maxScore) * 100;
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const statusConfig = {
    critical: 'text-red-600',
    warning: 'text-yellow-600',
    healthy: 'text-green-600'
  };

  return (
    <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 h-full">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-3">Risk Score</h3>
          <div className="inline-block bg-red-50 text-red-700 px-3 py-1.5 rounded-lg text-xs font-bold border border-red-200 mb-6">
            Immediate Action Required
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-8">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
            {/* Background circle */}
            <circle
              cx="60"
              cy="60"
              r="45"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="8"
            />
            {/* Progress circle */}
            {/* Dynamic transition needs inline style for SVG animation */}
            <circle
              cx="60"
              cy="60"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className={statusConfig[status]}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.5s ease' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-5xl font-bold ${statusConfig[status]}`}>
              {score}
            </span>
            <span className="text-gray-600 text-sm mt-1 font-medium">Risk Score</span>
          </div>
        </div>
      </div>

      <div className="text-center mb-7">
        <p className="text-red-700 font-semibold mb-1">
          Your account has <span className="text-red-900 font-bold">{violations} critical violations</span>.
        </p>
        <p className="text-xs text-red-600">
          Failure to resolve them may result in <span className="font-semibold">account suspension</span>.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {timelineData.map((item, index) => (
          <div key={index} className="text-center">
            <p className="text-gray-600 text-xs font-medium mb-1">{item.label}</p>
            <p className="text-2xl font-bold text-red-600">{item.percentage}%</p>
          </div>
        ))}
      </div>
    </div>
  );
}
