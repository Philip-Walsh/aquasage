import React from 'react';

interface SystemDiagramProps {
  type: 'overview' | 'water-flow' | 'nutrient-cycle' | 'components';
}

const diagramSVGs: Record<string, JSX.Element> = {
  overview: (
    <svg viewBox="0 0 200 100" width="100%" height="100%">
      <rect x="10" y="30" width="60" height="40" fill="#34d399" rx="8" />
      <rect x="130" y="30" width="60" height="40" fill="#60a5fa" rx="8" />
      <text x="40" y="55" fill="#fff" fontSize="14" textAnchor="middle">Fish Tank</text>
      <text x="160" y="55" fill="#fff" fontSize="14" textAnchor="middle">Grow Bed</text>
      <line x1="70" y1="50" x2="130" y2="50" stroke="#fbbf24" strokeWidth="4" markerEnd="url(#arrow)" />
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#fbbf24" />
        </marker>
      </defs>
    </svg>
  ),
  'water-flow': (
    <svg viewBox="0 0 200 100" width="100%" height="100%">
      <rect x="30" y="40" width="40" height="20" fill="#60a5fa" rx="6" />
      <rect x="130" y="40" width="40" height="20" fill="#34d399" rx="6" />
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
      <circle cx="60" cy="50" r="25" fill="#fbbf24" />
      <circle cx="140" cy="50" r="25" fill="#34d399" />
      <text x="60" y="55" fill="#fff" fontSize="12" textAnchor="middle">Fish</text>
      <text x="140" y="55" fill="#fff" fontSize="12" textAnchor="middle">Plants</text>
      <path d="M85,50 Q100,20 115,50" stroke="#a3e635" strokeWidth="4" fill="none" markerEnd="url(#arrow)" />
      <path d="M115,50 Q100,80 85,50" stroke="#fbbf24" strokeWidth="4" fill="none" markerEnd="url(#arrow2)" />
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#a3e635" />
        </marker>
        <marker id="arrow2" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#fbbf24" />
        </marker>
      </defs>
    </svg>
  ),
  components: (
    <svg viewBox="0 0 200 100" width="100%" height="100%">
      <rect x="20" y="30" width="40" height="40" fill="#f87171" rx="8" />
      <rect x="80" y="30" width="40" height="40" fill="#60a5fa" rx="8" />
      <rect x="140" y="30" width="40" height="40" fill="#34d399" rx="8" />
      <text x="40" y="55" fill="#fff" fontSize="12" textAnchor="middle">Pump</text>
      <text x="100" y="55" fill="#fff" fontSize="12" textAnchor="middle">Filter</text>
      <text x="160" y="55" fill="#fff" fontSize="12" textAnchor="middle">Bed</text>
    </svg>
  ),
};

export const SystemDiagram: React.FC<SystemDiagramProps> = ({ type }) => {
  return (
    <div className="w-full h-48 flex items-center justify-center bg-gray-900 rounded-lg">
      {diagramSVGs[type] || <span className="text-gray-400">No diagram available</span>}
    </div>
  );
}; 