import './Grid.css';

interface GridProps {
  grid: string[][];
  currentPath: Array<[number, number]>;
  targetWord: string;
  onCellClick: (row: number, col: number) => void;
}

export default function Grid({
  grid,
  currentPath,
  targetWord,
  onCellClick,
}: GridProps) {
  const isValidNextCell = (row: number, col: number): boolean => {
    if (grid[row][col] !== targetWord[currentPath.length]) {
      return false;
    }

    if (currentPath.length === 0) {
      return true;
    }

    const [lastRow, lastCol] = currentPath[currentPath.length - 1];
    const distance = Math.max(Math.abs(row - lastRow), Math.abs(col - lastCol));

    if (distance > 1) {
      return false;
    }

    // 既に訪問済みかチェック
    for (const [pathRow, pathCol] of currentPath) {
      if (pathRow === row && pathCol === col) {
        return false;
      }
    }

    return true;
  };

  const isInPath = (row: number, col: number): boolean => {
    return currentPath.some(([r, c]) => r === row && c === col);
  };

  const getPathIndex = (row: number, col: number): number => {
    const index = currentPath.findIndex(([r, c]) => r === row && c === col);
    return index;
  };

  return (
    <div className="grid-container">
      <div className="grid">
        {grid.map((row, rowIndex) => (
          <div key={rowIndex} className="grid-row">
            {row.map((char, colIndex) => {
              const inPath = isInPath(rowIndex, colIndex);
              const pathIndex = getPathIndex(rowIndex, colIndex);
              const isValid = isValidNextCell(rowIndex, colIndex);

              return (
                <button
                  key={`${rowIndex}-${colIndex}`}
                  className={`grid-cell ${inPath ? 'in-path' : ''} ${
                    isValid && !inPath ? 'valid-next' : ''
                  }`}
                  onClick={() => onCellClick(rowIndex, colIndex)}
                  disabled={inPath}
                >
                  <span className="cell-char">{char}</span>
                  {inPath && <span className="path-number">{pathIndex + 1}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {currentPath.length > 0 && (
        <svg className="path-overlay">
          {currentPath.map((pos, idx) => {
            if (idx === 0) return null;
            const [prevRow, prevCol] = currentPath[idx - 1];
            const [row, col] = pos;

            const cellSize = 70;
            const gap = 8;
            const cellWithGap = cellSize + gap;

            const x1 = prevCol * cellWithGap + cellSize / 2;
            const y1 = prevRow * cellWithGap + cellSize / 2;
            const x2 = col * cellWithGap + cellSize / 2;
            const y2 = row * cellWithGap + cellSize / 2;

            return (
              <line
                key={`line-${idx}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#6366f1"
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      )}
    </div>
  );
}
