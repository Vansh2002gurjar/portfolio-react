import { useEffect, useRef } from 'react'

const stats = [
  { num: '1+', label: 'Years Experience' },
  { num: '5+', label: 'Projects Shipped' },
  { num: '5L', label: 'Users Reached' },
  { num: '∞', label: 'Coffee Consumed' },
]

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.stat-card, .reveal')
    if (!cards) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      })
    }, { threshold: 0.1 })
    cards.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center px-6 md:px-16 py-20 md:py-32"
    >
      <div>
        <div className="flex items-center gap-4 md:gap-8 mb-12 md:mb-20">
          <span className="font-bebas text-[3.5rem] md:text-[5rem] text-transparent [-webkit-text-stroke:1px_rgba(0,229,255,0.18)] leading-none">01</span>
          <h2 className="font-bebas text-[2.5rem] md:text-[3.5rem] tracking-[0.05em] leading-none">
            ABOUT <span className="text-primary">ME</span>
          </h2>
        </div>
        <div className="reveal">
          <p className="text-muted leading-[2] text-[0.85rem] mb-6">
            I'm a <strong className="text-text-main">software engineer</strong> based in India, focused on building scalable backend systems and AI-powered applications.
          </p>

          <p className="text-muted leading-[2] text-[0.85rem] mb-6">
            I've worked across <strong className="text-text-main">enterprise systems and real-time platforms</strong> — from document management solutions to AI assistants and voice automation systems used in production.
          </p>

          <p className="text-muted leading-[2] text-[0.85rem]">
            Off the clock, I explore <strong className="text-text-main">machine learning, LLMs, and automation workflows</strong>, building projects around RAG, conversational AI, and intelligent systems.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-[2px]">
        {stats.map(({ num, label }) => (
          <div
            key={label}
            className="stat-card reveal relative bg-surface p-6 md:p-8 border border-border overflow-hidden transition-[border-color] duration-300 hover:border-[rgba(0,229,255,0.35)]"
          >
            <div className="font-bebas text-[3rem] md:text-[3.5rem] text-primary leading-none">{num}</div>
            <div className="text-[0.68rem] text-muted tracking-[0.15em] uppercase mt-2">{label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
