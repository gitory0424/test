export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-gitory-violet to-gitory-cyan text-xs font-bold text-white">
              G
            </span>
            <div>
              <p className="font-semibold text-white">기토리</p>
              <p className="text-xs text-slate-500">기획자의 바이브 코딩 팩토리</p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-sm text-slate-500" aria-label="푸터 메뉴">
            <a href="#lectures" className="transition hover:text-white">
              강의
            </a>
            <a href="#benefits" className="transition hover:text-white">
              혜택
            </a>
            <a href="#trust" className="transition hover:text-white">
              후기
            </a>
            <a href="#contact" className="transition hover:text-white">
              문의
            </a>
          </nav>
        </div>

        <p className="mt-8 text-center text-xs text-slate-600">
          © {currentYear} GITORY. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
