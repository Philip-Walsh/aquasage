'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { useChat } from '@/hooks/useChat';

interface AIContextType {
  isOpen: boolean;
  toggleAI: () => void;
  currentContext: {
    type: 'diagram' | 'code' | 'general';
    data: any;
  } | null;
  setContext: (context: { type: 'diagram' | 'code' | 'general'; data: any }) => void;
  clearContext: () => void;
  sendMessage: (message: string) => Promise<void>;
  messages: Array<{ role: string; content: string }>;
  isLoading: boolean;
}

const AIContext = createContext<AIContextType | undefined>(undefined);

export function AIProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentContext, setCurrentContext] = useState<{
    type: 'diagram' | 'code' | 'general';
    data: any;
  } | null>(null);

  const { messages, sendMessage, isLoading } = useChat();

  const toggleAI = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const setContext = useCallback((context: { type: 'diagram' | 'code' | 'general'; data: any }) => {
    setCurrentContext(context);
    setIsOpen(true);
  }, []);

  const clearContext = useCallback(() => {
    setCurrentContext(null);
  }, []);

  const handleSendMessage = useCallback(async (message: string) => {
    const contextMessage = currentContext 
      ? `Context: ${currentContext.type}\nData: ${JSON.stringify(currentContext.data)}\n\nUser message: ${message}`
      : message;
    
    await sendMessage(contextMessage);
  }, [currentContext, sendMessage]);

  return (
    <AIContext.Provider
      value={{
        isOpen,
        toggleAI,
        currentContext,
        setContext,
        clearContext,
        sendMessage: handleSendMessage,
        messages,
        isLoading
      }}
    >
      {children}
    </AIContext.Provider>
  );
}

export function useAI() {
  const context = useContext(AIContext);
  if (context === undefined) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
} 