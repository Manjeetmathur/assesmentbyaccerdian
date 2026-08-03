"use client";

import React from "react";
import { Headset, ChevronRight } from "lucide-react";

interface LeadCtaBannerProps {
  onOpenEnquire?: () => void;
}

export default function LeadCtaBanner({ onOpenEnquire }: LeadCtaBannerProps) {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Blue CTA Container Card */}
        <div className="rounded-md bg-[#1D70F5] text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          
          {/* Left Icon + Text */}
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-14 h-14 rounded-md bg-white/15 flex items-center justify-center text-white border border-white/20 flex-shrink-0">
              <Headset className="w-8 h-8 stroke-[2]" />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug font-sans">
                Want to Learn More About Our Training Solutions?
              </h2>
              <p className="text-sm sm:text-base text-blue-100 font-medium mt-1">
                Get Expert Guidance for Your Team&apos;s Success!
              </p>
            </div>
          </div>

          {/* Right Button */}
          <div className="relative z-10 flex-shrink-0">
            <button
              onClick={onOpenEnquire}
              className="px-6 py-3 bg-white text-[#1D70F5] hover:bg-blue-50 font-bold text-base rounded-md transition-colors inline-flex items-center gap-1.5"
            >
              <span>Contact Us</span>
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
