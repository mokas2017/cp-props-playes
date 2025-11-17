/**
 * ContinentFilter Component
 * A responsive Tailwind CSS filter bar with buttons for continents
 * Calls onSelect(continent) with 'All' or continent name
 */
import React from 'react';

const CONTINENTS = [
  { key: 'All', label: 'All', color: 'from-gray-600 to-gray-700' },
  { key: 'Africa', label: 'Africa', color: 'from-emerald-500 to-green-600' },
  { key: 'Europe', label: 'Europe', color: 'from-blue-500 to-indigo-600' },
  { key: 'South America', label: 'South America', color: 'from-yellow-500 to-orange-600' },
  { key: 'North America', label: 'North America', color: 'from-cyan-500 to-teal-600' },
  { key: 'Asia', label: 'Asia', color: 'from-pink-500 to-rose-600' },
  { key: 'Oceania', label: 'Oceania', color: 'from-purple-500 to-violet-600' },
];

const ContinentFilter = ({ selected, onSelect }) => {
  return (
    <section className="w-full bg-white/50 backdrop-blur sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap gap-3 justify-center">
          {CONTINENTS.map(({ key, label, color }) => {
            const isActive = selected === key;
            return (
              <button
                key={key}
                onClick={() => onSelect(key)}
                className={[
                  'px-4 py-2 rounded-full font-medium shadow-sm transition duration-300',
                  'bg-gradient-to-r text-white',
                  color,
                  isActive ? 'ring-2 ring-offset-2 ring-blue-400' : 'opacity-90 hover:opacity-100'
                ].join(' ')}
                aria-pressed={isActive}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

ContinentFilter.defaultProps = {
  selected: 'All',
  onSelect: () => {},
};

export default ContinentFilter;
