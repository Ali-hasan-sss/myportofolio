"use client";

import { useEffect, useRef } from "react";

const CHARS = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン{}<>/=;";

export default function HeroMatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let columns: number[] = [];
    let fontSize = 14;
    let columnCount = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fontSize = Math.max(11, Math.floor(w / 18));
      columnCount = Math.floor(w / fontSize);
      columns = Array.from({ length: columnCount }, () =>
        Math.random() * (h / fontSize)
      );
    };

    const draw = () => {
      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);
      const isDark = document.documentElement.classList.contains("dark");

      ctx.fillStyle = isDark
        ? "rgba(10, 10, 20, 0.1)"
        : "rgba(255, 255, 255, 0.12)";
      ctx.fillRect(0, 0, w, h);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < columnCount; i++) {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        const x = i * fontSize;
        const y = columns[i] * fontSize;

        const isHead = Math.random() > 0.96;
        if (isHead) {
          ctx.fillStyle = isDark
            ? "rgba(192, 132, 252, 0.95)"
            : "rgba(124, 58, 237, 0.9)";
          ctx.shadowColor = "rgba(59, 130, 246, 0.8)";
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = isDark
            ? "rgba(96, 165, 250, 0.6)"
            : "rgba(37, 99, 235, 0.65)";
          ctx.shadowBlur = 0;
        }

        ctx.fillText(char, x, y);

        if (y > h && Math.random() > 0.975) {
          columns[i] = 0;
        }
        columns[i] += 0.4 + Math.random() * 0.6;
      }

      ctx.shadowBlur = 0;
      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);

    return () => {
      cancelAnimationFrame(animationId);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="hero-matrix-panel hidden md:block">
      <div className="hero-matrix-header">
        <span className="hero-matrix-title">matrix.stream</span>
        <span className="hero-matrix-status">● live</span>
      </div>
      <canvas ref={canvasRef} className="hero-matrix-canvas" />
    </div>
  );
}
