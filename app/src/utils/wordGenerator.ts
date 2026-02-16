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

  selectRandomWord(length: number): string {
    const wordsByLength = this.wordBank.filter(w => w.length === length);
    if (wordsByLength.length === 0) {
      return '単語';
    }
    return wordsByLength[Math.floor(Math.random() * wordsByLength.length)];
  }

  placeWordInGrid(grid: string[][], word: string): Array<[number, number]> {
    const size = grid.length;
    const path: Array<[number, number]> = [];
    let row = Math.floor(Math.random() * size);
    let col = Math.floor(Math.random() * size);

    for (const char of word) {
      if (row >= size || col >= size || row < 0 || col < 0) {
        break;
      }

      grid[row][col] = char;
      path.push([row, col]);

      // ランダムな隣接方向に移動
      const directions = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1], [0, 1],
        [1, -1], [1, 0], [1, 1],
      ];

      const randomDir = directions[Math.floor(Math.random() * directions.length)];
      row += randomDir[0];
      col += randomDir[1];
    }

    return path;
  }
}
