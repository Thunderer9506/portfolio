import { useTheme } from "@/contexts/ThemeContext"

export default function AboutMe() {
    const { theme } = useTheme()
    
    return (
        <div className="pt-10">
            <div className="text-center mb-8">
                <p className={`text-xs font-medium tracking-wider mb-2 transition-colors duration-500 font-display ${theme === 'dark' ? 'text-white/30' : 'text-black/30'}`}>
                    about me
                </p>
                <h2 className={`font-light leading-tight transition-colors duration-500 font-body ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}
                    style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em' }}>
                    About Me
                </h2>
            </div>
            <p  className={`leading-relaxed transition-colors duration-500 animate-fadeInUp animate-delay-200 font-body text-sm sm:text-base ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}
                style={{ lineHeight: '1.75' }}
            >
                Hey, I'm Shaurya Srivastava — a CS student at IILM University, Greater Noida, who spends way too much time thinking about how things work under the hood.
                <br /><br />
                Python is my language of choice, I speak JavaScript when the frontend demands it, and C++ only comes out when LeetCode is involved. My current obsession is recreational programming — building things like Git and databases from scratch, not because anyone asked me to, but because understanding why something works is more satisfying than just knowing that it does.
                <br /><br />
                I care about architecture more than I probably should. If a system isn't clean, predictable, and built to last, it's going to bother me — and I'm going to fix it. I like building things that solve real problems, not just things that look good in a README.
                <br /><br />
                When I'm not deep in a rabbit hole, I'm traveling somewhere new, halfway through an anime I told myself I'd finish in a weekend, or losing at a video game I swore I'd get better at.
                <br /><br />
                Currently studying, building, and open to internships where the work actually matters.
            </p>
        </div>
    )
}