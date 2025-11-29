import React from "react";
import { Bell } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeaderProps {
  title: string;
  subtitle: string;
  userAvatarUrl: string;
}

export function Header({ title, subtitle, userAvatarUrl }: HeaderProps) {
  return (
    <div className="bg-[#0A0D3B]/50 border-b border-slate-800/50 backdrop-blur-sm">
      <div className="px-8 py-6">
        <div className="flex items-center justify-between">
          {/* Title Section */}
          <div>
            <h1 className="text-white mb-2">{title}</h1>
            <p className="text-slate-400">{subtitle}</p>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-4">
            {/* Notification Bell */}
            <button className="relative w-11 h-11 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-slate-800/50">
              <Bell className="w-5 h-5 text-slate-400" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-[#4BE0C1] rounded-full shadow-lg shadow-[#4BE0C1]/50"></span>
            </button>

            {/* User Avatar */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl overflow-hidden border-2 border-[#4BE0C1]/30 shadow-lg shadow-[#4BE0C1]/10">
                <ImageWithFallback
                  src={userAvatarUrl}
                  alt="User avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
