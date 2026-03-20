export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-between items-center px-16 py-8 bg-gradient-to-b from-[rgba(5,8,16,0.85)] to-transparent">
      <a href="#hero" className="font-bebas text-[1.8rem] tracking-[0.2em] text-primary no-underline">
        A<span className="text-accent">.</span>DEV
      </a>
      <ul className="flex gap-12 list-none">
        {['About', 'Work', 'Skills', 'Contact'].map((label, i) => {
          const href = ['#about', '#projects', '#skills', '#contact'][i]
          return (
            <li key={label}>
              <a
                href={href}
                className="nav-link relative text-muted no-underline text-[0.72rem] tracking-[0.18em] uppercase transition-colors duration-300 hover:text-primary"
              >
                {label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
