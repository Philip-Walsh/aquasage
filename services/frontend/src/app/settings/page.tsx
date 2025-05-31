'use client';

import React, { useState } from 'react';
import { LocationData } from '@/lib/mcp';
import { LocationSettings } from '@/components/LocationSettings';

export default function SettingsPage() {
  const [showLocationSettings, setShowLocationSettings] = useState(false);
  const [location, setLocation] = useState<LocationData | null>(null);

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Settings</h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Configure your preferences and system settings.
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">Location Settings</h2>
          {location ? (
            <div className="space-y-4">
              <div className="bg-gray-900 rounded-md p-4">
                <h3 className="text-lg font-medium text-white mb-2">Current Location</h3>
                <p className="text-gray-300">{location.city}, {location.state}</p>
                <p className="text-gray-300">{location.country}</p>
              </div>
              <button
                onClick={() => setShowLocationSettings(true)}
                className="w-full px-4 py-2 border border-gray-700 rounded-md text-gray-300 hover:bg-gray-700 transition-colors"
              >
                Change Location
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowLocationSettings(true)}
              className="w-full px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
            >
              Set Location
            </button>
          )}
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">System Preferences</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Units
              </label>
              <select
                className="w-full bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                defaultValue="metric"
              >
                <option value="metric">Metric (Celsius, mm)</option>
                <option value="imperial">Imperial (Fahrenheit, inches)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {showLocationSettings && (
        <LocationSettings
          onLocationSet={handleLocationSet}
          onCancel={() => setShowLocationSettings(false)}
          initialLocation={location || undefined}
        />
      )}
    </div>
  );
} 