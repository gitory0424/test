import { benefits } from '../data/lectures'

export default function Benefits() {
  return (
    <section id="benefits" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gitory-cyan">
            Benefits
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            기토리에서 배우면
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            기획자·PM·스타트업 실무자를 위해 설계된 바이브 코딩 커리큘럼으로
            아이디어 실행력을 키워보세요.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:gap-6">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              className="glass-card group rounded-2xl p-6 transition hover:border-gitory-purple/25 sm:p-8"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-gitory-violet/20 to-gitory-cyan/10 text-2xl">
                {benefit.icon}
              </div>
              <h3 className="text-lg font-semibold text-white">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-gitory-violet/20 bg-gradient-to-br from-gitory-violet/10 to-gitory-cyan/5 p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h3 className="text-2xl font-bold text-white">
                이런 분께 추천합니다
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-gitory-cyan" aria-hidden="true">✓</span>
                  개발팀 없이 아이디어를 빠르게 검증하고 싶은 기획자
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-gitory-cyan" aria-hidden="true">✓</span>
                  MVP 프로토타입을 직접 만들어야 하는 PM·스타트업 창업자
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-gitory-cyan" aria-hidden="true">✓</span>
                  AI 코딩 트렌드를 실무에 적용하고 싶은 프로덕트 실무자
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-gitory-cyan" aria-hidden="true">✓</span>
                  기획 문서에서 실행 가능한 결과물까지 연결하고 싶은 팀
                </li>
              </ul>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <p className="text-sm font-medium text-gitory-cyan">커리큘럼 하이라이트</p>
              <ol className="mt-4 space-y-3">
                {[
                  '바이브 코딩 개념과 기획자 관점 이해',
                  'AI 프롬프트 설계와 결과물 검증',
                  '랜딩·프로토타입 실습 프로젝트',
                  '팀 협업을 위한 산출물 공유 방법',
                ].map((item, index) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gitory-violet/20 text-xs font-bold text-gitory-purple">
                      {index + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
