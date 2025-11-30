import { useEffect } from 'react';
import type { Direction } from '../models/Snake';

export const useKeyboard = (handler: (dir: Direction) => void) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, Direction | undefined> = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right',
      };
      const dir = map[e.key];
      if (dir) {
        e.preventDefault();
        handler(dir);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handler]);
};
