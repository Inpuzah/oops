interface AccessEntry {
  id: string;
  name: string;
  location: string;
  timestamp: string;
  status: 'granted' | 'denied';
}

interface AccessLogCardProps {
  entries: AccessEntry[];
}

export default function AccessLogCard({ entries }: AccessLogCardProps) {
  return (
    <div className="bg-[#1a1f2e] border border-gray-700 rounded-lg p-6">
      <h2 className="text-xl font-semibold text-cyan-400 mb-4 flex items-center gap-2">
        <span>🔐</span> RFID Access Log
      </h2>
      <div className="space-y-3 max-h-64 overflow-y-auto">
        {entries.map((entry) => (
          <div 
            key={entry.id}
            className="flex items-center justify-between p-3 bg-[#0f1419] rounded border border-gray-800 hover:border-gray-600 transition-colors"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-200">{entry.name}</span>
                <span className={`text-xs px-2 py-1 rounded ${
                  entry.status === 'granted' 
                    ? 'bg-green-900/30 text-green-400' 
                    : 'bg-red-900/30 text-red-400'
                }`}>
                  {entry.status}
                </span>
              </div>
              <div className="text-sm text-gray-400 mt-1">{entry.location}</div>
            </div>
            <div className="text-xs text-gray-500 font-mono">{entry.timestamp}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
