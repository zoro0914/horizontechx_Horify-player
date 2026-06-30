import React from "react";

export default function SongInfo({ track, isPlaying }) {
  if (!track) return null;

  return (
    <div className="flex flex-col items-center gap-5 w-full">
      {/* Album Art with glow */}
      <div className="relative group">
        {/* Ambient glow behind the cover */}
        <div
          className={`absolute inset-0 rounded-full blur-2xl opacity-40 transition-opacity duration-700 ${
            isPlaying ? "opacity-60" : "opacity-20"
          }`}
          style={{
            background:
              "radial-gradient(circle, rgba(168,85,247,0.5) 0%, rgba(139,92,246,0.3) 50%, transparent 70%)",
          }}
        />
        {/* Cover Image */}
        <div
          className={`relative w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl transition-all duration-500 group-hover:border-purple-500/40 group-hover:shadow-purple-500/20 ${
            isPlaying ? "animate-spin-slow" : ""
          }`}
        >
          <img
            src={track.cover}
            alt={track.title}
            className="w-full h-full object-cover"
          />
          {/* Center hole */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-[#0a0a0f] border-2 border-white/10" />
          </div>
        </div>
      </div>

      {/* Song Details */}
      <div className="text-center space-y-1.5">
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight truncate max-w-[280px]">
          {track.title}
        </h2>
        <p className="text-sm text-purple-300/70 font-medium">{track.artist}</p>
        {track.genre && (
          <span className="inline-block text-xs px-3 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/20 mt-1">
            {track.genre}
          </span>
        )}
      </div>
    </div>
  );
}
