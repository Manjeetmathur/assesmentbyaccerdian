"use client";

import React from "react";
import { Lightbulb, UserCheck, RefreshCw, Cpu, Maximize2, Target, Package } from "lucide-react";

export default function AccredianEdgeSection() {
  const steps = [
    {
      id: 1,
      title: "Tailored Solutions",
      desc: "Programs customized to your organization's goals and challenges.",
      icon: Lightbulb,
      position: "top",
      bgColor: "bg-[#00B4D8]",
    },
    {
      id: 2,
      title: "Expert Guidance",
      desc: "Learn from industry leaders with real-world success.",
      icon: UserCheck,
      position: "bottom",
      bgColor: "bg-[#2563EB]",
    },
    {
      id: 3,
      title: "Innovative Framework",
      desc: "Proprietary methods for impactful, application-driven results.",
      icon: RefreshCw,
      position: "top",
      bgColor: "bg-[#1D4ED8]",
    },
    {
      id: 4,
      title: "Advanced Technology",
      desc: "State-of-the-art LMS for seamless learning experiences.",
      icon: Cpu,
      position: "bottom",
      bgColor: "bg-[#2563EB]",
    },
    {
      id: 5,
      title: "Diverse Offerings",
      desc: "Courses across industries, skill levels, and emerging fields.",
      icon: Maximize2,
      position: "top",
      bgColor: "bg-[#005B9E]",
    },
    {
      id: 6,
      title: "Proven Impact",
      desc: "Trusted by leading organizations for measurable ROI.",
      icon: Target,
      position: "bottom",
      bgColor: "bg-[#0A369D]",
    },
    {
      id: 7,
      title: "Flexible Delivery",
      desc: "Online and offline options tailored to your needs.",
      icon: Package,
      position: "top",
      bgColor: "bg-[#1E3A8A]",
    },
  ];

  return (
    <section id="accredian-edge" className="py-16 bg-white overflow-x-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-[900px]">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            The <span className="text-[#2563EB]">Accredian Edge</span>
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600 font-medium">
            Key Aspects of <span className="text-[#2563EB]">Our Strategic Training</span>
          </p>
        </div>

        {/* 7 Circle Nodes Diagram matching image3.png */}
        <div className="relative py-12">
          
          {/* Dashed background curve */}
          <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 h-1 border-t-2 border-dashed border-slate-300 pointer-events-none z-0" />

          {/* Nodes Row */}
          <div className="relative z-10 grid grid-cols-7 gap-4 items-center">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isTop = step.position === "top";

              return (
                <div key={step.id} className="flex flex-col items-center text-center relative group">
                  
                  {/* Top Text (for top nodes) */}
                  {isTop ? (
                    <div className="mb-6 h-28 flex flex-col justify-end items-center">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold text-[#2563EB] bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">
                          0{idx + 1}
                        </span>
                        <h3 className="text-xs font-bold text-slate-900 leading-tight">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-snug max-w-[120px]">
                        {step.desc}
                      </p>
                      {/* Vertical connector line */}
                      <div className="w-0.5 h-6 bg-[#2563EB]/40 mt-2" />
                    </div>
                  ) : (
                    <div className="h-28" />
                  )}

                  {/* Circular Badge Icon */}
                  <div className="relative flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full border border-slate-300 flex items-center justify-center p-1 bg-white group-hover:border-[#2563EB] transition-colors duration-200">
                      <div className={`w-12 h-12 rounded-full ${step.bgColor} text-white flex items-center justify-center`}>
                        <Icon className="w-5 h-5 stroke-[2]" />
                      </div>
                    </div>
                  </div>

                  {/* Bottom Text (for bottom nodes) */}
                  {!isTop ? (
                    <div className="mt-6 h-28 flex flex-col justify-start items-center">
                      {/* Vertical connector line */}
                      <div className="w-0.5 h-6 bg-[#2563EB]/40 mb-2" />
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold text-[#2563EB] bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">
                          0{idx + 1}
                        </span>
                        <h3 className="text-xs font-bold text-slate-900 leading-tight">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-snug max-w-[120px]">
                        {step.desc}
                      </p>
                    </div>
                  ) : (
                    <div className="h-28" />
                  )}

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
