import { useScrollReveal } from '../hooks/useScrollReveal'

type Direction = 'up' | 'down' | 'left' | 'right' | 'zoom' | 'zoom-out' | 'flip-x' | 'flip-y' | 'rotate-left' | 'rotate-right'

interface Props {
  children: React.ReactNode
  direction?: Direction
  delay?: number
  duration?: number
  className?: string
  once?: boolean
}

/* ── Hidden (off-screen) 3D states ── */
const HIDDEN: Record<Direction, React.CSSProperties> = {
  'up':           { opacity: 0, transform: 'perspective(1200px) translateY(90px)  rotateX(18deg)  scale(0.92)', filter: 'blur(6px)' },
  'down':         { opacity: 0, transform: 'perspective(1200px) translateY(-90px) rotateX(-18deg) scale(0.92)', filter: 'blur(6px)' },
  'left':         { opacity: 0, transform: 'perspective(1200px) translateX(110px) rotateY(-22deg) scale(0.92)', filter: 'blur(6px)' },
  'right':        { opacity: 0, transform: 'perspective(1200px) translateX(-110px) rotateY(22deg) scale(0.92)', filter: 'blur(6px)' },
  'zoom':         { opacity: 0, transform: 'perspective(1200px) scale(0.6)  rotateX(10deg)',                   filter: 'blur(8px)' },
  'zoom-out':     { opacity: 0, transform: 'perspective(1200px) scale(1.35) rotateX(-8deg)',                   filter: 'blur(8px)' },
  'flip-x':       { opacity: 0, transform: 'perspective(1200px) rotateX(80deg)  translateY(40px)',             filter: 'blur(4px)' },
  'flip-y':       { opacity: 0, transform: 'perspective(1200px) rotateY(80deg)  translateX(40px)',             filter: 'blur(4px)' },
  'rotate-left':  { opacity: 0, transform: 'perspective(1200px) rotate(-12deg) translateX(60px)  scale(0.88)', filter: 'blur(5px)' },
  'rotate-right': { opacity: 0, transform: 'perspective(1200px) rotate(12deg)  translateX(-60px) scale(0.88)', filter: 'blur(5px)' },
}

const VISIBLE: React.CSSProperties = {
  opacity: 1,
  transform: 'perspective(1200px) translateY(0) translateX(0) rotateX(0deg) rotateY(0deg) rotate(0deg) scale(1)',
  filter: 'blur(0px)',
}

export default function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 850,
  className = '',
  once = false,
}: Props) {
  const { ref, visible } = useScrollReveal()

  // if once=true, we keep visible once triggered (no re-hide on scroll up)
  const shouldShow = visible

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...(shouldShow ? VISIBLE : HIDDEN[direction]),
        transition: [
          `opacity ${duration}ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
          `transform ${duration}ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
          `filter ${duration * 0.8}ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        ].join(', '),
        willChange: 'opacity, transform, filter',
      }}
    >
      {children}
    </div>
  )
}
