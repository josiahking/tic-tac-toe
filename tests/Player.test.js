const Board = require("../src/models/Board");
const Player = require("../src/models/Player");

describe("Player", () => {
    let board;

    beforeEach(() => {
        board = new Board();
    });

    test("can create new player with symbol", () => {
        const player = new Player("Josiah", "X");
        expect(player.getName()).toBe("Josiah");
        expect(player.getSymbol()).toBe("X");
    });

    test("player can make a move", () => {
        const player = new Player("Josiah", "O");
        const result = player.makeMove(board, 1, 1);
        expect(result).toBe(true);
        expect(board.getGrid()[1][1]).toBe("O");
    });

    test("should return false if move is invalid", () => {
        const player = new Player("Josiah", "X");
        player.makeMove(board, 0, 0);
        expect(player.makeMove(board, 0, 0)).toBe(false);
    });
});