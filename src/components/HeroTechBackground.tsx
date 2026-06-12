"use client";

import HeroCodeTerminal from "./HeroCodeTerminal";
import HeroMatrixRain from "./HeroMatrixRain";

const FLOATING_SYMBOLS = [
  { char: "{ }", top: "12%", left: "8%", delay: "0s", duration: "14s" },
  { char: "</>", top: "22%", left: "88%", delay: "2s", duration: "16s" },
  { char: "01", top: "68%", left: "6%", delay: "4s", duration: "18s" },
  { char: "fn", top: "78%", left: "82%", delay: "1s", duration: "15s" },
  { char: "=>", top: "45%", left: "4%", delay: "3s", duration: "17s" },
  { char: "[]", top: "55%", left: "92%", delay: "5s", duration: "13s" },
];

export default function HeroTechBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      <div className="hero-orb hero-orb-blue" />
      <div className="hero-orb hero-orb-purple" />
      <div className="hero-orb hero-orb-pink" />

      <div className="hero-perspective-grid" />
      <div className="hero-dot-matrix" />

      <div className="hero-data-line hero-data-line-1" />
      <div className="hero-data-line hero-data-line-2" />
      <div className="hero-data-line hero-data-line-3" />

      <div className="hero-scanline" />

      <HeroCodeTerminal />
      <HeroMatrixRain />

      {FLOATING_SYMBOLS.map((item, i) => (
        <span
          key={i}
          className="hero-float-symbol"
          style={{
            top: item.top,
            left: item.left,
            animationDelay: item.delay,
            animationDuration: item.duration,
          }}
        >
          {item.char}
        </span>
      ))}

      <div className="hero-corner hero-corner-tl" />
      <div className="hero-corner hero-corner-br" />
    </div>
  );
}
