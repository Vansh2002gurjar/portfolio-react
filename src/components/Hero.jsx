export default function Hero() {
  return (
    <section id="hero" className="h-screen flex flex-col justify-center px-16 relative">
      <p className="text-[0.7rem] tracking-[0.3em] text-primary uppercase mb-6 opacity-0 [animation:fadeUp_.8s_forwards_.3s]">
        // Full-Stack Engineer &amp; Creative Developer
      </p>

      <h1 className="font-bebas leading-[0.88] tracking-[-0.01em] mb-10 opacity-0 [animation:fadeUp_.8s_forwards_.5s] text-[clamp(5rem,13vw,15rem)]">
        <span className="block text-text-main">VANSH</span>
        <span className="block text-transparent [-webkit-text-stroke:2px_#00E5FF]">GURJAR</span>
      </h1>

      <p className="text-[0.88rem] text-muted max-w-[420px] leading-[1.9] opacity-0 [animation:fadeUp_.8s_forwards_.7s]">
        I build digital experiences at the intersection of engineering precision and creative vision.
      </p>

      <div className="flex gap-6 mt-12 opacity-0 [animation:fadeUp_.8s_forwards_.9s]">
        <a
          href="#projects"
          className="px-10 py-4 bg-primary text-bg font-jetbrains text-[0.75rem] tracking-[0.12em] uppercase no-underline cursor-none transition-[background,transform,box-shadow] duration-300 hover:bg-accent hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_rgba(0,229,255,0.4)] [clip-path:polygon(0_0,calc(100%_-_10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%_-_10px))]"
        >
          View Work
        </a>
        <a
          href="#contact"
          className="px-10 py-4 bg-transparent text-text-main border border-border font-jetbrains text-[0.75rem] tracking-[0.12em] uppercase no-underline cursor-none transition-[border-color,color] duration-300 hover:border-primary hover:text-primary"
        >
          Get In Touch
        </a>
      </div>

      <div className="absolute bottom-12 left-16 flex items-center gap-4 opacity-0 [animation:fadeUp_.8s_forwards_1.1s]">
        <div className="scroll-line relative w-[60px] h-px bg-muted overflow-hidden" />
        <span className="text-[0.62rem] tracking-[0.22em] text-muted uppercase">Scroll</span>
      </div>
    </section>
  )
}
