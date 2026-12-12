import { Bot, ExternalLink, Send, Sparkles, Trash2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const welcomeMessage =
  "Hi! I'm Lhaira, your AI portfolio assistant. Feel free to ask me anything about Abhidave's background, skills, projects, and experience. How can I help you today?"

const suggestedQuestions = [
  'Tell me about Abhidave.',
  'What are his technical skills?',
  'What projects has he developed?',
  'What technologies does he use?',
  'What academic achievements does he have?',
  'Can I view his resume?',
]

const navigationRules = [
  { pattern: /\b(resume|curriculum vitae|\bcv\b)\b/i, target: 'resume' },
  { pattern: /\b(project|projects|game|games)\b/i, target: 'projects' },
  { pattern: /\b(skill|skills|technology|technologies|tech stack|tools)\b/i, target: 'skills' },
  {
    pattern: /\b(academic achievement|achievements|president'?s lister|recognition)\b/i,
    target: 'education',
  },
  { pattern: /\b(certification|certifications|certificate|certificates)\b/i, target: 'certificates' },
  { pattern: /\b(education|degree|university|school)\b/i, target: 'education' },
  { pattern: /\b(contact|email|internship|work experience|experience)\b/i, target: 'contact' },
  { pattern: /\b(about|background|who is abhidave)\b/i, target: 'home' },
]

function createMessageId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function getNavigationTarget(text) {
  return navigationRules.find(({ pattern }) => pattern.test(text))?.target
}

export default function PortfolioAssistant({ resumeUrl }) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: 'welcome', role: 'assistant', content: welcomeMessage, isWelcome: true },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const launcherRef = useRef(null)

  useEffect(() => {
    if (isOpen) inputRef.current?.focus()
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        launcherRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    messagesEndRef.current?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'end',
    })
  }, [isLoading, isOpen, messages])

  const closeChat = () => {
    setIsOpen(false)
    launcherRef.current?.focus()
  }

  const sendMessage = async (value) => {
    const content = value.trim()
    if (!content || isLoading) return

    const userMessage = { id: createMessageId(), role: 'user', content }
    const conversation = [
      ...messages.filter((message) => !message.isWelcome && !message.isError),
      userMessage,
    ].slice(-14)
    const target = getNavigationTarget(content)

    setMessages((current) => [...current, userMessage])
    setInput('')
    setIsLoading(true)

    if (target) {
      document.getElementById(target)?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start',
      })
    }

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: conversation
            .filter(({ role }) => role === 'user')
            .map(({ content: messageContent }) => ({
              role: 'user',
              content: messageContent,
            })),
        }),
      })
      let result
      try {
        result = await response.json()
      } catch {
        throw new Error('Lhaira returned an unreadable response. Please try again.')
      }

      if (!response.ok) {
        throw new Error(result?.error || 'Lhaira could not respond right now. Please try again.')
      }
      if (typeof result?.reply !== 'string' || !result.reply.trim()) {
        throw new Error('Lhaira could not create a reply right now. Please try again.')
      }

      setMessages((current) => [
        ...current,
        {
          id: createMessageId(),
          role: 'assistant',
          content: result.reply,
          showResumeLink: target === 'resume',
        },
      ])
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: createMessageId(),
          role: 'assistant',
          content: error instanceof Error
            ? error.message
            : 'Lhaira could not respond right now. Please try again.',
          isError: true,
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const clearChat = () => {
    if (isLoading) return
    setMessages([{ id: 'welcome', role: 'assistant', content: welcomeMessage, isWelcome: true }])
    setInput('')
  }

  return (
    <div className="lhaira-widget">
      <section
        aria-hidden={!isOpen}
        aria-label="Chat with Lhaira"
        aria-modal="false"
        className={`lhaira-panel${isOpen ? ' is-open' : ''}`}
        inert={!isOpen}
        role="dialog"
      >
        <header className="lhaira-header">
          <span className="lhaira-avatar" aria-hidden="true"><Bot size={21} /></span>
          <div className="lhaira-heading">
            <strong>Lhaira</strong>
            <span><i /> AI Portfolio Assistant</span>
          </div>
          <div className="lhaira-header-actions">
            <button
              aria-label="Clear chat"
              className="lhaira-icon-button"
              disabled={isLoading}
              onClick={clearChat}
              title="Clear chat"
              type="button"
            >
              <Trash2 size={16} />
            </button>
            <button
              aria-label="Close chat"
              className="lhaira-icon-button"
              onClick={closeChat}
              title="Close chat"
              type="button"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        <div aria-live="polite" className="lhaira-messages">
          {messages.map((message) => (
            <div className={`lhaira-message-row ${message.role}`} key={message.id}>
              <div className={`lhaira-message${message.isError ? ' is-error' : ''}`}>
                {message.content}
                {message.showResumeLink && (
                  <a
                    className="lhaira-resume-link"
                    href={resumeUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    View Abhidave&apos;s resume <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
          {messages.length === 1 && (
            <div className="lhaira-suggestions">
              <span>Try asking</span>
              {suggestedQuestions.map((question) => (
                <button
                  className="lhaira-suggestion"
                  disabled={isLoading}
                  key={question}
                  onClick={() => sendMessage(question)}
                  type="button"
                >
                  {question}
                </button>
              ))}
            </div>
          )}
          {isLoading && (
            <div className="lhaira-message-row assistant">
              <div aria-label="Lhaira is typing" className="lhaira-typing" role="status">
                <span /><span /><span />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form
          className="lhaira-composer"
          onSubmit={(event) => {
            event.preventDefault()
            sendMessage(input)
          }}
        >
          <input
            aria-label="Message Lhaira"
            autoComplete="off"
            maxLength={1200}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask Lhaira something..."
            ref={inputRef}
            value={input}
          />
          <button
            aria-label="Send message"
            className="lhaira-send-button"
            disabled={!input.trim() || isLoading}
            type="submit"
          >
            <Send size={17} />
          </button>
        </form>
        <p className="lhaira-disclosure">
          Gemini free-tier chats may be used to improve Google services. Don&apos;t share private information.
        </p>
      </section>

      <button
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Lhaira chat' : 'Chat with Lhaira'}
        className={`lhaira-launcher${isOpen ? ' is-open' : ''}`}
        onClick={() => setIsOpen((open) => !open)}
        ref={launcherRef}
        type="button"
      >
        {isOpen ? <X size={19} /> : <Sparkles size={18} />}
        <span>{isOpen ? 'Close chat' : 'Ask Lhaira'}</span>
      </button>
    </div>
  )
}
