'use client';

import { useState } from 'react';

interface BlindsControlProps {
  location: string;
  initialPosition?: number;
  onPositionChange?: (position: number) => void;
}

export default function BlindsControl({ 
  location, 
  initialPosition = 50,
  onPositionChange 
}: BlindsControlProps) {
  const [position, setPosition] = useState(initialPosition);

  const handlePositionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPosition = parseInt(e.target.value);
    setPosition(newPosition);
    onPositionChange?.(newPosition);
  };

  const handlePreset = (preset: number) => {
    setPosition(preset);
    onPositionChange?.(preset);
  };

  return (
    <div className="bg-[#1a1f2e] border border-gray-700 rounded-lg p-6 hover:border-cyan-500 transition-colors">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">🪟</span>
        <h3 className="text-gray-200 font-semibold">{location}</h3>
      </div>
      
      <div className="space-y-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Position</span>
          <span className="text-cyan-400 font-semibold">{position}%</span>
        </div>
        
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={position}
          onChange={handlePositionChange}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
        />
        
        <div className="flex gap-2">
          <button 
            onClick={() => handlePreset(0)}
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 px-3 rounded text-xs transition-colors"
          >
            Close
          </button>
          <button 
            onClick={() => handlePreset(50)}
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 px-3 rounded text-xs transition-colors"
          >
            Half
          </button>
          <button 
            onClick={() => handlePreset(100)}
            className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-white py-2 px-3 rounded text-xs transition-colors"
          >
            Open
          </button>
        </div>
      </div>
    </div>
  );
}
