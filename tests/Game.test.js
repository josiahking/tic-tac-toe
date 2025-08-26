const Bot = require("../src/models/Bot");
const Game = require("../src/core/Game");
const Player = require("../src/models/Player");


describe("Game Engine", () => {
    let game, bot, player;

    beforeEach(() => {
        player = new Player("Josiah", "X");
        bot = new Bot("O");
        game = new Game(player, bot);
    });

    test("should init player, bot, empty board", () => {
        expect(game.board).toBeDefined();
        expect(game.currentPlayer).toBe(player);
    });

    test("move should update the board", () => {
        game.playTurn(0, 0);
        expect(game.board.getGrid()[0][0]).toBe("X");
    });

    test("bot should play after player turn", () => {
        game.playTurn(0, 0);
        expect(game.currentPlayer).toBe(bot);
        game.playTurn(0, 1);
        expect(game.currentPlayer).toBe(player);
        const grid = game.board.getGrid();
        expect(grid.flat().filter(cell => cell === "X").length).toBe(1);
        expect(grid.flat().filter(cell => cell === "O").length).toBe(1);
    });

    test("should detect winner when game ends", () => {
        game.board.placeMove(0, 0, "X");
        game.board.placeMove(0, 1, "X");
        game.board.placeMove(0, 2, "X");
        const winner = game.checkGameOver();
        expect(winner).toEqual({ winner: "X", isDraw: false });
    });

    test("should detect draw when no moves left", () => {
        const moves = [
            ["X", "O", "X"],
            ["X", "O", "O"],
            ["O", "X", "X"],
        ];
        moves.forEach((rows, row) => {
            rows.forEach((val, col) => game.board.placeMove(row, col, val));
        });
        const winner = game.checkGameOver();
        expect(winner).toEqual({ winner: "Draw", isDraw: true });
    });

    test("should play game until the end", () => {
        const result = game.playGame(() => {
            const grid = game.board.getGrid();
            for (let rows = 0; rows < 3; rows++) {
                for (let cols = 0; cols < 3; cols++) {
                    if (!grid[rows][cols]) {
                        return [rows, cols];
                    }
                }
            }
        });
        expect(result).toHaveProperty("winner");
        expect(result).toHaveProperty("isDraw");
        expect(typeof result.isDraw).toBe("boolean");
        expect([null, "X", "O"]).toContain(result.winner);
    });
});