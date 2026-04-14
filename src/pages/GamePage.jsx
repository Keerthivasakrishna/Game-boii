import { useParams, Link } from 'react-router-dom';
import PongGame from '../games/PongGame';
import SnakeGame from '../games/SnakeGame';
import BreakoutGame from '../games/BreakoutGame';
import SpaceRaceGame from '../games/SpaceRaceGame';
import SpaceInvadersGame from '../games/SpaceInvadersGame';
import AsteroidsGame from '../games/AsteroidsGame';
import { GAMES } from '../utils/gameData';

// Map gameId to game component
const gameComponents = {
  pong: PongGame,
  snake: SnakeGame,
  breakout: BreakoutGame,
  'space-race': SpaceRaceGame,
  'space-invaders': SpaceInvadersGame,
  asteroids: AsteroidsGame
};

export default function GamePage() {
  const { gameId } = useParams();
  const GameComponent = gameComponents[gameId];
  const gameInfo = GAMES.find(g => g.id === gameId);

  if (!GameComponent || !gameInfo) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <h1 style={{ color: '#ff00ff', textShadow: '0 0 20px #ff00ff' }}>
          GAME NOT FOUND
        </h1>
        <Link to="/">
          <button>← BACK TO ARCADE</button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#0a0a0f' }}>
      <Link to="/">
        <button className="back-btn">← ARCADE</button>
      </Link>

      {/* Game Title */}
      <div style={{
        textAlign: 'center',
        padding: '12px',
        borderBottom: '2px solid ' + gameInfo.color,
        background: 'rgba(10, 10, 15, 0.9)'
      }}>
        <h2 style={{
          margin: 0,
          fontSize: '1.4em',
          color: gameInfo.color,
          textShadow: `0 0 10px ${gameInfo.color}`
        }}>
          {gameInfo.icon} {gameInfo.name} ({gameInfo.year}) {gameInfo.icon}
        </h2>
      </div>

      {/* Game Container */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'auto',
        padding: '20px'
      }}>
        <GameComponent gameId={gameId} accentColor={gameInfo.color} />
      </div>
    </div>
  );
}
