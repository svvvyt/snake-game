import { Cell } from './Cell';

export class Apple {
  position: Cell;

  constructor(position: Cell) {
    this.position = position;
  }

  spawnRandom(
    boardWidth: number,
    boardHeight: number,
    occupiedCells: Cell[]
  ): void {
    let newX: number;
    let newY: number;
    let isOccupied: boolean;
    do {
      newX = Math.floor(Math.random() * boardWidth);
      newY = Math.floor(Math.random() * boardHeight);
      isOccupied = occupiedCells.some(
        (cell) => cell.x === newX && cell.y === newY
      );
    } while (isOccupied);
    this.position = new Cell(newX, newY, 'food');
  }
}
