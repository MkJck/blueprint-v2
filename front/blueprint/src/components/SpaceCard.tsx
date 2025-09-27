import React from 'react';
import { useNavigate } from 'react-router-dom';
import './SpaceCard.css';

interface Space {
  id: number;
  name: string;
  completion_percentage: number;
}

interface SpaceCardProps {
  space: Space;
}

export const SpaceCard: React.FC<SpaceCardProps> = ({ space }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/spaces/${space.id}`);
  };

  // Генерируем цвет на основе ID space
  const getColor = (id: number) => {
    const colors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
      '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
    ];
    return colors[id % colors.length];
  };

  return (
    <div className="space-card" onClick={handleClick}>
      <div 
        className="space-card__color-block"
        style={{ backgroundColor: getColor(space.id) }}
      />
      <div className="space-card__name">{space.name}</div>
    </div>
  );
};
