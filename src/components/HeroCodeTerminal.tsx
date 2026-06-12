"use client";

import { useEffect, useState } from "react";

const CODE_LINES = [
  { text: "const developer = {", delay: 0 },
  { text: '  name: "Ali Hasan",', delay: 400 },
  { text: '  role: "JS Developer",', delay: 800 },
  { text: "  stack: [", delay: 1200 },
  { text: '    "React", "Next.js",', delay: 1600 },
  { text: '    "TypeScript", "Node"', delay: 2000 },
  { text: "  ],", delay: 2400 },
  { text: "  build: () => createApp()", delay: 2800 },
  { text: "};", delay: 3200 },
];

export default function HeroCodeTerminal() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((v) => !v);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  useEffect(() => {
    if (visibleLines >= CODE_LINES.length) {
      const reset = setTimeout(() => {
        setVisibleLines(0);
        setCurrentChar(0);
      }, 4000);
      return () => clearTimeout(reset);
    }

    const line = CODE_LINES[visibleLines];
    const typingDelay = visibleLines === 0 ? 600 : 50;

    const timer = setTimeout(() => {
      if (currentChar < line.text.length) {
        setCurrentChar((c) => c + 1);
      } else {
        setVisibleLines((l) => l + 1);
        setCurrentChar(0);
      }
    }, visibleLines === 0 && currentChar === 0 ? line.delay : typingDelay);

    return () => clearTimeout(timer);
  }, [visibleLines, currentChar]);

  return (
    <div className="hero-code-terminal">
      <div className="hero-code-terminal-inner">
        <div className="hero-code-header">
          <span className="hero-code-dot hero-code-dot-red" />
          <span className="hero-code-dot hero-code-dot-yellow" />
          <span className="hero-code-dot hero-code-dot-green" />
          <span className="hero-code-filename">portfolio.tsx</span>
        </div>
        <div className="hero-code-body">
          <pre className="hero-code-pre">
            {CODE_LINES.slice(0, visibleLines).map((line, i) => (
              <div key={i} className="hero-code-line">
                <span className="hero-code-number">{i + 1}</span>
                <code>{line.text}</code>
              </div>
            ))}
            {visibleLines < CODE_LINES.length && (
              <div className="hero-code-line">
                <span className="hero-code-number">{visibleLines + 1}</span>
                <code>
                  {CODE_LINES[visibleLines].text.slice(0, currentChar)}
                  <span
                    className={`hero-code-cursor ${showCursor ? "opacity-100" : "opacity-0"}`}
                  >
                    |
                  </span>
                </code>
              </div>
            )}
          </pre>
        </div>
      </div>
    </div>
  );
}
