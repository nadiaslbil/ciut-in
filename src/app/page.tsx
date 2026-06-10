"use client";

import Navbar from "@/components/Navbar";
import ToolCard from "@/components/ToolCard";
import GradientButton from "@/components/GradientButton";
import { Scissors, Image as ImageIcon, FileText, Zap, Shield, Rocket, Globe } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { prefetchRemoveBgModel } from "@/lib/prefetch";

export default function Home() {
  useEffect(() => {
    // Start pre-fetching the model when the user lands on the homepage
    prefetchRemoveBgModel();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main>
        {/* Tools Section */}
        <section id="tools" className="py-14 bg-white border-y border-border">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Pilihan Alat Optimasi</h2>
              <p className="text-lg text-muted-foreground">Berbagai alat praktis untuk memperkecil ukuran file dan mengolah gambar secara cepat langsung dari browser.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <ToolCard 
                title="Kompres Gambar"
                description="Perkecil ukuran file JPG, PNG, dan WEBP tanpa mengurangi kualitas visual secara signifikan."
                href="/image-compressor"
                icon={ImageIcon}
              />
              <ToolCard 
                title="Hapus Latar Belakang"
                description="Pisahkan objek dari latar belakang secara otomatis dan dapatkan hasil transparan yang siap digunakan."
                href="/remove-background"
                icon={Scissors}
              />
              <ToolCard 
                title="Kompres PDF"
                description="Kurangi ukuran file PDF agar lebih mudah dibagikan, diunggah, dan disimpan."
                href="/pdf-compressor"
                icon={FileText}
              />
            </div>
          </div>
        </section>
      </main>
      
    </div>
  );
}
