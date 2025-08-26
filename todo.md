# Tic-Tac-Toe Bot Game

We are following the **Red → Green → Refactor** TDD cycle:

- **Red:** Write a failing test first.  
- **Green:** Implement just enough code to pass the test.  
- **Refactor:** Clean up code without breaking tests.  

---

## Phase 1: Board Logic (`src/board.js`)

- [x] Test: board initializes empty 3x3 grid  
- [x] Test: place move on board  
- [x] Test: reject move if cell occupied  
- [x] Test: detect win (rows, cols, diagonals)  
- [x] Test: detect draw (no empty cells, no winner)  

---

## Phase 2: Player Abstraction (`src/player.js`)

- [x] Test: create player with symbol (X/O)  
- [x] Test: player can make a move on board  

---

## Phase 3: Bot Logic (`src/bot.js`)

- [x] Test: bot chooses random valid cell  
- [x] Test: bot does not choose occupied cell  
- [x] Test: bot throws error when no moves left  

---

## Phase 4: Game Engine (`src/game.js`)

- [x] Test: game alternates turns between two player  
- [x] Test: game ends when winner found  
- [x] Test: game ends in draw if no moves left  

---

## Phase 5: CLI Entrypoint (`src/index.js`)

- [x] Integrate game engine to run bot vs bot in terminal  
- [x] Print board state after each move  
- [x] Print final winner/draw message  

---

## Phase 6: Refactor & Extensions

- [x] Test that the bot takes a winning move when available
- [x] Test that the bot blocks the opponent when needed
- [x] Test that the bot chooses center first if no win/block
- [x] Test that the bot chooses corners before sides
- [x] Ensure the bot still works if only one move left

---

## Phase 7: Refactor & Extensions

- [x] Refactoring  
- [x] Support different grid sizes (4x4 or 5x5)
- [x] CLI scoreboard summary with win rates

---

## Phase 8: Program Optimization

- [x] Once a winner emerge, ask use if they want to play another round to restart game or exit
- [x] Gracefully handle error
- [x] Be able to say who wins player or bot
- [x] Allow player to configure their symbol between (X, O)
