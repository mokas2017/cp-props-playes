/**
 * PlayersList Component
 * 
 * This component is responsible for rendering a list of all players.
 * It imports player data and maps through them to create individual Player cards.
 * Uses the spread operator to pass all player attributes as props to the Player component.
 * 
 * @component
 */

import React from 'react';
import Player from './Player';
import players from '../data/players';
import PlayerModal from './PlayerModal';

const PlayersList = ({ selectedContinent = 'All' }) => {
  const [selectedPlayer, setSelectedPlayer] = React.useState(null);
  // Container style for the players grid
  // Uses flexbox for responsive layout
  const containerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px 20px',
    backgroundColor: '#f3f4f6',
    minHeight: 'calc(100vh - 400px)'
  };

  // Filter players by continent if a specific one is selected
  const visiblePlayers = selectedContinent === 'All'
    ? players
    : players.filter(p => p.continent === selectedContinent);

  return (
    <div style={containerStyle}>
      {/* 
        Map through the players array and render a Player component for each player
        The spread operator {...player} passes all player properties as individual props
        The key prop uses the index for React's reconciliation process
      */}
      {visiblePlayers.map((player, index) => (
        <Player
          key={index}
          {...player}  // Spread operator: equivalent to passing each prop individually
          onSelect={() => setSelectedPlayer(player)}
        />
      ))}

      {visiblePlayers.length === 0 && (
        <div style={{
          textAlign: 'center',
          color: '#6b7280',
          padding: '40px',
          fontSize: '1.1rem'
        }}>
          No players found for this continent yet. Check back soon!
        </div>
      )}
      {/* Modal */}
      <PlayerModal
        show={!!selectedPlayer}
        onHide={() => setSelectedPlayer(null)}
        player={selectedPlayer}
      />
    </div>
  );
};

export default PlayersList;
