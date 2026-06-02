export default function MessageBubble({ message }) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {!isUser && (
        <span
          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-gitory-violet to-gitory-cyan text-xs font-bold text-white shadow-md shadow-gitory-purple/20"
          aria-hidden="true"
        >
          G
        </span>
      )}

      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? 'rounded-tr-md bg-gradient-to-r from-gitory-violet to-gitory-purple text-white'
            : 'glass-card rounded-tl-md text-slate-200'
        }`}
      >
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
      </div>
    </div>
  )
}
