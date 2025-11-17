/**
 * PlayerModal Component
 * Shows player details inside a responsive popup using react-bootstrap Modal
 */
import React from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';

const DetailRow = ({ label, value }) => (
  <div style={{ marginBottom: 10 }}>
    <span style={{ color: '#6b7280', fontWeight: 600 }}>{label}: </span>
    <span style={{ color: '#111827' }}>{value}</span>
  </div>
);

const PlayerModal = ({ show, onHide, player }) => {
  if (!player) return null;
  const { name, team, nationality, jerseyNumber, age, imageUrl, continent } = player;

  const imageWrapper = {
    width: '100%',
    aspectRatio: '16 / 10',
    backgroundColor: '#0b0b0b',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    overflow: 'hidden',
    boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05)'
  };

  const imageStyle = { width: '100%', height: '100%', objectFit: 'contain' };

  return (
    <Modal show={show} onHide={onHide} centered size="lg" backdrop="static">
      <Modal.Header closeButton style={{ background: '#0f172a', color: 'white' }}>
        <Modal.Title style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span>{name}</span>
          {continent && <Badge bg="primary">{continent}</Badge>}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body style={{ padding: 20, background: '#f8fafc' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20 }}>
          <div style={imageWrapper}>
            <img
              src={imageUrl}
              alt={name}
              style={imageStyle}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = 'https://via.placeholder.com/1200x800?text=Player+Image';
              }}
            />
          </div>
          <div>
            <DetailRow label="Team" value={team} />
            <DetailRow label="Nationality" value={nationality} />
            <DetailRow label="Jersey Number" value={`#${jerseyNumber}`} />
            <DetailRow label="Age" value={`${age} years`} />
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer style={{ background: '#f1f5f9' }}>
        <Button variant="secondary" onClick={onHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
};

PlayerModal.defaultProps = {
  show: false,
  onHide: () => {},
  player: null,
};

export default PlayerModal;
