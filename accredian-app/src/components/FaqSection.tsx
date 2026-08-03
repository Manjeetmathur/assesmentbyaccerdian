"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqSectionProps {
  onOpenEnquire?: () => void;
}

export default function FaqSection({ onOpenEnquire }: FaqSectionProps) {
  const [activeCategory, setActiveCategory] = useState<"course" | "delivery" | "misc">("course");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = [
    { id: "course", label: "About the Course" },
    { id: "delivery", label: "About the Delivery" },
    { id: "misc", label: "Miscellaneous" },
  ];

  const faqs: Record<string, { question: string; answer: string }[]> = {
    course: [
      {
        question: "What types of corporate training programs does Accredian offer?",
        answer: "Accredian offers specialized corporate training across Product Management, Generative AI, Tech & Data Science, Leadership, Operations, and Fintech.",
      },
      {
        question: "What domain specializations are available?",
        answer: "Specializations include Gen-AI & LLMs, BigQuery Data Engineering, Cloud Architecture, Agile Product Management, and Executive Leadership.",
      },
    ],
    delivery: [
      {
        question: "Are sessions delivered live or self-paced?",
        answer: "We offer flexible delivery options including Virtual Instructor-Led Training (VILT), weekend bootcamps, and modular blended learning.",
      },
      {
        question: "How do you track learner progress?",
        answer: "We provide baseline skill diagnostics, weekly project reviews, and post-program competency evaluation reports.",
      },
    ],
    misc: [
      {
        question: "What is the cohort onboarding timeline?",
        answer: "Standard tracks launch within 7 to 10 days, while custom co-created enterprise paths take 2 to 3 weeks.",
      },
      {
        question: "How can our enterprise get a custom quote?",
        answer: "Click 'Enquire Now' to get in touch with our enterprise learning advisors.",
      },
    ],
  };

  const currentFaqs = faqs[activeCategory];

  return (
    <section id="faqs" className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked <span className="text-[#2563EB]">Questions</span>
          </h2>
        </div>

        {/* Layout matching image9.png: Left Tabs, Right Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-start">
          
          {/* Left Vertical Tab Buttons */}
          <div className="lg:col-span-4 space-y-4">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id as "course" | "delivery" | "misc");
                    setOpenIndex(null);
                  }}
                  className={`w-full text-center px-6 py-4 rounded-md text-base font-bold transition-colors ${
                    isActive
                      ? "bg-white text-[#2563EB] border-2 border-[#2563EB]"
                      : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Right Accordion Items */}
          <div className="lg:col-span-8 space-y-4">
            {currentFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="border-b border-slate-200 pb-3">
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left py-2 font-bold text-slate-900 text-base hover:text-[#2563EB] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? "rotate-180 text-[#2563EB]" : ""}`} />
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-sm text-slate-600 font-medium leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

        </div>

        {/* Center Enquire Now Button */}
        <div className="text-center mt-12">
          <button
            onClick={onOpenEnquire}
            className="px-8 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-base rounded-md transition-colors"
          >
            Enquire Now
          </button>
        </div>

      </div>
    </section>
  );
}
