import { motion } from 'framer-motion'
import { HeartPulse, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ background: 'linear-gradient(180deg, #0a0f1e 0%, #060a14 100%)', borderTop: '1px solid rgba(59,130,246,0.12)' }}>
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 4px 16px rgba(59,130,246,0.3)' }}>
                <HeartPulse size={20} className="text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-base" style={{ fontFamily: 'Playfair Display, serif' }}>ProMed Health MD</div>
                <div className="text-[10px] tracking-widest uppercase" style={{ color: '#60a5fa' }}>Medical Center</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Compassionate, personalized healthcare for the whole family in Doral, FL.
            </p>
            <div className="flex gap-3">
              {['f', 'in', 'ig'].map(s => (
                <a key={s} href="#"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-300"
                  style={{ background: 'rgba(59,130,246,0.1)', color: '#60a5fa', border: '1px solid rgba(59,130,246,0.15)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#1d4ed8'; (e.currentTarget as HTMLElement).style.color = '#fff' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(59,130,246,0.1)'; (e.currentTarget as HTMLElement).style.color = '#60a5fa' }}>
                  {s}
                </a>
              ))}
            </div>
          </motion.div>

          {[
            {
              title: 'Services',
              delay: 0.1,
              items: ['Primary Care', 'Weight Management', 'Hormone Therapy', 'IV Therapy', 'Lab Testing', 'Mental Wellness'],
              href: '#services',
            },
            {
              title: 'Quick Links',
              delay: 0.2,
              items: ['About Us', 'Patient Portal', 'Insurance Info', 'Telehealth', 'Blog', 'Contact'],
              href: '#',
            },
          ].map(col => (
            <motion.div key={col.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: col.delay }}>
              <h4 className="text-white font-bold mb-5 text-sm tracking-wide">{col.title}</h4>
              <ul className="space-y-3 text-sm">
                {col.items.map(s => (
                  <li key={s}>
                    <a href={col.href}
                      className="flex items-center gap-2 transition-colors duration-200"
                      style={{ color: 'rgba(255,255,255,0.45)' }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#60a5fa')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')}>
                      <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'rgba(59,130,246,0.4)' }} />
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}>
            <h4 className="text-white font-bold mb-5 text-sm tracking-wide">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={15} color="#60a5fa" className="mt-0.5 flex-shrink-0" />
                <span style={{ color: 'rgba(255,255,255,0.45)' }}>8200 NW 41st St, Suite 200<br />Doral, FL 33166</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} color="#60a5fa" className="flex-shrink-0" />
                <a href="tel:3055550192" style={{ color: 'rgba(255,255,255,0.45)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#60a5fa')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')}>
                  (305) 555-0192
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} color="#60a5fa" className="flex-shrink-0" />
                <a href="mailto:info@promedhealthmd.com" className="text-xs"
                  style={{ color: 'rgba(255,255,255,0.45)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#60a5fa')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')}>
                  info@promedhealthmd.com
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs"
          style={{ borderTop: '1px solid rgba(59,130,246,0.1)', color: 'rgba(255,255,255,0.3)' }}>
          <span>© 2025 ProMed Health MD. All rights reserved.</span>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'HIPAA Notice'].map(l => (
              <a key={l} href="#"
                style={{ color: 'rgba(255,255,255,0.3)' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#60a5fa')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
