import React from 'react';

const Modal = ({ isOpen, type, onRestart, onNextLevel }) => {
  if (!isOpen) return null;

  const isGameOver = type === 'lost';
  const isLevelComplete = type === 'won';

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-[fadeIn_0.2s_ease-out]">
      <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8 md:p-12 rounded-2xl shadow-2xl text-center max-w-md mx-4 animate-[scaleUp_0.2s_ease-out]">
        {isGameOver && (
          <>
            <div className="text-6xl md:text-7xl mb-4">🧟</div>
            <h2 className="text-3xl md:text-4xl font-bold text-red-500 mb-4 uppercase">
              Game Over!
            </h2>
            <p className="text-xl md:text-2xl text-white mb-8">
              THE ATTACKERS ATE YOUR LAWN!
            </p>
            <button
              onClick={onRestart}
              className="bg-red-500 hover:bg-red-600 text-white font-bold text-xl px-8 py-4 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg"
            >
              Try Again? 🔄
            </button>
          </>
        )}

        {isLevelComplete && (
          <>
            <div className="text-6xl md:text-7xl mb-4">🎉</div>
            <h2 className="text-3xl md:text-4xl font-bold text-green-400 mb-4 uppercase">
              Level Complete!
            </h2>
            <p className="text-xl md:text-2xl text-white mb-8">
              Amazing Defense!
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={onRestart}
                className="bg-gray-600 hover:bg-gray-700 text-white font-bold text-lg px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105"
              >
                Restart 🔄
              </button>
              <button
                onClick={onNextLevel}
                className="bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg"
              >
                Next Level ➡️
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Modal;
