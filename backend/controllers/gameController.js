// Game State Manager for Grid Attack
const GRID_ROWS = 5;
const GRID_COLS = 9;
const GAME_TICK_RATE = 100; // ms

// Defender types
const DEFENDER_TYPES = {
  COLLECTOR: {
    type: 'COLLECTOR',
    emoji: '🌻',
    cost: 50,
    cooldown: 7500,
    health: 100,
    attack: 0,
    range: 0,
    attackSpeed: 0,
    resourceGeneration: 25,
    generationInterval: 5000,
  },
  SHOOTER: {
    type: 'SHOOTER',
    emoji: '🎯',
    cost: 100,
    cooldown: 7500,
    health: 100,
    attack: 25,
    range: GRID_COLS,
    attackSpeed: 1500,
  },
};

// Attacker types
const ATTACKER_TYPES = {
  BASIC: {
    type: 'BASIC',
    emoji: '🧟',
    health: 75,
    speed: 0.15,
    attack: 10,
    attackSpeed: 1000,
  },
  FAST: {
    type: 'FAST',
    emoji: '🏃',
    health: 50,
    speed: 0.25,
    attack: 8,
    attackSpeed: 800,
  },
  TANK: {
    type: 'TANK',
    emoji: '🛡️',
    health: 200,
    speed: 0.1,
    attack: 15,
    attackSpeed: 1200,
  },
};

// In-memory game sessions (in production, use database or Redis)
const gameSessions = new Map();

class GameSession {
  constructor(userId, level = 1) {
    this.userId = userId;
    this.level = level;
    this.resources = 150;
    this.defenders = [];
    this.attackers = [];
    this.projectiles = [];
    this.resourceDrops = [];
    this.cooldowns = {};
    this.gameState = 'playing'; // playing, won, lost
    this.score = 0;
    this.tickCount = 0;
    this.lastTick = Date.now();
    
    // Initialize cooldowns
    Object.keys(DEFENDER_TYPES).forEach(type => {
      this.cooldowns[type] = 0;
    });
    
    // Spawn initial resources
    this.spawnInitialResources();
    
    // Start game loop
    this.startGameLoop();
  }

  spawnInitialResources() {
    for (let i = 0; i < 3; i++) {
      this.spawnResource();
    }
  }

  spawnResource() {
    const id = `resource_${Date.now()}_${Math.random()}`;
    this.resourceDrops.push({
      id,
      row: Math.floor(Math.random() * GRID_ROWS),
      col: Math.floor(Math.random() * GRID_COLS),
      value: 25,
    });
  }

  startGameLoop() {
    this.gameInterval = setInterval(() => {
      if (this.gameState === 'playing') {
        this.tick();
      }
    }, GAME_TICK_RATE);
  }

  stopGameLoop() {
    if (this.gameInterval) {
      clearInterval(this.gameInterval);
    }
  }

  tick() {
    this.tickCount++;
    const now = Date.now();
    const deltaTime = now - this.lastTick;
    this.lastTick = now;

    // Update cooldowns
    Object.keys(this.cooldowns).forEach(type => {
      if (this.cooldowns[type] > 0) {
        this.cooldowns[type] = Math.max(0, this.cooldowns[type] - GAME_TICK_RATE);
      }
    });

    // Spawn attackers based on level - less frequent now
    const spawnInterval = Math.max(50, 100 - this.level * 5);
    if (this.tickCount % spawnInterval === 0) {
      this.spawnAttacker();
    }

    // Update collectors (generate resources)
    this.defenders.forEach(defender => {
      if (defender.type === 'COLLECTOR') {
        if (!defender.lastGeneration) {
          defender.lastGeneration = now;
        }
        if (now - defender.lastGeneration >= DEFENDER_TYPES.COLLECTOR.generationInterval) {
          this.spawnResource();
          defender.lastGeneration = now;
        }
      }
    });

    // Update shooters (attack attackers)
    this.defenders.forEach(defender => {
      if (defender.type === 'SHOOTER') {
        if (!defender.lastAttack) {
          defender.lastAttack = now;
        }
        if (now - defender.lastAttack >= DEFENDER_TYPES.SHOOTER.attackSpeed) {
          // Find attacker in same row
          const target = this.attackers.find(
            a => a.row === defender.row && a.col >= defender.col && a.health > 0
          );
          if (target) {
            this.fireProjectile(defender, target);
            defender.lastAttack = now;
            defender.isAttacking = true;
            setTimeout(() => {
              defender.isAttacking = false;
            }, 200);
          }
        }
      }
    });

    // Update projectiles
    this.projectiles = this.projectiles.filter(projectile => {
      projectile.currentX += projectile.speed;
      
      // Check collision with attackers
      const hit = this.attackers.find(
        a => a.row === projectile.row && 
             Math.abs(a.col - projectile.currentX) < 0.3 &&
             a.health > 0
      );
      
      if (hit) {
        hit.health -= projectile.damage;
        hit.prevHealth = hit.health;
        if (hit.health <= 0) {
          this.score += 10;
        }
        return false; // Remove projectile
      }
      
      return projectile.currentX < GRID_COLS;
    });

    // Update attackers
    this.attackers.forEach(attacker => {
      if (attacker.health <= 0) return;
      
      // Check if there's a defender to attack
      const defender = this.defenders.find(
        d => d.row === attacker.row && Math.abs(d.col - attacker.col) < 0.5
      );
      
      if (defender) {
        // Attack defender
        if (!attacker.lastAttack) {
          attacker.lastAttack = now;
        }
        if (now - attacker.lastAttack >= ATTACKER_TYPES[attacker.type].attackSpeed) {
          defender.health -= ATTACKER_TYPES[attacker.type].attack;
          attacker.lastAttack = now;
          attacker.isAttacking = true;
          setTimeout(() => {
            attacker.isAttacking = false;
          }, 500);
          
          if (defender.health <= 0) {
            // Remove defender
            this.defenders = this.defenders.filter(d => d.id !== defender.id);
          }
        }
      } else {
        // Move forward
        attacker.col -= ATTACKER_TYPES[attacker.type].speed * (GAME_TICK_RATE / 1000);
        attacker.isAttacking = false;
        
        // Check if reached the end
        if (attacker.col < 0) {
          this.gameState = 'lost';
        }
      }
    });

    // Remove dead attackers
    this.attackers = this.attackers.filter(a => a.health > 0);

    // Spawn resources periodically
    if (this.tickCount % 100 === 0) {
      this.spawnResource();
    }

    // Check win condition (no attackers and high score)
    if (this.tickCount > 500 && this.attackers.length === 0) {
      this.gameState = 'won';
    }
  }

  spawnAttacker() {
    const types = Object.keys(ATTACKER_TYPES);
    const type = types[Math.floor(Math.random() * types.length)];
    const config = ATTACKER_TYPES[type];
    
    this.attackers.push({
      id: `attacker_${Date.now()}_${Math.random()}`,
      type,
      emoji: config.emoji,
      row: Math.floor(Math.random() * GRID_ROWS),
      col: GRID_COLS - 0.5,
      health: config.health,
      prevHealth: config.health,
      isAttacking: false,
    });
  }

  fireProjectile(defender, target) {
    this.projectiles.push({
      id: `projectile_${Date.now()}_${Math.random()}`,
      row: defender.row,
      startX: defender.col,
      currentX: defender.col,
      targetX: target.col,
      speed: 0.1,
      damage: DEFENDER_TYPES.SHOOTER.attack,
    });
  }

  placeDefender(type, row, col) {
    // Validate
    if (!DEFENDER_TYPES[type]) {
      return { success: false, message: 'Invalid defender type' };
    }
    
    if (this.cooldowns[type] > 0) {
      return { success: false, message: 'Defender on cooldown' };
    }
    
    if (this.resources < DEFENDER_TYPES[type].cost) {
      return { success: false, message: 'Not enough resources' };
    }
    
    if (row < 0 || row >= GRID_ROWS || col < 0 || col >= GRID_COLS) {
      return { success: false, message: 'Invalid position' };
    }
    
    // Check if cell is occupied
    if (this.defenders.some(d => d.row === row && d.col === col)) {
      return { success: false, message: 'Cell occupied' };
    }
    
    // Place defender
    const config = DEFENDER_TYPES[type];
    this.resources -= config.cost;
    this.cooldowns[type] = config.cooldown;
    
    this.defenders.push({
      id: `defender_${Date.now()}_${Math.random()}`,
      type,
      emoji: config.emoji,
      row,
      col,
      health: config.health,
      isAttacking: false,
    });
    
    return { success: true };
  }

  removeDefender(row, col) {
    const defender = this.defenders.find(d => d.row === row && d.col === col);
    if (!defender) {
      return { success: false, message: 'No defender at this position' };
    }
    
    this.defenders = this.defenders.filter(d => d.id !== defender.id);
    // Refund 50% of cost
    this.resources += Math.floor(DEFENDER_TYPES[defender.type].cost * 0.5);
    
    return { success: true };
  }

  collectResource(resourceId) {
    const resource = this.resourceDrops.find(r => r.id === resourceId);
    if (!resource) {
      return { success: false, message: 'Resource not found' };
    }
    
    this.resources += resource.value;
    this.resourceDrops = this.resourceDrops.filter(r => r.id !== resourceId);
    
    return { success: true };
  }

  getState() {
    return {
      userId: this.userId,
      level: this.level,
      resources: this.resources,
      defenders: this.defenders,
      attackers: this.attackers,
      projectiles: this.projectiles,
      resourceDrops: this.resourceDrops,
      cooldowns: this.cooldowns,
      gameState: this.gameState,
      score: this.score,
      defenderTypes: DEFENDER_TYPES,
    };
  }
}

// Controller functions
export const createGame = async (req, res) => {
  try {
    const { userId, level = 1 } = req.body;
    
    if (!userId) {
      return res.status(400).json({ message: 'User ID required' });
    }
    
    // End previous game session if exists
    if (gameSessions.has(userId)) {
      gameSessions.get(userId).stopGameLoop();
    }
    
    const gameSession = new GameSession(userId, level);
    gameSessions.set(userId, gameSession);
    
    res.json({
      message: 'Game created',
      gameState: gameSession.getState(),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getGameState = async (req, res) => {
  try {
    const { userId } = req.params;
    
    if (!gameSessions.has(userId)) {
      return res.status(404).json({ message: 'Game not found' });
    }
    
    const gameSession = gameSessions.get(userId);
    res.json(gameSession.getState());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const placeDefender = async (req, res) => {
  try {
    const { userId } = req.params;
    const { type, row, col } = req.body;
    
    if (!gameSessions.has(userId)) {
      return res.status(404).json({ message: 'Game not found' });
    }
    
    const gameSession = gameSessions.get(userId);
    const result = gameSession.placeDefender(type, row, col);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    res.json({
      success: true,
      gameState: gameSession.getState(),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const removeDefender = async (req, res) => {
  try {
    const { userId } = req.params;
    const { row, col } = req.body;
    
    if (!gameSessions.has(userId)) {
      return res.status(404).json({ message: 'Game not found' });
    }
    
    const gameSession = gameSessions.get(userId);
    const result = gameSession.removeDefender(row, col);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    res.json({
      success: true,
      gameState: gameSession.getState(),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const collectResource = async (req, res) => {
  try {
    const { userId } = req.params;
    const { resourceId } = req.body;
    
    if (!gameSessions.has(userId)) {
      return res.status(404).json({ message: 'Game not found' });
    }
    
    const gameSession = gameSessions.get(userId);
    const result = gameSession.collectResource(resourceId);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    res.json({
      success: true,
      gameState: gameSession.getState(),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const endGame = async (req, res) => {
  try {
    const { userId } = req.params;
    
    if (!gameSessions.has(userId)) {
      return res.status(404).json({ message: 'Game not found' });
    }
    
    const gameSession = gameSessions.get(userId);
    gameSession.stopGameLoop();
    
    const finalState = gameSession.getState();
    gameSessions.delete(userId);
    
    res.json({
      message: 'Game ended',
      finalScore: finalState.score,
      gameState: finalState.gameState,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
