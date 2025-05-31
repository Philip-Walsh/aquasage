'use client';

import React, { useState, useRef, useEffect } from 'react';
import { sendChat } from '../lib/api';
import { MCPMessage, createSystemMessage, createUserMessage, createAssistantMessage } from '../lib/mcp';
import { logger } from '../lib/logger';

const formatTime = (date: Date) => {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC'
  }).format(date);
};

const ErrorMessage = ({ message, onRetry }: { message: string; onRetry: () => void }) => (
  <div className="flex flex-col items-center justify-center p-6 bg-red-900/50 rounded-lg border border-red-700 animate-fade-in">
    <div className="text-red-400 mb-4">
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    </div>
    <p className="text-red-200 text-center mb-4">{message}</p>
    <button
      onClick={onRetry}
      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-900"
    >
      Try Again
    </button>
  </div>
);

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<MCPMessage[]>([
    createSystemMessage('Hello! I\'m your AI Aquaponics Assistant. I can help you with questions about aquaponics systems, water quality, plant care, fish health, and more. What would you like to know?')
  ]);
  const [input, setInput] = useState('');
  const [messageState, setMessageState] = useState<'idle' | 'sending' | 'error' | 'success'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [rateLimitStatus, setRateLimitStatus] = useState<{ remaining: number; resetIn: number }>({ remaining: 10, resetIn: 0 });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    logger.logMessage(messages[0]);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (messageState === 'success') {
      inputRef.current?.focus();
    }
  }, [messageState]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || messageState === 'sending') return;

    const userId = 'user-' + Math.random().toString(36).substring(2, 9);
    if (!logger.checkRateLimit(userId)) {
      const status = logger.getRateLimitStatus(userId);
      setError(`Please wait ${Math.ceil(status.resetIn / 1000)} seconds before sending another message.`);
      setMessageState('error');
      return;
    }

    const userMessage = createUserMessage(input);
    setMessages(prev => [...prev, userMessage]);
    logger.logMessage(userMessage);
    setInput('');
    setMessageState('sending');
    setError(null);

    try {
      const response = await sendChat(input);
      const assistantMessage = createAssistantMessage(response);
      setMessages(prev => [...prev, assistantMessage]);
      logger.logMessage(assistantMessage);
      setMessageState('success');
      setRateLimitStatus(logger.getRateLimitStatus(userId));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to send message';
      setError(errorMessage);
      setMessageState('error');
      
      const errorResponse = createAssistantMessage(
        'I\'m having trouble connecting right now. Let me try to help you troubleshoot:\n\n' +
        '• Is your internet connection stable?\n' +
        '• Would you like to try refreshing the page?\n' +
        '• I can also try to reconnect automatically in a few seconds.'
      );
      setMessages(prev => [...prev, errorResponse]);
      logger.logMessage(errorResponse);
    }
  };

  const getButtonContent = () => {
    switch (messageState) {
      case 'sending':
        return (
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Thinking...</span>
          </div>
        );
      case 'error':
        return 'Retry';
      default:
        return 'Send';
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] bg-gray-900 rounded-lg shadow-xl border border-gray-700">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[80%] rounded-2xl p-4 shadow-sm transition-all duration-300 ${
                message.role === 'user'
                  ? 'bg-emerald-600 text-white'
                  : message.role === 'system'
                  ? 'bg-gray-700 text-gray-200'
                  : 'bg-gray-800 text-gray-200'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
              {isClient && (
                <p className="text-xs mt-2 opacity-70">
                  {formatTime(new Date())}
                </p>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-700 bg-gray-800">
        <div className="flex space-x-4">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (messageState === 'error') {
                setMessageState('idle');
              }
            }}
            placeholder="Ask me anything about aquaponics..."
            className="flex-1 rounded-xl border border-gray-600 px-4 py-3 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-gray-700 text-white transition-all duration-200"
            disabled={messageState === 'sending'}
          />
          <button
            type="submit"
            disabled={!input.trim() || messageState === 'sending'}
            className={`px-6 py-3 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200 ${
              messageState === 'error'
                ? 'bg-red-500 hover:bg-red-600 focus:ring-red-500'
                : 'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {getButtonContent()}
          </button>
        </div>
        {error && (
          <ErrorMessage 
            message={error} 
            onRetry={() => {
              setMessageState('idle');
              setError(null);
              inputRef.current?.focus();
            }} 
          />
        )}
        {rateLimitStatus.remaining < 5 && (
          <div className="mt-4 p-3 bg-yellow-900/50 border border-yellow-700 rounded-xl">
            <p className="text-sm text-yellow-200">
              You have {rateLimitStatus.remaining} messages remaining in this time window
            </p>
          </div>
        )}
      </form>
    </div>
  );
}; 