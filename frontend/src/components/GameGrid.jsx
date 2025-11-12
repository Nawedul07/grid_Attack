import React from 'react';
import Defender from './Defender';
import Attacker from './Attacker';
import Projectile from './Projectile';
import Resource from './Resource';

const GRID_ROWS = 5;
const GRID_COLS = 9;

const GameGrid = ({ 
  gameState, 
  selectedDefender, 
  isShoveling, 
  onPlaceDefender, 
  onRemoveDefender, 
  onCollectResource 
}) => {
  const gridRef = React.useRef(null);
  const [cellWidth, setCellWidth] = React.useState(0);
  const [newEntities, setNewEntities] = React.useState(new Set());

  React.useEffect(() => {
    const updateCellWidth = () => {
      if (gridRef.current) {
        const width = gridRef.current.offsetWidth / GRID_COLS;
        setCellWidth(width);
      }
    };

    updateCellWidth();
    window.addEventListener('resize', updateCellWidth);
    return () => window.removeEventListener('resize', updateCellWidth);
  }, []);

  // Track new entities for animations
  React.useEffect(() => {
    const allIds = [
      ...gameState.defenders.map(d => d.id),
      ...gameState.resourceDrops.map(r => r.id),
    ];
    
    const newIds = allIds.filter(id => !newEntities.has(id));
    if (newIds.length > 0) {
      setNewEntities(new Set([...newEntities, ...newIds]));
      // Remove from new set after animation completes
      setTimeout(() => {
        setNewEntities(prev => {
          const updated = new Set(prev);
          newIds.forEach(id => updated.delete(id));
          return updated;
        });
      }, 800);
    }
  }, [gameState.defenders, gameState.resourceDrops, newEntities]);

  const handleCellClick = (row, col) => {
    if (isShoveling) {
      onRemoveDefender(row, col);
    } else if (selectedDefender) {
      onPlaceDefender(selectedDefender, row, col);
    }
  };

  const getDefenderAtCell = (row, col) => {
    return gameState.defenders.find(d => d.row === row && d.col === col);
  };

  const getResourceAtCell = (row, col) => {
    return gameState.resourceDrops.find(r => r.row === row && r.col === col);
  };

  const getAttackersInRow = (row) => {
    return gameState.attackers.filter(a => a.row === row);
  };

  const getProjectilesInRow = (row) => {
    return gameState.projectiles.filter(p => p.row === row);
  };

  return (
    <div 
      ref={gridRef}
      className="flex-1 grid grid-rows-5 gap-1 p-4 overflow-hidden"
    >
      {Array.from({ length: GRID_ROWS }).map((_, row) => (
        <div key={row} className="grid grid-cols-9 gap-1 relative">
          {Array.from({ length: GRID_COLS }).map((_, col) => {
            const defender = getDefenderAtCell(row, col);
            const resource = getResourceAtCell(row, col);
            const isAlternate = (row + col) % 2 === 0;

            return (
              <div
                key={`${row}-${col}`}
                onClick={() => handleCellClick(row, col)}
                className={`relative aspect-square ${
                  isAlternate ? 'bg-lawn-light' : 'bg-lawn-dark'
                } rounded-sm cursor-pointer hover:brightness-110 transition-all ${
                  selectedDefender && !defender ? 'ring-2 ring-yellow-400/50' : ''
                } ${isShoveling && defender ? 'ring-2 ring-red-500/50' : ''}`}
              >
                {/* Defender */}
                {defender && (
                  <Defender 
                    defender={defender} 
                    isNew={newEntities.has(defender.id)}
                  />
                )}

                {/* Resource */}
                {resource && (
                  <Resource
                    resource={resource}
                    onCollect={onCollectResource}
                    isNew={newEntities.has(resource.id)}
                  />
                )}
              </div>
            );
          })}

          {/* Attackers in this row */}
          {getAttackersInRow(row).map(attacker => (
            <Attacker
              key={attacker.id}
              attacker={attacker}
              cellWidth={cellWidth}
            />
          ))}

          {/* Projectiles in this row */}
          {getProjectilesInRow(row).map(projectile => (
            <Projectile
              key={projectile.id}
              projectile={projectile}
              cellWidth={cellWidth}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default GameGrid;
