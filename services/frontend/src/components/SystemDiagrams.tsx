import React, { useState } from 'react';

interface DiagramItem {
  label: string;
  y: number;
  description?: string;
}

const SystemDiagrams: React.FC = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const inputs: DiagramItem[] = [
    { label: 'Water', y: 60, description: 'Fresh water supply and filtration systems' },
    { label: 'Seeds', y: 100, description: 'Plant seeds and seedlings for cultivation' },
    { label: 'Electricity', y: 140, description: 'Power for pumps, lights, and climate control' },
    { label: 'Fish Stock', y: 180, description: 'Fish for the aquaponics system' },
    { label: 'Labor', y: 220, description: 'Human resources for system maintenance' },
  ];

  const outputs: DiagramItem[] = [
    { label: 'Crops', y: 100, description: 'Fresh produce and herbs' },
    { label: 'Fish', y: 140, description: 'Harvested fish for sale' },
    { label: 'Data', y: 180, description: 'System metrics and analytics' },
    { label: 'Waste', y: 220, description: 'Compost and byproducts' },
  ];

  const revenueStreams: DiagramItem[] = [
    { label: 'Produce Sales', y: 100, description: 'Direct sales of fresh produce' },
    { label: 'Fish Sales', y: 150, description: 'Sales of harvested fish' },
    { label: 'Compost Tea', y: 200, description: 'Organic fertilizer products' },
    { label: 'SaaS Platform', y: 250, description: 'Software and monitoring services' },
    { label: 'Training & Tours', y: 300, description: 'Educational programs and facility tours' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-blue-400">
          Ponics Farm: System and Business Plan Diagrams
        </h1>

        {/* Diagram 1: Inputs and Outputs */}
        <section className="mb-12 transform hover:scale-[1.02] transition-transform duration-300">
          <h2 className="text-2xl font-semibold mb-6 text-emerald-400">Inputs & Outputs</h2>
          <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 shadow-xl">
            <svg width="100%" height="400" viewBox="0 0 800 400" className="w-full">
              <defs>
                <marker
                  id="arrow"
                  markerWidth="10"
                  markerHeight="10"
                  refX="6"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L0,6 L9,3 z" fill="#fbbf24" />
                </marker>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* Farm System Box */}
              <rect
                x="350"
                y="150"
                width="100"
                height="100"
                className="fill-emerald-400/80 stroke-emerald-300 stroke-2 transition-all duration-300 hover:fill-emerald-400"
                filter="url(#glow)"
              />
              <text x="360" y="180" className="text-sm fill-white font-medium">
                Farm System
              </text>

              {/* Inputs */}
              {inputs.map((input) => (
                <React.Fragment key={input.label}>
                  <g
                    onMouseEnter={() => setHoveredItem(input.label)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className="cursor-pointer"
                  >
                    <text
                      x="50"
                      y={input.y}
                      className={`text-sm fill-white transition-all duration-300 ${
                        hoveredItem === input.label ? 'fill-amber-400' : ''
                      }`}
                    >
                      {input.label}
                    </text>
                    <line
                      x1="80"
                      y1={input.y}
                      x2="350"
                      y2="160"
                      className={`stroke-amber-400 stroke-2 transition-all duration-300 ${
                        hoveredItem === input.label ? 'stroke-amber-300 stroke-[3]' : ''
                      }`}
                      markerEnd="url(#arrow)"
                    />
                  </g>
                </React.Fragment>
              ))}

              {/* Outputs */}
              {outputs.map((output) => (
                <React.Fragment key={output.label}>
                  <g
                    onMouseEnter={() => setHoveredItem(output.label)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className="cursor-pointer"
                  >
                    <text
                      x="600"
                      y={output.y}
                      className={`text-sm fill-white transition-all duration-300 ${
                        hoveredItem === output.label ? 'fill-amber-400' : ''
                      }`}
                    >
                      {output.label}
                    </text>
                    <line
                      x1="450"
                      y1="180"
                      x2="600"
                      y2={output.y}
                      className={`stroke-amber-400 stroke-2 transition-all duration-300 ${
                        hoveredItem === output.label ? 'stroke-amber-300 stroke-[3]' : ''
                      }`}
                      markerEnd="url(#arrow)"
                    />
                  </g>
                </React.Fragment>
              ))}
            </svg>
          </div>
        </section>

        {/* Diagram 2: Revenue Streams */}
        <section className="transform hover:scale-[1.02] transition-transform duration-300">
          <h2 className="text-2xl font-semibold mb-6 text-emerald-400">Revenue Streams</h2>
          <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 shadow-xl">
            <svg width="100%" height="400" viewBox="0 0 800 400" className="w-full">
              {/* Business Core Box */}
              <rect
                x="350"
                y="180"
                width="100"
                height="100"
                className="fill-emerald-400/80 stroke-emerald-300 stroke-2 transition-all duration-300 hover:fill-emerald-400"
                filter="url(#glow)"
              />
              <text x="360" y="210" className="text-sm fill-white font-medium">
                Business Core
              </text>

              {/* Revenue Streams */}
              {revenueStreams.map((stream) => (
                <React.Fragment key={stream.label}>
                  <g
                    onMouseEnter={() => setHoveredItem(stream.label)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className="cursor-pointer"
                  >
                    <text
                      x="100"
                      y={stream.y}
                      className={`text-sm fill-white transition-all duration-300 ${
                        hoveredItem === stream.label ? 'fill-amber-400' : ''
                      }`}
                    >
                      {stream.label}
                    </text>
                    <line
                      x1="400"
                      y1={stream.y - 20}
                      x2="130"
                      y2={stream.y}
                      className={`stroke-amber-400 stroke-2 transition-all duration-300 ${
                        hoveredItem === stream.label ? 'stroke-amber-300 stroke-[3]' : ''
                      }`}
                      markerEnd="url(#arrow)"
                    />
                  </g>
                </React.Fragment>
              ))}

              {/* Licensing */}
              <g
                onMouseEnter={() => setHoveredItem('Licensing')}
                onMouseLeave={() => setHoveredItem(null)}
                className="cursor-pointer"
              >
                <text
                  x="550"
                  y="180"
                  className={`text-sm fill-white transition-all duration-300 ${
                    hoveredItem === 'Licensing' ? 'fill-amber-400' : ''
                  }`}
                >
                  Licensing
                </text>
                <line
                  x1="450"
                  y1="200"
                  x2="550"
                  y2="180"
                  className={`stroke-amber-400 stroke-2 transition-all duration-300 ${
                    hoveredItem === 'Licensing' ? 'stroke-amber-300 stroke-[3]' : ''
                  }`}
                  markerEnd="url(#arrow)"
                />
              </g>
            </svg>
          </div>
        </section>

        {/* Description Panel */}
        {hoveredItem && (
          <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-800/90 backdrop-blur-sm p-4 rounded-lg border border-gray-700 shadow-xl max-w-md">
            <p className="text-sm text-gray-300">
              {[...inputs, ...outputs, ...revenueStreams].find(
                (item) => item.label === hoveredItem
              )?.description || 'No description available'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SystemDiagrams; 