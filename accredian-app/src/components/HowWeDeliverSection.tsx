"use client";

import React from "react";
import { TrendingUp, Presentation, Tv } from "lucide-react";

interface HowWeDeliverProps {
  onOpenEnquire?: () => void;
}

export default function HowWeDeliverSection({ onOpenEnquire }: HowWeDeliverProps) {
  const steps = [
    {
      num: 1,
      title: "Skill Gap Analysis",
      desc: "Assess team skill gaps and developmental needs.",
      icon: TrendingUp,
    },
    {
      num: 2,
      title: "Customized Training Plan",
      desc: "Create a tailored roadmap addressing organizational goals.",
      icon: Presentation,
    },
    {
      num: 3,
      title: "Flexible Program Delivery",
      desc: "Deliver adaptable programs aligned with industry and organizational needs.",
      icon: Tv,
    },
  ];

  return (
    <section id="how-it-works" className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How We <span className="text-[#2563EB]">Deliver Results</span> That Matter?
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600 font-medium">
            A Structured Three-Step Approach to <span className="text-[#2563EB]">Skill Development</span>
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                onClick={onOpenEnquire}
                className="relative bg-[#EFF6FF]/80 border border-blue-200/70 p-8 pt-10 text-center flex flex-col items-center cursor-pointer hover:border-[#2563EB] hover:bg-[#EFF6FF] transition-all duration-200 group"
              >
                {/* Number Badge at Top Left */}
                <div className="absolute top-4 left-4 w-7 h-7 rounded-full border border-[#2563EB] bg-white text-[#2563EB] text-xs font-bold flex items-center justify-center">
                  0{item.num}
                </div>

                {/* Central Blue Icon Circle */}
                <div className="w-14 h-14 rounded-full bg-[#2563EB] text-white flex items-center justify-center mb-5 group-hover:bg-[#1D4ED8] transition-colors duration-200">
                  <Icon className="w-7 h-7 stroke-[1.75]" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#2563EB] transition-colors duration-200">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-600 font-medium leading-relaxed max-w-xs">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
