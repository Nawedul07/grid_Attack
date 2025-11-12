import React from 'react';

const ErrorMessage = ({ message, onClose }) => {
  React.useEffect(() => {
    if (message) {
      const timer = setTimeout(onClose, 2000);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-shake">
      <div className="bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg text-xl font-bold">
        {message}
      </div>
    </div>
  );
};

export default ErrorMessage;
