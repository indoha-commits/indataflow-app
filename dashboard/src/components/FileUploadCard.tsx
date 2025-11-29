import React, { useState, useRef, DragEvent } from "react";
import { CloudUpload, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";

export function FileUploadCard() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelection(files[0]);
    }
  };

  const handleFileSelection = (file: File) => {
    setSelectedFile(file);
    setUploadSuccess(false);
    simulateUpload();
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelection(files[0]);
    }
  };

  const simulateUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setUploadSuccess(true);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <div className="bg-[#0A0D3B] rounded-3xl p-8 border border-slate-800/50 shadow-2xl">
      {/* Card Header */}
      <div className="mb-6">
        <h2 className="text-white mb-2">Upload your data</h2>
        <p className="text-slate-400">
          Upload CSV, JSON, or Excel files. We'll process everything automatically.
        </p>
      </div>

      {/* Upload Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-2xl p-12
          transition-all duration-300 cursor-pointer
          ${isDragging 
            ? 'border-[#4BE0C1] bg-[#4BE0C1]/5 shadow-lg shadow-[#4BE0C1]/20' 
            : 'border-slate-700 bg-[#010617]/50 hover:border-[#4BE0C1]/50 hover:bg-[#4BE0C1]/5'
          }
        `}
        onClick={handleBrowseClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept=".csv,.json,.xlsx,.xls"
          onChange={handleFileInputChange}
        />

        <div className="flex flex-col items-center text-center">
          {/* Upload Icon */}
          <div className={`
            w-16 h-16 rounded-2xl mb-6 flex items-center justify-center
            transition-all duration-300
            ${isDragging 
              ? 'bg-[#4BE0C1]/20 shadow-lg shadow-[#4BE0C1]/30' 
              : 'bg-gradient-to-br from-[#4BE0C1]/10 to-[#2C3BFF]/10'
            }
          `}>
            <CloudUpload className={`w-8 h-8 ${isDragging ? 'text-[#4BE0C1]' : 'text-slate-400'}`} />
          </div>

          {/* Upload Text */}
          <p className="text-slate-300 mb-2">
            {selectedFile ? selectedFile.name : 'Drag & drop your file here or browse'}
          </p>
          <p className="text-slate-500 text-sm mb-6">
            Supported formats: CSV, JSON, Excel
          </p>

          {/* Browse Button */}
          <Button
            className="bg-gradient-to-r from-[#4BE0C1] to-[#2C3BFF] hover:shadow-lg hover:shadow-[#4BE0C1]/30 text-white border-0 rounded-xl px-8 py-3 transition-all duration-300"
            onClick={(e) => {
              e.stopPropagation();
              handleBrowseClick();
            }}
          >
            Browse Files
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      {isUploading && (
        <div className="mt-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-400 text-sm">Uploading...</span>
            <span className="text-[#4BE0C1] text-sm">{uploadProgress}%</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#4BE0C1] to-[#2C3BFF] transition-all duration-300 shadow-lg shadow-[#4BE0C1]/50"
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Success Message */}
      {uploadSuccess && (
        <div className="mt-6 p-4 bg-[#4BE0C1]/10 border border-[#4BE0C1]/30 rounded-xl flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#4BE0C1]" />
          <span className="text-[#4BE0C1]">File uploaded successfully!</span>
        </div>
      )}
    </div>
  );
}
