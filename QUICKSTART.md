# Quick Start Guide

## Prerequisites
- Node.js (v16 or higher)
- npm

## Setup & Run

### Option 1: Quick Start (Recommended)

1. **Install all dependencies:**
```bash
# From the root directory
cd backend
npm install
cd ../frontend
npm install
```

2. **Start Backend (Terminal 1):**
```bash
cd backend
npm start
```
The backend will run on http://localhost:5000

3. **Start Frontend (Terminal 2):**
```bash
cd frontend
npm run dev
```
The frontend will run on http://localhost:3000

4. **Open your browser:**
Navigate to http://localhost:3000 and start playing!

### Option 2: Production Build

```bash
# Build frontend
cd frontend
npm run build

# Preview production build
npm run preview
```

## Game Instructions

### Controls
- **Click Sun (☀️)**: Collect resources
- **Click Seed Packet**: Select defender type
- **Click Grid Cell**: Place selected defender
- **Click Shovel (🔨)**: Enter removal mode
- **Click Defender (in removal mode)**: Remove and get 50% refund

### Defender Types
- 🌻 **Collector** (50☀️): Generates sun every 5 seconds
- 🎯 **Shooter** (100☀️): Shoots projectiles at attackers

### Attacker Types
- 🧟 **Basic Zombie**: Moderate health and speed
- 🏃 **Fast Runner**: Low health, high speed
- 🛡️ **Tank**: High health, slow speed

### Tips
1. Start by placing Collectors (🌻) to generate resources
2. Place Shooters (🎯) to defend against attackers
3. Attackers always approach from the right side
4. Shooters only attack in their row
5. Don't let any attacker reach the left edge!

## Troubleshooting

### Backend won't start
- Make sure port 5000 is not in use
- Check that `.env` file exists in backend directory
- MongoDB connection is optional - game works without it

### Frontend won't start
- Make sure port 3000 is not in use
- Make sure backend is running first
- Clear browser cache if you see old version

### No sound
- Click anywhere on the screen to initialize audio
- Check browser audio permissions
- Some browsers block audio until user interaction

### API connection errors
- Verify backend is running on port 5000
- Check browser console for CORS errors
- Make sure vite.config.js has correct proxy settings

## Architecture

```
grid_attack/
├── backend/          # Node.js + Express API
│   ├── controllers/  # Game logic
│   ├── routes/       # API endpoints
│   └── server.js     # Main server
└── frontend/         # React + Vite
    ├── src/
    │   ├── components/  # UI components
    │   ├── utils/       # API & sound
    │   └── App.jsx      # Main app
    └── vite.config.js   # Build config
```

## Features

✅ Real-time game state updates (100ms tick rate)
✅ Smooth animations and transitions
✅ Sound effects for all actions
✅ Responsive design (desktop & mobile)
✅ Multiple defender and attacker types
✅ Cooldown system for defenders
✅ Resource collection and management
✅ Level progression system
✅ Game over and victory conditions

## Next Steps

- [ ] Add more defender types
- [ ] Implement power-ups
- [ ] Add persistent leaderboard
- [ ] Create level editor
- [ ] Add multiplayer support
- [ ] Mobile touch controls optimization

Enjoy playing Grid Attack! 🎮
