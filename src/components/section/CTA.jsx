import { ArrowDownIcon, ArrowUpIcon, Handshake, Gamepad } from "lucide-react";
import { Button } from "../ui/button";
import { useTheme } from "../../contexts/ThemeContext";
import { Link } from "react-router-dom";
import { getCurrentCount, syncPendingAppreciations } from "../../utils/Appreciate";
import { useState, useEffect, useRef, useCallback } from "react";

const APPRECIATION_POST_ID = "Likes";

export default function Cta() {
    const { theme } = useTheme()
    const [appreciateCount, setAppreciateCount] = useState(0);
    const pendingClicks = useRef(0);
    const syncTimer = useRef(null);

    const syncToDatabase = useCallback(async () => {
        if (pendingClicks.current === 0) {
            return;
        }

        const clicksToSync = pendingClicks.current;
        pendingClicks.current = 0;

        const isSynced = await syncPendingAppreciations(clicksToSync, APPRECIATION_POST_ID);

        // Put clicks back in the buffer if the sync fails.
        if (!isSynced) {
            pendingClicks.current += clicksToSync;
        }
    }, []);

    useEffect(() => {
        getCurrentCount(APPRECIATION_POST_ID).then(count => {
            if (count !== undefined) setAppreciateCount(count);
        });
    }, []);

    useEffect(() => {
        const handleTabClose = () => {
            if (pendingClicks.current > 0) {
                void syncToDatabase();
            }
        };

        window.addEventListener('beforeunload', handleTabClose);

        return () => {
            window.removeEventListener('beforeunload', handleTabClose);
            if (syncTimer.current) {
                clearTimeout(syncTimer.current);
            }
            void syncToDatabase();
        };
    }, [syncToDatabase]);

    const handleAppreciateClick = () => {
        setAppreciateCount((prevCount) => prevCount + 1);
        pendingClicks.current += 1;

        if (syncTimer.current) {
            clearTimeout(syncTimer.current);
        }

        syncTimer.current = setTimeout(() => {
            void syncToDatabase();
        }, 2000);
    };
    
    return (
        <section className="flex flex-col items-center justify-center gap-6">
            <div>
                <h2 className={`font-light leading-tight transition-colors duration-500 font-body ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}
                    style={{ fontSize: 'clamp(2rem, 5vw, 2.5rem)', letterSpacing: '-0.01em' }}>
                    Let's connect
                </h2>
            </div>
            <p className={`text-lg text-center w-[60%] transition-colors duration-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Got something interesting to build, or just want to talk
                
                about why most software is held together with duct tape? 
                
                Let's connect.
            </p>
            <div className="flex items-center justify-center gap-4">
                <a href="/resume.pdf" download="Resume.pdf" target="_blank" rel="noopener noreferrer" >
                <Button className={`text-base font-medium p-5 transition-colors duration-500 ${
                    theme === 'dark' 
                        ? 'bg-white text-black hover:bg-gray-100' 
                        : 'bg-black text-white hover:bg-gray-800'
                }`}><ArrowDownIcon /> Resume</Button>
                </a>
                <Link to="/contact">
                    <Button variant="secondary" className={`text-base font-medium p-5 transition-colors duration-500 ${
                        theme === 'dark' 
                            ? 'bg-zinc-800 text-white hover:bg-zinc-700' 
                            : 'bg-gray-200 text-black hover:bg-gray-300'
                    }`}>Contact Me</Button>
                </Link>
            </div>
            <hr className={`my-5 w-[70%] transition-colors duration-500 ${theme === 'dark' ? 'border-neutral-600' : 'border-gray-300'}`}></hr>
            <div className="flex flex-col md:flex-row w-3/4 items-center justify-center gap-5">
                <a className="w-full" href="#header">
                <Button className={`cursor-pointer text-base font-medium p-5 h-full w-full flex flex-col items-center justify-center gap-1 transition-colors duration-500 ${
                    theme === 'dark'
                    ? 'bg-zinc-900 text-white hover:bg-zinc-800' 
                    : 'bg-white text-black hover:bg-gray-100'
                }`}>
                    <span className="inline-flex items-center gap-1" ><ArrowUpIcon />Back<ArrowUpIcon /></span>
                    <span>to Top</span>
                </Button>
                </a>
                <a className="w-full">
                <Button variant="secondary" className={`text-base font-medium p-5 h-full w-full flex flex-col items-center justify-center gap-1 transition-colors duration-500 ${
                    theme === 'dark' 
                        ? 'bg-zinc-800 text-white hover:bg-zinc-700' 
                        : 'bg-gray-200 text-black hover:bg-gray-300'
                }`} onClick={handleAppreciateClick}>
                    <span>Appreciate</span>
                    <span className="inline-flex items-center gap-1">{appreciateCount} <Handshake className="h-4 w-4" /></span>
                </Button>
                </a>
                <Link to="/gaming" className="w-full">
                    <Button className={`text-base font-medium p-5 h-full w-full flex flex-col items-center justify-center gap-1 transition-colors duration-500 ${
                        theme === 'dark' 
                            ? 'bg-zinc-900 text-white hover:bg-zinc-800' 
                            : 'bg-white text-black hover:bg-gray-100'
                    }`}>
                        <span>Gaming</span>
                        <span className="inline-flex items-center gap-1">Section <Gamepad className="h-4 w-4" /></span>
                    </Button>
                </Link>
            </div>
        </section>
    )
}