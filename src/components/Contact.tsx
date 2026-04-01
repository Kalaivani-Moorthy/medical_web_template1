import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'

const INFO = [
  { icon: MapPin, label: 'Address', value: '8200 NW 41st St, Suite 200, Doral, FL 33166' },
  { icon: Phone,  label: 'Phone',   value: '(305) 555-0192' },
  { icon: Mail,   label: 'Email',   value: 'info@promedhealthmd.com' },
  { icon: Clock,  label: 'Hours',   value: 'Mon–Fri 8am–6pm  |  Sat 9am–2pm' },
]

const inputCls = "w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200"
const inputStyle = { background: '#f8faff', border: '1px solid rgba(59,130,246,0.15)', color: '#0f172a' }

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', reason: 'New Patient Consultation', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f0f5ff 100%)' }}>

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)', transform: 'translate(20%, 20%)' }} />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start relative z-10">

        {/* Left info */}
        <motion.div
          initial={{ opacity: 0, x: -32 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: '#3b82f6' }}>
            <span className="w-8 h-px" style={{ background: '#3b82f6' }} />
            Get In Touch
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5 leading-tight"
            style={{ fontFamily: 'Playfair Display, serif', color: '#0f172a' }}>
            Book Your<br />Appointment
          </h2>
          <p className="mb-10 leading-relaxed text-[15px]" style={{ color: 'rgba(15,23,42,0.55)' }}>
            We're accepting new patients. Fill out the form and our team will reach out within one business day to confirm your appointment.
          </p>

          <div className="space-y-6 mb-10">
            {INFO.map(({ icon: Icon, label, value }, i) => (
              <motion.div key={label}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 4px 16px rgba(59,130,246,0.25)' }}>
                  <Icon size={18} className="text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest mb-0.5" style={{ color: 'rgba(15,23,42,0.4)' }}>{label}</div>
                  <div className="text-sm font-medium" style={{ color: '#0f172a' }}>{value}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg"
            style={{ boxShadow: '0 8px 32px rgba(59,130,246,0.1)' }}>
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&h=220&fit=crop"
              alt="Location" className="w-full h-44 object-cover" />
          </div>
        </motion.div>

        {/* Right form */}
        <motion.div
          initial={{ opacity: 0, x: 32 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="rounded-3xl p-8 md:p-10"
          style={{ background: '#ffffff', border: '1px solid rgba(59,130,246,0.12)', boxShadow: '0 16px 64px rgba(59,130,246,0.08)' }}>
          {sent ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5 anim-heartbeat"
                style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 8px 32px rgba(59,130,246,0.35)' }}>
                <Send size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#0f172a' }}>Request Sent!</h3>
              <p className="text-sm" style={{ color: 'rgba(15,23,42,0.5)' }}>We'll contact you within one business day.</p>
            </div>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit}>
              <h3 className="text-xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#0f172a' }}>
                Request an Appointment
              </h3>

              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { label: 'Full Name', key: 'name',  type: 'text', placeholder: 'Jane Smith' },
                  { label: 'Phone',     key: 'phone', type: 'tel',  placeholder: '(305) 000-0000' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color: 'rgba(15,23,42,0.45)' }}>{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder} required
                      className={inputCls} style={inputStyle}
                      onFocus={e => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)' }}
                      onBlur={e => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.15)'; e.currentTarget.style.boxShadow = 'none' }}
                      value={(form as Record<string, string>)[f.key]}
                      onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
                  </div>
                ))}
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color: 'rgba(15,23,42,0.45)' }}>Email</label>
                <input type="email" placeholder="jane@example.com" required
                  className={inputCls} style={inputStyle}
                  onFocus={e => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)' }}
                  onBlur={e => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.15)'; e.currentTarget.style.boxShadow = 'none' }}
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color: 'rgba(15,23,42,0.45)' }}>Reason for Visit</label>
                <select className={inputCls} style={inputStyle}
                  onFocus={e => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)' }}
                  onBlur={e => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.15)'; e.currentTarget.style.boxShadow = 'none' }}
                  value={form.reason} onChange={e => setForm({ ...form, reason: e.target.value })}>
                  {['New Patient Consultation', 'Weight Management', 'Hormone Therapy', 'Annual Physical', 'Chronic Disease Management', 'IV Therapy', 'Other'].map(o => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color: 'rgba(15,23,42,0.45)' }}>Message (Optional)</label>
                <textarea rows={3} placeholder="Tell us about your health concerns..."
                  className={`${inputCls} resize-none`} style={inputStyle}
                  onFocus={e => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)' }}
                  onBlur={e => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.15)'; e.currentTarget.style.boxShadow = 'none' }}
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
              </div>

              <motion.button type="submit"
                whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.98 }}
                className="group w-full flex items-center justify-center gap-2 text-white font-bold py-4 rounded-xl transition-all duration-300"
                style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 8px 24px rgba(59,130,246,0.35)' }}>
                Request Appointment
                <Send size={16} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <p className="text-xs text-center" style={{ color: 'rgba(15,23,42,0.35)' }}>🔒 Your information is private and never shared.</p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
