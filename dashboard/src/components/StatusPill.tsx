import React from "react";

interface StatusPillProps {
  status: string;
  variant?: "success" | "warning" | "error" | "info";
}

export function StatusPill({ status, variant = "info" }: StatusPillProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "success":
        return "bg-[#4BE0C1]/20 text-[#4BE0C1] border-[#4BE0C1]/30 shadow-[#4BE0C1]/10";
      case "warning":
        return "bg-[#FFA940]/20 text-[#FFA940] border-[#FFA940]/30 shadow-[#FFA940]/10";
      case "error":
        return "bg-[#FF4D4F]/20 text-[#FF4D4F] border-[#FF4D4F]/30 shadow-[#FF4D4F]/10";
      case "info":
        return "bg-[#2C3BFF]/20 text-[#2C3BFF] border-[#2C3BFF]/30 shadow-[#2C3BFF]/10";
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/30";
    }
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-lg text-sm border shadow-sm ${getVariantStyles()}`}
    >
      {status}
    </span>
  );
}
