"use client";

import { Download, RefreshCw, CheckCircle2, FileText, ImageIcon } from "lucide-react";
import GradientButton from "./GradientButton";
import StatCard from "./StatCard";
import { formatBytes } from "@/lib/utils";

interface ResultCardProps {
  originalSize: number;
  compressedSize: number;
  fileName: string;
  onDownload: () => void;
  onReset: () => void;
  isImage?: boolean;
}

export default function ResultCard({
  originalSize,
  compressedSize,
  fileName,
  onDownload,
  onReset,
  isImage = true,
}: ResultCardProps) {
  const savedPercentage = Math.round(((originalSize - compressedSize) / originalSize) * 100);

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl border border-border shadow-xl overflow-hidden animate-in fade-in zoom-in duration-500">
      <div className="p-8 border-b border-border bg-success/5 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center text-success">
          <CheckCircle2 size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-foreground">Optimization Complete!</h3>
          <p className="text-muted-foreground text-sm">Your file is ready for download.</p>
        </div>
      </div>

      <div className="p-8">
        <div className="flex items-center gap-4 mb-8 p-4 bg-muted/30 rounded-2xl border border-border">
          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm">
            {isImage ? <ImageIcon size={20} /> : <FileText size={20} />}
          </div>
          <div className="overflow-hidden">
            <p className="font-semibold text-foreground truncate">{fileName}</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Successfully Compressed</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <StatCard label="Original Size" value={formatBytes(originalSize)} />
          <StatCard label="Optimized Size" value={formatBytes(compressedSize)} />
          <StatCard 
            label="Savings" 
            value={`${savedPercentage}%`} 
            className="bg-primary/5 border-primary/20"
          />
        </div>

        <div className="flex flex-col sm:row gap-4">
          <GradientButton onClick={onDownload} className="flex-grow flex items-center justify-center gap-2">
            <Download size={20} />
            Download Optimized File
          </GradientButton>
          <GradientButton variant="outline" onClick={onReset} className="flex items-center justify-center gap-2">
            <RefreshCw size={20} />
            Try Another
          </GradientButton>
        </div>
      </div>
    </div>
  );
}
