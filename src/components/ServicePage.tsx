import { motion } from "framer-motion";
import { ArrowLeft, Calendar, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ReactNode, useState } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export interface FAQ { q: string; a: string; }

interface Props {
  badge: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  intro: string;
  faqs: FAQ[];
  bookingHref?: string;
  heroImage?: string;
  category?: string;
  readTime?: string;
  pullQuote?: string;
}

export default function ServicePage({
  badge, title, subtitle, icon, intro, faqs,
  bookingHref = "https://health.healow.com/PHPC",
  heroImage = "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1600&h=900&fit=crop",
  category = "Primary Care",
  readTime = "5 min read",
  pullQuote = "Your health is our priority — same-day care, no long waits.",
}: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white">

      {/* ── HERO — full-bleed magazine cover ── */}
      <div className="relative h-[92vh] min-h-[600px] overflow-hidden">
        {/* Image */}
        <motion.img
          src={heroImage}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Gradient overlays */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(2,8,23,0.35) 0%, rgba(2,8,23,0.1) 40%, rgba(2,8,23,0.75) 75%, rgba(2,8,23,0.97) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(2,8,23,0.5) 0%, transparent 60%)" }} />

        {/* Top nav bar */}
        <div className="absolute top-0 left-0 right-0 px-8 py-6 flex items-center justify-between z-10">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: EASE }}>
            <Link to="/"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors"
              style={{ color: "rgba(255,255,255,0.6)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}>
              <ArrowLeft size={14} /> ProMed Health
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: EASE }}>
            <a href={bookingHref} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-full text-white"
              style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)", backdropFilter: "blur(12px)" }}>
              <Calendar size={12} /> Book Now
            </a>
          </motion.div>
        </div>

        {/* Hero text — bottom left, magazine style */}
        <div className="absolute bottom-0 left-0 right-0 px-8 md:px-16 pb-14 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: EASE }}
            className="flex items-center gap-3 mb-5"
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(59,130,246,0.9)" }}>
              {icon}
            </div>
            <span className="text-xs font-black uppercase tracking-[0.3em]" style={{ color: "#60a5fa" }}>{category}</span>
            <span style={{ color: "rgba(255,255,255,0.3)" }}>·</span>
            <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.45)" }}>{readTime}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.75, ease: EASE }}
            className="font-black text-white leading-[0.95] mb-5"
            style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.65, ease: EASE }}
            className="text-base md:text-lg max-w-2xl leading-relaxed"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            {subtitle}
          </motion.p>

          {/* Issue tag */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest"
            style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.5)" }}
          >
            {badge}
          </motion.div>
        </div>

        {/* Vertical label — right edge, magazine style */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
          <div className="w-px h-16" style={{ background: "rgba(255,255,255,0.2)" }} />
          <span className="text-[9px] font-black uppercase tracking-[0.4em] rotate-90 whitespace-nowrap" style={{ color: "rgba(255,255,255,0.3)" }}>
            ProMed Health Primary Care
          </span>
          <div className="w-px h-16" style={{ background: "rgba(255,255,255,0.2)" }} />
        </div>
      </div>

      {/* ── ARTICLE BODY ── */}
      <div className="bg-white">

        {/* Thin rule with issue info */}
        <div className="max-w-6xl mx-auto px-8 md:px-16 py-6 flex items-center justify-between"
          style={{ borderBottom: "1px solid #e5e7eb" }}>
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black uppercase tracking-[0.3em]" style={{ color: "#3b82f6" }}>ProMed Health</span>
            <span className="text-[10px]" style={{ color: "#9ca3af" }}>·</span>
            <span className="text-[10px] font-medium uppercase tracking-widest" style={{ color: "#9ca3af" }}>Patient Guide</span>
          </div>
          <a href={bookingHref} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest transition-colors"
            style={{ color: "#3b82f6" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#1d4ed8")}
            onMouseLeave={e => (e.currentTarget.style.color = "#3b82f6")}>
            Schedule Visit <ChevronRight size={11} />
          </a>
        </div>

        {/* Two-column layout */}
        <div className="max-w-6xl mx-auto px-8 md:px-16 py-14 grid lg:grid-cols-[1fr_340px] gap-16">

          {/* ── LEFT: Article content ── */}
          <div>
            {/* Drop cap intro */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: EASE }}
              className="mb-12"
            >
              <p className="text-lg leading-[1.85]" style={{ color: "#374151" }}>
                <span className="float-left font-black leading-[0.8] mr-3 mt-1"
                  style={{ fontFamily: "Playfair Display, serif", fontSize: "5.5rem", color: "#1d4ed8", lineHeight: "0.82" }}>
                  {intro[0]}
                </span>
                {intro.slice(1)}
              </p>
            </motion.div>

            {/* Pull quote */}
            <motion.blockquote
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: EASE }}
              className="my-12 pl-8 py-2"
              style={{ borderLeft: "4px solid #3b82f6" }}
            >
              <p className="text-2xl md:text-3xl font-black leading-tight italic"
                style={{ fontFamily: "Playfair Display, serif", color: "#0f172a" }}>
                "{pullQuote}"
              </p>
              <cite className="block mt-4 text-xs font-bold uppercase tracking-widest not-italic" style={{ color: "#3b82f6" }}>
                — ProMed Health Primary Care
              </cite>
            </motion.blockquote>

            {/* FAQ section — accordion style */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <div className="flex items-center gap-4 mb-8" style={{ borderBottom: "2px solid #0f172a", paddingBottom: "12px" }}>
                <span className="text-[10px] font-black uppercase tracking-[0.35em]" style={{ color: "#3b82f6" }}>Q&A</span>
                <h2 className="text-xl font-black" style={{ fontFamily: "Playfair Display, serif", color: "#0f172a" }}>
                  Everything You Need to Know
                </h2>
              </div>

              <div className="flex flex-col" style={{ gap: "0" }}>
                {faqs.map((faq, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.5, ease: EASE }}
                    style={{ borderBottom: "1px solid #e5e7eb" }}
                  >
                    <button
                      className="w-full flex items-start justify-between gap-4 py-5 text-left group"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    >
                      <div className="flex items-start gap-4">
                        <span className="text-xs font-black mt-0.5 flex-shrink-0 w-6 text-right"
                          style={{ color: "#3b82f6", fontFamily: "Playfair Display, serif", fontSize: "1rem" }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-bold text-sm leading-snug group-hover:text-blue-600 transition-colors"
                          style={{ color: openFaq === i ? "#1d4ed8" : "#0f172a" }}>
                          {faq.q}
                        </span>
                      </div>
                      <motion.div
                        animate={{ rotate: openFaq === i ? 90 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex-shrink-0 mt-0.5"
                      >
                        <ChevronRight size={16} color={openFaq === i ? "#1d4ed8" : "#9ca3af"} />
                      </motion.div>
                    </button>

                    <motion.div
                      initial={false}
                      animate={{ height: openFaq === i ? "auto" : 0, opacity: openFaq === i ? 1 : 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pl-10 text-sm leading-relaxed" style={{ color: "#6b7280" }}>
                        {faq.a}
                      </p>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT: Sidebar ── */}
          <div className="lg:border-l lg:pl-10" style={{ borderColor: "#e5e7eb" }}>

            {/* Book CTA card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE }}
              className="rounded-2xl overflow-hidden mb-8"
              style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)" }}
            >
              <div className="p-7">
                <span className="text-[9px] font-black uppercase tracking-[0.35em]" style={{ color: "#60a5fa" }}>Get Started</span>
                <h3 className="text-xl font-black text-white mt-2 mb-3 leading-tight"
                  style={{ fontFamily: "Playfair Display, serif" }}>
                  Ready to Schedule Your Visit?
                </h3>
                <p className="text-xs leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.5)" }}>
                  Same-day and next-day appointments available. Most major insurance plans accepted.
                </p>
                <a href={bookingHref} target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm text-white transition-all"
                  style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)", boxShadow: "0 8px 24px rgba(59,130,246,0.4)" }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 12px 32px rgba(59,130,246,0.55)")}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 8px 24px rgba(59,130,246,0.4)")}>
                  <Calendar size={14} /> Book Appointment
                </a>
              </div>
            </motion.div>

            {/* Quick facts */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6, ease: EASE }}
              className="mb-8"
            >
              <div className="flex items-center gap-3 mb-5 pb-3" style={{ borderBottom: "2px solid #0f172a" }}>
                <span className="text-[9px] font-black uppercase tracking-[0.35em]" style={{ color: "#3b82f6" }}>At a Glance</span>
              </div>
              {[
                { label: "Insurance", value: "Most major plans accepted" },
                { label: "Walk-ins", value: "Welcome, based on availability" },
                { label: "Prescriptions", value: "Sent directly to your pharmacy" },
                { label: "Location", value: "Frisco, TX — Suite 110" },
                { label: "Phone", value: "945-221-6442" },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col py-3" style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <span className="text-[9px] font-black uppercase tracking-widest mb-0.5" style={{ color: "#9ca3af" }}>{label}</span>
                  <span className="text-sm font-semibold" style={{ color: "#0f172a" }}>{value}</span>
                </div>
              ))}
            </motion.div>

            {/* Related services */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6, ease: EASE }}
            >
              <div className="flex items-center gap-3 mb-5 pb-3" style={{ borderBottom: "2px solid #0f172a" }}>
                <span className="text-[9px] font-black uppercase tracking-[0.35em]" style={{ color: "#3b82f6" }}>Also Available</span>
              </div>
              {[
                { label: "Same Day Visit",         href: "/services/same-day-visit" },
                { label: "Annual Physical Exam",    href: "/services/annual-visit" },
                { label: "Women's Care",            href: "/services/womens-care" },
                { label: "Preventive Care",         href: "/services/preventive-care" },
                { label: "Diabetes Management",     href: "/services/diabetes" },
                { label: "Hypertension",            href: "/services/hypertension" },
                { label: "Heart Disease",           href: "/services/heart-disease" },
                { label: "High Cholesterol",        href: "/services/cholesterol" },
                { label: "Covid & Flu Testing",     href: "/services/covid-flu-testing" },
                { label: "Thyroid Health",          href: "/services/thyroid" },
                { label: "Weight Loss",             href: "/services/weight-loss" },
                { label: "Arthritis",               href: "/services/arthritis" },
                { label: "Chronic Care Mgmt",       href: "/services/chronic-care" },
                { label: "Geriatric Care",          href: "/services/geriatric-care" },
                { label: "Medicare",                href: "/services/medicare" },
                { label: "Medicare Advantage",      href: "/services/medicare-advantage" },
                { label: "Televisit",               href: "https://health.healow.com/PHPC" },
              ].filter(s => s.href !== window.location.pathname).slice(0, 5).map(({ label, href }) => (
                href.startsWith('/') ? (
                  <Link key={label} to={href}
                    className="flex items-center justify-between py-3 group transition-colors"
                    style={{ borderBottom: "1px solid #f3f4f6", color: "#374151" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#1d4ed8")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#374151")}>
                    <span className="text-sm font-semibold">{label}</span>
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ) : (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-between py-3 group transition-colors"
                    style={{ borderBottom: "1px solid #f3f4f6", color: "#374151" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#1d4ed8")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#374151")}>
                    <span className="text-sm font-semibold">{label}</span>
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                )
              ))}
            </motion.div>
          </div>
        </div>

        {/* ── FULL-WIDTH FOOTER BAND ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden py-20 px-8 md:px-16 text-center"
          style={{ background: "linear-gradient(135deg, #020817 0%, #0f172a 50%, #1e3a8a 100%)" }}
        >
          {/* Dot grid */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.06]"
            style={{ backgroundImage: "radial-gradient(circle, rgba(59,130,246,0.5) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

          <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-4" style={{ color: "#60a5fa" }}>
            ProMed Health Primary Care
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight"
            style={{ fontFamily: "Playfair Display, serif" }}>
            Your Health, Our Priority.
          </h2>
          <p className="text-sm max-w-lg mx-auto mb-8" style={{ color: "rgba(255,255,255,0.45)" }}>
            Comprehensive primary care in Frisco, TX. Same-day visits, televisits, and more.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={bookingHref} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-bold text-sm text-white"
              style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)", boxShadow: "0 8px 32px rgba(59,130,246,0.4)" }}>
              <Calendar size={14} /> Book Appointment
            </a>
            <Link to="/"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-bold text-sm text-white"
              style={{ border: "1.5px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.06)" }}>
              <ArrowLeft size={14} /> Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
