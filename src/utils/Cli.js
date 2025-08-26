const readline = require("readline");
const Game = require("../core/Game");
const Player = require("../models/Player");
const Bot = require("../models/Bot");

class Cli {
    constructor() {
        this.game = null; // will initialize after getting player info
        this.rl = null;
        this.stats = { total: 0, playerWins: 0, botWins: 0, draws: 0 };
    }

    start() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
        });

        console.log("Welcome to Tic-Tac-Toe CLI!");
        this.askPlayerName();
    }

    askPlayerName() {
        this.rl.question("Enter your name: ", (name) => {
            this.askPlayerSymbol(name);
        });
    }

    askPlayerSymbol(name) {
        this.rl.question("Choose your symbol (X or O): ", (symbol) => {
            symbol = symbol.toUpperCase();
            if (symbol !== "X" && symbol !== "O") {
                console.log("Invalid symbol. Choose X or O.");
                this.askPlayerSymbol(name);
                return;
            }
            this.askBoardSize(name, symbol);
        });
    }

    askBoardSize(name, symbol) {
        this.rl.question("Choose board size (3, 4, or 5): ", (size) => {
            const boardSize = parseInt(size);
            if (![3, 4, 5].includes(boardSize)) {
                console.log("Invalid size. Choose 3, 4, or 5.");
                this.askBoardSize(name, symbol);
                return;
            }

            const player = new Player(name, symbol);
            const botSymbol = symbol === "X" ? "O" : "X";
            const bot = new Bot(botSymbol);

            this.game = new Game(player, bot, boardSize);

            console.log(`Hi ${name}! You are '${symbol}', Bot is '${botSymbol}'`);
            this.playRound();
        });
    }

    playRound() {
        this.game.board.printBoard();

        const result = this.game.checkGameOver();
        if (result && (result.winner || result.isDraw)) {
            this.updateStats(result);
            console.log(result.isDraw ? "It's a draw!" : `${result.winner} wins!`);
            this.showScoreboard();
            this.askRestart();
            return;
        }

        if (this.game.currentPlayer === this.game.player) {
            this.rl.question(
                `Enter row,col (0-${this.game.board.size - 1}): `,
                (answer) => {
                    const [row, col] = answer.split(",").map(Number);
                    const { valid } = this.game.playTurn(row, col);
                    if (valid) {
                        console.log("Your move");
                        this.playRound();
                    }
                    else {
                        console.log("Invalid move, try again.");
                        this.playRound();
                    }
                }
            );
        } else {
            console.log("Bot move");
            this.game.playTurn();
            this.playRound();
        }
    }

    updateStats(result) {
        this.stats.total++;
        if (result.isDraw) this.stats.draws++;
        else if (result.winner === this.game.player.symbol) this.stats.playerWins++;
        else this.stats.botWins++;
    }

    showScoreboard() {
        console.log("\nScoreboard Summary:");
        console.log(`Total games: ${this.stats.total}`);
        console.log(`Player wins: ${this.stats.playerWins}`);
        console.log(`Bot wins: ${this.stats.botWins}`);
        console.log(`Draws: ${this.stats.draws}\n`);
    }

    askRestart() {
        this.rl.question("Play again? (y/n): ", (answer) => {
            if (answer.toLowerCase() === "y") {
                this.game.board.reset();
                this.playRound();
            } else {
                console.log("Goodbye!");
                this.rl.close();
                process.exit();
            }
        });
    }
}

module.exports = Cli;