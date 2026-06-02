import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'

function TypingIndicator() {
  return (
    <div className="flex gap-2.5" aria-live="polite" aria-label="답변 생성 중">
      <span
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-gitory-violet to-gitory-cyan text-xs font-bold text-white"
        aria-hidden="true"
      >
        G
      </span>
      <div className="glass-card flex items-center gap-1 rounded-2xl rounded-tl-md px-4 py-3">
        <span className="chat-typing-dot h-2 w-2 rounded-full bg-gitory-cyan" />
        <span className="chat-typing-dot h-2 w-2 rounded-full bg-gitory-purple [animation-delay:0.15s]" />
        <span className="chat-typing-dot h-2 w-2 rounded-full bg-gitory-violet [animation-delay:0.3s]" />
      </div>
    </div>
  )
}

export default function MessageList({ messages, isSending }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isSending])

  return (
    <div className="chat-scrollbar flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-5">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      {isSending && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  )
}
