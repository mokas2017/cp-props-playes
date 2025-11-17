/**
 * App Component (Root Component)
 * 
 * This is the main component of the application.
 * It imports and renders the Navbar, PlayersList, and Footer components.
 * The layout uses Flexbox to ensure the footer stays at the bottom.
 * 
 * @component
 */

import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import PlayersList from './components/PlayersList';
import ContinentFilter from './components/ContinentFilter';
import Footer from './components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [selectedContinent, setSelectedContinent] = React.useState('All');
  return (
    <div className="App flex flex-col min-h-screen">
      {/* Navigation Bar - Sticky at top */}
      <Navbar />
      
      {/* Main Content Section */}
      <main className="flex-grow" id="players">
        {/* Page Header */}
        <div className="bg-gradient-to-r from-blue-500 to-green-500 text-white text-center py-8 shadow-lg">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            ⚽ Football Players Roster ⚽
          </h1>
          <p className="text-lg md:text-xl text-blue-100">
            Discover the world's best football players
          </p>
        </div>
        
        {/* Continent Filter */}
        <ContinentFilter selected={selectedContinent} onSelect={setSelectedContinent} />

        {/* Players List Component */}
        <PlayersList selectedContinent={selectedContinent} />
      </main>
      
      {/* Footer - Always at bottom */}
      <Footer />
    </div>
  );
}

export default App;
