"use client";

import { useState, useRef, useCallback } from "react";
import { Upload, File, X, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface UploadZoneProps {
  onFilesSelected: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // in MB
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

export default function UploadZone({
  onFilesSelected,
  accept = "image/*",
  multiple = true,
  maxSize = 10,
  title = "Tarik dan lepas file di sini",
  subtitle = "Mendukung format JPG, PNG, WEBP, dan PDF",
  icon = <Upload size={40} />,
}: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const validateFiles = (files: FileList | null): File[] => {
    if (!files) return [];
    const validFiles: File[] = [];
    
    Array.from(files).forEach((file) => {
      // Basic size validation
      if (file.size > maxSize * 1024 * 1024) {
        alert(`File ${file.name} terlalu besar. Batas maksimal adalah ${maxSize}MB.`);
        return;
      }
      validFiles.push(file);
    });

    return validFiles;
  };

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const files = validateFiles(e.dataTransfer.files);
      if (files.length > 0) {
        onFilesSelected(files);
      }
    },
    [onFilesSelected, maxSize]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = validateFiles(e.target.files);
    if (files.length > 0) {
      onFilesSelected(files);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "relative w-full border-2 border-dashed rounded-3xl p-12 flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer",
        isDragging
          ? "border-primary bg-primary/5 scale-[1.01]"
          : "border-border hover:border-primary/50 hover:bg-primary/5"
      )}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept={accept}
        multiple={multiple}
        className="hidden"
      />
      
      <div className={cn(
        "w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-transform duration-500",
        isDragging ? "bg-primary text-white scale-110" : "bg-primary/10 text-primary group-hover:scale-110"
      )}>
        {icon}
      </div>

      <h3 className="text-xl font-bold mb-2 text-foreground">
        {title}
      </h3>
      <p className="text-muted-foreground text-center max-w-sm">
        {subtitle}
      </p>

      <div className="mt-8 px-6 py-2 bg-white border border-border rounded-full text-sm font-semibold shadow-sm group-hover:shadow-md transition-shadow">
        Pilih File
      </div>
      
      <div className="absolute inset-0 rounded-3xl pointer-events-none border-0 group-hover:border-2 border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}
