import { Link } from 'react-router-dom';
import { GAMES, GAME_DESCRIPTIONS_DETAIL } from '../utils/gameData';

export default function About() {
  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', padding: '60px 20px 20px' }}>
      <Link to="/">
        <button className="back-btn">← BACK</button>
      </Link>

      <div className="container">
        <h1 style={{
          textAlign: 'center',
          fontSize: '2em',
          marginBottom: '40px',
          textShadow: '0 0 20px #39ff14'
        }}>
          📚 ABOUT ARCADE HALL
        </h1>

        {/* Site Description */}
        <div style={{
          background: 'linear-gradient(45deg, #0a0a0f 0%, #16213e 100%)',
          border: '3px solid #00f5ff',
          padding: '20px',
          marginBottom: '40px',
          borderRadius: '4px',
          boxShadow: '0 0 20px rgba(0, 245, 255, 0.4)'
        }}>
          <h2 style={{ color: '#00f5ff', marginBottom: '12px' }}>Welcome Arcade Enthusiast</h2>
          <p style={{ color: '#cccccc', lineHeight: 1.8, marginBottom: '8px' }}>
            Arcade Hall is a collection of classic arcade games built with React and HTML5 Canvas. 
            Each game is meticulously recreated to capture the nostalgic feel of the golden age of arcade gaming.
          </p>
          <p style={{ color: '#cccccc', lineHeight: 1.8 }}>
            Challenge yourself across 9 classic titles, compete for high scores, and relive the magic of retro gaming.
          </p>
        </div>

        {/* Games Description */}
        <h2 style={{
          fontSize: '1.5em',
          marginBottom: '24px',
          color: '#ff00ff',
          textShadow: '0 0 10px #ff00ff'
        }}>
          🕹️ THE GAMES
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}>
          {GAMES.map((game) => (
            <div
              key={game.id}
              style={{
                background: 'linear-gradient(45deg, #0a0a0f 0%, #16213e 100%)',
                border: '2px solid ' + game.color,
                padding: '16px',
                borderRadius: '4px',
                boxShadow: `0 0 15px ${game.color}40`
              }}
            >
              <div style={{ fontSize: '2em', marginBottom: '8px' }}>
                {game.icon}
              </div>
              <h3 style={{
                color: game.color,
                fontSize: '1.1em',
                marginBottom: '4px',
                textShadow: `0 0 10px ${game.color}`
              }}>
                {game.name} ({game.year})
              </h3>
              <p style={{
                color: '#cccccc',
                fontSize: '0.9em',
                lineHeight: 1.6,
                marginBottom: '8px'
              }}>
                {GAME_DESCRIPTIONS_DETAIL[game.id]}
              </p>
            </div>
          ))}
        </div>

        {/* Credits */}
        <div style={{
          background: 'linear-gradient(45deg, #0a0a0f 0%, #16213e 100%)',
          border: '3px solid #39ff14',
          padding: '20px',
          borderRadius: '4px',
          boxShadow: '0 0 20px rgba(57, 255, 20, 0.4)',
          textAlign: 'center'
        }}>
          <h2 style={{ color: '#39ff14', marginBottom: '12px' }}>⚡ CREDITS</h2>
          <p style={{ color: '#cccccc', marginBottom: '8px' }}>
            <strong>Built with:</strong> React, React Router, HTML5 Canvas, Vanilla JavaScript
          </p>
          <p style={{ color: '#cccccc', marginBottom: '8px' }}>
            <strong>Font:</strong> Press Start 2P by Cody "CodeMan38" Boisclair
          </p>
          <p style={{ color: '#00f5ff', fontSize: '0.9em' }}>
            All games are faithful recreations of arcade classics.
          </p>
        </div>
      </div>

      {/* Easter Egg */}
      <div style={{
        textAlign: 'center',
        marginTop: '60px',
        color: '#666666',
        fontSize: '0.8em'
      }}>
        <Link to="/">
          <button style={{ marginTop: '20px' }}>🎮 PLAY NOW</button>
        </Link>
      </div>
    </div>
  );
}
