import React, { useState } from 'react';

const UnderGroundTank = ({ diameter = 23, length = 234 }) => {
  const [waterLevel, setWaterLevel] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  // Calculate water level color based on percentage
  const getWaterColor = (level) => {
    if (level < 30) return 'bg-red-500';
    if (level >= 30 && level < 60) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  // Calculate status text
  const getStatus = (level) => {
    if (level < 30) return '⚠️ Critical - Low Water Level';
    if (level >= 30 && level < 60) return '⚡ Moderate Water Level';
    return '✅ Optimal Water Level';
  };

  const getStatusColor = (level) => {
    if (level < 30) return 'text-red-600';
    if (level >= 30 && level < 60) return 'text-yellow-600';
    return 'text-green-600';
  };

  // Calculate tank dimensions for rendering
  const tankWidth = 500; // px
  const tankHeight = 150; // px
  const waterWidth = (waterLevel / 100) * tankWidth;

  // Calculate volume
  const radius = diameter / 2;
  const volume = Math.PI * radius * radius * length;
  const currentVolume = (waterLevel / 100) * volume;

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Underground Water Tank</h2>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Diameter:</span>
            <span>{diameter} m</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold">Length:</span>
            <span>{length} m</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold">Volume:</span>
            <span>{volume.toFixed(2)} m³</span>
          </div>
        </div>
      </div>

      {/* Tank Visualization */}
      <div className="relative mb-8">
        <div className="relative w-full h-40 bg-gray-100 rounded-2xl border-4 border-gray-700 overflow-hidden">
          {/* Water fill */}
          <div 
            className={`absolute bottom-0 left-0 transition-all duration-300 ease-in-out ${getWaterColor(waterLevel)}`}
            style={{ 
              width: `${waterWidth}px`,
              height: '100%',
              opacity: 0.85,
              borderRadius: '0 12px 12px 0',
              transition: 'width 0.3s ease-in-out'
            }}
          >
            {/* Water wave effect */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
              <div className="absolute top-0 w-full h-2 bg-white/20 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          {/* Tank end caps (cylindrical effect) */}
          <div className="absolute left-0 top-0 w-6 h-full bg-gradient-to-r from-gray-300/50 to-transparent"></div>
          <div className="absolute right-0 top-0 w-6 h-full bg-gradient-to-l from-gray-300/50 to-transparent"></div>
          
          {/* Grid lines for measurement */}
          <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
            {[0, 25, 50, 75, 100].map((mark) => (
              <div key={mark} className="flex flex-col items-center">
                <div className="w-0.5 h-full bg-gray-400/30"></div>
                <span className="absolute bottom-1 text-xs text-gray-500">{mark}%</span>
              </div>
            ))}
          </div>

          {/* Percentage label */}
          <div className="absolute top-2 right-3 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-800 shadow-sm">
            {Math.round(waterLevel)}%
          </div>
        </div>
      </div>

      {/* Slider Control */}
      <div className="mb-4">
        <label htmlFor="waterLevel" className="block text-sm font-medium text-gray-700 mb-2">
          Water Level: {Math.round(waterLevel)}%
        </label>
        <input
          type="range"
          id="waterLevel"
          min="0"
          max="100"
          value={waterLevel}
          onChange={(e) => setWaterLevel(Number(e.target.value))}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, 
              ${waterLevel < 30 ? '#ef4444' : waterLevel < 60 ? '#eab308' : '#22c55e'} 0%, 
              ${waterLevel < 30 ? '#ef4444' : waterLevel < 60 ? '#eab308' : '#22c55e'} ${waterLevel}%, 
              #e5e7eb ${waterLevel}%, 
              #e5e7eb 100%)`
          }}
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Empty</span>
          <span className={`font-semibold ${getStatusColor(waterLevel)}`}>
            {getStatus(waterLevel)}
          </span>
          <span>Full</span>
        </div>
      </div>

      {/* Status Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="text-xs text-gray-500">Current Level</div>
          <div className="text-lg font-bold text-gray-800">{Math.round(waterLevel)}%</div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="text-xs text-gray-500">Current Volume</div>
          <div className="text-lg font-bold text-gray-800">{currentVolume.toFixed(2)} m³</div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="text-xs text-gray-500">Status</div>
          <div className={`text-lg font-bold ${getStatusColor(waterLevel)}`}>
            {waterLevel < 30 ? 'Critical' : waterLevel < 60 ? 'Moderate' : 'Optimal'}
          </div>
        </div>
      </div>

      {/* Color Legend */}
      <div className="mt-4 flex items-center gap-4 text-xs text-gray-600">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-red-500"></div>
          <span>Critical (&lt;30%)</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-yellow-500"></div>
          <span>Moderate (30-60%)</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-green-500"></div>
          <span>Optimal (&gt;60%)</span>
        </div>
      </div>
    </div>
  );
};

export default UnderGroundTank;