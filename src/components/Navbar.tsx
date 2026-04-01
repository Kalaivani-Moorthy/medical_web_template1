import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Menu, X, HeartPulse, ChevronDown, Calendar, Monitor, FileText, CreditCard, Shield, Stethoscope, Activity, Heart, Thermometer, Scale, Baby, BarChart2, Users, FileCheck, ClipboardList, ArrowRight } from 'lucide-react'

const PATIENT_ACCESS = [
  { label: 'Televisit',      icon: Monitor,      href: 'https://health.healow.com/PHPC', desc: 'See a doctor from home' },
  { label: 'Patient Portal', icon: FileText,      href: 'https://health.healow.com/PHPC', desc: 'Access your health records' },
  { label: 'Pay Your Bill',  icon: CreditCard,    href: '#',                              desc: 'Manage your payments' },
  { label: 'Insurance',      icon: Shield,        href: '#',                              desc: 'Coverage & verification' },
]

const SERVICES = [
  { label: 'Same Day Visit',          icon: Calendar,     href: '/services/same-day-visit' },
  { label: 'Annual Visit',            icon: FileCheck,    href: '/services/annual-visit' },
  { label: 'Diabetes',                icon: Activity,     href: '/services/diabetes' },
  { label: 'Hypertension',            icon: Heart,        href: '/services/hypertension' },
  { label: 'Heart',                   icon: Heart,        href: '/services/heart-disease' },
  { label: 'Cholesterol',             icon: BarChart2,    href: '/services/cholesterol' },
  { label: 'Preventive Care',         icon: Shield,       href: '/services/preventive-care' },
  { label: 'Thyroid',                 icon: Thermometer,  href: '/services/thyroid' },
  { label: 'Weight Loss',             icon: Scale,        href: '/services/weight-loss' },
  { label: 'Geriatric Care',          icon: Users,        href: '/services/geriatric-care' },
  { label: "Women's Care",            icon: Baby,         href: '/services/womens-care' },
  { label: 'Arthritis',               icon: Activity,     href: '/services/arthritis' },
  { label: 'Medicare',                icon: FileText,     href: '/services/medicare' },
  { label: 'Medicare Advantage',      icon: FileCheck,    href: '/services/medicare-advantage' },
  { label: 'Chronic Care Management', icon: ClipboardList,href: '/services/chronic-care' },
]

const NAV_LINKS = [
  { label: 'Home',           href: '#home' },
  { label: 'About',          href: '#about' },
  { label: 'Patient Access', href: '#',      dropdown: 'patient' },
  { label: 'Services',       href: '#services', dropdown: 'services' },
  { label: 'Locations',      href: '#conditions' },
  { label: 'Contact',        href: '#contact' },
]

const EASE = [0.22, 1, 0.36, 1] as const

export default function Navbar() {
  const [open, setOpen]           = useState(false)
  const [scrolled, setScrolled]   = useState(false)
  const [activeDD, setActiveDD]   = useState<string | null>(null)
  const [mobileDD, setMobileDD]   = useState<string | null>(null)
  const ddRef                     = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) setActiveDD(null)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <nav className="sticky top-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(5,8,20,0.98)' : 'rgba(5,8,20,0.85)',
        backdropFilter: 'blur(24px)',
        borderBottom: scrolled ? '1px solid rgba(59,130,246,0.18)' : '1px solid rgba(59,130,246,0.08)',
        boxShadow: scrolled ? '0 8px 40px rgba(0,0,0,0.4)' : 'none',
      }}>

      {/* Thin top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #3b82f6, #8b5cf6, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6" ref={ddRef}>
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <a href="#home" className="flex items-center gap-3 group flex-shrink-0">
            <motion.div whileHover={{ scale: 1.08, rotate: 5 }} transition={{ type: 'spring', stiffness: 400 }}
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 4px 20px rgba(59,130,246,0.4)' }}>
              <HeartPulse size={20} className="text-white" />
            </motion.div>
            <div>
              <div className="font-black text-white text-sm leading-tight tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
                ProMed Health
              </div>
              <div className="text-[9px] tracking-[0.25em] uppercase font-bold" style={{ color: '#60a5fa' }}>
                Primary Care
              </div>
            </div>
          </a>

          {/* ── Desktop nav ── */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <li key={link.label} className="relative">
                {link.dropdown ? (
                  <button
                    className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
                    style={{ color: activeDD === link.dropdown ? '#93c5fd' : 'rgba(255,255,255,0.65)' }}
                    onClick={() => setActiveDD(activeDD === link.dropdown ? null : link.dropdown!)}
                    onMouseEnter={() => setActiveDD(link.dropdown!)}
                  >
                    {link.label}
                    <motion.div animate={{ rotate: activeDD === link.dropdown ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronDown size={13} />
                    </motion.div>
                  </button>
                ) : (
                  <a href={link.href}
                    className="relative px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 group block"
                    style={{ color: 'rgba(255,255,255,0.65)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#93c5fd')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}>
                    {link.label}
                    <span className="absolute bottom-1 left-3 right-3 h-px scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full"
                      style={{ background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)' }} />
                  </a>
                )}

                {/* ── Patient Access dropdown ── */}
                <AnimatePresence>
                  {link.dropdown === 'patient' && activeDD === 'patient' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.2, ease: EASE }}
                      onMouseLeave={() => setActiveDD(null)}
                      className="absolute top-full left-0 mt-2 w-72 rounded-2xl overflow-hidden z-50"
                      style={{ background: 'rgba(8,12,28,0.98)', border: '1px solid rgba(59,130,246,0.2)', boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(59,130,246,0.05)' }}>
                      <div className="p-2">
                        {PATIENT_ACCESS.map(({ label, icon: Icon, href, desc }) => (
                          <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                            className="flex items-center gap-3 px-4 py-3 rounded-xl group transition-all duration-200"
                            style={{ color: 'rgba(255,255,255,0.75)' }}
                            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(59,130,246,0.1)')}
                            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                            <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                              style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.2)' }}>
                              <Icon size={16} color="#60a5fa" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-white">{label}</p>
                              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{desc}</p>
                            </div>
                            <ArrowRight size={13} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" color="#60a5fa" />
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ── Services mega dropdown ── */}
                <AnimatePresence>
                  {link.dropdown === 'services' && activeDD === 'services' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.2, ease: EASE }}
                      onMouseLeave={() => setActiveDD(null)}
                      className="absolute top-full right-0 mt-2 w-[520px] rounded-2xl overflow-hidden z-50"
                      style={{ background: 'rgba(8,12,28,0.98)', border: '1px solid rgba(59,130,246,0.2)', boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
                      <div className="p-4">
                        <p className="text-[10px] font-black tracking-[0.3em] uppercase px-2 mb-3" style={{ color: '#60a5fa' }}>
                          Our Services
                        </p>
                        <div className="grid grid-cols-3 gap-1">
                          {SERVICES.map(({ label, icon: Icon, href }) => (
                            href.startsWith('/') ? (
                              <Link key={label} to={href}
                                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl group transition-all duration-200"
                                onClick={() => setActiveDD(null)}
                                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(59,130,246,0.1)')}
                                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                                  style={{ background: 'rgba(59,130,246,0.1)' }}>
                                  <Icon size={13} color="#60a5fa" />
                                </div>
                                <span className="text-xs font-medium leading-tight" style={{ color: 'rgba(255,255,255,0.7)' }}>
                                  {label}
                                </span>
                              </Link>
                            ) : (
                              <a key={label} href={href}
                                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl group transition-all duration-200"
                                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(59,130,246,0.1)')}
                                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                                  style={{ background: 'rgba(59,130,246,0.1)' }}>
                                  <Icon size={13} color="#60a5fa" />
                                </div>
                                <span className="text-xs font-medium leading-tight" style={{ color: 'rgba(255,255,255,0.7)' }}>
                                  {label}
                                </span>
                              </a>
                            )
                          ))}
                        </div>
                        <div className="mt-3 pt-3 px-2" style={{ borderTop: '1px solid rgba(59,130,246,0.1)' }}>
                          <a href="#services"
                            className="flex items-center gap-2 text-xs font-bold transition-colors"
                            style={{ color: '#60a5fa' }}
                            onMouseEnter={e => (e.currentTarget.style.color = '#93c5fd')}
                            onMouseLeave={e => (e.currentTarget.style.color = '#60a5fa')}>
                            View all services <ArrowRight size={12} />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>

          {/* ── CTA + mobile toggle ── */}
          <div className="flex items-center gap-3">
            <motion.a href="#contact"
              whileHover={{ scale: 1.04, y: -1 }} whileTap={{ scale: 0.97 }}
              className="hidden lg:inline-flex items-center gap-2 text-white text-sm font-bold px-5 py-2.5 rounded-full relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 4px 20px rgba(59,130,246,0.45)' }}>
              {/* Shimmer */}
              <motion.div className="absolute inset-0 -skew-x-12 opacity-0 hover:opacity-100"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)' }}
                animate={{ x: ['-100%', '200%'] }} transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }} />
              <Calendar size={14} />
              Appointment
            </motion.a>

            <button className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl transition-all"
              style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}
              onClick={() => setOpen(!open)}>
              <AnimatePresence mode="wait">
                {open
                  ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><X size={18} color="#60a5fa" /></motion.div>
                  : <motion.div key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><Menu size={18} color="#60a5fa" /></motion.div>
                }
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3, ease: EASE }}
            className="lg:hidden overflow-hidden"
            style={{ background: 'rgba(5,8,20,0.99)', borderTop: '1px solid rgba(59,130,246,0.12)' }}>
            <div className="px-5 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <div key={link.label}>
                  {link.dropdown ? (
                    <>
                      <button
                        className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all"
                        style={{ color: 'rgba(255,255,255,0.75)', background: mobileDD === link.dropdown ? 'rgba(59,130,246,0.08)' : 'transparent' }}
                        onClick={() => setMobileDD(mobileDD === link.dropdown ? null : link.dropdown!)}>
                        {link.label}
                        <motion.div animate={{ rotate: mobileDD === link.dropdown ? 180 : 0 }} transition={{ duration: 0.2 }}>
                          <ChevronDown size={14} color="#60a5fa" />
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {mobileDD === link.dropdown && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }}
                            className="overflow-hidden pl-4 mt-1 mb-1">
                            {(link.dropdown === 'patient' ? PATIENT_ACCESS : SERVICES).map(item => (
                              item.href.startsWith('/') ? (
                                <Link key={item.label} to={item.href}
                                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all"
                                  style={{ color: 'rgba(255,255,255,0.6)' }}
                                  onClick={() => setOpen(false)}
                                  onMouseEnter={e => (e.currentTarget.style.color = '#93c5fd')}
                                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>
                                  <item.icon size={14} color="#60a5fa" />
                                  {item.label}
                                </Link>
                              ) : (
                                <a key={item.label} href={item.href}
                                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all"
                                  style={{ color: 'rgba(255,255,255,0.6)' }}
                                  onClick={() => setOpen(false)}
                                  onMouseEnter={e => (e.currentTarget.style.color = '#93c5fd')}
                                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>
                                  <item.icon size={14} color="#60a5fa" />
                                  {item.label}
                                </a>
                              )
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <motion.a href={link.href}
                      initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center px-4 py-3 rounded-xl text-sm font-semibold transition-all"
                      style={{ color: 'rgba(255,255,255,0.7)' }}
                      onClick={() => setOpen(false)}
                      onMouseEnter={e => (e.currentTarget.style.color = '#93c5fd')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}>
                      {link.label}
                    </motion.a>
                  )}
                </div>
              ))}

              <div className="pt-3 mt-2" style={{ borderTop: '1px solid rgba(59,130,246,0.12)' }}>
                <a href="#contact"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-sm font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 4px 20px rgba(59,130,246,0.35)' }}
                  onClick={() => setOpen(false)}>
                  <Calendar size={15} /> Book Appointment
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
