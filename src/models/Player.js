class Player {
    constructor(name, symbol) {
        this.name = name;
        this.symbol = symbol;
    }

    getName() {
        return this.name;
    }
    
    getSymbol() {
        return this.symbol;
    }

    makeMove(board, row, col) {
        return board.placeMove(row, col, this.symbol);
    }
}

module.exports = Player;