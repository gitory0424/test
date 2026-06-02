import { useCallback, useState } from 'react'
import { useChat } from '../../hooks/useChat'
import ChatLauncher from './ChatLauncher'
import ChatWindow from './ChatWindow'

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const { messages, isSending, sendUserMessage } = useChat()

  const handleToggle = useCallback(() => {
    setIsOpen((prev) => !prev)
  }, [])

  const handleClose = useCallback(() => {
    setIsOpen(false)
  }, [])

  return (
    <>
      <ChatWindow
        isOpen={isOpen}
        onClose={handleClose}
        messages={messages}
        isSending={isSending}
        onSend={sendUserMessage}
      />
      <ChatLauncher isOpen={isOpen} onClick={handleToggle} />
    </>
  )
}
