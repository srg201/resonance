"use client";
import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";
import { createNoise3D } from "simplex-noise";

// Wave palettes per theme (brand blue). Override with lightColors / darkColors.
const DARK_COLORS = ["#1447e6", "#3b82f6", "#6366f1", "#8b5cf6", "#22d3ee"];
const LIGHT_COLORS = ["#93c5fd", "#a5b4fc", "#c4b5fd", "#bfdbfe", "#67e8f9"];

export const WavyBackground = ({
  children,
  className,
  containerClassName,
  colors,
  lightColors = LIGHT_COLORS,
  darkColors = DARK_COLORS,
  waveWidth,
  backgroundFill,
  blur = 10,
  speed = "fast",
  waveOpacity = 0.5,
  waveYOffset = 250,
  ...props
}: {
  children?: any;
  className?: string;
  containerClassName?: string;
  /** Same colours in both themes (overrides lightColors / darkColors). */
  colors?: string[];
  lightColors?: string[];
  darkColors?: string[];
  waveWidth?: number;
  /** Canvas fill. Default: the theme's --background. "transparent": no fill. */
  backgroundFill?: string;
  blur?: number;
  speed?: "slow" | "fast";
  waveOpacity?: number;
  waveYOffset?: number;
  [key: string]: any;
}) => {
  // Created in init() (inside useEffect), not during render: createNoise3D()
  // uses Math.random(), which Cache Components forbids while prerendering.
  let noise: ReturnType<typeof createNoise3D>;
  let w: number,
    h: number,
    nt: number,
    i: number,
    x: number,
    ctx: any,
    canvas: any;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // The render loop reads the current theme colours from this ref, so a theme
  // switch recolours the canvas without restarting the animation.
  const themeRef = useRef({ background: "black", colors: colors ?? darkColors });
  useEffect(() => {
    const root = document.documentElement;
    // Read the theme that is applied right now: the `dark` class on <html> and
    // the resolved --background. (next-themes sets the class in its own effect,
    // which runs after ours, so reading on a theme-state change was too early.)
    const syncTheme = () => {
      const isDark = root.classList.contains("dark");
      themeRef.current = {
        background:
          backgroundFill ??
          getComputedStyle(root).getPropertyValue("--background").trim(),
        colors: colors ?? (isDark ? darkColors : lightColors),
      };
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [backgroundFill, colors, lightColors, darkColors]);

  const getSpeed = () => {
    switch (speed) {
      case "slow":
        return 0.001;
      case "fast":
        return 0.002;
      default:
        return 0.001;
    }
  };

  const init = () => {
    noise = createNoise3D();
    canvas = canvasRef.current;
    ctx = canvas.getContext("2d");
    w = ctx.canvas.width = window.innerWidth;
    h = ctx.canvas.height = window.innerHeight;
    ctx.filter = `blur(${blur}px)`;
    nt = 0;
    window.onresize = function () {
      w = ctx.canvas.width = window.innerWidth;
      h = ctx.canvas.height = window.innerHeight;
      ctx.filter = `blur(${blur}px)`;
    };
    render();
  };

  const drawWave = (n: number) => {
    const waveColors = themeRef.current.colors;
    nt += getSpeed();
    for (i = 0; i < n; i++) {
      ctx.beginPath();
      ctx.lineWidth = waveWidth || 50;
      ctx.strokeStyle = waveColors[i % waveColors.length];
      for (x = 0; x < w; x += 5) {
        var y = noise(x / 800, 0.3 * i, nt) * 100;
        ctx.lineTo(x, y + waveYOffset);
      }
      ctx.stroke();
      ctx.closePath();
    }
  };

  let animationId: number;
  const render = () => {
    const { background } = themeRef.current;
    ctx.globalAlpha = waveOpacity || 0.5;
    if (background === "transparent") {
      // Transparent: wipe the frame so the page background shows through.
      ctx.clearRect(0, 0, w, h);
    } else {
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, w, h);
    }
    drawWave(5);
    animationId = requestAnimationFrame(render);
  };

  useEffect(() => {
    init();
    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  const [isSafari, setIsSafari] = useState(false);
  useEffect(() => {
    // I'm sorry but i have got to support it on safari.
    setIsSafari(
      typeof window !== "undefined" &&
        navigator.userAgent.includes("Safari") &&
        !navigator.userAgent.includes("Chrome")
    );
  }, []);

  return (
    <div
      className={cn(
        "h-screen flex flex-col items-center justify-center",
        containerClassName
      )}
    >
      <canvas
        className="absolute inset-0 z-0"
        ref={canvasRef}
        id="canvas"
        style={{
          ...(isSafari ? { filter: `blur(${blur}px)` } : {}),
        }}
      ></canvas>
      <div className={cn("relative z-10", className)} {...props}>
        {children}
      </div>
    </div>
  );
};
