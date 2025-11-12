import React from 'react';

const Defender = ({ defender, isNew }) => {
  return (
    <div
      data-id={defender.id}
      className={`absolute inset-0 flex items-center justify-center text-4xl md:text-5xl z-20 ${
        isNew ? 'animate-pop-in' : 'animate-idle-bob'
      } ${defender.isAttacking ? 'animate-shoot-recoil' : ''}`}
    >
      {defender.emoji}
      {/* Health bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
        <div
          className="h-full bg-green-500 transition-all duration-200"
          style={{ width: `${(defender.health / 100) * 100}%` }}
        />
      </div>
    </div>
  );
};

export default Defender;
