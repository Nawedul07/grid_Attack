import React from 'react';

const Resource = ({ resource, onCollect, isNew }) => {
  const [isCollecting, setIsCollecting] = React.useState(false);

  const handleClick = () => {
    setIsCollecting(true);
    onCollect(resource.id);
  };

  return (
    <div
      data-id={resource.id}
      onClick={handleClick}
      className={`absolute inset-0 flex items-center justify-center text-3xl md:text-4xl z-30 cursor-pointer ${
        isNew ? 'animate-resource-fall' : ''
      } ${isCollecting ? 'animate-fly-to-hud' : ''} hover:scale-110 transition-transform`}
    >
      ☀️
    </div>
  );
};

export default Resource;
