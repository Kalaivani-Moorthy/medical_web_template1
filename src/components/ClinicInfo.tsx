import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, CheckCircle2 } from 'lucide-react'

const HOURS = [
  { day: 'Monday',    time: '8:00 AM – 5:00 PM', open: true },
  { day: 'Tuesday',   time: '8:00 AM – 5:00 PM', open: true },
  { day: 'Wednesday', time: '8:00 AM – 5:00 PM', open: true },
  { day: 'Thursday',  time: '8:00 AM – 5:00 PM', open: true },
  { day: 'Friday',    time: '8:00 AM – 5:00 PM', open: true },
  { day: 'Saturday',  time: 'Closed',             open: false },
  { day: 'Sunday',    time: 'Closed',             open: false },
]

const EASE = [0.22, 1, 0.36, 1] as const

const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

export default function ClinicInfo() {
  return (
    <section className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #020817 0%, #0a0f1e 50%, #0d1f3c 100%)' }}>

      {/* Grid bg */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

      {/* Glow orbs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 65%)', transform: 'translate(-30%,-30%)' }} />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(96,165,250,0.06) 0%, transparent 65%)', transform: 'translate(20%,20%)' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section label */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }}
          className="flex items-center gap-3 mb-12">
          <div className="h-px w-10" style={{ background: '#3b82f6' }} />
          <span className="text-xs font-black tracking-[0.3em] uppercase" style={{ color: '#60a5fa' }}>
            Visit Us
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* ── Card 1: Clinic info ── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.65, ease: EASE }}
            className="rounded-3xl p-8 flex flex-col gap-6"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(59,130,246,0.15)', backdropFilter: 'blur(12px)' }}>

            {/* Logo mark */}
            <div>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 8px 24px rgba(59,130,246,0.35)' }}>
                <CheckCircle2 size={22} className="text-white" />
              </div>
              <h2 className="text-2xl font-black text-white mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                ProMed Health
              </h2>
              <p className="text-sm font-medium" style={{ color: '#60a5fa' }}>Primary Care · Frisco, TX</p>
            </div>

            {/* Phone */}
            <motion.a href="tel:9452216442"
              whileHover={{ x: 4 }}
              className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.25)' }}>
                <Phone size={16} color="#60a5fa" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>Phone</p>
                <p className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">945-221-6442</p>
              </div>
            </motion.a>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.25)' }}>
                <MapPin size={16} color="#60a5fa" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>Address</p>
                <p className="text-sm font-medium text-white leading-relaxed">
                  11691 Independence Pkwy,<br />Suite 110, Frisco, Texas 75035
                </p>
              </div>
            </div>

            {/* Map embed */}
            <div className="rounded-2xl overflow-hidden flex-1 min-h-[140px]"
              style={{ border: '1px solid rgba(59,130,246,0.15)' }}>
              <iframe
                title="ProMed Health Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3344.5!2d-96.8236!3d33.1581!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDA5JzI5LjIiTiA5NsKwNDknMjUuMCJX!5e0!3m2!1sen!2sus!4v1"
                width="100%" height="160" style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </motion.div>

          {/* ── Card 2: Hours ── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            className="rounded-3xl p-8 flex flex-col gap-5"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(59,130,246,0.15)', backdropFilter: 'blur(12px)' }}>

            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.25)' }}>
                <Clock size={16} color="#60a5fa" />
              </div>
              <div>
                <h3 className="font-black text-white text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>Office Hours</h3>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>Frisco, Texas</p>
              </div>
            </div>

            <div className="space-y-2">
              {HOURS.map(({ day, time, open }) => {
                const isToday = day === today
                return (
                  <motion.div key={day}
                    initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: HOURS.indexOf({ day, time, open }) * 0.06 }}
                    className="flex items-center justify-between px-4 py-2.5 rounded-xl transition-all duration-200"
                    style={{
                      background: isToday ? 'rgba(59,130,246,0.15)' : 'rgba(255,255,255,0.03)',
                      border: isToday ? '1px solid rgba(59,130,246,0.4)' : '1px solid rgba(255,255,255,0.05)',
                    }}>
                    <div className="flex items-center gap-2.5">
                      {isToday && (
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse flex-shrink-0" />
                      )}
                      <span className="text-sm font-semibold" style={{ color: isToday ? '#93c5fd' : 'rgba(255,255,255,0.7)' }}>
                        {day}
                      </span>
                      {isToday && (
                        <span className="text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-full"
                          style={{ background: 'rgba(59,130,246,0.3)', color: '#60a5fa' }}>Today</span>
                      )}
                    </div>
                    <span className="text-sm font-bold"
                      style={{ color: open ? (isToday ? '#60a5fa' : 'rgba(255,255,255,0.6)') : 'rgba(239,68,68,0.7)' }}>
                      {time}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* ── Card 3: Patient access + insurance ── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.2, ease: EASE }}
            className="rounded-3xl p-8 flex flex-col gap-6"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(59,130,246,0.15)', backdropFilter: 'blur(12px)' }}>

            <div>
              <h3 className="font-black text-white text-lg mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>Patient Access</h3>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>Quick links for our patients</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Appointments', href: 'https://health.healow.com/PHPC', emoji: '📅' },
                { label: 'Televisit',    href: 'https://health.healow.com/PHPC', emoji: '💻' },
                { label: 'Patient Portal', href: 'https://health.healow.com/PHPC', emoji: '🗂️' },
                { label: 'Pay Your Bill', href: '#', emoji: '💳' },
              ].map(({ label, href, emoji }) => (
                <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, y: -3 }} whileTap={{ scale: 0.97 }}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl text-center transition-all duration-200 group"
                  style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(59,130,246,0.18)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(59,130,246,0.4)'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(59,130,246,0.08)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(59,130,246,0.15)'
                  }}>
                  <span className="text-2xl">{emoji}</span>
                  <span className="text-xs font-bold text-white leading-tight">{label}</span>
                </motion.a>
              ))}
            </div>

            {/* Insurance */}
            <div className="rounded-2xl p-5 flex-1"
              style={{ background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.12)' }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-blue-400" />
                <h4 className="text-sm font-black text-white">Accepted Insurance</h4>
              </div>
              <p className="text-xs leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.45)' }}>
                We accept most major insurance plans. Please contact us for specific insurance questions and coverage details.
              </p>
              <motion.a href="tel:9452216442"
                whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-white transition-all"
                style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 4px 16px rgba(59,130,246,0.3)' }}>
                <Phone size={13} /> Call to Verify Insurance
              </motion.a>
            </div>

            {/* CTA */}
            <motion.a href="https://health.healow.com/PHPC" target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-white text-sm transition-all"
              style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 8px 28px rgba(59,130,246,0.35)' }}>
              Book an Appointment
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
