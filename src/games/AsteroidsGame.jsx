import { useState, useEffect, useRef } from 'react';
import HUD from '../components/HUD';
import CabinetFrame from '../components/CabinetFrame';
import { setHighScore } from '../utils/highScores';

const CANVAS_WIDTH = 400;
const CANVAS_HEIGHT = 400;

export default function AsteroidsGame({ gameId, accentColor }) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [level, setLevel] = useState(1);

  const gameStateRef = useRef({
    ship: {
      x: CANVAS_WIDTH / 2,
      y: CANVAS_HEIGHT / 2,
      vx: 0,
      vy: 0,
      angle: 0,
      radius: 10
    },
    asteroids: [],
    bullets: [],
    score: 0,
    lives: 3,
    level: 1,
    keys: {},
    keyFrames: {},
    invulnerableFrames: 120
  });

  const createAsteroids = (count = 3) => {
    const asteroids = [];
    for (let i = 0; i < count; i++) {
      asteroids.push({
        x: Math.random() * CANVAS_WIDTH,
        y: Math.random() * CANVAS_HEIGHT,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        size: 2,
        angle: Math.random() * Math.PI * 2,
        angularVel: (Math.random() - 0.5) * 0.2
      });
    }
    return asteroids;
  };

  useEffect(() => {
    gameStateRef.current.asteroids = createAsteroids(3);

    const handleKeyDown = (e) => {
      const state = gameStateRef.current;
      const key = e.key.toLowerCase();
      if (!state.keys[key]) {
        state.keyFrames[key] = 0;
      }
      state.keys[key] = true;

      if (key === ' ') {
        e.preventDefault();
        state.bullets.push({
          x: state.ship.x + Math.cos(state.ship.angle) * state.ship.radius,
          y: state.ship.y + Math.sin(state.ship.angle) * state.ship.radius,
          vx: Math.cos(state.ship.angle) * 5 + state.ship.vx,
          vy: Math.sin(state.ship.angle) * 5 + state.ship.vy,
          life: 60
        });
      }
      if (key === 'p') {
        setIsPaused(p => !p);
      }
      if (key === 'r') {
        setGameOver(false);
        gameStateRef.current = {
          ship: {
            x: CANVAS_WIDTH / 2,
            y: CANVAS_HEIGHT / 2,
            vx: 0,
            vy: 0,
            angle: 0,
            radius: 10
          },
          asteroids: createAsteroids(3),
          bullets: [],
          score: 0,
          lives: 3,
          level: 1,
          keys: {},
          keyFrames: {},
          invulnerableFrames: 120
        };
        setScore(0);
        setLives(3);
        setLevel(1);
      }
    };

    const handleKeyUp = (e) => {
      gameStateRef.current.keys[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isPaused || gameOver) return;

    const ctx = canvas.getContext('2d');
    let animationId;

    const gameLoop = () => {
      const state = gameStateRef.current;

      // Update key frame counters
      Object.keys(state.keys).forEach(key => {
        if (state.keys[key]) {
          state.keyFrames[key] = (state.keyFrames[key] || 0) + 1;
        } else {
          state.keyFrames[key] = 0;
        }
      });

      // Update ship with momentum-based movement
      if (state.keys['arrowleft'] || state.keys['a']) state.ship.angle -= 0.15;
      if (state.keys['arrowright'] || state.keys['d']) state.ship.angle += 0.15;
      if (state.keys['arrowup'] || state.keys['w']) {
        const acceleration = state.keyFrames['arrowup'] || state.keyFrames['w'] > 10 ? 0.8 : 0.3;
        state.ship.vx += Math.cos(state.ship.angle) * acceleration;
        state.ship.vy += Math.sin(state.ship.angle) * acceleration;
      }

      // Apply friction
      state.ship.vx *= 0.99;
      state.ship.vy *= 0.99;

      // Update ship position (screen wrapping)
      state.ship.x += state.ship.vx;
      state.ship.y += state.ship.vy;
      if (state.ship.x < 0) state.ship.x = CANVAS_WIDTH;
      if (state.ship.x > CANVAS_WIDTH) state.ship.x = 0;
      if (state.ship.y < 0) state.ship.y = CANVAS_HEIGHT;
      if (state.ship.y > CANVAS_HEIGHT) state.ship.y = 0;

      // Update bullets
      state.bullets = state.bullets.filter(b => {
        b.x += b.vx;
        b.y += b.vy;
        b.life--;
        return b.life > 0 && b.x > 0 && b.x < CANVAS_WIDTH && b.y > 0 && b.y < CANVAS_HEIGHT;
      });

      // Update asteroids
      state.asteroids.forEach(ast => {
        ast.x += ast.vx;
        ast.y += ast.vy;
        ast.angle += ast.angularVel;
        // Screen wrapping
        if (ast.x < 0) ast.x = CANVAS_WIDTH;
        if (ast.x > CANVAS_WIDTH) ast.x = 0;
        if (ast.y < 0) ast.y = CANVAS_HEIGHT;
        if (ast.y > CANVAS_HEIGHT) ast.y = 0;
      });

      // Collision detection: bullets vs asteroids
      for (let i = state.bullets.length - 1; i >= 0; i--) {
        for (let j = state.asteroids.length - 1; j >= 0; j--) {
          const bullet = state.bullets[i];
          const asteroid = state.asteroids[j];
          const distance = Math.hypot(bullet.x - asteroid.x, bullet.y - asteroid.y);
          if (distance < asteroid.size * 10) {
            state.bullets.splice(i, 1);
            state.asteroids.splice(j, 1);

            const points = (4 - asteroid.size) * 100;
            state.score += points;
            setScore(state.score);

            // Create smaller asteroids
            if (asteroid.size > 1) {
              for (let k = 0; k < 2; k++) {
                state.asteroids.push({
                  x: asteroid.x + (Math.random() - 0.5) * 20,
                  y: asteroid.y + (Math.random() - 0.5) * 20,
                  vx: (Math.random() - 0.5) * 3,
                  vy: (Math.random() - 0.5) * 3,
                  size: asteroid.size - 1,
                  angle: Math.random() * Math.PI * 2,
                  angularVel: (Math.random() - 0.5) * 0.3
                });
              }
            }
            break;
          }
        }
      }

      // Collision detection: ship vs asteroids
      if (state.invulnerableFrames <= 0) {
        state.asteroids.forEach(asteroid => {
          const distance = Math.hypot(state.ship.x - asteroid.x, state.ship.y - asteroid.y);
          if (distance < state.ship.radius + asteroid.size * 10) {
            state.lives--;
            setLives(state.lives);
            if (state.lives <= 0) {
              setGameOver(true);
              setHighScore(gameId, state.score);
            } else {
              state.ship.x = CANVAS_WIDTH / 2;
              state.ship.y = CANVAS_HEIGHT / 2;
              state.ship.vx = 0;
              state.ship.vy = 0;
              state.invulnerableFrames = 120;
            }
          }
        });
      } else {
        state.invulnerableFrames--;
      }

      // New level when all asteroids destroyed
      if (state.asteroids.length === 0) {
        state.level++;
        setLevel(state.level);
        state.asteroids = createAsteroids(3 + state.level);
      }

      // Draw
      ctx.fillStyle = '#0a0a0f';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Draw asteroids
      ctx.strokeStyle = '#00f5ff';
      ctx.lineWidth = 2;
      state.asteroids.forEach(ast => {
        ctx.save();
        ctx.translate(ast.x, ast.y);
        ctx.rotate(ast.angle);
        ctx.beginPath();
        ctx.moveTo(ast.size * 10, 0);
        for (let i = 0; i < 8; i++) {
          const angle = (i / 8) * Math.PI * 2;
          const x = Math.cos(angle) * ast.size * 10;
          const y = Math.sin(angle) * ast.size * 10;
          ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      });

      // Draw ship (invulnerability blink)
      if (state.invulnerableFrames <= 0 || state.invulnerableFrames % 20 < 10) {
        ctx.save();
        ctx.translate(state.ship.x, state.ship.y);
        ctx.rotate(state.ship.angle);
        ctx.strokeStyle = '#39ff14';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(state.ship.radius, 0);
        ctx.lineTo(-state.ship.radius, -state.ship.radius * 0.8);
        ctx.lineTo(-state.ship.radius * 0.5, 0);
        ctx.lineTo(-state.ship.radius, state.ship.radius * 0.8);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }

      // Draw bullets
      ctx.fillStyle = '#ff00ff';
      state.bullets.forEach(bullet => {
        ctx.beginPath();
        ctx.arc(bullet.x, bullet.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      animationId = requestAnimationFrame(gameLoop);
    };

    gameLoop();
    return () => cancelAnimationFrame(animationId);
  }, [gameId, isPaused, gameOver]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '16px' }}>
      <HUD score={score} lives={lives} level={level} />

      <CabinetFrame accentColor={accentColor}>
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          style={{
            display: 'block',
            width: '100%',
            maxWidth: '70vmin',
            height: 'auto',
            aspectRatio: '1'
          }}
        />
      </CabinetFrame>

      {gameOver && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 className="modal-title">DESTROYED!</h2>
            <p className="modal-text">Final Score: {score}</p>
            <div className="modal-buttons">
              <button onClick={() => window.location.reload()}>🔄 AGAIN</button>
            </div>
          </div>
        </div>
      )}

      <div className="controls-legend">
        <strong>CONTROLS:</strong>
        <div className="control-row">
          <div>Arrow Keys: Rotate | W/Up: Thrust | Space: Shoot</div>
          <div>P: Pause | R: Restart | Screen wrapping enabled</div>
        </div>
      </div>
    </div>
  );
}
