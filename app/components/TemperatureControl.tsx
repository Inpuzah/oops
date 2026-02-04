'use client';

import { useState } from 'react';

interface TemperatureControlProps {
  location: string;
  currentTemp: number;
  targetTemp: number;
  humidity?: number;
  onTempChange?: (temp: number) => void;
}

export default function TemperatureControl({ 
  location, 
  currentTemp, 
  targetTemp: initialTarget, 
  humidity,
  onTempChange 
}: TemperatureControlProps) {
  const [targetTemp, setTargetTemp] = useState(initialTarget);

  const handleIncrease = () => {
    const newTemp = targetTemp + 0.5;
    setTargetTemp(newTemp);
    onTempChange?.(newTemp);
  };

  const handleDecrease = () => {
    const newTemp = targetTemp - 0.5;
    setTargetTemp(newTemp);
    onTempChange?.(newTemp);
  };

  return (
    <div className="bg-[#1a1f2e] border border-gray-700 rounded-lg p-6 hover:border-cyan-500 transition-colors">
      <h3 className="text-gray-400 text-sm uppercase tracking-wide mb-4">{location}</h3>
      
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-4xl font-bold text-cyan-400">{currentTemp}°</div>
          <div className="text-sm text-gray-400 mt-1">Current</div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-semibold text-gray-300">{targetTemp}°</div>
          <div className="text-sm text-gray-400 mt-1">Target</div>
        </div>
      </div>

      {humidity !== undefined && (
        <div className="mb-4 text-sm text-gray-400">
          <span className="text-cyan-400">💧</span> Humidity: {humidity}%
        </div>
      )}

      <div className="flex gap-2">
        <button 
          onClick={handleDecrease}
          className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded transition-colors"
        >
          -
        </button>
        <button 
          onClick={handleIncrease}
          className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-white py-2 rounded transition-colors"
        >
          +
        </button>
      </div>
    </div>
  );
}
