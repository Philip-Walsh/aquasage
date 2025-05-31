'use client';

import React from 'react';
import { ChatInterface } from '@/components/ChatInterface';

export default function ChatPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">AI Aquaponics Assistant</h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Get instant answers to your aquaponics questions, system diagnostics, and expert advice.
        </p>
      </div>
      
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6">
        <ChatInterface />
      </div>
    </div>
  );
} 