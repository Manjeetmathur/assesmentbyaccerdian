"use client";

import React from "react";

interface CourseSegmentationProps {
  onOpenEnquire?: () => void;
}

export default function CourseSegmentationSection({ onOpenEnquire }: CourseSegmentationProps) {
  const cards = [
    {
      title: "Program Specific",
      items: "Certificate, Executive, Post Graduate Certificate",
      gradient: "from-amber-700 via-orange-800 to-amber-950",
      imageText: "P",
    },
    {
      title: "Industry Specific",
      items: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
      gradient: "from-purple-900 via-indigo-900 to-blue-950",
      imageText: "I",
    },
    {
      title: "Topic Specific",
      items: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
      gradient: "from-blue-800 via-cyan-900 to-slate-950",
      imageText: "T",
    },
    {
      title: "Level Specific",
      items: "Senior Leadership, Mid-Career Professionals, Freshers",
      gradient: "from-slate-800 via-slate-900 to-zinc-950",
      imageText: "L",
    },
  ];

  return (
    <section className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Tailored <span className="text-[#2563EB]">Course Segmentation</span>
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600 font-medium">
            Explore <span className="text-[#2563EB]">Custom-fit Courses</span> Designed to Address Every Professional Focus
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              onClick={onOpenEnquire}
              className="rounded-md bg-white border border-slate-200 overflow-hidden flex flex-col cursor-pointer hover:border-[#2563EB] transition-colors"
            >
              {/* Card Header Illustration */}
              <div className="h-36 w-full bg-slate-900 flex items-center justify-center relative">
                <span className="text-4xl font-bold text-white/40 tracking-wider">
                  {card.imageText}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 text-center flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#2563EB] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    {card.items}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
