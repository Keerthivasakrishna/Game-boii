import { useState, useEffect, useRef } from 'react';
import HUD from '../components/HUD';
import CabinetFrame from '../components/CabinetFrame';
import { setHighScore } from '../utils/highScores';

const CANVAS_WIDTH = 400;
const CANVAS_HEIGHT = 400;
const PLAYER_SIZE = 20;
const PLAYER_SPEED = 4;
const ENEMY_SIZE = 16;
const BULLET_SIZE = 3;

export default function SpaceInvadersGame({ gameId, accentColor }) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [level, setLevel] = useState(1);

  const gameStateRef = useRef({
    playerX: CANVAS_WIDTH / 2 - PLAYER_SIZE / 2,
    playerVX: 0,
    enemies: [],
    bullets: [],
    enemyBullets: [],
    score: 0,
    lives: 3,
    level: 1,
    enemyDirection: 1,
    enemySpeed: 1,
    frameCounter: 0,
    shootCounter: 0,
    keys: {},
    isImmune: false,
    immuneCounter: 0,
    immuneCooldown: 0
  });

  const initEnemies = (level) => {
    const enemies = [];
    const cols = 5;
    const rows = 2 + Math.floor(level / 2);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        enemies.push({
          x: 40 + col * 70,
          y: 20 + row * 50,
          active: true
        });
      }
    }
    return enemies;
  };

  useEffect(() => {
    gameStateRef.current.enemies = initEnemies(1);

    const handleKeyDown = (e) => {
      const state = gameStateRef.current;
      const key = e.key.toLowerCase();
      state.keys[key] = true;

      if (key === ' ') {
        e.preventDefault();
        if (state.immuneCooldown <= 0 && !state.isImmune) {
          state.isImmune = true;
          state.immuneCounter = 300;
          state.immuneCooldown = 1800;
        }
      }
      if (key === 'p') {
        setIsPaused(p => !p);
      }
      if (key === 'r') {
        setGameOver(false);
        gameStateRef.current = {
          playerX: CANVAS_WIDTH / 2 - PLAYER_SIZE / 2,
          playerVX: 0,
          enemies: initEnemies(1),
          bullets: [],
          enemyBullets: [],
          score: 0,
          lives: 3,
          level: 1,
          enemyDirection: 1,
          enemySpeed: 1,
          frameCounter: 0,
          shootCounter: 0,
          keys: {},
          isImmune: false,
          immuneCounter: 0,
          immuneCooldown: 0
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
      state.frameCounter++;

      // Update immunity
      if (state.isImmune) {
        state.immuneCounter--;
        if (state.immuneCounter <= 0) {
          state.isImmune = false;
        }
      }
      if (state.immuneCooldown > 0) {
        state.immuneCooldown--;
      }

      // Smooth player movement
      state.playerVX = 0;
      if (state.keys['arrowleft'] || state.keys['a']) {
        state.playerVX = -PLAYER_SPEED;
      }
      if (state.keys['arrowright'] || state.keys['d']) {
        state.playerVX = PLAYER_SPEED;
      }

      state.playerX += state.playerVX;
      state.playerX = Math.max(0, Math.min(CANVAS_WIDTH - PLAYER_SIZE, state.playerX));

      // Continuous shooting
      state.shootCounter++;
      if (state.shootCounter > 15) {
        state.bullets.push({
          x: state.playerX + PLAYER_SIZE / 2,
          y: CANVAS_HEIGHT - 40,
          active: true
        });
        state.shootCounter = 0;
      }

      // Move enemies
      let shouldChangeDirection = false;
      state.enemies.forEach(enemy => {
        if (enemy.active) {
          enemy.x += state.enemyDirection * state.enemySpeed;
          if (enemy.x < 5 || enemy.x + ENEMY_SIZE > CANVAS_WIDTH - 5) {
            shouldChangeDirection = true;
          }
        }
      });

      if (shouldChangeDirection) {
        state.enemyDirection *= -1;
        state.enemies.forEach(enemy => {
          if (enemy.active) {
            enemy.y += 15;
          }
        });
      }

      // Enemy shooting
      if (state.frameCounter % 20 === 0) {
        const activeEnemies = state.enemies.filter(e => e.active);
        if (activeEnemies.length > 0) {
          const randomEnemy = activeEnemies[Math.floor(Math.random() * activeEnemies.length)];
          state.enemyBullets.push({
            x: randomEnemy.x + ENEMY_SIZE / 2,
            y: randomEnemy.y + ENEMY_SIZE,
            active: true
          });
        }
      }

      // Update bullets
      state.bullets.forEach(bullet => {
        bullet.y -= 6;
        if (bullet.y < 0) bullet.active = false;

        // Check collision with enemies
        state.enemies.forEach(enemy => {
          if (enemy.active &&
              bullet.x > enemy.x && bullet.x < enemy.x + ENEMY_SIZE &&
              bullet.y > enemy.y && bullet.y < enemy.y + ENEMY_SIZE) {
            enemy.active = false;
            bullet.active = false;
            state.score += 10;
            setScore(state.score);
          }
        });
      });

      // Update enemy bullets
      state.enemyBullets.forEach(bullet => {
        bullet.y += 4;
        if (bullet.y > CANVAS_HEIGHT) bullet.active = false;

        // Check collision with player
        if (bullet.x > state.playerX && bullet.x < state.playerX + PLAYER_SIZE &&
            bullet.y > CANVAS_HEIGHT - 30 && bullet.y < CANVAS_HEIGHT) {
          if (!state.isImmune) {
            bullet.active = false;
            state.lives--;
            setLives(state.lives);
            if (state.lives <= 0) {
              setGameOver(true);
              setHighScore(gameId, state.score);
            }
          } else {
            bullet.active = false;
          }
        }
      });

      state.bullets = state.bullets.filter(b => b.active);
      state.enemyBullets = state.enemyBullets.filter(b => b.active);

      // Check if enemies reached bottom
      const maxEnemyY = Math.max(...state.enemies.filter(e => e.active).map(e => e.y), 0);
      if (maxEnemyY > CANVAS_HEIGHT - 80) {
        setGameOver(true);
        setHighScore(gameId, state.score);
      }

      // Check if all enemies defeated
      if (state.enemies.every(e => !e.active)) {
        state.level++;
        setLevel(state.level);
        gameStateRef.current.enemies = initEnemies(state.level);
        state.enemySpeed += 0.5;
      }

      // Draw
      ctx.fillStyle = '#0a0a0f';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Draw enemies
      state.enemies.forEach(enemy => {
        if (enemy.active) {
          ctx.fillStyle = '#00f5ff';
          ctx.fillRect(enemy.x, enemy.y, ENEMY_SIZE, ENEMY_SIZE);
          ctx.fillStyle = '#ff00ff';
          ctx.fillRect(enemy.x + 5, enemy.y + 5, ENEMY_SIZE - 10, ENEMY_SIZE - 10);
        }
      });

      // Draw player
      ctx.fillStyle = '#39ff14';
      ctx.beginPath();
      ctx.moveTo(state.playerX, CANVAS_HEIGHT - 10);
      ctx.lineTo(state.playerX - PLAYER_SIZE, CANVAS_HEIGHT);
      ctx.lineTo(state.playerX + PLAYER_SIZE, CANVAS_HEIGHT);
      ctx.closePath();
      ctx.fill();

      // Draw immunity shield
      if (state.isImmune) {
        ctx.strokeStyle = state.immuneCounter % 15 < 8 ? '#00ff00' : '#00aa00';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(state.playerX + PLAYER_SIZE / 2, CANVAS_HEIGHT - 5, PLAYER_SIZE + 5, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw cooldown indicator
      if (state.immuneCooldown > 0) {
        ctx.fillStyle = '#666666';
        const cooldownPercent = state.immuneCooldown / 1800;
        ctx.fillRect(CANVAS_WIDTH - 60, CANVAS_HEIGHT - 15, 50 * cooldownPercent, 10);
        ctx.strokeStyle = '#666666';
        ctx.strokeRect(CANVAS_WIDTH - 60, CANVAS_HEIGHT - 15, 50, 10);
      }

      // Draw bullets
      ctx.fillStyle = '#39ff14';
      state.bullets.forEach(bullet => {
        ctx.fillRect(bullet.x - BULLET_SIZE / 2, bullet.y, BULLET_SIZE, 8);
      });

      // Draw enemy bullets
      ctx.fillStyle = '#ff00ff';
      state.enemyBullets.forEach(bullet => {
        ctx.fillRect(bullet.x - BULLET_SIZE / 2, bullet.y, BULLET_SIZE, 8);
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
            <h2 className="modal-title">INVADED!</h2>
            <p className="modal-text">Final Score: {score}</p>
            <div className="modal-buttons">
              <button onClick={() => window.location.reload()}>🔄 DEFEND AGAIN</button>
            </div>
          </div>
        </div>
      )}

      <div className="controls-legend">
        <strong>CONTROLS:</strong>
        <div className="control-row">
          <div>Arrow Keys or A/D: Move | Space: Immunity Shield (5sec, 30sec cooldown)</div>
          <div>P: Pause | R: Restart</div>
        </div>
      </div>
    </div>
  );
}
