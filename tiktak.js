// script.js
class TicTacToe {
    constructor() {
        this.board = Array(9).fill(null);
        this.currentPlayer = 'X';
        this.winner = null;
        this.scores = { X: 0, O: 0, draws: 0 };
        this.gameMode = 'pvp';
        
        this.winningCombinations = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];
        
        this.initializeGame();
    }
    
    initializeGame() {
        this.createBoard();
        this.setupEventListeners();
        this.updateDisplay();
    }
    
    createBoard() {
        const boardElement = document.getElementById('gameBoard');
        boardElement.innerHTML = '';
        
        for (let i = 0; i < 9; i++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.index = i;
            cell.addEventListener('click', () => this.makeMove(i));
            boardElement.appendChild(cell);
        }
    }
    
    setupEventListeners() {
        // Game mode buttons
        document.getElementById('pvpMode').addEventListener('click', () => this.setGameMode('pvp'));
        document.getElementById('aiMode').addEventListener('click', () => this.setGameMode('ai'));
        
        // Control buttons
        document.getElementById('resetScores').addEventListener('click', () => this.resetScores());
        document.getElementById('playAgain').addEventListener('click', () => this.resetGame());
    }
    
    setGameMode(mode) {
        this.gameMode = mode;
        this.resetGame();
        
        // Update UI
        document.getElementById('pvpMode').classList.toggle('active', mode === 'pvp');
        document.getElementById('aiMode').classList.toggle('active', mode === 'ai');
        document.getElementById('playerOLabel').textContent = mode === 'ai' ? 'AI (O)' : 'Player O';
        document.getElementById('currentModeBadge').textContent = 
            mode === 'pvp' ? 'Player vs Player' : 'Player vs AI';
    }
    
    makeMove(index) {
        if (this.board[index] || this.winner) return;
        
        // Update board
        this.board[index] = this.currentPlayer;
        
        // Check for winner
        const gameResult = this.checkWinner();
        if (gameResult) {
            this.winner = gameResult;
            this.updateScores(gameResult);
            this.showResult(gameResult);
        } else {
            // Switch player
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            
            // AI move if applicable
            if (this.gameMode === 'ai' && this.currentPlayer === 'O' && !this.winner) {
                setTimeout(() => this.makeAIMove(), 500);
            }
        }
        
        this.updateDisplay();
    }
    
    makeAIMove() {
        const availableMoves = this.board.map((cell, index) => cell === null ? index : null)
            .filter(val => val !== null);
        
        if (availableMoves.length === 0) return;
        
        // Simple AI strategy
        let move;
        
        // Try to win
        move = this.findWinningMove('O');
        if (move !== -1) {
            this.makeMove(move);
            return;
        }
        
        // Block opponent
        move = this.findWinningMove('X');
        if (move !== -1) {
            this.makeMove(move);
            return;
        }
        
        // Take center
        if (this.board[4] === null) {
            this.makeMove(4);
            return;
        }
        
        // Take corners
        const corners = [0, 2, 6, 8].filter(corner => this.board[corner] === null);
        if (corners.length > 0) {
            this.makeMove(corners[Math.floor(Math.random() * corners.length)]);
            return;
        }
        
        // Take any available move
        this.makeMove(availableMoves[Math.floor(Math.random() * availableMoves.length)]);
    }
    
    findWinningMove(player) {
        for (let i = 0; i < this.board.length; i++) {
            if (this.board[i] === null) {
                const testBoard = [...this.board];
                testBoard[i] = player;
                if (this.checkWinner(testBoard) === player) {
                    return i;
                }
            }
        }
        return -1;
    }
    
    checkWinner(board = this.board) {
        for (const combination of this.winningCombinations) {
            const [a, b, c] = combination;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }
        
        if (board.every(cell => cell !== null)) {
            return 'draw';
        }
        
        return null;
    }
    
    updateScores(result) {
        if (result === 'draw') {
            this.scores.draws++;
        } else {
            this.scores[result]++;
        }
    }
    
    showResult(result) {
        const message = result === 'draw' ? "It's a Draw!" : `Player ${result} Wins! 🎉`;
        const description = result === 'draw' ? "Great game! Try again." : `Congratulations on the victory!`;
        
        this.showToast(message, description);
    }
    
    showToast(title, message) {
        const toast = document.getElementById('toast');
        const toastTitle = document.getElementById('toastTitle');
        const toastMessage = document.getElementById('toastMessage');
        
        toastTitle.textContent = title;
        toastMessage.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
    
    resetGame() {
        this.board = Array(9).fill(null);
        this.currentPlayer = 'X';
        this.winner = null;
        this.updateDisplay();
    }
    
    resetScores() {
        this.scores = { X: 0, O: 0, draws: 0 };
        this.updateDisplay();
    }
    
    updateDisplay() {
        // Update board cells
        const cells = document.querySelectorAll('.cell');
        cells.forEach((cell, index) => {
            const value = this.board[index];
            cell.textContent = value || '';
            cell.className = `cell ${value ? value.toLowerCase() : ''} ${value || this.winner ? 'disabled' : ''}`;
        });
        
        // Update scores
        document.getElementById('scoreX').textContent = this.scores.X;
        document.getElementById('scoreO').textContent = this.scores.O;
        document.getElementById('scoreDraws').textContent = this.scores.draws;
        
        // Update game status
        const gameStatus = document.getElementById('gameStatus');
        const gameResult = document.getElementById('gameResult');
        const resultMessage = document.getElementById('resultMessage');
        
        if (this.winner) {
            gameStatus.style.display = 'none';
            gameResult.style.display = 'block';
            resultMessage.textContent = this.winner === 'draw' ? "It's a Draw!" : `Player ${this.winner} Wins! 🎉`;
        } else {
            gameStatus.style.display = 'block';
            gameResult.style.display = 'none';
            document.getElementById('currentPlayer').textContent = this.currentPlayer;
            document.getElementById('currentPlayer').style.color = 
                this.currentPlayer === 'X' ? '#e94560' : '#9b59b6';
        }
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});