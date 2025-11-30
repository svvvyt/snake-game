import { useState, useCallback } from 'react';

import { Game, type Direction } from './models';
import { GameBoard, Controls, Settings } from './components';
import { createInitialGame } from './utils';
import { useGameLoop, useKeyboard } from './hooks';
import {
  DEFAULT_FPS,
  DEFAULT_BOARD_WIDTH,
  DEFAULT_BOARD_HEIGHT,
} from './lib/constants';

import './App.css';

export default function App() {
  const [boardWidth, setBoardWidth] = useState<number>(DEFAULT_BOARD_WIDTH);
  const [boardHeight, setBoardHeight] = useState<number>(DEFAULT_BOARD_HEIGHT);
  const [fps, setFps] = useState<number>(DEFAULT_FPS);

  const [game, setGame] = useState<Game>(() =>
    createInitialGame(boardWidth, boardHeight)
  );
  const [, setTick] = useState(0);

  // game loop (FPS throttled) - uses dynamic fps state
  useGameLoop(game, () => setTick((t) => t + 1), fps);

  // global keyboard handler (also available in Controls for buttons)
  useKeyboard((dir) => {
    game.snake.setDirection(dir);
    setTick((t) => t + 1);
  });

  const handlePlay = useCallback(() => {
    game.start();
    setTick((t) => t + 1);
  }, [game]);

  const handlePause = useCallback(() => {
    game.pause();
    setTick((t) => t + 1);
  }, [game]);

  const handleReset = useCallback(() => {
    const newGame = createInitialGame(boardWidth, boardHeight);
    setGame(newGame);
    setTick((t) => t + 1);
  }, [boardWidth, boardHeight]);

  const handleKeyPress = useCallback(
    (direction: Direction | string) => {
      game.snake.setDirection(direction as Direction);
      setTick((t) => t + 1);
    },
    [game]
  );

  return (
    <div className='app-root'>
      <div className='app-content'>
        <Settings
          boardWidth={boardWidth}
          boardHeight={boardHeight}
          fps={fps}
          setBoardWidth={setBoardWidth}
          setBoardHeight={setBoardHeight}
          setFps={setFps}
          onApply={() => {
            const newGame = createInitialGame(boardWidth, boardHeight);
            setGame(newGame);
            setTick((t) => t + 1);
          }}
        />

        <GameBoard
          board={game.board}
          snake={game.snake}
          apple={game.apple}
          score={game.score}
        />

        <Controls
          game={game}
          onPlay={handlePlay}
          onPause={handlePause}
          onReset={handleReset}
          onKeyPress={handleKeyPress}
        />
      </div>
    </div>
  );
}
