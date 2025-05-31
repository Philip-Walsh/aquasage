import React from 'react';
import { SystemDiagram } from '@/components/SystemDiagram';

export default function DiagramsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">System Diagrams</h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Visualize your aquaponics system components and their relationships.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">System Overview</h2>
          <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden">
            <SystemDiagram type="overview" />
          </div>
        </div>
        
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">Water Flow</h2>
          <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden">
            <SystemDiagram type="water-flow" />
          </div>
        </div>
        
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">Nutrient Cycle</h2>
          <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden">
            <SystemDiagram type="nutrient-cycle" />
          </div>
        </div>
        
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">Component Details</h2>
          <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden">
            <SystemDiagram type="components" />
          </div>
        </div>
      </div>
    </div>
  );
} 