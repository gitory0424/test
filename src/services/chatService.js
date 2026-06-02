/**
 * @typedef {'user' | 'assistant'} ChatRole
 * @typedef {{ id: string, role: ChatRole, content: string, createdAt: string }} ChatMessage
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''
const CHAT_API_URL = `${API_BASE_URL}/api/chat`
const CONVERSATION_ID_KEY = 'gitory.conversationId'

/**
 * 브라우저별 대화 식별자를 반환합니다. 없으면 새로 생성해 localStorage에 저장합니다.
 *
 * @returns {string}
 */
export function getConversationId() {
  try {
    const existing = localStorage.getItem(CONVERSATION_ID_KEY)
    if (existing) {
      return existing
    }
    const created = crypto.randomUUID()
    localStorage.setItem(CONVERSATION_ID_KEY, created)
    return created
  } catch {
    // localStorage 사용 불가(프라이빗 모드 등) 시 메모리 기반 임시 ID 사용
    return crypto.randomUUID()
  }
}

/**
 * 새 대화를 시작하기 위해 새로운 conversationId를 발급/저장합니다.
 *
 * @returns {string}
 */
export function resetConversationId() {
  const created = crypto.randomUUID()
  try {
    localStorage.setItem(CONVERSATION_ID_KEY, created)
  } catch {
    // 저장 실패는 무시 (다음 호출에서 다시 생성)
  }
  return created
}

/**
 * 새 사용자 메시지를 백엔드에 전송하고 GPT 응답을 반환합니다.
 * 대화 맥락은 백엔드가 conversationId 기준으로 DB에서 불러옵니다.
 *
 * @param {string} text
 * @returns {Promise<ChatMessage>}
 */
export async function sendMessage(text) {
  const trimmed = text?.trim()
  if (!trimmed) {
    throw new Error('사용자 메시지가 없습니다.')
  }

  const response = await fetch(CHAT_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      conversationId: getConversationId(),
      message: trimmed,
    }),
  })

  if (!response.ok) {
    throw new Error('AI 답변을 생성하지 못했습니다.')
  }

  return response.json()
}

/**
 * 저장된 대화 기록을 불러옵니다.
 *
 * @returns {Promise<ChatMessage[]>}
 */
export async function fetchHistory() {
  const conversationId = getConversationId()
  const response = await fetch(`${CHAT_API_URL}/${conversationId}/messages`)

  if (!response.ok) {
    throw new Error('대화 기록을 불러오지 못했습니다.')
  }

  const data = await response.json()
  return Array.isArray(data?.messages) ? data.messages : []
}

export const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    '안녕하세요! 기토리 AI 상담입니다. 강의, 바이브 코딩, 수강 대상, 문의 방법 등 궁금한 점을 편하게 물어보세요.',
  createdAt: new Date().toISOString(),
}
