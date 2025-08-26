class Board {
    constructor(size = 3) {
        this.size = size;
        this.grid = Array(size).fill(null).map(() => Array(size).fill(null));
    }

    getGrid() {
        return this.grid;
    }

    printBoard() {
        console.log("\nCurrent Board:\n");

        for (let r = 0; r < this.size; r++) {
            const rowStr = this.grid[r].map(cell => cell || "_").join(" | ");
            console.log(rowStr);

            if (r < this.size - 1) {
                console.log("-".repeat(this.size * 4 - 3));
            }
        }

        console.log("");
    }

    isValidMove(row, col) {
        return (
            row >= 0 &&
            row < this.size &&
            col >= 0 &&
            col < this.size &&
            !this.grid[row][col]
        );
    }

    placeMove(row, col, symbol) {
        if (this.isValidMove(row, col)) {
            this.grid[row][col] = symbol;
            return true;
        }
        return false;
    }

    checkWinner() {
        const lines = [];

        // rows
        for (let i = 0; i < this.size; i++) {
            lines.push(this.grid[i]);
        }

        // columns
        for (let j = 0; j < this.size; j++) {
            lines.push(this.grid.map(row => row[j]));
        }

        // diagonals
        lines.push(this.grid.map((row, i) => row[i])) // to-left -> bottom-right
        lines.push(this.grid.map((row, i) => row[this.size - 1 - i])); // top-right -> bottom-left
        
        // check winner
        for (let line of lines) {
            if(line.every(cell => cell && cell === line[0])){
                return line[0];
            }
        }

        return this.isFull() ? "Draw" : null;
    }

    reset() {
        this.grid = Array(this.size).fill(null).map(() => Array(this.size).fill(null));
    }

    isFull() {
        return this.grid.flat().every(cell => cell !== null);
    }
}

module.exports = Board;