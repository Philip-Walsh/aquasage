'use client';

import React from 'react';
import Link from 'next/link';

const features = [
  {
    title: 'Smart Monitoring',
    description: 'Real-time monitoring of water quality, temperature, and system health.',
    icon: '📊',
  },
  {
    title: 'AI Assistant',
    description: 'Get instant answers to your aquaponics questions and expert advice.',
    icon: '🤖',
  },
  {
    title: 'System Diagrams',
    description: 'Visualize your system components and their relationships.',
    icon: '📐',
  },
  {
    title: 'Learning Center',
    description: 'Comprehensive guides and resources to master aquaponics.',
    icon: '📚',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="absolute inset-0 bg-[url('/images/aquaponics-bg.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-6">
              AI Aquaponics Assistant
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Smart monitoring and management for your aquaponics system. Get real-time insights,
              expert advice, and comprehensive system control.
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                href="/chat"
                className="px-8 py-3 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
              >
                Start Chat
              </Link>
              <Link
                href="/diagrams"
                className="px-8 py-3 border border-gray-700 text-white rounded-md hover:bg-gray-700 transition-colors"
              >
                View System
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-900 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Key Features</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Everything you need to manage and optimize your aquaponics system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Links Section */}
      <div className="bg-gray-800 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Quick Links</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Access the most important features and resources.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link
              href="/chat"
              className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6 hover:bg-gray-700/50 transition-colors"
            >
              <h3 className="text-xl font-semibold text-white mb-2">Chat Assistant</h3>
              <p className="text-gray-300">Get instant answers and expert advice</p>
            </Link>

            <Link
              href="/diagrams"
              className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6 hover:bg-gray-700/50 transition-colors"
            >
              <h3 className="text-xl font-semibold text-white mb-2">System Diagrams</h3>
              <p className="text-gray-300">Visualize your system components</p>
            </Link>

            <Link
              href="/learn"
              className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6 hover:bg-gray-700/50 transition-colors"
            >
              <h3 className="text-xl font-semibold text-white mb-2">Learning Center</h3>
              <p className="text-gray-300">Master aquaponics with our guides</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
} 