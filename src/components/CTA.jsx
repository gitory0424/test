export default function CTA() {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-gitory-purple/20 bg-gradient-to-br from-gitory-violet/20 via-gitory-charcoal to-gitory-navy p-8 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-gitory-cyan/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-gitory-purple/15 blur-3xl" />

          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              지금 바로 시작하세요
            </h2>
            <p className="mt-4 text-slate-300">
              기토리와 함께 바이브 코딩으로 아이디어를 실행 가능한 결과물로
              만들어 보세요. 강의 영상을 시청하고 첫 프로토타입을 만들어 볼 수
              있습니다.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#lectures"
                className="inline-flex w-full items-center justify-center rounded-full bg-white px-8 py-3.5 text-base font-semibold text-gitory-navy transition hover:bg-slate-100 sm:w-auto"
              >
                강의 시작하기
              </a>
              <a
                href="mailto:contact@gitory.kr"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/20 px-8 py-3.5 text-base font-medium text-white transition hover:bg-white/10 sm:w-auto"
              >
                문의하기
              </a>
            </div>

            <p className="mt-6 text-xs text-slate-500">
              문의 이메일: contact@gitory.kr (예시 — 실제 연락처로 교체 가능)
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
