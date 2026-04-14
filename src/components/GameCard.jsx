import { Link } from 'react-router-dom';
import { getHighScore } from '../utils/highScores';

export default function GameCard({ game }) {
  const highScore = getHighScore(game.id);

  return (
    <Link to={`/play/${game.id}`} style={{ textDecoration: 'none' }}>
      <div
        className="card-glow"
        style={{
          background: 'linear-gradient(45deg, #0a0a0f 0%, #16213e 100%)',
          border: '3px solid ' + game.color,
          padding: '20px',
          borderRadius: '4px',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          height: '100%',
          transition: 'all 0.3s ease',
          boxShadow: `0 0 20px ${game.color}80`
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-8px)';
          e.currentTarget.style.boxShadow = `0 0 40px ${game.color}`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = `0 0 20px ${game.color}80`;
        }}
      >
        {/* Game Icon */}
        <div style={{ fontSize: '3em', textAlign: 'center', lineHeight: 1 }}>
          {game.icon}
        </div>

        {/* Game Name */}
        <h3 style={{
          fontSize: '1.1em',
          textAlign: 'center',
          color: game.color,
          textShadow: `0 0 10px ${game.color}`,
          margin: 0
        }}>
          {game.name}
        </h3>

        {/* Year */}
        <p style={{
          color: '#00f5ff',
          textAlign: 'center',
          margin: 0,
          fontSize: '0.85em'
        }}>
          {game.year}
        </p>

        {/* Description */}
        <p style={{
          color: '#cccccc',
          fontSize: '0.8em',
          textAlign: 'center',
          lineHeight: 1.4,
          flexGrow: 1,
          margin: 0
        }}>
          {game.description}
        </p>

        {/* High Score */}
        <div style={{
          background: 'rgba(57, 255, 20, 0.1)',
          padding: '8px',
          borderRadius: '2px',
          textAlign: 'center',
          borderLeft: '2px solid #39ff14',
          borderRight: '2px solid #39ff14'
        }}>
          <div style={{ fontSize: '0.7em', color: '#00f5ff', marginBottom: '2px' }}>
            HIGH SCORE
          </div>
          <div style={{ fontSize: '1.2em', color: '#39ff14', fontFamily: 'Courier New' }}>
            {highScore.toString().padStart(6, '0')}
          </div>
        </div>

        {/* Play Button */}
        <button style={{
          background: game.color,
          color: '#0a0a0f',
          border: 'none',
          padding: '12px 20px',
          fontSize: '0.9em',
          fontWeight: 'bold',
          cursor: 'pointer',
          marginTop: 'auto',
          textShadow: 'none',
          boxShadow: `0 0 10px ${game.color}`,
          transition: 'all 0.2s ease'
        }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = `0 0 20px ${game.color}, 0 4px 8px rgba(0,0,0,0.4)`;
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = `0 0 10px ${game.color}`;
          }}
        >
          ▶ PLAY ◀
        </button>
      </div>
    </Link>
  );
}