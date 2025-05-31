'use client';

import React, { useEffect, useState } from 'react';
import { SunGraphData, getSunGraphData } from '@/lib/sun';
import { LocationData } from '@/lib/mcp';

interface SunGraphProps {
  location: LocationData;
  onDataUpdate?: (data: SunGraphData) => void;
}

export const SunGraph: React.FC<SunGraphProps> = ({ location, onDataUpdate }) => {
  const [data, setData] = useState<SunGraphData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const sunData = await getSunGraphData(location);
        setData(sunData);
        onDataUpdate?.(sunData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch sun data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [location, onDataUpdate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 p-4 rounded-lg">
        Error: {error}
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Daily Sun Path */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">Daily Sun Path</h3>
        <div className="h-48 relative">
          {data.hourly.map((hour, index) => (
            <div
              key={hour.time}
              className="absolute bottom-0 w-8 h-8 flex items-center justify-center"
              style={{
                left: `${(index / 23) * 100}%`,
                bottom: `${(hour.elevation / 90) * 100}%`,
                transform: 'translate(-50%, 50%)',
                opacity: hour.intensity
              }}
            >
              <div className="w-2 h-2 bg-yellow-500 rounded-full" />
            </div>
          ))}
          {/* Horizon line */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-300" />
        </div>
        <div className="flex justify-between text-sm text-gray-500 mt-2">
          <span>Sunrise: {new Date(data.daily[0].sunrise).toLocaleTimeString()}</span>
          <span>Sunset: {new Date(data.daily[0].sunset).toLocaleTimeString()}</span>
        </div>
      </div>

      {/* Weekly Overview */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">Weekly Overview</h3>
        <div className="grid grid-cols-7 gap-2">
          {data.daily.map((day) => (
            <div key={day.date} className="text-center">
              <div className="text-sm font-medium">
                {new Date(day.date).toLocaleDateString(undefined, { weekday: 'short' })}
              </div>
              <div className="text-xs text-gray-500">
                {Math.round(day.dayLength)}h
              </div>
              <div className="h-24 relative mt-2">
                <div
                  className="absolute bottom-0 left-1/2 w-1 bg-yellow-500"
                  style={{
                    height: `${(day.dayLength / 24) * 100}%`,
                    transform: 'translateX(-50%)'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Current Sun Position */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">Current Sun Position</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-gray-500">Elevation</div>
            <div className="text-xl font-medium">
              {Math.round(data.hourly[new Date().getHours()].elevation)}°
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Azimuth</div>
            <div className="text-xl font-medium">
              {Math.round(data.hourly[new Date().getHours()].azimuth)}°
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 