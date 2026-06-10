"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import UploadZone from "@/components/UploadZone";
import ResultCard from "@/components/ResultCard";
import ProgressBar from "@/components/ProgressBar";
import LoadingState from "@/components/LoadingState";
import { compressImage } from "@/lib/image";
import { toast } from "sonner";
import { Image as ImageIcon } from "lucide-react";

export default function ImageCompressorPage() {
  const [file, setFile] = useState<File | null>(null);
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFilesSelected = async (files: File[]) => {
    const selectedFile = files[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setIsProcessing(true);
    setProgress(0);

    try {
      const result = await compressImage(selectedFile, (p) => setProgress(p));
      setCompressedBlob(result);
      toast.success("Gambar berhasil dikompres!");
    } catch (error) {
      toast.error("Gagal mengompres gambar.");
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
    a.download = `ciutin_${file.name}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setFile(null);
    setCompressedBlob(null);
    setProgress(0);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow py-10 bg-background">
        <div className="container mx-auto px-4">
          <PageHeader 
            title="Kompres Gambar" 
            subtitle="Perkecil ukuran file gambar tanpa mengurangi kualitas secara signifikan. Cepat, gratis, dan aman."
          />

          {!file && (
            <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
              <UploadZone 
                onFilesSelected={handleFilesSelected}
                accept="image/jpeg, image/png, image/webp"
                subtitle="Mendukung format JPG, PNG, dan WEBP. Maksimal 20MB."
                maxSize={20}
                icon={<ImageIcon size={40} />}
              />
            </div>
          )}

          {isProcessing && (
            <div className="max-w-xl mx-auto bg-white p-12 rounded-3xl border border-border shadow-xl text-center">
              <LoadingState message="Sedang mengompres gambar Anda..." />
              <ProgressBar progress={progress} className="mt-8" />
            </div>
          )}

          {compressedBlob && file && !isProcessing && (
            <ResultCard 
              fileName={file.name}
              originalSize={file.size}
              compressedSize={compressedBlob.size}
              onDownload={handleDownload}
              onReset={handleReset}
            />
          )}
        </div>
      </main>

    </div>
  );
}
