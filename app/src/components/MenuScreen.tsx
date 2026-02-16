import { useState } from 'react';
import type { GameConfig } from '../App';

interface MenuScreenProps {
  onStart: (config: GameConfig) => void;
  bestScore: number;
}

export default function MenuScreen({ onStart, bestScore }: MenuScreenProps) {
  const [difficulty, setDifficulty] = useState<'easy' | 'normal' | 'hard'>('normal');

  const difficultyConfigs = {
    easy: { gridSize: 5, targetWordLength: 3 },
    normal: { gridSize: 5, targetWordLength: 4 },
    hard: { gridSize: 6, targetWordLength: 5 },
  };

  const handleStart = () => {
    const config: GameConfig = {
      difficulty,
      gridSize: difficultyConfigs[difficulty].gridSize,
      targetWordLength: difficultyConfigs[difficulty].targetWordLength,
    };
    onStart(config);
  };

  return (
    <div className="menu-screen">
      <div className="menu-container">
        <h1 className="title">単語迷路パズル</h1>
        <p className="subtitle">グリッド内の単語をたどって、目的の単語を完成させよう！</p>

        <div className="best-score">
          <p>ベストスコア: <span className="score-number">{bestScore}</span></p>
        </div>

        <div className="difficulty-selector">
          <h2>難易度を選択</h2>
          <div className="difficulty-buttons">
            {(['easy', 'normal', 'hard'] as const).map((level) => (
              <button
                key={level}
                className={`difficulty-btn ${difficulty === level ? 'active' : ''}`}
                onClick={() => setDifficulty(level)}
              >
                <div className="level-name">
                  {level === 'easy' && '初級'}
                  {level === 'normal' && '中級'}
                  {level === 'hard' && '上級'}
                </div>
                <div className="level-info">
                  {level === 'easy' && '5×5 / 3文字'}
                  {level === 'normal' && '5×5 / 4文字'}
                  {level === 'hard' && '6×6 / 5文字'}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="rules">
          <h3>ルール</h3>
          <ul>
            <li>目的の単語をクリックしてたどります</li>
            <li>隣接するマスを順に選択していきます</li>
            <li>斜めの移動も可能です</li>
            <li>単語を完成させるとスコア獲得！</li>
            <li>複数の単語をクリアしていきます</li>
          </ul>
        </div>

        <button className="btn btn-primary btn-large" onClick={handleStart}>
          ゲーム開始
        </button>
      </div>
    </div>
  );
}
