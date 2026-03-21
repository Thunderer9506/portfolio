import { useTheme } from "./contexts/ThemeContext"
import Footer from "./components/section/Footer";

export default function Gaming() {
    const { theme } = useTheme()
    return (
        <section className="min-h-screen flex flex-col">
            <div className="my-20">
                <h1 className={`font-light text-center leading-tight transition-colors duration-500 font-body ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`} style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em' }}>   
                    Coming Soon...
                </h1>
            </div>
            <Footer />
        </section>
    );
}