"use client";

import React from "react";
import { Check } from "lucide-react";

interface HeroSectionProps {
  onOpenEnquire: () => void;
}

export default function HeroSection({ onOpenEnquire }: HeroSectionProps) {
  return (
    <section id="home" className="pt-28 pb-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Card */}
        <div className="relative overflow-hidden bg-[#EAF3FF] p-8 sm:p-12 lg:p-14 border border-blue-200/50 animate-fade-in-up">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content Area */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-7 z-10">
              
              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold text-slate-900 leading-[1.12] tracking-tight">
                Next-Gen <span className="text-[#2563EB]">Expertise</span>
                <br />
                For Your <span className="text-[#2563EB]">Enterprise</span>
              </h1>

              {/* Sub-heading text */}
              <p className="text-slate-700 text-base sm:text-lg font-medium leading-relaxed max-w-lg">
                Cultivate high-performance teams through expert learning.
              </p>

              {/* Checkmark badges in single row */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1">
                <div className="flex items-center gap-2 text-slate-800 text-sm font-semibold">
                  <div className="w-5 h-5 rounded-full border border-emerald-600 text-emerald-600 flex items-center justify-center bg-white flex-shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>Tailored Solutions</span>
                </div>

                <div className="flex items-center gap-2 text-slate-800 text-sm font-semibold">
                  <div className="w-5 h-5 rounded-full border border-emerald-600 text-emerald-600 flex items-center justify-center bg-white flex-shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>Industry Insights</span>
                </div>

                <div className="flex items-center gap-2 text-slate-800 text-sm font-semibold">
                  <div className="w-5 h-5 rounded-full border border-emerald-600 text-emerald-600 flex items-center justify-center bg-white flex-shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>Expert Guidance</span>
                </div>
              </div>

              {/* Enquire Now CTA Button */}
              <div className="pt-3">
                <button
                  onClick={onOpenEnquire}
                  className="px-8 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-base transition-colors duration-200"
                >
                  Enquire Now
                </button>
              </div>

            </div>

            {/* Right Side Visual - Business Professionals */}
            <div className="lg:col-span-5 relative flex items-end justify-center lg:justify-end min-h-[300px] sm:min-h-[360px]">
              <div className="relative w-full max-w-lg flex items-end justify-center lg:justify-end overflow-hidden">
                <img
                  src="/hero-person.png"
                  alt="Accredian Experts"
                  className="w-full sm:h-[420px] object-cover object-[82%_20%] scale-125 lg:scale-135 origin-bottom-right"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
