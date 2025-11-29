import React from "react";
import { LucideIcon } from "lucide-react";

interface KPITileProps {
  title: string;
  value: string;
  change?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
}

export const KPITile: React.FC<KPITileProps> = ({ title, value, change, icon: Icon, trend = "neutral" }) => {
  const getTrendColor = () => {
    switch (trend) {
      case "up":
        return "text-[#4BE0C1]";
      case "down":
        return "text-[#FF4D4F]";
      default:
        return "text-slate-400";
    }
  };

  return (
    <div className="bg-[#0A0D3B]/70 rounded-3xl p-6 border border-slate-800/50 shadow-2xl backdrop-blur-sm hover:border-[#4BE0C1]/30 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#4BE0C1]/20 to-[#2C3BFF]/20 flex items-center justify-center shadow-lg shadow-[#4BE0C1]/10 group-hover:shadow-[#4BE0C1]/20 transition-all">
          <Icon className="w-6 h-6 text-[#4BE0C1]" />
        </div>
      </div>
      <div>
        <p className="text-slate-400 mb-2">{title}</p>
        <div className="flex items-baseline gap-3">
          <span className="text-white tracking-tight" style={{ fontSize: '2rem', fontWeight: 800 }}>
            {value}
          </span>
          {change && (
            <span className={`text-sm ${getTrendColor()}`}>
              {change}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
