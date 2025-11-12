import React from 'react';

const Attacker = ({ attacker, cellWidth }) => {
  const [isDying, setIsDying] = React.useState(false);
  const [flashDamage, setFlashDamage] = React.useState(false);
  const prevHealthRef = React.useRef(attacker.health);

  React.useEffect(() => {
    if (attacker.health < prevHealthRef.current) {
      setFlashDamage(true);
      setTimeout(() => setFlashDamage(false), 100);
    }
    prevHealthRef.current = attacker.health;
  }, [attacker.health]);

  React.useEffect(() => {
    if (attacker.health <= 0 && !isDying) {
      setIsDying(true);
    }
  }, [attacker.health, isDying]);

  const xPosition = attacker.col * cellWidth;

  return (
    <div
      data-id={attacker.id}
      className={`absolute text-4xl md:text-5xl z-10 transition-transform ${
        isDying
          ? 'animate-attacker-die'
          : attacker.isAttacking
          ? 'animate-chomp'
          : 'animate-walk-lurch'
      } ${flashDamage ? 'animate-flash-red' : ''}`}
      style={{
        left: `${xPosition}px`,
        top: '50%',
        transform: 'translateY(-50%)',
      }}
    >
      {attacker.emoji}
      {/* Health bar */}
      {!isDying && (
        <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gray-700">
          <div
            className="h-full bg-red-500 transition-all duration-200"
            style={{ width: `${(attacker.health / attacker.prevHealth) * 100}%` }}
          />
        </div>
      )}
    </div>
  );
};

export default Attacker;
