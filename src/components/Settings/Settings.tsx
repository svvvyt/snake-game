import { type FC } from 'react';

import './Settings.css';

interface SettingsProps {
  boardWidth: number;
  boardHeight: number;
  fps: number;
  setBoardWidth: (v: number) => void;
  setBoardHeight: (v: number) => void;
  setFps: (v: number) => void;
  onApply: () => void;
}

export const Settings: FC<SettingsProps> = ({
  boardWidth,
  boardHeight,
  fps,
  setBoardWidth,
  setBoardHeight,
  setFps,
  onApply,
}) => {
  return (
    <div className='settings'>
      <div className='field'>
        <label>Width</label>
        <input
          type='number'
          min={5}
          max={80}
          value={boardWidth}
          onChange={(e) => setBoardWidth(Number(e.target.value))}
        />
      </div>

      <div className='field'>
        <label>Height</label>
        <input
          type='number'
          min={5}
          max={80}
          value={boardHeight}
          onChange={(e) => setBoardHeight(Number(e.target.value))}
        />
      </div>

      <div className='field'>
        <label>FPS (speed)</label>
        <input
          type='number'
          min={0}
          max={60}
          value={fps}
          onChange={(e) => setFps(Number(e.target.value))}
        />
      </div>

      <div className='field'>
        <button className='button button-reset apply' onClick={onApply}>
          Apply
        </button>
      </div>
    </div>
  );
};
