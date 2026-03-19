import { ArrowDownIcon, ArrowUpIcon, Handshake, Gamepad } from "lucide-react";
import { Button } from "../ui/button";
import { useTheme } from "../../contexts/ThemeContext";

export default function Cta() {
    const { theme } = useTheme()
    
    return (
        <section className="flex flex-col items-center justify-center gap-6 mb-16">
            <div className="text-center mb-8">
                <p className={`text-xs font-medium tracking-wider mb-2 transition-colors duration-500 font-display ${theme === 'dark' ? 'text-white/30' : 'text-black/30'}`}>
                    get in touch
                </p>
                <h2 className={`font-light leading-tight transition-colors duration-500 font-body ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}
                    style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em' }}>
                    Let's connect
                </h2>
            </div>
            <p className={`text-lg text-center w-[60%] transition-colors duration-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Got something interesting to build, or just want to talk
                
                about why most software is held together with duct tape? 
                
                Let's connect.
            </p>
            <div className="flex items-center justify-center gap-4">
                <Button className={`text-base font-medium p-5 transition-colors duration-500 ${
                    theme === 'dark' 
                        ? 'bg-white text-black hover:bg-gray-100' 
                        : 'bg-black text-white hover:bg-gray-800'
                }`}><ArrowDownIcon /> Resume</Button>
                <Button variant="secondary" className={`text-base font-medium p-5 transition-colors duration-500 ${
                    theme === 'dark' 
                        ? 'bg-zinc-800 text-white hover:bg-zinc-700' 
                        : 'bg-gray-200 text-black hover:bg-gray-300'
                }`}>Contact Me</Button>
            </div>
            <hr className={`my-5 w-[70%] transition-colors duration-500 ${theme === 'dark' ? 'border-neutral-600' : 'border-gray-300'}`}></hr>
            <div className="grid w-[70%] grid-cols-1 gap-3 h-22 md:grid-cols-3">
                <Button className={` cursor-pointer text-base font-medium p-5 h-full w-full flex flex-col items-center justify-center gap-1 transition-colors duration-500 ${
                    theme === 'dark' 
                        ? 'bg-zinc-900 text-white hover:bg-zinc-800' 
                        : 'bg-white text-black hover:bg-gray-100'
                }`}>
                    <span className="inline-flex items-center gap-1" ><ArrowUpIcon />Back<ArrowUpIcon /></span>
                    <span>to Top</span>
                </Button>
                <Button variant="secondary" className={`text-base font-medium p-5 h-full w-full flex flex-col items-center justify-center gap-1 transition-colors duration-500 ${
                    theme === 'dark' 
                        ? 'bg-zinc-800 text-white hover:bg-zinc-700' 
                        : 'bg-gray-200 text-black hover:bg-gray-300'
                }`}>
                    <span>Appreciate</span>
                    <span className="inline-flex items-center gap-1">30000 <Handshake className="h-4 w-4" /></span>
                </Button>
                <Button className={`text-base font-medium p-5 h-full w-full flex flex-col items-center justify-center gap-1 transition-colors duration-500 ${
                    theme === 'dark' 
                        ? 'bg-zinc-900 text-white hover:bg-zinc-800' 
                        : 'bg-white text-black hover:bg-gray-100'
                }`}>
                    <span>Gaming</span>
                    <span className="inline-flex items-center gap-1">Section <Gamepad className="h-4 w-4" /></span>
                </Button>
            </div>
        </section>
    )
}