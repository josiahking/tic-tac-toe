const Board = require("./Board");

class Bot {
    constructor(symbol) {
        this.name = "Bot";
        this.symbol = symbol;
    }

    makeMove(board) {
        const [row, col] = this.getBestMove(board, this.symbol, this.opponent);
        if (row === undefined || col === undefined) {
            return false;
        }
        return board.placeMove(row, col, this.symbol);
    }

    get opponent() {
        return this.symbol === "X" ? "O" : "X";
    }

    getBestMove(board, botSymbol, opponentSymbol) {
        const grid = board.getGrid();
        const emptyCells = this.getEmptyCells(grid);
        if (emptyCells.length === 0) {
            return [];
        }

        // win if possible
        for (const [row, col] of emptyCells) {
            if (this.isWinningMove(board, row, col, botSymbol)) {
                return [row, col];
            }
        }

        // block opponent winning move
        for (const [row, col] of emptyCells) {
            if (this.isWinningMove(board, row, col, opponentSymbol)) {
                return [row, col];
            }
        }

        // play center
        if (grid[1][1] === null) {
            return [1, 1];
        }

        // play corners
        const corners = [[0, 0], [0, 2], [2, 0], [2, 2]];
        for (const [row, col] of corners) {
            if (grid[row][col] === null) {
                return [row, col];
            }
        }

        // play sides
        const sides = [[0, 1], [1, 0], [1, 2], [2, 1]];
        for (const [row, col] of sides) {
            if (grid[row][col] === null) {
                return [row, col];
            }
        }

        // default
        return emptyCells[0];
    }

    getEmptyCells(grid) {
        const emptyCells = [];

        // collect empty cells
        grid.forEach((rows, row) => {
            rows.forEach((cell, col) => {
                if (cell == null) {
                    emptyCells.push([row, col]);
                }
            });
        });

        return emptyCells;
    }

    isWinningMove(board, row, col, symbol) {
        const clone = new Board(board.size);
        clone.grid = board.getGrid().map(row => row.slice());
        clone.placeMove(row, col, symbol);
        return clone.checkWinner() === symbol;
    }
}

module.exports = Bot;