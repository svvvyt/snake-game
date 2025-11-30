import { Board } from './Board';
import { Snake } from './Snake';
import { Apple } from './Apple';

export class Game {
  board: Board;
  snake: Snake;
  apple: Apple;
  score: number;
  running: boolean;
  gameOver: boolean;

  constructor(board: Board, snake: Snake, apple: Apple) {
    this.board = board;
    this.snake = snake;
    this.apple = apple;
    this.score = 0;
    this.running = false;
    this.gameOver = false;
  }

  start() {
    this.running = true;
    this.gameOver = false;
  }

  pause() {
    this.running = false;
  }

  reset() {
    this.score = 0;
    this.running = false;
    this.gameOver = false;
  }

  step() {
    if (!this.running || this.gameOver) return;

    // Move snake
    this.snake.move();

    // Check boundaries
    this.snake.die(this.board);

    // Check self-collision
    this.snake.checkCollision();

    // Check apple collision
    if (
      this.snake.body[0].x === this.apple.position.x &&
      this.snake.body[0].y === this.apple.position.y
    ) {
      this.score += 10;
      this.snake.grow();
      this.apple.spawnRandom(
        this.board.width,
        this.board.height,
        this.snake.body
      );
    }

    // Remove tail if not growing
    if (this.snake.growAmount === 0) {
      this.snake.body.pop();
    } else {
      this.snake.growAmount -= 1;
    }

    // Check if game over
    if (!this.snake.isAlive) {
      this.gameOver = true;
      this.running = false;
    }
  }
}
