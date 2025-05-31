'use client';

import React from 'react';
import Link from 'next/link';

const topics = [
  {
    title: 'Getting Started',
    description: 'Learn the basics of aquaponics and how to set up your first system.',
    icon: '🌱',
    href: '/learn/getting-started',
  },
  {
    title: 'System Design',
    description: 'Understand different system designs and choose the right one for your needs.',
    icon: '🏗️',
    href: '/learn/system-design',
  },
  {
    title: 'Fish Care',
    description: 'Learn about fish species, water quality, and proper fish care in aquaponics.',
    icon: '🐟',
    href: '/learn/fish-care',
  },
  {
    title: 'Plant Care',
    description: 'Discover which plants thrive in aquaponics and how to care for them.',
    icon: '🌿',
    href: '/learn/plant-care',
  },
  {
    title: 'Water Quality',
    description: 'Master water quality management for optimal system performance.',
    icon: '💧',
    href: '/learn/water-quality',
  },
  {
    title: 'Troubleshooting',
    description: 'Learn how to identify and solve common aquaponics problems.',
    icon: '🔧',
    href: '/learn/troubleshooting',
  },
];

export default function LearnPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Learn Aquaponics</h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Comprehensive guides and resources to help you master aquaponics, from beginner basics to advanced techniques.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {topics.map((topic) => (
          <Link
            key={topic.title}
            href={topic.href}
            className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6 hover:bg-gray-700/50 transition-colors duration-200"
          >
            <div className="text-4xl mb-4">{topic.icon}</div>
            <h2 className="text-2xl font-semibold text-white mb-2">{topic.title}</h2>
            <p className="text-gray-300">{topic.description}</p>
          </Link>
        ))}
      </div>

      <div className="mt-12 bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-white mb-4">Need Help?</h2>
        <p className="text-gray-300 mb-6">
          Our AI assistant is here to help you with any questions about aquaponics.
          Get instant answers and personalized advice for your system.
        </p>
        <Link
          href="/chat"
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 transition-colors duration-200"
        >
          Chat with AI Assistant
        </Link>
      </div>
    </div>
  );
} 