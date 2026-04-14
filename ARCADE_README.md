# 🕹️ Arcade Hall - Retro Arcade Gaming Website

A nostalgic collection of classic arcade games built with **React**, **React Router**, and **HTML5 Canvas**. No CSS frameworks, no game libraries—just pure vanilla JavaScript and Canvas rendering.

## Features

✨ **6 Classic Games**
- Pong (vs CPU)
- Snake (grid-based)
- Breakout (brick breaker)
- Space Race (lane dodging)
- Space Invaders (shoot enemies)
- Asteroids (vector ship)

✨ **Retro Aesthetics**
- Neon color scheme (#39ff14, #00f5ff, #ff00ff)
- CRT scanline overlay effect
- Glow and shadow effects
- Press Start 2P font from Google Fonts
- Blinking "INSERT COIN" animation
- Arcade cabinet frame styling

✨ **Technical Features**
- High scores stored in localStorage
- Responsive Canvas rendering (scales to 80vmin)
- Game loop with requestAnimationFrame
- Physics-based gameplay (gravity, collision, etc.)
- Pause/Resume functionality
- Difficulty progression and levels

## Project Structure

```
src/
├── App.jsx                    # Router setup
├── main.jsx                   # Entry point
├── pages/
│   ├── Home.jsx              # Game selection grid
│   ├── GamePage.jsx          # Game loader
│   └── About.jsx             # Game descriptions & credits
├── games/
│   ├── PongGame.jsx
│   ├── SnakeGame.jsx
│   ├── BreakoutGame.jsx
│   ├── SpaceRaceGame.jsx
│   ├── SpaceInvadersGame.jsx
│   └── AsteroidsGame.jsx
├── components/
│   ├── GameCard.jsx          # Game selection card
│   ├── HUD.jsx               # Score/Lives display
│   └── CabinetFrame.jsx      # Arcade cabinet wrapper
├── utils/
│   ├── highScores.js         # localStorage management
│   └── gameData.js           # Game metadata
└── styles/
    ├── global.css            # Base styling & theme
    └── retro.css             # Animations & effects
```

## Installation & Running

```bash
# Install dependencies (already done)
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs at **http://localhost:5173/**

## Controls

**Universal:**
- `P` - Pause/Resume
- `R` - Restart/Reset game
- `SPACE` - Action/Shoot/Thrust
- `Arrow Keys` or `WASD` - Movement

**Per-Game:**
Each game displays a controls legend. Press `P` while playing to reference the help.

## Architecture Highlights

### Game Loop Pattern
Every game follows this React+Canvas pattern:
```jsx
const gameStateRef = useRef({
  // Plain JS object for performance
  // No React state for game data
});

useEffect(() => {
  // Set up keyboard listeners
}, []);

useEffect(() => {
  // Game loop with requestAnimationFrame
  const gameLoop = () => {
    // Update game state
    // Draw canvas
    animationId = requestAnimationFrame(gameLoop);
  };
  gameLoop();
  return () => cancelAnimationFrame(animationId);
}, [isPaused, gameOver]);
```

### Canvas & Physics
- All rendering is 100% canvas-based
- Pixel-perfect collision detection
- Physics simulation (gravity, velocity, thrust)
- Screen wrapping (Asteroids)
- AI enemies (Pong CPU, Space Invaders)

### High Scores
Scores are persisted via localStorage with game IDs:
```javascript
localStorage.setItem(`arcade_hiscore_${gameId}`, score);
```

## Styling System

### Retro CSS Animations
Located in `src/styles/retro.css`:
- `scanlines` - CRT monitor effect (8s repeating)
- `blink` - "INSERT COIN" text (1s)
- `glow-pulse` - Neon text shadow (2s)
- `float` - Subtle floating animation (3s)
- `spin` - Loading spinner

### Color Scheme
- **Green:** `#39ff14` (primary accent - buttons, UI)
- **Cyan:** `#00f5ff` (secondary - status displays)
- **Magenta:** `#ff00ff` (tertiary - alerts, headers)
- **Background:** `#0a0a0f` (near-black canvas)

### Cabinet Frame
Each game renders inside a styled arcade cabinet with:
- 3px border in accent color
- CRT glow shadow effect
- Scanline overlay via `::before` pseudo-element
- Responsive sizing (max 80vmin)
- Pixel-perfect rendering (`image-rendering: pixelated`)

## Performance Considerations

1. **Game State**: Stored in `useRef()`, not React state, to avoid re-renders during game loop
2. **React State**: Only score, lives, gameOver, isPaused trigger UI updates
3. **Canvas**: Pre-sized at initialization to avoid layout thrashing
4. **requestAnimationFrame**: Synced to screen refresh rate (60fps target)
5. **Collision**: Simple AABB (axis-aligned bounding box) detection for speed

## Responsive Canvas Scaling

Canvas automatically scales based on viewport:
```css
canvas {
  width: 100%;
  max-width: 80vmin;
  height: auto;
  aspect-ratio: 1; /* or game-specific ratio */
  image-rendering: pixelated; /* Crisp pixels, no blur */
}
```

Works equally well on:
- Desktop (16:9, 4:3)
- Tablet (landscape & portrait)
- Mobile (portrait)

## Browser Compatibility

**Requires:**
- ES6+ JavaScript
- HTML5 Canvas 2D Context
- localStorage API
- requestAnimationFrame
- CSS Grid & Flexbox

**Tested on:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Game Design Breakdown

### Pong
- **Setting:** Tennis court
- **Mechanics:** Two-player vs CPU, paddle collision physics
- **Scoring:** First to 11 points wins
- **Difficulty:** CPU AI improves slightly each point

### Snake
- **Setting:** Grid playfield
- **Mechanics:** Continuous movement, food collection, self-collision
- **Scoring:** +10 points per food
- **Difficulty:** Speed increases with score (every 50 points = +1 level)

### Breakout
- **Setting:** Brick grid
- **Mechanics:** Ball physics, paddle-dependent bounce angles
- **Scoring:** +10 per brick
- **Difficulty:** Each level resets with more challenging brick layouts

### Space Race
- **Setting:** Scrolling lanes
- **Mechanics:** Lane switching, obstacle dodging
- **Scoring:** +1 per frame, +50 for spacing achievements
- **Difficulty:** Speed & spawn rate increase per level

### Space Invaders
- **Setting:** Fixed playfield with descending enemies
- **Mechanics:** Enemy grid movement, player fire, enemy fire
- **Scoring:** +10 per small enemy, +50 per large
- **Difficulty:** Enemies accelerate, spawn rate increases per level

### Asteroids
- **Setting:** Wraparound space
- **Mechanics:** Vector ship, thrust physics, screen wrapping
- **Scoring:** +100 large, +50 medium, +25 small
- **Difficulty:** More asteroids per level, faster movement

## Development Workflow

### Adding a New Game

1. **Create component** at `src/games/YourGameGame.jsx`:
```jsx
import { useState, useEffect, useRef } from 'react';
import HUD from '../components/HUD';
import CabinetFrame from '../components/CabinetFrame';
import { setHighScore } from '../utils/highScores';

export default function YourGameGame({ gameId, accentColor }) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const gameStateRef = useRef({
    // game state here
  });

  // Setup & game loop...
  
  return (
    <div>
      <HUD score={score} />
      <CabinetFrame accentColor={accentColor}>
        <canvas ref={canvasRef} width={320} height={320} />
      </CabinetFrame>
      <div className="controls-legend">
        <strong>CONTROLS:</strong>
        <div className="control-row">
          <div>Your controls here</div>
        </div>
      </div>
    </div>
  );
}
```

2. **Register in game data** at `src/utils/gameData.js`:
```javascript
{
  id: 'your-game',
  name: 'YOUR GAME',
  year: 1982,
  description: 'Brief description.',
  icon: '🎮',
  color: '#39ff14'
}
```

3. **Import in GamePage** at `src/pages/GamePage.jsx`:
```javascript
import YourGameGame from '../games/YourGameGame';

const gameComponents = {
  // ...existing games...
  'your-game': YourGameGame
};
```

### Customizing the Theme

Edit `src/styles/global.css`:
```css
/* Change primary neon color */
body {
  color: #00ff00; /* was #39ff14 */
}

button {
  border-color: #00ff00;
}
```

Edit `src/styles/retro.css` to modify:
- Animation speeds & effects
- Shadow/glow intensities
- Scanline density
- Cabinet frame styling

## Troubleshooting

**Game not loading?**
- Check browser console for errors (F12)
- Verify gameId matches in gameData.js and GamePage.jsx
- Clear localStorage if high scores are corrupted

**Canvas blurry on high DPI?**
- The `image-rendering: pixelated` CSS should handle it
- Ensure canvas size is integer dimensions

**Keyboard input laggy?**
- Check for event listener conflicts
- Verify keydown/keyup cleanup in useEffect return
- Reduce game complexity if needed

**High scores not persisting?**
- Ensure localStorage is enabled
- Check browser dev tools Application/Storage tab
- Look for localStorage quota errors in console

## Credits

- **Font:** Press Start 2P by Cody "CodeMan38" Boisclair
- **Framework:** React 18+ with React Router v6
- **Build Tool:** Vite 8
- **All games:** Faithful recreations of arcade classics

## License

Created for educational & entertainment purposes. Classic arcade game designs are public domain and represent gaming history.

---

**Ready to play?** 

🚀 Run `npm run dev` and visit **http://localhost:5173/**

🕹️ **INSERT COIN** 🕹️
