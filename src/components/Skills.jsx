import { useEffect, useRef } from 'react'

const skillGroups = [
  {
    title: '// Frontend',
    skills: [
      { name: 'React.js',        pct: '88%', w: 0.88 },
      { name: 'JavaScript',      pct: '90%', w: 0.90 },
      { name: 'MongoDB',         pct: '92%', w: 0.92 },
      { name: 'n8n',             pct: '85%', w: 0.85 },
    ],
  },
  {
    title: '// Backend',
    skills: [
      { name: 'Node.js / Express.js', pct: '90%', w: 0.90 },
      { name: '.NET Core',            pct: '85%', w: 0.85 },
      { name: 'Python',               pct: '88%', w: 0.88 },
      { name: 'REST APIs',            pct: '92%', w: 0.92 },
    ],
  },
  {
    title: '// AI & Data',
    skills: [
      { name: 'Machine Learning', pct: '80%', w: 0.80 },
      { name: 'TensorFlow',       pct: '75%', w: 0.75 },
      { name: 'scikit-learn',     pct: '78%', w: 0.78 },
      { name: 'Pandas',           pct: '82%', w: 0.82 },
    ],
  },
]

export default function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          section.querySelectorAll('.skill-fill').forEach((bar, i) => {
            const w = parseFloat(bar.dataset.w || 1)
            setTimeout(() => {
              bar.style.transform = `scaleX(${w})`
              bar.classList.add('animated')
            }, i * 80)
          })
          section.querySelectorAll('.skill-group').forEach(el => el.classList.add('visible'))
          obs.unobserve(e.target)
        }
      })
    }, { threshold: 0.25 })
    obs.observe(section)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="px-6 md:px-16 py-20 md:py-32">
      <div className="flex items-center gap-4 md:gap-8 mb-12 md:mb-20">
        <span className="font-bebas text-[3.5rem] md:text-[5rem] text-transparent [-webkit-text-stroke:1px_rgba(0,229,255,0.18)] leading-none">03</span>
        <h2 className="font-bebas text-[2.5rem] md:text-[3.5rem] tracking-[0.05em] leading-none">
          TECH <span className="text-primary">STACK</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[2px]">
        {skillGroups.map(group => (
          <div key={group.title} className="skill-group reveal bg-surface border border-border p-8 md:p-10">
            <div className="font-bebas text-[1.1rem] text-primary tracking-[0.12em] mb-8 pb-4 border-b border-border">
              {group.title}
            </div>
            {group.skills.map(skill => (
              <div key={skill.name} className="mb-6">
                <div className="text-[0.72rem] text-text-main mb-2 flex justify-between">
                  {skill.name}
                  <span className="text-muted">{skill.pct}</span>
                </div>
                <div className="h-px bg-white/5 relative">
                  <div
                    className="skill-fill h-full bg-gradient-to-r from-primary to-accent"
                    data-w={skill.w}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
