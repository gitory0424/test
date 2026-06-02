import { useCallback, useRef, useState } from 'react'
import { lectures } from '../data/lectures'

function VideoPlayer({ lecture, isActive }) {
  const videoRef = useRef(null)
  const [hasError, setHasError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const handleError = useCallback(() => {
    setHasError(true)
    setIsLoading(false)
  }, [])

  const handleLoadedData = useCallback(() => {
    setIsLoading(false)
    setHasError(false)
  }, [])

  if (!isActive) {
    return null
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-black/40">
      {isLoading && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gitory-charcoal/80">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-gitory-purple border-t-transparent" />
            <p className="text-sm text-slate-400">영상을 불러오는 중...</p>
          </div>
        </div>
      )}

      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gitory-charcoal/90 p-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-2xl">
            🎬
          </div>
          <div>
            <p className="font-medium text-white">영상 파일을 준비 중입니다</p>
            <p className="mt-2 text-sm text-slate-400">
              <code className="rounded bg-white/10 px-2 py-0.5 text-xs text-gitory-cyan">
                public{lecture.videoSrc}
              </code>
              <br />
              경로에 MP4 파일을 배치해 주세요.
            </p>
          </div>
        </div>
      ) : (
        <video
          ref={videoRef}
          key={lecture.id}
          className="h-full w-full object-contain"
          controls
          preload="metadata"
          {...(lecture.poster ? { poster: encodeURI(lecture.poster) } : {})}
          onError={handleError}
          onLoadedData={handleLoadedData}
          aria-label={lecture.title}
        >
          <source src={encodeURI(lecture.videoSrc)} type="video/mp4" />
          <track kind="captions" />
          브라우저가 비디오 재생을 지원하지 않습니다.
        </video>
      )}
    </div>
  )
}

function LectureCard({ lecture, isActive, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(lecture.id)}
      className={`glass-card w-full rounded-2xl p-4 text-left transition hover:border-gitory-purple/30 sm:p-5 ${
        isActive
          ? 'border-gitory-purple/50 ring-1 ring-gitory-purple/30'
          : 'border-white/8'
      }`}
      aria-pressed={isActive}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-gitory-violet/20 px-2.5 py-0.5 text-xs font-medium text-gitory-cyan">
              {lecture.level}
            </span>
            <span className="text-xs text-slate-500">{lecture.duration}</span>
          </div>
          <h3 className="font-semibold text-white">{lecture.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-slate-400">
            {lecture.description}
          </p>
        </div>
        {isActive && (
          <span className="shrink-0 rounded-full bg-gitory-purple/20 px-2 py-1 text-xs text-gitory-purple">
            재생 중
          </span>
        )}
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {lecture.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-slate-500"
          >
            #{tag}
          </span>
        ))}
      </div>
    </button>
  )
}

export default function VideoSection() {
  const [activeId, setActiveId] = useState(lectures[0]?.id ?? '')
  const activeLecture = lectures.find((l) => l.id === activeId) ?? lectures[0]

  return (
    <section id="lectures" className="section-glow py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gitory-cyan">
            Lectures
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            강의 영상
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            기토리의 핵심 강의를 바로 시청하세요. 기획자 관점에서 AI 코딩을
            배우는 첫 번째 단계입니다.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
          <div className="lg:col-span-3">
            {activeLecture && (
              <>
                <VideoPlayer lecture={activeLecture} isActive />
                <div className="mt-4">
                  <h3 className="text-xl font-semibold text-white">
                    {activeLecture.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {activeLecture.description}
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col gap-3 lg:col-span-2">
            <p className="mb-1 text-sm font-medium text-slate-500">
              강의 목록 ({lectures.length})
            </p>
            {lectures.map((lecture) => (
              <LectureCard
                key={lecture.id}
                lecture={lecture}
                isActive={lecture.id === activeId}
                onSelect={setActiveId}
              />
            ))}

            <div className="glass-card mt-2 rounded-2xl p-4">
              <p className="text-xs leading-relaxed text-slate-500">
                💡 영상 파일은{' '}
                <code className="text-gitory-cyan">public/videos/</code> 폴더에
                배치하면 자동으로 연결됩니다. 파일명은{' '}
                <code className="text-gitory-cyan">src/data/lectures.js</code>에서
                수정할 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
