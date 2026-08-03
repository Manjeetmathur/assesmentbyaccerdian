"use client";

import React from "react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      quote:
        '"We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process."',
      logo: (
        <span className="text-2xl font-black text-[#D0271D] tracking-tight">
          ADP
        </span>
      ),
    },
    {
      id: 2,
      quote:
        '"Accredian\'s commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way."',
      logo: (
        <div className="w-10 h-10 rounded-full border-2 border-[#0091DF] flex items-center justify-center font-bold text-[9px] text-[#0091DF] tracking-tighter leading-none p-1 text-center bg-white">
          BAYER
        </div>
      ),
    },
  ];

  return (
    <section id="testimonials" className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Testimonials from <span className="text-[#2563EB]">Our Partners</span>
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600 font-medium">
            What <span className="text-[#2563EB]">Our Clients</span> Are Saying
          </p>
        </div>

        {/* 2 Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-md bg-white border border-slate-200 flex flex-col justify-between"
            >
              <div>
                <div className="mb-6">{item.logo}</div>
                <p className="text-slate-600 text-sm leading-relaxed font-normal">
                  {item.quote}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots matching image4.png */}
        <div className="flex items-center justify-center gap-2 mt-8">
          <div className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
          <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        </div>

      </div>
    </section>
  );
}
