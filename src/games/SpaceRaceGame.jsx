import { useState, useEffect, useRef } from 'react';
import HUD from '../components/HUD';
import CabinetFrame from '../components/CabinetFrame';
import { setHighScore } from '../utils/highScores';

const CANVAS_WIDTH = 320;
const CANVAS_HEIGHT = 400;
const LANES = 4;
const LANE_WIDTH = CANVAS_WIDTH / LANES;
const PLAYER_SIZE = 20;
const OBSTACLE_SIZE = 30;
const PLAYER_SPEED = 6;

export default function SpaceRaceGame({ gameId, accentColor }) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [level, setLevel] = useState(1);

  const gameStateRef = useRef({
    playerLane: 1,
    obstacles: [],
    score: 0,
    lives: 3,
    level: 1,
    scrollSpeed: 3,
    obstacleSpawnRate: 30,
    framesSinceLastObstacle: 0
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      const state = gameStateRef.current;
      const key = e.key.toLowerCase();

      if (key === 'arrowleft' || key === 'a') {
        state.playerLane = Math.max(0, state.playerLane - 1);
      }
      if (key === 'arrowright' || key === 'd') {
        state.playerLane = Math.min(LANES - 1, state.playerLane + 1);
      }
      if (key === ' ') {
        setIsPaused(p => !p);
      }
      if (key === 'r') {
        setGameOver(false);
        gameStateRef.current = {
          playerLane: 1,
          obstacles: [],
          score: 0,
          lives: 3,
          level: 1,
          scrollSpeed: 3,
          obstacleSpawnRate: 30,
          framesSinceLastObstacle: 0
        };
        setScore(0);
        setLives(3);
        setLevel(1);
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
    let animationId;

    const gameLoop = () => {
      const state = gameStateRef.current;

      // Update obstacles
      state.obstacles = state.obstacles.filter(obs => obs.y < CANVAS_HEIGHT);
      state.obstacles.forEach(obs => {
        obs.y += state.scrollSpeed;
      });

      // Spawn obstacles
      state.framesSinceLastObstacle++;
      if (state.framesSinceLastObstacle > state.obstacleSpawnRate) {
        const lane = Math.floor(Math.random() * LANES);
        state.obstacles.push({
          lane,
          x: lane * LANE_WIDTH + (LANE_WIDTH - OBSTACLE_SIZE) / 2,
          y: -OBSTACLE_SIZE
        });
        state.framesSinceLastObstacle = 0;
      }

      // Check collisions
      const playerX = state.playerLane * LANE_WIDTH + (LANE_WIDTH - PLAYER_SIZE) / 2;
      const playerY = CANVAS_HEIGHT - 50;

      state.obstacles.forEach((obs, index) => {
        if (
          playerX < obs.x + OBSTACLE_SIZE &&
          playerX + PLAYER_SIZE > obs.x &&
          playerY < obs.y + OBSTACLE_SIZE &&
          playerY + PLAYER_SIZE > obs.y
        ) {
          state.obstacles.splice(index, 1);
          state.lives--;
          setLives(state.lives);
          if (state.lives <= 0) {
            setGameOver(true);
            setHighScore(gameId, state.score);
          }
        }
      });

      // Score increases with time
      state.score += 1;
      setScore(Math.floor(state.score / 10));
      setLevel(Math.floor(state.score / 500) + 1);

      state.level = Math.floor(state.score / 500) + 1;
      state.scrollSpeed = 3 + state.level * 0.5;
      state.obstacleSpawnRate = Math.max(15, 30 - state.level * 2);

      // Draw
      ctx.fillStyle = '#0a0a0f';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Draw lanes
      ctx.strokeStyle = '#1a1a2e';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      for (let i = 1; i < LANES; i++) {
        const x = i * LANE_WIDTH;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_HEIGHT);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Draw obstacles
      ctx.fillStyle = '#ff00ff';
      state.obstacles.forEach(obs => {
        ctx.fillRect(obs.x, obs.y, OBSTACLE_SIZE, OBSTACLE_SIZE);
        // Inner detail
        ctx.fillStyle = '#ff006f';
        ctx.fillRect(obs.x + 5, obs.y + 5, OBSTACLE_SIZE - 10, OBSTACLE_SIZE - 10);
        ctx.fillStyle = '#ff00ff';
      });

      // Draw player
      ctx.fillStyle = '#39ff14';
      ctx.fillRect(playerX, playerY, PLAYER_SIZE, PLAYER_SIZE);
      // Windshield
      ctx.fillStyle = '#00f5ff';
      ctx.fillRect(playerX + 2, playerY + 2, PLAYER_SIZE - 4, PLAYER_SIZE - 10);

      animationId = requestAnimationFrame(gameLoop);
    };

    gameLoop();
    return () => cancelAnimationFrame(animationId);
  }, [gameId, isPaused, gameOver]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '16px' }}>
      <HUD score={Math.floor(score)} lives={lives} level={level} />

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
            aspectRatio: '4/5'
          }}
        />
      </CabinetFrame>

      {gameOver && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 className="modal-title">CRASH!</h2>
            <p className="modal-text">Final Score: {Math.floor(score)}</p>
            <div className="modal-buttons">
              <button onClick={() => window.location.reload()}>🔄 AGAIN</button>
            </div>
          </div>
        </div>
      )}

      <div className="controls-legend">
        <strong>CONTROLS:</strong>
        <div className="control-row">
          <div>Arrow Keys or A/D: Change Lane</div>
          <div>P: Pause | R: Restart | Dodge traffic!</div>
        </div>
      </div>
    </div>
  );
}
