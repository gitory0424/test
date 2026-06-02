import { useCallback, useState } from 'react'

export default function ChatInput({ onSend, isSending, disabled = false }) {
  const [input, setInput] = useState('')

  const handleSubmit = useCallback(async () => {
    const sent = await onSend(input)
    if (sent) {
      setInput('')
    }
  }, [input, onSend])

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault()
        handleSubmit()
      }
    },
    [handleSubmit],
  )

  const isDisabled = disabled || isSending || !input.trim()

  return (
    <div className="border-t border-white/8 bg-gitory-navy/90 p-4 sm:p-5">
      <div className="flex items-end gap-2">
        <label htmlFor="chat-input" className="sr-only">
          메시지 입력
        </label>
        <textarea
          id="chat-input"
          rows={1}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="궁금한 점을 입력해 주세요..."
          disabled={isSending || disabled}
          className="max-h-28 min-h-[44px] flex-1 resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-gitory-purple/50 focus:outline-none focus:ring-1 focus:ring-gitory-purple/30 disabled:cursor-not-allowed disabled:opacity-60"
        />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isDisabled}
          aria-label="메시지 전송"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-gitory-violet to-gitory-purple text-white shadow-lg shadow-gitory-purple/25 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
          </svg>
        </button>
      </div>
      <p className="mt-2 text-xs text-slate-500">Enter 전송 · Shift+Enter 줄바꿈</p>
    </div>
  )
}
