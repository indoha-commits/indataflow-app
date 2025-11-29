import React, { useState } from "react";
import { FileUploadCard } from "../components/FileUploadCard";
import { RecentUploadsTable } from "../components/RecentUploadsTable";
import { DatasetOverviewCard } from "../components/DatasetOverviewCard";
import { DataPreviewTable } from "../components/DataPreviewTable";

export function UploadsPage() {
  const [selectedUploadId, setSelectedUploadId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(50);

  const handleUploadSelect = (uploadId: string) => {
    setSelectedUploadId(uploadId);
    setPage(1); // Reset to first page when selecting new upload
  };

  return (
    <div className="max-w-7xl mx-auto p-8 space-y-8">
      {/* File Upload Card */}
      <FileUploadCard />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Upload List */}
        <div className="lg:col-span-1">
          <RecentUploadsTable
            onUploadSelect={handleUploadSelect}
            selectedUploadId={selectedUploadId}
          />
        </div>

        {/* Right Column: Preview */}
        <div className="lg:col-span-2 space-y-8">
          {/* Dataset Overview */}
          <DatasetOverviewCard uploadId={selectedUploadId} />

          {/* Data Preview Table */}
          <DataPreviewTable
            uploadId={selectedUploadId}
            page={page}
            limit={limit}
            onPageChange={setPage}
            onLimitChange={(newLimit) => {
              setLimit(newLimit);
              setPage(1); // Reset to first page when changing limit
            }}
          />
        </div>
      </div>
    </div>
  );
}
