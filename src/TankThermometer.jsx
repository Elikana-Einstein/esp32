import React, { useState } from 'react';

const TankThermometer = () => {
  // State to hold the current temperature (0 to 100)
  const [temperature, setTemperature] = useState(50);

  // Handle slider changes
  const handleSliderChange = (e) => {
    setTemperature(e.target.value);
  };

  // Optional: Change water color based on temperature (cold = blue, hot = red)
  const getWaterColor = () => {
    const red = Math.round((temperature / 100) * 255);
    const blue = Math.round(((100 - temperature) / 100) * 255);
    return `rgb(${red}, 50, ${blue})`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-8">
      <div className="bg-white p-10 rounded-2xl shadow-2xl flex flex-col items-center gap-12 w-full max-w-2xl">
        
        {/* Header */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Water Temperature Controller</h2>
          <p className="text-gray-500 mt-2">Adjust the slider to heat or cool the tank.</p>
        </div>

        {/* Visualizer Container */}
        <div className="flex flex-row items-end justify-center gap-16 h-96 w-full">
          
          {/* 3D Cylindrical Tank */}
          <div className="relative flex flex-col items-center justify-end">
            <div className="relative w-48 h-80 bg-gray-100 border-4 border-gray-300 rounded-[60px_60px_20px_20px] overflow-hidden shadow-lg flex items-end">
              {/* Inner shadow for 3D depth */}
              <div className="absolute inset-0 shadow-[inset_-20px_0_40px_rgba(0,0,0,0.15)] z-20 pointer-events-none"></div>
              
              {/* Water */}
              <div 
                className="w-full relative transition-all duration-500 ease-out z-10"
                style={{ 
                  height: `${temperature}%`,
                  backgroundColor: getWaterColor(),
                }}
              >
                {/* 3D Water Surface (Ellipse) */}
                <div 
                  className="absolute -top-3 left-0 w-full h-6 rounded-[50%] shadow-sm brightness-110"
                  style={{ backgroundColor: getWaterColor() }}
                ></div>
                {/* Highlights on water */}
                <div className="absolute inset-y-0 left-4 w-4 bg-white/20 blur-sm"></div>
              </div>
            </div>
            <span className="mt-4 font-semibold text-gray-600">Storage Tank</span>
          </div>

          {/* Thermometer */}
          <div className="relative flex flex-col items-center justify-end h-full pb-4">
            
            {/* Temperature Markings */}
            <div className="absolute -left-10 bottom-14 top-4 flex flex-col justify-between text-xs font-bold text-gray-400 py-2">
              <span>100°</span>
              <span>75°</span>
              <span>50°</span>
              <span>25°</span>
              <span>0°</span>
            </div>

            {/* Glass Tube */}
            <div className="relative w-8 h-72 bg-gray-50 border-2 border-gray-300 rounded-t-full shadow-[inset_-4px_0_12px_rgba(0,0,0,0.1)] flex items-end justify-center pb-2 z-10">
              {/* Mercury/Liquid Line */}
              <div 
                className="w-3 bg-red-500 rounded-t-full transition-all duration-500 ease-out"
                style={{ height: `${temperature}%` }}
              ></div>
            </div>

            {/* Thermometer Bulb */}
            <div className="relative w-16 h-16 bg-red-500 border-2 border-gray-300 rounded-full -mt-6 z-20 shadow-[inset_-5px_-5px_15px_rgba(0,0,0,0.3)] flex items-center justify-center">
               {/* Shine effect on bulb */}
              <div className="absolute top-2 right-3 w-4 h-4 bg-white/40 rounded-full blur-[1px]"></div>
              <span className="text-white font-bold text-sm drop-shadow-md">{temperature}°</span>
            </div>
            <span className="mt-4 font-semibold text-gray-600">Thermometer</span>
          </div>

        </div>

        {/* Controls Section */}
        <div className="w-full max-w-md mt-4">
          <div className="flex justify-between mb-2 text-sm font-semibold text-gray-600">
            <span>0°C (Cold)</span>
            <span>Current: {temperature}°C</span>
            <span>100°C (Hot)</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={temperature} 
            onChange={handleSliderChange}
            className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

      </div>
    </div>
  );
}

export default TankThermometer;