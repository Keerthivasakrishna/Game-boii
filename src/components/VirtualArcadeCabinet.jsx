import { useState, useEffect } from 'react';
import { GAMES } from '../utils/gameData';
import PongGame from '../games/PongGame';
import SnakeGame from '../games/SnakeGame';
import BreakoutGame from '../games/BreakoutGame';
import SpaceRaceGame from '../games/SpaceRaceGame';
import SpaceInvadersGame from '../games/SpaceInvadersGame';
import AsteroidsGame from '../games/AsteroidsGame';

const gameComponentMap = {
  pong: PongGame,
  snake: SnakeGame,
  breakout: BreakoutGame,
  'space-race': SpaceRaceGame,
  'space-invaders': SpaceInvadersGame,
  asteroids: AsteroidsGame
};

export default function VirtualArcadeCabinet() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeGame, setActiveGame] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!activeGame) {
        if (e.key === 'ArrowLeft') {
          setSelectedIndex(prev => Math.max(0, prev - 1));
        } else if (e.key === 'ArrowRight') {
          setSelectedIndex(prev => Math.min(GAMES.length - 1, prev + 1));
        } else if (e.key === 'Enter') {
          setActiveGame(GAMES[selectedIndex].id);
        }
      } else if (e.key === 'Escape') {
        setActiveGame(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, activeGame]);

  const currentGame = GAMES[selectedIndex];
  const GameComponent = gameComponentMap[currentGame.id];

  const styles = {
    heading: {
      textAlign: 'center',
      marginBottom: '20px',
      fontFamily: '"Press Start 2P", monospace',
      letterSpacing: '0.15em'
    },
    gameboiTitle: {
      fontSize: '2.5em',
      color: '#39ff14',
      textShadow: '0 0 20px #39ff14, 0 0 40px #39ff14',
      marginBottom: '8px',
      animation: 'glow-pulse 2s ease-in-out infinite'
    },
    insertCoinText: {
      fontSize: '1.2em',
      color: '#00f5ff',
      textShadow: '0 0 15px #00f5ff',
      animation: 'blink 1s ease-in-out infinite',
      letterSpacing: '0.1em'
    },
    cabinetContainer: {
      height: '100vh',
      width: '100vw',
      background: '#0a0a0f',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '30px',
      padding: '20px',
      fontFamily: '"Press Start 2P", monospace',
      overflow: 'hidden',
      scrollbarGutter: 'stable'
    },
    sideTitles: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      alignItems: 'center',
      justifyContent: 'center'
    },
    sideTitle: {
      fontSize: '1.4em',
      fontWeight: 'bold',
      textShadow: '0 0 15px',
      animation: 'blink 1s ease-in-out infinite',
      textAlign: 'center',
      minWidth: '120px'
    },
    mainContainer: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-start',
      gap: '15px',
      flex: 1,
      maxHeight: '100vh',
      minHeight: 0
    },
    cabinetWood: {
      background: 'linear-gradient(135deg, #2a1810 0%, #1a0f0a 100%)',
      border: '12px solid #8b6914',
      borderRadius: '20px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.8), inset 0 2px 5px rgba(255,255,255,0.1)',
      padding: '20px',
      maxWidth: '90vw',
      aspectRatio: '3/4',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      overflow: 'hidden'
    },
    screenBezel: {
      background: '#000',
      border: '8px solid #1a1a1a',
      borderRadius: '4px',
      padding: '3px',
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.9), 0 0 20px rgba(57,255,20,0.3)',
      minHeight: 0,
      overflow: 'hidden'
    },
    crtScreen: {
      width: '100%',
      height: '100%',
      background: '#0a0a0f',
      borderRadius: '2px',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 0
    },
    gameDisplay: {
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      position: 'relative'
    },
    menuCarousel: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '20px',
      minHeight: '280px'
    },
    arrowButton: {
      background: '#39ff14',
      border: '3px solid #39ff14',
      color: '#0a0a0f',
      padding: '8px 12px',
      fontSize: '1.2em',
      cursor: 'pointer',
      fontFamily: '"Press Start 2P", monospace',
      textShadow: '0 0 5px #39ff14',
      transition: 'all 0.2s',
      borderRadius: '4px'
    },
    cardsContainer: {
      display: 'flex',
      gap: '15px',
      justifyContent: 'center',
      flex: 1,
      minWidth: '140px'
    },
    gameCard: {
      background: 'linear-gradient(135deg, #16213e 0%, #0f3460 100%)',
      border: '3px solid',
      borderRadius: '4px',
      padding: '12px',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s',
      minWidth: '120px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px'
    },
    selectedCard: {
      transform: 'scale(1.15)',
      boxShadow: '0 0 30px',
      borderWidth: '4px'
    },
    controlPanel: {
      background: '#1a1a1a',
      border: '4px solid #39ff14',
      borderTop: 'none',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      justifyContent: 'center',
      alignItems: 'center'
    },
    button: {
      background: '#39ff14',
      border: '2px solid #39ff14',
      color: '#0a0a0f',
      padding: '8px 16px',
      fontSize: '0.85em',
      fontFamily: '"Press Start 2P", monospace',
      cursor: 'pointer',
      textShadow: '0 0 5px #39ff14',
      borderRadius: '4px',
      transition: 'all 0.2s',
      textTransform: 'uppercase'
    },
    dotIndicators: {
      display: 'flex',
      gap: '8px',
      justifyContent: 'center'
    },
    dot: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      border: '2px solid #39ff14',
      background: 'transparent',
      cursor: 'pointer',
      transition: 'all 0.2s'
    }
  };

  const handleArrowClick = (direction) => {
    if (direction === 'left') {
      setSelectedIndex(prev => Math.max(0, prev - 1));
    } else {
      setSelectedIndex(prev => Math.min(GAMES.length - 1, prev + 1));
    }
  };

  const handleDotClick = (index) => {
    setSelectedIndex(index);
  };

  const handlePlayClick = () => {
    setActiveGame(currentGame.id);
  };

  const handleExit = () => {
    setActiveGame(null);
  };

  return (
    <div style={styles.cabinetContainer}>
      {/* Left Side Titles */}
      <div style={styles.sideTitles}>
        <div style={{...styles.sideTitle, color: '#39ff14', textShadow: '0 0 15px #39ff14', animationDelay: '0s'}}>PONG</div>
        <div style={{...styles.sideTitle, color: '#00f5ff', textShadow: '0 0 15px #00f5ff', animationDelay: '0.3s'}}>SNAKE</div>
        <div style={{...styles.sideTitle, color: '#ff00ff', textShadow: '0 0 15px #ff00ff', animationDelay: '0.6s'}}>BREAKOUT</div>
      </div>

      {/* Main Cabinet Section */}
      <div style={styles.mainContainer}>
        {/* Heading */}
        <div style={styles.heading}>
          <div style={styles.gameboiTitle}>🕹️ GAMEBOI 🕹️</div>
          <div style={styles.insertCoinText}>▶ INSERT COIN ◀</div>
        </div>

        {/* Cabinet */}
        <div style={styles.cabinetWood}>
        {/* Screen Bezel */}
        <div style={styles.screenBezel}>
          <div style={styles.crtScreen}>
            {activeGame ? (
              <div style={styles.gameDisplay}>
                <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <GameComponent
                    gameId={activeGame}
                    accentColor={currentGame.color}
                  />
                  <button
                    onClick={handleExit}
                    style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      ...styles.button,
                      zIndex: 1000,
                      fontSize: '0.7em',
                      padding: '4px 8px'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'transparent';
                      e.target.style.color = '#39ff14';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = '#39ff14';
                      e.target.style.color = '#0a0a0f';
                    }}
                  >
                    EXIT
                  </button>
                </div>
              </div>
            ) : (
              <div style={styles.menuCarousel}>
                <button
                  style={{
                    ...styles.arrowButton,
                    opacity: selectedIndex === 0 ? 0.2 : 1,
                    cursor: selectedIndex === 0 ? 'not-allowed' : 'pointer'
                  }}
                  onClick={() => handleArrowClick('left')}
                  disabled={selectedIndex === 0}
                  onMouseEnter={(e) => {
                    if (selectedIndex !== 0) {
                      e.target.style.transform = 'scale(1.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                  }}
                >
                  ◀
                </button>

                <div style={styles.cardsContainer}>
                  <div
                    style={{
                      ...styles.gameCard,
                      borderColor: currentGame.color,
                      boxShadow: `0 0 30px ${currentGame.color}`
                    }}
                  >
                    <div style={{ fontSize: '2em' }}>{currentGame.icon}</div>
                    <div style={{ fontSize: '0.6em', color: currentGame.color, textShadow: `0 0 5px ${currentGame.color}` }}>
                      {currentGame.name}
                    </div>
                  </div>
                </div>

                <button
                  style={{
                    ...styles.arrowButton,
                    opacity: selectedIndex === GAMES.length - 1 ? 0.2 : 1,
                    cursor: selectedIndex === GAMES.length - 1 ? 'not-allowed' : 'pointer'
                  }}
                  onClick={() => handleArrowClick('right')}
                  disabled={selectedIndex === GAMES.length - 1}
                  onMouseEnter={(e) => {
                    if (selectedIndex !== GAMES.length - 1) {
                      e.target.style.transform = 'scale(1.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                  }}
                >
                  ▶
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Control Panel */}
        {!activeGame && (
          <div style={styles.controlPanel}>
            <div style={styles.dotIndicators}>
              {GAMES.map((_, idx) => (
                <div
                  key={idx}
                  onClick={() => handleDotClick(idx)}
                  style={{
                    ...styles.dot,
                    background: idx === selectedIndex ? '#39ff14' : 'transparent'
                  }}
                />
              ))}
            </div>
            <button
              style={styles.button}
              onClick={handlePlayClick}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.1)';
                e.target.style.boxShadow = '0 0 20px #39ff14';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = 'none';
              }}
            >
              ▶ Play
            </button>
          </div>
        )}
        </div>
      </div>

      {/* Right Side Titles */}
      <div style={styles.sideTitles}>
        <div style={{...styles.sideTitle, color: '#39ff14', textShadow: '0 0 15px #39ff14', animationDelay: '0.2s'}}>SPACE RACE</div>
        <div style={{...styles.sideTitle, color: '#00f5ff', textShadow: '0 0 15px #00f5ff', animationDelay: '0.5s'}}>INVADERS</div>
        <div style={{...styles.sideTitle, color: '#ff00ff', textShadow: '0 0 15px #ff00ff', animationDelay: '0.8s'}}>ASTEROIDS</div>
      </div>

      <style>{`
        @keyframes scroll-marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes glow-pulse {
          0%, 100% { text-shadow: 0 0 20px #39ff14, 0 0 40px #39ff14; }
          50% { text-shadow: 0 0 30px #39ff14, 0 0 50px #39ff14; }
        }
        @keyframes blink {
          0%, 49%, 100% { opacity: 1; }
          50%, 99% { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
}
