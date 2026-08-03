"use client";

import React from "react";
import { MonitorCheck, MonitorX, GraduationCap, Briefcase } from "lucide-react";

interface WhoShouldJoinProps {
  onOpenEnquire?: () => void;
}

export default function WhoShouldJoinSection({ onOpenEnquire }: WhoShouldJoinProps) {
  const roles = [
    {
      icon: MonitorCheck,
      title: "Tech Professionals",
      desc: "Enhance expertise, embrace tech, drive innovation.",
    },
    {
      icon: MonitorX,
      title: "Non-Tech Professionals",
      desc: "Adapt digitally, collaborate in tech environments.",
    },
    {
      icon: GraduationCap,
      title: "Emerging Professionals",
      desc: "Develop powerful skills for rapid career growth.",
    },
    {
      icon: Briefcase,
      title: "Senior Professionals",
      desc: "Strengthen leadership, enhance strategic decisions.",
    },
  ];

  return (
    <section className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Blue Main Card */}
        <div className="rounded-md bg-[#1D70F5] text-white p-8 sm:p-12 lg:p-14 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content Area */}
            <div className="lg:col-span-5 space-y-6">
              <div className="text-sm font-semibold text-blue-100 uppercase tracking-wider">
                Who Should Join?
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight font-sans">
                Strategic Skill Enhancement
              </h2>

              {/* People cutout */}
              <div className="pt-4 flex items-end">
                <img
                  src="/hero-person.png"
                  alt="Professionals"
                  className="w-full max-w-xs h-64 object-cover object-left-top rounded-md"
                />
              </div>
            </div>

            {/* Right 4 Grid Blocks */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {roles.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-md bg-white/10 border border-white/20 hover:bg-white/15 transition-colors duration-200 cursor-pointer space-y-3"
                    onClick={onOpenEnquire}
                  >
                    <div className="w-10 h-10 rounded-md bg-white/15 flex items-center justify-center text-white border border-white/20">
                      <Icon className="w-5 h-5 stroke-[1.75]" />
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-blue-100 font-normal leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
