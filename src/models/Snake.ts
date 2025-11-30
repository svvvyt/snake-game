import type { Board } from './Board';
import { Cell } from './Cell';

export type Direction = 'up' | 'down' | 'left' | 'right';

export class Snake {
  body: Cell[];
  isAlive: boolean;
  growAmount: number;
  direction: Direction;
  nextDirection: Direction;

  constructor(body: Cell[], direction: Direction) {
    this.body = body;
    this.direction = direction;
    this.nextDirection = direction;
    this.isAlive = true;
    this.growAmount = 0;
  }

  move() {
    if (!this.isAlive) return;

    this.direction = this.nextDirection;
    const newHead = this.getNextHeadPosition();
    this.body.unshift(newHead);
  }

  grow() {
    this.growAmount += 1;
  }

  die(board: Board) {
    if (!board.isInBounds(this.body[0].x, this.body[0].y)) {
      this.isAlive = false;
      return;
    }
  }

  setDirection(newDirection: Direction) {
    const oppositeDirections: { [key in Direction]: Direction } = {
      up: 'down',
      down: 'up',
      left: 'right',
      right: 'left',
    };
    if (newDirection !== oppositeDirections[this.direction]) {
      this.nextDirection = newDirection;
    }
  }

  checkCollision() {
    const head = this.body[0];
    for (let i = 1; i < this.body.length; i++) {
      if (head.x === this.body[i].x && head.y === this.body[i].y) {
        this.isAlive = false;
        return;
      }
    }
  }

  private getNextHeadPosition() {
    let newX = this.body[0].x;
    let newY = this.body[0].y;
    switch (this.direction) {
      case 'up':
        newY -= 1;
        break;
      case 'down':
        newY += 1;
        break;
      case 'left':
        newX -= 1;
        break;
      case 'right':
        newX += 1;
        break;
    }
    return new Cell(newX, newY, 'snake');
  }
}
