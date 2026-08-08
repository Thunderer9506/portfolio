import { useTheme } from "@/contexts/ThemeContext"

export default function AboutMe() {
    const { theme } = useTheme()
    
    return (
        <div className="pt-10">
            <div className="text-center mb-4">
                <h2 className={`font-light leading-tight transition-colors duration-500 font-body ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}
                    style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em' }}>
                    About Me
                </h2>
            </div>
            <p  className={`leading-relaxed transition-colors duration-500 animate-fadeInUp animate-delay-200 font-body text-sm sm:text-base ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}
                style={{ lineHeight: '1.75' }}
            >
                I build backend systems and AI agents that do real work not demos. As a B.Tech CSE student (2028), my core strength is Python backend engineering: FastAPI, Flask, PostgreSQL, Redis, designing APIs and data layers that mirror production systems.
                <br></br><br></br>
                My most recent build, DevMind, is a multi-agent platform (LangGraph + FastAPI) that autonomously ingests GitHub repos, triages security vulnerabilities with a dual-LLM pipeline, and opens Pull Requests after human approval with a full auth/session/checkpointing layer behind it. It's the clearest expression of where I want to keep going: orchestrating models inside real software architecture, not just calling an API.
                <br></br><br></br>
                Other systems I've shipped: a Redis-buffered batch-processing backend that cut DB writes ~99% under simulated viral traffic, a full-stack AI quiz platform with payments and webhook handling, and a real-time exam proctoring system built with a 5-person team.
                <br></br><br></br>
                I care about depth over buzzwords, understanding how the tools I use actually work, not just that they work. Currently prepping for placements, grinding DSA, and looking for backend/AI engineering internships where the work has real stakes.
            </p>
        </div>
    )
}