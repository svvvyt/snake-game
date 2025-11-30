import { Cell, type CellType } from './Cell';

export class Board {
  width: number;
  height: number;
  cells: Cell[][];

  constructor(width: number, height: number, cells: Cell[][]) {
    this.width = width;
    this.height = height;
    this.cells = cells;
  }

  isInBounds(x: number, y: number): boolean {
    return (
      y >= 0 && y < this.cells.length && x >= 0 && x < this.cells[0].length
    );
  }

  getCell(x: number, y: number): Cell | null {
    if (this.isInBounds(x, y)) {
      return this.cells[y][x];
    }
    return null;
  }

  setCell(x: number, y: number, cellType: string): void {
    if (this.isInBounds(x, y)) {
      this.cells[y][x].cellType = cellType as CellType;
    }
  }

  createEmptyBoard(width: number, height: number): Board {
    const cells: Cell[][] = [];

    for (let y = 0; y < height; y++) {
      const row: Cell[] = [];
      for (let x = 0; x < width; x++) {
        row.push(new Cell(x, y, 'empty'));
      }
      cells.push(row);
    }

    return new Board(width, height, cells);
  }
}
