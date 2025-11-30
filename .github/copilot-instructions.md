# Snake Game OOP - AI Coding Agent Instructions

## Architecture Overview

This is a React + TypeScript + Vite project implementing the classic Snake game using **object-oriented design**.

### Core Game Layers

**Models** (`src/models/`) - Pure game logic (no React):

- `Cell.ts`: Immutable grid cell with coordinates (x, y) and type ('empty'|'snake'|'food')
- `Board.ts`: 2D grid of cells, manages bounds checking with `isInBounds()`
- `Snake.ts`: Snake body as array of Cells, handles movement + collision detection
- `Apple.ts`: Food entity with random spawn logic
- `Game.ts`: Game state orchestrator - manages snake/apple/board lifecycle and step logic

**Components** (`src/components/`) - React UI (empty, ready for implementation):

- `GameBoard.tsx`: Renders board grid, displays game state
- `Controls.tsx`: UI buttons for play/pause/reset + keyboard input handler

**App Integration** (`src/App.tsx`): Main React component

## Game Loop Implementation (Completed)

The `Game.step()` method orchestrates each game tick:

1. **Move snake**: `snake.move()` adds new head, checks collision internally
2. **Check boundaries**: `snake.die(board)` marks snake dead if out of bounds
3. **Check self-collision**: `snake.checkCollision()` detects body collision
4. **Apple collision**: If snake head touches apple:
   - Increment score by 10
   - Call `snake.grow()` (sets growAmount)
   - Spawn new apple via `apple.spawnRandom()`
5. **Remove tail**: Only remove tail if not growing, otherwise decrement growAmount
6. **End game**: Set `gameOver = true` if snake dies

## Snake Movement & Direction

- `move()`: Advances snake by adding new head (calculated from direction)
- `setDirection()`: Updates desired direction, validates against 180° reversal
- `getNextHeadPosition()`: Private method calculates head coords based on `this.direction`
- Head collision check happens during collision detection phase, not during move

## Key Patterns

### State Management (Model-based)

- All game state lives in `Game` class instance
- Models are pure classes with no React dependencies
- React components receive models as props and re-render on state changes

### Board Coordinate System

- Origin (0,0) at top-left
- x increases rightward, y increases downward
- Access cells via `board.cells[y][x]` (row-major)
- Bounds check: `board.isInBounds(x, y)`

### Growing Mechanism

- `growAmount` tracks pending growth
- In step(): decrement after tail decision
- Snake doesn't shed tail while `growAmount > 0`

## Remaining Work (UI Only)

The models are complete. UI layer needs:

1. **GameBoard.tsx**: Map `board.cells` to visual grid, render snake/apple
2. **Controls.tsx**: Play/pause/reset buttons, keyboard listener → `snake.setDirection()`
3. **App.tsx**: Initialize game, run step() via `requestAnimationFrame` loop, pass state to components

## Project Structure

```
src/
├── models/          # ✅ Complete game logic
│   ├── Cell.ts
│   ├── Board.ts
│   ├── Snake.ts
│   ├── Apple.ts
│   └── Game.ts
├── components/      # 🚧 Ready for UI implementation
│   ├── GameBoard.tsx
│   └── Controls.tsx
├── App.tsx         # 🚧 Main component (needs game loop + state)
└── main.tsx        # Entry point
```

## Testing Models

Models can be tested independently:

```typescript
// Example: test snake movement
const snake = new Snake([new Cell(5, 5, 'snake')], 'right');
snake.move();
// Head should now be at (6, 5)
```
