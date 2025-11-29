import React from "react";
import { Database, FileText, Columns, Eye } from "lucide-react";
import { useStats, useSchema } from "../hooks/useDataPreview";

interface DatasetOverviewCardProps {
  uploadId: string | null;
}

export function DatasetOverviewCard({ uploadId }: DatasetOverviewCardProps) {
  const { stats, loading: statsLoading } = useStats(uploadId);
  const { schema, loading: schemaLoading } = useSchema(uploadId);

  if (!uploadId) {
    return (
      <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
        <p className="text-slate-400">Select an upload to view dataset overview</p>
      </div>
    );
  }

  if (statsLoading || schemaLoading) {
    return (
      <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-slate-700 rounded w-1/3"></div>
          <div className="grid grid-cols-3 gap-4">
            <div className="h-20 bg-slate-700 rounded"></div>
            <div className="h-20 bg-slate-700 rounded"></div>
            <div className="h-20 bg-slate-700 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  return (
    <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
      <div className="mb-6">
        <h3 className="text-white mb-2 flex items-center gap-2">
          <Database className="w-5 h-5 text-[#4BE0C1]" />
          Dataset Overview
        </h3>
        <p className="text-slate-400 text-sm">File statistics and schema information</p>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="p-6 bg-white/5 rounded-2xl border border-slate-800/30">
            <div className="flex items-center gap-3 mb-2">
              <FileText className="w-5 h-5 text-[#4BE0C1]" />
              <p className="text-slate-400 text-sm">Total Rows</p>
            </div>
            <p className="text-white tracking-tight" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
              {stats.row_count.toLocaleString()}
            </p>
          </div>

          <div className="p-6 bg-white/5 rounded-2xl border border-slate-800/30">
            <div className="flex items-center gap-3 mb-2">
              <Columns className="w-5 h-5 text-[#4BE0C1]" />
              <p className="text-slate-400 text-sm">Columns</p>
            </div>
            <p className="text-white tracking-tight" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
              {stats.column_count}
            </p>
          </div>

          <div className="p-6 bg-white/5 rounded-2xl border border-slate-800/30">
            <div className="flex items-center gap-3 mb-2">
              <Eye className="w-5 h-5 text-[#4BE0C1]" />
              <p className="text-slate-400 text-sm">File Size</p>
            </div>
            <p className="text-white tracking-tight" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
              {formatFileSize(stats.file_size)}
            </p>
          </div>
        </div>
      )}

      {schema.length > 0 && (
        <div className="mb-6">
          <h4 className="text-white mb-3 text-sm font-semibold">Schema ({schema.length} columns)</h4>
          <div className="flex flex-wrap gap-2">
            {schema.map((col, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-[#4BE0C1]/10 text-[#4BE0C1] rounded-lg text-sm border border-[#4BE0C1]/20"
              >
                {col}
              </span>
            ))}
          </div>
        </div>
      )}

      {stats?.sample_values && Object.keys(stats.sample_values).length > 0 && (
        <div>
          <h4 className="text-white mb-3 text-sm font-semibold">Sample Values</h4>
          <div className="space-y-2">
            {Object.entries(stats.sample_values).slice(0, 5).map(([key, value]) => (
              <div key={key} className="flex items-center gap-4 p-3 bg-white/5 rounded-xl border border-slate-800/30">
                <span className="text-slate-400 text-sm min-w-[120px]">{key}:</span>
                <span className="text-white text-sm font-mono">
                  {value !== null && value !== undefined ? String(value).substring(0, 50) : "null"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

