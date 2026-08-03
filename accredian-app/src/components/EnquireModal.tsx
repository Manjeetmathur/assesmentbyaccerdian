"use client";

import React, { useState } from "react";
import { X, CheckCircle2, Loader2, Building, Mail, User, Phone, MapPin } from "lucide-react";

interface EnquireModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EnquireModal({ isOpen, onClose }: EnquireModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    company: "",
    domain: "Gen-AI Mastery",
    candidates: "15",
    deliveryMode: "Live Virtual (VILT)",
    location: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const fullPhone = `${formData.countryCode} ${formData.phone}`;
      const response = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: fullPhone,
          company: formData.company,
          domain: formData.domain,
          candidates: formData.candidates,
          deliveryMode: formData.deliveryMode,
          location: formData.location,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccessMessage(data.message);
        setTimeout(() => {
          setSuccessMessage(null);
          onClose();
          setFormData({
            name: "",
            email: "",
            countryCode: "+91",
            phone: "",
            company: "",
            domain: "Gen-AI Mastery",
            candidates: "15",
            deliveryMode: "Live Virtual (VILT)",
            location: "",
          });
        }, 3000);
      } else {
        setErrorMessage(data.error || "Failed to submit enquiry.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-4xl bg-white rounded-md border border-slate-200 grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Visual Image Side (Hidden on mobile) */}
        <div className="hidden md:flex md:col-span-5 bg-slate-900 p-8 text-white flex-col justify-between relative overflow-hidden">
          <div className="space-y-4 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/20 text-white text-xs font-bold uppercase tracking-wider">
              <span>Accredian Enterprise</span>
            </div>

            <h3 className="text-2xl font-bold leading-snug">
              Transform Your Team With Custom Learning
            </h3>

            <p className="text-xs text-blue-100 leading-relaxed">
              Connect with our enterprise curriculum architects to design role-aligned upskilling roadmaps for your workforce.
            </p>
          </div>

          <div className="space-y-3 relative z-10 pt-6">
            <div className="p-3.5 rounded-md bg-white/10 border border-white/15 text-xs space-y-1">
              <div className="font-bold text-white">⚡ Fast 2-Hour Response Time</div>
              <p className="text-[11px] text-blue-100">Our enterprise advisors prepare a customized syllabus proposal for your cohort.</p>
            </div>

            <div className="text-[11px] text-blue-200 text-center font-medium">
              Trusted by 200+ Enterprise Corporate Partners
            </div>
          </div>
        </div>

        {/* Right Form Side */}
        <div className="col-span-12 md:col-span-7 p-6 sm:p-8 overflow-y-auto max-h-[90vh]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Enquire Now</h2>
              <p className="text-xs text-slate-500 font-medium">Speak with our Enterprise Learning Advisor</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Success Feedback Alert */}
          {successMessage && (
            <div className="p-4 mb-4 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Error Alert */}
          {errorMessage && (
            <div className="p-4 mb-4 rounded-md bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm font-semibold">
              {errorMessage}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-colors"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Corporate Email *</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter Work Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-colors"
                />
              </div>
            </div>

            {/* Phone with Country selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
              <div className="flex gap-2">
                <div className="relative w-28 flex-shrink-0">
                  <select
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="+91">🇮🇳 +91</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+65">🇸🇬 +65</option>
                    <option value="+971">🇦🇪 +971</option>
                  </select>
                </div>
                <div className="relative flex-1">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Company Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Company Name *</label>
              <div className="relative">
                <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  name="company"
                  required
                  placeholder="Enter company name"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-colors"
                />
              </div>
            </div>

            {/* Select Domain & Candidate count */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Domain *</label>
                <select
                  name="domain"
                  value={formData.domain}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="Gen-AI Mastery">Gen-AI Mastery</option>
                  <option value="Product & Innovation">Product & Innovation</option>
                  <option value="Leadership Elevation">Leadership Elevation</option>
                  <option value="Tech & Data Insights">Tech & Data Insights</option>
                  <option value="Operations Excellence">Operations Excellence</option>
                  <option value="Digital Enterprise">Digital Enterprise</option>
                  <option value="Fintech Innovation Lab">Fintech Innovation Lab</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">No. of candidates</label>
                <input
                  type="number"
                  name="candidates"
                  min="1"
                  max="1000"
                  value={formData.candidates}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* Select Mode of Delivery */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Select Mode of Delivery *</label>
              <select
                name="deliveryMode"
                value={formData.deliveryMode}
                onChange={handleChange}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="Live Virtual (VILT)">Live Virtual (VILT)</option>
                <option value="Classroom / On-Site Workshop">Classroom / On-Site Workshop</option>
                <option value="Hybrid (Online + Workshop)">Hybrid (Online + Workshop)</option>
                <option value="Self-Paced Blended">Self-Paced Blended</option>
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Location</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  name="location"
                  placeholder="Eg: Gurugram, Delhi, India"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-colors"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold text-sm rounded-md transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Submitting Enquiry...</span>
                  </>
                ) : (
                  <span>Submit</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
