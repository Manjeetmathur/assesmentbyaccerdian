"use client";

import React from "react";
import { Lightbulb, Laptop, Settings } from "lucide-react";

interface CatFrameworkProps {
  onOpenEnquire?: () => void;
}

export default function CatFrameworkSection({ onOpenEnquire }: CatFrameworkProps) {
  const steps = [
    {
      title: "Concept",
      desc: "Foundational knowledge for deep subject understanding.",
      icon: Lightbulb,
    },
    {
      title: "Application",
      desc: "Practical implementation through real-world scenarios.",
      icon: Laptop,
    },
    {
      title: "Tools",
      desc: "Resources and techniques for effective skill mastery.",
      icon: Settings,
    },
  ];

  return (
    <section id="cat-framework" className="py-16 bg-[#F4F8FF] border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            The <span className="text-[#2563EB]">CAT Framework</span>
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600 font-medium">
            Our Proven Approach to <span className="text-[#2563EB]">Learning Excellence</span>
          </p>
        </div>

        {/* 3 Connected Circles Diagram matching image12.png */}
        <div className="relative max-w-4xl mx-auto py-8">
          
          {/* Curved connecting line */}
          <div className="hidden md:block absolute top-1/2 left-12 right-12 -translate-y-1/2 h-24 border-t-4 border-b-4 border-[#1D70F5] rounded-full pointer-events-none z-0 opacity-80" />

          {/* 3 Step Circles */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  onClick={onOpenEnquire}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  <div className="w-48 h-48 rounded-full border-4 border-[#1D70F5] bg-white flex flex-col items-center justify-center p-6 hover:border-[#1D4ED8] transition-colors duration-200">
                    <span className="text-[10px] font-bold text-[#1D70F5] bg-blue-50 px-2 py-0.5 rounded border border-blue-200 mb-2">
                      0{idx + 1}
                    </span>
                    <Icon className="w-8 h-8 text-[#1D70F5] mb-2 stroke-[1.75]" />
                    <h3 className="text-lg font-bold text-slate-900 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 font-normal leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
