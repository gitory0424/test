export default function Hero() {
  return (
    <section className="hero-glow relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gitory-violet/20 blur-3xl" />
        <div className="absolute top-32 -right-16 h-64 w-64 rounded-full bg-gitory-cyan/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            기획자의 바이브 코딩 팩토리
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            아이디어를{' '}
            <span className="gradient-text">실행 가능한 결과물</span>로
            <br className="hidden sm:block" />
            만드는 기토리
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            AI와 함께 기획부터 프로토타입까지. 개발자가 아니어도 바이브 코딩으로
            아이디어를 빠르게 검증하고, 팀과 고객에게 설득력 있게 보여줄 수 있습니다.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#lectures"
              className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-gitory-violet to-gitory-purple px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-gitory-purple/30 transition hover:scale-[1.02] hover:opacity-95 sm:w-auto"
            >
              강의 영상 보기
            </a>
            <a
              href="#benefits"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-base font-medium text-white transition hover:bg-white/10 sm:w-auto"
            >
              커리큘럼 알아보기
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-4 border-t border-white/10 pt-10 sm:gap-8">
            <div>
              <dt className="sr-only">누적 수강생</dt>
              <dd className="text-2xl font-bold text-white sm:text-3xl">12</dd>
              <dd className="mt-1 text-xs text-slate-500 sm:text-sm">누적 수강생</dd>
            </div>
            <div>
              <dt className="sr-only">평균 만족도</dt>
              <dd className="text-2xl font-bold text-white sm:text-3xl">4.9</dd>
              <dd className="mt-1 text-xs text-slate-500 sm:text-sm">평균 만족도</dd>
            </div>
            <div>
              <dt className="sr-only">실습 프로젝트</dt>
              <dd className="text-2xl font-bold text-white sm:text-3xl">30+</dd>
              <dd className="mt-1 text-xs text-slate-500 sm:text-sm">실습 프로젝트</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
