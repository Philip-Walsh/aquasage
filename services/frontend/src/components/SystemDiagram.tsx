'use client';

import React from 'react';
import { useAI } from '@/contexts/AIContext';

interface SystemDiagramProps {
  type: 'overview' | 'water-flow' | 'nutrient-cycle' | 'components';
}

const diagramSVGs: Record<string, JSX.Element> = {
  overview: (
    <svg viewBox="0 0 200 100" width="100%" height="100%">
      <rect x="10" y="30" width="60" height="40" fill="#059669" rx="8" />
      <rect x="130" y="30" width="60" height="40" fill="#2563eb" rx="8" />
      <text x="40" y="55" fill="#fff" fontSize="14" textAnchor="middle">Fish Tank</text>
      <text x="160" y="55" fill="#fff" fontSize="14" textAnchor="middle">Grow Bed</text>
      <line x1="70" y1="50" x2="130" y2="50" stroke="#d97706" strokeWidth="4" markerEnd="url(#arrow)" />
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#d97706" />
        </marker>
      </defs>
    </svg>
  ),
  'water-flow': (
    <svg viewBox="0 0 200 100" width="100%" height="100%">
      <rect x="30" y="40" width="40" height="20" fill="#2563eb" rx="6" />
      <rect x="130" y="40" width="40" height="20" fill="#059669" rx="6" />
      <text x="50" y="55" fill="#fff" fontSize="12" textAnchor="middle">Water In</text>
      <text x="150" y="55" fill="#fff" fontSize="12" textAnchor="middle">Water Out</text>
      <path d="M70,50 Q100,10 130,50" stroke="#3b82f6" strokeWidth="4" fill="none" markerEnd="url(#arrow)" />
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#3b82f6" />
        </marker>
      </defs>
    </svg>
  ),
  'nutrient-cycle': (
    <svg viewBox="0 0 200 100" width="100%" height="100%">
      <circle cx="60" cy="50" r="25" fill="#d97706" />
      <circle cx="140" cy="50" r="25" fill="#059669" />
      <text x="60" y="55" fill="#fff" fontSize="12" textAnchor="middle">Fish</text>
      <text x="140" y="55" fill="#fff" fontSize="12" textAnchor="middle">Plants</text>
      <path d="M85,50 Q100,20 115,50" stroke="#84cc16" strokeWidth="4" fill="none" markerEnd="url(#arrow)" />
      <path d="M115,50 Q100,80 85,50" stroke="#d97706" strokeWidth="4" fill="none" markerEnd="url(#arrow2)" />
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#84cc16" />
        </marker>
        <marker id="arrow2" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#d97706" />
        </marker>
      </defs>
    </svg>
  ),
  components: (
    <svg viewBox="0 0 200 100" width="100%" height="100%">
      <rect x="20" y="30" width="40" height="40" fill="#dc2626" rx="8" />
      <rect x="80" y="30" width="40" height="40" fill="#2563eb" rx="8" />
      <rect x="140" y="30" width="40" height="40" fill="#059669" rx="8" />
      <text x="40" y="55" fill="#fff" fontSize="12" textAnchor="middle">Pump</text>
      <text x="100" y="55" fill="#fff" fontSize="12" textAnchor="middle">Filter</text>
      <text x="160" y="55" fill="#fff" fontSize="12" textAnchor="middle">Bed</text>
    </svg>
  ),
};

export const SystemDiagram: React.FC<SystemDiagramProps> = ({ type }) => {
  const { setContext } = useAI();

  const handleClick = () => {
    setContext({
      type: 'diagram',
      data: {
        diagramType: type,
        description: getDiagramDescription(type)
      }
    });
  };

  const getDiagramDescription = (diagramType: string): string => {
    switch (diagramType) {
      case 'overview':
        return 'System overview showing the relationship between fish tank and grow bed';
      case 'water-flow':
        return 'Water flow diagram showing the circulation between components';
      case 'nutrient-cycle':
        return 'Nutrient cycle diagram showing the symbiotic relationship between fish and plants';
      case 'components':
        return 'Component diagram showing the main system parts: pump, filter, and grow bed';
      default:
        return 'System diagram';
    }
  };

  return (
    <div 
      className="w-full h-48 flex items-center justify-center bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-700 transition-colors border border-gray-700"
      onClick={handleClick}
    >
      {diagramSVGs[type] || <span className="text-gray-400">No diagram available</span>}
    </div>
  );
}; 