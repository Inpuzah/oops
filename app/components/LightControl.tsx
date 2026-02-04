'use client';

import { useState } from 'react';

interface LightControlProps {
  room: string;
  initialBrightness?: number;
  isOn?: boolean;
  onToggle?: (isOn: boolean) => void;
  onBrightnessChange?: (brightness: number) => void;
}

export default function LightControl({ 
  room, 
  initialBrightness = 75, 
  isOn: initialIsOn = true,
  onToggle,
  onBrightnessChange 
}: LightControlProps) {
  const [isOn, setIsOn] = useState(initialIsOn);
  const [brightness, setBrightness] = useState(initialBrightness);

  const handleToggle = () => {
    const newState = !isOn;
    setIsOn(newState);
    onToggle?.(newState);
  };

  const handleBrightnessChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newBrightness = parseInt(e.target.value);
    setBrightness(newBrightness);
    onBrightnessChange?.(newBrightness);
  };

  return (
    <div className="bg-[#1a1f2e] border border-gray-700 rounded-lg p-6 hover:border-cyan-500 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <span className="text-xl">💡</span>
          <h3 className="text-gray-200 font-semibold">{room}</h3>
        </div>
        <button 
          onClick={handleToggle}
          className={`px-3 py-1 rounded-full text-xs font-semibold uppercase transition-colors ${
            isOn ? 'bg-cyan-500' : 'bg-gray-600'
          } text-white`}
        >
          {isOn ? 'on' : 'off'}
        </button>
      </div>
      
      {isOn && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Brightness</span>
            <span className="text-cyan-400 font-semibold">{brightness}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={brightness}
            onChange={handleBrightnessChange}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
          />
        </div>
      )}
    </div>
  );
}
