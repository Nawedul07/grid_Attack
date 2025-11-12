import React from 'react';

const Projectile = ({ projectile, cellWidth }) => {
  const [isHit, setIsHit] = React.useState(false);
  const startX = projectile.startX * cellWidth;
  const currentX = projectile.currentX * cellWidth;

  React.useEffect(() => {
    if (projectile.hit) {
      setIsHit(true);
    }
  }, [projectile.hit]);

  if (isHit) {
    return (
      <div
        className="absolute w-8 h-8 rounded-full bg-blue-400 animate-hit-splat z-15"
        style={{
          left: `${currentX}px`,
          top: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />
    );
  }

  return (
    <div
      data-id={projectile.id}
      className="absolute text-2xl md:text-3xl z-15 transition-all duration-100"
      style={{
        left: `${currentX}px`,
        top: '50%',
        transform: 'translate(-50%, -50%)',
      }}
    >
      🔵
    </div>
  );
};

export default Projectile;
