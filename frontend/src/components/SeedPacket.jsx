import React from 'react';

const SeedPacket = ({ defenderType, cost, emoji, cooldown, isOnCooldown, onClick, isSelected }) => {
  const cooldownPercent = isOnCooldown ? (cooldown / defenderType.cooldown) * 100 : 0;

  return (
    <button
      onClick={onClick}
      disabled={isOnCooldown}
      className={`relative w-16 h-20 md:w-20 md:h-24 bg-gradient-to-b from-green-400 to-green-600 rounded-lg border-2 transition-all duration-150 ${
        isSelected
          ? 'border-yellow-400 shadow-lg shadow-yellow-400/50 scale-105'
          : isOnCooldown
          ? 'border-gray-600 opacity-60 cursor-not-allowed'
          : 'border-green-800 hover:border-yellow-400 hover:scale-105 cursor-pointer'
      }`}
    >
      <div className="flex flex-col items-center justify-center h-full p-1">
        <div className="text-2xl md:text-3xl">{emoji}</div>
        <div className="text-xs md:text-sm font-bold text-white mt-1 flex items-center gap-1">
          <span>☀️</span>
          <span>{cost}</span>
        </div>
      </div>
      
      {/* Cooldown overlay */}
      {isOnCooldown && (
        <div
          className="absolute inset-0 bg-gray-900/80 rounded-lg transition-all duration-75"
          style={{
            height: `${cooldownPercent}%`,
            top: 0,
          }}
        />
      )}
    </button>
  );
};

export default SeedPacket;
