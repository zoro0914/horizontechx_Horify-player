import React from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Volume2,
  VolumeX,
  Volume1,
} from "lucide-react";

function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function PlayerControls({
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
  currentTime,
  duration,
  onSeek,
  volume,
  onVolumeChange,
  isShuffle,
  onToggleShuffle,
  repeatMode,
  onToggleRepeat,
}) {
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeek = (e) => {
    const value = parseFloat(e.target.value);
    onSeek(value);
  };

  const getVolumeIcon = () => {
    if (volume === 0) return <VolumeX size={18} />;
    if (volume < 0.5) return <Volume1 size={18} />;
    return <Volume2 size={18} />;
  };

  const getRepeatIcon = () => {
    if (repeatMode === "one") return <Repeat1 size={18} />;
    return <Repeat size={18} />;
  };

  return (
    <div className="w-full space-y-4">
      {/* Progress Bar Section */}
      <div className="space-y-2">
        <div className="relative w-full h-1.5 bg-white/10 rounded-full overflow-hidden group">
          <div
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-violet-600 to-fuchsia-500 rounded-full transition-all duration-150"
            style={{ width: `${progressPercent}%` }}
          />
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleSeek}
            step="0.1"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            id="progress-slider"
          />
        </div>
        <div className="flex justify-between text-xs text-gray-400 font-mono">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Main Controls */}
      <div className="flex items-center justify-center gap-3 md:gap-5">
        {/* Shuffle */}
        <button
          onClick={onToggleShuffle}
          className={`p-2 rounded-full transition-all duration-200 hover:scale-110 hover:bg-white/10 ${
            isShuffle ? "text-purple-400" : "text-gray-400 hover:text-white"
          }`}
          id="shuffle-btn"
          title="Shuffle"
        >
          <Shuffle size={18} />
        </button>

        {/* Previous */}
        <button
          onClick={onPrev}
          className="p-2.5 rounded-full text-gray-300 transition-all duration-200 hover:scale-110 hover:text-white hover:bg-white/10 active:scale-95"
          id="prev-btn"
          title="Previous"
        >
          <SkipBack size={22} fill="currentColor" />
        </button>

        {/* Play/Pause */}
        <button
          onClick={onPlayPause}
          className="p-4 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-purple-500/30 transition-all duration-200 hover:scale-110 hover:shadow-purple-500/50 active:scale-95"
          id="play-pause-btn"
          title={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <Pause size={26} fill="currentColor" />
          ) : (
            <Play size={26} fill="currentColor" className="ml-0.5" />
          )}
        </button>

        {/* Next */}
        <button
          onClick={onNext}
          className="p-2.5 rounded-full text-gray-300 transition-all duration-200 hover:scale-110 hover:text-white hover:bg-white/10 active:scale-95"
          id="next-btn"
          title="Next"
        >
          <SkipForward size={22} fill="currentColor" />
        </button>

        {/* Repeat */}
        <button
          onClick={onToggleRepeat}
          className={`p-2 rounded-full transition-all duration-200 hover:scale-110 hover:bg-white/10 ${
            repeatMode !== "none"
              ? "text-purple-400"
              : "text-gray-400 hover:text-white"
          }`}
          id="repeat-btn"
          title={`Repeat: ${repeatMode}`}
        >
          {getRepeatIcon()}
        </button>
      </div>

      {/* Volume Control */}
      <div className="flex items-center justify-center gap-3 pt-1">
        <button
          onClick={() => onVolumeChange(volume === 0 ? 0.7 : 0)}
          className="text-gray-400 hover:text-white transition-colors duration-200"
          id="mute-btn"
          title={volume === 0 ? "Unmute" : "Mute"}
        >
          {getVolumeIcon()}
        </button>
        <div className="relative w-28 h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-purple-500 to-fuchsia-400 rounded-full transition-all duration-150"
            style={{ width: `${volume * 100}%` }}
          />
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            id="volume-slider"
          />
        </div>
        <span className="text-xs text-gray-500 w-8 font-mono">
          {Math.round(volume * 100)}
        </span>
      </div>
    </div>
  );
}
