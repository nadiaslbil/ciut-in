"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import UploadZone from "@/components/UploadZone";
import GradientButton from "@/components/GradientButton";
import LoadingState from "@/components/LoadingState";
import { removeBg } from "@/lib/remove-bg";
import { toast } from "sonner";
import { Scissors, Download, RefreshCw } from "lucide-react";

export default function RemoveBackgroundPage() {
  const [file, setFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [processedUrl, setProcessedUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleFilesSelected = async (files: File[]) => {
    const selectedFile = files[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setOriginalUrl(URL.createObjectURL(selectedFile));
    setIsProcessing(true);
    setStatusMessage("Menyiapkan pemroses gambar...");

    try {
      const resultBlob = await removeBg(selectedFile, (msg) => setStatusMessage(msg));
      setProcessedUrl(URL.createObjectURL(resultBlob));
      toast.success("Latar belakang berhasil dihapus!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Gagal menghapus latar belakang.");
      setFile(null);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!processedUrl || !file) return;
    const a = document.createElement("a");
    a.href = processedUrl;
    a.download = `ciutin-nobg_${file.name.split('.')[0]}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleReset = () => {
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    if (processedUrl) URL.revokeObjectURL(processedUrl);
    setFile(null);
    setOriginalUrl(null);
    setProcessedUrl(null);
    setStatusMessage("");
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow py-10 bg-background">
        <div className="container mx-auto px-4">
          <PageHeader 
            title="Hapus Latar Belakang" 
            subtitle="Pisahkan objek dari latar belakang secara otomatis dan dapatkan hasil transparan yang siap digunakan."
          />

          {!file && (
            <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
              <UploadZone 
                onFilesSelected={handleFilesSelected}
                accept="image/*"
                subtitle="Hasil PNG berkualitas tinggi dengan latar belakang transparan. Semua proses dilakukan di browser Anda."
                icon={<Scissors size={40} />}
              />
            </div>
          )}

          {isProcessing && (
            <div className="max-w-xl mx-auto bg-white p-12 rounded-3xl border border-border shadow-xl">
              <LoadingState message={statusMessage || "Sedang memproses..."} />
            </div>
          )}

          {processedUrl && originalUrl && !isProcessing && (
            <div className="max-w-5xl mx-auto animate-in fade-in zoom-in duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="bg-white p-4 rounded-3xl border border-border shadow-sm">
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4">Original</p>
                  <div className="aspect-square rounded-2xl overflow-hidden bg-muted flex items-center justify-center">
                    <img src={originalUrl} alt="Original" className="max-w-full max-h-full object-contain" />
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-3xl border border-border shadow-sm">
                  <p className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Hasil (Transparan)</p>
                  <div className="aspect-square rounded-2xl overflow-hidden checkerboard flex items-center justify-center">
                    <img src={processedUrl} alt="Latar Belakang Terhapus" className="max-w-full max-h-full object-contain" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:row justify-center gap-4">
                <GradientButton onClick={handleDownload} className="flex items-center justify-center gap-2 px-12">
                  <Download size={20} />
                  Unduh PNG
                </GradientButton>
                <GradientButton variant="outline" onClick={handleReset} className="flex items-center justify-center gap-2 px-12">
                  <RefreshCw size={20} />
                  Hapus Gambar Lain
                </GradientButton>
              </div>
            </div>
          )}
        </div>
      </main>

      <style jsx global>{`
        .checkerboard {
          background-image: linear-gradient(45deg, #f0f0f0 25%, transparent 25%),
            linear-gradient(-45deg, #f0f0f0 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, #f0f0f0 75%),
            linear-gradient(-45deg, transparent 75%, #f0f0f0 75%);
          background-size: 20px 20px;
          background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
          background-color: white;
        }
      `}</style>
    </div>
  );
}
