import { useEffect, useRef } from 'react';
import type { Game } from '../models/Game';
import { DEFAULT_FPS } from '../lib/constants';

// Calls game.step() according to fps (0 means every animation frame)
export const useGameLoop = (
  game: Game,
  onTick: () => void,
  fps = DEFAULT_FPS
) => {
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number>(0);
  const interval = fps > 0 ? 1000 / fps : 0;

  useEffect(() => {
    let mounted = true;

    const loop = (ts: number) => {
      if (!mounted) return;

      if (interval === 0) {
        if (game.running && !game.gameOver) {
          game.step();
          onTick();
        }
        rafRef.current = requestAnimationFrame(loop);
        return;
      }

      if (!lastRef.current) lastRef.current = ts;
      const delta = ts - lastRef.current;
      if (delta >= interval) {
        lastRef.current = ts;
        if (game.running && !game.gameOver) {
          game.step();
          onTick();
        }
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      mounted = false;
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [game, onTick, interval]);
};
