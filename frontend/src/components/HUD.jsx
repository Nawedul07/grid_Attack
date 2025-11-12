import React from 'react';
import SeedPacket from './SeedPacket';

const HUD = ({ 
  resources, 
  defenderTypes, 
  cooldowns, 
  selectedDefender, 
  onSelectDefender, 
  isShoveling, 
  onToggleShovel,
  score 
}) => {
  const [prevResources, setPrevResources] = React.useState(resources);
  const [resourcePulse, setResourcePulse] = React.useState(false);

  React.useEffect(() => {
    if (resources > prevResources) {
      setResourcePulse(true);
      setTimeout(() => setResourcePulse(false), 150);
    }
    setPrevResources(resources);
  }, [resources, prevResources]);

  return (
    <div className="bg-gray-800/90 backdrop-blur-sm px-4 py-3 flex items-center justify-between gap-4 shadow-lg">
      {/* Resource Counter */}
      <div className="flex items-center gap-2">
        <div
          className={`text-3xl md:text-4xl transition-all duration-150 ${
            resourcePulse ? 'animate-pulse-scale text-yellow-300' : 'text-yellow-400'
          }`}
        >
          ☀️
        </div>
        <div
          className={`text-2xl md:text-3xl font-bold transition-all duration-150 ${
            resourcePulse ? 'animate-pulse-scale text-yellow-300' : 'text-white'
          }`}
        >
          {resources}
        </div>
      </div>

      {/* Seed Packets */}
      <div className="flex gap-2 md:gap-3">
        {Object.entries(defenderTypes).map(([key, defenderType]) => (
          <SeedPacket
            key={key}
            defenderType={defenderType}
            cost={defenderType.cost}
            emoji={defenderType.emoji}
            cooldown={cooldowns[key]}
            isOnCooldown={cooldowns[key] > 0}
            onClick={() => onSelectDefender(key)}
            isSelected={selectedDefender === key}
          />
        ))}
      </div>

      {/* Shovel Tool */}
      <button
        onClick={onToggleShovel}
        className={`w-16 h-16 md:w-20 md:h-20 text-3xl md:text-4xl rounded-lg border-2 transition-all duration-150 ${
          isShoveling
            ? 'bg-red-500 border-red-700 shadow-lg shadow-red-500/50 scale-105'
            : 'bg-gray-600 border-gray-700 hover:bg-gray-500 hover:border-yellow-400 hover:scale-105'
        }`}
      >
        🔨
      </button>

      {/* Score */}
      <div className="hidden md:block text-white text-xl font-bold">
        Score: {score}
      </div>
    </div>
  );
};

export default HUD;
