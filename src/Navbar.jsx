import React from 'react';
import { Settings } from 'lucide-react';

const Navbar= () => {
  return (
    <nav className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-200/70 px-4 sm:px-6 py-3 md:py-4">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between">
        {/* LEFT: Logo + two attachment links */}
        <div className="flex items-center gap-4 md:gap-6 flex-wrap">
          {/* Logo: esp32 iot */}
          <div className="flex items-center gap-1.5 select-none">
            <span className="text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              esp32
            </span>
            <span className="text-2xl md:text-3xl font-light text-gray-700">
              iot
            </span>
            <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-emerald-400 ml-1"></span>
          </div>

         
        </div>

        {/* RIGHT: Lucide "Settings" icon */}
        <div className="flex items-center gap-2 mt-2 sm:mt-0">
          <button className="relative p-2 rounded-full hover:bg-emerald-100/60 transition-colors duration-200 group focus:outline-none focus:ring-2 focus:ring-emerald-300">
            <Settings className="w-6 h-6 text-gray-700 group-hover:text-emerald-600 transition-colors" />
            <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white shadow-sm">
              2
            </span>
          </button>
          <span className="hidden md:inline-block text-xs text-gray-400 font-light italic pr-1">
            year II
          </span>
        </div>

        {/* Mobile: year two indicator */}
        <div className="flex w-full mt-2 sm:hidden items-center justify-end text-xs text-gray-400 border-t border-gray-200/50 pt-2">
          <span className="flex items-center gap-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            year two · iot
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar