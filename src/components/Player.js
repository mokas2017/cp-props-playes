/**
 * Player Component
 * 
 * This component displays individual player information in a Bootstrap card format.
 * It receives player data as props and renders them in a visually appealing card layout.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {string} props.name - Player's full name
 * @param {string} props.team - Player's current team
 * @param {string} props.nationality - Player's nationality
 * @param {number} props.jerseyNumber - Player's jersey number
 * @param {number} props.age - Player's age
 * @param {string} props.imageUrl - URL to player's image
 */

import React from 'react';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';
import './Player.css';

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl, continent, onSelect }) => {
  // Inline styles for the card container
  // Includes shadow effect and hover transition for better UX
  const cardStyle = {
    width: '18rem',
    margin: '15px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
    transition: 'transform 0.3s ease',
    cursor: 'pointer',
    borderRadius: '10px',
    overflow: 'hidden'
  };

  // Container ensures full image is visible without cropping
  const imageContainerStyle = {
    width: '100%',
    aspectRatio: '4 / 3', // keeps consistent layout while preserving full image
    backgroundColor: '#0b0b0b',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  // Style for image to fit within container without cropping
  const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'contain'
  };

  // Background color for card body
  const cardBodyStyle = {
    backgroundColor: '#f8f9fa',
    padding: '15px'
  };

  // Prominent styling for jersey number display
  const jerseyNumberStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#007bff',
    textAlign: 'center',
    margin: '10px 0'
  };

  // Styling for player name
  const nameStyle = {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: '1.5rem',
    marginBottom: '15px',
    color: '#212529'
  };

  // Styling for player information text
  const textStyle = {
    marginBottom: '8px',
    fontSize: '0.95rem',
    color: '#495057'
  };

  return (
    <Card
      style={cardStyle}
      className="player-card"
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect && onSelect();
        }
      }}
    >
      {/* Player Image - contained to avoid cropping and keep full image visible */}
      <div style={imageContainerStyle}>
        <img
          src={imageUrl}
          alt={name}
          style={imageStyle}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = 'https://via.placeholder.com/800x600?text=Player+Image';
          }}
        />
      </div>
      
      {/* Card Body with player information */}
      <Card.Body style={cardBodyStyle}>
        {/* Continent badge */}
        {continent && (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Badge bg="primary" style={{ marginBottom: '10px' }}>{continent}</Badge>
          </div>
        )}
        {/* Jersey Number - displayed prominently */}
        <div style={jerseyNumberStyle}>#{jerseyNumber}</div>
        
        {/* Player Name */}
        <Card.Title style={nameStyle}>
          {name}
        </Card.Title>
        
        {/* Team Information */}
        <Card.Text style={textStyle}>
          <strong>Team:</strong> {team}
        </Card.Text>
        
        {/* Nationality Information */}
        <Card.Text style={textStyle}>
          <strong>Nationality:</strong> {nationality}
        </Card.Text>
        
        {/* Age Information */}
        <Card.Text style={textStyle}>
          <strong>Age:</strong> {age} years
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

/**
 * Default Props
 * These values will be used if props are not provided
 * Ensures the component doesn't break if data is missing
 */
Player.defaultProps = {
  name: "Unknown Player",
  team: "Free Agent",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/400x400?text=No+Image",
  continent: "",
  onSelect: () => {}
};

export default Player;
