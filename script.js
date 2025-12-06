const gameBoard = (function() {
    const board = [];
    const boardSize = 3;

    // Create board
    for (let i = 1; i <= boardSize; i++) {
        for (let j = 1; j <= boardSize; j++) {
            board.push(createCell(i, j));
        }
    }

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

    function playCell(row, column, player) {
        for (let cell of board) {
            if (cell.cellRow !== row || cell.cellColumn !== column) {
                continue;
            }
            cell.played = true;
            cell.playedBy = player;
            break;
        }
    }

    function printBoard() {
        console.table(board);
    }

    return {
        printBoard,
        playCell
    }
})();

const players = (function() {
    let player1;
    let player2;

    function createPlayer(name) {
        return { name };
    }

    function resetPlayers() {
        player1 = '';
        player2 = '';
    }

    function createPlayer1(name) {
        player1 = createPlayer(name);
    }

    function createPlayer2(name) {
        player2 = createPlayer(name);
    }

    function printPlayers() {
        console.log(player1);
        console.log(player2);
    }

    return {
        createPlayer1,
        createPlayer2,
        resetPlayers,
        printPlayers
    }
})();

gameBoard.printBoard();
gameBoard.playCell(2, 3, 'poronga');
gameBoard.printBoard();

players.createPlayer1('a');
players.createPlayer2('b');

