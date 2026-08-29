import { useEffect, useRef } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { useSnakeGame } from "./useSnakeGame";

const KEY_DIRECTIONS = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right",
    w: "up",
    s: "down",
    a: "left",
    d: "right",
    W: "up",
    S: "down",
    A: "left",
    D: "right",
};

function PadButton({ icon, label, onPress, className }) {
    return (
        <button
            type="button"
            aria-label={label}
            onPointerDown={(event) => {
                event.preventDefault();
                onPress();
            }}
            className={className}
        >
            <i className={`fa-solid ${icon} text-lg`} />
        </button>
    );
}

export default function SnakeGame({ onClose }) {
    const { theme } = useTheme();
    const dark = theme === "dark";
    const panelRef = useRef(null);
    const swipeStartRef = useRef(null);

    const { phase, score, highScore, beatRecord, canvasRef, queueDirection, start, pause, togglePause, restart } =
        useSnakeGame({ theme });

    const reduceMotion =
        typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const liveRecord = score > highScore && score > 0;
    const displayBest = Math.max(highScore, score);

    const overlayAction =
        phase === "idle" ? start : phase === "paused" ? togglePause : phase === "over" ? restart : undefined;

    // Keyboard: arrows/WASD move, Space pauses or (re)starts, Enter restarts, Esc exits.
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                event.preventDefault();
                onClose();
                return;
            }
            const direction = KEY_DIRECTIONS[event.key];
            if (direction) {
                event.preventDefault();
                queueDirection(direction);
                return;
            }
            if (event.key === " ") {
                event.preventDefault();
                if (phase === "over") restart();
                else if (phase === "idle") start();
                else togglePause();
                return;
            }
            if (event.key === "Enter" && phase === "over") {
                event.preventDefault();
                restart();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [phase, queueDirection, restart, start, togglePause, onClose]);

    // Auto-pause when the tab or window loses focus mid-run.
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.hidden) pause();
        };
        window.addEventListener("blur", pause);
        document.addEventListener("visibilitychange", handleVisibilityChange);
        return () => {
            window.removeEventListener("blur", pause);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
        };
    }, [pause]);

    // Lock page scroll behind the modal and put focus on the panel.
    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        panelRef.current?.focus();
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    const handlePointerDown = (event) => {
        swipeStartRef.current = { x: event.clientX, y: event.clientY };
    };

    const handlePointerUp = (event) => {
        const swipeStart = swipeStartRef.current;
        swipeStartRef.current = null;
        if (!swipeStart) return;
        const dx = event.clientX - swipeStart.x;
        const dy = event.clientY - swipeStart.y;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
        if (Math.abs(dx) > Math.abs(dy)) queueDirection(dx > 0 ? "right" : "left");
        else queueDirection(dy > 0 ? "down" : "up");
    };

    const padButtonClass = `h-12 rounded-lg border-2 flex items-center justify-center transition-colors duration-300 select-none ${
        dark
            ? "bg-zinc-900 text-white border-neutral-700 active:bg-zinc-800"
            : "bg-white text-gray-900 border-gray-300 active:bg-gray-100"
    }`;

    const overlayBackdrop = `absolute inset-2 rounded-lg backdrop-blur-sm flex flex-col items-center justify-center gap-3 text-center px-4 cursor-pointer ${
        dark ? "bg-zinc-950/70 text-slate-100" : "bg-white/70 text-gray-900"
    }`;

    const primaryButtonClass = `px-5 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer ${
        dark ? "bg-white text-black hover:bg-gray-200" : "bg-black text-white hover:bg-gray-800"
    }`;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Snake game"
        >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <div
                ref={panelRef}
                tabIndex={-1}
                className={`relative w-full max-w-md rounded-xl border-2 p-5 sm:p-6 outline-none select-none transition-colors duration-500 ${
                    dark
                        ? "bg-zinc-900 border-neutral-700 text-white"
                        : "bg-white border-gray-200 text-gray-900 shadow-2xl"
                } ${reduceMotion ? "" : "animate-scaleIn"}`}
            >
                <div className="flex items-start justify-between mb-5">
                    <div>
                        <p
                            className={`text-xs font-medium tracking-wider mb-1 font-display ${
                                dark ? "text-white/30" : "text-black/30"
                            }`}
                        >
                            arcade
                        </p>
                        <h3 className="text-2xl font-bold font-display">Snake</h3>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close game"
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300 cursor-pointer ${
                            dark ? "text-gray-400 hover:text-white hover:bg-zinc-800" : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                        }`}
                    >
                        <i className="fa-solid fa-xmark text-lg" />
                    </button>
                </div>

                <div className="flex items-center justify-center gap-3 mb-4">
                    <span
                        className={`px-4 py-1.5 rounded-full border-2 text-sm font-medium tabular-nums transition-colors duration-500 ${
                            dark ? "border-neutral-700 bg-zinc-900 text-gray-300" : "border-gray-200 bg-gray-50 text-gray-600"
                        }`}
                    >
                        Score <span className="font-bold">{score}</span>
                    </span>
                    <span
                        className={`px-4 py-1.5 rounded-full border-2 text-sm font-medium tabular-nums transition-colors duration-500 ${
                            liveRecord
                                ? dark
                                    ? "border-blue-800 bg-blue-900/50 text-blue-300"
                                    : "border-blue-200 bg-blue-100 text-blue-800"
                                : dark
                                  ? "border-neutral-700 bg-zinc-900 text-gray-300"
                                  : "border-gray-200 bg-gray-50 text-gray-600"
                        }`}
                    >
                        Best <span className="font-bold">{displayBest}</span>
                    </span>
                </div>

                <div
                    className={`relative rounded-xl border-2 p-2 transition-colors duration-500 ${
                        dark ? "bg-zinc-950 border-neutral-800" : "bg-gray-50 border-gray-200 shadow-lg"
                    }`}
                    onPointerDown={handlePointerDown}
                    onPointerUp={handlePointerUp}
                >
                    <canvas ref={canvasRef} className="block w-full aspect-square rounded-lg touch-none" />

                    {phase !== "running" && (
                        <div className={overlayBackdrop} onClick={overlayAction}>
                            {phase === "idle" && (
                                <>
                                    <i className="fa-solid fa-gamepad text-3xl opacity-60" aria-hidden="true" />
                                    <p className="font-display font-bold text-xl">Ready?</p>
                                    <p className={`text-xs ${dark ? "text-gray-400" : "text-gray-500"}`}>
                                        Arrows, WASD or swipe to move
                                    </p>
                                    <button
                                        type="button"
                                        className={primaryButtonClass}
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            start();
                                        }}
                                    >
                                        Start game
                                    </button>
                                </>
                            )}
                            {phase === "paused" && (
                                <>
                                    <i className="fa-solid fa-pause text-3xl opacity-60" aria-hidden="true" />
                                    <p className="font-display font-bold text-xl">Paused</p>
                                    <p className={`text-xs ${dark ? "text-gray-400" : "text-gray-500"}`}>
                                        Space or tap to resume
                                    </p>
                                </>
                            )}
                            {phase === "over" && (
                                <>
                                    <p className="font-display font-bold text-xl">Game over</p>
                                    <p className={`text-sm ${dark ? "text-gray-300" : "text-gray-600"}`}>
                                        You scored <span className="font-bold">{score}</span>
                                    </p>
                                    {beatRecord && (
                                        <span
                                            className={`px-3 py-1 rounded-full border text-xs font-medium ${
                                                dark
                                                    ? "border-blue-800 bg-blue-900/50 text-blue-300"
                                                    : "border-blue-200 bg-blue-100 text-blue-800"
                                            }`}
                                        >
                                            <i className="fa-solid fa-trophy mr-1.5" aria-hidden="true" />
                                            New best score!
                                        </span>
                                    )}
                                    <button
                                        type="button"
                                        className={primaryButtonClass}
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            restart();
                                        }}
                                    >
                                        <i className="fa-solid fa-rotate-right mr-2" aria-hidden="true" />
                                        Play again
                                    </button>
                                    <p className={`text-xs ${dark ? "text-gray-500" : "text-gray-400"}`}>or press Enter</p>
                                </>
                            )}
                        </div>
                    )}
                </div>

                <p className={`hidden sm:block text-center text-xs mt-3 ${dark ? "text-gray-500" : "text-gray-500"}`}>
                    Arrows / WASD to move · Space to pause · Esc to exit
                </p>
                <p className={`sm:hidden text-center text-xs mt-3 ${dark ? "text-gray-500" : "text-gray-500"}`}>
                    Swipe to steer · pause below
                </p>

                <div className="grid grid-cols-3 gap-2 w-44 mx-auto mt-4 sm:hidden" aria-label="Direction pad">
                    <span />
                    <PadButton icon="fa-chevron-up" label="Move up" onPress={() => queueDirection("up")} className={padButtonClass} />
                    <span />
                    <PadButton icon="fa-chevron-left" label="Move left" onPress={() => queueDirection("left")} className={padButtonClass} />
                    <PadButton
                        icon={phase === "running" ? "fa-pause" : "fa-play"}
                        label={phase === "running" ? "Pause" : "Play"}
                        onPress={() => {
                            if (phase === "over") restart();
                            else if (phase === "idle") start();
                            else togglePause();
                        }}
                        className={padButtonClass}
                    />
                    <PadButton icon="fa-chevron-right" label="Move right" onPress={() => queueDirection("right")} className={padButtonClass} />
                    <span />
                    <PadButton icon="fa-chevron-down" label="Move down" onPress={() => queueDirection("down")} className={padButtonClass} />
                    <span />
                </div>
            </div>
        </div>
    );
}
