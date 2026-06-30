import React from "react";

export default function Visualizer({ isPlaying, volume }) {
  const barCount = 20;
  const bars = Array.from({ length: barCount }, (_, i) => ({
    id: i,
    waveClass: `animate-wave-${(i % 5) + 1}`,
    delay: `${(i * 0.12).toFixed(2)}s`,
  }));

  return (
    <div className="flex items-end justify-center gap-[3px] h-14 w-full px-6 py-3">
      {bars.map((bar) => (
        <div
          key={bar.id}
          className={`w-[3px] min-h-[3px] rounded-full transition-all duration-300 ${
            isPlaying
              ? `bg-gradient-to-t from-violet-600 via-purple-500 to-fuchsia-400 ${bar.waveClass}`
              : "bg-white/20"
          }`}
          style={{
            animationDelay: bar.delay,
            height: isPlaying ? undefined : "4px",
            transform: isPlaying
              ? `scaleY(${0.3 + volume * 0.7})`
              : "scaleY(0.3)",
            transformOrigin: "bottom",
          }}
        />
      ))}
    </div>
  );
}
