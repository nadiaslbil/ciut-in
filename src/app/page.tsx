"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Processing Tools</h2>
              <p className="text-lg text-muted-foreground">Everything you need to optimize your files in one place, powered by local AI.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <ToolCard 
                title="Compress Image"
                description="Reduce image size while maintaining visual quality. Supports JPG, PNG, and WEBP."
                href="/image-compressor"
                icon={ImageIcon}
              />
              <ToolCard 
                title="Remove Background"
                description="Remove backgrounds automatically with AI. Get high-quality transparent PNGs in seconds."
                href="/remove-background"
                icon={Scissors}
              />
              <ToolCard 
                title="Compress PDF"
                description="Reduce PDF file size quickly and easily for easier sharing and faster uploads."
                href="/pdf-compressor"
                icon={FileText}
              />
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
