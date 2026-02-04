interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  status?: 'active' | 'inactive' | 'warning';
  percentage?: number;
  icon?: string;
  onClick?: () => void;
}

export default function MetricCard({ 
  title, 
  value, 
  unit, 
  status = 'active', 
  percentage, 
  icon,
  onClick 
}: MetricCardProps) {
  const statusColors = {
    active: 'text-green-400',
    inactive: 'text-gray-500',
    warning: 'text-yellow-400'
  };

  return (
    <div 
      className={`bg-[#1a1f2e] border border-gray-700 rounded-lg p-6 hover:border-cyan-500 transition-colors ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-gray-400 text-sm uppercase tracking-wide">{title}</h3>
        <span className={`text-xs ${statusColors[status]}`}>●</span>
      </div>
      <div className="flex items-baseline gap-2">
        {icon && <span className="text-2xl">{icon}</span>}
        <div className="text-3xl font-bold text-cyan-400">{value}</div>
        {unit && <div className="text-gray-400 text-sm">{unit}</div>}
      </div>
      {percentage !== undefined && (
        <div className="mt-4">
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-cyan-500 h-2 rounded-full transition-all" 
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
}
