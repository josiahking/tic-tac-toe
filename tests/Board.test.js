const Board = require('../src/models/Board');

describe("Board", () => {
    let board;

    beforeEach(() => {
        board = new Board();
    });

    test("can initialize grid and check if empty for 3x3 grid", () => {
        const grid = board.getGrid();
        expect(grid.length).toBe(3);
        expect(grid.every(row => row.length === 3)).toBe(true);
        expect(grid.flat().every(cell => cell === null)).toBe(true);
    });

    test("can place move on board", () => {
        expect(board.placeMove(0, 0, "X")).toBe(true);
        expect(board.getGrid()[0][0]).toBe("X");
    });

    test("should reject move if cell is occupied", () => {
        board.placeMove(0, 0, "X");
        expect(board.placeMove(0, 0, "O")).toBe(false);
    });

    test("should detect win in a row", () => {
        board.placeMove(0, 0, "X");
        board.placeMove(0, 1, "X");
        board.placeMove(0, 2, "X");
        expect(board.checkWinner()).toBe("X");
    });

    test("should detect draw if no empty cell and no winner", () => {
        const moves = [
            ["X", "O", "x"],
            ["X", "X", "O"],
            ["O", "X", "O"],
        ];
        moves.forEach((rows, row) => {
            rows.forEach((val, col) => board.placeMove(row, col, val));
        });
        expect(board.isFull()).toBe(true);
        expect(board.checkWinner()).toBe("Draw");
    });

    test("can support custom grid size 4x4", () => {
        const board = new Board(4);
        expect(board.grid.length).toBe(4);
        expect(board.grid[0].length).toBe(4);
    });

});