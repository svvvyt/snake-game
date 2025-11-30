import { type FC, useEffect } from 'react';

import { Game } from '../../models/Game';

import './Controls.css';

interface ControlsProps {
  game: Game;
  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  onKeyPress: (direction: string) => void;
}

export const Controls: FC<ControlsProps> = ({
  game,
  onPlay,
  onPause,
  onReset,
  onKeyPress,
}) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const directions: { [key: string]: string } = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right',
      };

      if (directions[event.key]) {
        event.preventDefault();
        onKeyPress(directions[event.key]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onKeyPress]);

  return (
    <div className='controls'>
      <div className='button-group'>
        <button
          className='button button-play'
          disabled={game.running}
          onClick={onPlay}
        >
          Play
        </button>
        <button
          className='button button-pause'
          disabled={!game.running}
          onClick={onPause}
        >
          Pause
        </button>
        <button className='button button-reset' onClick={onReset}>
          Reset
        </button>
      </div>

      {game.gameOver && (
        <div className='game-over'>Game Over! Final Score: {game.score}</div>
      )}

      <div className='instructions'>Use Arrow Keys to control the snake</div>
    </div>
  );
};

export default Controls;
