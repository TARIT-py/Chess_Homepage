# Checkmate

Checkmate is a chess homepage designed for desktop browsers, created by Tarit for a web development assignment. It takes inspiration from the [Chess.com homepage](https://www.chess.com/) and uses its own logo, chess pieces, colors, and layout.

## Run the homepage

1. Download or clone the project folder.
2. Open `index.html` in a modern browser such as Chrome, Safari, or Firefox.

The homepage and its images work locally. Following links to Chess.com and social media requires internet access.

## How it works

- **HTML** uses a header, navigation, main sections, chessboard figure, and footer to structure the page.
- **CSS** uses Flexbox for rows and CSS Grid for the hero and feature cards.
- **JavaScript** asks for confirmation before opening play or account pages and switches between two board images when you click Flip Board.
- **Chessboard** shows the King’s Pawn Opening after White moves from e2 to e4. The two highlighted squares show where the pawn started and where it landed.
- **Accounts and matches** open on Chess.com when you choose OK in the browser’s confirmation message.

## Project files

- [index.html](index.html) contains the page structure and content.
- [css/style.css](css/style.css) contains the styling and desktop layout.
- [js/script.js](js/script.js) contains the button confirmations and board flip.
- [images/chess-assets](images/chess-assets/) contains the local logo, two chessboard views, feature illustrations, and social icons.
- [Desktop screenshot](screenshots/desktop.png) shows the complete homepage at 1440 pixels wide.
