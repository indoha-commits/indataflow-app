import React from "react";
import { Home, Upload, CreditCard, Settings } from "lucide-react";

interface SidebarProps {
  activeItem: string;
  onItemClick: (item: string) => void;
}

export function Sidebar({ activeItem, onItemClick }: SidebarProps) {
  const navItems = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "uploads", label: "Uploads", icon: Upload },
    { id: "billing", label: "Billing", icon: CreditCard },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="w-64 h-screen bg-[#0A0D3B] border-r border-slate-800/50 flex flex-col p-6">
      {/* Logo */}
      <div className="mb-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4BE0C1] to-[#2C3BFF] flex items-center justify-center shadow-lg shadow-[#4BE0C1]/20">
            <div className="w-6 h-6 rounded-lg border-2 border-white"></div>
          </div>
          <span className="text-white tracking-tight" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
            InDataFlow
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onItemClick(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-2xl
                    transition-all duration-200
                    ${isActive 
                      ? 'bg-gradient-to-r from-[#4BE0C1]/20 to-[#2C3BFF]/20 text-[#4BE0C1] shadow-lg shadow-[#4BE0C1]/10' 
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-[#4BE0C1]' : ''}`} />
                  <span className="tracking-wide">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="mt-auto pt-6 border-t border-slate-800/50">
        <div className="text-slate-500 text-sm">
          <p>© 2025 InDataFlow</p>
        </div>
      </div>
    </div>
  );
}
