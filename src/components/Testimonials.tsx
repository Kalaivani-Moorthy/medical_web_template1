import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Agastheesh', initial: 'A', color: '#3b82f6',
    short: 'Incredibly patient & knowledgeable',
    text: "We've visited Dr. Kavitha a couple of times already and are very happy that we found her as our PCP. Dr. Kavitha is incredibly patient and takes her time listening to patient concerns and history thoroughly to provide best care. She is very knowledgeable and explains everything clearly. I highly recommend Dr. Kavitha to anyone looking for a caring and skilled primary care doctor.",
  },
  {
    name: 'Shiva', initial: 'S', color: '#8b5cf6',
    short: 'Best patient experience ever!',
    text: "Best patient experience ever!! Staff is very friendly and caring. Dr. Kavita is very insightful and very kind. Her diagnosis and treatment was perfect for my Mom.",
  },
  {
    name: 'Prabha', initial: 'P', color: '#ec4899',
    short: 'Rare personal attention & expertise',
    text: "I had an excellent experience at ProMed Health Primary Care. From the moment I walked in, the staff was warm, professional, and incredibly helpful. Dr. Kavitha is not only knowledgeable and skilled, but also genuinely compassionate. She took the time to listen to all my concerns and clearly explained my treatment options. It's rare to find a healthcare provider who combines such personal attention with such a high level of medical expertise.",
  },
  {
    name: 'Pallavi', initial: 'P', color: '#14b8a6',
    short: 'Outstanding compassionate care',
    text: "Dr. Kavitha is truly outstanding! Her compassionate nature, attentive listening, and personalized care have made a significant difference in my experience. Her team's exceptional kindness, promptness, and efficiency are equally impressive. The fact that they answer calls right away is a huge relief, especially during urgent situations.",
  },
  {
    name: 'VJ', initial: 'V', color: '#f97316',
    short: 'Warm, approachable & dedicated',
    text: "Dr. Kavitha Ilayaraja and team is an outstanding primary care. She is kind, patient, and truly listens to all our health-related concerns without rushing. Her approach is very warm and approachable, making it easy to discuss. The care and service she provides are excellent.",
  },
  {
    name: 'Shobi', initial: 'S', color: '#22c55e',
    short: 'Never feel rushed, always cared for',
    text: "I've been seeing Dr. Kavitha as my primary care physician, and I couldn't be more satisfied with the level of care doctor provides. Dr. Kavitha takes the time to listen to concerns, explains things thoroughly, and never makes you feel rushed. Her calm and compassionate demeanor immediately puts you at ease.",
  },
]

const EASE = [0.22, 1, 0.36, 1] as const

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const t = TESTIMONIALS[active]

  const prev = () => setActive(i => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setActive(i => (i + 1) % TESTIMONIALS.length)

  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Subtle dot pattern */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(59,130,246,0.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }} />

      {/* Top accent line */}
      <motion.div className="absolute top-0 left-0 h-1 rounded-r-full"
        style={{ background: 'linear-gradient(90deg, #1d4ed8, #60a5fa, transparent)' }}
        initial={{ width: 0 }} whileInView={{ width: '50%' }}
        viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* ── Magazine header ── */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <p className="text-[11px] font-black tracking-[0.4em] uppercase mb-3" style={{ color: '#3b82f6' }}>
              — Patient Stories
            </p>
            <h2 className="text-5xl md:text-6xl font-black leading-[1.05]"
              style={{ fontFamily: 'Playfair Display, serif', color: '#0f172a' }}>
              What Our<br />
              <span style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Patients Say
              </span>
            </h2>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
            className="flex flex-col items-start md:items-end gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="#3b82f6" color="#3b82f6" />)}
            </div>
            <p className="text-4xl font-black" style={{ fontFamily: 'Playfair Display, serif', color: '#0f172a' }}>4.9</p>
            <div className="flex items-center gap-2">
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" />
              <p className="text-xs font-semibold" style={{ color: 'rgba(15,23,42,0.5)' }}>200+ Google Reviews</p>
            </div>
          </motion.div>
        </div>

        {/* ── Main magazine layout ── */}
        <div className="grid lg:grid-cols-[1fr_1.8fr] gap-8 mb-12">

          {/* Left — sidebar list */}
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-col gap-2">
            {TESTIMONIALS.map((r, i) => (
              <button key={r.name} onClick={() => setActive(i)}
                className="group flex items-center gap-4 p-4 rounded-2xl text-left transition-all duration-300"
                style={{
                  background: active === i ? '#fff' : 'transparent',
                  border: active === i ? `1px solid rgba(59,130,246,0.2)` : '1px solid transparent',
                  boxShadow: active === i ? '0 8px 32px rgba(59,130,246,0.1)' : 'none',
                }}>
                {/* Avatar */}
                <div className="w-11 h-11 rounded-full flex items-center justify-center font-black text-white text-base flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `linear-gradient(135deg, ${r.color}, ${r.color}99)`, boxShadow: active === i ? `0 4px 16px ${r.color}44` : 'none' }}>
                  {r.initial}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-sm truncate" style={{ color: active === i ? '#0f172a' : 'rgba(15,23,42,0.5)' }}>
                    {r.name}
                  </p>
                  <p className="text-xs truncate" style={{ color: active === i ? 'rgba(15,23,42,0.5)' : 'rgba(15,23,42,0.35)' }}>
                    {r.short}
                  </p>
                </div>
                {/* Active indicator */}
                {active === i && (
                  <motion.div layoutId="activeBar" className="w-1 h-8 rounded-full flex-shrink-0"
                    style={{ background: `linear-gradient(to bottom, ${r.color}, ${r.color}66)` }} />
                )}
              </button>
            ))}
          </motion.div>

          {/* Right — featured review */}
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="relative rounded-3xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #f8faff 0%, #eff6ff 100%)', border: '1px solid rgba(59,130,246,0.12)' }}>

            {/* Color accent top bar */}
            <AnimatePresence mode="wait">
              <motion.div key={`bar-${active}`}
                className="absolute top-0 left-0 right-0 h-1"
                style={{ background: `linear-gradient(90deg, ${t.color}, transparent)` }}
                initial={{ scaleX: 0, originX: 0 }} animate={{ scaleX: 1 }}
                exit={{ scaleX: 0 }} transition={{ duration: 0.5 }} />
            </AnimatePresence>

            <div className="p-10 flex flex-col h-full min-h-[380px]">

              {/* Issue tag */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                  style={{ background: `${t.color}15`, border: `1px solid ${t.color}33` }}>
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: t.color }} />
                  <span className="text-[10px] font-black tracking-widest uppercase" style={{ color: t.color }}>
                    Verified Review
                  </span>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="#3b82f6" color="#3b82f6" />)}
                </div>
              </div>

              {/* Large quote icon */}
              <Quote size={40} color={`${t.color}30`} className="mb-4" />

              {/* Review text */}
              <AnimatePresence mode="wait">
                <motion.p key={active}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="text-lg leading-relaxed flex-1 mb-8"
                  style={{ color: '#1e293b', fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>
                  "{t.text}"
                </motion.p>
              </AnimatePresence>

              {/* Author + nav */}
              <div className="flex items-center justify-between pt-6"
                style={{ borderTop: '1px solid rgba(59,130,246,0.1)' }}>
                <AnimatePresence mode="wait">
                  <motion.div key={`author-${active}`}
                    initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
                    className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center font-black text-white text-lg"
                      style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}88)`, boxShadow: `0 4px 16px ${t.color}44` }}>
                      {t.initial}
                    </div>
                    <div>
                      <p className="font-black text-sm" style={{ color: '#0f172a' }}>{t.name}</p>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        <p className="text-xs" style={{ color: 'rgba(15,23,42,0.45)' }}>ProMed Health Patient</p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Nav buttons */}
                <div className="flex items-center gap-2">
                  <button onClick={prev}
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-lg"
                    style={{ background: '#fff', border: '1px solid rgba(59,130,246,0.2)', boxShadow: '0 2px 8px rgba(59,130,246,0.08)' }}>
                    <ChevronLeft size={17} color="#1d4ed8" />
                  </button>
                  <span className="text-xs font-bold w-10 text-center" style={{ color: 'rgba(15,23,42,0.35)' }}>
                    {active + 1}/{TESTIMONIALS.length}
                  </span>
                  <button onClick={next}
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-lg"
                    style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 4px 16px rgba(59,130,246,0.3)' }}>
                    <ChevronRight size={17} color="#fff" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Bottom rating bars ── */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
          className="grid grid-cols-3 gap-4 p-6 rounded-2xl"
          style={{ background: 'linear-gradient(135deg, #f8faff, #eff6ff)', border: '1px solid rgba(59,130,246,0.1)' }}>
          {[['Excellent Care', 98], ['Wait Time', 95], ['Staff Friendliness', 99]].map(([label, pct]) => (
            <div key={label as string} className="text-center">
              <p className="text-xs font-bold mb-2" style={{ color: 'rgba(15,23,42,0.5)' }}>{label}</p>
              <div className="h-1.5 rounded-full overflow-hidden mb-2" style={{ background: 'rgba(59,130,246,0.1)' }}>
                <motion.div className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #1d4ed8, #60a5fa)' }}
                  initial={{ width: 0 }} whileInView={{ width: `${pct}%` }}
                  viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.4, ease: EASE }} />
              </div>
              <p className="text-lg font-black" style={{ color: '#1d4ed8', fontFamily: 'Playfair Display, serif' }}>{pct}%</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
