"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenEnquire?: () => void;
  onOpenSubmissions?: () => void;
}

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "Stats", href: "#stats" },
  { name: "Clients", href: "#clients" },
  { name: "Accredian Edge", href: "#accredian-edge" },
  { name: "CAT", href: "#cat-framework" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "FAQs", href: "#faqs" },
  { name: "Testimonials", href: "#testimonials" },
];

export default function Navbar({ onOpenEnquire }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200/80 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo matching top screenshot */}
        <a href="#home" className="flex items-center gap-2">
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tight text-[#1A73E8] font-sans">
              accredian
            </span>
            <span className="text-[10px] text-slate-500 font-medium tracking-wide font-sans">
              credentials that matter
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold transition-all py-1 ${
                  isActive
                    ? "text-[#1A73E8] border-b-2 border-[#1A73E8]"
                    : "text-slate-700 hover:text-[#1A73E8]"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <div className="lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-[#1A73E8]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-slate-700 hover:text-[#1A73E8]"
            >
              {link.name}
            </a>
          ))}
          {onOpenEnquire && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnquire();
              }}
              className="w-full mt-3 py-2.5 bg-[#1A73E8] text-white font-bold text-sm rounded-md"
            >
              Enquire Now
            </button>
          )}
        </div>
      )}
    </header>
  );
}
