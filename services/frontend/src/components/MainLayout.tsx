'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LocationData } from '@/lib/mcp';
import { LocationSettings } from './LocationSettings';
import { WeatherWidget } from './WeatherWidget';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const [showLocationSettings, setShowLocationSettings] = useState(false);
  const [location, setLocation] = useState<LocationData | null>(null);

  const navItems = [
    { href: '/', label: 'Dashboard', icon: '📊' },
    { href: '/tools', label: 'Tools', icon: '🛠️' },
    { href: '/learn', label: 'Learn', icon: '📚' },
    { href: '/chat', label: 'AI Chat', icon: '🤖' },
  ];

  const handleLocationSet = (newLocation: LocationData) => {
    setLocation(newLocation);
    setShowLocationSettings(false);
    localStorage.setItem('userLocation', JSON.stringify(newLocation));
  };

  // Load saved location on mount
  React.useEffect(() => {
    const savedLocation = localStorage.getItem('userLocation');
    if (savedLocation) {
      setLocation(JSON.parse(savedLocation));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navigation */}
      <nav className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-2xl">🌱</span>
                <span className="ml-2 text-xl font-bold text-emerald-500">AquaSage</span>
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                      pathname === item.href
                        ? 'border-emerald-500 text-white'
                        : 'border-transparent text-gray-300 hover:border-gray-600 hover:text-white'
                    }`}
                  >
                    <span className="mr-2">{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowLocationSettings(true)}
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 focus:ring-offset-gray-900"
              >
                <span className="mr-2">📍</span>
                {location ? `${location.city}, ${location.state}` : 'Set Location'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {location && <WeatherWidget location={location} />}
            </div>
            {/* Main Content */}
            <div className="lg:col-span-3">
              {children}
            </div>
          </div>
        </div>
      </main>

      {/* Location Settings Modal */}
      {showLocationSettings && (
        <LocationSettings
          onLocationSet={handleLocationSet}
          onCancel={() => setShowLocationSettings(false)}
          initialLocation={location || undefined}
        />
      )}
    </div>
  );
}; 