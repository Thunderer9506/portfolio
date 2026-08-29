import { useCallback, useEffect, useRef, useState } from "react";

export const GRID_SIZE = 21;
const BASE_TICK_MS = 150;
const MIN_TICK_MS = 70;
const SPEEDUP_PER_FOOD = 3;
const HIGH_SCORE_KEY = "snake-high-score";

const DIRECTIONS = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 },
};
const OPPOSITE = { up: "down", down: "up", left: "right", right: "left" };

export function readHighScore() {
    try {
        const value = Number.parseInt(window.localStorage.getItem(HIGH_SCORE_KEY), 10);
        return Number.isNaN(value) || value < 0 ? 0 : value;
    } catch {
        return 0;
    }
}

function writeHighScore(value) {
    try {
        window.localStorage.setItem(HIGH_SCORE_KEY, String(value));
    } catch {
        // Storage can be unavailable (private mode); the session best still works.
    }
}

function spawnFood(snake) {
    const free = [];
    for (let y = 0; y < GRID_SIZE; y++) {
        for (let x = 0; x < GRID_SIZE; x++) {
            if (!snake.some((s) => s.x === x && s.y === y)) free.push({ x, y });
        }
    }
    if (free.length === 0) return null;
    return free[Math.floor(Math.random() * free.length)];
}

function createGameState() {
    const middle = Math.floor(GRID_SIZE / 2);
    const snake = [
        { x: middle, y: middle },
        { x: middle - 1, y: middle },
        { x: middle - 2, y: middle },
    ];
    return { snake, food: spawnFood(snake), direction: "right", queue: [] };
}

function roundedRect(ctx, x, y, width, height, radius) {
    if (typeof ctx.roundRect === "function") {
        ctx.roundRect(x, y, width, height, radius);
        return;
    }
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + width, y, x + width, y + height, radius);
    ctx.arcTo(x + width, y + height, x, y + height, radius);
    ctx.arcTo(x, y, x, y + height, radius);
    ctx.closePath();
}

function drawGame(canvas, game, theme) {
    if (!canvas || canvas.clientWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const cssSize = canvas.clientWidth;
    const pixelSize = Math.round(cssSize * dpr);
    if (canvas.width !== pixelSize) {
        canvas.width = pixelSize;
        canvas.height = pixelSize;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette =
        theme === "dark"
            ? {
                  board: "#18181b",
                  dots: "rgba(255, 255, 255, 0.08)",
                  body: "#d4d4d8",
                  head: "#fafafa",
                  eye: "#18181b",
                  food: "#93c5fd",
                  foodHalo: "rgba(147, 197, 253, 0.25)",
              }
            : {
                  board: "#ffffff",
                  dots: "rgba(24, 24, 27, 0.08)",
                  body: "#52525b",
                  head: "#18181b",
                  eye: "#ffffff",
                  food: "#2563eb",
                  foodHalo: "rgba(37, 99, 235, 0.2)",
              };

    const cell = cssSize / GRID_SIZE;

    ctx.fillStyle = palette.board;
    ctx.fillRect(0, 0, cssSize, cssSize);

    // Dot grid, echoing the site's hairline borders.
    ctx.fillStyle = palette.dots;
    for (let gx = 1; gx < GRID_SIZE; gx++) {
        for (let gy = 1; gy < GRID_SIZE; gy++) {
            ctx.beginPath();
            ctx.arc(gx * cell, gy * cell, 1, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Food, pulsing gently so it reads as "alive".
    if (game.food) {
        const foodX = (game.food.x + 0.5) * cell;
        const foodY = (game.food.y + 0.5) * cell;
        const pulse = Math.sin(Date.now() / 220) * cell * 0.05;
        ctx.fillStyle = palette.foodHalo;
        ctx.beginPath();
        ctx.arc(foodX, foodY, cell * 0.38 + pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = palette.food;
        ctx.beginPath();
        ctx.arc(foodX, foodY, cell * 0.26 + pulse, 0, Math.PI * 2);
        ctx.fill();
    }

    // Snake body, then head with little eyes facing the travel direction.
    game.snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? palette.head : palette.body;
        ctx.beginPath();
        roundedRect(ctx, segment.x * cell + 1.5, segment.y * cell + 1.5, cell - 3, cell - 3, cell * 0.32);
        ctx.fill();
    });

    const head = game.snake[0];
    const facing = DIRECTIONS[game.direction];
    const headX = (head.x + 0.5) * cell;
    const headY = (head.y + 0.5) * cell;
    ctx.fillStyle = palette.eye;
    for (const side of [-1, 1]) {
        const eyeX = headX + facing.x * cell * 0.16 + (facing.x === 0 ? side * cell * 0.18 : 0);
        const eyeY = headY + facing.y * cell * 0.16 + (facing.y === 0 ? side * cell * 0.18 : 0);
        ctx.beginPath();
        ctx.arc(eyeX, eyeY, Math.max(cell * 0.07, 1.5), 0, Math.PI * 2);
        ctx.fill();
    }
}

export function useSnakeGame({ theme }) {
    const canvasRef = useRef(null);
    const gameRef = useRef(createGameState());
    const phaseRef = useRef("idle");
    const scoreRef = useRef(0);
    const themeRef = useRef(theme);
    const stepRef = useRef(() => {});
    const drawRef = useRef(() => {});

    const [phase, setPhase] = useState("idle");
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(() => readHighScore());
    const [beatRecord, setBeatRecord] = useState(false);

    useEffect(() => {
        themeRef.current = theme;
    }, [theme]);

    const applyPhase = useCallback((next) => {
        phaseRef.current = next;
        setPhase(next);
    }, []);

    const endGame = useCallback(() => {
        applyPhase("over");
        if (scoreRef.current > readHighScore()) {
            writeHighScore(scoreRef.current);
            setHighScore(scoreRef.current);
            setBeatRecord(true);
        }
    }, [applyPhase]);

    useEffect(() => {
        stepRef.current = () => {
            const game = gameRef.current;
            if (game.queue.length > 0) {
                game.direction = game.queue.shift();
            }
            const delta = DIRECTIONS[game.direction];
            const head = game.snake[0];
            const nextX = head.x + delta.x;
            const nextY = head.y + delta.y;

            if (nextX < 0 || nextY < 0 || nextX >= GRID_SIZE || nextY >= GRID_SIZE) {
                endGame();
                return;
            }

            const eats = game.food && nextX === game.food.x && nextY === game.food.y;
            const body = eats ? game.snake : game.snake.slice(0, -1);
            if (body.some((s) => s.x === nextX && s.y === nextY)) {
                endGame();
                return;
            }

            game.snake = [{ x: nextX, y: nextY }, ...body];
            if (eats) {
                scoreRef.current += 1;
                setScore(scoreRef.current);
                game.food = spawnFood(game.snake);
                if (!game.food) {
                    endGame();
                }
            }
        };
    }, [applyPhase, endGame]);

    const queueDirection = useCallback((dir) => {
        const game = gameRef.current;
        if (phaseRef.current === "idle") {
            if (OPPOSITE[dir] === game.direction) return; // can't reverse into yourself at spawn
            game.direction = dir;
            phaseRef.current = "running";
            setPhase("running");
            return;
        }
        if (phaseRef.current !== "running") return;
        const last = game.queue.length > 0 ? game.queue[game.queue.length - 1] : game.direction;
        if (dir === last || OPPOSITE[dir] === last) return;
        if (game.queue.length < 3) {
            game.queue.push(dir);
        }
    }, []);

    const start = useCallback(() => {
        if (phaseRef.current !== "running") {
            phaseRef.current = "running";
            setPhase("running");
        }
    }, []);

    const pause = useCallback(() => {
        if (phaseRef.current === "running") {
            phaseRef.current = "paused";
            setPhase("paused");
        }
    }, []);

    const togglePause = useCallback(() => {
        if (phaseRef.current === "running") {
            phaseRef.current = "paused";
            setPhase("paused");
        } else if (phaseRef.current === "paused") {
            phaseRef.current = "running";
            setPhase("running");
        }
    }, []);

    const restart = useCallback(() => {
        gameRef.current = createGameState();
        scoreRef.current = 0;
        setScore(0);
        setBeatRecord(false);
        phaseRef.current = "running";
        setPhase("running");
    }, []);

    useEffect(() => {
        drawRef.current = () => drawGame(canvasRef.current, gameRef.current, themeRef.current);
    }, [theme]);

    // Fixed-step game loop: the snake moves on a timer, rendering stays smooth.
    useEffect(() => {
        let rafId;
        let lastTime = performance.now();
        let acc = 0;

        const frame = (now) => {
            rafId = requestAnimationFrame(frame);
            const elapsed = Math.min(now - lastTime, 250);
            lastTime = now;

            if (phaseRef.current === "running") {
                acc += elapsed;
                const tickMs = Math.max(MIN_TICK_MS, BASE_TICK_MS - scoreRef.current * SPEEDUP_PER_FOOD);
                while (acc >= tickMs && phaseRef.current === "running") {
                    acc -= tickMs;
                    stepRef.current();
                }
            } else {
                acc = 0;
            }
            drawRef.current();
        };

        rafId = requestAnimationFrame(frame);
        return () => cancelAnimationFrame(rafId);
    }, []);

    return { phase, score, highScore, beatRecord, canvasRef, queueDirection, start, pause, togglePause, restart };
}
