"use client";

import React from "react";

export default function PartnershipsSection() {
  const partnerLogos = [
    {
      name: "Reliance Industries Limited",
      svg: (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#C59B27] flex items-center justify-center text-white font-serif text-sm font-bold">
            R
          </div>
          <div className="text-left">
            <div className="text-sm font-bold text-slate-800 leading-none">Reliance</div>
            <div className="text-[9px] text-slate-500 font-medium">Industries Limited</div>
          </div>
        </div>
      ),
    },
    {
      name: "HCL",
      svg: (
        <span className="text-2xl font-black italic tracking-tighter text-[#00529B]">
          HCL
        </span>
      ),
    },
    {
      name: "IBM",
      svg: (
        <span className="text-2xl font-extrabold tracking-wider text-[#052FAD] font-mono">
          IBM
        </span>
      ),
    },
    {
      name: "CRIF",
      svg: (
        <div className="text-left">
          <span className="text-xl font-black italic text-[#005B9E]">CRIF</span>
          <div className="text-[8px] text-slate-500 italic">Together to the next level</div>
        </div>
      ),
    },
    {
      name: "ADP",
      svg: (
        <span className="text-2xl font-black text-[#D0271D] tracking-tight">
          ADP
        </span>
      ),
    },
    {
      name: "BAYER",
      svg: (
        <div className="w-10 h-10 rounded-full border-2 border-[#0091DF] flex items-center justify-center font-bold text-[9px] text-[#0091DF] tracking-tighter leading-none p-1 text-center bg-white">
          BAYER
        </div>
      ),
    },
  ];

  return (
    <section id="clients" className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Proven <span className="text-[#2563EB]">Partnerships</span>
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600 font-medium">
            Successful Collaborations With the <span className="text-[#2563EB]">Industry&apos;s Best</span>
          </p>
        </div>

        {/* Logos Row */}
        <div className="flex flex-wrap items-center justify-center md:justify-between gap-8 lg:gap-12 py-4">
          {partnerLogos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center text-slate-800"
            >
              {logo.svg}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
