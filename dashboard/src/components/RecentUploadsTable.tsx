import React from "react";
import { Eye, Trash2 } from "lucide-react";
import { Button } from "./ui/button";

interface Upload {
  id: string;
  fileName: string;
  uploadDate: string;
  status: "Processed" | "Pending" | "Error";
  records: number;
}

interface RecentUploadsTableProps {
  onUploadSelect?: (uploadId: string) => void;
  selectedUploadId?: string | null;
}

const mockUploads: Upload[] = [
  {
    id: "1",
    fileName: "customer_data_2025.csv",
    uploadDate: "Nov 24, 2025 10:30 AM",
    status: "Processed",
    records: 15420,
  },
  {
    id: "2",
    fileName: "sales_q4_2024.xlsx",
    uploadDate: "Nov 23, 2025 3:45 PM",
    status: "Processed",
    records: 8932,
  },
  {
    id: "3",
    fileName: "inventory_update.json",
    uploadDate: "Nov 23, 2025 1:20 PM",
    status: "Pending",
    records: 0,
  },
  {
    id: "4",
    fileName: "user_analytics.csv",
    uploadDate: "Nov 22, 2025 9:15 AM",
    status: "Processed",
    records: 23456,
  },
  {
    id: "5",
    fileName: "financial_report.xlsx",
    uploadDate: "Nov 21, 2025 4:00 PM",
    status: "Error",
    records: 0,
  },
];

export function RecentUploadsTable({ onUploadSelect, selectedUploadId }: RecentUploadsTableProps) {
  const getStatusColor = (status: Upload["status"]) => {
    switch (status) {
      case "Processed":
        return "bg-[#4BE0C1]/20 text-[#4BE0C1] border-[#4BE0C1]/30";
      case "Pending":
        return "bg-[#FFA940]/20 text-[#FFA940] border-[#FFA940]/30";
      case "Error":
        return "bg-[#FF4D4F]/20 text-[#FF4D4F] border-[#FF4D4F]/30";
      default:
        return "";
    }
  };

  return (
    <div className="bg-[#0A0D3B] rounded-3xl p-8 border border-slate-800/50 shadow-2xl">
      {/* Table Header */}
      <div className="mb-6">
        <h2 className="text-white mb-2">Recent Uploads</h2>
        <p className="text-slate-400">View and manage your uploaded files</p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800/50">
              <th className="text-left py-4 px-4 text-slate-400 tracking-wide">
                File Name
              </th>
              <th className="text-left py-4 px-4 text-slate-400 tracking-wide">
                Upload Date
              </th>
              <th className="text-left py-4 px-4 text-slate-400 tracking-wide">
                Status
              </th>
              <th className="text-left py-4 px-4 text-slate-400 tracking-wide">
                Records
              </th>
              <th className="text-left py-4 px-4 text-slate-400 tracking-wide">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {mockUploads.map((upload) => (
              <tr
                key={upload.id}
                onClick={() => onUploadSelect?.(upload.id)}
                className={`border-b border-slate-800/30 hover:bg-white/5 transition-colors group cursor-pointer ${
                  selectedUploadId === upload.id ? "bg-[#4BE0C1]/10" : ""
                }`}
              >
                <td className="py-4 px-4">
                  <span className="text-white">{upload.fileName}</span>
                </td>
                <td className="py-4 px-4">
                  <span className="text-slate-400">{upload.uploadDate}</span>
                </td>
                <td className="py-4 px-4">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-lg text-sm border ${getStatusColor(
                      upload.status
                    )}`}
                  >
                    {upload.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className="text-slate-300">
                    {upload.records > 0
                      ? upload.records.toLocaleString()
                      : "-"}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-slate-400 hover:text-[#4BE0C1] hover:bg-[#4BE0C1]/10 rounded-xl transition-all"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-slate-400 hover:text-[#FF4D4F] hover:bg-[#FF4D4F]/10 rounded-xl transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
