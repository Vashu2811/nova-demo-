'use client';

interface HeaderProps {
  title: string;
  description?: string;
  actionButton?: {
    label: string;
    onClick?: () => void;
  };
}

export default function Header({ title, description, actionButton }: HeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">{title}</h1>
          {description && (
            <p className="text-base text-gray-600 leading-relaxed">{description}</p>
          )}
        </div>
        {actionButton && (
          <button
            onClick={actionButton.onClick}
            className="ml-6 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-colors duration-200 shadow-sm hover:shadow-md"
          >
            🔄 {actionButton.label}
          </button>
        )}
      </div>
    </div>
  );
}
