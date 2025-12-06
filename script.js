const gameBoard = (function() {
    const board = [];
    const boardSize = 3;

    function createCell(row, column) {
        const cellRow = row;
        const cellColumn = column;

        let played = false;
        let playedBy;

        return {
            cellRow,
            cellColumn,
            played,
            playedBy
        }
    }

    function createBoard() {
        for (let i = 1; i <= boardSize; i++) {
            for (let j = 1; j <= boardSize; j++) {
                board.push(createCell(i, j));
            }
        }
    }

    function printBoard() {
        console.table(board);
    }

    return {
        createBoard,
        printBoard
    }
})();

gameBoard.createBoard();
gameBoard.printBoard();