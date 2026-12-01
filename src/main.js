import Game from './game/game.js';

const el = document.getElementById('main');

if (el instanceof HTMLDivElement) {
    const game = new Game(el);
    game.runGame();
} else {
    alert('could not find an element to render the game to');
}
