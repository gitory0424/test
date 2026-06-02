import { testimonials, trustPoints } from '../data/lectures'

export default function Trust() {
  return (
    <section id="trust" className="section-glow py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gitory-cyan">
            Trust
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            비개발자를 위한, 바이브 코딩 강의
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            코드 없이도 아이디어를 결과물로 만드는 기토리의 실무형 강의를 만나보세요.
          </p>
        </div>

        <div className="mb-12 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {trustPoints.map((point) => (
            <div
              key={point.label}
              className="glass-card rounded-2xl p-6 text-center"
            >
              <p className="text-3xl font-bold gradient-text sm:text-4xl">
                {point.stat}
              </p>
              <p className="mt-2 font-medium text-white">{point.label}</p>
              <p className="mt-1 text-sm text-slate-500">{point.description}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {testimonials.map((item) => (
            <blockquote
              key={item.author}
              className="glass-card flex flex-col rounded-2xl p-6 sm:p-7"
            >
              <p className="flex-1 text-sm leading-relaxed text-slate-300">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-5 border-t border-white/5 pt-4">
                <cite className="not-italic">
                  <span className="block text-sm font-medium text-white">
                    {item.author}
                  </span>
                  <span className="text-xs text-slate-500">{item.role}</span>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
