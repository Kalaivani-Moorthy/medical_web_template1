import { Phone, Mail, Clock } from 'lucide-react'

export default function TopBar() {
  return (
    <div style={{ background: 'linear-gradient(90deg, #0a0f1e 0%, #0c1a3a 100%)', borderBottom: '1px solid rgba(59,130,246,0.15)' }}
      className="text-white py-3 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
        <div className="flex items-center gap-6">
          <a href="tel:3055550192" className="flex items-center gap-2 transition-colors duration-200 group"
            style={{ color: 'rgba(255,255,255,0.6)' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#60a5fa')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>
            <Phone size={13} /> (305) 555-0192
          </a>
          <a href="mailto:info@promedhealthmd.com" className="flex items-center gap-2 transition-colors duration-200"
            style={{ color: 'rgba(255,255,255,0.6)' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#60a5fa')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>
            <Mail size={13} /> info@promedhealthmd.com
          </a>
        </div>
        <div className="flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.4)' }}>
          <Clock size={13} />
          <span>Mon–Fri: 8am–6pm &nbsp;|&nbsp; Sat: 9am–2pm</span>
        </div>
      </div>
    </div>
  )
}
