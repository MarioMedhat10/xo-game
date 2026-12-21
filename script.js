const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
let current = 'X';
let gameOver = false;

function play(cell) {
    if (gameOver || cell.textContent) return;
    cell.textContent = current;
    current = current === 'X' ? 'O' : 'X';
    statusText.textContent = `Player ${current}'s turn`;
}

cells.forEach(cell => cell.addEventListener('click', () => play(cell)));

function restart() {
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('win');
    });
    current = 'X';
    gameOver = false;
    statusText.textContent = "Player X's turn";
}

document.getElementById('restart').addEventListener('click', restart);