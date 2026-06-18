import React, { useState } from 'react';

const Button = () => {
  const [isOn, setIsOn] = useState(false);

  const toggle = () => {
    setIsOn(!isOn);
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={toggle}
        className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-200 ${
          isOn 
            ? 'bg-blue-500 text-white hover:bg-blue-600' 
            : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
        }`}
      >
        {isOn ? '✅ Enabled' : '❌ Disabled'}
      </button>
    </div>
  );
};

export default Button;