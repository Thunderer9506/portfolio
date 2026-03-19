import { useState, useEffect, useRef } from "react";

const socialLinks = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com",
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
    href: "https://linkedin.com",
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
    href: "mailto:hello@example.com",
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
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    color: "#e2e8f0",
    bg: "#0f172a",
  },
  {
    id: "dribbble",
    label: "Dribbble",
    href: "https://dribbble.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.017-8.04 6.39 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.814zm-11.62-2.073c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.176zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.477 0-.946.04-1.4.112zm10.572 4.41c-.22.32-1.934 2.546-5.738 4.098.24.49.47.985.68 1.485.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.3-6.44z" />
      </svg>
    ),
    color: "#fecdd3",
    bg: "#e11d48",
  },
];

const ORBIT_RADIUS = 120;
const ICON_SIZE = 48;

export default function OrbitLinks() {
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
          border: 1.5px dashed rgba(255,255,255,0.12);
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
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.1);
          color: #e2e8f0;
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
          {/* <div
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: "radial-gradient(circle at 40% 35%, rgba(255,255,255,0.08), transparent 70%)",
              border: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backdropFilter: "blur(4px)",
            }}
          >
            <span style={{ fontSize: "28px" }}>👋</span>
          </div> */}
          <p
            style={{
              marginTop: "10px",
              fontSize: "11px",
              color: "rgba(255,255,255,0.25)",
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
              target={link.href.startsWith("mailto") ? "_self" : "_blank"}
              rel="noopener noreferrer"
              className="orbit-icon"
              style={{
                left: `calc(50% + ${pos.x}px)`,
                top: `calc(50% + ${pos.y}px)`,
                background: isHovered ? link.bg : "rgba(255,255,255,0.05)",
                border: isHovered
                  ? `1.5px solid ${link.bg}`
                  : "1.5px solid rgba(255,255,255,0.1)",
                color: isHovered ? link.color : "rgba(255,255,255,0.55)",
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
          color: "rgba(255,255,255,0.2)",
          letterSpacing: "0.15em",
        }}
      >
        hover any link to pause
      </p>
    </div>
  );
}