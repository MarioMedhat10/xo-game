const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
let current = 'X';
let gameOver = false;

function play(cell) {
    if (gameOver || cell.textContent) return;
    cell.textContent = current;
    if (checkResult()) return;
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

const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function checkResult() {
    const win = lines.find(line => line.every(i => cells[i].textContent === current));
    if (win) {
        gameOver = true;
        statusText.textContent = `Player ${current} wins!`;
        win.forEach(i => cells[i].classList.add('win'));
        addScore(current);
        return true;
    }

    if ([...cells].every(cell => cell.textContent)) {
        gameOver = true;
        statusText.textContent = "It's a draw!";
        addScore('D');
        return true;
    }
    return false;
}

const score = { X: 0, O: 0, D: 0 };

function addScore(key) {
    score[key]++;
    document.getElementById(`score-${key}`).textContent = score[key];
}

document.getElementById('reset').addEventListener('click', () => {
    for (const key in score) {
        score[key] = 0;
        document.getElementById(`score-${key}`).textContent = 0;
    }
    restart();
});