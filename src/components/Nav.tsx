export default function Nav() {
  const links = [
    { label: 'Secteurs', href: '#verticals' },
    { label: 'Pipeline', href: '#framework' },
    { label: 'Demo', href: '#demo' },
    { label: 'Tarifs', href: '#costs' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/85 backdrop-blur-xl border-b border-border">
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-15">
        <a href="#" className="flex items-center gap-2.5 font-extrabold text-lg tracking-tight">
          ⚡ <span className="text-pulse2">Social</span>Pulse
        </a>

        <div className="hidden md:flex items-center gap-6 text-[13px] font-medium">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-text2 hover:text-pulse2 transition-colors duration-200">
              {l.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-pulse text-white px-4.5 py-2 rounded-lg text-[13px] font-semibold border-0 cursor-pointer hover:bg-pulse2 hover:-translate-y-px transition-all duration-200"
        >
          Essai Gratuit
        </button>
      </div>
    </nav>
  )
}
