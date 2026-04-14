export default function HUD({ score, lives, level }) {
  return (
    <div className="score-board">
      {score !== undefined && (
        <div className="score-item">
          <div className="score-label">SCORE</div>
          <div className="score-value">{String(score).padStart(6, '0')}</div>
        </div>
      )}
      
      {level !== undefined && (
        <div className="score-item">
          <div className="score-label">LEVEL</div>
          <div className="score-value">{level}</div>
        </div>
      )}
      
      {lives !== undefined && (
        <div className="score-item">
          <div className="score-label">LIVES</div>
          <div className="score-value">{'❤'.repeat(lives)}</div>
        </div>
      )}
    </div>
  );
}
