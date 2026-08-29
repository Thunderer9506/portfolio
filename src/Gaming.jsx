import { useState } from "react";
import { useTheme } from "./contexts/ThemeContext"
import Footer from "./components/section/Footer";
import { Button } from "./components/ui/button";
import SnakeGame from "./components/gaming/SnakeGame";
import { readHighScore } from "./components/gaming/useSnakeGame";

export default function Gaming() {
    const { theme } = useTheme()
    const [gameOpen, setGameOpen] = useState(false);
    const [bestScore, setBestScore] = useState(() => readHighScore());

    const closeGame = () => {
        setGameOpen(false);
        setBestScore(readHighScore());
    };

    return (
        <section className="min-h-screen flex flex-col">
            <div className="pt-10">
                <div className="text-center mb-4">
                    <h2 className={`font-light leading-tight transition-colors duration-500 font-body ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}
                        style={{ fontSize: 'clamp(2rem, 5vw, 2.5rem)', letterSpacing: '-0.01em' }}>
                        Gaming
                    </h2>
                </div>
                <div className="flex flex-col items-center gap-3 mb-5">
                    <Button
                        onClick={() => setGameOpen(true)}
                        aria-haspopup="dialog"
                        className={`w-20 h-20 sm:w-24 sm:h-24 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-xl flex items-center justify-center cursor-pointer ${
                            theme === 'dark'
                                ? 'bg-zinc-900 text-white border-2 border-neutral-700 hover:border-neutral-600 hover:bg-zinc-800'
                                : 'bg-white text-gray-900 border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                        }`}
                    >
                        <i className="fa-solid fa-staff-snake text-3xl sm:text-4xl" />
                    </Button>
                    <span className={`text-lg sm:text-xl font-medium transition-colors duration-500 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                        Snake Game
                    </span>
                    {bestScore > 0 && (
                        <span className={`text-sm transition-colors duration-500 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
                            <i className="fa-solid fa-trophy mr-1.5" aria-hidden="true" />
                            Best · {bestScore}
                        </span>
                    )}
                </div>
            </div>
            <Footer />
            {gameOpen && <SnakeGame onClose={closeGame} />}
        </section>
    );
}
