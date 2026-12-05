"use client";

import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";

export function WhiteNoiseOverlay() {
  const { theme } = useTheme();
  const [frames, setFrames] = useState<string[]>([]);
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const size = 180;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const generated: string[] = [];
    for (let f = 0; f < 4; f++) {
      const imageData = ctx.createImageData(size, size);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const isBright = Math.random() > 0.5;
        const val = isBright ? 255 : 0;
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = Math.floor(Math.random() * 255);
      }
      ctx.putImageData(imageData, 0, 0);
      generated.push(canvas.toDataURL("image/png"));
    }

    setFrames(generated);
  }, []);

  useEffect(() => {
    if (frames.length === 0) return;
    const id = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length);
    }, 80);
    return () => clearInterval(id);
  }, [frames]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 ${
        theme === "dark" ? "opacity-[0.14]" : "opacity-[0.045]"
      }`}
      style={{
        backgroundImage: frames[frameIndex] ? `url(${frames[frameIndex]})` : undefined,
        backgroundRepeat: "repeat",
        backgroundSize: "180px 180px",
        imageRendering: "pixelated",
      }}
    />
  );
}
