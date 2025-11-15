"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface NavbarProps {
  toggleSidebar: () => void;
  sidebarOpen: boolean;
}

export default function Navbar({ toggleSidebar, sidebarOpen }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-800 shadow-md">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-slate-700 transition-all duration-300 relative w-10 h-10 flex items-center justify-center"
            aria-label="Toggle sidebar"
          >
            <div className="relative w-6 h-6">
              <ChevronLeft
                className={`absolute inset-0 text-white transition-all duration-300 ${
                  sidebarOpen
                    ? "opacity-0 -rotate-180 scale-50"
                    : "opacity-100 rotate-0 scale-100"
                }`}
              />
              <ChevronRight
                className={`absolute inset-0 text-white transition-all duration-300 ${
                  sidebarOpen
                    ? "opacity-100 rotate-0 scale-100"
                    : "opacity-0 rotate-180 scale-50"
                }`}
              />
            </div>
            
          </button>
          <h1 className="text-xl font-semibold text-white">
            Capex/Opex Management Portal
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-white text-sm font-medium">
            U
          </div>
        </div>
      </div>
    </nav>
  );
}
