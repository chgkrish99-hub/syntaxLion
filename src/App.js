import React, { useState, useMemo } from "react";
import emailjs from "@emailjs/browser";
import FacebookIcon from "./icons/facebook-light-icon.svg";
import LinkedinIcon from "./icons/linkedin.jpg";
import YoutubeIcon from "./icons/youtube-light-icon.svg";

const LOGO_SRC = `${process.env.PUBLIC_URL}/aviskan-logo.png`;

/* ---------------------------------------------
   Icons (simple inline line icons)
--------------------------------------------- */

const ICON_PATHS = {
  code: "M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14",
  layers: "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5",
  cpu: "M9 9h6v6H9zM5 5h14v14H5zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3",
  sparkles: "M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8zM19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z",
  workflow: "M4 4h6v6H4zM14 14h6v6h-6zM7 10v4a3 3 0 003 3h4",
  chat: "M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z",
  target: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 16a4 4 0 100-8 4 4 0 000 8zM12 12h.01",
  shield: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zM9 12l2 2 4-4",
  cloud: "M7 18a4 4 0 01-.6-8A6 6 0 0118 9a4.5 4.5 0 01-1 9H7z",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  check: "M5 12l4 4 10-10",
  arrow: "M5 12h14M13 6l6 6-6 6",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7l1-8z",
  search: "M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4",
  pen: "M4 20h4L19 9l-4-4L4 16v4z",
  rocket: "M14 4c3 0 6 3 6 6l-7 7-6-6 7-7zM7 11H4l-1 3 3 1M13 17v3l-3 1-1-3M15 9h.01",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  users: "M16 19v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 10a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM21 19v-1a4 4 0 00-3-3.9M15 3.1a3.5 3.5 0 010 6.8",
};

function Icon({ name, className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

/* ---------------------------------------------
   Static data
--------------------------------------------- */

const SERVICES = [
  {
    icon: "code",
    tone: "bg-blue-50 text-brand-blue",
    title: "Website Development",
    desc: "Fast, accessible websites, landing pages and headless e-commerce storefronts built to rank well and convert visitors into customers.",
    tags: ["NEXT.JS", "REACT"],
  },
  {
    icon: "layers",
    tone: "bg-sky-50 text-brand-sky",
    title: "SaaS Product Engineering",
    desc: "Multi-tenant subscription platforms, admin consoles, secure data layers and APIs designed to scale with your user base.",
    tags: ["NODE", "AWS", "SERVERLESS"],
  },
  {
    icon: "sparkles",
    tone: "bg-orange-50 text-brand-orange",
    title: "AI Tools & Agents",
    desc: "Custom LLM assistants, retrieval-augmented search over your own documents and agents that take real actions inside your tools.",
    tags: ["LLM", "RAG", "AGENTS"],
  },
  {
    icon: "workflow",
    tone: "bg-indigo-50 text-brand-navy",
    title: "AI Workflows & CRM",
    desc: "Lead routing, ERP and CRM sync, scheduling and reporting automations that remove repetitive manual data entry.",
    tags: ["AUTOMATION", "CRM"],
  },
  {
    icon: "chat",
    tone: "bg-emerald-50 text-emerald-600",
    title: "WhatsApp Automations",
    desc: "Conversational support flows, order and booking notifications, and lead capture bots on the WhatsApp Business API.",
    tags: ["API INTEGRATION"],
  },
  {
    icon: "target",
    tone: "bg-rose-50 text-rose-500",
    title: "Branding & Growth",
    desc: "UI/UX and brand systems, conversion-rate optimisation and performance marketing set-ups that grow measurable results.",
    tags: ["GROWTH", "UI/UX"],
  },
];

// "Ecosystem Coverage" — technology areas we cover. The last item is the
// newly added trending AI capability.
const ECOSYSTEM = [
  {
    name: "Node.js & Scalable Backends",
    badge: "Core Stack",
    eng: "API gateways, microservices, event queues and real-time sockets",
    biz: "Platforms that stay fast as traffic and data grow",
  },
  {
    name: "React & Next.js",
    badge: "Core Stack",
    eng: "SSR / ISR web apps, design systems and headless commerce",
    biz: "SEO-friendly experiences that load fast and convert",
  },
  {
    name: "Cyber Security",
    badge: "Assurance",
    eng: "OAuth2 / SSO, encryption, security audits and penetration tests",
    biz: "Enterprise-grade trust and compliance readiness",
  },
  {
    name: "Amazon Web Services",
    badge: "Cloud",
    eng: "Serverless, containers, CI/CD and infrastructure as code",
    biz: "Reliable, cost-efficient cloud operations",
  },
  {
    name: "AI Engine Architecture",
    badge: "AI",
    eng: "Python ML services, vector databases and RAG pipelines",
    biz: "Answers grounded in your own business data",
  },
  {
    name: "Data & Analytics",
    badge: "Insights",
    eng: "Data pipelines, BI dashboards and predictive models",
    biz: "Decisions backed by real-time insight",
  },
  {
    name: "Generative AI & AI Agents",
    badge: "Trending",
    trending: true,
    eng: "LLM copilots, multi-agent workflows, MCP tool integrations and evaluation pipelines",
    biz: "Agents that handle support, sales and operations tasks 24/7",
  },
];

const PROCESS = [
  { icon: "search", title: "Stage 01: Discovery & Audit", desc: "We map your goals, current tools and workflow bottlenecks, then agree a clear scope and blueprint." },
  { icon: "pen", title: "Stage 02: Prototype & Design", desc: "Wireframes and high-fidelity designs you can click through and approve before a line of production code." },
  { icon: "code", title: "Stage 03: Build & AI Layering", desc: "We develop on React / Next.js and serverless cloud, and integrate LLMs, APIs and automations." },
  { icon: "rocket", title: "Stage 04: QA & Launch", desc: "Performance, mobile and security testing, followed by a monitored launch and scaling plan." },
  { icon: "sparkles", title: "AI-First Architecture", desc: "AI is designed into the product from day one — vector stores, retrieval and agent routing, not a bolted-on chatbot." },
  { icon: "shield", title: "Security by Default", desc: "OAuth2 standards, end-to-end encryption and routine security reviews are part of every engagement." },
];

const ARCHITECTURES = [
  { id: "web", title: "Web / E-Commerce Dev", sub: "Premium UX & Scale", base: [5000, 9000], timeline: "3 - 5 Weeks" },
  { id: "saas", title: "Custom SaaS Platform", sub: "Multi-Tenant Dashboard", base: [15000, 25000], timeline: "8 - 12 Weeks" },
  { id: "ai", title: "AI Agents & Workflow Automation", sub: "Complex Automated Pipelines", base: [8000, 15000], timeline: "4 - 6 Weeks" },
  { id: "mobile", title: "Mobile Application", sub: "iOS & Android Frameworks", base: [15000, 28000], timeline: "6 - 10 Weeks" },
];

const ADDONS = [
  { id: "chatbot", title: "Autonomous LLM Chatbot Integration", desc: "Smart RAG customer assistant answering custom knowledge documents", price: 2500 },
  { id: "whatsapp", title: "WhatsApp API Bot Flow", desc: "Complete automated client acquisition and notifications via WhatsApp API", price: 3500 },
  { id: "crm", title: "Advanced CRM/ERP Dynamic Syncing", desc: "Automate lead data pushing and financial records synchronization", price: 2000 },
];

const SCALE_LEVELS = [
  { label: "Startup / MVP", mult: 1 },
  { label: "Mid-Market", mult: 1.25 },
  { label: "Enterprise", mult: 1.6 },
];

const AUTOMATION_FLOWS = {
  whatsapp: {
    tabLabel: "WhatsApp Flow",
    steps: [
      { icon: "chat", color: "text-emerald-600 bg-emerald-50", title: "WhatsApp Lead Inbound", sub: "User asks for pricing info" },
      { icon: "sparkles", color: "text-brand-orange bg-orange-50", title: "AI Processing Hub", sub: "Classifies intent & extracts details" },
      { icon: "bolt", color: "text-brand-blue bg-blue-50", title: "Automated Answer", sub: "Sends a tailored catalogue" },
      { icon: "server", color: "text-brand-navy bg-indigo-50", title: "CRM Updated", sub: "Logs the lead & schedules follow-up" },
    ],
  },
  crm: {
    tabLabel: "CRM Funnel",
    steps: [
      { icon: "mail", color: "text-emerald-600 bg-emerald-50", title: "Lead Captured", sub: "Form or ad submission synced instantly" },
      { icon: "sparkles", color: "text-brand-orange bg-orange-50", title: "AI Qualification", sub: "Scores and segments the lead" },
      { icon: "layers", color: "text-brand-blue bg-blue-50", title: "CRM Record Created", sub: "Pushes contact & deal stage to CRM" },
      { icon: "clock", color: "text-brand-navy bg-indigo-50", title: "Follow-Up Scheduled", sub: "Assigns a rep & sets a reminder" },
    ],
  },
};

const PROJECTS = [
  {
    tags: ["FINTECH", "SAAS"],
    year: "Launched 2025",
    name: "FinTech Core AI Platform",
    sub: "Multi-tenant automated financial advisor console",
    title: "AlphaAdvisor SaaS",
    desc: "Custom RAG models over large financial data streams cut manual advisory report cycles from 4 hours to about 90 seconds.",
    icon: "chart",
  },
  {
    tags: ["AUTOMATION", "CRM"],
    year: "Launched 2026",
    name: "Omnichannel WhatsApp Agent",
    sub: "AI-powered real estate automation engine",
    title: "ApexRent CRM Automations",
    desc: "Automated lead capture, property matching and WhatsApp booking — over 14,000 scheduled visits without adding support staff.",
    icon: "chat",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Aviskan completely changed how we handle inbound client queries. The WhatsApp AI agent qualifies leads 24/7 and routes warm ones straight to our team. Conversions rose 42% in two months.",
    initials: "DK",
    name: "Daniel K.",
    title: "VP of Growth, ApexRent Ltd",
    ring: "bg-orange-100 text-brand-orange",
  },
  {
    quote:
      "The multi-tenant SaaS build was excellent. Clean Next.js patterns and a reliable cloud set-up helped us pass enterprise security reviews on the first attempt.",
    initials: "SM",
    name: "Sophia M.",
    title: "CTO, AlphaAdvisor",
    ring: "bg-blue-100 text-brand-blue",
  },
  {
    quote:
      "Our CRM work used to mean huge spreadsheet migrations. Their automation pipelines now route invoices, trigger Slack updates and push records seamlessly.",
    initials: "HJ",
    name: "Harvey J.",
    title: "Founder, NexaChain Systems",
    ring: "bg-sky-100 text-brand-sky",
  },
];

const FAQS = [
  {
    q: "What exactly is an \u201cAI-First\u201d architecture?",
    a: "Instead of adding a third-party chatbot to a template site, we design the product around AI from the start: vector storage, retrieval-augmented generation (RAG), LLM agent routing and asynchronous pipelines built into the application itself.",
  },
  {
    q: "Do you build generative AI agents for our own tools?",
    a: "Yes. We build copilots and multi-agent workflows that can read your documents, call your APIs and take actions in tools such as your CRM, helpdesk or ERP, with guardrails, logging and human approval where needed.",
  },
  {
    q: "How do you guarantee scalability during traffic spikes?",
    a: "We design around serverless functions on AWS, decoupled databases and caching, so your platform can absorb traffic spikes without slowing down.",
  },
  {
    q: "Can you integrate with our existing CRM/ERP systems?",
    a: "Yes. We build secure API middleware that maps and syncs data between modern AI services and systems such as Salesforce, HubSpot, SAP or legacy SQL databases, with encryption end to end.",
  },
  {
    q: "How does the pricing estimator work?",
    a: "Choose the core project type, add the integrations you need and set the expected scale. The estimator gives a transparent cost range and timeline that we then confirm after a short discovery call.",
  },
  {
    q: "What post-launch support do you provide?",
    a: "Every engagement includes 30 days of maintenance covering bug fixes, security patches and minor adjustments, with retainer plans available for ongoing support.",
  },
];

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Projects", href: "#projects" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact Us", href: "#contact" },
];

/* ---------------------------------------------
   Small shared components
--------------------------------------------- */

const BTN_BASE =
  "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-blue disabled:opacity-70 disabled:cursor-wait";

const BTN_VARIANTS = {
  primary: "bg-brand-blue text-white hover:bg-brand-navy shadow-lg shadow-blue-600/20",
  accent: "bg-brand-orange text-white hover:bg-orange-500 shadow-lg shadow-orange-500/20",
  dark: "bg-white/5 text-white border border-white/15 hover:bg-white/10",
  outline: "bg-white text-brand-navy border border-slate-300 hover:border-brand-blue hover:text-brand-blue",
  white: "bg-white text-brand-blue hover:bg-blue-50",
};

function Button({ variant = "primary", className = "", children, ...props }) {
  return (
    <button className={`${BTN_BASE} ${BTN_VARIANTS[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

function LinkButton({ variant = "primary", className = "", children, ...props }) {
  return (
    <a className={`${BTN_BASE} ${BTN_VARIANTS[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}

function SectionHeader({ eyebrow, title, children, dark = false }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
      <p className={`text-xs font-bold tracking-[0.18em] uppercase mb-3 ${dark ? "text-brand-sky" : "text-brand-blue"}`}>
        {eyebrow}
      </p>
      <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${dark ? "text-white" : "text-brand-ink"}`}>
        {title}
      </h2>
      {children && <p className={dark ? "text-slate-400" : "text-slate-600"}>{children}</p>}
    </div>
  );
}

function Container({ className = "", children }) {
  return <div className={`max-w-7xl mx-auto px-5 sm:px-6 ${className}`}>{children}</div>;
}

/* ---------------------------------------------
   Navbar
--------------------------------------------- */

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <Container className="h-[72px] flex items-center justify-between gap-6">
        <a href="#home" className="flex items-center shrink-0" aria-label="Aviskan Technologies home">
          <img src={LOGO_SRC} alt="Aviskan Technologies" className="h-10 sm:h-11 w-auto" />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-slate-600 hover:text-brand-blue transition">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <LinkButton href="#contact" className="py-2.5 px-5">
            Get a Quote <Icon name="arrow" className="w-4 h-4" />
          </LinkButton>
        </div>

        <button
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-brand-navy"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </Container>

      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white shadow-lg">
          <Container className="py-4 flex flex-col">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="py-3 text-sm font-medium text-slate-700 border-b border-slate-100 last:border-0"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <LinkButton href="#contact" className="mt-4 w-full" onClick={() => setOpen(false)}>
              Get a Quote <Icon name="arrow" className="w-4 h-4" />
            </LinkButton>
          </Container>
        </div>
      )}
    </header>
  );
}

/* ---------------------------------------------
   Hero
--------------------------------------------- */

const HIGHLIGHTS = [
  { icon: "sparkles", title: "AI-Powered Solutions", desc: "Generative AI, agents and automation designed into every product we ship." },
  { icon: "bolt", title: "Premium, Fast Codebase", desc: "Clean React, Next.js and Node architectures optimised for speed and scale." },
  { icon: "shield", title: "Secure & Supported", desc: "Security-first engineering with a 30-day maintenance guarantee after launch." },
];

function Hero() {
  return (
    <section id="home">
      <div className="relative overflow-hidden bg-brand-ink">
        {/* soft brand glows */}
        <div className="pointer-events-none absolute -top-40 -left-32 w-[480px] h-[480px] rounded-full bg-brand-blue/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 -right-24 w-[420px] h-[420px] rounded-full bg-brand-orange/20 blur-3xl" />

        <Container className="relative pt-20 pb-28 sm:pt-24 sm:pb-36 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-sky-200 bg-white/5 border border-white/15 rounded-full px-4 py-1.5 mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            AI, SaaS &amp; Automation Engineering
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white mb-6 max-w-4xl mx-auto">
            Engineering the{" "}
            <span className="bg-gradient-to-r from-brand-sky to-brand-blue bg-clip-text text-transparent">Future</span>
            <br className="hidden sm:block" /> with{" "}
            <span className="text-brand-orange">Intelligent</span> Software
          </h1>

          <p className="text-lg sm:text-xl font-semibold text-white/90 mb-4">
            From idea to AI-powered product, under one roof.
          </p>
          <p className="text-base text-slate-400 max-w-2xl mx-auto mb-10">
            Aviskan Technologies builds custom websites, multi-tenant SaaS platforms,
            generative AI agents and workflow automations that help growing businesses
            move faster.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <LinkButton href="#contact" className="w-full sm:w-auto">
              Start Your Project <Icon name="arrow" className="w-4 h-4" />
            </LinkButton>
            <LinkButton href="#pricing" variant="dark" className="w-full sm:w-auto">
              Estimate Project Cost
            </LinkButton>
          </div>
        </Container>
      </div>

      {/* highlight cards overlapping the hero */}
      <div className="bg-white">
        <Container className="relative -mt-16 sm:-mt-20 pb-16 sm:pb-20">
          <div className="grid md:grid-cols-3 gap-5">
            {HIGHLIGHTS.map((h) => (
              <div key={h.title} className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-900/5 p-6 sm:p-7">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center mb-4">
                  <Icon name={h.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-brand-ink mb-1.5">{h.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}

/* ---------------------------------------------
   Services
--------------------------------------------- */

function Services() {
  return (
    <section id="services" className="py-20 sm:py-24 bg-slate-50">
      <Container>
        <SectionHeader eyebrow="What We Do" title="Our Service Suite">
          Digital product, AI and automation services for brands that want to grow
          faster with less manual work.
        </SectionHeader>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              className="group flex flex-col bg-white border border-slate-200 rounded-2xl p-7 hover:shadow-xl hover:shadow-slate-900/5 hover:-translate-y-1 transition"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${s.tone}`}>
                <Icon name={s.icon} className="w-6 h-6" />
              </div>
              <span className="self-start text-[11px] font-bold tracking-wide text-brand-blue bg-blue-50 rounded px-2 py-0.5 mb-3">
                SERVICE {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-bold text-lg text-brand-ink mb-2">{s.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">{s.desc}</p>
              <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-[11px] font-bold tracking-wide text-slate-500">{s.tags.join(" · ")}</span>
                <a href="#contact" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-blue group-hover:gap-2 transition-all">
                  Enquire <Icon name="arrow" className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------
   Ecosystem Coverage
--------------------------------------------- */

function Ecosystem() {
  return (
    <section id="ecosystem" className="py-20 sm:py-24 bg-white">
      <Container>
        <SectionHeader eyebrow="Technology Practice" title="Ecosystem Coverage">
          Engineering depth and business outcomes across every platform we work on.
        </SectionHeader>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {ECOSYSTEM.map((e) => (
            <div
              key={e.name}
              className={`relative rounded-2xl border p-6 flex flex-col transition hover:shadow-lg hover:shadow-slate-900/5 ${
                e.trending ? "border-brand-orange/40 bg-gradient-to-b from-orange-50/70 to-white ring-1 ring-brand-orange/20" : "border-slate-200 bg-slate-50/60"
              }`}
            >
              <span
                className={`self-start text-[11px] font-semibold rounded-md px-2 py-1 mb-3 ${
                  e.trending ? "bg-brand-orange text-white" : "bg-blue-50 text-brand-blue"
                }`}
              >
                {e.trending && "🔥 "}
                {e.badge}
              </span>
              <h3 className="font-bold text-lg leading-snug text-brand-ink mb-5">{e.name}</h3>

              <p className="text-[11px] font-bold tracking-wide uppercase text-brand-blue mb-2">Engineering Capabilities</p>
              <p className="text-sm text-slate-600 bg-white border border-slate-200 rounded-lg p-3 mb-4">{e.eng}</p>

              <p className="text-[11px] font-bold tracking-wide uppercase text-emerald-600 mb-2">Business Outcomes</p>
              <p className="text-sm text-slate-600 bg-white border border-slate-200 rounded-lg p-3">{e.biz}</p>
            </div>
          ))}

          {/* call-to-action tile */}
          <div className="rounded-2xl p-6 flex flex-col bg-gradient-to-br from-brand-blue to-brand-navy text-white">
            <p className="text-[11px] font-bold tracking-widest uppercase text-sky-200 mb-3">Custom Builds</p>
            <h3 className="font-bold text-xl mb-3">Need a different stack?</h3>
            <p className="text-sm text-blue-100 mb-5">
              We regularly work across new frameworks and platforms. Tell us what you run today.
            </p>
            <ul className="space-y-2 text-sm mb-6 flex-1">
              {["Free scoping call", "Fixed-range estimates", "30-day post-launch support"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Icon name="check" className="w-4 h-4 text-brand-orange" /> {t}
                </li>
              ))}
            </ul>
            <LinkButton href="#contact" variant="white" className="w-full">
              Talk to an Expert
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------
   Process / Why Aviskan (dark)
--------------------------------------------- */

function Process() {
  return (
    <section id="process" className="py-20 sm:py-24 bg-brand-ink">
      <Container>
        <SectionHeader eyebrow="How We Deliver" title="A Clear, Proven Delivery Process" dark>
          A simple four-stage process, backed by the principles that set Aviskan apart.
        </SectionHeader>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROCESS.map((p) => (
            <div key={p.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 hover:bg-white/[0.07] transition">
              <div className="w-11 h-11 rounded-xl bg-brand-blue/20 text-brand-sky flex items-center justify-center mb-5">
                <Icon name={p.icon} className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">{p.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------
   Pricing Configurator (interactive)
--------------------------------------------- */

function PricingConfigurator() {
  const [archId, setArchId] = useState("mobile");
  const [addons, setAddons] = useState({ chatbot: true, whatsapp: true, crm: true });
  const [scaleIdx, setScaleIdx] = useState(0);

  const arch = ARCHITECTURES.find((a) => a.id === archId);

  const { low, high } = useMemo(() => {
    const addonSum = ADDONS.reduce((sum, a) => (addons[a.id] ? sum + a.price : sum), 0);
    const mult = SCALE_LEVELS[scaleIdx].mult;
    return {
      low: Math.round((arch.base[0] + addonSum) * mult),
      high: Math.round((arch.base[1] + addonSum) * mult),
    };
  }, [arch, addons, scaleIdx]);

  const fmt = (n) => `$${n.toLocaleString()}`;

  return (
    <section id="pricing" className="py-20 sm:py-24 bg-white">
      <Container>
        <SectionHeader eyebrow="Interactive Estimator" title="Estimate Your Project">
          Pick a project type, add integrations and set your scale to see a
          transparent cost range and timeline.
        </SectionHeader>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6 lg:gap-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-8">
            <h3 className="font-bold text-brand-ink mb-4">1. Select your project type</h3>
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {ARCHITECTURES.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setArchId(a.id)}
                  className={`text-left rounded-xl border p-4 transition ${
                    archId === a.id ? "border-brand-blue bg-blue-50 ring-1 ring-brand-blue/40" : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${
                        archId === a.id ? "border-brand-blue bg-brand-blue shadow-[inset_0_0_0_2px_white]" : "border-slate-300"
                      }`}
                    />
                    <div>
                      <p className="font-semibold text-sm text-brand-ink">{a.title}</p>
                      <p className="text-xs text-slate-500">{a.sub}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <h3 className="font-bold text-brand-ink mb-4">2. Add AI integrations</h3>
            <div className="space-y-3 mb-8">
              {ADDONS.map((a) => (
                <label
                  key={a.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 cursor-pointer hover:border-slate-300"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={addons[a.id]}
                      onChange={() => setAddons((p) => ({ ...p, [a.id]: !p[a.id] }))}
                      className="w-4 h-4 accent-brand-blue"
                    />
                    <div>
                      <p className="font-semibold text-sm text-brand-ink">{a.title}</p>
                      <p className="text-xs text-slate-500">{a.desc}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-brand-orange whitespace-nowrap">+${a.price.toLocaleString()}</span>
                </label>
              ))}
            </div>

            <h3 className="font-bold text-brand-ink mb-2">3. Platform scale</h3>
            <p className="text-sm text-slate-500 mb-5">
              Higher scale needs load balancing, caching and distributed databases.
            </p>
            <input
              type="range"
              min="0"
              max="2"
              step="1"
              value={scaleIdx}
              onChange={(e) => setScaleIdx(Number(e.target.value))}
              className="w-full accent-brand-blue mb-3"
              aria-label="Platform scale"
            />
            <div className="flex justify-between text-xs font-semibold text-slate-500">
              {SCALE_LEVELS.map((s, i) => (
                <span key={s.label} className={i === scaleIdx ? "text-brand-blue" : ""}>
                  {s.label}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-brand-ink text-white rounded-2xl p-6 sm:p-8 h-fit lg:sticky lg:top-24">
            <p className="text-xs font-bold tracking-widest text-brand-sky uppercase mb-4">Live Estimate</p>
            <p className="text-xs text-slate-400 mb-1">Estimated price range</p>
            <p className="text-3xl sm:text-4xl font-extrabold mb-1">
              {fmt(low)} <span className="text-slate-500 font-normal">–</span>
            </p>
            <p className="text-3xl sm:text-4xl font-extrabold text-brand-orange mb-6">{fmt(high)}</p>

            <div className="space-y-3 text-sm border-t border-white/10 pt-5 mb-6">
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">Project type</span>
                <span className="font-semibold text-right">{arch.title}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">Approx. timeline</span>
                <span className="font-semibold text-brand-sky">{arch.timeline}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">Maintenance included</span>
                <span className="font-semibold">30 Days</span>
              </div>
            </div>

            <LinkButton href="#contact" className="w-full">
              Lock In This Estimate <Icon name="arrow" className="w-4 h-4" />
            </LinkButton>
            <p className="text-[11px] text-slate-500 text-center mt-3">
              Estimates are indicative and confirmed after a short discovery call.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------
   Visualized Automations (interactive flow simulator)
--------------------------------------------- */

function VisualizedAutomations() {
  const [tab, setTab] = useState("whatsapp");
  const [activeStep, setActiveStep] = useState(-1);
  const [simulating, setSimulating] = useState(false);

  const steps = AUTOMATION_FLOWS[tab].steps;

  const handleSimulate = () => {
    if (simulating) return;
    setSimulating(true);
    setActiveStep(0);
    steps.forEach((_, i) => {
      setTimeout(() => setActiveStep(i), i * 650);
    });
    setTimeout(() => {
      setActiveStep(-1);
      setSimulating(false);
    }, steps.length * 650 + 500);
  };

  return (
    <section id="automations" className="py-20 sm:py-24 bg-slate-50">
      <Container>
        <SectionHeader eyebrow="Live Flow Visualizer" title="See Our Automations in Action">
          Watch how an AI agent captures, qualifies and syncs business data in real
          time — without manual hand-offs.
        </SectionHeader>

        <div className="border border-slate-200 rounded-2xl p-5 sm:p-8 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="flex items-center gap-2 text-xs font-bold tracking-wide text-slate-600 uppercase">
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
              Simulation Sandbox
            </span>
            <div className="flex gap-2 p-1 bg-slate-100 rounded-lg">
              {Object.entries(AUTOMATION_FLOWS).map(([key, flow]) => (
                <button
                  key={key}
                  onClick={() => {
                    setTab(key);
                    setActiveStep(-1);
                  }}
                  className={`text-xs font-semibold rounded-md px-4 py-2 transition ${
                    tab === key ? "bg-white text-brand-blue shadow-sm" : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {flow.tabLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-100 mb-8" />

          <div className="flex flex-col md:flex-row items-stretch gap-3 md:gap-0">
            {steps.map((s, i) => (
              <React.Fragment key={s.title}>
                <div
                  className={`flex-1 rounded-xl border p-5 text-center transition-all duration-300 ${
                    activeStep === i ? "border-brand-blue bg-blue-50 shadow-lg shadow-blue-500/20 scale-[1.03]" : "border-slate-200 bg-white"
                  }`}
                >
                  <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-4 ${s.color}`}>
                    <Icon name={s.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-sm text-brand-ink mb-1">{s.title}</h3>
                  <p className="text-xs text-slate-500">{s.sub}</p>
                </div>

                {i < steps.length - 1 && (
                  <div className="flex items-center justify-center md:px-2 flex-shrink-0">
                    <Icon
                      name="arrow"
                      className={`w-5 h-5 rotate-90 md:rotate-0 transition-colors ${activeStep === i ? "text-brand-orange" : "text-slate-300"}`}
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 mt-8 pt-6">
            <p className="text-sm text-slate-500 text-center sm:text-left">Run the simulation to watch a lead flow through the pipeline.</p>
            <Button onClick={handleSimulate} disabled={simulating} className="w-full sm:w-auto">
              {simulating ? "Running…" : "Run Simulation ▶"}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------
   Featured Projects
--------------------------------------------- */

function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24 bg-white">
      <Container>
        <SectionHeader eyebrow="Selected Work" title="Featured Projects">
          Recent deployments that delivered measurable savings and growth for our clients.
        </SectionHeader>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {PROJECTS.map((p) => (
            <div key={p.title} className="border border-slate-200 rounded-2xl overflow-hidden bg-white hover:shadow-xl hover:shadow-slate-900/5 transition">
              <div className="relative bg-gradient-to-br from-brand-navy to-brand-ink text-white p-7 sm:p-8">
                <div className="absolute right-6 top-6 w-24 h-24 rounded-full bg-brand-blue/30 blur-2xl" />
                <div className="relative flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 text-brand-sky flex items-center justify-center shrink-0">
                    <Icon name={p.icon} className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{p.name}</h3>
                    <p className="text-sm text-slate-300">{p.sub}</p>
                  </div>
                </div>
              </div>
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between text-xs font-bold mb-3">
                  <span className="text-brand-blue">{p.tags.join(" · ")}</span>
                  <span className="text-slate-400">{p.year}</span>
                </div>
                <h3 className="font-bold text-xl text-brand-ink mb-2">{p.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------
   Testimonials
--------------------------------------------- */

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-24 bg-slate-50">
      <Container>
        <SectionHeader eyebrow="Client Stories" title="Trusted by Growing Teams" />

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="border border-slate-200 rounded-2xl p-7 bg-white flex flex-col justify-between shadow-sm">
              <div>
                <p className="text-brand-orange text-lg tracking-widest mb-3" aria-label="5 stars">★★★★★</p>
                <blockquote className="text-slate-600 leading-relaxed mb-8">&ldquo;{t.quote}&rdquo;</blockquote>
              </div>
              <figcaption className="flex items-center gap-3">
                <span className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${t.ring}`}>
                  {t.initials}
                </span>
                <div>
                  <p className="font-semibold text-sm text-brand-ink">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.title}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------
   FAQ (accordion)
--------------------------------------------- */

function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-20 sm:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-5 sm:px-6">
        <SectionHeader eyebrow="Questions" title="Frequently Asked Questions">
          Straight answers about how we work, build and support.
        </SectionHeader>

        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={f.q} className={`border rounded-xl bg-white overflow-hidden transition ${isOpen ? "border-brand-blue/40 shadow-sm" : "border-slate-200"}`}>
                <button
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-brand-ink">{f.q}</span>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-lg flex-shrink-0 transition ${
                      isOpen ? "bg-brand-orange text-white rotate-45" : "bg-blue-50 text-brand-blue"
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">{f.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------
   CTA band
--------------------------------------------- */

function CtaBand() {
  return (
    <section className="bg-gradient-to-r from-brand-navy via-brand-blue to-brand-sky">
      <Container className="py-16 sm:py-20 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
          Ready to build something intelligent?
        </h2>
        <p className="text-blue-100 max-w-2xl mx-auto mb-8">
          Share your idea and we&rsquo;ll come back with a clear plan, timeline and estimate.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <LinkButton href="#contact" variant="white" className="w-full sm:w-auto">
            Start Your Project <Icon name="arrow" className="w-4 h-4" />
          </LinkButton>
          <LinkButton href="#pricing" variant="dark" className="w-full sm:w-auto bg-white/10 border-white/30">
            Get an Instant Estimate
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------
   Contact / Consultation form
--------------------------------------------- */

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-brand-ink placeholder:text-slate-400 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/30 transition";

function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        e.target,
        { publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY }
      )
      .then(() => {
        setStatus("sent");
        e.target.reset();
      })
      .catch((err) => {
        console.error("EmailJS error:", err);
        setStatus("error");
      });
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-slate-50">
      <Container className="grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16 items-start">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-brand-blue mb-3">Contact Us</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-ink mb-4">
            Start Your Consultation
          </h2>
          <p className="text-slate-600 mb-8">
            Tell us a little about your project. A solution architect will review it and
            get back to you with next steps.
          </p>

          <ul className="space-y-5">
            {[
              { icon: "mail", title: "Share your requirements", desc: "A few lines about your goals, timeline and current tools." },
              { icon: "users", title: "Discovery call", desc: "We walk through scope, options and any AI opportunities." },
              { icon: "rocket", title: "Proposal & kickoff", desc: "You receive a clear plan, estimate and delivery timeline." },
            ].map((s) => (
              <li key={s.title} className="flex gap-4">
                <span className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-brand-blue flex items-center justify-center shrink-0 shadow-sm">
                  <Icon name={s.icon} className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-semibold text-brand-ink">{s.title}</p>
                  <p className="text-sm text-slate-600">{s.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xl shadow-slate-900/5">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-brand-ink mb-2">
                  Your Name
                </label>
                <input id="contact-name" type="text" name="name" placeholder="e.g. Daniel Kumar" required className={INPUT_CLASS} />
              </div>
              <div>
                <label htmlFor="contact-company" className="block text-sm font-semibold text-brand-ink mb-2">
                  Company / Project Name
                </label>
                <input id="contact-company" type="text" name="company" placeholder="e.g. Acme Tech Labs" required className={INPUT_CLASS} />
              </div>
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-semibold text-brand-ink mb-2">
                Work Email Address
              </label>
              <input id="contact-email" type="email" name="email" placeholder="e.g. daniel@acmetech.io" required className={INPUT_CLASS} />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm font-semibold text-brand-ink mb-2">
                Project Overview
              </label>
              <textarea
                id="contact-message"
                rows="5"
                name="message"
                placeholder="Hello, I'd like to book a consultation..."
                required
                className={INPUT_CLASS}
              />
            </div>
            <Button type="submit" className="w-full py-3.5" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : (
                <>
                  Send Consultation Request <Icon name="arrow" className="w-4 h-4" />
                </>
              )}
            </Button>

            {status === "sent" && (
              <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3 text-center font-semibold" role="status">
                ✓ Thanks! Your consultation request has been sent.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-center font-semibold" role="alert">
                Something went wrong — please try again or email us directly.
              </p>
            )}

            <p className="text-xs text-slate-400 text-center">
              Your details are only used to respond to your enquiry.
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------
   Footer
--------------------------------------------- */

function Footer() {
  const col = "font-bold text-white mb-4";
  const link = "text-slate-400 hover:text-brand-sky transition";

  return (
    <footer className="bg-brand-ink text-slate-300 pt-16 pb-8">
      <Container className="grid sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr] gap-10 mb-12">
        <div>
          <a href="#home" className="inline-block bg-white rounded-xl px-3 py-2 mb-5" aria-label="Aviskan Technologies home">
            <img src={LOGO_SRC} alt="Aviskan Technologies" className="h-10 w-auto" />
          </a>
          <p className="text-sm text-slate-400 leading-relaxed mb-5">
            Aviskan Technologies designs and builds AI-powered software, SaaS platforms
            and automation systems for ambitious businesses.
          </p>
          <div className="flex gap-3">
            {[
              { href: "https://www.facebook.com", src: FacebookIcon, alt: "Facebook" },
              { href: "https://www.linkedin.com", src: LinkedinIcon, alt: "LinkedIn" },
              { href: "https://www.youtube.com", src: YoutubeIcon, alt: "YouTube" },
            ].map((s) => (
              <a
                key={s.alt}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition"
              >
                <img src={s.src} alt={s.alt} className="w-5 h-5 rounded-sm" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className={col}>Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={col}>Services</h4>
          <ul className="space-y-2.5 text-sm">
            {["Website Development", "SaaS Product Engineering", "Generative AI & AI Agents", "WhatsApp Automations", "CRM / ERP Integrations"].map((item) => (
              <li key={item}>
                <a href="#services" className={link}>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={col}>Stay Updated</h4>
          <p className="text-sm text-slate-400 mb-4">
            Get practical AI and engineering insights in your inbox.
          </p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Email address"
              aria-label="Email address"
              className="min-w-0 flex-1 rounded-lg bg-white/5 border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-brand-sky"
            />
            <button className="rounded-lg bg-brand-orange hover:bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition">
              Join
            </button>
          </form>
        </div>
      </Container>

      <Container className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between gap-4 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Aviskan Technologies. All rights reserved.</p>
        <div className="flex gap-6">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </Container>
    </footer>
  );
}

/* ---------------------------------------------
   App
--------------------------------------------- */

function App() {
  return (
    <div className="bg-white text-brand-ink font-sans">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Ecosystem />
        <Process />
        <PricingConfigurator />
        <VisualizedAutomations />
        <Projects />
        <Testimonials />
        <FAQ />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
