'use client';

import { useState, ChangeEvent } from 'react';

interface SystemResults {
  fishCount: number;
  plantCount: number;
  pumpSize: number;
  mediaVolume: number;
}

export default function CalculatorPage() {
  const [systemType, setSystemType] = useState<string>('media-bed');
  const [tankVolume, setTankVolume] = useState<string>('');
  const [growBedArea, setGrowBedArea] = useState<string>('');
  const [fishType, setFishType] = useState<string>('tilapia');

  const calculateSystem = (): SystemResults => {
    // Convert inputs to numbers
    const volume = parseFloat(tankVolume);
    const area = parseFloat(growBedArea);

    if (isNaN(volume) || isNaN(area)) {
      return {
        fishCount: 0,
        plantCount: 0,
        pumpSize: 0,
        mediaVolume: 0
      };
    }

    // Basic calculations (these are simplified examples)
    const fishCount = Math.floor(volume * 0.1); // 0.1 fish per liter
    const plantCount = Math.floor(area * 4); // 4 plants per square meter
    const pumpSize = Math.ceil(volume * 0.5); // 0.5 LPH per liter
    const mediaVolume = area * 0.3; // 0.3 cubic meters per square meter

    return {
      fishCount,
      plantCount,
      pumpSize,
      mediaVolume
    };
  };

  const results = calculateSystem();

  const handleSystemTypeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setSystemType(e.target.value);
  };

  const handleTankVolumeChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTankVolume(e.target.value);
  };

  const handleGrowBedAreaChange = (e: ChangeEvent<HTMLInputElement>) => {
    setGrowBedArea(e.target.value);
  };

  const handleFishTypeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setFishType(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">System Calculator</h1>
          <p className="mt-4 text-lg text-gray-600">
            Plan your aquaponics system with our interactive calculator
          </p>
        </div>

        <div className="mt-8 bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="p-6">
            <div className="space-y-6">
              {/* System Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700">System Type</label>
                <select
                  value={systemType}
                  onChange={handleSystemTypeChange}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                >
                  <option value="media-bed">Media Bed</option>
                  <option value="nft">NFT (Nutrient Film Technique)</option>
                  <option value="dwc">DWC (Deep Water Culture)</option>
                </select>
              </div>

              {/* Fish Tank Volume */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Fish Tank Volume (liters)
                </label>
                <input
                  type="number"
                  value={tankVolume}
                  onChange={handleTankVolumeChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                  placeholder="Enter tank volume"
                />
              </div>

              {/* Grow Bed Area */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Grow Bed Area (square meters)
                </label>
                <input
                  type="number"
                  value={growBedArea}
                  onChange={handleGrowBedAreaChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                  placeholder="Enter grow bed area"
                />
              </div>

              {/* Fish Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Fish Type</label>
                <select
                  value={fishType}
                  onChange={handleFishTypeChange}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                >
                  <option value="tilapia">Tilapia</option>
                  <option value="trout">Trout</option>
                  <option value="catfish">Catfish</option>
                  <option value="koi">Koi</option>
                </select>
              </div>
            </div>

            {/* Results */}
            <div className="mt-8 border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900">System Requirements</h3>
              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="bg-gray-50 px-4 py-5 rounded-lg">
                  <dt className="text-sm font-medium text-gray-500">Fish Capacity</dt>
                  <dd className="mt-1 text-2xl font-semibold text-gray-900">{results.fishCount} fish</dd>
                </div>
                <div className="bg-gray-50 px-4 py-5 rounded-lg">
                  <dt className="text-sm font-medium text-gray-500">Plant Capacity</dt>
                  <dd className="mt-1 text-2xl font-semibold text-gray-900">{results.plantCount} plants</dd>
                </div>
                <div className="bg-gray-50 px-4 py-5 rounded-lg">
                  <dt className="text-sm font-medium text-gray-500">Pump Size</dt>
                  <dd className="mt-1 text-2xl font-semibold text-gray-900">{results.pumpSize} LPH</dd>
                </div>
                <div className="bg-gray-50 px-4 py-5 rounded-lg">
                  <dt className="text-sm font-medium text-gray-500">Media Volume</dt>
                  <dd className="mt-1 text-2xl font-semibold text-gray-900">{results.mediaVolume.toFixed(1)} m³</dd>
                </div>
              </dl>
            </div>

            {/* Recommendations */}
            <div className="mt-8 border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900">Recommendations</h3>
              <ul className="mt-4 space-y-4">
                <li className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="ml-3 text-sm text-gray-700">
                    Maintain water temperature between 20-30°C for optimal fish growth
                  </p>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="ml-3 text-sm text-gray-700">
                    Keep pH levels between 6.8 and 7.2 for best results
                  </p>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="ml-3 text-sm text-gray-700">
                    Feed fish 2-3 times daily with appropriate feed for your fish type
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 