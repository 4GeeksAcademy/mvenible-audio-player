import React from 'react';
import CurrentSongInfo from './CurrentSongInfo';
import PlayerControls from './PlayerControls';

const StickyPlayer = ({ 
  currentSong, 
  isPlaying, 
  repeatMode, 
  onPlayPause, 
  onPrevious, 
  onNext, 
  onToggleRepeat 
}) => {
  return (
    <div className="sticky-player">
      <CurrentSongInfo currentSong={currentSong} />
      <PlayerControls
        isPlaying={isPlaying}
        repeatMode={repeatMode}
        onPlayPause={onPlayPause}
        onPrevious={onPrevious}
        onNext={onNext}
        onToggleRepeat={onToggleRepeat}
      />
    </div>
  );
};

export default StickyPlayer;