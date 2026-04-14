# 🕹️ GameBoii — Retro Arcade Gaming Platform

> A neon-themed, cyberpunk-inspired arcade built with **React 19**, **Vite**, and **HTML5 Canvas**. Six classic arcade games recreated from scratch — no game libraries, no CSS frameworks, just pure vanilla JavaScript and canvas rendering inside a virtual arcade cabinet UI.

---

## 📋 Table of Contents

- [Abstract](#-abstract)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Project Structure](#-project-structure)
- [Games Included](#-games-included)
- [Architecture](#-architecture)
- [Installation & Running](#-installation--running)
- [Controls](#-controls)
- [GitHub / Live Demo](#-github--live-demo)
- [Societal Outcome](#-societal-outcome)
- [Future Scope](#-future-scope)
- [References](#-references)

---

## 📄 Abstract

**GameBoii** is a browser-based retro arcade gaming platform that recreates six iconic arcade games inside a virtual arcade cabinet interface. Built entirely with React 19 and HTML5 Canvas — without any external game engines or UI frameworks — the project demonstrates advanced JavaScript application architecture, physics simulation, real-time rendering via `requestAnimationFrame`, and performance-conscious state management using React refs.

The platform presents games inside a stylized neon cyberpunk arcade cabinet, complete with CRT scanline overlays, blinking "INSERT COIN" animations, and neon glow effects. High scores are persisted using the browser's `localStorage` API, and all games feature pause/resume, restart, and level progression mechanics.

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | ^19.2.4 | UI component framework |
| React Router DOM | ^7.14.0 | Client-side routing |
| Vite | ^8.0.4 | Build tool & dev server |
| HTML5 Canvas 2D API | — | Game rendering engine |
| Vanilla CSS | — | Custom styling & animations |
| localStorage API | — | High score persistence |
| Press Start 2P (Google Fonts) | — | Retro pixel typography |
| ESLint | ^9.39.4 | Code linting |

---

## ✨ Features

### 🎮 Six Classic Arcade Games
- **Pong** — Two-paddle vs CPU with physics-based ball deflection
- **Snake** — Grid-based movement with food collection and self-collision
- **Breakout** — Brick-breaker with angle-dependent paddle physics
- **Space Race** — Scrolling lane-dodge obstacle game
- **Space Invaders** — Enemy grid shooter with player and enemy fire
- **Asteroids** — Vector ship with thrust physics and screen wrapping

### 🌟 Retro Aesthetic
- Neon color palette: `#39ff14` (green), `#00f5ff` (cyan), `#ff00ff` (magenta)
- CRT scanline overlay effect via CSS pseudo-elements
- Glow, shadow, and pulse animations
- Arcade cabinet wood frame with screen bezel rendering
- "Press Start 2P" pixel font throughout
- Blinking "INSERT COIN" marquee animation

### ⚙️ Technical
- High scores persisted in `localStorage`
- Responsive Canvas scaling (up to `80vmin`)
- 60fps game loop using `requestAnimationFrame`
- Physics: gravity, velocity, thrust, AABB collision detection
- Pause/Resume functionality per game
- Keyboard navigation for game selection carousel

---

## 📁 Project Structure

```
bow bow/
├── index.html                  # App entry point
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies & scripts
├── src/
│   ├── main.jsx                # React root mount
│   ├── App.jsx                 # Router setup
│   ├── index.css               # Global resets
│   ├── App.css                 # App-level styles
│   ├── pages/
│   │   ├── Home.jsx            # Renders VirtualArcadeCabinet
│   │   ├── GamePage.jsx        # Individual game loader
│   │   └── About.jsx           # Game descriptions & credits
│   ├── components/
│   │   ├── VirtualArcadeCabinet.jsx  # Main cabinet UI & game carousel
│   │   ├── CabinetFrame.jsx          # Per-game arcade bezel wrapper
│   │   ├── HUD.jsx                   # Score/lives display
│   │   └── GameCard.jsx              # Game selection card
│   ├── games/
│   │   ├── PongGame.jsx
│   │   ├── SnakeGame.jsx
│   │   ├── BreakoutGame.jsx
│   │   ├── SpaceRaceGame.jsx
│   │   ├── SpaceInvadersGame.jsx
│   │   └── AsteroidsGame.jsx
│   ├── utils/
│   │   ├── gameData.js         # Game metadata (id, name, icon, color)
│   │   └── highScores.js       # localStorage read/write helpers
│   └── styles/
│       ├── global.css          # Base theme & layout
│       └── retro.css           # Keyframe animations & CRT effects
└── public/                     # Static assets
```

---

## 🎮 Games Included

| Game | Description | Scoring | Controls |
|---|---|---|---|
| **Pong** | Two-player vs CPU paddle game | First to 11 wins | W/S + Arrow Keys |
| **Snake** | Classic grid snake food collector | +10 per food | Arrow Keys / WASD |
| **Breakout** | Ball-and-paddle brick breaker | +10 per brick | Left/Right Arrows |
| **Space Race** | Scrolling obstacle lane dodger | +1/frame, +50 bonus | Left/Right Arrows |
| **Space Invaders** | Enemy grid shoot-em-up | +10 small, +50 large | Arrow Keys + Space |
| **Asteroids** | Vector ship with wrap-around physics | +100/+50/+25 per asteroid | Arrows + Space |

---

## 🏗️ Architecture

### Game Loop Pattern
Every game follows a consistent React + Canvas architecture:

```jsx
// Game state stored in refs — avoids React re-renders during game loop
const gameStateRef = useRef({ /* plain JS game data */ });

useEffect(() => {
  // Keyboard listeners
  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, []);

useEffect(() => {
  const ctx = canvasRef.current.getContext('2d');
  let animationId;

  const gameLoop = () => {
    // 1. Update physics & game state
    // 2. Draw canvas frame
    animationId = requestAnimationFrame(gameLoop);
  };

  gameLoop();
  return () => cancelAnimationFrame(animationId);
}, [isPaused, gameOver]);
```

### Performance Strategy
- **Game state** lives in `useRef` — zero React re-renders per frame
- **Score/lives/status** use `useState` — only UI-layer triggers re-render
- Canvas is pre-sized at init to prevent layout thrashing
- AABB (Axis-Aligned Bounding Box) collision for speed

### High Score Persistence
```javascript
// utils/highScores.js
localStorage.setItem(`arcade_hiscore_${gameId}`, score);
localStorage.getItem(`arcade_hiscore_${gameId}`);
```

### Cabinet UI
The `VirtualArcadeCabinet` component renders a virtual arcade machine:
- Wood-textured outer frame (`linear-gradient` brown tones, gold border)
- Black screen bezel with CRT glow shadow
- Game carousel with arrow navigation and dot indicators
- Control panel with "▶ Play" button and exit overlay

---

## 🚀 Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
# → Opens at http://localhost:5173/

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## ⌨️ Controls

| Key | Action |
|---|---|
| `Arrow Left / Right` | Navigate game selection carousel |
| `Enter` | Launch selected game |
| `Escape` | Exit game back to menu |
| `W / S` or `Arrow Up/Down` | Move paddles / snake / ship |
| `Space` | Shoot / thrust / pause |
| `P` | Pause / Resume |
| `R` | Restart game |

---

## 🔗 GitHub / Live Demo

- **GitHub Repository:** [https://github.com/Keerthivasakrishna/gameboii](https://github.com/Keerthivasakrishna/gameboii)
- **Live Demo:** Run `npm run dev` and visit `http://localhost:5173/`

---

## 🌍 Societal Outcome

GameBoii serves multiple positive societal purposes:

1. **Digital Preservation of Gaming History** — Faithfully recreates arcade classics from the 1970s–80s, keeping gaming culture accessible for new generations without requiring original hardware.
2. **Educational Tool** — Demonstrates core computer science concepts: game loops, physics simulation, collision detection, and event-driven programming — all viewable in browser developer tools.
3. **Accessible Entertainment** — Free, browser-based, and requiring no downloads or accounts — lowers the barrier to casual, nostalgic gaming.
4. **Open Source Learning Resource** — Clean, well-structured code teaches React patterns, Canvas API usage, and performance optimization to aspiring developers.
5. **Mental Well-being** — Casual arcade games are proven stress relievers; the platform provides screen-break entertainment without addictive monetization mechanics.

---

## 🔮 Future Scope

- [ ] **Multiplayer support** — WebSocket-based real-time two-player over network
- [ ] **Mobile touch controls** — On-screen D-pad and action buttons for phones
- [ ] **Sound effects & chiptune music** — Web Audio API synthesized retro sounds
- [ ] **Global leaderboard** — Backend API + cloud database for cross-player high scores
- [ ] **More games** — Pac-Man, Tetris, Frogger, Centipede
- [ ] **User accounts** — Save progress, unlock achievements, customize cabinet theme
- [ ] **Difficulty settings** — Easy / Medium / Hard per game
- [ ] **PWA support** — Installable offline-capable Progressive Web App

---

## 📚 References

### Web References
- React Documentation — https://react.dev
- React Router v7 Docs — https://reactrouter.com
- MDN Canvas API Guide — https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API
- MDN requestAnimationFrame — https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame
- MDN localStorage — https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- Vite Documentation — https://vitejs.dev/guide/
- Press Start 2P Font — https://fonts.google.com/specimen/Press+Start+2P
- CSS Animations Reference — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations

### Game Design References
- Original Pong (Atari, 1972)
- Original Snake (Nokia, 1998)
- Original Breakout (Atari, 1976)
- Original Space Invaders (Taito, 1978)
- Original Asteroids (Atari, 1979)
- Original Space Race (Atari, 1973)

---

## 👤 Credits

| Role | Detail |
|---|---|
| **Developer** | Keerthivasakrishna |
| **Framework** | React 19 + React Router v7 |
| **Build Tool** | Vite 8 |
| **Font** | Press Start 2P by Cody "CodeMan38" Boisclair |
| **All Game Logic** | Original implementations — no game engine used |

---

*Created for educational & entertainment purposes. Classic arcade game designs are part of gaming history and public cultural heritage.*

🕹️ **INSERT COIN** 🕹️
