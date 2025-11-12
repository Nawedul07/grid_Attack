# Grid Attack - Tower Defense Game

A Plants vs. Zombies-style tower defense game with a complete frontend and backend.

## Features

### Backend (Node.js + Express)
- Real-time game state management
- Game engine with tick-based updates
- Multiple defender types (Collector 🌻, Shooter 🎯)
- Multiple attacker types (Basic 🧟, Fast 🏃, Tank 🛡️)
- Resource management system
- RESTful API endpoints

### Frontend (React + Vite + Tailwind CSS)
- Fully responsive UI
- 9x5 grid-based gameplay
- Smooth animations and transitions
- Sound effects using Tone.js
- HUD with resource counter and seed packets
- Real-time cooldown indicators
- Game over and level complete modals
- Visual feedback for all actions

## Installation

### Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend server:
```bash
npm start
# or for development with nodemon
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```

The game will be available at `http://localhost:3000`

## How to Play

1. **Collect Sun (☀️)**: Click on sun resources that fall on the grid to collect them
2. **Place Defenders**: 
   - Click a seed packet in the HUD
   - Click an empty cell on the grid to place the defender
   - Each defender costs sun and has a cooldown period
3. **Defender Types**:
   - 🌻 **Collector** (50☀️): Generates sun resources over time
   - 🎯 **Shooter** (100☀️): Shoots projectiles at attackers in the same row
4. **Remove Defenders**: Click the shovel (🔨) button, then click on a defender to remove it (50% refund)
5. **Win Condition**: Survive waves of attackers and reach a high score
6. **Lose Condition**: Any attacker reaches the left side of the grid

## Game Controls

- **Mouse Click**: All interactions (placing, collecting, removing)
- **Seed Packets**: Select defender type to place
- **Shovel Tool**: Remove placed defenders
- **Auto-save**: Game state is managed by the backend

## Architecture

### Backend
- `server.js`: Main server file
- `controllers/gameController.js`: Game logic and state management
- `routes/gameRoutes.js`: API endpoints
- Game runs at 100ms tick rate (10 FPS)

### Frontend
- `App.jsx`: Main game component and state management
- `components/`:
  - `HUD.jsx`: Top bar with resources and seed packets
  - `GameGrid.jsx`: 9x5 grid and entity management
  - `Defender.jsx`: Defender rendering with animations
  - `Attacker.jsx`: Attacker rendering with animations
  - `Projectile.jsx`: Projectile rendering
  - `Resource.jsx`: Resource drop rendering
  - `Modal.jsx`: Game over and level complete screens
  - `ErrorMessage.jsx`: Error notifications
  - `SeedPacket.jsx`: Seed packet cards with cooldowns
- `utils/`:
  - `gameAPI.js`: Backend API integration
  - `soundManager.js`: Tone.js sound effects

## API Endpoints

- `POST /api/game/create`: Create a new game session
- `GET /api/game/:userId`: Get current game state
- `POST /api/game/:userId/place-defender`: Place a defender
- `POST /api/game/:userId/remove-defender`: Remove a defender
- `POST /api/game/:userId/collect-resource`: Collect a resource
- `POST /api/game/:userId/end`: End the game session

## Technologies Used

- **Backend**: Node.js, Express, MongoDB (optional for persistence)
- **Frontend**: React 19, Vite, Tailwind CSS, Axios, Tone.js
- **Build Tools**: Vite, PostCSS, Autoprefixer

## Animations

All animations are defined in `tailwind.config.js`:
- Pop-in: Defender placement
- Idle-bob: Defender idle animation
- Shoot-recoil: Defender shooting
- Walk-lurch: Attacker walking
- Chomp: Attacker eating
- Flash-red: Taking damage
- Attacker-die: Death animation
- Hit-splat: Projectile impact
- Resource-fall: Resource spawning
- Shake: Error message
- Pulse-scale: Resource collection feedback

## Sound Effects

Using Tone.js:
- Resource collection: High-pitched "bling"
- Defender placement: "Thud"
- Invalid action: Error "buzz"
- Shooting: "Pew"
- Projectile hit: "Splat"
- Attacker damage: Sharp "click"
- Attacker eating: "Crunch"
- Game over: Descending melody
- Level complete: Ascending fanfare

## Future Enhancements

- Additional defender types
- More attacker varieties
- Power-ups and special abilities
- Persistent leaderboard (using MongoDB)
- User authentication
- Multiple game modes
- Level designer
- Mobile touch controls optimization

## License

MIT
