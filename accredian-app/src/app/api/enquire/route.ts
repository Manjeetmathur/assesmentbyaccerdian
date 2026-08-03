import { NextRequest, NextResponse } from "next/server";

export interface LeadSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  domain: string;
  candidates: number;
  deliveryMode: string;
  location: string;
  createdAt: string;
}

// In-memory leads storage for demo & testing
const leadsStore: LeadSubmission[] = [
  {
    id: "lead-101",
    name: "Vikram Mehta",
    email: "vikram.m@techenterprise.com",
    phone: "+91 9876543210",
    company: "Tech Mahindra",
    domain: "Gen-AI Mastery",
    candidates: 25,
    deliveryMode: "Live Virtual (VILT)",
    location: "Gurugram, India",
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    id: "lead-102",
    name: "Ananya Roy",
    email: "ananya.r@deloitte.com",
    phone: "+91 9123456789",
    company: "Deloitte Digital",
    domain: "Product & Innovation",
    candidates: 40,
    deliveryMode: "Hybrid (Online + Workshop)",
    location: "Bengaluru, India",
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
];

export async function GET() {
  return NextResponse.json({
    success: true,
    total: leadsStore.length,
    leads: leadsStore,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { name, email, phone, company, domain, candidates, deliveryMode, location } = body;

    // Field validation
    if (!name || !email || !phone || !company || !domain || !deliveryMode) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields. Please complete all fields in the enquiry form.",
        },
        { status: 400 }
      );
    }

    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const newLead: LeadSubmission = {
      id: `lead-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),
      domain,
      candidates: Number(candidates) || 10,
      deliveryMode,
      location: location ? location.trim() : "Not specified",
      createdAt: new Date().toISOString(),
    };

    leadsStore.unshift(newLead);

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully! An enterprise learning advisor will reach out to you shortly.",
        lead: newLead,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error submitting lead:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process enquiry. Please try again." },
      { status: 500 }
    );
  }
}
