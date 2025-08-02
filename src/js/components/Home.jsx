import { useEffect, useState, useRef } from "react";
import LoadingScreen from "./LoadingScreen";
import ErrorScreen from "./ErrorScreen";
import SongList from "./SongList";
import StickyPlayer from "./StickyPlayer";
import { REPEAT_MODES } from "../constants/repeatModes";

const SONG_BASE_URL = "https://mvenible.github.io/my-mp3-host/";

const Home = () => {
  const [songs, setSongs] = useState([]);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [repeatMode, setRepeatMode] = useState(REPEAT_MODES.OFF);
  const audioRef = useRef(null);

  useEffect(() => {
    loadSongs();
  }, []);

  const loadSongs = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/songs.json");
      if (!response.ok) throw new Error("Failed to load songs.json");
      const data = await response.json();
      setSongs(data);
    } catch (err) {
      console.error("Error loading songs:", err);
      setError("Failed to load songs. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const playSong = (index) => {
    if (songs.length === 0 || index < 0 || index >= songs.length) return;

    setCurrentSongIndex(index);
    const song = songs[index];
    const audioElement = audioRef.current;

    if (audioElement && song) {
      audioElement.src = SONG_BASE_URL + song.id;
      audioElement.load();
      audioElement
        .play()
        .then(() => setIsPlaying(true))
        .catch((error) => {
          console.error("Error playing song:", error);
          setError("Failed to play song. Please try again.");
        });
    }
  };

  const togglePlayPause = () => {
    const audioElement = audioRef.current;
    if (!audioElement || songs.length === 0) return;

    if (isPlaying) {
      audioElement.pause();
      setIsPlaying(false);
    } else {
      if (!audioElement.src) {
        playSong(currentSongIndex);
      } else {
        audioElement
          .play()
          .then(() => setIsPlaying(true))
          .catch((error) => {
            console.error("Error playing song:", error);
            setError("Failed to play song. Please try again.");
          });
      }
    }
  };

  const playNext = () => {
    if (songs.length === 0) return;

    switch (repeatMode) {
      case REPEAT_MODES.ONE:
        playSong(currentSongIndex);
        break;

      case REPEAT_MODES.SHUFFLE: {
        let nextIndex = currentSongIndex;
        while (nextIndex === currentSongIndex && songs.length > 1) {
          nextIndex = Math.floor(Math.random() * songs.length);
        }
        playSong(nextIndex);
        break;
      }

      case REPEAT_MODES.ALL: {
        const nextIndex = (currentSongIndex + 1) % songs.length;
        playSong(nextIndex);
        break;
      }

      case REPEAT_MODES.OFF:
      default: {
        const nextIndex = currentSongIndex + 1;
        if (nextIndex < songs.length) {
          playSong(nextIndex);
        } else {
          setIsPlaying(false);
          audioRef.current.pause();
        }
        break;
      }
    }
  };

  const playPrevious = () => {
    if (songs.length === 0) return;
    const prevIndex =
      currentSongIndex - 1 < 0 ? songs.length - 1 : currentSongIndex - 1;
    playSong(prevIndex);
  };

  const handleSongEnd = () => {
    playNext();
  };

  const handleAudioError = () => {
    setError("Error playing audio. Please try a different song.");
    setIsPlaying(false);
  };

  const toggleRepeatMode = () => {
    switch (repeatMode) {
      case REPEAT_MODES.OFF:
        setRepeatMode(REPEAT_MODES.ALL);
        break;
      case REPEAT_MODES.ALL:
        setRepeatMode(REPEAT_MODES.ONE);
        break;
      case REPEAT_MODES.ONE:
        setRepeatMode(REPEAT_MODES.SHUFFLE);
        break;
      case REPEAT_MODES.SHUFFLE:
      default:
        setRepeatMode(REPEAT_MODES.OFF);
        break;
    }
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (error) {
    return <ErrorScreen error={error} onRetry={loadSongs} />;
  }

  return (
    <div className="home">
      <h1>🎵 Markcus Songbook 🎵</h1>

      <audio
        ref={audioRef}
        onEnded={handleSongEnd}
        onError={handleAudioError}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <SongList
        songs={songs}
        currentSongIndex={currentSongIndex}
        isPlaying={isPlaying}
        onSongSelect={playSong}
      />

      <StickyPlayer
        currentSong={songs[currentSongIndex]}
        isPlaying={isPlaying}
        repeatMode={repeatMode}
        onPlayPause={togglePlayPause}
        onPrevious={playPrevious}
        onNext={playNext}
        onToggleRepeat={toggleRepeatMode}
      />
    </div>
  );
};

export default Home;
