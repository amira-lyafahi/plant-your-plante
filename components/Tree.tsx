import React from 'react';
import { GameStage } from '../types';

interface TreeProps {
  stage: GameStage;
}

const SeedPlanted: React.FC = () => (
  <g transform="translate(0, 20)">
    <path d="M 135 240 Q 150 220 165 240" fill="#A0522D" />
    <circle cx="150" cy="230" r="10" fill="#8B4513" className="animate-pulse" />
  </g>
);

const Sprouted: React.FC = () => (
  <g className="origin-bottom transform scale-0 animate-sprout-up">
    <path d="M150 240 C 135 210, 165 190, 150 160" stroke="#228B22" strokeWidth="8" fill="none" strokeLinecap="round"/>
    <path d="M150 185 C 160 195, 175 185, 170 170" fill="#32CD32" transform="rotate(10 150 185)"/>
    <path d="M150 195 C 140 205, 125 195, 130 180" fill="#32CD32" transform="rotate(-10 150 195)"/>
  </g>
);

const Flowering: React.FC = () => (
  <g className="origin-bottom transform scale-0 animate-tree-grow">
    <rect x="140" y="120" width="20" height="120" fill="#8B4513" rx="10" />
    <circle cx="150" cy="100" r="70" fill="#228B22" />
    <circle cx="110" cy="110" r="55" fill="#2E8B57" />
    <circle cx="190" cy="110" r="55" fill="#2E8B57" />
    {/* Flowers */}
    <circle cx="150" cy="70" r="12" fill="#FFC0CB" />
    <circle cx="120" cy="90" r="12" fill="#FFB6C1" />
    <circle cx="180" cy="90" r="12" fill="#FFB6C1" />
    <circle cx="170" cy="120" r="12" fill="#FFC0CB" />
    <circle cx="130" cy="120" r="12" fill="#FFC0CB" />
    <circle cx="100" cy="130" r="12" fill="#FFB6C1" />
  </g>
);

const Fruited: React.FC = () => (
   <g className="origin-bottom transform scale-0 animate-tree-grow">
    <rect x="140" y="120" width="20" height="120" fill="#8B4513" rx="10" />
    <circle cx="150" cy="100" r="70" fill="#228B22" />
    <circle cx="110" cy="110" r="55" fill="#2E8B57" />
    <circle cx="190" cy="110" r="55" fill="#2E8B57" />
    {/* Apples */}
    <circle cx="150" cy="75" r="13" fill="#FF4136" />
    <circle cx="120" cy="95" r="13" fill="#FF4136" />
    <circle cx="180" cy="95" r="13" fill="#FF4136" />
    <circle cx="170" cy="125" r="13" fill="#FF4136" />
    <circle cx="130" cy="125" r="13" fill="#FF4136" />
    <circle cx="195" cy="135" r="13" fill="#FF4136" />
  </g>
);


const Tree: React.FC<TreeProps> = ({ stage }) => {
  const renderStage = () => {
    switch (stage) {
      case GameStage.SEED_PLANTED:
        return <SeedPlanted />;
      case GameStage.SPROUTED:
        return <Sprouted />;
      case GameStage.FLOWERING:
        return <Flowering />;
      case GameStage.FRUITED:
        return <Fruited />;
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full h-full">
      <svg viewBox="0 0 300 300" className="w-full h-full">
        {renderStage()}
      </svg>
    </div>
  );
};

export default Tree;
