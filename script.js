const game = (function() {
    const gameBoard = (function() {
        const board = [];
        const boardSize = 3;
        const gameContainerElem = document.querySelector('.game-container');

        // Create board
        for (let i = 1; i <= boardSize; i++) {
            for (let j = 1; j <= boardSize; j++) {
                const cell = createCell(i, j);
                board.push(cell);

                assignDOMCell(cell);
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

        function assignDOMCell(cell) {
            const cellElem = Object.assign(document.createElement('div'), {
                classList: 'cell',
                textContent: '-',
            });

            cellElem.addEventListener('click', (e) => {
                if (playRound(cell)) {
                    const cellSymbol = currentPlayer === players.getPlayer1() ? 'X' : 'O';
                    const cellClass = currentPlayer === players.getPlayer1() ? 'played-p1' : 'played-p2';

                    e.target.textContent = cellSymbol;
                    e.target.classList.add(cellClass);
                    
                    changeCurrentPlayer();
                }
            });

            gameContainerElem.appendChild(cellElem);
        }

        function getCell(row, column) {
            for (let cell of board) {
                if (cell.cellRow !== row || cell.cellColumn !== column) {
                    continue;
                }
                return cell;
            }
        }

        function getRow(row) {
            return board.filter(cell => cell.cellRow === row);
        }
        function getColumn(column) {
            return board.filter(cell => cell.cellColumn === column);
        }
        function getDiagonal(n) {
            switch (n) {
                case 1: {
                    return board.filter(cell => cell.cellRow === cell.cellColumn);
                }
                case 2: {
                    return board.filter(
                        (cell, index) => 
                            index !== 0
                            && index !== 8
                            && index % n === 0
                    );
                }
                default: {
                    break;
                }
            };
        }

        function playCell(player, cell) {
            if (isCellPlayed(cell)) return;

            cell.played = true;
            cell.playedBy = player;
        }

        function isCellPlayed(cell) {
            return cell.played;
        }

        function printBoard() {
            console.table(board);
        }

        function resetBoard() {
            for (let cell of board) {
                cell.played = false;
                cell.playedBy = '';
            }

            for (let cellElem of document.querySelectorAll('.cell')) {
                cellElem.textContent = '-';
                cellElem.classList = 'cell';
            }
        }

        return {
            getCell,
            getRow,
            getColumn,
            getDiagonal,
            playCell,
            isCellPlayed,
            printBoard,
            resetBoard,
        }
    })();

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

    players.createPlayer1('a');
    // players.createPlayer1(prompt('player1'));
    players.createPlayer2('b');
    // players.createPlayer2(prompt('player2'));

    let winner = null;
    let currentPlayer = players.getPlayer1();

    function restart() {
        winner = null;
        currentPlayer = players.getPlayer1();

        gameBoard.resetBoard();
    }

    function playRound(currentCell) {
        if (winner !== null) {
            alert('The game has already finished.');
            return false;
        }
        if (gameBoard.isCellPlayed(currentCell)) {
            return false;
        }

        gameBoard.playCell(currentPlayer, currentCell);

        winner = checkWinner(currentPlayer);
        if (winner !== null) {
            alert(`The winner is: ${winner.name}!`);
        }
        
        return true;
    }

    function changeCurrentPlayer() {
        if (currentPlayer === players.getPlayer1()) {
            currentPlayer = players.getPlayer2();
        } else {
            currentPlayer = players.getPlayer1();
        }
    }

    function checkWinner(player) {
        // Check rows
        for (let rowNumber = 1; rowNumber <= 3; rowNumber++) {
            const boardRow = gameBoard.getRow(rowNumber);

            if (playerCompletedLine(player, boardRow)) return player;
        }
        // Check columns
        for (let columnNumber = 1; columnNumber <= 3; columnNumber++) {
            const boardColumn = gameBoard.getColumn(columnNumber);

            if (playerCompletedLine(player, boardColumn)) return player;
        }
        // Check diagonals
        for (let i = 1; i <= 2; i++) {
            const boardLine = gameBoard.getDiagonal(i);

            if (playerCompletedLine(player, boardLine)) return player;
        }

        return null;
    }

    function playerCompletedLine(player, boardLine) {
        let samePlayerCount = 0;

        boardLine.forEach(cell => {
            if (cell.playedBy === player) {
                samePlayerCount++;
            }
        });
        
        if (samePlayerCount === 3) return true;
        return false;
    }

    return {
        restart
    }

})();

const controllersElem = document.querySelector('.controllers-container');
const restartBtn = Object.assign(document.createElement('button'), {
    textContent: 'Restart',
    classList: 'restart-btn'
});

restartBtn.addEventListener('click', () => {
    game.restart();
})

controllersElem.appendChild(restartBtn);