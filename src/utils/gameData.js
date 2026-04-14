// Game metadata and descriptions

export const GAMES = [
  {
    id: 'pong',
    name: 'PONG',
    year: 1972,
    description: 'Two-player or solo vs CPU paddle tennis classic.',
    icon: '⚪',
    color: '#39ff14'
  },
  {
    id: 'snake',
    name: 'SNAKE',
    year: 1976,
    description: 'Grow your serpent, avoid walls and yourself.',
    icon: '🐍',
    color: '#00f5ff'
  },
  {
    id: 'breakout',
    name: 'BREAKOUT',
    year: 1976,
    description: 'Smash the brick rows with paddle and ball.',
    icon: '🧱',
    color: '#ff00ff'
  },
  {
    id: 'space-race',
    name: 'SPACE RACE',
    year: 1973,
    description: 'Navigate lanes, dodge obstacles, reach the top.',
    icon: '🚗',
    color: '#39ff14'
  },
  {
    id: 'space-invaders',
    name: 'SPACE INVADERS',
    year: 1978,
    description: 'Shoot descending alien grid before they reach you.',
    icon: '👾',
    color: '#00f5ff'
  },
  {
    id: 'asteroids',
    name: 'ASTEROIDS',
    year: 1979,
    description: 'Rotate vector ship, fire bullets, split asteroids.',
    icon: '💫',
    color: '#ff00ff'
  }
];

export const GAME_DESCRIPTIONS_DETAIL = {
  pong: 'The original arcade tennis game. Use arrow keys or W/S to move your paddle. Control the speed and angle of the ball with paddle position. Play against CPU with increasing difficulty or two-player mode.',
  snake: 'A classic grid-based game. Use arrow keys to move. Eat food to grow your snake. Avoid hitting walls and yourself. Each food eaten increases your score.',
  breakout: 'Break all the bricks by bouncing a ball off your paddle. The ball angle depends on paddle position. Each brick color has different properties.',
  'space-race': 'Navigate your car through vertical scrolling lanes. Dodge oncoming traffic and obstacles. Reach the top of the screen without crashing.',
  'space-invaders': 'Eliminate rows of descending aliens. Move left/right with arrows, shoot with space. Enemies advance faster as their numbers decrease.',
  asteroids: 'Control a vector ship in space. Rotate with arrows, thrust with W, shoot with space. Asteroids split into smaller pieces when hit.'
};
