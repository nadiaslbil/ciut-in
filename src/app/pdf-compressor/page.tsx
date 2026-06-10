"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import UploadZone from "@/components/UploadZone";
import ResultCard from "@/components/ResultCard";
import LoadingState from "@/components/LoadingState";
import { compressPdf } from "@/lib/pdf";
import { toast } from "sonner";
import { FileText } from "lucide-react";

export default function PdfCompressorPage() {
  const [file, setFile] = useState<File | null>(null);
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFilesSelected = async (files: File[]) => {
    const selectedFile = files[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setIsProcessing(true);

    try {
      const result = await compressPdf(selectedFile);
      setCompressedBlob(result);
      toast.success("PDF berhasil dioptimalkan!");
    } catch (error) {
      toast.error("Gagal mengoptimalkan PDF.");
      setFile(null);
    } finally {
      setIsProcessing(false);
    }
    };

    const handleDownload = () => {
    if (!compressedBlob || !file) return;
    const url = URL.createObjectURL(compressedBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ciutin-opt_${file.name}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    };

    const handleReset = () => {
    setFile(null);
    setCompressedBlob(null);
    };

    return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow py-10 bg-background">
        <div className="container mx-auto px-4">
          <PageHeader 
            title="Kompres PDF" 
            subtitle="Kurangi ukuran file PDF dengan tetap menjaga kualitas dokumen agar lebih mudah dibagikan."
          />

          {!file && (
            <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
              <UploadZone 
                onFilesSelected={handleFilesSelected}
                accept="application/pdf"
                subtitle="Mendukung file PDF hingga 50MB."
                maxSize={50}
                icon={<FileText size={40} />}
              />
            </div>
          )}

          {isProcessing && (
            <div className="max-w-xl mx-auto bg-white p-12 rounded-3xl border border-border shadow-xl text-center">
              <LoadingState message="Sedang mengoptimalkan PDF Anda..." />
            </div>
          )}


          {compressedBlob && file && !isProcessing && (
            <ResultCard 
              fileName={file.name}
              originalSize={file.size}
              compressedSize={compressedBlob.size}
              onDownload={handleDownload}
              onReset={handleReset}
              isImage={false}
            />
          )}
        </div>
      </main>

    </div>
  );
}
