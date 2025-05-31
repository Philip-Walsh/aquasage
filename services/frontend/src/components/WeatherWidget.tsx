'use client';

import React, { useEffect, useState } from 'react';
import { WeatherData, getWeatherData } from '@/lib/weather';
import { LocationData } from '@/lib/mcp';

interface WeatherWidgetProps {
  location: LocationData;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ location }) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getWeatherData(location);
        setWeather(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [location]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32">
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

  if (!weather) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow p-4">
      {/* Current Weather */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold">Current Weather</h3>
          <p className="text-3xl font-bold">{weather.temperature}°C</p>
          <p className="text-gray-500">{weather.description}</p>
        </div>
        <img
          src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
          alt={weather.description}
          className="w-16 h-16"
        />
      </div>

      {/* Weather Details */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-500">Feels Like</p>
          <p className="font-medium">{weather.feelsLike}°C</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Humidity</p>
          <p className="font-medium">{weather.humidity}%</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Wind Speed</p>
          <p className="font-medium">{weather.windSpeed} km/h</p>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div>
        <h4 className="text-sm font-medium mb-2">5-Day Forecast</h4>
        <div className="grid grid-cols-5 gap-2">
          {weather.forecast.map((day) => (
            <div key={day.date} className="text-center">
              <p className="text-xs text-gray-500">
                {new Date(day.date).toLocaleDateString(undefined, { weekday: 'short' })}
              </p>
              <img
                src={`https://openweathermap.org/img/wn/${day.icon}.png`}
                alt={day.description}
                className="w-8 h-8 mx-auto"
              />
              <p className="text-sm font-medium">{day.temperature}°C</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}; 