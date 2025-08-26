const Board = require("../src/models/Board");
const Bot = require("../src/models/Bot");

describe("Bot", () => {
    let board, bot;

    beforeEach(() => {
        board = new Board(3);
        bot = new Bot("X");
    });

    test("should choose a valid empty cell", () => {
        const move = bot.makeMove(board);
        expect(move).not.toBe(null);
        const grid = board.getGrid();
        expect(grid.flat().filter(cell => cell === "X").length).toBe(1);
    });

    test("should not choose occupied cell", () => {
        const moves = [
            ["X", "O", "X"],
            ["X", "O", "O"],
            ["O", "X", null],
        ];
        moves.forEach((rows, row) => {
            rows.forEach((val, col) => {
                if (val) {
                    board.placeMove(row, col, val);
                }
            });
        });
        bot.makeMove(board);
        const grid = board.getGrid();
        expect(grid[2][2]).toBe("X");
    });

    test("should return false if no move left", () => {
        const moves = [
            ["X", "O", "X"],
            ["X", "O", "O"],
            ["O", "X", "X"],
        ];
        moves.forEach((rows, row) => {
            rows.forEach((val, col) => board.placeMove(row, col, val));
        });
        expect(bot.makeMove(board)).toBe(false);
    });
});