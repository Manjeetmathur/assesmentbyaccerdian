"use client";

import React from "react";

export default function StatsSection() {
  const stats = [
    {
      id: 1,
      metric: "10K+",
      label: "Professionals Trained For Exceptional Career Success",
    },
    {
      id: 2,
      metric: "200+",
      label: "Sessions Delivered With Unmatched Learning Excellence",
    },
    {
      id: 3,
      metric: "5K+",
      label: "Active Learners Engaged In Dynamic Courses",
    },
  ];

  return (
    <section id="stats" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our <span className="text-[#2563EB]">Track Record</span>
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600 font-medium">
            The Numbers Behind <span className="text-[#2563EB]">Our Success</span>
          </p>
        </div>

        {/* 3 Stat Pill Cards with Dividers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {stats.map((item) => (
            <div key={item.id} className="flex flex-col items-center text-center px-4 py-4 md:py-0">
              <div className="inline-flex items-center justify-center px-6 py-2 rounded-md bg-[#E0ECFF] text-[#2563EB] text-xl font-bold mb-4">
                {item.metric}
              </div>
              <p className="text-slate-800 font-semibold text-base max-w-xs leading-snug">
                {item.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
