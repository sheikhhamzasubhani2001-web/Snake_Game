const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const finalScoreElement = document.getElementById('final-score');
const gameOverScreen = document.getElementById('game-over');

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let score = 0;
let dx = 0;
let dy = 0;
let snake = [
    { x: 10, y: 10 },
    { x: 10, y: 11 },
    { x: 10, y: 12 }
];
let apple = { x: 5, y: 5 };
let gameSpeed = 100;
let gameLoopTimeout;
let changingDirection = false;

// Initial start
dx = 0;
dy = -1;

function main() {
    if (didGameEnd()) {
        showGameOver();
        return;
    }

    changingDirection = false;
    gameLoopTimeout = setTimeout(() => {
        clearCanvas();
        drawApple();
        advanceSnake();
        drawSnake();
        main();
    }, gameSpeed);
}

function clearCanvas() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawSnake() {
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#00ff41" : "#008f11";
        ctx.strokeStyle = "#0a0a0a";
        ctx.fillRect(part.x * gridSize, part.y * gridSize, gridSize, gridSize);
        ctx.strokeRect(part.x * gridSize, part.y * gridSize, gridSize, gridSize);
        
        // Glow effect for head
        if (index === 0) {
            ctx.shadowBlur = 10;
            ctx.shadowColor = "#00ff41";
        } else {
            ctx.shadowBlur = 0;
        }
    });
    ctx.shadowBlur = 0;
}

function advanceSnake() {
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    const didEatApple = snake[0].x === apple.x && snake[0].y === apple.y;
    if (didEatApple) {
        score += 10;
        scoreElement.innerHTML = score;
        createApple();
        // Increase speed for "Extreme" level
        if (gameSpeed > 40) {
            gameSpeed -= 2;
        }
    } else {
        snake.pop();
    }
}

function didGameEnd() {
    for (let i = 4; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) return true;
    }
    const hitLeftWall = snake[0].x < 0;
    const hitRightWall = snake[0].x > tileCount - 1;
    const hitTopWall = snake[0].y < 0;
    const hitBottomWall = snake[0].y > tileCount - 1;
    return hitLeftWall || hitRightWall || hitTopWall || hitBottomWall;
}

function createApple() {
    apple.x = Math.floor(Math.random() * tileCount);
    apple.y = Math.floor(Math.random() * tileCount);

    snake.forEach(part => {
        if (part.x === apple.x && part.y === apple.y) createApple();
    });
}

function drawApple() {
    ctx.fillStyle = "#ffff00";
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#ffff00";
    ctx.fillRect(apple.x * gridSize, apple.y * gridSize, gridSize, gridSize);
    ctx.shadowBlur = 0;
}

function changeDirection(event) {
    if (changingDirection) return;
    changingDirection = true;

    const keyPressed = event.keyCode;
    const LEFT_KEY = 37;
    const RIGHT_KEY = 39;
    const UP_KEY = 38;
    const DOWN_KEY = 40;

    const goingUp = dy === -1;
    const goingDown = dy === 1;
    const goingRight = dx === 1;
    const goingLeft = dx === -1;

    if (keyPressed === LEFT_KEY && !goingRight) {
        dx = -1;
        dy = 0;
    }
    if (keyPressed === UP_KEY && !goingDown) {
        dx = 0;
        dy = -1;
    }
    if (keyPressed === RIGHT_KEY && !goingLeft) {
        dx = 1;
        dy = 0;
    }
    if (keyPressed === DOWN_KEY && !goingUp) {
        dx = 0;
        dy = 1;
    }
}

function showGameOver() {
    gameOverScreen.classList.remove('hidden');
    finalScoreElement.innerHTML = score;
}

function resetGame() {
    score = 0;
    scoreElement.innerHTML = score;
    dx = 0;
    dy = -1;
    snake = [
        { x: 10, y: 10 },
        { x: 10, y: 11 },
        { x: 10, y: 12 }
    ];
    gameSpeed = 100;
    createApple();
    gameOverScreen.classList.add('hidden');
    clearTimeout(gameLoopTimeout);
    main();
}

document.addEventListener("keydown", changeDirection);
createApple();
main();
