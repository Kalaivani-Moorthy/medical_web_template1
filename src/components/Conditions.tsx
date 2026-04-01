import { motion } from 'framer-motion'
import { Activity, Heart, Droplets, Thermometer, Scale, Smile, Zap, Waves, ArrowRight, Phone } from 'lucide-react'

const CONDITIONS = [
  { icon: Droplets,    label: 'Diabetes & Pre-Diabetes', desc: 'Glucose monitoring & lifestyle management.' },
  { icon: Heart,       label: 'Hypertension',            desc: 'Blood pressure control & medication plans.' },
  { icon: Activity,    label: 'High Cholesterol',        desc: 'Lipid management through diet & medicine.' },
  { icon: Thermometer, label: 'Thyroid Disorders',       desc: 'Thyroid testing & hormone optimization.' },
  { icon: Scale,       label: 'Obesity',                 desc: 'Weight management & nutrition guidance.' },
  { icon: Smile,       label: 'Anxiety & Depression',    desc: 'Mental health integrated with primary care.' },
  { icon: Zap,         label: 'Chronic Fatigue',         desc: 'Root-cause diagnosis & energy restoration.' },
  { icon: Waves,       label: 'Hormone Imbalance',       desc: 'Hormone therapy tailored to your needs.' },
]

const EASE = [0.22, 1, 0.36, 1] as const

export default function Conditions() {
  return (
    <section id="conditions" className="relative overflow-hidden bg-white">

      {/* ── Top wave divider ── */}
      <div className="w-full overflow-hidden leading-none" style={{ marginBottom: '-2px' }}>
        <svg viewBox="0 0 1440 60" className="w-full block" style={{ background: '#f0f5ff' }} preserveAspectRatio="none">
          <path d="M0,0 C360,60 1080,0 1440,40 L1440,0 Z" fill="white"/>
        </svg>
      </div>

      {/* ── Main content on light blue-tinted bg ── */}
      <div className="py-24" style={{ background: 'linear-gradient(180deg, #f0f5ff 0%, #e8f0fe 100%)' }}>

        {/* ── Medical doodles ── */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden>

          {/* ECG line — full width */}
          <svg className="absolute w-full" style={{ top: '12%', height: '50px', opacity: 0.12 }}
            viewBox="0 0 1440 50" preserveAspectRatio="none" fill="none">
            <polyline
              points="0,25 100,25 120,25 132,4 140,46 147,1 154,49 161,25 185,25 320,25 340,25 352,4 360,46 367,1 374,49 381,25 405,25 540,25 560,25 572,4 580,46 587,1 594,49 601,25 625,25 760,25 780,25 792,4 800,46 807,1 814,49 821,25 845,25 980,25 1000,25 1012,4 1020,46 1027,1 1034,49 1041,25 1065,25 1200,25 1220,25 1232,4 1240,46 1247,1 1254,49 1261,25 1285,25 1440,25"
              stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              style={{ strokeDasharray: 5000, strokeDashoffset: 5000, animation: 'ecgDraw 5s linear 0.3s forwards' }}
            />
          </svg>

          {/* Stethoscope top-left */}
          <motion.svg className="absolute" style={{ left: '-10px', top: '8%', width: '180px', height: '180px', opacity: 0.07 }}
            viewBox="0 0 120 120" fill="none"
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 0.07, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 1.2 }}>
            <circle cx="88" cy="88" r="18" stroke="#1d4ed8" strokeWidth="5" fill="none"/>
            <circle cx="88" cy="88" r="8" fill="#1d4ed8" fillOpacity="0.4"/>
            <path d="M22 22 Q22 58 58 58 Q94 58 94 78" stroke="#1d4ed8" strokeWidth="5" fill="none" strokeLinecap="round"/>
            <circle cx="22" cy="22" r="8" stroke="#1d4ed8" strokeWidth="4" fill="none"/>
            <circle cx="38" cy="22" r="8" stroke="#1d4ed8" strokeWidth="4" fill="none"/>
            <line x1="30" y1="14" x2="30" y2="22" stroke="#1d4ed8" strokeWidth="4" strokeLinecap="round"/>
          </motion.svg>

          {/* DNA right side */}
          <motion.svg className="absolute" style={{ right: '30px', top: '20%', width: '70px', height: '260px', opacity: 0.07 }}
            viewBox="0 0 60 200" fill="none"
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 0.07, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 1.3, delay: 0.2 }}>
            <path d="M10 0 Q50 25 10 50 Q50 75 10 100 Q50 125 10 150 Q50 175 10 200" stroke="#1d4ed8" strokeWidth="3" fill="none" strokeLinecap="round"/>
            <path d="M50 0 Q10 25 50 50 Q10 75 50 100 Q10 125 50 150 Q10 175 50 200" stroke="#3b82f6" strokeWidth="3" fill="none" strokeLinecap="round"/>
            {[25, 75, 125, 175].map(y => (
              <line key={y} x1="10" y1={y} x2="50" y2={y} stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round"/>
            ))}
          </motion.svg>

          {/* Cross top-right */}
          <motion.svg className="absolute" style={{ right: '140px', top: '5%', width: '55px', height: '55px', opacity: 0.1 }}
            viewBox="0 0 60 60" fill="none"
            initial={{ opacity: 0, scale: 0.3, rotate: 45 }} whileInView={{ opacity: 0.1, scale: 1, rotate: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3, type: 'spring', stiffness: 200 }}>
            <rect x="22" y="4" width="16" height="52" rx="7" fill="#1d4ed8"/>
            <rect x="4" y="22" width="52" height="16" rx="7" fill="#1d4ed8"/>
          </motion.svg>

          {/* Pill bottom-left */}
          <motion.svg className="absolute" style={{ left: '50px', bottom: '15%', width: '130px', height: '55px', opacity: 0.08 }}
            viewBox="0 0 120 50" fill="none"
            initial={{ opacity: 0, rotate: 10 }} whileInView={{ opacity: 0.08, rotate: -18 }}
            viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 }}>
            <rect x="3" y="3" width="114" height="44" rx="22" stroke="#1d4ed8" strokeWidth="3.5" fill="none"/>
            <line x1="60" y1="3" x2="60" y2="47" stroke="#1d4ed8" strokeWidth="3"/>
            <rect x="3" y="3" width="57" height="44" rx="22" fill="#1d4ed8" fillOpacity="0.1"/>
          </motion.svg>

          {/* Heart bottom-right */}
          <motion.svg className="absolute" style={{ right: '60px', bottom: '10%', width: '90px', height: '90px', opacity: 0.08 }}
            viewBox="0 0 80 80" fill="none"
            initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 0.08, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.5, type: 'spring' }}
            animate={{ scale: [1, 1.07, 1] }}>
            <path d="M40 68 C40 68 6 46 6 24 C6 13 14 6 24 6 C31 6 37 10 40 15 C43 10 49 6 56 6 C66 6 74 13 74 24 C74 46 40 68 40 68Z"
              stroke="#ef4444" strokeWidth="3.5" fill="#ef4444" fillOpacity="0.15"/>
          </motion.svg>

          {/* Scattered mini crosses */}
          {([[90, 30], [8, 55], [85, 70], [45, 88], [60, 5]] as [number, number][]).map(([x, y], i) => (
            <motion.svg key={i} className="absolute" style={{ left: `${x}%`, top: `${y}%`, width: '22px', height: '22px', opacity: 0.09 }}
              viewBox="0 0 24 24" fill="none"
              initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 0.09, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.5 + i * 0.1, type: 'spring' }}>
              <rect x="9" y="1" width="6" height="22" rx="3" fill="#1d4ed8"/>
              <rect x="1" y="9" width="22" height="6" rx="3" fill="#1d4ed8"/>
            </motion.svg>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">

          {/* ── Header ── */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)' }}>
                  <Activity size={16} className="text-white" />
                </div>
                <span className="text-xs font-black tracking-[0.3em] uppercase" style={{ color: '#3b82f6' }}>
                  What We Treat
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black leading-[1.1]"
                style={{ fontFamily: 'Playfair Display, serif', color: '#0f172a' }}>
                Conditions <br />
                <span style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  We Treat
                </span>
              </h2>
            </motion.div>

            <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
              className="text-base max-w-sm lg:text-right" style={{ color: 'rgba(15,23,42,0.55)' }}>
              Evidence-based, personalized treatment plans for a wide range of chronic and acute conditions.
            </motion.p>
          </div>

          {/* ── Cards ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {CONDITIONS.map(({ icon: Icon, label, desc }, i) => (
              <motion.div key={label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                whileHover={{ y: -8, boxShadow: '0 24px 60px rgba(59,130,246,0.14)' }}
                className="group relative bg-white rounded-2xl p-6 flex flex-col gap-4 cursor-default overflow-hidden"
                style={{ border: '1px solid rgba(59,130,246,0.1)', boxShadow: '0 4px 20px rgba(59,130,246,0.06)', transition: 'all 0.3s ease' }}>

                {/* Number watermark */}
                <span className="absolute top-3 right-4 text-6xl font-black leading-none select-none"
                  style={{ color: 'rgba(59,130,246,0.05)', fontFamily: 'Playfair Display, serif' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Blue left border on hover */}
                <motion.div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl origin-top"
                  style={{ background: 'linear-gradient(to bottom, #1d4ed8, #60a5fa)' }}
                  initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.08 }} />

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #eff6ff, #dbeafe)', border: '1px solid rgba(59,130,246,0.2)' }}>
                  <Icon size={22} color="#1d4ed8" />
                </div>

                {/* Text */}
                <div className="flex-1">
                  <h3 className="font-bold text-sm mb-2 leading-tight" style={{ color: '#0f172a' }}>{label}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(15,23,42,0.5)' }}>{desc}</p>
                </div>

                {/* Learn more */}
                <div className="flex items-center gap-1.5 text-xs font-bold opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300"
                  style={{ color: '#1d4ed8' }}>
                  Learn more <ArrowRight size={12} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* ── CTA ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
            className="relative rounded-3xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #0c1a3a 100%)', boxShadow: '0 24px 64px rgba(10,15,30,0.2)' }}>

            {/* Decorative circles */}
            <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)' }} />
            <div className="absolute -left-8 -bottom-8 w-40 h-40 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(96,165,250,0.1) 0%, transparent 70%)' }} />

            <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6 px-8 py-8">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 8px 24px rgba(59,130,246,0.4)' }}>
                  <Phone size={22} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-white text-lg mb-0.5" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Don't see your condition?
                  </p>
                  <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    We treat many more — our team is ready to help you today.
                  </p>
                </div>
              </div>
              <motion.a href="#contact"
                whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}
                className="flex-shrink-0 inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm text-white"
                style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 8px 28px rgba(59,130,246,0.45)', whiteSpace: 'nowrap' }}>
                Ask Our Team <ArrowRight size={15} />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom wave divider ── */}
      <div className="w-full overflow-hidden leading-none" style={{ marginTop: '-2px' }}>
        <svg viewBox="0 0 1440 60" className="w-full block" style={{ background: '#e8f0fe' }} preserveAspectRatio="none">
          <path d="M0,40 C360,0 1080,60 1440,20 L1440,60 L0,60 Z" fill="white"/>
        </svg>
      </div>

    </section>
  )
}
