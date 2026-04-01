import { motion } from "framer-motion";
import { CheckCircle2, MapPin, Phone, Star, Award, Users } from "lucide-react";

const highlights = [
  "Board-certified primary care physicians",
  "Accepting most major insurance plans",
  "Same-day and next-day appointments",
  "Bilingual staff available",
  "Integrated patient portal access",
  "Televisit options available",
];

const stats = [
  { icon: Award, value: "10+", label: "Years Experience" },
  { icon: Users, value: "5K+", label: "Patients Served" },
  { icon: Star,  value: "4.9", label: "Patient Rating" },
];

const EASE = [0.22, 1, 0.36, 1] as const
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65, ease: EASE, delay },
});

export default function About() {
  return (
    <section id="about" className="py-24 overflow-hidden relative bg-white">

      {/* Subtle top accent line */}
      <motion.div
        className="absolute top-0 left-0 h-1 rounded-full"
        style={{ background: "linear-gradient(90deg, #1d4ed8, #60a5fa, transparent)" }}
        initial={{ width: 0 }}
        whileInView={{ width: "40%" }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section label */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-16">
          <div className="h-px w-10" style={{ background: "#3b82f6" }} />
          <span className="text-xs font-black tracking-[0.3em] uppercase" style={{ color: "#3b82f6" }}>
            About ProMed Health
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── LEFT: Image column ── */}
          <motion.div
            initial={{ opacity: 0, x: -48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Blue decorative block behind image */}
            <div
              className="absolute -left-4 -top-4 w-full h-full rounded-3xl -z-10"
              style={{ background: "linear-gradient(135deg, rgba(29,78,216,0.08), rgba(59,130,246,0.05))", border: "1px solid rgba(59,130,246,0.12)" }}
            />

            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ boxShadow: "0 32px 80px rgba(59,130,246,0.15)" }}>
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=700&fit=crop&crop=top"
                alt="Dr. Kavitha Ilayaraja"
                className="w-full h-[480px] object-cover object-top"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,15,30,0.82) 0%, rgba(10,15,30,0.1) 55%, transparent 100%)" }} />

              {/* Doctor info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  <p className="text-white font-bold text-xl mb-1" style={{ fontFamily: "Playfair Display, serif" }}>
                    Dr. Kavitha Ilayaraja, MD
                  </p>
                  <p className="text-sm font-medium" style={{ color: "#93c5fd" }}>
                    Primary Care Physician · Internal Medicine
                  </p>
                  <div className="flex items-center gap-1 mt-2">
                    {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#60a5fa" color="#60a5fa" />)}
                    <span className="text-xs ml-1" style={{ color: "rgba(255,255,255,0.6)" }}>Top-rated physician</span>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Floating stats card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, type: "spring", stiffness: 200, damping: 18 }}
              whileHover={{ y: -4 }}
              className="absolute -bottom-8 -right-4 rounded-2xl p-5 hidden md:block"
              style={{ background: "white", border: "1px solid rgba(59,130,246,0.15)", boxShadow: "0 16px 48px rgba(59,130,246,0.14)" }}
            >
              <div className="flex gap-5">
                {stats.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="text-center">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-1.5"
                      style={{ background: "rgba(59,130,246,0.08)" }}>
                      <Icon size={15} color="#3b82f6" />
                    </div>
                    <div className="text-lg font-black leading-none" style={{ color: "#1d4ed8", fontFamily: "Playfair Display, serif" }}>{value}</div>
                    <div className="text-[10px] mt-0.5" style={{ color: "rgba(15,23,42,0.5)" }}>{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Location badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="absolute -left-4 top-8 rounded-xl px-4 py-2.5 flex items-center gap-2 hidden md:flex"
              style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)", boxShadow: "0 8px 24px rgba(59,130,246,0.35)" }}
            >
              <MapPin size={13} className="text-white" />
              <span className="text-white text-xs font-bold">Frisco, TX</span>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Text column ── */}
          <div className="space-y-7">

            <motion.div {...fadeUp(0.1)}>
              <h2 className="text-4xl md:text-5xl font-black leading-[1.08] mb-5" style={{ fontFamily: "Playfair Display, serif", color: "#0f172a" }}>
                Your Trusted{" "}
                <span style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  Primary Care
                </span>{" "}
                Partner
              </h2>
              <p className="text-base leading-relaxed" style={{ color: "rgba(15,23,42,0.6)" }}>
                Welcome to ProMed Health Primary Care, where your health is our priority. Conveniently located in Frisco, our practice is dedicated to providing exceptional healthcare services under the expert guidance of Dr. Kavitha Ilayaraja, who brings several years of experience in internal medicine and primary care specialty.
              </p>
            </motion.div>

            <motion.p {...fadeUp(0.2)} className="text-base leading-relaxed" style={{ color: "rgba(15,23,42,0.6)" }}>
              At ProMed Health, we believe in fostering strong patient-provider relationships built on trust, compassion, and personalized care. Whether you're in need of preventive screenings, managing chronic conditions, or seeking treatment for acute illnesses, Dr. Ilayaraja and our team are here to support you every step of the way.
            </motion.p>

            {/* Highlights grid */}
            <motion.ul {...fadeUp(0.25)} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.06, duration: 0.5 }}
                  className="flex items-center gap-2.5 text-sm font-medium"
                  style={{ color: "#0f172a" }}
                >
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(59,130,246,0.1)" }}>
                    <CheckCircle2 size={13} color="#3b82f6" />
                  </div>
                  {h}
                </motion.li>
              ))}
            </motion.ul>

            {/* Contact info */}
            <motion.div {...fadeUp(0.35)} className="rounded-2xl p-5 flex flex-col sm:flex-row gap-4"
              style={{ background: "rgba(59,130,246,0.04)", border: "1px solid rgba(59,130,246,0.12)" }}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)" }}>
                  <Phone size={15} className="text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "rgba(15,23,42,0.4)" }}>Call Us</p>
                  <p className="text-sm font-bold" style={{ color: "#0f172a" }}>945-221-6442</p>
                </div>
              </div>
              <div className="w-px hidden sm:block" style={{ background: "rgba(59,130,246,0.15)" }} />
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)" }}>
                  <MapPin size={15} className="text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "rgba(15,23,42,0.4)" }}>Location</p>
                  <p className="text-sm font-bold" style={{ color: "#0f172a" }}>11691 Independence Pkwy, Suite 110, Frisco, TX</p>
                </div>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div {...fadeUp(0.45)} className="flex flex-wrap gap-3 pt-1">
              <motion.a
                href="https://health.healow.com/PHPC" target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-white"
                style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)", boxShadow: "0 8px 24px rgba(59,130,246,0.35)" }}
              >
                Book Appointment
              </motion.a>
              <motion.a
                href="https://promedhealthmd.com/physicians/" target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm"
                style={{ border: "1.5px solid rgba(59,130,246,0.3)", color: "#1d4ed8", background: "rgba(59,130,246,0.04)" }}
              >
                Meet Our Physicians
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
