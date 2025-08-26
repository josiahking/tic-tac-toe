const Board = require("../models/Board");

class Game {
    constructor(player, bot, boardSize = 3) {
        this.board = new Board(boardSize);
        this.player = player;
        this.bot = bot;
        this.currentPlayer = player;
    }

    switchTurn() {
        this.currentPlayer = this.currentPlayer === this.player ? this.bot : this.player;
    }

    playTurn(row, col) {
        if (this.currentPlayer === this.player) {
            const success = this.player.makeMove(this.board, row, col);
            if (!success) {
                return { valid: false };
            }
        }
        else {
            this.bot.makeMove(this.board);
        }
        const result = this.checkGameOver();
        if (!result.winner && !result.isDraw) {
            this.switchTurn();
        }

        return { valid: true, ...result };
    }

    checkGameOver() {
        const result = this.board.checkWinner();

        if (result === "Draw" || result === "draw") {
            return { winner: "Draw", isDraw: true };
        }

        if (result) {
            return { winner: result, isDraw: false };
        }

        if (typeof this.board.isFull === "function" && this.board.isFull()) {
            return { winner: "Draw", isDraw: true };
        }

        return { winner: null, isDraw: false };
    }


    playGame(playerMoveStrategy) {
        let winner = null;

        while (!winner) {
            if (this.currentPlayer === this.player) {
                const move = playerMoveStrategy(this.board);
                if (!move) break; // no valid moves
                const [row, col] = move;
                this.playTurn(row, col);
            } else {
                // bot's turn
                this.bot.makeMove(this.board);
            }

            winner = this.checkGameOver();
        }

        return winner;
    }
}

module.exports = Game;