"use client";

import React from "react";
import { Lightbulb, Cpu, Users, BarChart2, Settings, Globe, Wallet } from "lucide-react";

interface DomainExpertiseProps {
  onOpenEnquire?: () => void;
}

export default function DomainExpertiseSection({ onOpenEnquire }: DomainExpertiseProps) {
  const domainsRow1 = [
    { title: "Product & Innovation Hub", icon: Lightbulb },
    { title: "Gen-AI Mastery", icon: Cpu },
    { title: "Leadership Elevation", icon: Users },
  ];

  const domainsRow2 = [
    { title: "Tech & Data Insights", icon: BarChart2 },
    { title: "Operations Excellence", icon: Settings },
    { title: "Digital Enterprise", icon: Globe },
  ];

  const domainsRow3 = [
    { title: "Fintech Innovation Lab", icon: Wallet },
  ];

  return (
    <section id="domain-expertise" className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our <span className="text-[#2563EB]">Domain Expertise</span>
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600 font-medium">
            <span className="text-[#2563EB]">Specialized Programs</span> Designed to Fuel Innovation
          </p>
        </div>

        {/* 7 Domain Cards Grid matching image2.png */}
        <div className="space-y-6 max-w-5xl mx-auto">
          
          {/* Row 1: 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {domainsRow1.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  onClick={onOpenEnquire}
                  className="p-8 bg-white border border-slate-200 hover:border-[#2563EB] transition-colors duration-200 cursor-pointer flex flex-col items-center justify-center text-center group"
                >
                  <Icon className="w-9 h-9 text-[#2563EB] mb-4 stroke-[1.75] group-hover:scale-105 transition-transform duration-200" />
                  <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-[#2563EB] transition-colors duration-200">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>

          {/* Row 2: 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {domainsRow2.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  onClick={onOpenEnquire}
                  className="p-8 bg-white border border-slate-200 hover:border-[#2563EB] transition-colors duration-200 cursor-pointer flex flex-col items-center justify-center text-center group"
                >
                  <Icon className="w-9 h-9 text-[#2563EB] mb-4 stroke-[1.75] group-hover:scale-105 transition-transform duration-200" />
                  <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-[#2563EB] transition-colors duration-200">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>

          {/* Row 3: 1 centered card */}
          <div className="flex justify-center">
            {domainsRow3.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  onClick={onOpenEnquire}
                  className="w-full md:w-1/3 p-8 bg-white border border-slate-200 hover:border-[#2563EB] transition-colors duration-200 cursor-pointer flex flex-col items-center justify-center text-center group"
                >
                  <Icon className="w-9 h-9 text-[#2563EB] mb-4 stroke-[1.75] group-hover:scale-105 transition-transform duration-200" />
                  <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-[#2563EB] transition-colors duration-200">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
