import { useState, useEffect } from 'react';
import type { GameConfig } from '../App';
import Grid from './Grid';
import WordGenerator from '../utils/wordGenerator';

interface GameScreenProps {
  config: GameConfig;
  onGameOver: (finalScore: number) => void;
}

export default function GameScreen({ config, onGameOver }: GameScreenProps) {
  const [gridData, setGridData] = useState<string[][]>([]);
  const [targetWord, setTargetWord] = useState<string>('');
  const [currentPath, setCurrentPath] = useState<Array<[number, number]>>([]);
  const [score, setScore] = useState(0);
  const [roundsCompleted, setRoundsCompleted] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(120);
  const [gameActive, setGameActive] = useState(true);

  const wordGenerator = new WordGenerator();

  useEffect(() => {
    initializeGame();
  }, [config]);

  useEffect(() => {
    if (!gameActive || timeRemaining <= 0) {
      if (timeRemaining <= 0) {
        setGameActive(false);
      }
      return;
    }

    const timer = setTimeout(() => {
      setTimeRemaining(t => t - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeRemaining, gameActive]);

  const initializeGame = () => {
    const newTargetWord = wordGenerator.selectRandomWord(config.targetWordLength);
    const newGrid = wordGenerator.generateGridWithWord(config.gridSize, newTargetWord);
    setGridData(newGrid);
    setTargetWord(newTargetWord);
    setCurrentPath([]);
  };

  const handleCellClick = (row: number, col: number) => {
    if (!gameActive) return;

    const newPath = [...currentPath, [row, col] as [number, number]];

    // 隣接チェック（前のセルがある場合）
    if (newPath.length > 1) {
      const [prevRow, prevCol] = newPath[newPath.length - 2];
      const distance = Math.max(Math.abs(row - prevRow), Math.abs(col - prevCol));
      if (distance > 1) {
        return; // 隣接していない
      }
    }

    // すでに訪問済みかチェック
    for (let i = 0; i < newPath.length - 1; i++) {
      if (newPath[i][0] === row && newPath[i][1] === col) {
        return; // 既に訪問済み
      }
    }

    // 単語の文字をチェック
    if (gridData[row][col] !== targetWord[newPath.length - 1]) {
      return; // 誤った文字
    }

    setCurrentPath(newPath);

    // 単語完成チェック
    if (newPath.length === targetWord.length) {
      completeWord();
    }
  };

  const completeWord = () => {
    const pointsEarned = targetWord.length * 10 + (120 - timeRemaining);
    setScore(s => s + pointsEarned);
    setRoundsCompleted(r => r + 1);
    setCurrentPath([]);

    // 次の単語へ
    setTimeout(() => {
      const newTargetWord = wordGenerator.selectRandomWord(config.targetWordLength);
      const newGrid = wordGenerator.generateGridWithWord(config.gridSize, newTargetWord);
      setGridData(newGrid);
      setTargetWord(newTargetWord);
    }, 500);
  };

  const handleClearPath = () => {
    setCurrentPath([]);
  };

  if (timeRemaining <= 0 && gameActive) {
    setGameActive(false);
  }

  return (
    <div className="game-screen">
      <div className="game-header">
        <div className="game-info">
          <div className="info-box">
            <p className="info-label">スコア</p>
            <p className="info-value">{score}</p>
          </div>
          <div className="info-box">
            <p className="info-label">ラウンド</p>
            <p className="info-value">{roundsCompleted}</p>
          </div>
          <div className={`info-box time ${timeRemaining < 30 ? 'warning' : ''}`}>
            <p className="info-label">時間</p>
            <p className="info-value">{timeRemaining}s</p>
          </div>
        </div>
      </div>

      {gameActive ? (
        <div className="game-content">
          <div className="target-section">
            <p className="target-label">目的の単語</p>
            <div className="target-word">
              {targetWord.split('').map((char, i) => (
                <span
                  key={i}
                  className={`target-char ${i < currentPath.length ? 'found' : ''}`}
                >
                  {char}
                </span>
              ))}
            </div>
            <p className="progress">{currentPath.length} / {targetWord.length}</p>
          </div>

          <Grid
            grid={gridData}
            currentPath={currentPath}
            targetWord={targetWord}
            onCellClick={handleCellClick}
          />

          <button
            className="btn btn-secondary"
            onClick={handleClearPath}
            disabled={currentPath.length === 0}
          >
            パスをクリア
          </button>
        </div>
      ) : (
        <div className="game-over-content">
          <h2>時間切れ！</h2>
          <div className="final-stats">
            <div className="stat">
              <p className="stat-label">最終スコア</p>
              <p className="stat-value">{score}</p>
            </div>
            <div className="stat">
              <p className="stat-label">完成した単語</p>
              <p className="stat-value">{roundsCompleted}</p>
            </div>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => onGameOver(score)}
          >
            ゲーム終了
          </button>
        </div>
      )}
    </div>
  );
}
