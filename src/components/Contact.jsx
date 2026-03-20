const socials = [
  { name: 'GitHub', url: 'https://github.com/Vansh2002gurjar' },
  { name: 'Twitter', url: 'https://twitter.com/Vansh2002gurjar' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/vansh-gurjar' },
  { name: 'Dribbble', url: 'https://dribbble.com/Vansh2002gurjar' }
]

export default function Contact() {
  return (
    <section id="contact" className="px-16 py-32 text-center">
      <div className="flex items-center gap-8 mb-20 justify-center">
        <span className="font-bebas text-[5rem] text-transparent [-webkit-text-stroke:1px_rgba(0,229,255,0.18)] leading-none">04</span>
        <h2 className="font-bebas text-[3.5rem] tracking-[0.05em] leading-none">
          LET'S <span className="text-primary">TALK</span>
        </h2>
      </div>

      <p className="text-muted text-[0.85rem] max-w-[480px] mx-auto leading-[1.9]">
        Open to new opportunities, collabs, and interesting conversations. My inbox is always open.
      </p>

      <a
        href="mailto:vanshgurjaratwork@gmail.com"
        className="contact-email font-bebas text-[clamp(2rem,5vw,6rem)] text-transparent [-webkit-text-stroke:1px_#00E5FF] no-underline block my-12 tracking-[0.05em] transition-[color,-webkit-text-stroke] duration-300"
      >
          vanshgurjaratwork@gmail.com
      </a>

      <div className="flex justify-center gap-12 mt-12 flex-wrap">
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
