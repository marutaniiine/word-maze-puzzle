export default class WordGenerator {
  private wordBank = [
    // 3文字
    '猫', '犬', '鳥', '木', '花', '山', '川', '海', '空', '雲',
    '石', '光', '雨', '雪', '風', '火', '土', '水', '月', '星',
    '太陽', '虹', '波', '草', '樹', '根', '茎', '葉', '実', '種',

    // 4文字
    '季節', '春夏秋冬', '天気', '旅行', '学校', '友達', '家族', '仕事', '趣味', '読書',
    '音楽', '映画', '美術', '文学', '歴史', '科学', '数学', '言語', '文化', '伝統',
    'ゲーム', 'スポーツ', '食事', '料理', '飲み物', 'パン', 'ご飯', '野菜', '果物', '肉',

    // 5文字
    '朝焼け', '夜明け', '夕焼け', '満月', '新月', '日出', '日没', 'クマ', 'ウサギ', 'キツネ',
    '蝶々', 'トンボ', 'ハチ', 'クモ', 'イルカ', 'ペンギン', 'アルパカ', 'ラッパ', 'ピアノ', 'ギター',
    '虹色', '白銀', '深緑', '紫紺', '朱色', '群青', 'コバルト', 'エメラルド', 'ルビー', 'サファイア',
  ];

  generateGrid(size: number): string[][] {
    const alphabet = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん';
    const grid: string[][] = [];

    for (let i = 0; i < size; i++) {
      const row: string[] = [];
      for (let j = 0; j < size; j++) {
        const randomChar = alphabet[Math.floor(Math.random() * alphabet.length)];
        row.push(randomChar);
      }
      grid.push(row);
    }

    return grid;
  }

  generateGridWithWord(size: number, word: string): string[][] {
    const alphabet = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん';
    const grid: string[][] = [];

    // グリッドをランダムで初期化
    for (let i = 0; i < size; i++) {
      const row: string[] = [];
      for (let j = 0; j < size; j++) {
        const randomChar = alphabet[Math.floor(Math.random() * alphabet.length)];
        row.push(randomChar);
      }
      grid.push(row);
    }

    // 単語をグリッドに配置
    this.placeWordInGrid(grid, word);

    return grid;
  }

  selectRandomWord(length: number): string {
    const wordsByLength = this.wordBank.filter(w => w.length === length);
    if (wordsByLength.length === 0) {
      return '単語';
    }
    return wordsByLength[Math.floor(Math.random() * wordsByLength.length)];
  }

  private placeWordInGrid(grid: string[][], word: string): void {
    const size = grid.length;
    let placed = false;
    let attempts = 0;
    const maxAttempts = 50;

    while (!placed && attempts < maxAttempts) {
      let row = Math.floor(Math.random() * size);
      let col = Math.floor(Math.random() * size);
      let canPlace = true;
      const tempPositions: Array<[number, number]> = [];

      // 単語を配置できるかチェック
      for (let i = 0; i < word.length; i++) {
        if (row < 0 || row >= size || col < 0 || col >= size) {
          canPlace = false;
          break;
        }

        tempPositions.push([row, col]);

        // 次の位置を決める（隣接方向）
        if (i < word.length - 1) {
          const directions = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1], [0, 1],
            [1, -1], [1, 0], [1, 1],
          ];
          const randomDir = directions[Math.floor(Math.random() * directions.length)];
          row += randomDir[0];
          col += randomDir[1];
        }
      }

      // 配置できたら単語をグリッドに配置
      if (canPlace && tempPositions.length === word.length) {
        for (let i = 0; i < word.length; i++) {
          const [r, c] = tempPositions[i];
          grid[r][c] = word[i];
        }
        placed = true;
      }

      attempts++;
    }
  }
}
