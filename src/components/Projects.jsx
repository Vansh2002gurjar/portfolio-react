import { useEffect, useRef } from 'react'

const projects = [
  {
    featured: true,
    num: '01',
    tags: [
      { label: 'Featured', highlight: true },
      { label: 'RAG' },
      { label: 'Node.js' },
      { label: 'n8n' },
      { label: 'LLM' }
    ],
    title: 'MPOnline Saarthi AI — Enterprise Assistant',
    desc: 'Built a Retrieval Augmented Generation (RAG) based virtual assistant to deliver context-aware responses from organizational knowledge bases. Integrated LLMs with secure backend APIs to enable intelligent query handling and improve internal productivity.',
    link: '#',
    linkText: 'Explore Project →',
  },
  {
    num: '02',
    tags: [
      { label: 'Voice AI' },
      { label: 'n8n' },
      { label: 'Exotel' },
      { label: 'APIs' }
    ],
    title: 'Vaani AI — Automated Voice Calling System',
    desc: 'Designed and deployed an automated voice-calling system integrating Exotel, ElevenLabs, and n8n. Enabled real-time conversational workflows for customer interaction and automated payment reminders.',
    link: '#',
    linkText: 'View Details →',
  },
  {
    num: '03',
    tags: [
      { label: 'MERN' },
      { label: 'Socket.io' },
      { label: 'JWT' }
    ],
    title: 'OfficeConnect — Real-time Communication Platform',
    desc: 'Developed an internal communication platform with real-time messaging, JWT authentication, and AI-powered reply suggestions. Improved collaboration with scalable backend and live user interaction features.',
    link: '#',
    linkText: 'View Project →',
  },
]

export default function Projects() {
  const gridRef = useRef(null)

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.project-card')
    if (!cards) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    cards.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="projects" className="px-6 md:px-16 py-20 md:py-32">
      <div className="flex items-center gap-4 md:gap-8 mb-12 md:mb-20">
        <span className="font-bebas text-[3.5rem] md:text-[5rem] text-transparent [-webkit-text-stroke:1px_rgba(0,229,255,0.18)] leading-none">02</span>
        <h2 className="font-bebas text-[2.5rem] md:text-[3.5rem] tracking-[0.05em] leading-none">
          SELECTED <span className="text-primary">WORK</span>
        </h2>
      </div>

      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-[2px]">
        {projects.map(p => (
          <div
            key={p.num}
            className={`project-card reveal relative bg-surface border border-border p-6 md:p-12 overflow-hidden cursor-none transition-[border-color,transform] duration-300 hover:border-[rgba(0,229,255,0.35)] hover:-translate-x-0.5 hover:-translate-y-0.5 ${p.featured ? 'col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center' : ''}`}
          >
            <div>
              <div className="flex gap-2 flex-wrap mb-6">
                {p.tags.map(t => (
                  <span
                    key={t.label}
                    className={`text-[0.6rem] tracking-[0.15em] uppercase px-3 py-1 border ${t.highlight ? 'border-primary text-primary' : 'border-border text-muted'}`}
                  >
                    {t.label}
                  </span>
                ))}
              </div>
              <h3 className="font-syne text-[1.2rem] md:text-[1.45rem] font-extrabold mb-4 text-text-main">{p.title}</h3>
              <p className="text-[0.8rem] text-muted leading-[1.85] mb-8">{p.desc}</p>
              <a href={p.link} className="text-[0.68rem] text-primary no-underline tracking-[0.15em] uppercase inline-flex items-center gap-2 transition-[gap] duration-300 hover:gap-4">
                {p.linkText}
              </a>
            </div>

            {/* Visual placeholder for featured */}
            {p.featured && (
              <div className="aspect-video bg-bg border border-border relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 [background-image:linear-gradient(rgba(0,229,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.06)_1px,transparent_1px)] [background-size:28px_28px]" />
                <div className="project-visual-shape relative w-[70px] h-[70px] border border-[rgba(0,229,255,0.5)] rotate-45 [animation:spinShape_8s_linear_infinite]" />
              </div>
            )}

            <span className="font-bebas text-[5rem] text-transparent [-webkit-text-stroke:1px_rgba(0,229,255,0.1)] absolute top-4 right-8">
              {p.num}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
