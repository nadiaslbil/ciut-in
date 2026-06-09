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
        {/* Hero Section */}
        <section className="pt-20 pb-32 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm mb-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <Zap size={14} fill="currentColor" />
                  <span>100% Free & Browser-Based</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground mb-6 leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700">
                  Compress, Clean & <span className="text-primary">Optimize</span> Files Instantly
                </h1>
                <p className="text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-900">
                  Free tools to compress images, remove backgrounds, and optimize PDF files directly in your browser. No registration required.
                </p>
                <div className="flex flex-col sm:row items-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000">
                  <Link href="/image-compressor">
                    <GradientButton className="w-full sm:w-auto px-10">
                      Compress Image
                    </GradientButton>
                  </Link>
                  <Link href="#tools">
                    <GradientButton variant="outline" className="w-full sm:w-auto px-10">
                      Explore Tools
                    </GradientButton>
                  </Link>
                </div>
              </div>
              
              <div className="flex-1 relative animate-in fade-in zoom-in duration-1000">
                <div className="relative z-10 bg-white p-4 rounded-[2.5rem] shadow-2xl border border-border">
                  <div className="bg-muted/30 rounded-[2rem] p-8 aspect-[4/3] flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="w-24 h-24 rounded-2xl gradient-purple flex items-center justify-center text-white shadow-xl rotate-3">
                        <ImageIcon size={40} />
                      </div>
                      <div className="w-24 h-24 rounded-2xl bg-success flex items-center justify-center text-white shadow-xl -rotate-6">
                        <FileText size={40} />
                      </div>
                      <div className="w-24 h-24 rounded-2xl bg-secondary flex items-center justify-center text-primary shadow-xl -rotate-12 translate-x-8">
                        <Scissors size={40} />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Decorative Blobs */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full blur-3xl -z-10" />
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/20 rounded-full blur-2xl -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* Tools Section */}
        <section id="tools" className="py-24 bg-white border-y border-border">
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

        {/* Features Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex-shrink-0 flex items-center justify-center text-primary">
                  <Shield size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Privacy First</h3>
                  <p className="text-muted-foreground leading-relaxed">Your files never leave your computer. All processing happens locally in your browser.</p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex-shrink-0 flex items-center justify-center text-primary">
                  <Globe size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">100% Free</h3>
                  <p className="text-muted-foreground leading-relaxed">No subscriptions, no hidden fees, and no limits on file usage or count.</p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex-shrink-0 flex items-center justify-center text-primary">
                  <Rocket size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Fast Processing</h3>
                  <p className="text-muted-foreground leading-relaxed">Powered by modern browser APIs and AI to provide near-instant results.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
