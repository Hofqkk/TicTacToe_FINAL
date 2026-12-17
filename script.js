const cells = document.querySelectorAll("#board button");
const message = document.getElementById("message");

const wins = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
];

let player = "X";
let moves = 0;
let gameOver = false;

for (const cell of cells) {
    cell.onclick = function () {

        if (gameOver || cell.textContent !== "") return;

        cell.textContent = player;
        moves++;

        // kontroluje řádky:

        for (const line of wins) {
            if (line.every(i => cells[i].textContent === player)) {
                for (const i of line) cells[i].className = "win";
                gameOver = true;
            }
        }

        if (gameOver) {
            message.textContent = "Vyhrál: " + player;
        } else if (moves === 9) {
            message.textContent = "Remíza!";
        } else {
            player = player === "X" ? "O" : "X";
            message.textContent = "Na tahu: " + player;
        }
    };
}