const socials = [
  { name: 'GitHub', url: 'https://github.com/Vansh2002gurjar' },
  { name: 'Twitter', url: 'https://twitter.com/Vansh2002gurjar' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/vansh-gurjar' },
  { name: 'Dribbble', url: 'https://dribbble.com/Vansh2002gurjar' }
]

export default function Contact() {
  return (
    <section id="contact" className="px-6 md:px-16 py-20 md:py-32 text-center">
      <div className="flex items-center gap-4 md:gap-8 mb-12 md:mb-20 justify-center">
        <span className="font-bebas text-[3.5rem] md:text-[5rem] text-transparent [-webkit-text-stroke:1px_rgba(0,229,255,0.18)] leading-none">04</span>
        <h2 className="font-bebas text-[2.5rem] md:text-[3.5rem] tracking-[0.05em] leading-none">
          LET'S <span className="text-primary">TALK</span>
        </h2>
      </div>

      <p className="text-muted text-[0.85rem] max-w-[480px] mx-auto leading-[1.9]">
        Open to new opportunities, collabs, and interesting conversations. My inbox is always open.
      </p>

      <a
        href="mailto:vanshgurjaratwork@gmail.com"
        className="contact-email font-bebas text-[clamp(1.2rem,4vw,6rem)] text-transparent [-webkit-text-stroke:1px_#00E5FF] no-underline block my-8 md:my-12 tracking-[0.05em] transition-[color,-webkit-text-stroke] duration-300 break-all"
      >
        vanshgurjaratwork@gmail.com
      </a>

      <div className="flex justify-center gap-8 md:gap-12 mt-12 flex-wrap">
        {socials.map(s => (
          <a
            key={s.name}
            href={s.url}
            className="social-link text-[0.68rem] text-muted no-underline tracking-[0.2em] uppercase transition-colors duration-300 flex items-center gap-[0.4rem] hover:text-primary"
          >
            {s.name}
          </a>
        ))}
      </div>
    </section>
  )
}
