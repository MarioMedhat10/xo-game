const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
let current = 'X';
let gameOver = false;

function play(cell) {
    cell.textContent = current;
}

cells.forEach(cell => cell.addEventListener('click', () => play(cell)));