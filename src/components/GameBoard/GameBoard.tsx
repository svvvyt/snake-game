import { type FC } from 'react';

import { Board } from '../../models/Board';
import { Snake } from '../../models/Snake';
import { Apple } from '../../models/Apple';
import type { Cell } from '../../models/Cell';

import './GameBoard.css';

interface GameBoardProps {
  board: Board;
  snake: Snake;
  apple: Apple;
  score: number;
}

export const GameBoard: FC<GameBoardProps> = ({
  board,
  snake,
  apple,
  score,
}) => {
  return (
    <>
      <div className='score-display'>Score: {score}</div>
      <div
        className='game-board'
        style={{
          gridTemplateColumns: `repeat(${board.width}, 20px)`,
          gridTemplateRows: `repeat(${board.height}, 20px)`,
        }}
      >
        {snake.body.map((cell: Cell, index: number) => (
          <div
            key={`snake-${index}`}
            className={index === 0 ? 'snake-head' : 'snake-body'}
            style={{
              left: `${cell.x * 20}px`,
              top: `${cell.y * 20}px`,
            }}
          />
        ))}

        <div
          className='apple'
          style={{
            left: `${apple.position.x * 20}px`,
            top: `${apple.position.y * 20}px`,
          }}
        />
      </div>
    </>
  );
};

export default GameBoard;
