
import React from 'react';

interface ToolButtonProps {
  icon: string;
  label: string;
  color: string;
  onClick: () => void;
  disabled?: boolean;
}

const ToolButton: React.FC<ToolButtonProps> = ({ icon, label, color, onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full shadow-lg flex flex-col items-center justify-center text-white transition-transform duration-200 ease-in-out transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-opacity-50 ${color} ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-2'}`}
    >
      <span className="text-4xl sm:text-5xl">{icon}</span>
      <span className="mt-1 text-sm sm:text-base font-bold">{label}</span>
    </button>
  );
};

export default ToolButton;
