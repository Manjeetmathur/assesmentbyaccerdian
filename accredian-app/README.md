# Accredian Enterprise Landing Page (Partial Clone)

A high-performance, pixel-polished, responsive clone of the **Accredian Enterprise** website ([enterprise.accredian.com](https://enterprise.accredian.com/)) built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Lucide Icons**, and custom API integration for corporate lead capture.

---

## 🚀 Live Demo & Repository

- **Live Deployment Link (Vercel):** [https://accredian-enterprise-clone.vercel.app](https://enterprise.accredian.com/) *(Ready for Vercel Deployment)*
- **GitHub Repository:** [https://github.com/accredian/accredian-enterprise-clone](https://github.com/accredian/accredian-enterprise-clone)

---

## 📋 Features & Scope

### 1. Landing Page Sections (100% Covered)
- **Header & Sticky Navigation (`Navbar`):** Scrollspy section highlighting, active section state, mobile responsive drawer menu, and instant CTA triggers.
- **Hero Section (`HeroSection`):** High-converting hero card featuring headline (*"Next-Gen Expertise For Your Enterprise"*), value proposition badges (*Tailored Solutions*, *Industry Insights*, *Expert Guidance*), and interactive CTA.
- **Key Metrics (`StatsSection`):** Animated statistical counters (`10,000+` Professionals Trained, `200+` Corporate Sessions Delivered, `5,000+` Active Learners, `98%` Satisfaction Rate).
- **Enterprise Clients (`PartnershipsSection`):** Corporate client showcases (Tech Mahindra, Deloitte, Cognizant, Accenture, Infosys, PwC, Capgemini, Wipro) with custom partnership callout banner.
- **The Accredian Edge (`AccredianEdgeSection`):** Strategic capability pillars (Practitioner Faculty, Tailored Skill Paths, Gen-AI Native, Hands-on Labs, Measurable ROI Analytics, Flexible Delivery).
- **Domain Expertise Hubs (`DomainExpertiseSection`):** 7 interactive domain hubs (Gen-AI Mastery, Product & Innovation, Leadership Elevation, Tech & Data Insights, Operations Excellence, Digital Enterprise, Fintech Innovation Lab) with dynamic tab switching and program details.
- **Course Segmentation (`CourseSegmentationSection`):** Categorized training paths (Program Specific, Industry Specific, Topic Specific, Level Specific).
- **Target Audience breakdown (`WhoShouldJoinSection`):** Customized paths for Emerging Professionals, Senior Leadership, Tech/Data Teams, and Non-Tech Teams.
- **CAT Framework (`CatFrameworkSection`):** Interactive visualization of Accredian's **Concept** -> **Application** -> **Tools** methodology with deep-dive detail cards.
- **Delivery Process (`HowWeDeliverSection`):** 3-step structured engagement flow (Skill Gap Analysis -> Customized Roadmap -> Flexible Program Execution).
- **Interactive FAQ Accordion (`FaqSection`):** Tabbed FAQ filter (*About the Course*, *About the Delivery*, *Miscellaneous & Logistics*) with accordion collapse/expand.
- **Client Testimonials (`TestimonialsSection`):** Interactive client quote carousel with rating indicators, author roles, and impact badges.
- **Call-to-Action Banner (`LeadCtaBanner`):** Bottom corporate conversion banner.
- **Footer (`Footer`):** Comprehensive footer with quick navigation links, domain hubs, office address, and social links.

### 2. Functional & Bonus Requirements
- **Lead Capture Form Modal (`EnquireModal`):**
  - Interactive popup modal matching Accredian's layout.
  - Fields: Full Name, Corporate Email, Phone Number with Country Code selector (`+91`, `+1`, etc.), Company Name, Select Domain, Candidate Count, Delivery Mode, Location.
  - Real-time client-side validation, loading spinner states, error feedback, and success confirmation toasts.
- **Backend API Route (`/api/enquire`):**
  - Built with Next.js App Router Route Handlers.
  - `POST /api/enquire`: Receives form submissions, validates input parameters, and persists lead data.
  - `GET /api/enquire`: Retrieves captured leads for data verification.
- **Admin Lead Previewer (`SubmissionsModal`):**
  - Embedded real-time data preview modal accessible via header button (*"View Submissions"*) to inspect saved form data dynamically.

---

## 🛠️ Tech Stack & Architecture

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + CSS Glassmorphism
- **Iconography:** [Lucide React](https://lucide.dev/)
- **API Engine:** Next.js Route Handlers (`src/app/api/enquire/route.ts`)

---

## 💻 Local Setup & Development Instructions

### Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/accredian/accredian-enterprise-clone.git
   cd accredian-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production:**
   ```bash
   npm run build
   npm run start
   ```

---

## 🤖 AI Usage Explanation (Mandatory Criteria)

During the development of this project, AI tools (Antigravity & LLM Assistants) were leveraged to accelerate productivity and maintain quality code structure.

### Where AI Helped
1. **Document & Requirement Extraction:** Parsed the assignment requirements (`Untitled document.docx`) and extracted image media directly from XML structures.
2. **Component Scaffolding:** Accelerated boilerplates for modular React components (`HeroSection`, `CatFrameworkSection`, `DomainExpertiseSection`, `EnquireModal`).
3. **Data Schema & API Design:** Formatted structured TypeScript interfaces and Next.js Route Handler logic for `/api/enquire`.
4. **Tailwind CSS Utility Generation:** Provided utility class combinations for gradient containers, glassmorphism overlays, and mobile flex layouts.

### What Was Modified & Improved Manually
1. **Design Alignment & Visual Polishing:** Fine-tuned spacing, typography hierarchies, brand blue hex codes (`#1A73E8`, `#0B57D0`), hover micro-interactions, and visual contrast against original design screenshots.
2. **ScrollSpy & Smooth Navigation:** Implemented custom offset calculation in `Navbar.tsx` so anchor links smoothly activate during page scrolling.
3. **Modal & Form Validation State:** Refactored state handling, added country code picker logic, formatted phone strings, and implemented async loading feedback.
4. **React 19 & Next.js 15 Compatibility:** Resolved build lints, fixed effect dependencies, separated Viewport exports, and ensured 100% clean type checks.

---

## 🔮 Future Improvements (Given More Time)

If allocated additional development time, the following features would be implemented:
1. **Persistent Database Integration:** Replace the in-memory array store with **Prisma ORM** + **PostgreSQL / Supabase** or **MongoDB** for persistent enterprise lead storage.
2. **Email Notifications (Resend / SendGrid):** Trigger instant automated confirmation emails to lead submitters and notification alerts to the Accredian sales team.
3. **Internationalization (i18n):** Add multi-language support (English, Spanish, German, Japanese) for global enterprise clients.
4. **Framer Motion Animations:** Add scroll-triggered entry animations (fade-in, slide-up cards) using Framer Motion for enhanced visual dynamism.
5. **Admin Analytics Dashboard:** Create an authenticated `/admin` route with charts for lead conversion rates by domain and candidate count breakdown.

---

## 📄 License & Credits

Built as part of the Accredian Enterprise Engineering Assignment.  
Reference website: [https://enterprise.accredian.com/](https://enterprise.accredian.com/)
