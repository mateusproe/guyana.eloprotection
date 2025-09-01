'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Minus } from 'lucide-react'

interface ChatMessage {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: number
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  // Load state from localStorage on component mount
  useEffect(() => {
    try {
      const savedMessages = localStorage.getItem('chatHistory')
      const savedMinimized = localStorage.getItem('chatMinimized')
      const savedOpen = localStorage.getItem('chatOpen')

      if (savedMessages) {
        const parsedMessages = JSON.parse(savedMessages)
        setMessages(parsedMessages)
      }

      if (savedMinimized) {
        setIsMinimized(JSON.parse(savedMinimized))
      }

      if (savedOpen) {
        setIsOpen(JSON.parse(savedOpen))
      }

      setIsLoaded(true)
    } catch (error) {
      console.error('Error loading chat state from localStorage:', error)
      setIsLoaded(true)
    }
  }, [])

  // Save messages to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('chatHistory', JSON.stringify(messages))
      } catch (error) {
        console.error('Error saving chat history to localStorage:', error)
      }
    }
  }, [messages, isLoaded])

  // Save minimized state to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('chatMinimized', JSON.stringify(isMinimized))
      } catch (error) {
        console.error('Error saving chat minimized state to localStorage:', error)
      }
    }
  }, [isMinimized, isLoaded])

  // Save open state to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('chatOpen', JSON.stringify(isOpen))
      } catch (error) {
        console.error('Error saving chat open state to localStorage:', error)
      }
    }
  }, [isOpen, isLoaded])

  const handleToggleChat = () => {
    if (isOpen && !isMinimized) {
      setIsMinimized(true)
    } else if (isOpen && isMinimized) {
      setIsMinimized(false)
    } else {
      setIsOpen(true)
      setIsMinimized(false)
    }
  }

  const handleCloseChat = () => {
    setIsOpen(false)
    setIsMinimized(false)
  }

  const addMessage = (text: string, sender: 'user' | 'bot') => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: Date.now()
    }
    setMessages(prev => [...prev, newMessage])
  }

  // Listen for messages from iframe (if the chat system supports postMessage)
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Only accept messages from the n8n domain
      if (event.origin !== 'https://n8n.unadigital.dev') {
        return
      }

      // Handle different message types from the chat iframe
      if (event.data && event.data.type === 'chat-message') {
        addMessage(event.data.text, event.data.sender || 'bot')
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  // Don't render until localStorage is loaded to prevent hydration mismatch
  if (!isLoaded) {
    return null
  }

  return (
    <>
      {/* Chat Button - Bottom Right */}
      <motion.button
        onClick={handleToggleChat}
        className="fixed bottom-6 right-6 z-40 bg-primary hover:bg-primary/90 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
      >
        <MessageCircle className="w-6 h-6" />
        {/* Show notification dot if there are messages and chat is closed */}
        {messages.length > 0 && !isOpen && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
        )}
      </motion.button>

      {/* Chat Embed Modal - Bottom Right Corner */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20, y: 20 }}
            animate={{ 
              opacity: 1, 
              scale: isMinimized ? 0.3 : 1, 
              x: 0, 
              y: isMinimized ? 300 : 0 
            }}
            exit={{ opacity: 0, scale: 0.8, x: 20, y: 20 }}
            className="fixed bottom-20 right-6 z-50 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-96 h-[500px] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <MessageCircle className="w-3 h-3 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                    Chat with Elo Protection
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    We're here to help
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                  title={isMinimized ? "Maximize" : "Minimize"}
                >
                  <Minus className="w-4 h-4 text-gray-500" />
                </button>
                <button
                  onClick={handleCloseChat}
                  className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                  title="Close"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </div>

            {/* Chat Content */}
            {!isMinimized && (
              <div className="h-full flex flex-col">
                {/* Previous Messages Display (if any) */}
                {messages.length > 0 && (
                  <div className="p-3 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">Previous conversation:</p>
                    <div className="max-h-20 overflow-y-auto space-y-1">
                      {messages.slice(-3).map((message) => (
                        <div key={message.id} className="text-xs">
                          <span className={`font-medium ${message.sender === 'user' ? 'text-blue-600' : 'text-gray-600'}`}>
                            {message.sender === 'user' ? 'You' : 'Bot'}:
                          </span>
                          <span className="ml-1 text-gray-700 dark:text-gray-300">
                            {message.text.length > 50 ? `${message.text.substring(0, 50)}...` : message.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Chat Embed */}
                <div className="flex-1">
                  <iframe
                    ref={iframeRef}
                    src="https://n8n.unadigital.dev/webhook/9da8f22a-ace2-410c-883f-241fa5a9df52/chat"
                    className="w-full h-full border-0"
                    title="Elo Protection Chat"
                    allow="microphone; camera"
                    style={{ height: messages.length > 0 ? 'calc(100% - 61px - 80px)' : 'calc(100% - 61px)' }}
                  />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

