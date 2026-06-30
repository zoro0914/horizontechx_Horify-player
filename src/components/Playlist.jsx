import React, { useState, useRef } from "react";
import {
  Search,
  Music,
  Upload,
  Trash2,
  Play,
  Pause,
  Heart,
  ListMusic,
  Star,
} from "lucide-react";

export default function Playlist({
  tracks,
  currentTrackIndex,
  isPlaying,
  onSelectTrack,
  onAddTracks,
  onRemoveTrack,
  favorites,
  onToggleFavorite,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const [activeTab, setActiveTab] = useState("all"); // "all" | "favorites"
  const fileInputRef = useRef(null);

  // Filter based on tab and search
  const displayTracks = tracks.filter((track) => {
    const matchesSearch =
      track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      track.artist.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab =
      activeTab === "all" || (activeTab === "favorites" && favorites.includes(track.id));
    return matchesSearch && matchesTab;
  });

  const handleFileUpload = (files) => {
    const audioFiles = Array.from(files).filter((f) =>
      f.type.startsWith("audio/")
    );
    if (audioFiles.length === 0) return;
    onAddTracks(audioFiles);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileUpload(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);

  const favCount = tracks.filter((t) => favorites.includes(t.id)).length;

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Music size={18} className="text-purple-400" />
          Playlist
        </h3>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="p-2 rounded-lg bg-purple-500/15 text-purple-400 hover:bg-purple-500/25 hover:text-purple-300 transition-all duration-200 hover:scale-105"
          title="Upload music"
          id="upload-btn"
        >
          <Upload size={16} />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          multiple
          className="hidden"
          onChange={(e) => handleFileUpload(e.target.files)}
          id="file-input"
        />
      </div>

      {/* Tabs: All / Favorites */}
      <div className="flex gap-2 mb-3">
        <button
          onClick={() => setActiveTab("all")}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
            activeTab === "all"
              ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
              : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
          }`}
        >
          <ListMusic size={13} />
          All
          <span className="text-[10px] opacity-60">({tracks.length})</span>
        </button>
        <button
          onClick={() => setActiveTab("favorites")}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
            activeTab === "favorites"
              ? "bg-pink-500/20 text-pink-300 border border-pink-500/30"
              : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
          }`}
        >
          <Heart size={13} />
          Favorites
          <span className="text-[10px] opacity-60">({favCount})</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-3">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
        />
        <input
          type="text"
          placeholder="Search songs..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 outline-none focus:border-purple-500/50 focus:bg-white/8 transition-all duration-200"
          id="search-input"
        />
      </div>

      {/* Track List */}
      <div className="flex-1 overflow-y-auto space-y-1 pr-1">
        {displayTracks.map((track) => {
          const actualIndex = tracks.findIndex((t) => t.id === track.id);
          const isActive = actualIndex === currentTrackIndex;
          const isFav = favorites.includes(track.id);

          return (
            <div
              key={track.id}
              onClick={() => onSelectTrack(actualIndex)}
              className={`group flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                isActive
                  ? "bg-purple-500/15 border border-purple-500/25"
                  : "hover:bg-white/5 border border-transparent"
              }`}
            >
              {/* Track Number / Playing Indicator */}
              <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                {isActive && isPlaying ? (
                  <div className="flex items-end gap-[2px] h-4">
                    <div className="w-[3px] bg-purple-400 rounded-full animate-wave-1" />
                    <div className="w-[3px] bg-purple-400 rounded-full animate-wave-2" />
                    <div className="w-[3px] bg-purple-400 rounded-full animate-wave-3" />
                  </div>
                ) : isActive ? (
                  <Pause size={14} className="text-purple-400" />
                ) : (
                  <span className="text-xs text-gray-500 group-hover:hidden">
                    {actualIndex + 1}
                  </span>
                )}
                {!isActive && (
                  <Play
                    size={14}
                    className="text-white hidden group-hover:block"
                    fill="currentColor"
                  />
                )}
              </div>

              {/* Cover thumbnail */}
              <img
                src={track.cover}
                alt={track.title}
                className="w-10 h-10 rounded-lg object-cover flex-shrink-0 shadow-md"
              />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-medium truncate ${
                    isActive ? "text-purple-300" : "text-white"
                  }`}
                >
                  {track.title}
                </p>
                <p className="text-xs text-gray-500 truncate">{track.artist}</p>
              </div>

              {/* Favorite + Duration + Delete */}
              <div className="flex items-center gap-1.5 flex-shrink-0">
                {/* Favorite heart */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(track.id);
                  }}
                  className={`p-1 rounded transition-all duration-200 hover:scale-110 ${
                    isFav
                      ? "text-pink-500 hover:text-pink-400"
                      : "text-gray-600 opacity-0 group-hover:opacity-100 hover:text-pink-400"
                  }`}
                  title={isFav ? "Remove from favorites" : "Add to favorites"}
                >
                  <Heart size={14} fill={isFav ? "currentColor" : "none"} />
                </button>

                <span className="text-xs text-gray-500 font-mono">
                  {track.duration}
                </span>

                {track.isLocal && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveTrack(actualIndex);
                    }}
                    className="p-1 rounded opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                    title="Remove track"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {displayTracks.length === 0 && (
          <div className="text-center py-8 text-gray-500 text-sm">
            {activeTab === "favorites"
              ? "No favorite songs yet. Click the ❤️ icon to add!"
              : "No tracks found"}
          </div>
        )}
      </div>

      {/* Drop Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        className={`mt-3 p-3 border-2 border-dashed rounded-xl text-center cursor-pointer transition-all duration-200 ${
          isDragOver
            ? "border-purple-500 bg-purple-500/10 text-purple-300"
            : "border-white/10 text-gray-500 hover:border-purple-500/30 hover:text-gray-400"
        }`}
      >
        <Upload size={18} className="mx-auto mb-1" />
        <p className="text-xs">Drop MP3 files here or click to upload</p>
      </div>
    </div>
  );
}
