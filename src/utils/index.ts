import { Cell, Board, Snake, Apple, Game } from '../models';
import { DEFAULT_BOARD_WIDTH, DEFAULT_BOARD_HEIGHT } from '../lib/constants';

export function createEmptyCells(width: number, height: number) {
  const cells: Cell[][] = [];
  for (let y = 0; y < height; y++) {
    const row: Cell[] = [];
    for (let x = 0; x < width; x++) {
      row.push(new Cell(x, y, 'empty'));
    }
    cells.push(row);
  }
  return cells;
}

export function createInitialGame(
  width = DEFAULT_BOARD_WIDTH,
  height = DEFAULT_BOARD_HEIGHT
): Game {
  const cells = createEmptyCells(width, height);
  const board = new Board(width, height, cells);

  const startX = Math.floor(width / 2);
  const startY = Math.floor(height / 2);
  const snakeCells = [new Cell(startX, startY, 'snake')];
  const snake = new Snake(snakeCells, 'right');

  const apple = new Apple(new Cell(0, 0, 'food'));
  apple.spawnRandom(width, height, snake.body);

  return new Game(board, snake, apple);
}
