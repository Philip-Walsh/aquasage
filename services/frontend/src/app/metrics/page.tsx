'use client';

import { useState, useEffect, ChangeEvent } from 'react';

interface MetricData {
  timestamp: string;
  ph: number;
  temperature: number;
  ammonia: number;
  nitrite: number;
  nitrate: number;
}

export default function MetricsPage() {
  const [timeRange, setTimeRange] = useState<string>('24h');
  const [metrics, setMetrics] = useState<MetricData[]>([]);

  // Simulated data - replace with actual API call
  useEffect(() => {
    const generateData = () => {
      const data: MetricData[] = [];
      const now = new Date();
      
      for (let i = 0; i < 24; i++) {
        const time = new Date(now.getTime() - (23 - i) * 3600000);
        data.push({
          timestamp: time.toISOString(),
          ph: 6.8 + Math.random() * 0.4,
          temperature: 24 + Math.random() * 2,
          ammonia: 0.1 + Math.random() * 0.2,
          nitrite: 0.2 + Math.random() * 0.3,
          nitrate: 5 + Math.random() * 10
        });
      }
      
      setMetrics(data);
    };

    generateData();
  }, [timeRange]);

  const getStatusColor = (value: number, type: string): string => {
    switch (type) {
      case 'ph':
        return value >= 6.8 && value <= 7.2 ? 'text-green-500' : 'text-red-500';
      case 'temperature':
        return value >= 20 && value <= 30 ? 'text-green-500' : 'text-red-500';
      case 'ammonia':
        return value <= 0.5 ? 'text-green-500' : 'text-red-500';
      case 'nitrite':
        return value <= 1.0 ? 'text-green-500' : 'text-red-500';
      case 'nitrate':
        return value >= 5 && value <= 50 ? 'text-green-500' : 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  const handleTimeRangeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setTimeRange(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">System Metrics</h1>
          <select
            value={timeRange}
            onChange={handleTimeRangeChange}
            className="block w-48 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Current Values */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <h3 className="text-lg font-medium text-gray-900">Current Values</h3>
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">pH Level</dt>
                  <dd className={`mt-1 text-2xl font-semibold ${getStatusColor(metrics[metrics.length - 1]?.ph || 0, 'ph')}`}>
                    {metrics[metrics.length - 1]?.ph.toFixed(1) || 'N/A'}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Temperature</dt>
                  <dd className={`mt-1 text-2xl font-semibold ${getStatusColor(metrics[metrics.length - 1]?.temperature || 0, 'temperature')}`}>
                    {metrics[metrics.length - 1]?.temperature.toFixed(1) || 'N/A'}°C
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Ammonia</dt>
                  <dd className={`mt-1 text-2xl font-semibold ${getStatusColor(metrics[metrics.length - 1]?.ammonia || 0, 'ammonia')}`}>
                    {metrics[metrics.length - 1]?.ammonia.toFixed(2) || 'N/A'} ppm
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Trends */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <h3 className="text-lg font-medium text-gray-900">Trends</h3>
              <div className="mt-4 space-y-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">pH Trend</dt>
                  <dd className="mt-1">
                    <div className="h-20 bg-gray-50 rounded">
                      {/* Add chart component here */}
                    </div>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Temperature Trend</dt>
                  <dd className="mt-1">
                    <div className="h-20 bg-gray-50 rounded">
                      {/* Add chart component here */}
                    </div>
                  </dd>
                </div>
              </div>
            </div>
          </div>

          {/* Alerts */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <h3 className="text-lg font-medium text-gray-900">System Alerts</h3>
              <div className="mt-4 space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h4 className="text-sm font-medium text-gray-900">Temperature Warning</h4>
                    <p className="mt-1 text-sm text-gray-500">
                      Temperature is approaching upper limit. Consider adjusting cooling system.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h4 className="text-sm font-medium text-gray-900">pH Level Normal</h4>
                    <p className="mt-1 text-sm text-gray-500">
                      Current pH level is within optimal range.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Historical Data Table */}
        <div className="mt-8 bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900">Historical Data</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Time
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      pH
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Temperature
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Ammonia
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nitrite
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nitrate
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {metrics.map((metric: MetricData, index: number) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(metric.timestamp).toLocaleTimeString()}
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm ${getStatusColor(metric.ph, 'ph')}`}>
                        {metric.ph.toFixed(1)}
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm ${getStatusColor(metric.temperature, 'temperature')}`}>
                        {metric.temperature.toFixed(1)}°C
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm ${getStatusColor(metric.ammonia, 'ammonia')}`}>
                        {metric.ammonia.toFixed(2)} ppm
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm ${getStatusColor(metric.nitrite, 'nitrite')}`}>
                        {metric.nitrite.toFixed(2)} ppm
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm ${getStatusColor(metric.nitrate, 'nitrate')}`}>
                        {metric.nitrate.toFixed(1)} ppm
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 