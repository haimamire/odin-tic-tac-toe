const game = (function() {
    let winner;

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

        function playCell(player, row, column) {
            for (let cell of board) {
                if (cell.cellRow !== row || cell.cellColumn !== column) {
                    continue;
                }
                if (isPlayed(cell)) {
                    console.log('Cell is already played');
                    break;
                }

                cell.played = true;
                cell.playedBy = player;
                break;
            }
        }

        function isPlayed(cell) {
            return cell.played;
        }

        function printBoard() {
            console.table(board);
        }

        return {
            printBoard,
            playCell
        }
    })();

    gameBoard.playCell('aaa', 1, 2);
    gameBoard.playCell('bbb', 1, 2);

    gameBoard.printBoard();

    const players = (function() {
        let player1;
        let player2;

        function createPlayer(name) {
            return { name };
        }

        function createPlayer1(name) {
            player1 = createPlayer(name);
        }

        function createPlayer2(name) {
            player2 = createPlayer(name);
        }

        function getPlayer1() {
            return player1;
        }
        function getPlayer2() {
            return player2;
        }

        function resetPlayers() {
            player1 = '';
            player2 = '';
        }

        function printPlayers() {
            console.log(player1);
            console.log(player2);
        }

        return {
            createPlayer1,
            createPlayer2,
            getPlayer1,
            getPlayer2,
            resetPlayers,
            printPlayers
        }
    })();

    function start() {
        winner = '';

        // players.createPlayer1(prompt(''));
        // players.createPlayer2(prompt(''));
    }

    function playRound(player, row, column) {
        gameBoard.playCell(player, row, column);
    }

    return {
        start,
        playRound,
    }

})();

game.start();