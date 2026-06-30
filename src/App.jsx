import { useState, useEffect, useRef, useCallback } from "react";
import { Headphones } from "lucide-react";
import { DEFAULT_TRACKS } from "./data/tracks";
import SongInfo from "./components/SongInfo";
import PlayerControls from "./components/PlayerControls";
import Playlist from "./components/Playlist";
import Visualizer from "./components/Visualizer";
import {
  saveAudioFile,
  getAudioFile,
  deleteAudioFile,
  getAllAudioFiles,
} from "./utils/storage";

// ===== localStorage helpers =====
function loadFromStorage(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function App() {
  // ===== State =====
  const [tracks, setTracks] = useState(DEFAULT_TRACKS);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(() => loadFromStorage("mpx-volume", 0.7));
  const [isShuffle, setIsShuffle] = useState(() =>
    loadFromStorage("mpx-shuffle", false)
  );
  const [repeatMode, setRepeatMode] = useState(() =>
    loadFromStorage("mpx-repeat", "none")
  );
  const [favorites, setFavorites] = useState(() =>
    loadFromStorage("mpx-favorites", [])
  );
  const [isLoaded, setIsLoaded] = useState(false);

  const audioRef = useRef(null);
  const currentTrack = tracks[currentTrackIndex];

  // ===== Restore uploaded tracks from IndexedDB on mount =====
  useEffect(() => {
    async function restoreTracks() {
      try {
        const savedTracksMeta = loadFromStorage("mpx-local-tracks", []);
        if (savedTracksMeta.length === 0) {
          setIsLoaded(true);
          return;
        }

        const restoredTracks = [];
        for (const meta of savedTracksMeta) {
          const fileData = await getAudioFile(meta.id);
          if (fileData) {
            const blob = new Blob([fileData.blob], { type: fileData.type });
            const url = URL.createObjectURL(blob);
            restoredTracks.push({
              ...meta,
              url,
            });
          }
        }

        if (restoredTracks.length > 0) {
          setTracks((prev) => [...prev, ...restoredTracks]);
        }
      } catch (err) {
        console.error("Failed to restore tracks:", err);
      }
      setIsLoaded(true);
    }
    restoreTracks();
  }, []);

  // ===== Persist favorites =====
  useEffect(() => {
    saveToStorage("mpx-favorites", favorites);
  }, [favorites]);

  // ===== Persist settings =====
  useEffect(() => {
    saveToStorage("mpx-volume", volume);
  }, [volume]);
  useEffect(() => {
    saveToStorage("mpx-shuffle", isShuffle);
  }, [isShuffle]);
  useEffect(() => {
    saveToStorage("mpx-repeat", repeatMode);
  }, [repeatMode]);

  // ===== Audio Event Handlers =====
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onEnded = () => handleTrackEnd();

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, [currentTrackIndex, isShuffle, repeatMode, tracks.length]);

  // ===== Sync volume =====
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  // ===== Auto-play on track change =====
  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.play().catch(() => {});
    }
  }, [currentTrackIndex]);

  // ===== Handlers =====
  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying]);

  const handleNext = useCallback(() => {
    if (isShuffle) {
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * tracks.length);
      } while (randomIndex === currentTrackIndex && tracks.length > 1);
      setCurrentTrackIndex(randomIndex);
    } else {
      setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    }
    setCurrentTime(0);
    setIsPlaying(true);
  }, [isShuffle, currentTrackIndex, tracks.length]);

  const handlePrev = useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    if (isShuffle) {
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * tracks.length);
      } while (randomIndex === currentTrackIndex && tracks.length > 1);
      setCurrentTrackIndex(randomIndex);
    } else {
      setCurrentTrackIndex((prev) =>
        prev === 0 ? tracks.length - 1 : prev - 1
      );
    }
    setCurrentTime(0);
    setIsPlaying(true);
  }, [isShuffle, currentTrackIndex, tracks.length]);

  const handleTrackEnd = () => {
    if (repeatMode === "one") {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    } else if (repeatMode === "all") {
      handleNext();
    } else {
      if (currentTrackIndex < tracks.length - 1) {
        handleNext();
      } else {
        setIsPlaying(false);
      }
    }
  };

  const handleSeek = (value) => {
    audioRef.current.currentTime = value;
    setCurrentTime(value);
  };

  const handleVolumeChange = (val) => {
    setVolume(val);
  };

  const toggleShuffle = () => setIsShuffle((prev) => !prev);

  const toggleRepeat = () => {
    setRepeatMode((prev) => {
      if (prev === "none") return "all";
      if (prev === "all") return "one";
      return "none";
    });
  };

  const handleSelectTrack = (index) => {
    if (index === currentTrackIndex) {
      togglePlayPause();
    } else {
      setCurrentTrackIndex(index);
      setCurrentTime(0);
      setIsPlaying(true);
    }
  };

  // ===== Add uploaded tracks (persist to IndexedDB) =====
  const handleAddTracks = async (audioFiles) => {
    const newTracks = [];

    for (let i = 0; i < audioFiles.length; i++) {
      const file = audioFiles[i];
      const id = `local-${Date.now()}-${i}`;
      const url = URL.createObjectURL(file);

      // Save blob to IndexedDB
      try {
        await saveAudioFile(id, file);
      } catch (err) {
        console.error("Failed to save audio file:", err);
      }

      newTracks.push({
        id,
        title: file.name.replace(/\.[^/.]+$/, ""),
        artist: "Local File",
        url,
        cover:
          "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=60",
        duration: "--:--",
        genre: "Local",
        isLocal: true,
      });
    }

    setTracks((prev) => {
      const updated = [...prev, ...newTracks];
      // Save metadata (without url, that gets regenerated from IndexedDB)
      const localMetas = updated
        .filter((t) => t.isLocal)
        .map(({ url, ...rest }) => rest);
      saveToStorage("mpx-local-tracks", localMetas);
      return updated;
    });
  };

  // ===== Remove track (also from IndexedDB) =====
  const handleRemoveTrack = async (index) => {
    if (tracks.length <= 1) return;
    const track = tracks[index];

    // Delete from IndexedDB if local
    if (track.isLocal) {
      try {
        await deleteAudioFile(track.id);
      } catch {}
    }

    const newTracks = tracks.filter((_, i) => i !== index);
    setTracks(newTracks);

    // Update localStorage metadata
    const localMetas = newTracks
      .filter((t) => t.isLocal)
      .map(({ url, ...rest }) => rest);
    saveToStorage("mpx-local-tracks", localMetas);

    // Remove from favorites if needed
    if (favorites.includes(track.id)) {
      setFavorites((prev) => prev.filter((fid) => fid !== track.id));
    }

    if (index === currentTrackIndex) {
      setCurrentTrackIndex(0);
      setCurrentTime(0);
      setIsPlaying(false);
    } else if (index < currentTrackIndex) {
      setCurrentTrackIndex((prev) => prev - 1);
    }
  };

  // ===== Toggle favorite =====
  const handleToggleFavorite = (trackId) => {
    setFavorites((prev) =>
      prev.includes(trackId)
        ? prev.filter((id) => id !== trackId)
        : [...prev, trackId]
    );
  };

  // ===== Keyboard shortcuts =====
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === "INPUT") return;
      switch (e.code) {
        case "Space":
          e.preventDefault();
          togglePlayPause();
          break;
        case "ArrowRight":
          e.preventDefault();
          handleNext();
          break;
        case "ArrowLeft":
          e.preventDefault();
          handlePrev();
          break;
        case "ArrowUp":
          e.preventDefault();
          setVolume((v) => Math.min(1, v + 0.1));
          break;
        case "ArrowDown":
          e.preventDefault();
          setVolume((v) => Math.max(0, v - 0.1));
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [togglePlayPause, handleNext, handlePrev]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0f0a1a] to-[#0a0a0f] flex items-center justify-center p-4 md:p-8">
      {/* Hidden audio element */}
      <audio ref={audioRef} src={currentTrack?.url} preload="metadata" />

      {/* Main Container */}
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="p-2 rounded-xl bg-purple-500/15 border border-purple-500/20">
            <Headphones size={22} className="text-purple-400" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Music Player<span className="text-purple-400">X</span>
          </h1>
        </div>

        {/* Player Grid */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Panel: Now Playing */}
          <div className="flex-1 bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-3xl p-6 md:p-8 flex flex-col items-center gap-6 shadow-2xl">
            <SongInfo track={currentTrack} isPlaying={isPlaying} />
            <Visualizer isPlaying={isPlaying} volume={volume} />
            <PlayerControls
              isPlaying={isPlaying}
              onPlayPause={togglePlayPause}
              onNext={handleNext}
              onPrev={handlePrev}
              currentTime={currentTime}
              duration={duration}
              onSeek={handleSeek}
              volume={volume}
              onVolumeChange={handleVolumeChange}
              isShuffle={isShuffle}
              onToggleShuffle={toggleShuffle}
              repeatMode={repeatMode}
              onToggleRepeat={toggleRepeat}
            />
          </div>

          {/* Right Panel: Playlist */}
          <div className="w-full lg:w-96 bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-3xl p-5 shadow-2xl max-h-[600px] flex flex-col">
            <Playlist
              tracks={tracks}
              currentTrackIndex={currentTrackIndex}
              isPlaying={isPlaying}
              onSelectTrack={handleSelectTrack}
              onAddTracks={handleAddTracks}
              onRemoveTrack={handleRemoveTrack}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-xs text-gray-600">
          <p>
            Press{" "}
            <kbd className="px-1.5 py-0.5 bg-white/5 rounded text-gray-400 border border-white/10">
              Space
            </kbd>{" "}
            to play/pause •{" "}
            <kbd className="px-1.5 py-0.5 bg-white/5 rounded text-gray-400 border border-white/10">
              ←→
            </kbd>{" "}
            to skip •{" "}
            <kbd className="px-1.5 py-0.5 bg-white/5 rounded text-gray-400 border border-white/10">
              ↑↓
            </kbd>{" "}
            volume
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
