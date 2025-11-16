"use client";

import { ChevronLeft, ChevronRight, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";

interface NavbarProps {
  toggleSidebar: () => void;
  sidebarOpen: boolean;
}

export default function Navbar({ toggleSidebar, sidebarOpen }: NavbarProps) {
  const { user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-800 shadow-md">
      <div className="flex items-center h-16 px-6 justify-center relative">
        {/* Left section */}
        <div className="flex items-center gap-4 absolute left-6">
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
        </div>

        {/* Center title */}
        <h1 className="text-xl font-semibold text-white">
          Capex/Opex Management Portal
        </h1>

        {/* Right section */}
        <div className="flex items-center gap-4 absolute right-6">
          {user && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 hover:bg-slate-700 rounded-lg px-3 py-2 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-white text-sm font-medium">
                  {user.full_name.charAt(0).toUpperCase()}
                </div>
                <span className="text-white text-sm hidden md:block">{user.full_name}</span>
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border border-slate-200">
                  <div className="px-4 py-2 border-b border-slate-200">
                    <p className="text-sm font-medium text-slate-900">{user.full_name}</p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                    {user.is_admin && (
                      <span className="inline-block mt-1 px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded">
                        Admin
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={logout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
