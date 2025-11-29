import React, { useState, useMemo } from "react";
import { FixedSizeList as List } from "react-window";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { Button } from "./ui/button";
import { usePreview } from "../hooks/useDataPreview";

interface DataPreviewTableProps {
  uploadId: string | null;
  page: number;
  limit: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

export function DataPreviewTable({
  uploadId,
  page,
  limit,
  onPageChange,
  onLimitChange,
}: DataPreviewTableProps) {
  const { data, loading, error } = usePreview(uploadId, page, limit);

  const [columnWidths, setColumnWidths] = useState<Record<string, number>>({});

  const schema = data?.schema || [];
  const rows = data?.rows || [];
  const pagination = data?.pagination;

  // Calculate column widths (default 150px, or stored width)
  const getColumnWidth = (col: string) => {
    return columnWidths[col] || 150;
  };

  const totalWidth = useMemo(() => {
    return schema.reduce((sum, col) => sum + getColumnWidth(col), 0);
  }, [schema, columnWidths]);

  if (!uploadId) {
    return (
      <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
        <p className="text-slate-400">Select an upload to preview data</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-slate-700 rounded"></div>
          <div className="space-y-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-slate-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
        <p className="text-[#FF4D4F]">Error loading preview: {error}</p>
      </div>
    );
  }

  if (schema.length === 0) {
    return (
      <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
        <p className="text-slate-400">No data available</p>
      </div>
    );
  }

  // Header row component
  const HeaderRow = () => (
    <div className="flex border-b border-slate-800/50 bg-slate-900/30 sticky top-0 z-10">
      {schema.map((col) => (
        <div
          key={col}
          className="px-4 py-3 text-slate-400 text-sm font-semibold border-r border-slate-800/30 last:border-r-0"
          style={{ width: getColumnWidth(col), minWidth: getColumnWidth(col) }}
        >
          {col}
        </div>
      ))}
    </div>
  );

  // Row component for virtualization
  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => {
    const row = rows[index];
    if (!row) return null;

    return (
      <div
        style={style}
        className="flex border-b border-slate-800/30 hover:bg-white/5 transition-colors"
      >
        {schema.map((col) => (
          <div
            key={col}
            className="px-4 py-3 text-white text-sm border-r border-slate-800/30 last:border-r-0 overflow-hidden text-ellipsis whitespace-nowrap"
            style={{ width: getColumnWidth(col), minWidth: getColumnWidth(col) }}
            title={row[col] !== null && row[col] !== undefined ? String(row[col]) : "null"}
          >
            {row[col] !== null && row[col] !== undefined ? String(row[col]) : (
              <span className="text-slate-500">null</span>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
      <div className="mb-6">
        <h3 className="text-white mb-2">Data Preview</h3>
        <p className="text-slate-400 text-sm">
          Showing {rows.length} of {pagination?.total_rows.toLocaleString() || 0} rows
        </p>
      </div>

      {/* Table Container */}
      <div className="border border-slate-800/50 rounded-xl overflow-hidden mb-6">
        <HeaderRow />
        <div style={{ height: Math.min(rows.length * 48, 600), width: "100%" }}>
          {rows.length > 0 ? (
            <List
              height={Math.min(rows.length * 48, 600)}
              itemCount={rows.length}
              itemSize={48}
              width="100%"
            >
              {Row}
            </List>
          ) : (
            <div className="flex items-center justify-center h-32 text-slate-400">
              No rows to display
            </div>
          )}
        </div>
      </div>

      {/* Pagination Controls */}
      {pagination && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-slate-400 text-sm">
              Page {pagination.page} of {pagination.total_pages}
            </span>
            <select
              value={limit}
              onChange={(e) => onLimitChange(Number(e.target.value))}
              className="bg-white/5 border border-slate-700 text-white rounded-lg px-3 py-1 text-sm focus:border-[#4BE0C1] focus:outline-none"
            >
              <option value={25}>25 per page</option>
              <option value={50}>50 per page</option>
              <option value={100}>100 per page</option>
              <option value={200}>200 per page</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(1)}
              disabled={!pagination.has_prev_page}
              className="border-slate-700 text-slate-300 hover:text-white hover:border-[#4BE0C1] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronsLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page - 1)}
              disabled={!pagination.has_prev_page}
              className="border-slate-700 text-slate-300 hover:text-white hover:border-[#4BE0C1] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-slate-400 text-sm px-4">
              {pagination.page} / {pagination.total_pages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page + 1)}
              disabled={!pagination.has_next_page}
              className="border-slate-700 text-slate-300 hover:text-white hover:border-[#4BE0C1] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(pagination.total_pages)}
              disabled={!pagination.has_next_page}
              className="border-slate-700 text-slate-300 hover:text-white hover:border-[#4BE0C1] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronsRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

