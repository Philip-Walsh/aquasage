'use client';

import React, { useState } from 'react';
import { LocationData } from '@/lib/mcp';
import { SunGraph } from './SunGraph';

export const LocationSettings: React.FC = () => {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLocationSet = async (locationData: LocationData) => {
    try {
      setLoading(true);
      setError(null);
      // TODO: Save location to backend
      setLocation(locationData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save location');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setLocation(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      {!location ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              City
            </label>
            <input
              type="text"
              className="w-full bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Enter your city"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              State/Province
            </label>
            <input
              type="text"
              className="w-full bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Enter your state or province"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Country
            </label>
            <input
              type="text"
              className="w-full bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Enter your country"
            />
          </div>

          <div className="flex justify-end space-x-4">
            <button
              onClick={handleCancel}
              className="px-4 py-2 border border-gray-700 rounded-md text-gray-300 hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => handleLocationSet({
                latitude: 0,
                longitude: 0,
                city: 'Test City',
                state: 'Test State',
                country: 'Test Country',
                timezone: 'UTC'
              })}
              disabled={loading}
              className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Location'}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-gray-900 rounded-md p-4">
            <h3 className="text-lg font-medium text-white mb-2">Current Location</h3>
            <p className="text-gray-300">{location.city}, {location.state}</p>
            <p className="text-gray-300">{location.country}</p>
          </div>

          <button
            onClick={handleCancel}
            className="w-full px-4 py-2 border border-gray-700 rounded-md text-gray-300 hover:bg-gray-700 transition-colors"
          >
            Change Location
          </button>
        </div>
      )}

      {error && (
        <div className="bg-red-900/50 border border-red-700 rounded-md p-4 text-red-300">
          {error}
        </div>
      )}
    </div>
  );
}; 