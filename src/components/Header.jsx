const navItems = [
  { label: '강의', href: '#lectures' },
  { label: '혜택', href: '#benefits' },
  { label: '후기', href: '#trust' },
  { label: '문의', href: '#contact' },
]

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-gitory-navy/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-gitory-violet to-gitory-cyan text-sm font-bold text-white shadow-lg shadow-gitory-purple/20">
            G
          </span>
          <span className="text-lg font-semibold tracking-tight text-white">
            기토리
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="주요 메뉴">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-slate-400 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#lectures"
          className="rounded-full bg-gradient-to-r from-gitory-violet to-gitory-purple px-4 py-2 text-sm font-medium text-white shadow-lg shadow-gitory-purple/25 transition hover:opacity-90"
        >
          강의 보기
        </a>
      </div>
    </header>
  )
}
