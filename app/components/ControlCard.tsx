interface ControlCardProps {
  title: string;
  icon?: string;
  status: 'on' | 'off' | 'auto';
  onToggle?: () => void;
  children?: React.ReactNode;
}

export default function ControlCard({ 
  title, 
  icon, 
  status, 
  onToggle,
  children 
}: ControlCardProps) {
  const statusColors = {
    on: 'bg-cyan-500',
    off: 'bg-gray-600',
    auto: 'bg-blue-500'
  };

  return (
    <div className="bg-[#1a1f2e] border border-gray-700 rounded-lg p-6 hover:border-cyan-500 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          {icon && <span className="text-xl">{icon}</span>}
          <h3 className="text-gray-200 font-semibold">{title}</h3>
        </div>
        <button 
          onClick={onToggle}
          className={`px-3 py-1 rounded-full text-xs font-semibold uppercase transition-colors ${statusColors[status]} text-white`}
        >
          {status}
        </button>
      </div>
      {children}
    </div>
  );
}
