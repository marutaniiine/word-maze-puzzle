import { useState } from 'react';
import './App.css';
import GameScreen from './components/GameScreen';
import MenuScreen from './components/MenuScreen';

type GameState = 'menu' | 'playing' | 'gameOver';

export interface GameConfig {
  difficulty: 'easy' | 'normal' | 'hard';
  gridSize: number;
  targetWordLength: number;
}

function App() {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [gameConfig, setGameConfig] = useState<GameConfig>({
    difficulty: 'normal',
    gridSize: 5,
    targetWordLength: 4,
  });
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem('bestScore');
    return saved ? parseInt(saved) : 0;
  });

  const handleStartGame = (config: GameConfig) => {
    setGameConfig(config);
    setScore(0);
    setGameState('playing');
  };

  const handleGameOver = (finalScore: number) => {
    setScore(finalScore);
    if (finalScore > bestScore) {
      setBestScore(finalScore);
      localStorage.setItem('bestScore', finalScore.toString());
    }
    setGameState('gameOver');
  };

  const handleReturnToMenu = () => {
    setGameState('menu');
  };

  return (
    <div className="app">
      {gameState === 'menu' && (
        <MenuScreen onStart={handleStartGame} bestScore={bestScore} />
      )}
      {gameState === 'playing' && (
        <GameScreen
          config={gameConfig}
          onGameOver={handleGameOver}
        />
      )}
      {gameState === 'gameOver' && (
        <div className="game-over-screen">
          <h1>ゲーム終了</h1>
          <div className="score-display">
            <div className="score-item">
              <p className="score-label">最終スコア</p>
              <p className="score-value">{score}</p>
            </div>
            <div className="score-item">
              <p className="score-label">ベストスコア</p>
              <p className="score-value best">{bestScore}</p>
            </div>
          </div>
          <button
            className="btn btn-primary"
            onClick={handleReturnToMenu}
          >
            メニューに戻る
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
