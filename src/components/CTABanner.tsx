import { motion } from 'framer-motion'
import { ArrowRight, CalendarCheck } from 'lucide-react'

export default function CTABanner() {
  return (
    <section className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #0c1a3a 50%, #0a0f1e 100%)' }}>

      {/* Spinning rings */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        {[280, 420, 560].map((size, i) => (
          <div key={size}
            className="absolute rounded-full"
            style={{
              width: size, height: size,
              border: '1px solid rgba(59,130,246,0.1)',
              animation: `borderSpin ${20 + i * 8}s linear infinite ${i % 2 ? 'reverse' : ''}`,
            }} />
        ))}
        <div className="absolute w-[300px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase px-5 py-2.5 rounded-full mb-7"
          style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)', color: '#60a5fa', backdropFilter: 'blur(10px)' }}>
          <CalendarCheck size={14} />
          New Patients Welcome
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight"
          style={{ fontFamily: 'Playfair Display, serif' }}>
          Ready to Take Control<br />of Your Health?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg mb-10 max-w-xl mx-auto"
          style={{ color: 'rgba(255,255,255,0.55)' }}>
          Schedule your comprehensive wellness consultation today. Same-day appointments available.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4">
          <motion.a href="#contact"
            whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
            className="group flex items-center gap-2 text-white font-bold px-10 py-4 rounded-full text-base transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 8px 32px rgba(59,130,246,0.4)' }}>
            Schedule Now
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a href="tel:3055550192"
            whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 font-bold px-10 py-4 rounded-full text-base transition-all duration-300"
            style={{ border: '1px solid rgba(59,130,246,0.35)', color: 'rgba(255,255,255,0.8)', background: 'rgba(59,130,246,0.06)' }}>
            Call Us Today
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
