import { useState, useEffect, useRef } from "react";
import { useTheme } from "../../contexts/ThemeContext";

const socialLinks = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Thunderer9506",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
    color: "#e2e8f0",
    bg: "#1e293b",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shaurya-srivastava001/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: "#bfdbfe",
    bg: "#1d4ed8",
  },
  {
    id: "mail",
    label: "Email",
    href: "https://mail.google.com/mail?view=cm&to=work.shaurya9506@gmail.com&body=Hi%20shaurya,nice%20to%20connect%20with%20you",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    color: "#fde68a",
    bg: "#d97706",
  },
  {
    id: "twitter",
    label: "Twitter / X",
    href: "https://x.com/ShauryaSri88742",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    color: "#e2e8f0",
    bg: "#0f172a",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    href: "https://leetcode.com/u/shaurya_the_coder/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
      </svg>
      
    ),
    color: "#ffd6a5",
    bg: "#ffa116",
  },
];

const ORBIT_RADIUS = 120;
const ICON_SIZE = 48;

export default function OrbitLinks() {
  const { theme } = useTheme();
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [angle, setAngle] = useState(0);
  const angleRef = useRef(0);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(null);
  const SPEED = 0.4; // degrees per ms * 1000 = ~0.4 deg/frame at 60fps

  useEffect(() => {
    const animate = (timestamp) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const delta = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      if (!isPaused) {
        angleRef.current = (angleRef.current + SPEED * (delta / 16.67)) % 360;
        setAngle(angleRef.current);
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isPaused]);

  const getPosition = (index, totalItems, baseAngle) => {
    const step = 360 / totalItems;
    const itemAngle = ((baseAngle + step * index) * Math.PI) / 180;
    return {
      x: Math.cos(itemAngle) * ORBIT_RADIUS,
      y: Math.sin(itemAngle) * ORBIT_RADIUS,
    };
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&family=Playfair+Display:ital@1&display=swap');

        .orbit-icon {
          position: absolute;
          width: ${ICON_SIZE}px;
          height: ${ICON_SIZE}px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
                      box-shadow 0.25s ease;
          transform: translate(-50%, -50%);
          text-decoration: none;
        }

        .orbit-icon:hover {
          transform: translate(-50%, -50%) scale(1.25);
        }

        .orbit-ring {
          position: absolute;
          border-radius: 50%;
          border: 1.5px dashed ${theme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'};
          pointer-events: none;
        }

        .center-blob {
          position: relative;
          z-index: 10;
          text-align: center;
        }

        .tooltip {
          position: absolute;
          bottom: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%);
          background: ${theme === 'dark' ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.08)'};
          backdrop-filter: blur(8px);
          border: 1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'};
          color: ${theme === 'dark' ? '#e2e8f0' : '#1f2937'};
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.08em;
          padding: 4px 10px;
          border-radius: 20px;
          white-space: nowrap;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.2s ease;
        }

        .orbit-icon:hover .tooltip {
          opacity: 1;
        }

        .glow-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: rgba(255,255,255,0.3);
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
      `}</style>

      {/* Heading */}
      

      {/* Orbit system */}
      <div
        style={{
          position: "relative",
          width: (ORBIT_RADIUS + ICON_SIZE / 2 + 16) * 2,
          height: (ORBIT_RADIUS + ICON_SIZE / 2 + 16) * 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Dashed orbit ring */}
        <div
          className="orbit-ring"
          style={{
            width: ORBIT_RADIUS * 2,
            height: ORBIT_RADIUS * 2,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />

        {/* Subtle inner ring */}
        <div
          className="orbit-ring"
          style={{
            width: ORBIT_RADIUS * 2 * 0.55,
            height: ORBIT_RADIUS * 2 * 0.55,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            borderColor: "rgba(255,255,255,0.04)",
          }}
        />

        {/* Center content */}
        <div className="center-blob">
          <p
            style={{
              marginTop: "10px",
              fontSize: "11px",
              color: theme === 'dark' ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.25)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            {isPaused ? "hover to open" : "orbiting"}
          </p>
        </div>

        {/* Orbiting icons */}
        {socialLinks.map((link, i) => {
          const pos = getPosition(i, socialLinks.length, angle);
          const isHovered = hoveredId === link.id;

          return (
            <a
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="orbit-icon"
              style={{
                left: `calc(50% + ${pos.x}px)`,
                top: `calc(50% + ${pos.y}px)`,
                background: isHovered ? link.bg : (theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'),
                border: isHovered
                  ? `1.5px solid ${link.bg}`
                  : `1.5px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
                color: isHovered ? link.color : (theme === 'dark' ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.55)'),
                boxShadow: isHovered
                  ? `0 0 20px ${link.bg}66, 0 0 40px ${link.bg}22`
                  : "none",
                backdropFilter: "blur(6px)",
                zIndex: isHovered ? 20 : 10,
              }}
              onMouseEnter={() => {
                setIsPaused(true);
                setHoveredId(link.id);
              }}
              onMouseLeave={() => {
                setIsPaused(false);
                setHoveredId(null);
              }}
            >
              {link.icon}
              <span className="tooltip">{link.label}</span>
            </a>
          );
        })}
      </div>

      {/* Subtle hint text */}
      <p
        style={{
          marginTop: "48px",
          fontSize: "12px",
          color: theme === 'dark' ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)",
          letterSpacing: "0.15em",
        }}
      >
        hover any link to pause
      </p>
    </div>
  );
}