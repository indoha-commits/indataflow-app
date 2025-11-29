import React from "react";
import { Upload, DollarSign, TrendingUp, Activity } from "lucide-react";
import { KPITile } from "../components/KPITile";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const kpiData = [
  {
    title: "Total Uploads",
    value: "1,234",
    change: "+15.3%",
    icon: Upload,
    trend: "up" as const,
  },
  {
    title: "Total Revenue",
    value: "$24.5K",
    change: "+12.5%",
    icon: DollarSign,
    trend: "up" as const,
  },
  {
    title: "Active Users",
    value: "342",
    change: "+8.2%",
    icon: TrendingUp,
    trend: "up" as const,
  },
  {
    title: "Processing Speed",
    value: "98.7%",
    change: "+2.1%",
    icon: Activity,
    trend: "up" as const,
  },
];

const activityData = [
  { time: "00:00", uploads: 12 },
  { time: "04:00", uploads: 8 },
  { time: "08:00", uploads: 45 },
  { time: "12:00", uploads: 78 },
  { time: "16:00", uploads: 92 },
  { time: "20:00", uploads: 56 },
  { time: "23:59", uploads: 34 },
];

export function OverviewPage() {
  return (
    <div className="max-w-7xl mx-auto p-8 space-y-8">
      {/* Welcome Section */}
      <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
        <h2 className="text-white mb-2">Welcome Back, Sarah!</h2>
        <p className="text-slate-400">
          Here's what's happening with your data platform today
        </p>
      </div>

      {/* KPI Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi) => (
          <KPITile
            key={kpi.title}
            title={kpi.title}
            value={kpi.value}
            change={kpi.change}
            icon={kpi.icon}
            trend={kpi.trend}
          />
        ))}
      </div>

      {/* Activity Chart */}
      <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
        <div className="mb-6">
          <h3 className="text-white mb-2">Upload Activity (24h)</h3>
          <p className="text-slate-400">File upload trends throughout the day</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={activityData}>
            <defs>
              <linearGradient id="colorUploads" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4BE0C1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#4BE0C1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
            <XAxis 
              dataKey="time" 
              stroke="#94a3b8"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#94a3b8"
              style={{ fontSize: '12px' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0A0D3B', 
                border: '1px solid rgba(148, 163, 184, 0.2)',
                borderRadius: '12px',
                color: '#fff'
              }}
              formatter={(value: number) => [`${value} uploads`, 'Count']}
            />
            <Area 
              type="monotone" 
              dataKey="uploads" 
              stroke="#4BE0C1" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorUploads)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0A0D3B]/70 rounded-3xl p-6 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
          <p className="text-slate-400 mb-2">Files Processed Today</p>
          <p className="text-white tracking-tight" style={{ fontSize: '2rem', fontWeight: 700 }}>
            156
          </p>
          <p className="text-[#4BE0C1] text-sm mt-2">+23% from yesterday</p>
        </div>
        <div className="bg-[#0A0D3B]/70 rounded-3xl p-6 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
          <p className="text-slate-400 mb-2">Total Data Volume</p>
          <p className="text-white tracking-tight" style={{ fontSize: '2rem', fontWeight: 700 }}>
            2.4 TB
          </p>
          <p className="text-[#4BE0C1] text-sm mt-2">+156 GB this week</p>
        </div>
        <div className="bg-[#0A0D3B]/70 rounded-3xl p-6 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
          <p className="text-slate-400 mb-2">Average Processing Time</p>
          <p className="text-white tracking-tight" style={{ fontSize: '2rem', fontWeight: 700 }}>
            1.2s
          </p>
          <p className="text-[#4BE0C1] text-sm mt-2">-0.3s improvement</p>
        </div>
      </div>
    </div>
  );
}
