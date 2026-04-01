import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion'
import { ArrowRight, Star, Award, Shield, Clock } from 'lucide-react'

const STATS = [
  { value: '15+',    label: 'Years Experience', icon: Award },
  { value: '5,000+', label: 'Patients Served',  icon: Shield },
  { value: '98%',    label: 'Satisfaction',      icon: Star },
  { value: '24/7',   label: 'Telehealth',        icon: Clock },
]

const COVER_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=420&h=560&fit=crop&crop=center',
    label: 'Primary Care',
    tag: 'FEATURED',
    rotate: '-8deg',
    x: '-60px',
    y: '20px',
    z: 0,
    scale: 0.88,
  },
  {
    src: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=420&h=560&fit=crop&crop=face',
    label: 'Expert Physicians',
    tag: 'COVER',
    rotate: '0deg',
    x: '0px',
    y: '0px',
    z: 2,
    scale: 1,
  },
  {
    src: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=420&h=560&fit=crop&crop=center',
    label: 'Modern Facility',
    tag: 'INSIDE',
    rotate: '8deg',
    x: '60px',
    y: '20px',
    z: 1,
    scale: 0.88,
  },
]

function MagazineCard({ img, index, activeCard, setActiveCard }: {
  img: typeof COVER_IMAGES[0]
  index: number
  activeCard: number
  setActiveCard: (i: number) => void
}) {
  const isActive = activeCard === index
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 300, damping: 30 })

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  function onMouseLeave() { mx.set(0); my.set(0) }

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={{
        zIndex: isActive ? 30 : img.z + 10,
        transformStyle: 'preserve-3d',
      }}
      initial={{ opacity: 0, y: 80, rotate: img.rotate }}
      animate={{
        opacity: 1,
        y: isActive ? -20 : 0,
        x: isActive ? 0 : img.x,
        rotate: isActive ? '0deg' : img.rotate,
        scale: isActive ? 1.08 : img.scale,
        filter: isActive ? 'brightness(1)' : `brightness(${index === 1 ? 0.85 : 0.65})`,
      }}
      transition={{ type: 'spring', stiffness: 200, damping: 28, delay: index * 0.15 }}
      whileHover={{ scale: isActive ? 1.1 : img.scale * 1.05 }}
      onClick={() => setActiveCard(index)}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative w-[200px] sm:w-[230px] md:w-[260px]"
      >
        {/* Magazine cover frame */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl"
          style={{ boxShadow: isActive ? '0 40px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(59,130,246,0.5), inset 0 1px 0 rgba(255,255,255,0.1)' : '0 20px 40px rgba(0,0,0,0.5)' }}>

          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-3 py-2"
            style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)' }}>
            <span className="text-[9px] font-black tracking-[0.25em] text-white/90">PROMED</span>
            <span className="text-[8px] font-bold tracking-widest px-2 py-0.5 rounded-full"
              style={{ background: 'linear-gradient(135deg, #1d4ed8, #60a5fa)', color: '#ffffff' }}>
              {img.tag}
            </span>
          </div>

          <img src={img.src} alt={img.label}
            className="w-full aspect-[3/4] object-cover block" />

          {/* Bottom label */}
          <div className="absolute bottom-0 left-0 right-0 z-20 px-3 pb-3 pt-8"
            style={{ background: 'linear-gradient(to top, rgba(10,15,30,0.95), transparent)' }}>
            <p className="text-[10px] font-bold tracking-widest uppercase"
              style={{ color: '#60a5fa' }}>{img.label}</p>
          </div>

          {/* Gold border shimmer */}
          {isActive && (
            <motion.div className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{ border: '1.5px solid rgba(59,130,246,0.7)' }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }} />
          )}
        </div>

        {/* 3D depth shadow */}
        <div className="absolute -bottom-4 left-4 right-4 h-8 rounded-full blur-xl opacity-60"
          style={{ background: 'rgba(0,0,0,0.6)', transform: 'translateZ(-20px)' }} />
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeCard, setActiveCard] = useState(1)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })

  const bgY    = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textY  = useTransform(scrollYProgress, [0, 0.5], ['0%', '-20%'])
  const textOp = useTransform(scrollYProgress, [0, 0.4], [1, 0])

  // Mouse parallax for background
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const bgMX = useSpring(useTransform(mouseX, [0, 1], ['-2%', '2%']), { stiffness: 80, damping: 20 })
  const bgMY = useSpring(useTransform(mouseY, [0, 1], ['-2%', '2%']), { stiffness: 80, damping: 20 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth)
      mouseY.set(e.clientY / window.innerHeight)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [mouseX, mouseY])

  return (
    <section ref={sectionRef} id="home"
      className="relative min-h-screen overflow-hidden flex flex-col"
      style={{ background: 'linear-gradient(135deg, #020817 0%, #0a0f1e 35%, #0c1a3a 65%, #0a0f1e 100%)' }}>

      {/* ── Parallax background texture ── */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ x: bgMX, y: bgMY }}>
        {/* Noise grain */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/asfalt-dark.png")' }} />

        {/* Royal gradient orbs */}
        <motion.div className="absolute" style={{ y: bgY }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}>
          <div className="w-[700px] h-[700px] rounded-full -top-40 -right-40 absolute"
            style={{ background: 'radial-gradient(circle, rgba(29,78,216,0.45) 0%, transparent 65%)' }} />
        </motion.div>
        <motion.div className="absolute"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}>
          <div className="w-[500px] h-[500px] rounded-full bottom-0 -left-20 absolute"
            style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 65%)' }} />
        </motion.div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, rgba(96,165,250,0.35) 0%, transparent 60%)' }} />

        {/* Grid lines */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }} />
      </motion.div>

      {/* ── Heart pulse ECG background ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
        {[0, 1, 2].map((row) => (
          <svg
            key={row}
            className="absolute w-full"
            style={{
              top: `${20 + row * 30}%`,
              height: '80px',
              opacity: row === 1 ? 0.13 : 0.06,
            }}
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polyline
              points="
                0,40 80,40 100,40 115,10 125,70 135,5 145,75 155,40 170,40
                250,40 270,40 285,10 295,70 305,5 315,75 325,40 340,40
                420,40 440,40 455,10 465,70 475,5 485,75 495,40 510,40
                590,40 610,40 625,10 635,70 645,5 655,75 665,40 680,40
                760,40 780,40 795,10 805,70 815,5 825,75 835,40 850,40
                930,40 950,40 965,10 975,70 985,5 995,75 1005,40 1020,40
                1100,40 1120,40 1135,10 1145,70 1155,5 1165,75 1175,40 1190,40
                1270,40 1290,40 1305,10 1315,70 1325,5 1335,75 1345,40 1440,40
              "
              fill="none"
              stroke="#3b82f6"
              strokeWidth={row === 1 ? '1.5' : '1'}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 3000,
                strokeDashoffset: 3000,
                animation: `ecgDraw ${3 + row * 1.5}s linear ${row * 0.8}s infinite`,
              }}
            />
            {/* Glowing dot that travels along */}
            {row === 1 && (
              <circle r="3" fill="#60a5fa"
                style={{ filter: 'drop-shadow(0 0 6px #3b82f6)', animation: 'ecgDot 3s linear 0s infinite' }}>
                <animateMotion dur="3s" repeatCount="indefinite" begin="0s"
                  path="M0,40 L80,40 L100,40 L115,10 L125,70 L135,5 L145,75 L155,40 L170,40 L250,40 L270,40 L285,10 L295,70 L305,5 L315,75 L325,40 L340,40 L420,40 L440,40 L455,10 L465,70 L475,5 L485,75 L495,40 L510,40 L590,40 L610,40 L625,10 L635,70 L645,5 L655,75 L665,40 L680,40 L760,40 L780,40 L795,10 L805,70 L815,5 L825,75 L835,40 L850,40 L930,40 L950,40 L965,10 L975,70 L985,5 L995,75 L1005,40 L1020,40 L1100,40 L1120,40 L1135,10 L1145,70 L1155,5 L1165,75 L1175,40 L1190,40 L1270,40 L1290,40 L1305,10 L1315,70 L1325,5 L1335,75 L1345,40 L1440,40"
                />
              </circle>
            )}
          </svg>
        ))}
      </div>

      {/* ── Floating gold particles ── */}
      {[...Array(18)].map((_, i) => (
        <motion.div key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: i % 3 === 0 ? '#3b82f6' : i % 3 === 1 ? '#60a5fa' : 'rgba(147,197,253,0.7)',
          }}
          animate={{
            y: [0, -(40 + Math.random() * 60)],
            opacity: [0, 0.8, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* ── Main content ── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full py-24 grid lg:grid-cols-2 gap-12 items-center">

          {/* ── LEFT: Editorial text ── */}
          <motion.div style={{ y: textY, opacity: textOp }} className="relative">

            {/* Issue label */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#3b82f6]" />
              <span className="text-[11px] font-black tracking-[0.3em] uppercase"
                style={{ color: '#60a5fa' }}>
                Doral, FL · Concierge Medicine
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#3b82f6]" />
            </motion.div>

            {/* Magazine masthead */}
            <div className="overflow-hidden mb-2">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="text-[11px] font-black tracking-[0.5em] uppercase mb-1"
                style={{ color: 'rgba(96,165,250,0.6)' }}>
                Vol. XV · Premier Issue
              </motion.p>
            </div>

            {/* Main headline */}
            <div className="mb-6">
              {['Your Health,', 'Elevated to', 'Royalty.'].map((line, i) => (
                <div key={i} className="overflow-hidden">
                  <motion.h1
                    initial={{ y: '110%', skewY: 4 }}
                    animate={{ y: 0, skewY: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.12 }}
                    className="block leading-[1.05]"
                    style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: 'clamp(2.8rem, 5.5vw, 5rem)',
                      fontWeight: 800,
                      color: i === 2 ? 'transparent' : 'white',
                      background: i === 2 ? 'linear-gradient(135deg, #1d4ed8 0%, #60a5fa 40%, #3b82f6 70%, #1e40af 100%)' : undefined,
                      backgroundSize: i === 2 ? '200% auto' : undefined,
                      WebkitBackgroundClip: i === 2 ? 'text' : undefined,
                      backgroundClip: i === 2 ? 'text' : undefined,
                      WebkitTextFillColor: i === 2 ? 'transparent' : undefined,
                      animation: i === 2 ? 'shimmerText 3.5s linear infinite' : undefined,
                    }}>
                    {line}
                  </motion.h1>
                </div>
              ))}
            </div>

            {/* Decorative rule */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
              className="origin-left h-px mb-6 w-48"
              style={{ background: 'linear-gradient(to right, #3b82f6, rgba(59,130,246,0.1))' }}
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-base leading-relaxed mb-10 max-w-md"
              style={{ color: 'rgba(255,255,255,0.55)' }}>
              Experience personalized, compassionate healthcare at ProMed Health MD — where cutting-edge medicine meets genuine human connection.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="flex flex-wrap gap-4 mb-12">
              <motion.a href="#contact"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group relative flex items-center gap-2.5 font-bold text-sm px-8 py-4 rounded-full overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #1d4ed8 0%, #60a5fa 50%, #3b82f6 100%)', backgroundSize: '200% auto', color: '#ffffff', boxShadow: '0 8px 32px rgba(59,130,246,0.45)' }}
                onMouseEnter={e => (e.currentTarget.style.backgroundPosition = 'right center')}
                onMouseLeave={e => (e.currentTarget.style.backgroundPosition = 'left center')}>
                Book a Visit
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <motion.a href="#services"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 font-semibold text-sm px-8 py-4 rounded-full transition-all duration-300"
                style={{ border: '1px solid rgba(59,130,246,0.35)', color: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', background: 'rgba(255,255,255,0.04)' }}>
                Our Services
              </motion.a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {[
                  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=40&h=40&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=40&h=40&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=40&h=40&fit=crop&crop=face',
                ].map((src, i) => (
                  <img key={i} src={src} alt="patient"
                    className="w-9 h-9 rounded-full object-cover"
                    style={{ border: '2px solid #0a0f1e', boxShadow: '0 0 0 1px rgba(59,130,246,0.35)' }} />
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={11} fill="#3b82f6" color="#3b82f6" />
                  ))}
                </div>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Trusted by 5,000+ patients</p>
              </div>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: 3D Magazine stack ── */}
          <div className="hidden lg:flex justify-center items-center relative h-[560px]"
            style={{ perspective: '1200px' }}>

            {/* Ambient glow behind cards */}
            <motion.div
              className="absolute w-64 h-64 rounded-full blur-3xl"
              style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)' }}
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            {/* Cards */}
            <div className="relative w-[260px] h-[360px]" style={{ transformStyle: 'preserve-3d' }}>
              {COVER_IMAGES.map((img, i) => (
                <MagazineCard key={i} img={img} index={i} activeCard={activeCard} setActiveCard={setActiveCard} />
              ))}
            </div>

            {/* Card selector dots */}
            <div className="absolute bottom-8 flex gap-2">
              {COVER_IMAGES.map((_, i) => (
                <motion.button key={i} onClick={() => setActiveCard(i)}
                  className="rounded-full transition-all duration-300"
                  animate={{ width: activeCard === i ? 24 : 8, background: activeCard === i ? '#3b82f6' : 'rgba(255,255,255,0.25)' }}
                  style={{ height: 8 }} />
              ))}
            </div>

            {/* Floating info badge */}
            <motion.div
              className="absolute top-8 right-0 rounded-2xl px-4 py-3 flex items-center gap-3"
              style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)', border: '1px solid rgba(59,130,246,0.25)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 }}
              whileHover={{ scale: 1.05, y: -3 }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, rgba(29,78,216,0.2), rgba(59,130,246,0.3))', border: '1px solid rgba(59,130,246,0.35)' }}>
                <Award size={16} color="#60a5fa" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Board Certified</p>
                <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.45)' }}>Top-rated physicians</p>
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-20 left-0 rounded-2xl px-4 py-3 flex items-center gap-3"
              style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)', border: '1px solid rgba(59,130,246,0.25)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 }}
              whileHover={{ scale: 1.05, y: -3 }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, rgba(30,64,175,0.2), rgba(96,165,250,0.25))', border: '1px solid rgba(96,165,250,0.3)' }}>
                <Shield size={16} color="#93c5fd" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Same-Day Visits</p>
                <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.45)' }}>No long wait times</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Stats bar ── */}
      <motion.div
        className="relative z-10 "
        style={{ borderTop: '1px solid rgba(59,130,246,0.12)', background: 'white', backdropFilter: 'blur(20px)' }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.8 }}>
        <div className="max-w-7xl mx-auto px-6 py-9 grid grid-cols-2 md:grid-cols-4 gap-3">
          {STATS.map((s, i) => (
            <motion.div key={s.label}
              className="relative overflow-hidden rounded-2xl flex items-center gap-4 px-5 py-4 group cursor-default"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(59,130,246,0.06) 100%)',
                border: '1px solid rgba(59,130,246,0.15)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3, boxShadow: '0 12px 40px rgba(59,130,246,0.2)', borderColor: 'rgba(59,130,246,0.4)' }}
            >
              {/* Left accent bar */}
              <motion.div
                className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl"
                style={{ background: 'linear-gradient(to bottom, #3b82f6, #1d4ed8)' }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 1.6 + i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Icon circle */}
              <div className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(29,78,216,0.25), rgba(59,130,246,0.15))',
                  border: '1px solid rgba(59,130,246,0.25)',
                  boxShadow: '0 0 16px rgba(59,130,246,0.15)',
                }}>
                <s.icon size={18} color="#60a5fa" />
              </div>

              {/* Text */}
              <div className="min-w-0">
                <div
                  className="text-2xl font-black leading-none mb-1 text-blue-shimmer"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >{s.value}</div>
                <div className="text-[11px] font-medium tracking-wide truncate"
                  style={{ color: 'rgba(255,255,255,0.45)' }}>{s.label}</div>
              </div>

              {/* Hover glow overlay */}
              <motion.div
                className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'radial-gradient(circle at 30% 50%, rgba(59,130,246,0.08) 0%, transparent 70%)' }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ── Bottom decorative border ── */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, #3b82f6, transparent)' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      />
    </section>
  )
}
