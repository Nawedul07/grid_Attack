import React, { useState, useEffect, useCallback, useRef } from 'react';
import HUD from './components/HUD';
import GameGrid from './components/GameGrid';
import Modal from './components/Modal';
import ErrorMessage from './components/ErrorMessage';
import { gameAPI } from './utils/gameAPI';
import { soundManager } from './utils/soundManager';

const USER_ID = 'player1'; // In production, get from auth

function App() {
  const [gameState, setGameState] = useState(null);
  const [selectedDefender, setSelectedDefender] = useState(null);
  const [isShoveling, setIsShoveling] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [soundInitialized, setSoundInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const gameLoopRef = useRef(null);
  const prevGameStateRef = useRef(null);

  // Initialize sound on first user interaction
  const initSound = useCallback(async () => {
    if (!soundInitialized) {
      try {
        await soundManager.init();
        setSoundInitialized(true);
      } catch (error) {
        console.error('Failed to initialize sound:', error);
      }
    }
  }, [soundInitialized]);

  // Create game - simplified without initSound dependency
  const createGame = async (level = 1) => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      console.log('Creating game for user:', USER_ID, 'level:', level);
      const response = await gameAPI.createGame(USER_ID, level);
      console.log('Game created, response:', response);
      setGameState(response.gameState);
      setModalOpen(false);
      setCurrentLevel(level);
      prevGameStateRef.current = null;
      setIsLoading(false);
    } catch (error) {
      console.error('Failed to create game:', error);
      console.error('Error details:', error.response?.data || error.message);
      const errorMsg = 'Failed to start game: ' + (error.response?.data?.message || error.message);
      setErrorMessage(errorMsg);
      setIsLoading(false);
    }
  };

  // Fetch game state from backend
  const fetchGameState = useCallback(async () => {
    try {
      const state = await gameAPI.getGameState(USER_ID);
      
      // Check for sound triggers based on state changes
      if (prevGameStateRef.current && soundInitialized) {
        const prev = prevGameStateRef.current;
        
        // Check for shooting
        state.defenders.forEach(defender => {
          if (defender.isAttacking) {
            const prevDefender = prev.defenders.find(d => d.id === defender.id);
            if (!prevDefender || !prevDefender.isAttacking) {
              soundManager.playShoot();
            }
          }
        });

        // Check for attacker damage
        state.attackers.forEach(attacker => {
          const prevAttacker = prev.attackers.find(a => a.id === attacker.id);
          if (prevAttacker && attacker.health < prevAttacker.health) {
            soundManager.playHit();
          }
          
          // Check for eating
          if (attacker.isAttacking) {
            const prevWasAttacking = prevAttacker && prevAttacker.isAttacking;
            if (!prevWasAttacking) {
              soundManager.playEat();
            }
          }
        });

        // Check for attacker death
        if (prev.attackers.length > state.attackers.length) {
          soundManager.playDamage();
        }
      }

      prevGameStateRef.current = state;
      setGameState(state);

      // Check for game over or win
      if (state.gameState === 'lost' && !modalOpen) {
        setModalOpen(true);
        if (soundInitialized) soundManager.playGameOver();
      } else if (state.gameState === 'won' && !modalOpen) {
        setModalOpen(true);
        if (soundInitialized) soundManager.playLevelComplete();
      }
    } catch (error) {
      console.error('Failed to fetch game state:', error);
      // If we get repeated failures, show error and allow retry
      setErrorMessage('Lost connection to server');
      setIsLoading(false);
      // Stop the game loop if there's an error
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
        gameLoopRef.current = null;
      }
    }
  }, [modalOpen, soundInitialized]);

  // Game loop - fetch state periodically  
  useEffect(() => {
    if (gameState && gameState.gameState === 'playing') {
      console.log('Starting game loop...');
      gameLoopRef.current = setInterval(fetchGameState, 100);
      return () => {
        console.log('Stopping game loop...');
        if (gameLoopRef.current) {
          clearInterval(gameLoopRef.current);
        }
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState?.gameState]); // Only restart loop if game state changes

  // Initialize game on mount
  useEffect(() => {
    console.log('App mounted, creating game...');
    createGame(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty deps - only run once on mount

  const handlePlaceDefender = async (type, row, col) => {
    try {
      await initSound();
      const response = await gameAPI.placeDefender(USER_ID, type, row, col);
      if (response.success) {
        setGameState(response.gameState);
        setSelectedDefender(null);
        if (soundInitialized) soundManager.playDefenderPlacement();
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Cannot place defender';
      setErrorMessage(message);
      if (soundInitialized) soundManager.playInvalidAction();
    }
  };

  const handleRemoveDefender = async (row, col) => {
    try {
      await initSound();
      const response = await gameAPI.removeDefender(USER_ID, row, col);
      if (response.success) {
        setGameState(response.gameState);
        setIsShoveling(false);
      }
    } catch (error) {
      console.error('Failed to remove defender:', error);
    }
  };

  const handleCollectResource = async (resourceId) => {
    try {
      await initSound();
      const response = await gameAPI.collectResource(USER_ID, resourceId);
      if (response.success) {
        setGameState(response.gameState);
        if (soundInitialized) soundManager.playResourceCollect();
      }
    } catch (error) {
      console.error('Failed to collect resource:', error);
    }
  };

  const handleSelectDefender = (type) => {
    initSound();
    setSelectedDefender(selectedDefender === type ? null : type);
    setIsShoveling(false);
  };

  const handleToggleShovel = () => {
    initSound();
    setIsShoveling(!isShoveling);
    setSelectedDefender(null);
  };

  const handleRestart = async () => {
    await createGame(currentLevel);
  };

  const handleNextLevel = async () => {
    await createGame(currentLevel + 1);
  };

  if (!gameState || isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center flex-col gap-4">
        <div className="text-4xl text-white font-bold">
          {isLoading ? 'Loading Game...' : 'Game Ready'}
        </div>
        <div className="text-xl text-white">
          {errorMessage || 'Connecting to server...'}
        </div>
        {errorMessage && !isLoading && (
          <button
            onClick={() => createGame(1)}
            className="bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-lg"
          >
            Retry
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col" onClick={initSound}>
      <HUD
        resources={gameState.resources}
        defenderTypes={gameState.defenderTypes}
        cooldowns={gameState.cooldowns}
        selectedDefender={selectedDefender}
        onSelectDefender={handleSelectDefender}
        isShoveling={isShoveling}
        onToggleShovel={handleToggleShovel}
        score={gameState.score}
      />

      <GameGrid
        gameState={gameState}
        selectedDefender={selectedDefender}
        isShoveling={isShoveling}
        onPlaceDefender={handlePlaceDefender}
        onRemoveDefender={handleRemoveDefender}
        onCollectResource={handleCollectResource}
      />

      <Modal
        isOpen={modalOpen}
        type={gameState.gameState}
        onRestart={handleRestart}
        onNextLevel={handleNextLevel}
      />

      <ErrorMessage
        message={errorMessage}
        onClose={() => setErrorMessage('')}
      />

      {/* Level indicator */}
      <div className="absolute top-20 right-4 bg-gray-800/90 text-white px-4 py-2 rounded-lg font-bold text-xl">
        Level {gameState.level}
      </div>
    </div>
  );
}

export default App;
