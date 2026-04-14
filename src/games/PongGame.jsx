import { useState, useEffect, useRef } from 'react';
import HUD from '../components/HUD';
import CabinetFrame from '../components/CabinetFrame';
import { getHighScore, setHighScore } from '../utils/highScores';

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 400;
const PADDLE_WIDTH = 10;
const PADDLE_HEIGHT = 80;
const BALL_SIZE = 8;
const PADDLE_SPEED = 6;
const BALL_SPEED = 3; // Slowed down from 5

export default function PongGame({ gameId, accentColor }) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState({ player1: 0, player2: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [gameState, setGameState] = useState(null);
  const gameStateRef = useRef({
    player1: { y: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2, score: 0 },
    player2: { y: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2, score: 0 },
    ball: { x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2, vx: BALL_SPEED, vy: BALL_SPEED },
    keys: {}
  });

  // Initialize game
  useEffect(() => {
    gameStateRef.current = {
      player1: { y: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2, score: 0 },
      player2: { y: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2, score: 0 },
      ball: { x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2, vx: BALL_SPEED, vy: BALL_SPEED },
      keys: {}
    };

    const handleKeyDown = (e) => {
      gameStateRef.current.keys[e.key.toLowerCase()] = true;
      if (e.key === ' ') setIsPaused(p => !p);
      if (e.key.toLowerCase() === 'r') {
        setGameOver(false);
        gameStateRef.current = {
          player1: { y: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2, score: 0 },
          player2: { y: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2, score: 0 },
          ball: { x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2, vx: BALL_SPEED, vy: BALL_SPEED },
          keys: {}
        };
        setScore({ player1: 0, player2: 0 });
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
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;

    const gameLoop = () => {
      if (!isPaused && !gameOver) {
        const state = gameStateRef.current;

        // Update player 1 (WASD)
        if (gameStateRef.current.keys['w'] && state.player1.y > 0) {
          state.player1.y -= PADDLE_SPEED;
        }
        if (gameStateRef.current.keys['s'] && state.player1.y < CANVAS_HEIGHT - PADDLE_HEIGHT) {
          state.player1.y += PADDLE_SPEED;
        }

        // Update player 2 (Arrow Up/Down)
        if (gameStateRef.current.keys['arrowup'] && state.player2.y > 0) {
          state.player2.y -= PADDLE_SPEED;
        }
        if (gameStateRef.current.keys['arrowdown'] && state.player2.y < CANVAS_HEIGHT - PADDLE_HEIGHT) {
          state.player2.y += PADDLE_SPEED;
        }

        // Update ball
        state.ball.x += state.ball.vx;
        state.ball.y += state.ball.vy;

        // Ball collision with top/bottom
        if (state.ball.y - BALL_SIZE / 2 < 0 || state.ball.y + BALL_SIZE / 2 > CANVAS_HEIGHT) {
          state.ball.vy *= -1;
          state.ball.y = Math.max(BALL_SIZE / 2, Math.min(CANVAS_HEIGHT - BALL_SIZE / 2, state.ball.y));
        }

        // Ball collision with paddles
        if (
          state.ball.x - BALL_SIZE / 2 < 20 &&
          state.ball.y > state.player1.y &&
          state.ball.y < state.player1.y + PADDLE_HEIGHT
        ) {
          state.ball.vx = Math.abs(state.ball.vx);
          state.ball.x = 20 + BALL_SIZE / 2;
          state.ball.vy += (state.ball.y - (state.player1.y + PADDLE_HEIGHT / 2)) * 0.1;
        }

        if (
          state.ball.x + BALL_SIZE / 2 > CANVAS_WIDTH - 20 &&
          state.ball.y > state.player2.y &&
          state.ball.y < state.player2.y + PADDLE_HEIGHT
        ) {
          state.ball.vx = -Math.abs(state.ball.vx);
          state.ball.x = CANVAS_WIDTH - 20 - BALL_SIZE / 2;
          state.ball.vy += (state.ball.y - (state.player2.y + PADDLE_HEIGHT / 2)) * 0.1;
        }

        // Scoring
        if (state.ball.x < -50) {
          state.player2.score++;
          setScore({ player1: state.player1.score, player2: state.player2.score });
          if (state.player2.score >= 11) {
            setGameOver(true);
          } else {
            state.ball = { x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2, vx: BALL_SPEED * 1.05, vy: BALL_SPEED };
          }
        }

        if (state.ball.x > CANVAS_WIDTH + 50) {
          state.player1.score++;
          setScore({ player1: state.player1.score, player2: state.player2.score });
          if (state.player1.score >= 11) {
            setGameOver(true);
          } else {
            state.ball = { x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2, vx: -BALL_SPEED * 1.05, vy: BALL_SPEED };
          }
        }
      }

      // Draw
      ctx.fillStyle = '#0a0a0f';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Center line
      ctx.strokeStyle = '#39ff14';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(CANVAS_WIDTH / 2, 0);
      ctx.lineTo(CANVAS_WIDTH / 2, CANVAS_HEIGHT);
      ctx.stroke();
      ctx.setLineDash([]);

      // Paddles
      ctx.fillStyle = '#39ff14';
      ctx.fillRect(10, gameStateRef.current.player1.y, PADDLE_WIDTH, PADDLE_HEIGHT);
      ctx.fillStyle = '#ff00ff';
      ctx.fillRect(CANVAS_WIDTH - 20, gameStateRef.current.player2.y, PADDLE_WIDTH, PADDLE_HEIGHT);

      // Ball
      ctx.fillStyle = '#00f5ff';
      ctx.beginPath();
      ctx.arc(gameStateRef.current.ball.x, gameStateRef.current.ball.y, BALL_SIZE / 2, 0, Math.PI * 2);
      ctx.fill();

      animationId = requestAnimationFrame(gameLoop);
    };

    gameLoop();
    return () => cancelAnimationFrame(animationId);
  }, [isPaused, gameOver]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '16px' }}>
      <HUD score={score.player1 + ' - ' + score.player2} />

      <CabinetFrame accentColor={accentColor}>
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          style={{
            display: 'block',
            width: '100%',
            maxWidth: '80vmin',
            height: 'auto',
            aspectRatio: '2/1'
          }}
        />
      </CabinetFrame>

      {gameOver && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 className="modal-title" style={{ color: '#39ff14' }}>
              🎮 GAME OVER 🎮
            </h2>
            <p className="modal-text">
              Player {score.player1 > score.player2 ? '1' : '2'} WINS!
            </p>
            <div style={{ fontSize: '1.2em', marginBottom: '20px', color: '#00f5ff' }}>
              {score.player1} - {score.player2}
            </div>
            <div className="modal-buttons">
              <button onClick={() => window.location.reload()}>
                🔄 AGAIN
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="controls-legend">
        <strong>CONTROLS:</strong>
        <div className="control-row">
          <div>Player 1: W/S Move | Player 2: CPU AI</div>
          <div>P: Pause | R: Restart | First to 11 wins</div>
        </div>
      </div>
    </div>
  );
}
