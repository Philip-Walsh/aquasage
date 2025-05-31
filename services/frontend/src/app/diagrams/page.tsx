'use client';

import React from 'react';
import { SystemDiagram } from '@/components/SystemDiagram';

const diagramDescriptions = {
  overview: 'A high-level view of your aquaponics system, showing the relationship between the fish tank and grow bed components.',
  'water-flow': 'Visualizes the water circulation path through your system, from the fish tank to the grow bed and back.',
  'nutrient-cycle': 'Illustrates the symbiotic relationship between fish and plants, showing how nutrients flow through the system.',
  components: 'Details the main components of your system, including the pump, filter, and grow bed, with their specific functions.'
};

export default function DiagramsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">System Diagrams</h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Visualize your aquaponics system components and their relationships. Click on any diagram to analyze it with AI.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">System Overview</h2>
          <p className="text-gray-300 mb-4">{diagramDescriptions.overview}</p>
          <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden">
            <SystemDiagram type="overview" />
          </div>
        </div>
        
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">Water Flow</h2>
          <p className="text-gray-300 mb-4">{diagramDescriptions['water-flow']}</p>
          <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden">
            <SystemDiagram type="water-flow" />
          </div>
        </div>
        
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">Nutrient Cycle</h2>
          <p className="text-gray-300 mb-4">{diagramDescriptions['nutrient-cycle']}</p>
          <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden">
            <SystemDiagram type="nutrient-cycle" />
          </div>
        </div>
        
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">Component Details</h2>
          <p className="text-gray-300 mb-4">{diagramDescriptions.components}</p>
          <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden">
            <SystemDiagram type="components" />
          </div>
        </div>
      </div>
    </div>
  );
} 