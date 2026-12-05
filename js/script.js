// Confirm before opening a play or account page.
for (const link of document.querySelectorAll("[data-message]")) {
    link.addEventListener("click", function (event) {
        const confirmed = window.confirm(link.dataset.message);
        if (!confirmed) {
            event.preventDefault();
        }
    });
}

// Switch between two pictures of the same chess position.
const boardImage = document.getElementById("board-image");
const boardSide = document.getElementById("board-side");
const flipButton = document.getElementById("flip-button");
let showingWhite = true;

flipButton.addEventListener("click", function () {
    showingWhite = !showingWhite;
    if (showingWhite) {
        boardImage.src = "images/chess-assets/board-white.png";
        boardImage.alt = "Chessboard after White plays e4, seen from White's side";
        boardSide.textContent = "1. e4 · White’s side";
    } else {
        boardImage.src = "images/chess-assets/board-black.png";
        boardImage.alt = "Chessboard after White plays e4, seen from Black's side";
        boardSide.textContent = "1. e4 · Black’s side";
    }
});
