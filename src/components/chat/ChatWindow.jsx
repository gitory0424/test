import { useEffect, useRef } from 'react'
import ChatInput from './ChatInput'
import MessageList from './MessageList'

export default function ChatWindow({ isOpen, onClose, messages, isSending, onSend }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!isOpen) {
      return undefined
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.focus()
    }
  }, [isOpen])

  if (!isOpen) {
    return null
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="chat-title"
      tabIndex={-1}
      className="fixed inset-0 z-[60] flex flex-col bg-gitory-navy sm:inset-auto sm:bottom-24 sm:right-5 sm:h-[560px] sm:w-[380px] sm:overflow-hidden sm:rounded-2xl sm:border sm:border-white/10 sm:shadow-2xl sm:shadow-black/40"
    >
      <header className="flex items-center justify-between border-b border-white/8 bg-gitory-charcoal/80 px-4 py-4 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gitory-violet to-gitory-cyan text-sm font-bold text-white shadow-lg shadow-gitory-purple/20">
            G
          </span>
          <div>
            <h2 id="chat-title" className="text-base font-semibold text-white">
              기토리 AI 상담
            </h2>
            <p className="text-xs text-slate-400">궁금한 점을 물어보세요</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="채팅창 닫기"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </header>

      <MessageList messages={messages} isSending={isSending} />
      <ChatInput onSend={onSend} isSending={isSending} />
    </div>
  )
}
