import { useState, useEffect, useRef } from 'react';
import HUD from '../components/HUD';
import CabinetFrame from '../components/CabinetFrame';
import { getHighScore, setHighScore } from '../utils/highScores';

const CANVAS_WIDTH = 360;
const CANVAS_HEIGHT = 360;
const GRID_SIZE = 18; // Smaller tiles (20px each instead of 32px)
const TILE_SIZE = CANVAS_WIDTH / GRID_SIZE;
const INITIAL_SPEED = 100; // ms

export default function SnakeGame({ gameId, accentColor }) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [level, setLevel] = useState(1);

  const gameStateRef = useRef({
    snake: [
      { x: 5, y: 5 },
      { x: 4, y: 5 },
      { x: 3, y: 5 }
    ],
    food: { x: 15, y: 5 },
    direction: { x: 1, y: 0 },
    nextDirection: { x: 1, y: 0 },
    score: 0,
    level: 1
  });

  // Initialize
  useEffect(() => {
    const handleKeyDown = (e) => {
      const state = gameStateRef.current;
      const key = e.key.toLowerCase();

      switch (key) {
        case 'arrowup':
        case 'w':
          if (state.direction.y === 0) state.nextDirection = { x: 0, y: -1 };
          break;
        case 'arrowdown':
        case 's':
          if (state.direction.y === 0) state.nextDirection = { x: 0, y: 1 };
          break;
        case 'arrowleft':
        case 'a':
          if (state.direction.x === 0) state.nextDirection = { x: -1, y: 0 };
          break;
        case 'arrowright':
        case 'd':
          if (state.direction.x === 0) state.nextDirection = { x: 1, y: 0 };
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
        case 'r':
          setGameOver(false);
          gameStateRef.current = {
            snake: [
              { x: 5, y: 5 },
              { x: 4, y: 5 },
              { x: 3, y: 5 }
            ],
            food: { x: 15, y: 5 },
            direction: { x: 1, y: 0 },
            nextDirection: { x: 1, y: 0 },
            score: 0,
            level: 1
          };
          setScore(0);
          setLevel(1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isPaused || gameOver) return;

    const ctx = canvas.getContext('2d');
    const speed = Math.max(50, INITIAL_SPEED - gameStateRef.current.level * 5);
    let lastUpdate = Date.now();
    let animationId;

    const gameLoop = () => {
      const now = Date.now();
      if (now - lastUpdate > speed) {
        const state = gameStateRef.current;
        state.direction = state.nextDirection;

        // Move snake
        const head = {
          x: (state.snake[0].x + state.direction.x + GRID_SIZE) % GRID_SIZE,
          y: (state.snake[0].y + state.direction.y + GRID_SIZE) % GRID_SIZE
        };

        // Check self collision
        if (state.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
          setGameOver(true);
          setHighScore(gameId, state.score);
          return;
        }

        state.snake.unshift(head);

        // Check food collision
        if (head.x === state.food.x && head.y === state.food.y) {
          state.score += 10;
          setScore(state.score);
          setLevel(Math.floor(state.score / 50) + 1);
          state.level = Math.floor(state.score / 50) + 1;

          // Random new food
          state.food = {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE)
          };
        } else {
          state.snake.pop();
        }

        lastUpdate = now;
      }

      // Draw
      ctx.fillStyle = '#0a0a0f';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Grid (optional, for visual aid)
      ctx.strokeStyle = '#1a1a2e';
      ctx.lineWidth = 0.5;
      for (let i = 0; i <= GRID_SIZE; i++) {
        const pos = i * TILE_SIZE;
        ctx.beginPath();
        ctx.moveTo(pos, 0);
        ctx.lineTo(pos, CANVAS_HEIGHT);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, pos);
        ctx.lineTo(CANVAS_WIDTH, pos);
        ctx.stroke();
      }

      // Draw snake
      gameStateRef.current.snake.forEach((segment, index) => {
        if (index === 0) {
          ctx.fillStyle = '#00f5ff';
        } else {
          ctx.fillStyle = '#39ff14';
        }
        ctx.fillRect(segment.x * TILE_SIZE + 1, segment.y * TILE_SIZE + 1, TILE_SIZE - 2, TILE_SIZE - 2);
      });

      // Draw food (apple)
      ctx.fillStyle = '#ff4444';
      ctx.beginPath();
      ctx.arc(
        gameStateRef.current.food.x * TILE_SIZE + TILE_SIZE / 2,
        gameStateRef.current.food.y * TILE_SIZE + TILE_SIZE / 2,
        TILE_SIZE / 2.5,
        0,
        Math.PI * 2
      );
      ctx.fill();
      
      // Apple shine
      ctx.fillStyle = '#ff8888';
      ctx.beginPath();
      ctx.arc(
        gameStateRef.current.food.x * TILE_SIZE + TILE_SIZE / 3,
        gameStateRef.current.food.y * TILE_SIZE + TILE_SIZE / 3,
        TILE_SIZE / 5,
        0,
        Math.PI * 2
      );
      ctx.fill();

      animationId = requestAnimationFrame(gameLoop);
    };

    gameLoop();
    return () => cancelAnimationFrame(animationId);
  }, [gameId, isPaused, gameOver]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '16px' }}>
      <HUD score={score} level={level} />

      <CabinetFrame accentColor={accentColor}>
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          style={{
            display: 'block',
            width: '100%',
            maxWidth: '60vmin',
            height: 'auto',
            aspectRatio: '1'
          }}
        />
      </CabinetFrame>

      {gameOver && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 className="modal-title">🐍 GAME OVER 🐍</h2>
            <p className="modal-text">Final Score</p>
            <div style={{ fontSize: '1.5em', marginBottom: '20px', color: '#39ff14' }}>
              {score}
            </div>
            <div className="modal-buttons">
              <button onClick={() => window.location.reload()}>🔄 AGAIN</button>
            </div>
          </div>
        </div>
      )}

      <div className="controls-legend">
        <strong>CONTROLS:</strong>
        <div className="control-row">
          <div>Arrow Keys or WASD: Move</div>
          <div>P: Pause | R: Restart | Speed increases with score</div>
        </div>
      </div>
    </div>
  );
}
