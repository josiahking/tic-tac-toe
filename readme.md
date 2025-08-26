# Tic-Tac-Toe CLI Game

A modular, testable Tic-Tac-Toe game implemented in Node.js with a command-line interface (CLI). Designed for playing against a smart bot, supporting multiple board sizes, and built with **Test-Driven Development (TDD)** principles.

---

## Features

* Play against a bot with **smart move logic**.
* Choose your **symbol (X or O)**.
* Support **dynamic board sizes**: 3x3, 4x4, or 5x5.
* CLI shows **scoreboard summary** with win rates.
* Reset and play multiple rounds.
* Clean, modular, and extensible architecture.

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/josiahking/JosiahGerald_Vega_TicTacToe.git
cd JosiahGerald_Vega_TicTacToe
```

2. Install dependencies:

```bash
npm install
```

---

## Running the Game

Start the CLI:

```bash
npm start
```

You will be prompted to:

1. Enter your **name**.
2. Choose your **symbol** (X or O).
3. Choose the **board size** (3, 4, or 5).
4. Enter moves in the format `row,col` (0-indexed).

The game will display the board after each move and show the **scoreboard** after each round.

---

## Running Tests

This project uses **Jest** for testing.

```bash
npm test
```

Tests include:

* Board behavior
* Player and Bot moves
* Game engine rules
* CLI flow

---

## Author

**Josiah Gerald**  
