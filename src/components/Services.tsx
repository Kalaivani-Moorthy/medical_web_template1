import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Activity, Baby, Shield, Microscope, Heart, Thermometer,
  BarChart2, Stethoscope, Syringe, ArrowRight, ArrowUpRight,
} from "lucide-react";

const services = [
  { icon: Stethoscope, title: "Same Day Visit",         desc: "Prompt care for acute illnesses without long wait times.",       href: "/services/same-day-visit" },
  { icon: Shield,      title: "Annual Physical",        desc: "Comprehensive yearly exams to keep your health on track.",       href: "/services/annual-visit" },
  { icon: Baby,        title: "Women's Care",           desc: "Wellness exams and preventive screenings for women.",            href: "/services/womens-care" },
  { icon: Activity,    title: "Preventive Care",        desc: "Vaccinations and lifestyle guidance to prevent illness.",        href: "/services/preventive-care" },
  { icon: Syringe,     title: "Diabetes Management",    desc: "A1c monitoring, medication management & education.",            href: "/services/diabetes" },
  { icon: Heart,       title: "Hypertension",           desc: "Blood pressure monitoring and medication management.",          href: "/services/hypertension" },
  { icon: Heart,       title: "Heart Disease",          desc: "Cardiovascular risk assessment for heart health.",              href: "/services/heart-disease" },
  { icon: BarChart2,   title: "High Cholesterol",       desc: "Cholesterol testing, dietary guidance, medication.",            href: "/services/cholesterol" },
  { icon: Microscope,  title: "Covid & Flu Testing",    desc: "Rapid testing with prompt results and treatment plans.",        href: "/services/covid-flu-testing" },
  { icon: Thermometer, title: "Televisit",              desc: "Convenient video consultations from your home.",                href: "https://health.healow.com/PHPC" },
];

const row1 = [...services.slice(0, 5), ...services.slice(0, 5)];
const row2 = [...services.slice(5),    ...services.slice(5)];

const cardMotionProps = {
  whileHover: { scale: 1.04, y: -6, boxShadow: '0 20px 48px rgba(59,130,246,0.2)' },
  transition: { type: 'spring' as const, stiffness: 320, damping: 20 },
  className: 'group flex-shrink-0 w-[240px] backdrop-blur-sm rounded-2xl p-6 flex flex-col gap-3 cursor-pointer transition-all duration-300',
  style: { background: 'rgba(59,130,246,0.07)', border: '1px solid rgba(59,130,246,0.18)' },
};

function CardContent({ s }: { s: typeof services[0] }) {
  return (
    <>
      <motion.div
        className="w-12 h-12 rounded-xl flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, rgba(29,78,216,0.3), rgba(59,130,246,0.2))', border: '1px solid rgba(59,130,246,0.3)' }}
        whileHover={{ scale: 1.12, rotate: 6 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        <s.icon size={22} color="#60a5fa" />
      </motion.div>
      <div>
        <h3 className="font-heading font-bold text-sm text-white mb-1.5 leading-tight">{s.title}</h3>
        <p className="text-white/50 text-xs leading-relaxed group-hover:text-white/70 transition-colors">{s.desc}</p>
      </div>
      <div className="mt-auto flex items-center gap-1 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: '#60a5fa' }}>
        Learn more <ArrowRight size={11} />
      </div>
    </>
  );
}

function ServiceCard({ s }: { s: typeof services[0] }) {
  if (s.href.startsWith('/')) {
    return (
      <motion.div {...cardMotionProps}>
        <Link to={s.href} className="contents"><CardContent s={s} /></Link>
      </motion.div>
    );
  }
  return (
    <motion.a href={s.href} target="_blank" rel="noopener noreferrer" {...cardMotionProps}>
      <CardContent s={s} />
    </motion.a>
  );
}

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });

  /* Header parallax */
  const titleY  = useTransform(scrollYProgress, [0, 0.4], [80, 0]);
  const titleOp = useTransform(scrollYProgress, [0, 0.28], [0, 1]);

  /* Background parallax layers */
  const bgY     = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const blob1Y  = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const blob2Y  = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  /* Section perspective collapse — starts tilted toward viewer, snaps flat */
  const sectionRotX = useTransform(scrollYProgress, [0, 0.22], [16, 0]);
  const sectionSc   = useTransform(scrollYProgress, [0, 0.22], [0.86, 1]);
  const sectionOp   = useTransform(scrollYProgress, [0, 0.12], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-28 overflow-hidden relative"
      style={{ background: "linear-gradient(170deg, #020817 0%, #0a0f1e 50%, #0c1a3a 100%)" }}
    >
      {/* ── Parallax bg blobs ── */}
      <motion.div className="absolute pointer-events-none" style={{ y: blob1Y }}>
        <div className="absolute -left-40 top-20 w-[500px] h-[500px] rounded-full opacity-[0.12]"
          style={{ background: "radial-gradient(circle, rgba(29,78,216,0.6) 0%, transparent 70%)" }} />
      </motion.div>
      <motion.div className="absolute pointer-events-none w-full" style={{ y: blob2Y }}>
        <div className="absolute right-0 bottom-0 w-[400px] h-[400px] rounded-full opacity-[0.1]"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.5) 0%, transparent 70%)" }} />
      </motion.div>

      {/* ── Dot grid ── */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(59,130,246,0.4) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
        }}
      />

      {/* ── Animated horizontal rule ── */}
      <motion.div
        className="absolute top-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ width: 0, left: "50%" }}
        whileInView={{ width: "100%", left: "0%" }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.div
        className="relative"
        style={{
          rotateX: sectionRotX,
          scale: sectionSc,
          opacity: sectionOp,
          transformStyle: "preserve-3d",
          perspective: "1400px",
        }}
      >
        {/* ── Scroll-parallax header ── */}
        <motion.div
          className="text-center mb-16 px-4"
          style={{ y: titleY, opacity: titleOp }}
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0, filter: "blur(8px)" }}
            whileInView={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block bg-white/10 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 border border-white/15"
          >
            Our Services
          </motion.div>

          <div className="overflow-hidden">
            {"Comprehensive Primary Care Services".split(" ").map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-2 font-heading text-3xl md:text-5xl font-extrabold text-white leading-tight"
                initial={{ y: "110%", filter: "blur(10px)" }}
                whileInView={{ y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            ))}
          </div>

          <motion.p
            className="text-white/50 mt-4 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            From routine checkups to chronic disease management — the full spectrum of primary care.
          </motion.p>
        </motion.div>

        {/* ── Row 1 — scrolls LEFT ── */}
        <div className="mb-4 relative">
          {/* Edge fades */}
          <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, #020817, transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, #020817, transparent)" }} />
          <motion.div
            className="flex gap-4 px-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            style={{ width: "max-content" }}
          >
            {row1.map((s, i) => <ServiceCard key={`r1-${i}`} s={s} />)}
          </motion.div>
        </div>

        {/* ── Row 2 — scrolls RIGHT ── */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, #0a0f1e, transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, #0a0f1e, transparent)" }} />
          <motion.div
            className="flex gap-4 px-4"
            animate={{ x: ["-50%", "0%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            style={{ width: "max-content" }}
          >
            {row2.map((s, i) => <ServiceCard key={`r2-${i}`} s={s} />)}
          </motion.div>
        </div>

        {/* ── CTA ── */}
        <motion.div
          className="text-center mt-14 px-4"
          style={{ perspective: "800px" }}
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.96 }}>
            <a href="https://promedhealthmd.com/services/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-9 font-semibold text-sm text-white transition-all duration-300 py-3"
              style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 8px 32px rgba(59,130,246,0.4)' }}>
              View All Services
              <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
