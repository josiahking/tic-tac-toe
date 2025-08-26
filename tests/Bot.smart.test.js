const Board = require("../src/models/Board");
const Bot = require("../src/models/Bot");

describe("Smart Bot", () => {
    let board, bot, player;

    beforeEach(() => {
        board = new Board();
        bot = new Bot("O");
        player = "X";
    });

    test("should take a winning move when available", () => {
        board.placeMove(1, 0, "X");
        board.placeMove(1, 1, "X");
        bot.makeMove(board);
        expect(board.getGrid()[1][2]).toBe("O");
    });

    test("should choose center if no win/block", () => {
        bot.makeMove(board);
        expect(board.getGrid()[1][1]).toBe("O");
    });

    test("should choose corner if center is taken", () => {
        board.placeMove(1, 1, "X");
        bot.makeMove(board);
        const corners = [
            board.getGrid()[0][0],
            board.getGrid()[0][2],
            board.getGrid()[2][0],
            board.getGrid()[2][2],
        ];
        expect(corners.filter(cell => cell === "O").length).toBe(1);
    });

    test("should handle single remaining move", () => {
        const moves = [
            ["X", "O", "X"],
            ["X", "O", "O"],
            ["O", "X", null]
        ];
        moves.forEach((rows, row) => {
            rows.forEach((val, col) => {
                if(val !== null){
                    board.placeMove(row, col, val);
                }
            });
        });
        bot.makeMove(board);
        expect(board.getGrid()[2][2]).toBe("O");
    });
    
});