import { useState } from 'react'

const links = ['About', 'Work', 'Skills', 'Contact']
const hrefs = ['#about', '#projects', '#skills', '#contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-between items-center px-6 md:px-16 py-6 md:py-8 bg-gradient-to-b from-[rgba(5,8,16,0.85)] to-transparent">
      <a href="#hero" className="font-bebas text-[1.8rem] tracking-[0.2em] text-primary no-underline">
        A<span className="text-accent">.</span>DEV
      </a>

      {/* Desktop nav */}
      <ul className="hidden md:flex gap-12 list-none">
        {links.map((label, i) => (
          <li key={label}>
            <a
              href={hrefs[i]}
              className="nav-link relative text-muted no-underline text-[0.72rem] tracking-[0.18em] uppercase transition-colors duration-300 hover:text-primary"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      {/* Hamburger button */}
      <button
        className="md:hidden flex flex-col justify-center gap-[5px] p-2 cursor-pointer bg-transparent border-none"
        onClick={() => setOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span className={`block w-6 h-px bg-text-main transition-all duration-300 origin-center ${open ? 'rotate-45 translate-y-[6px]' : ''}`} />
        <span className={`block w-6 h-px bg-text-main transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
        <span className={`block w-6 h-px bg-text-main transition-all duration-300 origin-center ${open ? '-rotate-45 -translate-y-[6px]' : ''}`} />
      </button>

      {/* Mobile menu */}
      <div className={`absolute top-full left-0 right-0 bg-[rgba(5,8,16,0.97)] border-b border-border md:hidden transition-all duration-300 overflow-hidden ${open ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
        <ul className="flex flex-col list-none py-4">
          {links.map((label, i) => (
            <li key={label}>
              <a
                href={hrefs[i]}
                onClick={() => setOpen(false)}
                className="block px-6 py-3 text-muted no-underline text-[0.72rem] tracking-[0.18em] uppercase transition-colors duration-300 hover:text-primary"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
