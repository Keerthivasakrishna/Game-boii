import { useState, useEffect, useRef } from 'react';
import HUD from '../components/HUD';
import CabinetFrame from '../components/CabinetFrame';
import { setHighScore } from '../utils/highScores';

const CANVAS_WIDTH = 480;
const CANVAS_HEIGHT = 320;
const PADDLE_WIDTH = 60;
const PADDLE_HEIGHT = 10;
const BALL_SIZE = 6;
const BRICK_ROWS = 3;
const BRICK_COLS = 6;
const BRICK_WIDTH = CANVAS_WIDTH / BRICK_COLS;
const BRICK_HEIGHT = 20;
const BALL_SPEED = 2.5; // Slowed down from 4

export default function BreakoutGame({ gameId, accentColor }) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [won, setWon] = useState(false);

  const gameStateRef = useRef({
    paddle: { x: CANVAS_WIDTH / 2 - PADDLE_WIDTH / 2, y: CANVAS_HEIGHT - 30 },
    ball: { x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT - 50, vx: BALL_SPEED, vy: -BALL_SPEED },
    bricks: [],
    score: 0,
    lives: 3,
    ballLaunched: false,
    keys: {}
  });

  // Initialize bricks
  const initBricks = () => {
    const bricks = [];
    const colors = ['#39ff14', '#00f5ff', '#ff00ff'];
    for (let row = 0; row < BRICK_ROWS; row++) {
      for (let col = 0; col < BRICK_COLS; col++) {
        bricks.push({
          x: col * BRICK_WIDTH,
          y: 40 + row * BRICK_HEIGHT,
          width: BRICK_WIDTH,
          height: BRICK_HEIGHT,
          active: true,
          color: colors[row]
        });
      }
    }
    return bricks;
  };

  useEffect(() => {
    gameStateRef.current.bricks = initBricks();

    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();
      const state = gameStateRef.current;
      state.keys[key] = true;

      if (key === ' ') {
        e.preventDefault();
        if (!state.ballLaunched) {
          state.ballLaunched = true;
          state.ball.vx = BALL_SPEED;
        }
        setIsPaused(p => !p);
      }
      if (key === 'r') {
        setGameOver(false);
        setWon(false);
        setScore(0);
        setLives(3);
        gameStateRef.current = {
          paddle: { x: CANVAS_WIDTH / 2 - PADDLE_WIDTH / 2, y: CANVAS_HEIGHT - 30 },
          ball: { x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT - 50, vx: BALL_SPEED, vy: -BALL_SPEED },
          bricks: initBricks(),
          score: 0,
          lives: 3,
          ballLaunched: false,
          keys: {}
        };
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
    if (!canvas || isPaused || gameOver || won) return;

    const ctx = canvas.getContext('2d');
    let animationId;

    const gameLoop = () => {
      const state = gameStateRef.current;

      // Continuous paddle movement
      const PADDLE_SPEED = 6;
      if (state.keys['arrowleft'] || state.keys['a']) {
        state.paddle.x = Math.max(0, state.paddle.x - PADDLE_SPEED);
      }
      if (state.keys['arrowright'] || state.keys['d']) {
        state.paddle.x = Math.min(CANVAS_WIDTH - PADDLE_WIDTH, state.paddle.x + PADDLE_SPEED);
      }

      if (state.ballLaunched) {
        // Update ball
        state.ball.x += state.ball.vx;
        state.ball.y += state.ball.vy;

        // Ball collision with walls
        if (state.ball.x - BALL_SIZE < 0 || state.ball.x + BALL_SIZE > CANVAS_WIDTH) {
          state.ball.vx *= -1;
          state.ball.x = Math.max(BALL_SIZE, Math.min(CANVAS_WIDTH - BALL_SIZE, state.ball.x));
        }

        if (state.ball.y - BALL_SIZE < 0) {
          state.ball.vy *= -1;
          state.ball.y = BALL_SIZE;
        }

        // Ball collision with paddle
        if (
          state.ball.y + BALL_SIZE > state.paddle.y &&
          state.ball.x > state.paddle.x &&
          state.ball.x < state.paddle.x + PADDLE_WIDTH &&
          state.ball.vy > 0
        ) {
          state.ball.vy = -Math.abs(state.ball.vy);
          const hitPos = (state.ball.x - state.paddle.x) / PADDLE_WIDTH;
          state.ball.vx = (hitPos - 0.5) * 8;
        }

        // Ball collision with bricks
        state.bricks.forEach(brick => {
          if (brick.active) {
            if (
              state.ball.x + BALL_SIZE > brick.x &&
              state.ball.x - BALL_SIZE < brick.x + brick.width &&
              state.ball.y + BALL_SIZE > brick.y &&
              state.ball.y - BALL_SIZE < brick.y + brick.height
            ) {
              brick.active = false;
              state.score += 10;
              setScore(state.score);
              state.ball.vy *= -1;
            }
          }
        });

        // Ball out of bounds
        if (state.ball.y > CANVAS_HEIGHT) {
          state.lives--;
          setLives(state.lives);
          if (state.lives <= 0) {
            setGameOver(true);
            setHighScore(gameId, state.score);
          } else {
            state.ball = { x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT - 50, vx: BALL_SPEED, vy: -BALL_SPEED };
            state.ballLaunched = false;
          }
        }

        // Check win condition
        if (state.bricks.every(b => !b.active)) {
          setWon(true);
          setHighScore(gameId, state.score);
        }
      } else {
        // Ball follows paddle before launch
        state.ball.x = state.paddle.x + PADDLE_WIDTH / 2;
      }

      // Draw
      ctx.fillStyle = '#0a0a0f';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Draw bricks
      state.bricks.forEach(brick => {
        if (brick.active) {
          ctx.fillStyle = brick.color;
          ctx.fillRect(brick.x, brick.y, brick.width - 1, brick.height - 1);
        }
      });

      // Draw paddle
      ctx.fillStyle = '#39ff14';
      ctx.fillRect(state.paddle.x, state.paddle.y, PADDLE_WIDTH, PADDLE_HEIGHT);

      // Draw ball
      ctx.fillStyle = '#ff00ff';
      ctx.beginPath();
      ctx.arc(state.ball.x, state.ball.y, BALL_SIZE, 0, Math.PI * 2);
      ctx.fill();

      // Launch indicator
      if (!state.ballLaunched) {
        ctx.fillStyle = 'rgba(255, 0, 255, 0.5)';
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        ctx.fillStyle = '#ff00ff';
        ctx.font = 'bold 16px Courier New';
        ctx.textAlign = 'center';
        ctx.fillText('Press SPACE', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
      }

      animationId = requestAnimationFrame(gameLoop);
    };

    gameLoop();
    return () => cancelAnimationFrame(animationId);
  }, [gameId, isPaused, gameOver, won]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '16px' }}>
      <HUD score={score} lives={lives} />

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
            aspectRatio: `${CANVAS_WIDTH}/${CANVAS_HEIGHT}`
          }}
        />
      </CabinetFrame>

      {gameOver && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 className="modal-title">GAME OVER</h2>
            <p className="modal-text">Final Score: {score}</p>
            <div className="modal-buttons">
              <button onClick={() => window.location.reload()}>🔄 AGAIN</button>
            </div>
          </div>
        </div>
      )}

      {won && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 className="modal-title" style={{ color: '#39ff14' }}>
              🎉 YOU WIN! 🎉
            </h2>
            <p className="modal-text">Score: {score}</p>
            <div className="modal-buttons">
              <button onClick={() => window.location.reload()}>🔄 NEXT LEVEL</button>
            </div>
          </div>
        </div>
      )}

      <div className="controls-legend">
        <strong>CONTROLS:</strong>
        <div className="control-row">
          <div>Arrow Keys or A/D: Move Paddle</div>
          <div>Space: Launch/Pause | R: Restart</div>
        </div>
      </div>
    </div>
  );
}
