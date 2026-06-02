import { useCallback, useEffect, useRef, useState } from 'react'
import {
  fetchHistory,
  resetConversationId,
  sendMessage,
  WELCOME_MESSAGE,
} from '../services/chatService'

function createUserMessage(content) {
  return {
    id: crypto.randomUUID(),
    role: 'user',
    content,
    createdAt: new Date().toISOString(),
  }
}

function createErrorMessage() {
  return {
    id: crypto.randomUUID(),
    role: 'assistant',
    content:
      '일시적으로 답변을 생성하지 못했습니다. 잠시 후 다시 시도하거나 contact@gitory.kr 로 문의해 주세요.',
    createdAt: new Date().toISOString(),
  }
}

export function useChat() {
  const [messages, setMessages] = useState([WELCOME_MESSAGE])
  const [isSending, setIsSending] = useState(false)
  const isSendingRef = useRef(false)

  useEffect(() => {
    let cancelled = false

    fetchHistory()
      .then((history) => {
        if (!cancelled && history.length > 0) {
          setMessages(history)
        }
      })
      .catch(() => {
        // 기록 로드 실패 시 환영 메시지 유지
      })

    return () => {
      cancelled = true
    }
  }, [])

  const sendUserMessage = useCallback(async (rawText) => {
    const text = rawText.trim()

    if (!text || isSendingRef.current) {
      return false
    }

    isSendingRef.current = true
    setIsSending(true)

    const userMessage = createUserMessage(text)
    setMessages((prev) => [...prev, userMessage])

    try {
      const assistantMessage = await sendMessage(text)
      setMessages((prev) => [...prev, assistantMessage])
      return true
    } catch {
      setMessages((prev) => [...prev, createErrorMessage()])
      return false
    } finally {
      isSendingRef.current = false
      setIsSending(false)
    }
  }, [])

  const resetMessages = useCallback(() => {
    resetConversationId()
    setMessages([WELCOME_MESSAGE])
    isSendingRef.current = false
    setIsSending(false)
  }, [])

  return {
    messages,
    isSending,
    sendUserMessage,
    resetMessages,
  }
}
