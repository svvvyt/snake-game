export type CellType = 'empty' | 'snake' | 'food';

export class Cell {
  x: number;
  y: number;
  cellType: CellType;

  constructor(x: number, y: number, cellType: CellType) {
    this.x = x;
    this.y = y;
    this.cellType = cellType;
  }

  getCell() {
    return { x: this.x, y: this.y, cellType: this.cellType };
  }
}
