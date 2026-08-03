"use client";

import React, { useState, useEffect, useCallback } from "react";
import { X, Database, RefreshCw, User, Mail, Phone, Building, Calendar } from "lucide-react";
import { LeadSubmission } from "@/app/api/enquire/route";

interface SubmissionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SubmissionsModal({ isOpen, onClose }: SubmissionsModalProps) {
  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/enquire");
      const data = await res.json();
      if (data.success) {
        setLeads(data.leads);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      let isMounted = true;
      fetch("/api/enquire")
        .then((res) => res.json())
        .then((data) => {
          if (isMounted && data.success) {
            setLeads(data.leads);
          }
        })
        .catch(console.error);

      return () => {
        isMounted = false;
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl bg-white rounded-md overflow-hidden border border-slate-200 p-6 sm:p-8 space-y-6 max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-blue-100 text-blue-600 flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Captured Enterprise Leads</h3>
              <p className="text-xs text-slate-500 font-medium">Real-time data retrieved from Next.js API Route (/api/enquire)</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => fetchLeads()}
              disabled={loading}
              className="p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-md transition-colors border border-slate-200 flex items-center gap-1 text-xs font-semibold"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content list */}
        <div className="overflow-y-auto space-y-4 flex-1 pr-1">
          {leads.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              No lead submissions recorded yet. Use the &quot;Enquire Now&quot; form to submit an inquiry!
            </div>
          ) : (
            leads.map((lead) => (
              <div
                key={lead.id}
                className="p-5 rounded-md bg-slate-50 border border-slate-200 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-900 text-base flex items-center gap-1.5">
                      <User className="w-4 h-4 text-blue-600" />
                      {lead.name}
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 font-bold">
                      {lead.domain}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{new Date(lead.createdAt).toLocaleString()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-semibold">{lead.email}</span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-700">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-semibold">{lead.phone}</span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-700">
                    <Building className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-semibold">{lead.company} ({lead.candidates} candidates)</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-slate-600 pt-1">
                  <span className="bg-slate-200/80 px-2 py-0.5 rounded-md">Mode: {lead.deliveryMode}</span>
                  <span className="bg-slate-200/80 px-2 py-0.5 rounded-md">Location: {lead.location}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
