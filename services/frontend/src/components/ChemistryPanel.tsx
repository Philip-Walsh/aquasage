import React from 'react';

export interface ChemistryData {
  pH: number;
  ammonia: number;
  nitrite: number;
  nitrate: number;
  dissolvedOxygen: number;
  temperature: number;
  ec: number;
  phosphate: number;
  gh: number;
  kh: number;
}

const ranges = {
  pH: { min: 6, max: 8, optimal: [6.8, 7.2] as [number, number] },
  ammonia: { min: 0, max: 2, optimal: [0, 0.25] as [number, number] },
  nitrite: { min: 0, max: 2, optimal: [0, 0.5] as [number, number] },
  nitrate: { min: 0, max: 200, optimal: [0, 100] as [number, number] },
  dissolvedOxygen: { min: 0, max: 12, optimal: [5, 8] as [number, number] },
  temperature: { min: 10, max: 35, optimal: [18, 28] as [number, number] },
  ec: { min: 0, max: 3000, optimal: [500, 2000] as [number, number] },
  phosphate: { min: 0, max: 10, optimal: [0.5, 2] as [number, number] },
  gh: { min: 0, max: 20, optimal: [4, 8] as [number, number] },
  kh: { min: 0, max: 20, optimal: [4, 8] as [number, number] },
};

function getBarColor(value: number, optimal: [number, number]) {
  if (value < optimal[0] || value > optimal[1]) return 'bg-red-500';
  if (value === optimal[0] || value === optimal[1]) return 'bg-yellow-400';
  return 'bg-emerald-500';
}

function ChemistryBar({ label, value, min, max, optimal, unit }: {
  label: string;
  value: number;
  min: number;
  max: number;
  optimal: [number, number];
  unit: string;
}) {
  const percent = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  const color = getBarColor(value, optimal);
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="font-medium text-white">{label}</span>
        <span className="text-sm text-gray-300">{value} {unit}</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-4">
        <div
          className={`h-4 rounded-full transition-all duration-300 ${color}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-gray-400 mt-1">
        <span>Min: {min}</span>
        <span>Optimal: {optimal[0]}–{optimal[1]}</span>
        <span>Max: {max}</span>
      </div>
    </div>
  );
}

export const ChemistryPanel: React.FC<{ data: ChemistryData }> = ({ data }) => (
  <div className="bg-gray-900 rounded-xl p-6 shadow-lg w-full max-w-2xl mx-auto">
    <h2 className="text-2xl font-bold text-white mb-6">Water Chemistry</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <ChemistryBar label="pH" value={data.pH} min={ranges.pH.min} max={ranges.pH.max} optimal={ranges.pH.optimal} unit="" />
      <ChemistryBar label="Ammonia" value={data.ammonia} min={ranges.ammonia.min} max={ranges.ammonia.max} optimal={ranges.ammonia.optimal} unit="ppm" />
      <ChemistryBar label="Nitrite" value={data.nitrite} min={ranges.nitrite.min} max={ranges.nitrite.max} optimal={ranges.nitrite.optimal} unit="ppm" />
      <ChemistryBar label="Nitrate" value={data.nitrate} min={ranges.nitrate.min} max={ranges.nitrate.max} optimal={ranges.nitrate.optimal} unit="ppm" />
      <ChemistryBar label="Dissolved O₂" value={data.dissolvedOxygen} min={ranges.dissolvedOxygen.min} max={ranges.dissolvedOxygen.max} optimal={ranges.dissolvedOxygen.optimal} unit="mg/L" />
      <ChemistryBar label="Temperature" value={data.temperature} min={ranges.temperature.min} max={ranges.temperature.max} optimal={ranges.temperature.optimal} unit="°C" />
      <ChemistryBar label="EC" value={data.ec} min={ranges.ec.min} max={ranges.ec.max} optimal={ranges.ec.optimal} unit="μS/cm" />
      <ChemistryBar label="Phosphate" value={data.phosphate} min={ranges.phosphate.min} max={ranges.phosphate.max} optimal={ranges.phosphate.optimal} unit="ppm" />
      <ChemistryBar label="GH" value={data.gh} min={ranges.gh.min} max={ranges.gh.max} optimal={ranges.gh.optimal} unit="°dH" />
      <ChemistryBar label="KH" value={data.kh} min={ranges.kh.min} max={ranges.kh.max} optimal={ranges.kh.optimal} unit="°dH" />
    </div>
  </div>
); 